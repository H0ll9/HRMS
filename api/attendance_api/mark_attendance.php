<?php
require_once "../db/config.php";

// 1. Get the input
 $input = json_decode(file_get_contents("php://input"), true);

if (!isset($input['emp_id'])) {
    echo json_encode(["success" => false, "message" => "Employee ID missing"]);
    exit;
}

 $emp_id = intval($input['emp_id']);
 $date = date('Y-m-d');
 $check_in_time = date('H:i:s');

// 2. Check if attendance already exists (Secure way)
 $check_sql = "SELECT id FROM attendance WHERE emp_id = ? AND date = ?";
 $stmt = $conn->prepare($check_sql);
 $stmt->bind_param("is", $emp_id, $date); // "i" = integer, "s" = string
 $stmt->execute();
 $check_result = $stmt->get_result();

if ($check_result->num_rows > 0) {
    echo json_encode(["success" => false, "message" => "Attendance already marked for today"]);
    exit;
}

// 3. Insert new attendance (Secure way)
 $sql = "INSERT INTO attendance (emp_id, date, check_in_time, status) VALUES (?, ?, ?, 'present')";
 $stmt = $conn->prepare($sql);
 $stmt->bind_param("iss", $emp_id, $date, $check_in_time);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Attendance marked successfully", "time" => $check_in_time]);
} else {
    echo json_encode(["success" => false, "message" => "Database error: " . $conn->error]);
}

 $stmt->close();
 $conn->close();
?>