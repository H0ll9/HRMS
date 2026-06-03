<?php
require_once "../db/config.php";
$data = json_decode(file_get_contents("php://input"), true);

$id = (int)$data['id'];
$total_days = (int)$data['total_days'];
$used_days = (int)$data['used_days'];
$remaining_days = $total_days - $used_days;

if ($remaining_days < 0) {
    echo json_encode(["success" => false, "message" => "Used days cannot exceed total days"]);
    exit;
}

$sql = "UPDATE leave_balances SET total_days=$total_days, used_days=$used_days, remaining_days=$remaining_days WHERE id=$id";
if ($conn->query($sql)) {
    echo json_encode(["success" => true, "message" => "Balance updated"]);
} else {
    echo json_encode(["success" => false, "message" => $conn->error]);
}
?>