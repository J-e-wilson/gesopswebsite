<?php
require_once __DIR__ . '/../config.php';

/**
 * Every endpoint calls this first. No CORS handling needed: the Vite dev
 * server proxies /api to this PHP server (see vite.config.ts), so requests
 * are same-origin from the browser's perspective in both dev and production.
 */
function bootstrap(): void {
  header('Content-Type: application/json; charset=utf-8');
  session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax']);
  session_start();
}

function jsonInput(): array {
  $raw = file_get_contents('php://input');
  $data = json_decode($raw, true);
  return is_array($data) ? $data : [];
}

function jsonResponse(mixed $data, int $status = 200): void {
  http_response_code($status);
  echo json_encode($data);
  exit;
}

function jsonError(string $message, int $status = 400): void {
  jsonResponse(['error' => $message], $status);
}
