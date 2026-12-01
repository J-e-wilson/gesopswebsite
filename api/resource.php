<?php
require_once __DIR__ . '/lib/response.php';
require_once __DIR__ . '/lib/auth.php';
require_once __DIR__ . '/lib/db.php';
require_once __DIR__ . '/lib/resources.php';

bootstrap();

$pdo = db();
$configs = resourceConfig();

// Relation lookup: GET /api/resource.php?relation=service_provider_categories
// Used by the admin form to populate a <select> for a 'relation' field.
if (isset($_GET['relation'])) {
  $relations = relationTables();
  $table = $_GET['relation'];
  if (!isset($relations[$table])) {
    jsonError('Unknown relation', 404);
  }
  $labelField = $relations[$table];
  $stmt = $pdo->prepare("SELECT id, `$labelField` AS label FROM `$table` ORDER BY `$labelField` ASC");
  $stmt->execute();
  jsonResponse($stmt->fetchAll());
}

$resourceKey = $_GET['resource'] ?? '';
if (!isset($configs[$resourceKey])) {
  jsonError('Unknown resource', 404);
}
$config = $configs[$resourceKey];
$table = $config['table'];
$fields = $config['fields'];
$booleans = $config['booleans'] ?? [];
$orderBy = $config['order_by'] ?? 'sort_order';
$id = isset($_GET['id']) ? (int) $_GET['id'] : null;

function readPayload(array $fields, array $booleans, array $input): array {
  $out = [];
  foreach ($fields as $field) {
    if (!array_key_exists($field, $input)) continue;
    $value = $input[$field];
    if (in_array($field, $booleans, true)) {
      $value = $value ? 1 : 0;
    }
    if ($value === '') $value = null;
    $out[$field] = $value;
  }
  return $out;
}

// Cast explicitly rather than trust PDO's driver-dependent numeric typing:
// id/sort_order/category_id must come back as JSON numbers (the frontend
// types them as `number`), and is_institution etc. as real true/false (typed
// `boolean`) instead of a stray "5"/0/1.
/** A readable reason for the admin form, never the raw driver message. */
function saveErrorMessage(PDOException $e): string {
  $msg = $e->getMessage();
  if (str_contains($msg, 'Duplicate')) return 'A record with these details already exists.';
  if (str_contains($msg, 'Data too long') && preg_match("/column '([a-z_]+)'/", $msg, $m)) {
    return 'The ' . str_replace('_', ' ', $m[1]) . ' is too long. Please shorten it and save again.';
  }
  return 'Could not save.';
}

function castRow(array $row, array $booleans): array {
  foreach (['id', 'sort_order', 'category_id'] as $field) {
    if (array_key_exists($field, $row) && $row[$field] !== null) {
      $row[$field] = (int) $row[$field];
    }
  }
  foreach ($booleans as $field) {
    if (array_key_exists($field, $row)) {
      $row[$field] = (bool) $row[$field];
    }
  }
  return $row;
}

switch ($_SERVER['REQUEST_METHOD']) {
  case 'GET':
    if ($id !== null) {
      $stmt = $pdo->prepare("SELECT * FROM `$table` WHERE id = ?");
      $stmt->execute([$id]);
      $row = $stmt->fetch();
      if (!$row) jsonError('Not found', 404);
      jsonResponse(castRow($row, $booleans));
    }
    $stmt = $pdo->prepare("SELECT * FROM `$table` ORDER BY `$orderBy` ASC");
    $stmt->execute();
    jsonResponse(array_map(fn($row) => castRow($row, $booleans), $stmt->fetchAll()));
    break;

  case 'POST':
    requireAuth();
    $payload = readPayload($fields, $booleans, jsonInput());
    if (empty($payload)) jsonError('No fields provided');
    // New rows go to the end of the current order.
    $maxStmt = $pdo->query("SELECT COALESCE(MAX(`$orderBy`), -1) + 1 FROM `$table`");
    $payload[$orderBy] = (int) $maxStmt->fetchColumn();
    $cols = array_keys($payload);
    $placeholders = implode(', ', array_fill(0, count($cols), '?'));
    $colList = implode(', ', array_map(fn($c) => "`$c`", $cols));
    $stmt = $pdo->prepare("INSERT INTO `$table` ($colList) VALUES ($placeholders)");
    try {
      $stmt->execute(array_values($payload));
    } catch (PDOException $e) {
      jsonError(saveErrorMessage($e), 400);
    }
    jsonResponse(['id' => (int) $pdo->lastInsertId()], 201);
    break;

  case 'PUT':
    requireAuth();
    if ($id === null) jsonError('Missing id');
    $input = jsonInput();
    $payload = readPayload($fields, $booleans, $input);
    // Reordering (move up/down in the admin list) sets sort_order directly —
    // not part of the editable-field whitelist, but a legitimate PUT target.
    if (array_key_exists($orderBy, $input)) {
      $payload[$orderBy] = (int) $input[$orderBy];
    }
    if (empty($payload)) jsonError('No fields provided');
    $set = implode(', ', array_map(fn($c) => "`$c` = ?", array_keys($payload)));
    $stmt = $pdo->prepare("UPDATE `$table` SET $set WHERE id = ?");
    try {
      $stmt->execute([...array_values($payload), $id]);
    } catch (PDOException $e) {
      jsonError(saveErrorMessage($e), 400);
    }
    jsonResponse(['ok' => true]);
    break;

  case 'DELETE':
    requireAuth();
    if ($id === null) jsonError('Missing id');
    $stmt = $pdo->prepare("DELETE FROM `$table` WHERE id = ?");
    $stmt->execute([$id]);
    jsonResponse(['ok' => true]);
    break;

  default:
    jsonError('Method not allowed', 405);
}
