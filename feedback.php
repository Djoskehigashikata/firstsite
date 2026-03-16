<?php
$file = 'messages.txt';
$name = $_POST['name'] ?? '';
$message = $_POST['message'] ?? '';

if (empty($name) || empty($message)) {
    echo 'Заполните все поля';
    exit;
}

$data = "Имя: $name\nСообщение: $message\nДата: " . date('Y-m-d H:i:s') . "\n---\n";

if (file_put_contents($file, $data, FILE_APPEND | LOCK_EX)) {
    echo 'Сообщение успешно отправлено';
} else {
    echo 'Ошибка сохранения';
}
?>