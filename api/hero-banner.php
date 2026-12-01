<?php
/**
 * Singleton, not a list: the homepage has exactly one hero banner, always
 * id=1. GET is public (the homepage itself reads it); PUT requires an admin
 * session. No POST/DELETE — the row always exists once seeded.
 */
require_once __DIR__ . '/lib/response.php';
require_once __DIR__ . '/lib/auth.php';
require_once __DIR__ . '/lib/db.php';

bootstrap();

$pdo = db();
$fields = ['ribbon_text', 'headline', 'headline_accent', 'subtext', 'primary_cta_label', 'secondary_cta_label', 'banner_image_url', 'banner_image_alt'];

switch ($_SERVER['REQUEST_METHOD']) {
  case 'GET':
    $stmt = $pdo->query('SELECT * FROM hero_banner WHERE id = 1');
    $row = $stmt->fetch();
    if (!$row) jsonError('Hero banner has not been seeded yet', 404);
    jsonResponse($row);
    break;

  case 'PUT':
    requireAuth();
    $input = jsonInput();
    $payload = [];
    foreach ($fields as $field) {
      if (!array_key_exists($field, $input)) continue;
      $value = $input[$field];
      $payload[$field] = $value === '' ? null : $value;
    }
    if (empty($payload)) jsonError('No fields provided');
    $set = implode(', ', array_map(fn($c) => "`$c` = ?", array_keys($payload)));
    $stmt = $pdo->prepare("UPDATE hero_banner SET $set WHERE id = 1");
    $stmt->execute(array_values($payload));
    jsonResponse(['ok' => true]);
    break;

  default:
    jsonError('Method not allowed', 405);
}
