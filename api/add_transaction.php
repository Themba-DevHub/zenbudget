<?php
include 'db_connect.php';

// Get the posted data
$data = json_decode(file_get_contents("php://input"));

if(isset($data->description) && isset($data->amount) && isset($data->type) && isset($data->category) && isset($data->date)) {
    $description = $conn->real_escape_string($data->description);
    $amount = $conn->real_escape_string($data->amount);
    $type = $conn->real_escape_string($data->type);
    $category = $conn->real_escape_string($data->category);
    $date = $conn->real_escape_string($data->date);

    $sql = "INSERT INTO transactions (description, amount, type, category, date) VALUES ('$description', '$amount', '$type', '$category', '$date')";

    if ($conn->query($sql) === TRUE) {
        $last_id = $conn->insert_id;
        echo json_encode(["message" => "Transaction added successfully", "id" => (string)$last_id]);
    } else {
        http_response_code(500);
        echo json_encode(["error" => "Error: " . $sql . "<br>" . $conn->error]);
    }
} else {
    http_response_code(400);
    echo json_encode(["error" => "Incomplete data"]);
}

$conn->close();
?>
