
<?php

ini_set('log_errors', '1');
ini_set('error_log', dirname(__DIR__) . '/contact-form-errors.log');
error_reporting(E_ALL);

use PHPMailer\PHPMailer\PHPMailer;

// Load PHPMailer from outside the public directory.
require_once __DIR__ . '/../phpmailer/Exception.php';
require_once __DIR__ . '/../phpmailer/PHPMailer.php';
require_once __DIR__ . '/../phpmailer/SMTP.php';

// Load private SMTP credentials.
$mailConfig = require __DIR__ . '/../mail-config.php';

header('Content-Type: application/json; charset=UTF-8');

function respond(int $status, array $data): void
{
    http_response_code($status);
    echo json_encode($data);
    exit;
}

function cleanInput(string $value): string
{
    return trim($value);
}

function escapeHtml(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

// Accept POST requests only.
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['error' => 'Method not allowed']);
}

// Check request origin.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

if ($origin !== '' && !in_array($origin, [
    'https://chaymafarhat.com',
    'https://www.chaymafarhat.com'
], true)) {
    respond(403, ['error' => 'Invalid origin']);
}

// Decode JSON request.
$body = json_decode(file_get_contents('php://input'), true);

if (!is_array($body)) {
    respond(400, ['error' => 'Invalid request']);
}

// Honeypot spam protection.
if (!empty($body['website'])) {
    respond(200, ['success' => true]);
}

// Read form fields.
$name = cleanInput((string)($body['name'] ?? ''));
$email = cleanInput((string)($body['email'] ?? ''));
$subject = cleanInput((string)($body['subject'] ?? ''));
$message = cleanInput((string)($body['message'] ?? ''));

// Validate required fields.
if ($name === '' || $email === '' || $subject === '' || $message === '') {
    respond(400, ['error' => 'All fields are required']);
}

if (mb_strlen($name) < 2 || mb_strlen($name) > 100) {
    respond(400, ['error' => 'Invalid name']);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254) {
    respond(400, ['error' => 'Please provide a valid email address']);
}

if (mb_strlen($subject) < 5 || mb_strlen($subject) > 150) {
    respond(400, ['error' => 'Invalid subject']);
}

if (mb_strlen($message) < 10 || mb_strlen($message) > 10000) {
    respond(400, ['error' => 'Invalid message']);
}

// Reject email header injection.
if (preg_match('/[\r\n]/', $email . $subject)) {
    respond(400, ['error' => 'Invalid input']);
}

$mailbox = $mailConfig['email'] ?? '';
$password = $mailConfig['password'] ?? '';

if (!$mailbox || !$password) {
    error_log('Contact form: SMTP credentials are not configured.');
    respond(500, ['error' => 'Email service is not configured']);
}

try {
    $mail = new PHPMailer(true);

    $mail->isSMTP();
    $mail->Host = 'smtp.ionos.fr';
    $mail->SMTPAuth = true;
    $mail->Username = $mailbox;
    $mail->Password = $password;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port = 465;
    $mail->CharSet = 'UTF-8';

    $mail->setFrom($mailbox, 'Chayma Farhat Portfolio');
    $mail->addAddress($mailbox);
    $mail->addReplyTo($email, $name);

    $mail->isHTML(true);
    $mail->Subject = 'New Portfolio Message: ' . $subject;

    $mail->Body = '
        <h2>New Portfolio Contact Form Submission</h2>
        <p><strong>Name:</strong> ' . escapeHtml($name) . '</p>
        <p><strong>Email:</strong> ' . escapeHtml($email) . '</p>
        <p><strong>Subject:</strong> ' . escapeHtml($subject) . '</p>
        <h3>Message</h3>
        <p>' . nl2br(escapeHtml($message)) . '</p>
        <hr>
        <p>Sent from <a href="https://chaymafarhat.com">chaymafarhat.com</a></p>
    ';

    $mail->AltBody =
        "New Portfolio Contact Form Submission\n\n" .
        "Name: $name\n" .
        "Email: $email\n" .
        "Subject: $subject\n\n" .
        "Message:\n$message";

    $mail->send();

    respond(200, [
        'success' => true,
        'message' => 'Email sent successfully'
    ]);
} catch (\Throwable $e) {
    error_log('Contact form email error: ' . $e->getMessage());

    respond(500, [
        'error' => 'Failed to send email. Please try again later.'
    ]);
}
