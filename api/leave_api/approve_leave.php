<?php
require_once "../db/config.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['application_id'])) {
    echo json_encode(["success" => false, "message" => "Application ID is required"]);
    exit;
}

$app_id = intval($data['application_id']);

$app_sql = "SELECT emp_id, leave_type_id, total_days FROM leave_applications WHERE id = $app_id AND status = 'pending'";
$app_result = $conn->query($app_sql);

if ($app_result->num_rows == 0) {
    echo json_encode(["success" => false, "message" => "Application not found or already processed"]);
    exit;
}

$application = $app_result->fetch_assoc();
$emp_id = $application['emp_id'];
$leave_type_id = $application['leave_type_id'];
$total_days = $application['total_days'];

$conn->begin_transaction();

$update_app = "UPDATE leave_applications SET status = 'approved' WHERE id = $app_id";
$app_success = $conn->query($update_app);

$update_balance = "UPDATE leave_balances 
                   SET used_days = used_days + $total_days, 
                       remaining_days = remaining_days - $total_days 
                   WHERE emp_id = $emp_id AND leave_type_id = $leave_type_id";
$balance_success = $conn->query($update_balance);

if ($app_success && $balance_success) {
    $conn->commit();
    echo json_encode(["success" => true, "message" => "Leave approved successfully"]);
} else {
    $conn->rollback();
    echo json_encode(["success" => false, "message" => "Failed to approve leave"]);
}
?>
