<?php
require 'db.php';
$date = $_GET['date'] ?? '';
if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) fail('Bad date');
$st = $pdo->prepare("SELECT appointment_id, room_id, status,
    DATE_FORMAT(start_at,'%Y-%m-%dT%H:%i') AS start_at,
    DATE_FORMAT(end_at,'%Y-%m-%dT%H:%i') AS end_at
  FROM appointment WHERE DATE(start_at) = ? AND status <> 'cancelled'");
$st->execute([$date]);
$rows = $st->fetchAll();
foreach ($rows as &$r) { $r['appointment_id'] = (int)$r['appointment_id']; $r['room_id'] = (int)$r['room_id']; }
echo json_encode(['success' => true, 'appointments' => $rows]);