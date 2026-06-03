<?php
require_once "../db/config.php";

$total_employees_sql = "SELECT COUNT(*) as total FROM employees WHERE status = 'active'";
$total_employees = $conn->query($total_employees_sql)->fetch_assoc()['total'];

$pending_leaves_sql = "SELECT COUNT(*) as pending FROM leave_applications WHERE status = 'pending'";
$pending_leaves = $conn->query($pending_leaves_sql)->fetch_assoc()['pending'];

$today = date('Y-m-d');
$present_today_sql = "SELECT COUNT(*) as present FROM attendance WHERE date = '$today' AND status = 'present'";
$present_today = $conn->query($present_today_sql)->fetch_assoc()['present'];

$on_leave_sql = "SELECT COUNT(DISTINCT emp_id) as on_leave 
                 FROM leave_applications 
                 WHERE status = 'approved' 
                 AND start_date <= '$today' 
                 AND end_date >= '$today'";
$on_leave = $conn->query($on_leave_sql)->fetch_assoc()['on_leave'];

echo json_encode([
    "success" => true,
    "data" => [
        "total_employees" => intval($total_employees),
        "pending_leaves" => intval($pending_leaves),
        "present_today" => intval($present_today),
        "on_leave_today" => intval($on_leave)
    ]
]);
?>
