<?php
require_once __DIR__ . '/lib/response.php';
require_once __DIR__ . '/lib/auth.php';

bootstrap();
requireAuth();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') jsonError('Method not allowed', 405);

$bucket = $_POST['bucket'] ?? '';
$allowedBuckets = ['documents' => ['application/pdf'], 'photos' => ['image/jpeg', 'image/png', 'image/webp', 'image/gif']];
if (!isset($allowedBuckets[$bucket])) {
  jsonError('Invalid bucket');
}

if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
  jsonError('No file uploaded, or upload failed');
}

$file = $_FILES['file'];

// 20 MB cap — generous for scheme PDFs and staff photos, well under typical
// shared-hosting upload limits.
if ($file['size'] > 20 * 1024 * 1024) {
  jsonError('File is too large (20 MB max)');
}

$finfo = finfo_open(FILEINFO_MIME_TYPE);
$mime = finfo_file($finfo, $file['tmp_name']);
finfo_close($finfo);
if (!in_array($mime, $allowedBuckets[$bucket], true)) {
  jsonError('File type not allowed for this field');
}

$ext = match ($mime) {
  'application/pdf' => 'pdf',
  'image/jpeg' => 'jpg',
  'image/png' => 'png',
  'image/webp' => 'webp',
  'image/gif' => 'gif',
  default => 'bin',
};

$safeName = preg_replace('/[^a-z0-9]+/i', '-', pathinfo($file['name'], PATHINFO_FILENAME));
// time() alone only has 1-second resolution — two uploads of the same source
// filename within the same second would collide (overwrite each other on
// disk, or trip a UNIQUE constraint if both end up referenced by different
// rows). A short random suffix makes every upload's filename unique.
$unique = substr(bin2hex(random_bytes(4)), 0, 8);
$filename = time() . '-' . $unique . '-' . strtolower(trim($safeName, '-')) . '.' . $ext;

$destDir = UPLOADS_DIR . '/' . $bucket;
if (!is_dir($destDir)) {
  mkdir($destDir, 0755, true);
}

$destPath = $destDir . '/' . $filename;
if (!move_uploaded_file($file['tmp_name'], $destPath)) {
  jsonError('Could not save the uploaded file', 500);
}

jsonResponse(['url' => UPLOADS_URL_BASE . '/' . $bucket . '/' . $filename]);
