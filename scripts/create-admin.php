<?php
/**
 * Creates (or resets the password of) one admin login.
 * Usage: "C:\xampp\php\php.exe" scripts/create-admin.php <email> <password> [name]
 */

require_once __DIR__ . '/../api/lib/db.php';

[$script, $email, $password, $name] = array_pad($argv, 4, null);

if (!$email || !$password) {
  fwrite(STDERR, "Usage: php scripts/create-admin.php <email> <password> [name]\n");
  exit(1);
}

$hash = password_hash($password, PASSWORD_DEFAULT);
$pdo = db();
$stmt = $pdo->prepare(
  'INSERT INTO admins (email, password_hash, name) VALUES (?, ?, ?)
   ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), name = VALUES(name)'
);
$stmt->execute([$email, $hash, $name ?? '']);

echo "Admin account ready: $email\n";
