<?php
require_once "../db/config.php";

$sql = "SELECT id, name, email, phone, department, role, status, created_at FROM employees ORDER BY id DESC";
$result = $conn->query($sql);

$employees = [];
while ($row = $result->fetch_assoc()) {
    $employees[] = $row;
}

echo json_encode(["success" => true, "data" => $employees]);
?>
