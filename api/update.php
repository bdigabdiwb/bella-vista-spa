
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

    $keyData = $request["key"] ?? [];

    // Normal tables can use "id".
    $keys = getPrimaryKey($table);

    if (count($keys) === 1 && isset($request["id"])) {
        $keyData[$keys[0]] = $request["id"];
    }

    $conditions = getKeyConditions($table, $keyData);

    $data = prepareData(
        $table,
        $request["data"] ?? [],
        true
    );

    $setParts = [];

    foreach (array_keys($data) as $field) {
        $setParts[] = "`$field` = ?";
    }

    $sql = "UPDATE `$table`
            SET " . implode(", ", $setParts) .
            " WHERE " . $conditions["where"];

    $stmt = $pdo->prepare($sql);

    $stmt->execute(array_merge(
        array_values($data),
        $conditions["values"]
    ));

    respond(true, "Record updated successfully.", [
        "affected_rows" => $stmt->rowCount()
    ]);

} catch (PDOException $e) {

    error_log($e->getMessage());

    http_response_code(400);

    respond(false, "Unable to update record.");

}
