<?php
require_once "../db/config.php";

$emp_id = isset($_GET['emp_id']) ? intval($_GET['emp_id']) : 0;

if ($emp_id == 0) {
    echo json_encode(["success" => false, "message" => "Employee ID is required"]);
    exit;
}

$sql = "SELECT lb.emp_id, e.name as employee_name, lt.name as leave_type, 
               lb.total_days, lb.used_days, lb.remaining_days
        FROM leave_balances lb
        JOIN employees e ON lb.emp_id = e.id
        JOIN leave_types lt ON lb.leave_type_id = lt.id
        WHERE lb.emp_id = $emp_id";

$result = $conn->query($sql);

$balances = [];
while ($row = $result->fetch_assoc()) {
    $balances[] = $row;
}

echo json_encode(["success" => true, "data" => $balances]);
?>

