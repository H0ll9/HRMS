<?php
// Enable all error reporting
error_reporting(E_ALL);
ini_set('display_errors', 1);
ini_set('log_errors', 1);

// Create a debug log
$debug_log = '/var/log/login_debug.log';

function debug_log($msg) {
    global $debug_log;
    file_put_contents($debug_log, date('Y-m-d H:i:s') . " - " . $msg . PHP_EOL, FILE_APPEND);
}

debug_log("=== New Request ===");
debug_log("Method: " . $_SERVER['REQUEST_METHOD']);
debug_log("URI: " . $_SERVER['REQUEST_URI']);
debug_log("Content-Type: " . ($_SERVER['CONTENT_TYPE'] ?? 'not set'));

// Get raw input
$raw_input = file_get_contents('php://input');
debug_log("Raw Input: " . $raw_input);

// Parse JSON
$data = json_decode($raw_input, true);
debug_log("Decoded Data: " . print_r($data, true));

// Check database connection
require_once "../config.php";

debug_log("Database connection attempted");

// Return debug response
echo json_encode([
    "success" => false,
    "debug" => true,
    "message" => "Debug mode - check logs",
    "received_data" => $data,
    "server" => $_SERVER['REQUEST_METHOD']
]);
?>
