<?php
require_once "../db/config.php";
$data = json_decode(file_get_contents("php://input"), true);
$emp_id = $data['emp_id'] ?? null; // null = seed all employees

$emp_filter = $emp_id ? "AND e.id = $emp_id" : "";

$sql = "INSERT INTO leave_balances (emp_id, leave_type_id, total_days, used_days, remaining_days)
        SELECT e.id, lt.id, lt.default_days, 0, lt.default_days
        FROM employees e CROSS JOIN leave_types lt
        WHERE e.status = 'active' $emp_filter
        AND NOT EXISTS (
            SELECT 1 FROM leave_balances lb
            WHERE lb.emp_id = e.id AND lb.leave_type_id = lt.id
        )";

$conn->query($sql);
echo json_encode(["success" => true, "seeded" => $conn->affected_rows]);
?>