<?php
/**
 * SHARED API BOOTSTRAP & SECURITY HELPERS
 * Yêu Trồng Cây (yeutrongcay.com)
 *
 * Centralizes security headers, CORS, constant-time comparisons,
 * file-based rate limiting, and one-time schema bootstrap flags.
 */

if (!defined('YTC_BOOTSTRAP_LOADED')) {
    define('YTC_BOOTSTRAP_LOADED', true);
}

/**
 * Send standard security and JSON response headers.
 */
function ytcSendSecurityHeaders(bool $isJson = true): void {
    if ($isJson) {
        header('Content-Type: application/json; charset=utf-8');
    }
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: SAMEORIGIN');
    header('Referrer-Policy: strict-origin-when-cross-origin');
}

/**
 * Apply allowlisted CORS headers and handle OPTIONS preflight.
 */
function ytcApplyCors(array $methods = ['GET', 'POST', 'OPTIONS'], array $extraHeaders = []): void {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $allowedOrigins = [
        'https://yeutrongcay.com',
        'https://www.yeutrongcay.com',
        'http://localhost:5173',
        'http://localhost:3000',
        'http://127.0.0.1:5173',
    ];
    if (in_array($origin, $allowedOrigins, true)) {
        header("Access-Control-Allow-Origin: {$origin}");
        header('Vary: Origin');
        header('Access-Control-Allow-Credentials: true');
    }
    $headers = array_merge(['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'], $extraHeaders);
    header('Access-Control-Allow-Methods: ' . implode(', ', $methods));
    header('Access-Control-Allow-Headers: ' . implode(', ', array_unique($headers)));

    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
        http_response_code(200);
        exit;
    }
}

/**
 * Constant-time string comparison.
 */
function ytcSafeEquals(string $known, string $user): bool {
    if ($known === '' || $user === '') {
        return false;
    }
    return hash_equals($known, $user);
}

/**
 * Check whether a configured secret still looks like a public template placeholder.
 */
function ytcIsPlaceholderSecret(string $value): bool {
    $v = trim($value);
    if ($v === '') {
        return true;
    }
    $markers = ['THAY_BANG_', 'MAT_KHAU_', 'YOUR_', 'CHANGEME', 'ytc_fb_cron_2026_secret_key'];
    foreach ($markers as $marker) {
        if (stripos($v, $marker) !== false) {
            return true;
        }
    }
    return false;
}

/**
 * Verify password against either a password_hash() digest or a legacy plaintext secret.
 */
function ytcVerifyPassword(string $stored, string $input): bool {
    if ($stored === '' || $input === '' || ytcIsPlaceholderSecret($stored)) {
        return false;
    }
    $info = password_get_info($stored);
    if (!empty($info['algo'])) {
        return password_verify($input, $stored);
    }
    return hash_equals($stored, $input);
}

/**
 * Extract client IP safely for rate-limiting purposes.
 */
function ytcGetClientIp(): string {
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    if (!empty($_SERVER['HTTP_CF_CONNECTING_IP']) && filter_var($_SERVER['HTTP_CF_CONNECTING_IP'], FILTER_VALIDATE_IP)) {
        $ip = $_SERVER['HTTP_CF_CONNECTING_IP'];
    }
    return preg_replace('/[^a-fA-F0-9:\.]/', '', $ip) ?: 'unknown';
}

/**
 * Return protected storage directory path (creates with Deny from all .htaccess).
 */
function ytcGetStorageDir(string $subdir = ''): string {
    $base = dirname(__DIR__) . '/storage';
    if (!is_dir($base)) {
        @mkdir($base, 0750, true);
    }
    $htaccess = $base . '/.htaccess';
    if (!file_exists($htaccess)) {
        @file_put_contents($htaccess, "<IfModule mod_authz_core.c>\n  Require all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\n  Deny from all\n</IfModule>\n");
    }
    if ($subdir !== '') {
        $safe = preg_replace('/[^a-zA-Z0-9_\-]/', '', $subdir);
        $target = $base . '/' . $safe;
        if (!is_dir($target)) {
            @mkdir($target, 0750, true);
        }
        return $target;
    }
    return $base;
}

/**
 * Simple file-backed fixed-window rate limiter.
 * Returns true if request is allowed, false if limit exceeded.
 */
function ytcCheckRateLimit(string $bucket, int $maxRequests, int $windowSeconds, ?string $identifier = null): bool {
    $dir = ytcGetStorageDir('rate_limits');
    $id = $identifier ?: ytcGetClientIp();
    $key = sha1($bucket . '|' . $id);
    $file = $dir . '/' . $key . '.json';
    $now = time();

    $fp = @fopen($file, 'c+');
    if (!$fp) {
        return true; // Fail open if filesystem is read-only
    }

    if (!@flock($fp, LOCK_EX)) {
        fclose($fp);
        return true;
    }

    $raw = stream_get_contents($fp);
    $state = $raw ? json_decode($raw, true) : null;
    if (!is_array($state) || !isset($state['reset_at']) || $now >= (int)$state['reset_at']) {
        $state = ['count' => 0, 'reset_at' => $now + $windowSeconds];
    }

    $state['count'] = (int)($state['count'] ?? 0) + 1;
    $allowed = $state['count'] <= $maxRequests;

    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($state));
    fflush($fp);
    flock($fp, LOCK_UN);
    fclose($fp);

    if (!$allowed) {
        $retryAfter = max(1, (int)$state['reset_at'] - $now);
        header('Retry-After: ' . $retryAfter);
    }

    return $allowed;
}

/**
 * Check if a named one-time schema bootstrap needs to run.
 */
function ytcNeedsSchemaBootstrap(string $schemaVersionKey): bool {
    $safe = preg_replace('/[^a-zA-Z0-9_\-\.]/', '', $schemaVersionKey);
    $flag = ytcGetStorageDir('schema') . '/' . $safe . '.ok';
    return !file_exists($flag);
}

/**
 * Mark a named one-time schema bootstrap as completed.
 */
function ytcMarkSchemaBootstrapped(string $schemaVersionKey): void {
    $safe = preg_replace('/[^a-zA-Z0-9_\-\.]/', '', $schemaVersionKey);
    $flag = ytcGetStorageDir('schema') . '/' . $safe . '.ok';
    @file_put_contents($flag, date('c'), LOCK_EX);
}

/**
 * Extract Authorization: Bearer token or custom header token.
 */
function ytcExtractAuthToken(string $customHeader = 'HTTP_X_ADMIN_TOKEN'): string {
    $direct = trim($_SERVER[$customHeader] ?? '');
    if ($direct !== '') {
        return $direct;
    }
    $auth = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (preg_match('/Bearer\s+(\S+)/i', $auth, $matches)) {
        return trim($matches[1]);
    }
    return '';
}

/**
 * Validate a user ID string format (Firebase UID or local guest id).
 */
function ytcSanitizeUserId(string $raw): string {
    $trimmed = trim($raw);
    return preg_replace('/[^a-zA-Z0-9_\-\.@]/', '', substr($trimmed, 0, 128)) ?: '';
}

/**
 * Standard JSON error exit helper.
 */
function ytcJsonError(int $statusCode, string $message, array $extra = []): void {
    http_response_code($statusCode);
    echo json_encode(array_merge([
        'success' => false,
        'message' => $message,
    ], $extra), JSON_UNESCAPED_UNICODE);
    exit;
}
