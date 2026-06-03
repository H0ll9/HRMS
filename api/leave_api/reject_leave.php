<?php
require_once "../db/config.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['application_id'])) {
    echo json_encode(["success" => false, "message" => "Application ID is required"]);
    exit;
}

$app_id = intval($data['application_id']);
$remarks = $conn->real_escape_string($data['remarks'] ?? '');

$sql = "UPDATE leave_applications SET status = 'rejected' WHERE id = $app_id";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "message" => "Leave rejected successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Failed to reject leave"]);
}
?>
