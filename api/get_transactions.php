<?php
include 'db_connect.php';

$sql = "SELECT * FROM transactions ORDER BY date DESC, id DESC";
$result = $conn->query($sql);

$transactions = array();

if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        // Convert numeric strings to numbers for JS consistency
        $row['amount'] = (float)$row['amount'];
        $row['id'] = (string)$row['id']; // React prefers string IDs usually
        $transactions[] = $row;
    }
}

echo json_encode($transactions);

$conn->close();
?>
