
<?php

require_once __DIR__ . "/crud_common.php";

try {

    if ($_SERVER["REQUEST_METHOD"] !== "GET") {
        respond(false, "GET method required.");
    }

    $table = getTableName();

    $keys = getPrimaryKey($table);

    if ($table === "staff") {
        $select = "`staff_id`, `full_name`, `username`,
                   `email`, `role`, `is_active`, `created_at`";
    } else {
        $select = "*";
    }

    $sql = "SELECT $select FROM `$table`";

    $keyData = [];

    foreach ($keys as $key) {
        if (isset($_GET[$key])) {
            $keyData[$key] = $_GET[$key];
        }
    }

    if (!empty($keyData)) {

        $conditions = getKeyConditions($table, $keyData);

        $sql .= " WHERE " . $conditions["where"];

        $stmt = $pdo->prepare($sql);
        $stmt->execute($conditions["values"]);

        $records = $stmt->fetchAll();

    } else {

        $stmt = $pdo->query($sql);

        $records = $stmt->fetchAll();
    }

    respond(true, "Records retrieved successfully.", $records);

} catch (PDOException $e) {

    error_log($e->getMessage());

    http_response_code(500);

    respond(false, "Unable to retrieve records.");

}
