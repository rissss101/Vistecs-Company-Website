<?php
// Contact form handler for vistecs.com. Replaces the Node/Express backend.
// Works on PHP 7.0 and newer. Holds no password: the server sends the mail itself.
// In the project, save this as public/api/contact.php

const COMPANY_EMAIL = 'info@vistecs.com';
const MAX_PER_HOUR  = 5; // messages allowed per visitor per hour

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=UTF-8');

function respond($code, $data)
{
    http_response_code($code);
    echo json_encode($data);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['message' => 'Method not allowed.']);
}
// Only accept JSON, which stops other websites from posting to this form.
if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) {
    respond(415, ['message' => 'Invalid request.']);
}

$input = json_decode(file_get_contents('php://input', false, null, 0, 50000), true);
if (!is_array($input)) {
    respond(400, ['message' => 'Invalid request.']);
}

function field($input, $key)
{
    return isset($input[$key]) && is_string($input[$key]) ? trim($input[$key]) : '';
}

// Hidden "website" field: people never see it, so only bots fill it in.
if (field($input, 'website') !== '') {
    respond(200, ['message' => 'Message sent.']);
}

// Line breaks are removed from the name so nobody can add extra email headers.
$name    = trim(preg_replace('/[\x00-\x1F\x7F]+/', ' ', field($input, 'name')));
$email   = field($input, 'email');
$message = field($input, 'message');

$errors = [];
if ($name === '' || strlen($name) > 200) {
    $errors['name'] = 'Please enter your name.';
}
if (strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Please enter a valid email address.';
}
if ($message === '' || strlen($message) > 10000) {
    $errors['message'] = 'Please enter a message (up to 10,000 characters).';
}
if ($errors) {
    respond(422, ['message' => 'Please check the form.', 'errors' => $errors]);
}

// Simple limit per visitor, kept in the server's temporary folder.
$limitFile = sys_get_temp_dir() . '/vistecs-contact-' . md5($_SERVER['REMOTE_ADDR'] ?? '');
$recent = is_file($limitFile) ? json_decode((string) file_get_contents($limitFile), true) : [];
$recent = array_values(array_filter(is_array($recent) ? $recent : [], function ($t) {
    return $t > time() - 3600;
}));
if (count($recent) >= MAX_PER_HOUR) {
    respond(429, ['message' => 'Too many messages. Please try again later or email us directly.']);
}

$subject = '=?UTF-8?B?' . base64_encode('New website enquiry') . '?=';
$body    = "Name: $name\nEmail: $email\n\nMessage:\n$message\n";
$headers = implode("\r\n", [
    'From: Vistecs Website <' . COMPANY_EMAIL . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
]);

$sent = mail(
    COMPANY_EMAIL,
    $subject,
    chunk_split(base64_encode($body)),
    $headers,
    '-f' . COMPANY_EMAIL
);

if (!$sent) {
    error_log('Contact form: mail() failed');
    respond(500, ['message' => 'We could not send your message. Please email us directly.']);
}

$recent[] = time();
@file_put_contents($limitFile, json_encode($recent), LOCK_EX);
respond(200, ['message' => 'Message sent.']);
