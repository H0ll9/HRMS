<?php
require_once "../db/config.php";

$data = json_decode(file_get_contents("php://input"), true);

// Add this right after json_decode
if (empty($data['name']) || empty($data['email'])) {
    echo json_encode(["success" => false, "message" => "Name and email are required"]);
    exit;
}

// Also validate email format
if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    echo json_encode(["success" => false, "message" => "Invalid email format"]);
    exit;
}

$name = $conn->real_escape_string($data['name']);
$email = $conn->real_escape_string($data['email']);
$phone = $conn->real_escape_string($data['phone'] ?? '');
$department = $conn->real_escape_string($data['department'] ?? '');
$role = $conn->real_escape_string($data['role'] ?? 'employee');
$plain_password = $data['password'] ?? 'password123';
$hashed_password = password_hash($plain_password, PASSWORD_DEFAULT);


$check_sql = "SELECT id FROM employees WHERE email = '$email'";
$check_result = $conn->query($check_sql);

if ($check_result->num_rows > 0) {
    echo json_encode(["success" => false, "message" => "Email already exists"]);
    exit;
}

$sql = "INSERT INTO employees (name, email, password, phone, department, role) 
        VALUES ('$name', '$email', '$hashed_password', '$phone', '$department', '$role')";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "message" => "Employee added successfully", "emp_id" => $conn->insert_id]);
} else {
    echo json_encode(["success" => false, "message" => "Failed to add employee: " . $conn->error]);
}
?>


