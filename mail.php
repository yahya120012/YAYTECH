<?php

require __DIR__ . '/vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\src\Exception;

$mail = new PHPMailer(true);

try {
    // SMTP Ayarları
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'websitewibe@gmail.com';      // kendi mailin
    $mail->Password   = 'jghl xoix mthn ighe';         // gmail app password
    $mail->SMTPSecure = 'tls';
    $mail->Port       = 587;
    $mail->CharSet    = 'UTF-8';

    // Gönderici & Alıcı
    $mail->setFrom('websitewibe@gmail.com', 'Web Site');
    $mail->addAddress('websitewibe@gmail.com'); // kendine gelsin

    // Form verileri
    $projectName  = $_POST['projectName'] ?? '';
    $contactName  = $_POST['contactName'] ?? '';
    $contactEmail = $_POST['contactEmail'] ?? '';
    $contactPhone = $_POST['contactPhone'] ?? '';
    $projectNotes = $_POST['projectNotes'] ?? '';

    // Mail içeriği
    $mail->isHTML(true);
    $mail->Subject = "Yeni Teklif Formu";
    $mail->Body = "
        <b>Proje:</b> $projectName <br>
        <b>Ad Soyad:</b> $contactName <br>
        <b>Email:</b> $contactEmail <br>
        <b>Telefon:</b> $contactPhone <br>
        <b>Not:</b> $projectNotes
    ";

    $mail->send();
    echo "✅ Mail başarıyla gönderildi!";
} catch (Exception $e) {
    echo "❌ Mail Hatası: {$mail->ErrorInfo}";
}
