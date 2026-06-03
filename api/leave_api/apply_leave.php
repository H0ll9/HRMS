<?php
require_once "../db/config.php";

$data = json_decode(file_get_contents("php://input"), true);

$emp_id = intval($data['emp_id']);
$leave_type_id = intval($data['leave_type_id']);
$start_date = $conn->real_escape_string($data['start_date']);
$end_date = $conn->real_escape_string($data['end_date']);
$total_days = intval($data['total_days']);
$reason = $conn->real_escape_string($data['reason'] ?? '');

$balance_sql = "SELECT remaining_days FROM leave_balances WHERE emp_id = $emp_id AND leave_type_id = $leave_type_id";
$balance_result = $conn->query($balance_sql);

if ($balance_result->num_rows == 0) {
    echo json_encode(["success" => false, "message" => "Leave balance not found for this employee"]);
    exit;
}

$balance = $balance_result->fetch_assoc();

if ($balance['remaining_days'] < $total_days) {
    echo json_encode(["success" => false, "message" => "Insufficient leave balance. Available: " . $balance['remaining_days'] . " days"]);
    exit;
}

$sql = "INSERT INTO leave_applications (emp_id, leave_type_id, start_date, end_date, total_days, reason) 
        VALUES ($emp_id, $leave_type_id, '$start_date', '$end_date', $total_days, '$reason')";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "message" => "Leave application submitted successfully", "application_id" => $conn->insert_id]);
} else {
    echo json_encode(["success" => false, "message" => "Failed to submit leave application: " . $conn->error]);
}
?>
