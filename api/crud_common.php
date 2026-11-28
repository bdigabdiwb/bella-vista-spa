
<?php

header("Content-Type: application/json; charset=UTF-8");

require_once __DIR__ . "/db.php";

$allowedTables = [
    "customer",
    "staff",
    "service",
    "room",
    "appointment",
    "appointment_guest",
    "therapist",
    "appointment_therapist",
    "health_declaration",
    "payment",
    "cleaning_task"
];

$primaryKeys = [
    "customer" => ["customer_id"],
    "staff" => ["staff_id"],
    "service" => ["service_id"],
    "room" => ["room_id"],
    "appointment" => ["appointment_id"],
    "appointment_guest" => ["guest_id"],
    "therapist" => ["therapist_id"],
    "appointment_therapist" => ["appointment_id", "therapist_id"],
    "health_declaration" => ["declaration_id"],
    "payment" => ["payment_id"],
    "cleaning_task" => ["cleaning_id"]
];

function respond($success, $message, $data = null) {
    echo json_encode([
        "success" => $success,
        "message" => $message,
        "data" => $data
    ]);
    exit;
}

function getTableName() {
    global $allowedTables;

    $table = $_GET["table"] ?? $_POST["table"] ?? "";

    if ($table === "") {
        $body = json_decode(file_get_contents("php://input"), true);
        $table = $body["table"] ?? "";
    }

    if (!in_array($table, $allowedTables, true)) {
        respond(false, "Invalid or unsupported table.");
    }

    return $table;
}

function getTableColumns($table) {
    global $pdo;

    $stmt = $pdo->query("DESCRIBE `$table`");

    return array_column($stmt->fetchAll(), "Field");
}

function getPrimaryKey($table) {
    global $primaryKeys;

    return $primaryKeys[$table];
}

function getRequestBody() {
    $data = json_decode(file_get_contents("php://input"), true);

    if (!is_array($data)) {
        respond(false, "Invalid JSON request.");
    }

    return $data;
}


function prepareData($table, $data, $isUpdate = false) {

    $columns = getTableColumns($table);
    $primaryKeys = getPrimaryKey($table);

    $cleanData = [];
    $hashedPassword = null;

    if (!is_array($data)) {
        respond(false, "Invalid record data.");
    }

    if ($table === "staff" && isset($data["password"])) {

        if (trim($data["password"]) === "") {
            respond(false, "Password cannot be empty.");
        }

        $hashedPassword = password_hash(
            $data["password"],
            PASSWORD_DEFAULT
        );

        unset($data["password"]);
    }

    // Never accept a password hash directly.
    unset($data["password_hash"]);

    foreach ($data as $field => $value) {

        if (!in_array($field, $columns, true)) {
            continue;
        }

        // Composite key values are required for INSERT.
        if ($table !== "appointment_therapist"
            && in_array($field, $primaryKeys, true)) {
            continue;
        }

        if ($isUpdate && in_array($field, $primaryKeys, true)) {
            continue;
        }

        $cleanData[$field] = $value;
    }

    if ($hashedPassword !== null) {
        $cleanData["password_hash"] = $hashedPassword;
    }

    if (empty($cleanData)) {
        respond(false, "No valid fields were provided.");
    }

    return $cleanData;
}

function getKeyConditions($table, $keyData) {
    global $primaryKeys;

    $keys = $primaryKeys[$table];
    $conditions = [];
    $values = [];

    foreach ($keys as $key) {

        if (!isset($keyData[$key])) {
            respond(false, "Missing primary key: " . $key);
        }

        $conditions[] = "`$key` = ?";
        $values[] = $keyData[$key];
    }

    return [
        "where" => implode(" AND ", $conditions),
        "values" => $values
    ];
}
