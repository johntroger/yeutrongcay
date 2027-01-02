<?php
/**
 * CỔNG CẤP HẠN MỨC & KÝ HMAC TOKEN CHO AI THỊ GIÁC CỘNG ĐỒNG (CLOUDFLARE WORKERS AI)
 * - Chỉ thành viên đã đăng nhập (token Firebase hợp lệ) mới được cấp lượt
 * - Phân cấp lượt/ngày theo đúng 4 bậc Trái Tim (Hearts Standing) trong user_events:
 *     Bậc 1-2 (<150 điểm): 2 lượt/ngày
 *     Bậc 3 (150-299 điểm): 5 lượt/ngày
 *     Bậc 4 (>=300 điểm): 10 lượt/ngày
 * - Van an toàn toàn hệ thống (global_daily_limit) + giới hạn theo IP (ip_daily_limit)
 * - Ký HMAC-SHA256 token hết hạn sau 60 giây gửi cho Cloudflare Worker xác thực
 */

require_once __DIR__ . '/_bootstrap.php';
ytcSendSecurityHeaders(true);
ytcApplyCors(['GET', 'POST', 'OPTIONS']);

require_once __DIR__ . '/db.php';
$pdo = getDbConnection();

// Đọc cấu hình clinic_ai qua trình nạp đa tầng getYtcConfig() (api/config.php, ../config.php, ../../config.php...)
$clinicAiConfig = [
    'hmac_secret'        => getenv('CLINIC_CF_AI_SECRET') ?: '',
    'global_daily_limit' => 85,
    'ip_daily_limit'     => 12,
];

$loadedConfig = function_exists('getYtcConfig') ? getYtcConfig() : [];
if (is_array($loadedConfig) && isset($loadedConfig['clinic_ai']) && is_array($loadedConfig['clinic_ai'])) {
    $clinicAiConfig = array_merge($clinicAiConfig, $loadedConfig['clinic_ai']);
}

$hmacSecret = trim((string)($clinicAiConfig['hmac_secret'] ?? ''));
$globalDailyLimit = max(10, (int)($clinicAiConfig['global_daily_limit'] ?? 85));
$ipDailyLimit = max(2, (int)($clinicAiConfig['ip_daily_limit'] ?? 12));

// Khởi tạo bảng lưu lượt sử dụng 1 lần duy nhất
if ($pdo && ytcNeedsSchemaBootstrap('clinic_ai_v1')) {
    try {
        $pdo->exec("CREATE TABLE IF NOT EXISTS clinic_ai_usage (
            id BIGINT AUTO_INCREMENT PRIMARY KEY,
            usage_date DATE NOT NULL,
            user_id VARCHAR(64) NOT NULL,
            ip_hash VARCHAR(64) NOT NULL,
            tier TINYINT NOT NULL DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            INDEX idx_date_user (usage_date, user_id),
            INDEX idx_date_ip (usage_date, ip_hash)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
        ytcMarkSchemaBootstrapped('clinic_ai_v1');
    } catch (PDOException $e) {
        error_log('Auto create clinic_ai_usage table error: ' . $e->getMessage());
    }
}

function clinicBase64UrlEncode($data) {
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

function clinicResolveTier($points) {
    if ($points >= 300) {
        return ['tier' => 4, 'badgeTitle' => 'Trái Tim Đại Ngàn', 'dailyLimit' => 10];
    }
    if ($points >= 150) {
        return ['tier' => 3, 'badgeTitle' => 'Trái Tim Xanh Bản Địa', 'dailyLimit' => 5];
    }
    if ($points >= 50) {
        return ['tier' => 2, 'badgeTitle' => 'Trái Tim Yêu Vườn', 'dailyLimit' => 2];
    }
    return ['tier' => 1, 'badgeTitle' => 'Mầm Non Yêu Cây', 'dailyLimit' => 2];
}

function clinicGetMemberPoints($pdo, $userId) {
    $points = 50; // Điểm khởi đầu mặc định giống api/karma.php
    if (!$pdo) {
        return $points;
    }
    try {
        $stmt = $pdo->prepare('SELECT COALESCE(SUM(points), 0) AS total FROM user_events WHERE user_id = :uid');
        $stmt->execute([':uid' => $userId]);
        $row = $stmt->fetch();
        if ($row && isset($row['total'])) {
            $points += (int)$row['total'];
        }
    } catch (Exception $e) {
        error_log('clinicGetMemberPoints error: ' . $e->getMessage());
    }
    return max(0, $points);
}

function clinicGetUsageStats($pdo, $today, $userId, $ipHash) {
    if (!$pdo) {
        return ['userUsed' => 0, 'ipUsed' => 0, 'globalUsed' => 0];
    }
    try {
        $stmtUser = $pdo->prepare('SELECT COUNT(*) AS cnt FROM clinic_ai_usage WHERE usage_date = :d AND user_id = :uid');
        $stmtUser->execute([':d' => $today, ':uid' => $userId]);
        $userUsed = (int)($stmtUser->fetch()['cnt'] ?? 0);

        $stmtIp = $pdo->prepare('SELECT COUNT(*) AS cnt FROM clinic_ai_usage WHERE usage_date = :d AND ip_hash = :ip');
        $stmtIp->execute([':d' => $today, ':ip' => $ipHash]);
        $ipUsed = (int)($stmtIp->fetch()['cnt'] ?? 0);

        $stmtGlobal = $pdo->prepare('SELECT COUNT(*) AS cnt FROM clinic_ai_usage WHERE usage_date = :d');
        $stmtGlobal->execute([':d' => $today]);
        $globalUsed = (int)($stmtGlobal->fetch()['cnt'] ?? 0);

        return ['userUsed' => $userUsed, 'ipUsed' => $ipUsed, 'globalUsed' => $globalUsed];
    } catch (Exception $e) {
        error_log('clinicGetUsageStats error: ' . $e->getMessage());
        return ['userUsed' => 0, 'ipUsed' => 0, 'globalUsed' => 0];
    }
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$payload = [];
if ($method === 'POST') {
    $rawBody = file_get_contents('php://input');
    $decoded = json_decode($rawBody ?: '{}', true);
    if (is_array($decoded)) {
        $payload = $decoded;
    }
}

$action = trim((string)($method === 'POST' ? ($payload['action'] ?? 'issue_token') : ($_GET['action'] ?? 'quota')));

// Danh tính lấy từ token đăng nhập đã xác minh, không nhận user_id do trình duyệt gửi lên
$member = ytcCurrentUser();
if (!$member) {
    $unavailable = !empty($GLOBALS['ytc_auth_unavailable']);
    ytcJsonError($unavailable ? 503 : 401, 'Cần đăng nhập.', [
        'authenticated' => false,
        'eligible' => false,
        'error' => $unavailable
            ? 'Máy chủ tạm thời chưa xác minh được phiên đăng nhập. Vui lòng thử lại sau ít phút.'
            : 'Vui lòng đăng nhập tài khoản thành viên để dùng AI Thị Giác Cộng Đồng.',
    ]);
}
$userId = $member['uid'];
if ($action === 'issue_token') {
    ytcLockUser($userId); // Hai yêu cầu cùng lúc không vượt được hạn mức ngày
}

$today = gmdate('Y-m-d'); // Reset theo ngày UTC giống Cloudflare Neurons
$clientIp = ytcGetClientIp();
$ipHash = hash('sha256', $clientIp . '|ytc_clinic_salt');

$karmaPoints = clinicGetMemberPoints($pdo, $userId);
$tierInfo = clinicResolveTier($karmaPoints);
$stats = clinicGetUsageStats($pdo, $today, $userId, $ipHash);

$userRemaining = max(0, $tierInfo['dailyLimit'] - $stats['userUsed']);
$ipRemaining = max(0, $ipDailyLimit - $stats['ipUsed']);
$globalRemaining = max(0, $globalDailyLimit - $stats['globalUsed']);
$effectiveRemaining = min($userRemaining, $ipRemaining, $globalRemaining);

$quotaSnapshot = [
    'authenticated'   => true,
    'eligible'        => $effectiveRemaining > 0 && $hmacSecret !== '',
    'tier'            => $tierInfo['tier'],
    'badgeTitle'      => $tierInfo['badgeTitle'],
    'karmaPoints'     => $karmaPoints,
    'dailyLimit'      => $tierInfo['dailyLimit'],
    'usedToday'       => $stats['userUsed'],
    'remainingToday'  => $effectiveRemaining,
    'globalRemaining' => $globalRemaining,
    'resetAt'         => '07:00 (GMT+7)',
];

if ($action === 'quota' || $method === 'GET') {
    echo json_encode(array_merge(['success' => true], $quotaSnapshot), JSON_UNESCAPED_UNICODE);
    exit;
}

// POST issue_token: cấp HMAC token ngắn hạn (60 giây)
if (ytcIsPlaceholderSecret($hmacSecret)) {
    http_response_code(503);
    echo json_encode([
        'success' => false,
        'error'   => 'Máy chủ chưa cấu hình khóa bảo mật CLINIC_CF_AI_SECRET.',
        'quota'   => $quotaSnapshot,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($globalRemaining <= 0) {
    http_response_code(429);
    echo json_encode([
        'success' => false,
        'error'   => 'Quỹ AI Thị Giác Cộng Đồng hôm nay đã đạt giới hạn (mở lại lúc 07:00 sáng). Bạn vẫn có thể khám miễn phí ở Chế độ Bình thường hoặc gắn API Key cá nhân.',
        'quota'   => $quotaSnapshot,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($userRemaining <= 0 || $ipRemaining <= 0) {
    http_response_code(429);
    echo json_encode([
        'success' => false,
        'error'   => sprintf(
            'Bạn đã dùng hết %d/%d lượt AI Cộng Đồng hôm nay (hạng %s). Tích thêm điểm Trái Tim ở Hội Quán để nâng lên 5–10 lượt/ngày hoặc chuyển sang Chế độ Bình thường.',
            $stats['userUsed'],
            $tierInfo['dailyLimit'],
            $tierInfo['badgeTitle']
        ),
        'quota'   => $quotaSnapshot,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// Ghi nhận 1 lượt dùng vào DB
if (!$pdo) {
    ytcJsonError(503, 'Máy chủ đang bảo trì.', ['error' => 'Chưa cấp được lượt khám AI. Vui lòng thử lại sau ít phút.']);
}
if ($pdo) {
    try {
        $ins = $pdo->prepare('INSERT INTO clinic_ai_usage (usage_date, user_id, ip_hash, tier) VALUES (:d, :uid, :ip, :tier)');
        $ins->execute([
            ':d'    => $today,
            ':uid'  => $userId,
            ':ip'   => $ipHash,
            ':tier' => $tierInfo['tier'],
        ]);
    } catch (Exception $e) {
        // Không ghi được lượt dùng thì không cấp token, nếu không hạn mức ngày sẽ mất tác dụng
        ytcServerError('Insert clinic_ai_usage', $e, 'Chưa cấp được lượt khám AI. Vui lòng thử lại sau ít phút.');
    }
}

$now = time();
$tokenPayload = json_encode([
    'sub'  => $userId,
    'tier' => $tierInfo['tier'],
    'iat'  => $now,
    'exp'  => $now + 60, // Hết hạn sau 60 giây
    'jti'  => bin2hex(random_bytes(8)),
], JSON_UNESCAPED_UNICODE);

$encodedPayload = clinicBase64UrlEncode($tokenPayload);
$signature = hash_hmac('sha256', $encodedPayload, $hmacSecret, true);
$token = $encodedPayload . '.' . clinicBase64UrlEncode($signature);

$quotaSnapshot['usedToday'] = $stats['userUsed'] + 1;
$quotaSnapshot['remainingToday'] = max(0, $effectiveRemaining - 1);
$quotaSnapshot['globalRemaining'] = max(0, $globalRemaining - 1);
$quotaSnapshot['eligible'] = $quotaSnapshot['remainingToday'] > 0;

echo json_encode([
    'success' => true,
    'token'   => $token,
    'quota'   => $quotaSnapshot,
], JSON_UNESCAPED_UNICODE);
