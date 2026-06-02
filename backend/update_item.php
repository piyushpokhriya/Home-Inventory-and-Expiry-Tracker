<?php

require_once "config/db.php";

$required = ['id', 'user_id', 'item_name', 'category', 'quantity'];
foreach ($required as $field) {
    if (empty($_POST[$field])) {
        echo json_encode(["status" => "error", "message" => "Missing required field: $field"]);
        exit();
    }
}

$id        = (int) $_POST['id'];
$user_id   = (int) $_POST['user_id'];
$item_name = trim($_POST['item_name']);
$category  = trim($_POST['category']);
$quantity  = (int) $_POST['quantity'];

$stmt = mysqli_prepare($conn,
    "UPDATE items SET item_name = ?, category = ?, quantity = ?
     WHERE id = ? AND user_id = ?"
);
mysqli_stmt_bind_param($stmt, "ssiii", $item_name, $category, $quantity, $id, $user_id);

if (mysqli_stmt_execute($stmt)) {
    echo json_encode(["status" => "success", "message" => "Item updated successfully"]);
} else {
    echo json_encode(["status" => "error", "message" => "Update failed"]);
}

mysqli_stmt_close($stmt);
?>
