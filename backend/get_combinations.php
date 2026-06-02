<?php
header("Content-Type: application/json");

require_once "config/db.php";

if (empty($_GET['user_id'])) {
    echo json_encode(["status" => "error", "message" => "Missing user_id"]);
    exit();
}

$user_id = (int) $_GET['user_id'];

$comboStmt = mysqli_prepare($conn, "SELECT id, combination_name FROM combinations");
mysqli_stmt_execute($comboStmt);
$comboResult = mysqli_stmt_get_result($comboStmt);

$availableCombinations = [];

while ($combo = mysqli_fetch_assoc($comboResult)) {
    $combination_id = (int) $combo['id'];

    $itemsStmt = mysqli_prepare(
        $conn,
        "SELECT item_name FROM combination_items WHERE combination_id = ?"
    );

    mysqli_stmt_bind_param($itemsStmt, "i", $combination_id);
    mysqli_stmt_execute($itemsStmt);
    $itemsResult = mysqli_stmt_get_result($itemsStmt);

    $requiredItems = [];
    $matchedItems = 0;

    while ($item = mysqli_fetch_assoc($itemsResult)) {
        $requiredItem = trim($item['item_name']);
        $requiredItems[] = $requiredItem;

        $checkStmt = mysqli_prepare(
            $conn,
            "SELECT id FROM items 
             WHERE user_id = ? 
             AND LOWER(TRIM(item_name)) = LOWER(TRIM(?)) 
             AND quantity > 0"
        );

        mysqli_stmt_bind_param($checkStmt, "is", $user_id, $requiredItem);
        mysqli_stmt_execute($checkStmt);
        mysqli_stmt_store_result($checkStmt);

        if (mysqli_stmt_num_rows($checkStmt) > 0) {
            $matchedItems++;
        }

        mysqli_stmt_close($checkStmt);
    }

    mysqli_stmt_close($itemsStmt);

    // Show combination only when ALL required items are available
    if (count($requiredItems) > 0 && $matchedItems == count($requiredItems)) {
        $availableCombinations[] = [
            "combination_name" => $combo['combination_name'],
            "required_items" => implode(", ", $requiredItems),
            "matched" => $matchedItems,
            "total_required" => count($requiredItems)
        ];
    }
}

mysqli_stmt_close($comboStmt);

echo json_encode($availableCombinations);
?>