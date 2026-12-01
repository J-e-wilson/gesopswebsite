<?php
/**
 * Central config. Defaults match local XAMPP (root, no password, gesops_cms).
 * For production on cPanel, create api/config.local.php (gitignored) defining
 * the same constants with your real cPanel-assigned DB credentials — cPanel
 * databases/users are typically prefixed with your account username, e.g.
 * DB_NAME 'gespen6_cms', DB_USER 'gespen6_cms', DB_PASS '<the password you set>'.
 * That file is require'd below if present and overrides nothing here directly;
 * it must define its own constants before this file's defaults kick in, so
 * config.local.php uses `if (!defined(...))` guards — see the example at
 * api/config.local.example.php.
 */

if (file_exists(__DIR__ . '/config.local.php')) {
  require __DIR__ . '/config.local.php';
}

if (!defined('DB_HOST')) define('DB_HOST', '127.0.0.1');
if (!defined('DB_PORT')) define('DB_PORT', '3306');
if (!defined('DB_NAME')) define('DB_NAME', 'gesops_cms');
if (!defined('DB_USER')) define('DB_USER', 'root');
if (!defined('DB_PASS')) define('DB_PASS', '');

// Where uploaded files are stored and served from. Must be writable by the
// web server user (on cPanel, that's usually already true for anything under
// public_html).
if (!defined('UPLOADS_DIR')) define('UPLOADS_DIR', __DIR__ . '/uploads');
if (!defined('UPLOADS_URL_BASE')) define('UPLOADS_URL_BASE', '/api/uploads');

// Optional: an inbox that gets an email for every new support ticket (uses
// PHP's mail(), which cPanel hosting supports out of the box). Leave empty to
// rely on the admin panel's Support Tickets page alone.
if (!defined('SUPPORT_NOTIFY_EMAIL')) define('SUPPORT_NOTIFY_EMAIL', '');
