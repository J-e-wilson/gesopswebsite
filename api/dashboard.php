<?php
require_once __DIR__ . '/lib/response.php';
require_once __DIR__ . '/lib/auth.php';
require_once __DIR__ . '/lib/db.php';
require_once __DIR__ . '/lib/resources.php';

bootstrap();
requireAuth();

$pdo = db();
$out = [];

foreach (resourceConfig() as $key => $config) {
  $table = $config['table'];
  $stmt = $pdo->query("SELECT COUNT(*) AS count, MAX(updated_at) AS last_updated FROM `$table`");
  $row = $stmt->fetch();
  $out[] = [
    'key' => $key,
    'count' => (int) $row['count'],
    'last_updated' => $row['last_updated'],
  ];
}

jsonResponse($out);
