<?php
require_once "../db/config.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['id'])) {
    echo json_encode(["success" => false, "message" => "Employee ID is required"]);
    exit;
}

$id = intval($data['id']);
$name = $conn->real_escape_string($data['name']);
$phone = $conn->real_escape_string($data['phone'] ?? '');
$department = $conn->real_escape_string($data['department'] ?? '');
$email = $conn->real_escape_string($data['email'] ?? '');
$role = $conn->real_escape_string($data['role'] ?? 'employee');
$status = $conn->real_escape_string($data['status'] ?? 'active');

$sql = "UPDATE employees SET name='$name', phone='$phone', department='$department', role='$role', status='$status', email='$email' WHERE id=$id";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "message" => "Employee updated successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Failed to update employee: " . $conn->error]);
}
?>
