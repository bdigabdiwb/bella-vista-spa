<?php
require 'db.php';

try {
  $services = $pdo->query("SELECT * FROM service")->fetchAll();
  foreach ($services as &$s) {
    foreach (['service_id','duration_minutes','base_capacity','max_capacity'] as $k) $s[$k] = (int)$s[$k];
    foreach (['base_price','extra_person_fee'] as $k) $s[$k] = (float)$s[$k];
    $s['is_active'] = (bool)$s['is_active'];
  }
  unset($s);

  $rooms = $pdo->query("SELECT * FROM room")->fetchAll();
  foreach ($rooms as &$r) {
    $r['room_id'] = (int)$r['room_id'];
    $r['is_active'] = (bool)$r['is_active'];
  }
  unset($r);

  echo json_encode(['success' => true, 'services' => $services, 'rooms' => $rooms]);
} catch (Throwable $e) {
  fail('Server error: ' . $e->getMessage(), 500);
}