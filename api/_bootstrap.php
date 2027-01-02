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
    $headers = array_merge(['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'X-User-Token', 'X-Guest-Key'], $extraHeaders);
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
    $markers = ['THAY_BANG_', 'MAT_KHAU_', 'YOUR_', 'CHANGEME', 'ytc_fb_cron_2026_secret_key', 'YtcAdmin2026Secure'];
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


/**
 * Log an internal error and answer with a generic message (never expose SQL details to visitors).
 */
function ytcServerError(string $logContext, \Throwable $e, string $publicMessage = 'Máy chủ chưa lưu được dữ liệu. Vui lòng thử lại sau ít phút.'): void {
    error_log($logContext . ': ' . $e->getMessage());
    ytcJsonError(500, $publicMessage, ['error' => $publicMessage]);
}

// =========================================================================
// XÁC MINH NGƯỜI DÙNG (FIREBASE ID TOKEN) — NGUỒN DUY NHẤT CỦA user_id
// =========================================================================

function ytcBase64UrlDecode(string $value): string {
    $decoded = base64_decode(strtr($value, '-_', '+/') . str_repeat('=', (4 - strlen($value) % 4) % 4), true);
    return $decoded === false ? '' : $decoded;
}

/**
 * Tải khóa công khai của Google, lưu đệm trong storage/ theo max-age Google trả về.
 */
function ytcGetFirebaseCerts(bool $forceRefresh = false): array {
    $file = ytcGetStorageDir('firebase') . '/certs.json';
    $cached = is_file($file) ? json_decode((string)@file_get_contents($file), true) : null;
    $now = time();
    $hasCache = is_array($cached) && !empty($cached['certs']) && is_array($cached['certs']);

    if ($hasCache && $now < (int)($cached['expires_at'] ?? 0)) {
        // Gặp kid lạ: chỉ tải lại nếu bản đệm đã quá 5 phút, tránh bị lợi dụng để gọi Google liên tục
        if (!$forceRefresh || $now - (int)($cached['fetched_at'] ?? 0) < 300) {
            return $cached['certs'];
        }
    }

    $url = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';
    $body = false;
    $maxAge = 3600;
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CONNECTTIMEOUT => 4,
            CURLOPT_TIMEOUT => 6,
            CURLOPT_HEADERFUNCTION => function ($handle, $line) use (&$maxAge) {
                if (preg_match('/^cache-control:.*max-age=(\d+)/i', $line, $m)) {
                    $maxAge = (int)$m[1];
                }
                return strlen($line);
            },
        ]);
        $body = curl_exec($ch);
        if ((int)curl_getinfo($ch, CURLINFO_HTTP_CODE) !== 200) {
            $body = false;
        }
        curl_close($ch);
    } elseif (ini_get('allow_url_fopen')) {
        $body = @file_get_contents($url, false, stream_context_create(['http' => ['timeout' => 6]]));
    }

    $certs = $body ? json_decode((string)$body, true) : null;
    if (is_array($certs) && !empty($certs)) {
        @file_put_contents($file, json_encode([
            'certs' => $certs,
            'fetched_at' => $now,
            'expires_at' => $now + max(300, min($maxAge, 86400)),
        ]), LOCK_EX);
        return $certs;
    }

    error_log('Firebase public keys could not be fetched');
    // Google tạm thời không phản hồi: dùng bản đệm cũ thêm tối đa 24 giờ
    if ($hasCache && $now - (int)($cached['expires_at'] ?? 0) < 86400) {
        return $cached['certs'];
    }
    return [];
}

/**
 * Kiểm tra chữ ký và nội dung Firebase ID token. Trả về ['uid','email','email_verified'] hoặc null.
 */
function ytcVerifyFirebaseIdToken(string $jwt): ?array {
    $GLOBALS['ytc_auth_unavailable'] = false;
    if ($jwt === '' || strlen($jwt) > 8192 || substr_count($jwt, '.') !== 2) {
        return null;
    }
    [$h, $p, $sig] = explode('.', $jwt);
    $header = json_decode(ytcBase64UrlDecode($h), true);
    $claims = json_decode(ytcBase64UrlDecode($p), true);
    $signature = ytcBase64UrlDecode($sig);
    if (!is_array($header) || !is_array($claims) || $signature === '') {
        return null;
    }
    if (($header['alg'] ?? '') !== 'RS256' || !is_string($header['kid'] ?? null)) {
        return null;
    }

    $config = function_exists('getYtcConfig') ? getYtcConfig() : [];
    $projectId = trim((string)($config['firebase']['project_id'] ?? '')) ?: 'yeutrongcay-c814a';
    $now = time();
    $leeway = 60;
    $uid = $claims['sub'] ?? null;
    if (
        ($claims['aud'] ?? '') !== $projectId ||
        ($claims['iss'] ?? '') !== 'https://securetoken.google.com/' . $projectId ||
        (int)($claims['exp'] ?? 0) <= $now - $leeway ||
        (int)($claims['iat'] ?? PHP_INT_MAX) > $now + $leeway ||
        (int)($claims['auth_time'] ?? PHP_INT_MAX) > $now + $leeway ||
        !is_string($uid) || !preg_match('/^[A-Za-z0-9_\-]{1,50}$/', $uid)
    ) {
        return null;
    }

    if (!function_exists('openssl_verify')) {
        error_log('PHP openssl extension is missing: cannot verify sign-in');
        $GLOBALS['ytc_auth_unavailable'] = true;
        return null;
    }

    $kid = $header['kid'];
    $certs = ytcGetFirebaseCerts();
    if ($certs && !isset($certs[$kid])) {
        $certs = ytcGetFirebaseCerts(true);
    }
    if (!$certs) {
        $GLOBALS['ytc_auth_unavailable'] = true;
        return null;
    }
    if (!isset($certs[$kid])) {
        return null;
    }
    $key = openssl_pkey_get_public($certs[$kid]);
    if (!$key || openssl_verify($h . '.' . $p, $signature, $key, OPENSSL_ALGO_SHA256) !== 1) {
        return null;
    }

    return [
        'uid' => $uid,
        'email' => strtolower(trim((string)($claims['email'] ?? ''))),
        'email_verified' => !empty($claims['email_verified']),
    ];
}

/**
 * Người dùng đã đăng nhập của request hiện tại (null nếu là khách). Token gửi qua header X-User-Token.
 */
function ytcCurrentUser(): ?array {
    static $resolved = false;
    static $user = null;
    if (!$resolved) {
        $user = ytcVerifyFirebaseIdToken(trim((string)($_SERVER['HTTP_X_USER_TOKEN'] ?? '')));
        $resolved = true;
    }
    return $user;
}

/**
 * Bắt buộc đăng nhập: trả về uid đã xác minh hoặc dừng với 401 (503 nếu không lấy được khóa của Google).
 */
function ytcRequireUser(): array {
    $user = ytcCurrentUser();
    if ($user) {
        return $user;
    }
    if (!empty($GLOBALS['ytc_auth_unavailable'])) {
        $msg = 'Máy chủ tạm thời chưa xác minh được phiên đăng nhập. Vui lòng thử lại sau ít phút.';
        ytcJsonError(503, $msg, ['error' => $msg, 'code' => 'auth_unavailable']);
    }
    $msg = 'Vui lòng đăng nhập để thực hiện thao tác này.';
    ytcJsonError(401, $msg, ['error' => $msg, 'code' => 'login_required']);
    exit;
}

/**
 * Danh tính của người gọi, kể cả khách. Khách được nhận diện bằng khóa bí mật ngẫu nhiên lưu trên máy
 * (header X-Guest-Key); máy chủ chỉ lưu bản băm nên id hiển thị công khai không dùng để mạo danh được.
 */
function ytcResolveActor(): array {
    $user = ytcCurrentUser();
    if ($user) {
        return ['id' => $user['uid'], 'verified' => true, 'has_secret' => true];
    }
    $guestKey = trim((string)($_SERVER['HTTP_X_GUEST_KEY'] ?? ''));
    if (preg_match('/^[A-Za-z0-9]{32,64}$/', $guestKey)) {
        return ['id' => 'gst-' . substr(hash('sha256', 'ytc_guest|' . $guestKey), 0, 32), 'verified' => false, 'has_secret' => true];
    }
    return ['id' => 'usr-' . substr(hash('sha256', 'ytc_ip|' . ytcGetClientIp()), 0, 12), 'verified' => false, 'has_secret' => false];
}

/**
 * Khóa tuần tự các thao tác ghi của cùng một người (giữ đến hết request) để không nhận thưởng hai lần.
 */
function ytcLockUser(string $userId): void {
    static $handles = [];
    $file = ytcGetStorageDir('locks') . '/' . sha1($userId) . '.lock';
    $fp = @fopen($file, 'c');
    if ($fp && @flock($fp, LOCK_EX)) {
        $handles[] = $fp;
    }
}

// =========================================================================
// ĐIỂM THƯỞNG (user_events) CÓ GIỚI HẠN
// =========================================================================

/**
 * Bảng nhận thưởng + nới cột event_type/item_type (trước đây ENUM thiếu giá trị nên một số sự kiện không lưu đúng).
 */
function ytcEnsureRewardSchema(PDO $pdo): void {
    if (!ytcNeedsSchemaBootstrap('rewards_v1')) {
        return;
    }
    try {
        $pdo->exec("CREATE TABLE IF NOT EXISTS user_events (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id VARCHAR(50) NOT NULL,
            event_type VARCHAR(40) NOT NULL,
            points INT NOT NULL,
            reference_id VARCHAR(50) DEFAULT NULL,
            metadata_json JSON DEFAULT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            INDEX idx_user (user_id),
            INDEX idx_event (event_type)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
        $pdo->exec("ALTER TABLE user_events MODIFY COLUMN event_type VARCHAR(40) NOT NULL");
        $pdo->exec("CREATE TABLE IF NOT EXISTS user_reward_claims (
            user_id VARCHAR(50) NOT NULL,
            claim_key VARCHAR(120) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (user_id, claim_key)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
        ytcMarkSchemaBootstrapped('rewards_v1');
    } catch (PDOException $e) {
        error_log('Reward schema error: ' . $e->getMessage());
    }
}

/**
 * Ghi nhận một quyền lợi chỉ được dùng một lần. Trả về false nếu đã dùng rồi.
 */
function ytcClaimOnce(PDO $pdo, string $userId, string $claimKey): bool {
    $stmt = $pdo->prepare("INSERT IGNORE INTO user_reward_claims (user_id, claim_key) VALUES (:uid, :ckey)");
    $stmt->execute([':uid' => $userId, ':ckey' => substr($claimKey, 0, 120)]);
    return $stmt->rowCount() === 1;
}

/**
 * Cộng điểm cho thành viên. $claimKey: mỗi khóa chỉ được thưởng một lần; $dailyCap: số lần thưởng tối đa
 * mỗi ngày cho loại sự kiện này. Lỗi ghi điểm không làm hỏng thao tác chính.
 */
function ytcAwardPoints(PDO $pdo, string $userId, string $eventType, int $points, string $referenceId, array $meta = [], ?string $claimKey = null, int $dailyCap = 0): bool {
    try {
        ytcEnsureRewardSchema($pdo);
        if ($dailyCap > 0) {
            $cnt = $pdo->prepare("SELECT COUNT(*) FROM user_events WHERE user_id = :uid AND event_type = :etype AND points > 0 AND created_at >= CURDATE()");
            $cnt->execute([':uid' => $userId, ':etype' => $eventType]);
            if ((int)$cnt->fetchColumn() >= $dailyCap) {
                return false;
            }
        }
        if ($claimKey !== null && !ytcClaimOnce($pdo, $userId, $claimKey)) {
            return false;
        }
        $stmt = $pdo->prepare("INSERT INTO user_events (user_id, event_type, points, reference_id, metadata_json)
                               VALUES (:uid, :etype, :pts, :ref, :meta)");
        $stmt->execute([
            ':uid' => $userId,
            ':etype' => $eventType,
            ':pts' => $points,
            ':ref' => substr($referenceId, 0, 50),
            ':meta' => json_encode($meta, JSON_UNESCAPED_UNICODE),
        ]);
        return true;
    } catch (PDOException $e) {
        error_log('Award points error: ' . $e->getMessage());
        return false;
    }
}
