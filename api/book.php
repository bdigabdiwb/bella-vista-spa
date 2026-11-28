<?php
require 'db.php';
$in = json_decode(file_get_contents('php://input'), true);
if (!$in) fail('Invalid request');

// ----- validate again on the server -----
$nameOk = fn($n) => preg_match("/^[\p{L}][\p{L}\s.'\-]{1,59}$/u", trim($n));
$email  = strtolower(trim($in['email'] ?? ''));
$phone  = preg_replace('/[\s\-()]/', '', $in['phone'] ?? '');
$full   = trim($in['fullName'] ?? '');
$guests = $in['guestNames'] ?? [];
$date   = $in['date'] ?? '';
$start  = (int)($in['start'] ?? -1);

if (!$nameOk($full)) fail('Invalid name');
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || !preg_match('/\.[a-z]{2,}$/', $email)) fail('Invalid email');
if (!preg_match('/^(09\d{9}|\+639\d{9})$/', $phone)) fail('Invalid phone');
if (!is_array($guests) || count($guests) < 1) fail('Guests required');
foreach ($guests as $g) if (!$nameOk($g)) fail('Invalid guest name');
if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $date) || $date < date('Y-m-d')) fail('Invalid date');
if ($start < 780 || $start > 1260 || $start % 30 !== 0) fail('Invalid time');

$notes = mb_substr(trim($in['notes'] ?? ''), 0, 300);
$health = array_slice(array_map('strval', $in['healthItems'] ?? []), 0, 6);

try {
  $pdo->beginTransaction();

  $svc = $pdo->prepare("SELECT * FROM service WHERE service_id=? AND is_active=1");
  $svc->execute([(int)$in['serviceId']]);
  $service = $svc->fetch();
  if (!$service) fail('Service not found');

  $room = $pdo->prepare("SELECT * FROM room WHERE room_id=? AND room_type=? AND is_active=1");
  $room->execute([(int)$in['roomId'], $service['service_code']]);
  if (!$room->fetch()) fail('Room not valid for this service');

  $n = count($guests);
  if ($n > $service['max_capacity']) fail('Too many guests');
  $endMin = $start + (int)$service['duration_minutes'];
  if ($endMin > 1260) fail('Session goes past closing time');
  $total = $service['base_price'] + max(0, $n - $service['base_capacity']) * $service['extra_person_fee'];

  $startAt = sprintf('%s %02d:%02d:00', $date, intdiv($start, 60), $start % 60);
  $endAt   = sprintf('%s %02d:%02d:00', $date, intdiv($endMin, 60), $endMin % 60);
  $cleanEnd= sprintf('%s %02d:%02d:00', $date, intdiv($endMin + 30, 60), ($endMin + 30) % 60);

  // room conflict check (locks the rows so two people can't book the same room)
  $c = $pdo->prepare("SELECT appointment_id FROM appointment
    WHERE room_id=? AND status<>'cancelled'
      AND start_at < DATE_ADD(?, INTERVAL 30 MINUTE)
      AND DATE_ADD(end_at, INTERVAL 30 MINUTE) > ? FOR UPDATE");
  $c->execute([(int)$in['roomId'], $endAt, $startAt]);
  if ($c->fetch()) { $pdo->rollBack(); fail('Sorry, that room was just taken.', 409); }

  // customer (reuse by email)
  $pdo->prepare("INSERT INTO customer (full_name,email,phone) VALUES (?,?,?)
                 ON DUPLICATE KEY UPDATE full_name=VALUES(full_name), phone=VALUES(phone)")
      ->execute([$full, $email, $phone]);
  $cid = $pdo->prepare("SELECT customer_id FROM customer WHERE email=?");
  $cid->execute([$email]);
  $customerId = (int)$cid->fetchColumn();

  $pdo->prepare("INSERT INTO appointment (customer_id,service_id,room_id,start_at,end_at,guest_count,total_amount)
                 VALUES (?,?,?,?,?,?,?)")
      ->execute([$customerId, $service['service_id'], (int)$in['roomId'], $startAt, $endAt, $n, $total]);
  $apptId = (int)$pdo->lastInsertId();

  $g = $pdo->prepare("INSERT INTO appointment_guest (appointment_id,guest_name) VALUES (?,?)");
  foreach ($guests as $name) $g->execute([$apptId, trim($name)]);

  $details = implode(', ', $health) . ($notes ? ' — Notes: ' . $notes : '');
  $pdo->prepare("INSERT INTO health_declaration (appointment_id,has_medical_condition,has_injury,is_pregnant,details)
                 VALUES (?,?,?,?,?)")
      ->execute([$apptId,
        (int)(bool)array_intersect($health, ['Heart / blood pressure condition','Skin condition / allergies','Other medical condition']),
        (int)in_array('Recent injury / surgery', $health),
        (int)in_array('Pregnancy', $health), $details]);

  $pdo->prepare("INSERT INTO cleaning_task (appointment_id,room_id,scheduled_start,scheduled_end) VALUES (?,?,?,?)")
      ->execute([$apptId, (int)$in['roomId'], $endAt, $cleanEnd]);

  $pdo->commit();
  echo json_encode(['success' => true, 'appointment_id' => $apptId, 'total_amount' => (float)$total]);
} catch (Exception $e) {
  if ($pdo->inTransaction()) $pdo->rollBack();
  fail('Server error', 500);
}