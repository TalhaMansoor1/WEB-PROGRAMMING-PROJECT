<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

require_once __DIR__ . '/includes/db.php';

$email = filter_input(INPUT_POST, 'email', FILTER_SANITIZE_EMAIL);
if (!$email || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please provide a valid email.']);
    exit;
}

$stmt = $mysqli->prepare('INSERT INTO subscriptions (email, created_at) VALUES (?, NOW())');
if (!$stmt) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'DB error']);
    exit;
}
$stmt->bind_param('s', $email);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Subscribed successfully']);
} else {
    if ($mysqli->errno === 1062) {
        http_response_code(409);
        echo json_encode(['success' => false, 'message' => 'Email already subscribed']);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Unable to save email']);
    }
}
?>