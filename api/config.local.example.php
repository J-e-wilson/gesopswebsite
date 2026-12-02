<?php
/**
 * Copy this file to api/config.local.php (gitignored) on your production
 * server and fill in the real cPanel-assigned database credentials. Never
 * commit config.local.php — it holds a real password.
 */

define('DB_HOST', '127.0.0.1');
define('DB_PORT', '3306');
define('DB_NAME', 'gespen6_cms');   // cPanel prefixes DB names with your account username
define('DB_USER', 'gespen6_cms');   // likewise for the DB user
define('DB_PASS', 'replace-with-the-real-password');

// Optional: email this inbox whenever a member raises a support ticket.
// define('SUPPORT_NOTIFY_EMAIL', 'enquiries@gespensions.com.gh');
