<?php
/**
 * Loads scripts/seed-data.json (the real, verified content) into the CMS
 * database. Safe to re-run — every insert is an upsert keyed on the same
 * natural key the schema's UNIQUE constraints enforce.
 *
 * Usage: "C:\xampp\php\php.exe" scripts/seed.php
 */

require_once __DIR__ . '/../api/lib/db.php';

$pdo = db();
$data = json_decode(file_get_contents(__DIR__ . '/seed-data.json'), true);

function upsert(PDO $pdo, string $table, array $rows, array $conflictCols): void {
  if (empty($rows)) return;
  $cols = array_keys($rows[0]);
  $colList = implode(', ', array_map(fn($c) => "`$c`", $cols));
  $placeholders = implode(', ', array_fill(0, count($cols), '?'));
  $updateList = implode(', ', array_map(fn($c) => "`$c` = VALUES(`$c`)", array_diff($cols, $conflictCols)));
  $sql = "INSERT INTO `$table` ($colList) VALUES ($placeholders) ON DUPLICATE KEY UPDATE $updateList";
  $stmt = $pdo->prepare($sql);
  foreach ($rows as $row) {
    $stmt->execute(array_values($row));
  }
  echo "Seeded " . count($rows) . " row(s) into $table.\n";
}

// Hero banner is a singleton — always row id=1, upserted directly rather
// than through the generic natural-key upsert() helper above.
$hero = $data['hero_banner'];
$heroCols = array_keys($hero);
$heroStmt = $pdo->prepare(
  'INSERT INTO hero_banner (id, ' . implode(', ', array_map(fn($c) => "`$c`", $heroCols)) . ')
   VALUES (1, ' . implode(', ', array_fill(0, count($heroCols), '?')) . ')
   ON DUPLICATE KEY UPDATE ' . implode(', ', array_map(fn($c) => "`$c` = VALUES(`$c`)", $heroCols))
);
$heroStmt->execute(array_values($hero));
echo "Seeded hero_banner (singleton).\n";

upsert($pdo, 'carousel_slides', $data['carousel_slides'], ['image_url']);
upsert($pdo, 'board_members', $data['board_members'], ['name']);
upsert($pdo, 'management_team', $data['management_team'], ['name']);

foreach ($data['service_categories'] as $cat) {
  $providers = $cat['providers'];
  unset($cat['providers']);
  $stmt = $pdo->prepare(
    'INSERT INTO service_provider_categories (label, description, sort_order) VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE description = VALUES(description), id = LAST_INSERT_ID(id)'
  );
  $stmt->execute([$cat['label'], $cat['description'], $cat['sort_order']]);
  $categoryId = (int) $pdo->lastInsertId();

  $providerRows = array_values(array_map(
    fn($i, $name) => ['category_id' => $categoryId, 'company_name' => $name, 'sort_order' => $i],
    array_keys($providers),
    $providers,
  ));
  upsert($pdo, 'service_providers', $providerRows, ['category_id', 'company_name']);
}

upsert($pdo, 'district_representatives', array_map(fn($z) => $z + ['note' => 'Representative details for this zone are being updated. In the meantime, reach our head office directly.'], $data['district_representatives']), ['zone_name']);
upsert($pdo, 'past_trustees', $data['past_trustees'], ['name', 'appointed']);
upsert($pdo, 'annual_reports', $data['annual_reports'], ['title']);
upsert($pdo, 'member_engagement_reports', $data['member_engagement_reports'], ['title', 'published_date']);
upsert($pdo, 'forms', $data['forms'], ['title']);
upsert($pdo, 'news_articles', $data['news_articles'], ['slug']);

echo "\nSeed complete.\n";
