<?php
require_once __DIR__ . '/response.php';

function currentAdminId(): ?int {
  return $_SESSION['admin_id'] ?? null;
}

/** Call at the top of any endpoint that requires a logged-in admin. */
function requireAuth(): int {
  $id = currentAdminId();
  if ($id === null) {
    jsonError('Not authenticated', 401);
  }
  return $id;
}
