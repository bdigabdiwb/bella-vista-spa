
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

    $keys = getPrimaryKey($table);

    if (count($keys) === 1 && isset($request["id"])) {
        $keyData[$keys[0]] = $request["id"];
    }

    $conditions = getKeyConditions($table, $keyData);

    $sql = "DELETE FROM `$table`
            WHERE " . $conditions["where"];

    $stmt = $pdo->prepare($sql);

    $stmt->execute($conditions["values"]);

    if ($stmt->rowCount() === 0) {
        respond(false, "Record not found.");
    }

    respond(true, "Record deleted successfully.");

} catch (PDOException $e) {

    error_log($e->getMessage());

    http_response_code(400);

    respond(false, "Unable to delete record. Check its foreign key relationships.");

}
