<?php
require_once '../includes/db.php';

if (!isset($_GET['id'])) {
    echo "No inquiry ID provided.";
    exit;
}

$id = intval($_GET['id']);
$stmt = $pdo->prepare("SELECT * FROM inquiries WHERE id = :id");
$stmt->execute(['id' => $id]);
$inquiry = $stmt->fetch();

if (!$inquiry) {
    echo "Inquiry not found.";
    exit;
}

?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>View Inquiry</title>
    <link rel="stylesheet" href="../assets/css/style.css">
</head>
<body>
    <?php include '../includes/header.php'; ?>

    <div class="container">
        <h1>Inquiry Details</h1>
        <div class="inquiry-details">
            <p><strong>Name:</strong> <?php echo htmlspecialchars($inquiry['name']); ?></p>
            <p><strong>Email:</strong> <?php echo htmlspecialchars($inquiry['email']); ?></p>
            <p><strong>Message:</strong></p>
            <p><?php echo nl2br(htmlspecialchars($inquiry['message'])); ?></p>
            <p><strong>Submitted On:</strong> <?php echo htmlspecialchars($inquiry['submitted_on']); ?></p>
        </div>
        <a href="inquiries.php" class="btn">Back to Inquiries</a>
    </div>

    <?php include '../includes/footer.php'; ?>
</body>
</html>