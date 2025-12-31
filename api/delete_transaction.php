<?php
include 'db_connect.php';

// Get the posted data
$data = json_decode(file_get_contents("php://input"));

if(isset($data->id)) {
    $id = $conn->real_escape_string($data->id);

    $sql = "DELETE FROM transactions WHERE id='$id'";

    if ($conn->query($sql) === TRUE) {
        echo json_encode(["message" => "Transaction deleted successfully"]);
    } else {
        http_response_code(500);
        echo json_encode(["error" => "Error deleting record: " . $conn->error]);
    }
} else {
    http_response_code(400);
    echo json_encode(["error" => "ID not provided"]);
}

$conn->close();
?>
