<?php
require_once "../db/config.php";

$sql = "SELECT la.id, la.emp_id, e.name as employee_name, lt.name as leave_type, 
               la.start_date, la.end_date, la.total_days, la.reason, la.applied_on
        FROM leave_applications la
        JOIN employees e ON la.emp_id = e.id
        JOIN leave_types lt ON la.leave_type_id = lt.id
        WHERE la.status = 'pending'
        ORDER BY la.applied_on ASC;";

$result = $conn->query($sql);

$leaves = [];
while ($row = $result->fetch_assoc()) {
    $leaves[] = $row;
}

echo json_encode(["success" => true, "data" => $leaves]);
?>
