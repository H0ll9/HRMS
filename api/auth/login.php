<?php
require_once "../db/config.php";

$data = json_decode(file_get_contents("php://input"), true);


if (!isset($data['email']) || !isset($data['password'])) {
    echo json_encode(["success" => false, "message" => "Email and password are required"]);
    exit;
}

$email = $conn->real_escape_string($data['email']);
$password = $data['password'];


$sql = "SELECT id, name, email, password, role, status FROM employees WHERE email = '$email'";
$result = $conn->query($sql);

if ($result->num_rows == 0) {
    echo json_encode(["success" => false, "message" => "Invalid email or password"]);
    exit;
}

$user = $result->fetch_assoc();

if ($user['status'] != 'active') {
    echo json_encode(["success" => false, "message" => "Your account is inactive. Please contact HR"]);
    exit;
}

if (password_verify($password, $user['password'])) {
    unset($user['password']);
    echo json_encode(["success" => true, "message" => "Login successful", "user" => $user]);
} else {
    echo json_encode(["success" => false, "message" => "Invalid email or password"]);
}
?>
