<?php
require_once __DIR__ . '/../lib/response.php';
require_once __DIR__ . '/../lib/db.php';

bootstrap();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') jsonError('Method not allowed', 405);

$input = jsonInput();
$email = trim($input['email'] ?? '');
$password = $input['password'] ?? '';

if ($email === '' || $password === '') {
  jsonError('Email and password are required');
}

$stmt = db()->prepare('SELECT id, email, name, password_hash FROM admins WHERE email = ?');
$stmt->execute([$email]);
$admin = $stmt->fetch();

if (!$admin || !password_verify($password, $admin['password_hash'])) {
  jsonError('Invalid email or password', 401);
}

session_regenerate_id(true);
$_SESSION['admin_id'] = (int) $admin['id'];

jsonResponse(['id' => (int) $admin['id'], 'email' => $admin['email'], 'name' => $admin['name']]);
