<?php
require_once __DIR__ . '/../lib/response.php';

bootstrap();

$_SESSION = [];
session_destroy();

jsonResponse(['ok' => true]);
