<?php
/**
 * Support tickets raised from the Contact page form.
 *
 *   POST                 public: create a ticket, returns its real reference
 *   GET  [?status=open]  admin:  list tickets, newest first
 *   PUT  ?id=N           admin:  change a ticket's status
 *
 * Tickets hold members' personal details (name, staff ID, message), so unlike
 * the content resources nothing here is publicly readable.
 */
require_once __DIR__ . '/lib/response.php';
require_once __DIR__ . '/lib/auth.php';
require_once __DIR__ . '/lib/db.php';

bootstrap();

$pdo = db();

const ENQUIRY_TYPES = ['Statement Request', 'Claim Status', 'Portal Access Issue', 'General Enquiry'];
const STATUSES = ['open', 'in_progress', 'resolved'];
// Abuse guard for an unauthenticated form: at most this many tickets per
// connection per hour. Generous for a real member, useless for a spammer.
const MAX_TICKETS_PER_HOUR = 5;

/** Trimmed string field, or a 400 naming what's wrong. */
function requiredText(array $input, string $key, string $label, int $max): string {
  $value = trim((string) ($input[$key] ?? ''));
  if ($value === '') jsonError("Please enter your $label.");
  if (mb_strlen($value) > $max) jsonError("Your $label is too long. Please keep it under $max characters.");
  return $value;
}

/** e.g. GSP-261201-K7QM: date for staff to sort by eye, plus 4 unambiguous characters. */
function newReference(): string {
  $alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I/L
  $suffix = '';
  for ($i = 0; $i < 4; $i++) $suffix .= $alphabet[random_int(0, strlen($alphabet) - 1)];
  return 'GSP-' . date('ymd') . '-' . $suffix;
}

switch ($_SERVER['REQUEST_METHOD']) {
  case 'POST':
    $input = jsonInput();

    // Honeypot: a field real visitors never see or fill.
    if (trim((string) ($input['website'] ?? '')) !== '') jsonError('Could not submit your ticket.', 400);

    $name = requiredText($input, 'full_name', 'full name', 150);
    $staffId = requiredText($input, 'staff_id', 'staff ID or SSNIT number', 60);
    $message = requiredText($input, 'message', 'message', 4000);
    $type = (string) ($input['enquiry_type'] ?? '');
    if (!in_array($type, ENQUIRY_TYPES, true)) jsonError('Please choose an enquiry type.');

    $ipHash = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? 'unknown') . '|' . DB_NAME);
    $recent = $pdo->prepare('SELECT COUNT(*) FROM support_tickets WHERE ip_hash = ? AND created_at > (NOW() - INTERVAL 1 HOUR)');
    $recent->execute([$ipHash]);
    if ((int) $recent->fetchColumn() >= MAX_TICKETS_PER_HOUR) {
      jsonError('You have raised several tickets in the last hour. Please call us on 059 692 1135 if it is urgent.', 429);
    }

    $insert = $pdo->prepare(
      'INSERT INTO support_tickets (reference, full_name, staff_id, enquiry_type, message, ip_hash) VALUES (?, ?, ?, ?, ?, ?)'
    );
    $reference = null;
    for ($attempt = 0; $attempt < 5 && $reference === null; $attempt++) {
      $candidate = newReference();
      try {
        $insert->execute([$candidate, $name, $staffId, $type, $message, $ipHash]);
        $reference = $candidate;
      } catch (PDOException $e) {
        if (!str_contains($e->getMessage(), 'Duplicate')) jsonError('Could not submit your ticket. Please try again.', 500);
      }
    }
    if ($reference === null) jsonError('Could not submit your ticket. Please try again.', 500);

    if (SUPPORT_NOTIFY_EMAIL !== '') {
      $body = "A member raised a support ticket on the website.\n\n"
        . "Reference: $reference\nName: $name\nStaff ID / SSNIT: $staffId\nEnquiry type: $type\n\n$message\n";
      // Best effort: the ticket is already saved and listed in the admin panel.
      @mail(SUPPORT_NOTIFY_EMAIL, "[GESOPS ticket] $reference: $type", $body, 'Content-Type: text/plain; charset=utf-8');
    }

    jsonResponse(['reference' => $reference], 201);
    break;

  case 'GET':
    requireAuth();
    $status = $_GET['status'] ?? '';
    if ($status !== '' && in_array($status, STATUSES, true)) {
      $stmt = $pdo->prepare('SELECT id, reference, full_name, staff_id, enquiry_type, message, status, created_at, updated_at FROM support_tickets WHERE status = ? ORDER BY created_at DESC');
      $stmt->execute([$status]);
    } else {
      $stmt = $pdo->query('SELECT id, reference, full_name, staff_id, enquiry_type, message, status, created_at, updated_at FROM support_tickets ORDER BY created_at DESC');
    }
    $rows = array_map(function ($row) {
      $row['id'] = (int) $row['id'];
      return $row;
    }, $stmt->fetchAll());
    jsonResponse($rows);
    break;

  case 'PUT':
    requireAuth();
    $id = isset($_GET['id']) ? (int) $_GET['id'] : 0;
    if ($id <= 0) jsonError('Missing id');
    $status = (string) (jsonInput()['status'] ?? '');
    if (!in_array($status, STATUSES, true)) jsonError('Unknown status.');
    $stmt = $pdo->prepare('UPDATE support_tickets SET status = ? WHERE id = ?');
    $stmt->execute([$status, $id]);
    if ($stmt->rowCount() === 0) {
      $exists = $pdo->prepare('SELECT 1 FROM support_tickets WHERE id = ?');
      $exists->execute([$id]);
      if (!$exists->fetchColumn()) jsonError('Not found', 404);
    }
    jsonResponse(['ok' => true]);
    break;

  default:
    jsonError('Method not allowed', 405);
}
