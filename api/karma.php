<?php
/**
 * API ĐIỂM UY TÍN KARMA & HUY HIỆU NHÀ VƯỜN - YEUTRONGECAY.COM
 * Tra cứu điểm Karma, cấp bậc huy hiệu và nhật ký đóng góp cộng đồng (H9)
 */

require_once __DIR__ . '/_bootstrap.php';
ytcSendSecurityHeaders(true);
ytcApplyCors(['GET', 'OPTIONS']);

require_once __DIR__ . '/db.php';
$pdo = getDbConnection();

// Tổng điểm là thông tin công khai; nhật ký sự kiện chỉ trả cho chính chủ
$actor = ytcResolveActor();
$user_id = ytcSanitizeUserId((string)($_GET['user_id'] ?? ''));
if ($user_id === '') {
    $user_id = $actor['id'];
}
$isSelf = $actor['verified'] && $actor['id'] === $user_id;

// Bảng tính danh hiệu Trái Tim theo điểm (Hearts Standing)
function calculateBadge($points) {
    if ($points >= 300) {
        return [
            'title' => 'Trái Tim Đại Ngàn',
            'tier' => 4,
            'icon' => '❤️',
            'color' => 'rose'
        ];
    }
    if ($points >= 150) {
        return [
            'title' => 'Trái Tim Xanh Bản Địa',
            'tier' => 3,
            'icon' => '💚',
            'color' => 'emerald'
        ];
    }
    if ($points >= 50) {
        return [
            'title' => 'Trái Tim Yêu Vườn',
            'tier' => 2,
            'icon' => '🌿',
            'color' => 'teal'
        ];
    }
    return [
        'title' => 'Mầm Non Yêu Cây',
        'tier' => 1,
        'icon' => '🌱',
        'color' => 'gray'
    ];
}

$total_points = 50; // Điểm khởi đầu mặc định khi tham gia cộng đồng
$events = [];

if ($pdo) {
    try {
        // Tính tổng điểm từ bảng user_events
        $sum_stmt = $pdo->prepare("SELECT COALESCE(SUM(points), 0) as total FROM user_events WHERE user_id = :uid");
        $sum_stmt->execute([':uid' => $user_id]);
        $sum_row = $sum_stmt->fetch();
        if ($sum_row) {
            $total_points += (int)$sum_row['total'];
        }

        if ($isSelf) {
            // Lấy 10 sự kiện gần nhất
            $ev_stmt = $pdo->prepare("SELECT * FROM user_events WHERE user_id = :uid ORDER BY created_at DESC LIMIT 10");
            $ev_stmt->execute([':uid' => $user_id]);
            $raw_events = $ev_stmt->fetchAll();

            foreach ($raw_events as $ev) {
                $events[] = [
                    'id'         => $ev['id'],
                    'event_type' => $ev['event_type'],
                    'points'     => (int)$ev['points'],
                    'created_at' => $ev['created_at'],
                    'metadata'   => !empty($ev['metadata_json']) ? json_decode($ev['metadata_json'], true) : null
                ];
            }
        }
    } catch (PDOException $e) {
        error_log('Query karma error: ' . $e->getMessage());
    }
}

$badge = calculateBadge($total_points);

echo json_encode([
    'success' => true,
    'user_id' => $user_id,
    'total_karma' => $total_points,
    'badge' => $badge,
    'events' => $events
], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
