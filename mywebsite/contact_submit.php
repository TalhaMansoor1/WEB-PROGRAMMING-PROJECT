<?php
header('Content-Type: application/json');

require_once __DIR__ . '/includes/db.php';

$name = '';
$email = '';
$message = '';

$postEmail = filter_input(INPUT_POST, 'email', FILTER_SANITIZE_EMAIL);
if ($postEmail !== null) {
    $name = trim(filter_input(INPUT_POST, 'name', FILTER_SANITIZE_FULL_SPECIAL_CHARS) ?? '');
    $email = trim($postEmail);
    $message = trim(filter_input(INPUT_POST, 'message', FILTER_UNSAFE_RAW) ?? '');
} else {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    $name = trim($data['name'] ?? '');
    $email = trim($data['email'] ?? '');
    $message = trim($data['message'] ?? '');
}

if (!$email || !filter_var($email, FILTER_VALIDATE_EMAIL) || !$message) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Valid email and message are required.']);
    exit;
}

$stmt = $mysqli->prepare('INSERT INTO inquiries (name, email, message, created_at) VALUES (?, ?, ?, NOW())');
if (!$stmt) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'DB prepare failed']);
    exit;
}
$stmt->bind_param('sss', $name, $email, $message);
$ok = $stmt->execute();

if ($ok) {
    echo json_encode(['success' => true, 'message' => 'Message sent successfully']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'DB insert failed']);
}
?>