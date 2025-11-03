<?php
// Check if the form was submitted via POST
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // Sanitize and validate input data
    $name = filter_var(trim($_POST["name"]), FILTER_SANITIZE_STRING);
    $email = filter_var(trim($_POST["email"]), FILTER_SANITIZE_EMAIL);
    $subject = filter_var(trim($_POST["subject"]), FILTER_SANITIZE_STRING);
    $message = filter_var(trim($_POST["message"]), FILTER_SANITIZE_STRING);
    
    // Validate required fields
    if (empty($name) || empty($email) || empty($subject) || empty($message)) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Please fill in all required fields."]);
        exit;
    }
    
    // Validate email format
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Please enter a valid email address."]);
        exit;
    }
    
    // Email configuration
    $to = "lp589304@gmail.com"; // Replace with your email
    $email_subject = "Portfolio Contact: " . $subject;
    
    // Email headers
    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    $headers .= "From: " . $email . "\r\n";
    $headers .= "Reply-To: " . $email . "\r\n";
    
    // Email body
    $email_body = "
    <html>
    <head>
        <title>New Contact Form Submission</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #3498db; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background: #f9f9f9; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #2c3e50; }
            .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h2>New Contact Form Submission</h2>
            </div>
            <div class='content'>
                <div class='field'>
                    <span class='label'>Name:</span><br>
                    " . htmlspecialchars($name) . "
                </div>
                <div class='field'>
                    <span class='label'>Email:</span><br>
                    " . htmlspecialchars($email) . "
                </div>
                <div class='field'>
                    <span class='label'>Subject:</span><br>
                    " . htmlspecialchars($subject) . "
                </div>
                <div class='field'>
                    <span class='label'>Message:</span><br>
                    " . nl2br(htmlspecialchars($message)) . "
                </div>
            </div>
            <div class='footer'>
                <p>This email was sent from your portfolio contact form.</p>
                <p>Sent on: " . date('Y-m-d H:i:s') . "</p>
            </div>
        </div>
    </body>
    </html>
    ";
    
    // Send email
    if (mail($to, $email_subject, $email_body, $headers)) {
        // Success response
        http_response_code(200);
        echo json_encode([
            "status" => "success", 
            "message" => "Thank you! Your message has been sent successfully. I'll get back to you soon."
        ]);
    } else {
        // Error response
        http_response_code(500);
        echo json_encode([
            "status" => "error", 
            "message" => "Sorry, there was an error sending your message. Please try again later."
        ]);
    }
    
} else {
    // Not a POST request
    http_response_code(405);
    echo json_encode([
        "status" => "error", 
        "message" => "Method not allowed."
    ]);
}

// Simple spam protection (basic honeypot and rate limiting can be added here)
function isSpam($email, $message) {
    // Add your spam detection logic here
    $spamKeywords = ['viagra', 'casino', 'lottery', 'winner', 'free money'];
    $message_lower = strtolower($message);
    
    foreach ($spamKeywords as $keyword) {
        if (strpos($message_lower, $keyword) !== false) {
            return true;
        }
    }
    
    return false;
}

// Log contact attempts (optional)
function logContactAttempt($name, $email, $subject) {
    $log_entry = date('Y-m-d H:i:s') . " - Contact from: $name ($email) - Subject: $subject\n";
    file_put_contents('contact_log.txt', $log_entry, FILE_APPEND | LOCK_EX);
}
?>
