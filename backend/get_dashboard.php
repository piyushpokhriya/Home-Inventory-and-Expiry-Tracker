<?php
header("Content-Type: application/json");

require_once "config/db.php";

if (empty($_GET['user_id'])) {
    echo json_encode(["status" => "error", "message" => "Missing user_id"]);
    exit();
}

$user_id = (int) $_GET['user_id'];

// Total items
$stmt = mysqli_prepare($conn, "SELECT COUNT(*) AS total FROM items WHERE user_id = ?");
mysqli_stmt_bind_param($stmt, "i", $user_id);
mysqli_stmt_execute($stmt);
$totalRow = mysqli_fetch_assoc(mysqli_stmt_get_result($stmt));
mysqli_stmt_close($stmt);

// Expiring soon count
$stmt = mysqli_prepare($conn,
    "SELECT COUNT(*) AS expiring FROM items
     WHERE user_id = ?
     AND expiry_date IS NOT NULL
     AND expiry_date != ''
     AND DATEDIFF(expiry_date, CURDATE()) BETWEEN 0 AND 3"
);
mysqli_stmt_bind_param($stmt, "i", $user_id);
mysqli_stmt_execute($stmt);
$expiringRow = mysqli_fetch_assoc(mysqli_stmt_get_result($stmt));
mysqli_stmt_close($stmt);

// Expired items count
$stmt = mysqli_prepare($conn,
    "SELECT COUNT(*) AS expired FROM items
     WHERE user_id = ?
     AND expiry_date IS NOT NULL
     AND expiry_date != ''
     AND expiry_date < CURDATE()"
);
mysqli_stmt_bind_param($stmt, "i", $user_id);
mysqli_stmt_execute($stmt);
$expiredRow = mysqli_fetch_assoc(mysqli_stmt_get_result($stmt));
mysqli_stmt_close($stmt);

// Latest 5 expiry items
$stmt = mysqli_prepare($conn,
    "SELECT item_name, category, expiry_date,
            DATEDIFF(expiry_date, CURDATE()) AS days_left
     FROM items
     WHERE user_id = ?
     AND expiry_date IS NOT NULL
     AND expiry_date != ''
     AND DATEDIFF(expiry_date, CURDATE()) BETWEEN 0 AND 3
     ORDER BY expiry_date ASC
     LIMIT 5"
);
mysqli_stmt_bind_param($stmt, "i", $user_id);
mysqli_stmt_execute($stmt);

$expiry_items = [];
$expiryResult = mysqli_stmt_get_result($stmt);

while ($row = mysqli_fetch_assoc($expiryResult)) {
    $expiry_items[] = $row;
}

mysqli_stmt_close($stmt);

// Latest 5 recent items with unit
$stmt = mysqli_prepare($conn,
    "SELECT item_name, category, quantity, unit, item_type
     FROM items
     WHERE user_id = ?
     ORDER BY id DESC
     LIMIT 5"
);
mysqli_stmt_bind_param($stmt, "i", $user_id);
mysqli_stmt_execute($stmt);

$recent_items = [];
$recentResult = mysqli_stmt_get_result($stmt);

while ($row = mysqli_fetch_assoc($recentResult)) {
    $recent_items[] = $row;
}

mysqli_stmt_close($stmt);

// Smart combinations count
$comboStmt = mysqli_prepare($conn, "SELECT id FROM combinations");
mysqli_stmt_execute($comboStmt);
$comboResult = mysqli_stmt_get_result($comboStmt);

$smartCount = 0;

while ($combo = mysqli_fetch_assoc($comboResult)) {
    $combination_id = (int) $combo['id'];

    $itemsStmt = mysqli_prepare($conn,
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

        $checkStmt = mysqli_prepare($conn,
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

    if (count($requiredItems) > 0 && $matchedItems == count($requiredItems)) {
        $smartCount++;
    }
}

mysqli_stmt_close($comboStmt);

echo json_encode([
    "total_items" => $totalRow['total'],
    "expiring_soon" => $expiringRow['expiring'],
    "expired_items" => $expiredRow['expired'],
    "smart_suggestions" => $smartCount,
    "expiry_items" => $expiry_items,
    "recent_items" => $recent_items
]);
?>