<?php
header("Content-Type: application/json");

require_once "config/db.php";

if (empty($_POST['id']) || empty($_POST['user_id'])) {
    echo json_encode(["status" => "error", "message" => "Missing required fields"]);
    exit();
}

$id = (int) $_POST['id'];
$user_id = (int) $_POST['user_id'];

$stmt = mysqli_prepare(
    $conn,
    "DELETE FROM items WHERE id = ? AND user_id = ?"
);

mysqli_stmt_bind_param($stmt, "ii", $id, $user_id);

if (mysqli_stmt_execute($stmt)) {
    if (mysqli_stmt_affected_rows($stmt) > 0) {
        echo json_encode([
            "status" => "success",
            "message" => "Item deleted successfully"
        ]);
    } else {
        echo json_encode([
            "status" => "error",
            "message" => "Item not found or already deleted"
        ]);
    }
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Item not deleted"
    ]);
}

mysqli_stmt_close($stmt);
?>