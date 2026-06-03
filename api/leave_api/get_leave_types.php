<?php
require_once "../db/config.php";

$sql = "SELECT id, name, default_days FROM leave_types ORDER BY id ASC";
$result = $conn->query($sql);

$leave_types = [];
while ($row = $result->fetch_assoc()) {
    $leave_types[] = $row;
}

echo json_encode(["success" => true, "data" => $leave_types]);
?>
