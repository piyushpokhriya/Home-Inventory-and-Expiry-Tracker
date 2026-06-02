<?php
header("Content-Type: application/json");

require_once "config/db.php";

$required = ['user_id', 'item_name', 'category', 'quantity', 'unit', 'purchase_date'];

foreach ($required as $field) {
    if (empty($_POST[$field])) {
        echo json_encode(["status" => "error", "message" => "Missing required field: $field"]);
        exit();
    }
}

$user_id = (int) $_POST['user_id'];
$item_name = trim($_POST['item_name']);
$category = trim($_POST['category']);
$quantity = (int) $_POST['quantity'];
$unit = trim($_POST['unit']);
$purchase_date = trim($_POST['purchase_date']);
$expiry_date = !empty($_POST['expiry_date']) ? trim($_POST['expiry_date']) : null;

$stmt = mysqli_prepare($conn,
    "INSERT INTO items (user_id, item_name, category, quantity, unit, purchase_date, expiry_date)
     VALUES (?, ?, ?, ?, ?, ?, ?)"
);

mysqli_stmt_bind_param(
    $stmt,
    "ississs",
    $user_id,
    $item_name,
    $category,
    $quantity,
    $unit,
    $purchase_date,
    $expiry_date
);

if (mysqli_stmt_execute($stmt)) {
    echo json_encode(["status" => "success", "message" => "Item added successfully"]);
} else {
    echo json_encode(["status" => "error", "message" => "Item not added"]);
}

mysqli_stmt_close($stmt);
?>