<?php
require_once "../db/config.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['id'])) {
    echo json_encode(["success" => false, "message" => "Employee ID is required"]);
    exit;
}

$id = intval($data['id']);

$sql = "UPDATE employees SET status = 'inactive' WHERE id = $id";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "message" => "Employee deactivated successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Failed to deactivate employee"]);
}
?>
