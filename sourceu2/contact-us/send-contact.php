<?php
declare(strict_types=1);

function respond(int $status, string $title, string $message): void
{
    http_response_code($status);
    header('Content-Type: text/html; charset=UTF-8');
    header('Cache-Control: no-store');
    $title = htmlspecialchars($title, ENT_QUOTES, 'UTF-8');
    $message = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');
    echo <<<HTML
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{$title} | SourceU</title>
<link rel="stylesheet" href="../sourceu.css">
<link rel="stylesheet" href="contact.css">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
</head>
<body class="contact-page">
<main class="contact-section">
<div class="contact-wrap">
<section class="contact-panel">
<h1>{$title}</h1>
<p>{$message}</p>
<a class="cta" href="./#message">Back to Contact Us</a>
</section>
</div>
</main>
</body>
</html>
HTML;
    exit;
}

function field(string $key): string
{
    $value = $_POST[$key] ?? '';
    return is_string($value) ? trim($value) : '';
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, 'Open the contact form', 'Please submit your enquiry from the Contact Us page.');
}

if (field('_honey') !== '') {
    respond(200, 'Thank you', 'Your request has been received.');
}

$name = field('name');
$email = field('email');
$phone = field('phone');
$message = field('message');

if ($name === '' || strlen($name) > 480 || strlen($email) > 120
    || !filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $email)
    || strlen($phone) > 160 || $message === '' || strlen($message) > 2400) {
    respond(422, 'Check your details', 'Enter your name, a valid email address, and a message, then try again.');
}

$headers = [
    'From' => 'SourceU Contact <website@hype.ph>',
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
];
$body = "Name: {$name}\nEmail: {$email}\nPhone: {$phone}\n\nMessage:\n{$message}";
$sent = function_exists('mail') && @mail(
    'bongcapina@gmail.com',
    'New SourceU contact enquiry',
    chunk_split(base64_encode($body)),
    $headers
);

if (!$sent) {
    error_log('SourceU contact form: server mail transport did not accept the message.');
    respond(503, 'Message could not be sent', 'Please try again later or call our Sydney office at +61 489 943 328.');
}

respond(200, 'Thank you for getting in touch', 'Your message was submitted to our mail server.');
