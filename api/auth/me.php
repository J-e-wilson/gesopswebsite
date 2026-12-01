<?php
require_once __DIR__ . '/../lib/response.php';
require_once __DIR__ . '/../lib/db.php';

bootstrap();

$id = $_SESSION['admin_id'] ?? null;
if ($id === null) {
  jsonResponse(['session' => null]);
}

$stmt = db()->prepare('SELECT id, email, name FROM admins WHERE id = ?');
$stmt->execute([$id]);
$admin = $stmt->fetch();

if (!$admin) {
  // Account removed since the session was created.
  $_SESSION = [];
  session_destroy();
  jsonResponse(['session' => null]);
}

jsonResponse(['session' => ['id' => (int) $admin['id'], 'email' => $admin['email'], 'name' => $admin['name']]]);
