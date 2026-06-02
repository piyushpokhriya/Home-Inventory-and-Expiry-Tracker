<?php

require_once "config/db.php";

if (empty($_GET['id']) || empty($_GET['user_id'])) {
    echo json_encode(["status" => "error", "message" => "Missing required parameters"]);
    exit();
}

$id      = (int) $_GET['id'];
$user_id = (int) $_GET['user_id'];

$stmt = mysqli_prepare($conn, "SELECT * FROM items WHERE id = ? AND user_id = ?");
mysqli_stmt_bind_param($stmt, "ii", $id, $user_id);
mysqli_stmt_execute($stmt);
$result = mysqli_stmt_get_result($stmt);

$row = mysqli_fetch_assoc($result);

if ($row) {
    echo json_encode($row);
} else {
    echo json_encode(["status" => "error", "message" => "Item not found"]);
}

mysqli_stmt_close($stmt);
?>
