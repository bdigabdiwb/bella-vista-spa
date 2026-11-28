
<?php

require_once __DIR__ . "/crud_common.php";

try {

    if ($_SERVER["REQUEST_METHOD"] !== "POST") {
        respond(false, "POST method required.");
    }

    $request = getRequestBody();

    $table = $request["table"] ?? "";

    if (!in_array($table, $allowedTables, true)) {
        respond(false, "Invalid table.");
    }

    $data = prepareData($table, $request["data"] ?? []);

    $fields = array_keys($data);

    $fieldNames = implode(
        ", ",
        array_map(fn($field) => "`$field`", $fields)
    );

    $placeholders = implode(
        ", ",
        array_fill(0, count($fields), "?")
    );

    $sql = "INSERT INTO `$table` ($fieldNames)
            VALUES ($placeholders)";

    $stmt = $pdo->prepare($sql);

    $stmt->execute(array_values($data));

    $keys = getPrimaryKey($table);
    $record = [];

    if (count($keys) === 1) {
        $record[$keys[0]] = $pdo->lastInsertId();
    } else {
        foreach ($keys as $key) {
            $record[$key] = $data[$key] ?? null;
        }
    }

    respond(true, "Record created successfully.", $record);

} catch (PDOException $e) {

    error_log($e->getMessage());

    http_response_code(400);

    respond(false, "Unable to create record. Check required fields and foreign keys.");

}
