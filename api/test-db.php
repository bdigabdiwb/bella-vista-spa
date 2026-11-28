
<?php

header("Content-Type: application/json; charset=UTF-8");

require_once "db.php";

try {

    // Get all active services
    $serviceQuery = $pdo->query("
        SELECT
            service_id,
            service_code,
            service_name,
            duration_minutes,
            base_price,
            base_capacity,
            max_capacity,
            extra_person_fee,
            is_active
        FROM service
        WHERE is_active = 1
        ORDER BY service_id ASC
    ");

    $services = $serviceQuery->fetchAll();

    // Get all active rooms
    $roomQuery = $pdo->query("
        SELECT
            room_id,
            room_code,
            room_name,
            room_type,
            is_active
        FROM room
        WHERE is_active = 1
        ORDER BY room_id ASC
    ");

    $rooms = $roomQuery->fetchAll();

    // Return the results as JSON
    echo json_encode([
        "success" => true,
        "services" => $services,
        "rooms" => $rooms
    ]);

} catch (PDOException $e) {

    error_log($e->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "Unable to load spa services and rooms."
    ]);

}
