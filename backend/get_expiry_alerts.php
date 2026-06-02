<?php
header("Content-Type: application/json");

require_once "config/db.php";

if (empty($_GET['user_id'])) {
    echo json_encode([
        "status" => "error",
        "message" => "Missing user_id"
    ]);
    exit();
}

$user_id = (int) $_GET['user_id'];

$stmt = mysqli_prepare($conn,
    "SELECT item_name, category, expiry_date,
            DATEDIFF(expiry_date, CURDATE()) AS days_left
     FROM items
     WHERE user_id = ?
     AND expiry_date IS NOT NULL
     AND expiry_date != ''
     AND DATEDIFF(expiry_date, CURDATE()) BETWEEN 0 AND 3
     ORDER BY expiry_date ASC"
);

mysqli_stmt_bind_param($stmt, "i", $user_id);
mysqli_stmt_execute($stmt);

$result = mysqli_stmt_get_result($stmt);
$expiring_items = [];

while ($row = mysqli_fetch_assoc($result)) {
    $expiring_items[] = $row;
}

mysqli_stmt_close($stmt);

echo json_encode([
    "status" => "success",
    "expiring_items" => $expiring_items
]);
?>