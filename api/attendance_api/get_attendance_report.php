<?php
require_once "../db/config.php";

$date = isset($_GET['date']) ? $conn->real_escape_string($_GET['date']) : date('Y-m-d');

$sql = "SELECT a.id, a.emp_id, e.name as employee_name, a.date, a.check_in_time, a.check_out_time, a.status
        FROM attendance a
        JOIN employees e ON a.emp_id = e.id
        WHERE a.date = '$date'
        ORDER BY e.name ASC";

$result = $conn->query($sql);

$attendance = [];
while ($row = $result->fetch_assoc()) {
    $attendance[] = $row;
}

$summary = [
    'total_present' => 0,
    'total_absent' => 0,
    'total_half_day' => 0
];

foreach ($attendance as $record) {
    if ($record['status'] == 'present') $summary['total_present']++;
    elseif ($record['status'] == 'absent') $summary['total_absent']++;
    elseif ($record['status'] == 'half_day') $summary['total_half_day']++;
}

echo json_encode(["success" => true, "date" => $date, "data" => $attendance, "summary" => $summary]);
?>
