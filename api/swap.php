<?php
/**
 * API TRẠM TRAO ĐỔI CÂY & HẠT GIỐNG (PLANT SWAP & SEED EXCHANGE) - YEUTRONGECAY.COM
 * Hỗ trợ:
 * - Danh sách tin trao đổi ba miền kèm lọc đa chiều (miền, loại tin, nhóm cây, quy cách, giao nhận, còn suất)
 * - Đăng tin, chỉnh sửa, đóng/xóa tin bảo vệ bằng owner_token_hash hoặc user_id
 * - Quy trình Gửi & Duyệt Yêu Cầu Trao Đổi (swap_requests) tự động trừ suất còn lại & mở thông tin liên hệ
 * - Kiểm duyệt tự động Sách Đỏ / Loài ngoại lai xâm hại (H6, H15) & thưởng Karma (H9)
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');

// CORS headers
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowed_origins = [
    'https://yeutrongcay.com',
    'http://localhost:5173',
    'http://localhost:3000',
    'http://127.0.0.1:5173'
];
if (in_array($origin, $allowed_origins)) {
    header("Access-Control-Allow-Origin: $origin");
    header("Access-Control-Allow-Credentials: true");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/db.php';
$pdo = getDbConnection();

function ensureSwapColumnExists($pdo, $table, $column, $definition) {
    try {
        $stmt = $pdo->prepare("SHOW COLUMNS FROM `{$table}` LIKE :col");
        $stmt->execute([':col' => $column]);
        if (!$stmt->fetch()) {
            $pdo->exec("ALTER TABLE `{$table}` ADD COLUMN `{$column}` {$definition}");
        }
    } catch (PDOException $e) {
        error_log("Column migration warning ({$table}.{$column}): " . $e->getMessage());
    }
}

function normalizeSwapImageUrl($url) {
    $trimmed = trim((string)$url);
    if ($trimmed === '' || strpos($trimmed, 'photo-1544005313-94ddf0286df2') !== false) {
        return '/logo.jpg';
    }
    return $trimmed;
}

function formatSwapOfferRow(array $item): array {
    $item['quarantine_pledge'] = (bool)($item['quarantine_pledge'] ?? true);
    if (($item['offer_type'] ?? '') === 'seeking') {
        $item['offer_type'] = 'seek';
    }
    $item['image_url'] = normalizeSwapImageUrl($item['image_url'] ?? '');
    $item['quantity_total'] = max(1, (int)($item['quantity_total'] ?? 1));
    $item['quantity_available'] = max(0, (int)($item['quantity_available'] ?? $item['quantity_total']));
    $item['interest_count'] = max(0, (int)($item['interest_count'] ?? 0));
    if (empty($item['fulfillment_status']) || !in_array($item['fulfillment_status'], ['open', 'reserved', 'fulfilled'], true)) {
        $item['fulfillment_status'] = $item['quantity_available'] > 0 ? 'open' : 'fulfilled';
    }
    if (empty($item['delivery_method']) || !in_array($item['delivery_method'], ['meetup', 'postal_ship', 'both'], true)) {
        $item['delivery_method'] = 'meetup';
    }
    unset($item['owner_token_hash']);
    return $item;
}

function getSwapBannedTerms(): array {
    return [
        'cần sa' => 'Cây có chứa chất ma túy bị nghiêm cấm hoàn toàn.',
        'thuốc phiện' => 'Cây thuốc phiện bị nghiêm cấm theo luật pháp.',
        'cây anh túc' => 'Cây anh túc bị nghiêm cấm lưu hành và gieo trồng.',
        'mai dương' => 'Cây mai dương (trinh nữ móc gai) là loài ngoại lai xâm hại nguy hiểm cấm nhân giống/phát tán (TT 35/2018/TT-BTNMT).',
        'trinh nữ móc gai' => 'Loài xâm hại sinh thái cấm lưu hành (TT 35/2018/TT-BTNMT).',
        'trinh nữ móc' => 'Thực vật xâm hại đe dọa đa dạng sinh học.',
        'mimosa pigra' => 'Cây mai dương cấm phát tán theo Thông tư 35/2018/TT-BTNMT.',
        'mimosa diplotricha' => 'Cây trinh nữ móc cấm phát tán theo quy định môi trường.',
        'ốc bươu vàng' => 'Loài phá hoại nông nghiệp nghiêm cấm chia sẻ phát tán.',
        'rùa tai đỏ' => 'Sinh vật ngoại lai xâm hại nguy hại, cấm phóng sinh và buôn bán.',
        'tôm càng đỏ' => 'Sinh vật ngoại lai xâm lấn nguy hiểm cấm nuôi trồng.',
        'tôm hùm đất' => 'Sinh vật ngoại lai xâm hại phá hủy công trình thủy lợi.',
        'cá lau kiếng' => 'Loài cá ngoại lai xâm lấn nguồn nước tự nhiên.',
        'cá tỳ bà' => 'Cá ngoại lai xâm hại đe dọa thủy sinh bản địa.',
        'cúc bò lan' => 'Loài xâm lấn cấm nhân rộng.',
        'cúc leo gai' => 'Dây leo xâm hại nguy hiểm (Mikania micrantha).',
        'cây bông ổi dại' => 'Loài ngoại lai xâm hại có nguy cơ cao (TT 35/2018/TT-BTNMT).',
        'lantana camara' => 'Loài ngoại lai xâm hại có nguy cơ cao (TT 35/2018/TT-BTNMT).',
        'lan hài việt nam' => 'Lan hài tự nhiên thuộc Nhóm IA Sách Đỏ cấm khai thác, mua bán hoang dã.',
        'lan hài' => 'Lan hài tự nhiên thuộc danh mục bảo vệ nguồn gen đặc biệt.',
        'paphiopedilum' => 'Chi Lan hài thuộc danh mục bảo vệ đặc biệt (NĐ 06/2019/NĐ-CP).',
        'lan kim tuyến rừng' => 'Lan gấm kim tuyến rừng tự nhiên thuộc Nhóm IA nghiêm cấm mua bán trái phép.',
        'anoectochilus' => 'Lan kim tuyến thuộc nhóm bảo tồn hạn chế khai thác tự nhiên.',
        'sâm ngọc linh rừng' => 'Chỉ trao đổi sâm có nguồn gốc vườn ươm hợp pháp và chỉ dẫn địa lý.',
        'paraquat' => 'Chất diệt cỏ cực độc đã bị cấm hoàn toàn tại Việt Nam.',
        '2,4-d' => 'Hóa chất BVTV bị cấm lưu hành.',
        'chlorpyrifos' => 'Hóa chất BVTV bị cấm lưu hành tại Việt Nam.',
        'glyphosate' => 'Hóa chất BVTV bị loại bỏ khỏi danh mục được phép sử dụng.',
        'cá độ' => 'Nội dung spam cờ bạc bị chặn tự động.',
        'lô đề' => 'Nội dung spam cờ bạc bị chặn tự động.',
        'kubet' => 'Spam cờ bạc bị chặn tự động.',
        'shbet' => 'Spam cờ bạc bị chặn tự động.',
        'inbox báo giá' => 'Nội dung thương mại vi phạm tôn chỉ chia sẻ phi lợi nhuận.'
    ];
}

function scanSwapModeration($text): ?string {
    $combined = mb_strtolower((string)$text, 'UTF-8');
    foreach (getSwapBannedTerms() as $kw => $msg) {
        if (mb_strpos($combined, $kw) !== false) {
            return $msg;
        }
    }
    return null;
}

function checkRateLimit($ip, $bucket, $maxRequests = 15, $windowSec = 900): bool {
    $rateKeyFile = sys_get_temp_dir() . '/ytc_swap_' . $bucket . '_' . md5($ip) . '.json';
    $now = time();
    $rateData = file_exists($rateKeyFile) ? json_decode(@file_get_contents($rateKeyFile), true) : ['count' => 0, 'start' => $now];
    if (!is_array($rateData) || !isset($rateData['start'], $rateData['count'])) {
        $rateData = ['count' => 0, 'start' => $now];
    }
    if ($now - $rateData['start'] < $windowSec) {
        if ($rateData['count'] >= $maxRequests) {
            return false;
        }
        $rateData['count']++;
    } else {
        $rateData = ['count' => 1, 'start' => $now];
    }
    @file_put_contents($rateKeyFile, json_encode($rateData));
    return true;
}

function verifyOfferOwnership(array $offer, string $actorUserId, string $ownerToken): bool {
    $tokenHash = $ownerToken !== '' ? hash('sha256', $ownerToken) : '';
    if (!empty($offer['owner_token_hash']) && $tokenHash !== '' && hash_equals($offer['owner_token_hash'], $tokenHash)) {
        return true;
    }
    if (!empty($actorUserId) && !empty($offer['user_id']) && $actorUserId === $offer['user_id']) {
        return true;
    }
    return false;
}

// Tự động khởi tạo & nâng cấp bảng swap_offers và swap_requests nếu chưa tồn tại
if ($pdo) {
    try {
        $pdo->exec("CREATE TABLE IF NOT EXISTS swap_offers (
            id VARCHAR(50) PRIMARY KEY,
            user_id VARCHAR(50) NOT NULL,
            user_name VARCHAR(150) NOT NULL,
            user_avatar VARCHAR(500) DEFAULT NULL,
            region_zone ENUM('north', 'central', 'south') NOT NULL,
            location_name VARCHAR(255) NOT NULL,
            plant_name VARCHAR(255) NOT NULL,
            scientific_name VARCHAR(255) DEFAULT NULL,
            offer_type ENUM('giveaway', 'exchange', 'seeking', 'seek') NOT NULL,
            item_type VARCHAR(100) NOT NULL,
            description TEXT NOT NULL,
            image_url VARCHAR(500) NOT NULL,
            quarantine_pledge BOOLEAN DEFAULT TRUE,
            contact_note VARCHAR(255) DEFAULT NULL,
            status ENUM('visible', 'pending', 'hidden') DEFAULT 'visible',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            INDEX idx_region (region_zone),
            INDEX idx_type (offer_type),
            INDEX idx_status (status)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");

        ensureSwapColumnExists($pdo, 'swap_offers', 'plant_category', "VARCHAR(40) DEFAULT 'herb'");
        ensureSwapColumnExists($pdo, 'swap_offers', 'item_format', "VARCHAR(30) DEFAULT 'cutting'");
        ensureSwapColumnExists($pdo, 'swap_offers', 'delivery_method', "VARCHAR(20) DEFAULT 'meetup'");
        ensureSwapColumnExists($pdo, 'swap_offers', 'quantity_total', "INT DEFAULT 1");
        ensureSwapColumnExists($pdo, 'swap_offers', 'quantity_available', "INT DEFAULT 1");
        ensureSwapColumnExists($pdo, 'swap_offers', 'wanted_in_return', "VARCHAR(255) DEFAULT NULL");
        ensureSwapColumnExists($pdo, 'swap_offers', 'linked_plant_slug', "VARCHAR(150) DEFAULT NULL");
        ensureSwapColumnExists($pdo, 'swap_offers', 'linked_plant_category', "VARCHAR(40) DEFAULT NULL");
        ensureSwapColumnExists($pdo, 'swap_offers', 'fulfillment_status', "ENUM('open','reserved','fulfilled') DEFAULT 'open'");
        ensureSwapColumnExists($pdo, 'swap_offers', 'interest_count', "INT DEFAULT 0");
        ensureSwapColumnExists($pdo, 'swap_offers', 'owner_token_hash', "VARCHAR(64) DEFAULT NULL");

        $pdo->exec("CREATE TABLE IF NOT EXISTS swap_requests (
            id VARCHAR(50) PRIMARY KEY,
            offer_id VARCHAR(50) NOT NULL,
            offer_plant_name VARCHAR(255) NOT NULL,
            offer_owner_id VARCHAR(50) NOT NULL,
            requester_id VARCHAR(50) NOT NULL,
            requester_name VARCHAR(150) NOT NULL,
            requester_contact VARCHAR(255) NOT NULL,
            offered_in_return VARCHAR(255) DEFAULT NULL,
            quantity_requested INT DEFAULT 1,
            delivery_choice ENUM('meetup', 'postal_ship') DEFAULT 'meetup',
            message TEXT NOT NULL,
            status ENUM('pending', 'accepted', 'completed', 'declined', 'cancelled') DEFAULT 'pending',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            INDEX idx_offer (offer_id),
            INDEX idx_requester (requester_id),
            INDEX idx_owner (offer_owner_id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
    } catch (PDOException $e) {
        error_log("Failed to auto-create/migrate swap tables: " . $e->getMessage());
    }
}

// ----------------------------------------------------
// 1. XỬ LÝ GET: LẤY DANH SÁCH TIN HOẶC YÊU CẦU TRAO ĐỔI
// ----------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $action = $_GET['action'] ?? 'list';

    if ($action === 'requests') {
        $userId = trim($_GET['user_id'] ?? '');
        if (!$pdo || $userId === '') {
            echo json_encode([
                'success' => true,
                'database' => $pdo ? 'connected' : 'not_configured',
                'data' => []
            ], JSON_UNESCAPED_UNICODE);
            exit;
        }
        try {
            $stmt = $pdo->prepare("SELECT r.*, o.user_name AS offer_owner_name, o.contact_note AS offer_contact_note
                FROM swap_requests r
                LEFT JOIN swap_offers o ON o.id = r.offer_id
                WHERE r.requester_id = :uid1 OR r.offer_owner_id = :uid2
                ORDER BY r.created_at DESC
                LIMIT 100");
            $stmt->execute([':uid1' => $userId, ':uid2' => $userId]);
            $rows = $stmt->fetchAll();
            foreach ($rows as &$r) {
                $r['quantity_requested'] = (int)($r['quantity_requested'] ?? 1);
                if (empty($r['offer_owner_name'])) {
                    $r['offer_owner_name'] = 'Chủ vườn cộng đồng';
                }
            }
            echo json_encode([
                'success' => true,
                'database' => 'connected',
                'data' => $rows
            ], JSON_UNESCAPED_UNICODE);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(['success' => false, 'error' => 'Lỗi truy vấn yêu cầu trao đổi: ' . $e->getMessage()], JSON_UNESCAPED_UNICODE);
        }
        exit;
    }

    if (!$pdo) {
        echo json_encode([
            'success' => true,
            'database' => 'not_configured',
            'data' => []
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    try {
        $region = $_GET['region'] ?? 'all';
        $type = $_GET['type'] ?? 'all';
        $category = $_GET['category'] ?? 'all';
        $itemFormat = $_GET['item_format'] ?? 'all';
        $delivery = $_GET['delivery'] ?? 'all';
        $availableOnly = ($_GET['available_only'] ?? '0') === '1';
        $offerId = isset($_GET['offer_id']) ? trim($_GET['offer_id']) : '';
        $userId = isset($_GET['user_id']) ? trim($_GET['user_id']) : '';
        $q = isset($_GET['q']) ? trim($_GET['q']) : '';

        $sql = "SELECT * FROM swap_offers WHERE status = 'visible'";
        $params = [];

        if ($offerId !== '') {
            $sql .= " AND id = :offer_id";
            $params[':offer_id'] = $offerId;
        }
        if ($userId !== '') {
            $sql .= " AND user_id = :user_id";
            $params[':user_id'] = $userId;
        }
        if (in_array($region, ['north', 'central', 'south'], true)) {
            $sql .= " AND region_zone = :region";
            $params[':region'] = $region;
        }
        if (in_array($type, ['giveaway', 'exchange', 'seek', 'seeking'], true)) {
            if ($type === 'seek' || $type === 'seeking') {
                $sql .= " AND (offer_type = 'seek' OR offer_type = 'seeking')";
            } else {
                $sql .= " AND offer_type = :type";
                $params[':type'] = $type;
            }
        }
        if (in_array($category, ['herb', 'vegetable', 'fruit', 'ornamental', 'seed', 'rare'], true)) {
            $sql .= " AND plant_category = :cat";
            $params[':cat'] = $category;
        }
        if (in_array($itemFormat, ['cutting', 'seedling', 'seed', 'bulb', 'potted'], true)) {
            $sql .= " AND item_format = :fmt";
            $params[':fmt'] = $itemFormat;
        }
        if (in_array($delivery, ['meetup', 'postal_ship', 'both'], true)) {
            if ($delivery === 'both') {
                $sql .= " AND delivery_method = 'both'";
            } else {
                $sql .= " AND (delivery_method = :deliv OR delivery_method = 'both')";
                $params[':deliv'] = $delivery;
            }
        }
        if ($availableOnly) {
            $sql .= " AND fulfillment_status != 'fulfilled' AND quantity_available > 0";
        }
        if (!empty($q)) {
            $sql .= " AND (plant_name LIKE :q1 OR location_name LIKE :q2 OR description LIKE :q3 OR wanted_in_return LIKE :q4)";
            $likeQ = "%$q%";
            $params[':q1'] = $likeQ;
            $params[':q2'] = $likeQ;
            $params[':q3'] = $likeQ;
            $params[':q4'] = $likeQ;
        }

        $sql .= " ORDER BY created_at DESC LIMIT 100";

        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $offers = $stmt->fetchAll();

        foreach ($offers as &$item) {
            $item = formatSwapOfferRow($item);
        }

        echo json_encode([
            'success' => true,
            'database' => 'connected',
            'total' => count($offers),
            'data' => $offers
        ], JSON_UNESCAPED_UNICODE);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'error' => 'Lỗi truy vấn tin trao đổi: ' . $e->getMessage()
        ], JSON_UNESCAPED_UNICODE);
    }
    exit;
}

// ----------------------------------------------------
// 2. XỬ LÝ POST: ĐĂNG TIN, SỬA/XÓA TIN, GỬI & DUYỆT YÊU CẦU
// ----------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $raw_input = file_get_contents('php://input');
    $data = json_decode($raw_input, true);
    if (!is_array($data)) {
        $data = $_POST;
    }

    // Honeypot chống bot tự động
    if (!empty($data['website_url'])) {
        echo json_encode(['success' => true, 'message' => 'Tin đăng đã được tiếp nhận']);
        exit;
    }

    $ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
    $action = $data['action'] ?? 'create';

    // -------- ACTION: REQUEST_SWAP (Gửi yêu cầu nhận/đổi giống) --------
    if ($action === 'request_swap') {
        if (!checkRateLimit($ip, 'req', 20, 900)) {
            http_response_code(429);
            echo json_encode(['success' => false, 'message' => 'Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau 15 phút.'], JSON_UNESCAPED_UNICODE);
            exit;
        }

        $offerId = trim($data['offer_id'] ?? '');
        $requesterId = trim($data['requester_id'] ?? ('usr-' . substr(md5($ip), 0, 8)));
        $requesterName = trim(htmlspecialchars($data['requester_name'] ?? 'Thành viên Yêu Trồng Cây', ENT_QUOTES, 'UTF-8'));
        $requesterContact = trim(htmlspecialchars($data['requester_contact'] ?? '', ENT_QUOTES, 'UTF-8'));
        $offeredInReturn = trim(htmlspecialchars($data['offered_in_return'] ?? '', ENT_QUOTES, 'UTF-8'));
        $qtyRequested = max(1, min(20, (int)($data['quantity_requested'] ?? 1)));
        $deliveryChoice = in_array($data['delivery_choice'] ?? '', ['meetup', 'postal_ship'], true) ? $data['delivery_choice'] : 'meetup';
        $message = trim(htmlspecialchars($data['message'] ?? '', ENT_QUOTES, 'UTF-8'));

        if ($offerId === '' || $requesterContact === '' || $message === '') {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Vui lòng điền thông tin liên hệ và lời nhắn trao đổi.'], JSON_UNESCAPED_UNICODE);
            exit;
        }

        $modWarn = scanSwapModeration($offeredInReturn . ' ' . $message);
        if ($modWarn !== null) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => $modWarn], JSON_UNESCAPED_UNICODE);
            exit;
        }

        $reqId = 'sreq-' . time() . '-' . rand(100, 999);
        $offerPlantName = trim(htmlspecialchars($data['offer_plant_name'] ?? 'Giống cây cộng đồng', ENT_QUOTES, 'UTF-8'));
        $offerOwnerId = trim($data['offer_owner_id'] ?? '');
        $offerOwnerName = trim(htmlspecialchars($data['offer_owner_name'] ?? 'Chủ vườn cộng đồng', ENT_QUOTES, 'UTF-8'));
        $offerContactNote = trim(htmlspecialchars($data['offer_contact_note'] ?? '', ENT_QUOTES, 'UTF-8'));

        if ($pdo) {
            try {
                $stmtOffer = $pdo->prepare("SELECT id, plant_name, user_id, user_name, contact_note, quantity_available, fulfillment_status FROM swap_offers WHERE id = :id AND status = 'visible' LIMIT 1");
                $stmtOffer->execute([':id' => $offerId]);
                $offerRow = $stmtOffer->fetch();

                if ($offerRow) {
                    if (($offerRow['fulfillment_status'] ?? 'open') === 'fulfilled' || (int)($offerRow['quantity_available'] ?? 1) <= 0) {
                        http_response_code(409);
                        echo json_encode(['success' => false, 'message' => 'Tin này đã tặng/đổi hết suất rồi.'], JSON_UNESCAPED_UNICODE);
                        exit;
                    }
                    $offerPlantName = $offerRow['plant_name'];
                    $offerOwnerId = $offerRow['user_id'];
                    $offerOwnerName = $offerRow['user_name'];
                    $offerContactNote = $offerRow['contact_note'] ?? '';
                }

                $ins = $pdo->prepare("INSERT INTO swap_requests (
                    id, offer_id, offer_plant_name, offer_owner_id,
                    requester_id, requester_name, requester_contact,
                    offered_in_return, quantity_requested, delivery_choice, message, status
                ) VALUES (
                    :id, :offer_id, :offer_plant_name, :offer_owner_id,
                    :requester_id, :requester_name, :requester_contact,
                    :offered_in_return, :qty, :delivery, :message, 'pending'
                )");
                $ins->execute([
                    ':id' => $reqId,
                    ':offer_id' => $offerId,
                    ':offer_plant_name' => $offerPlantName,
                    ':offer_owner_id' => $offerOwnerId,
                    ':requester_id' => $requesterId,
                    ':requester_name' => $requesterName,
                    ':requester_contact' => $requesterContact,
                    ':offered_in_return' => $offeredInReturn !== '' ? $offeredInReturn : null,
                    ':qty' => $qtyRequested,
                    ':delivery' => $deliveryChoice,
                    ':message' => $message,
                ]);

                if ($offerRow) {
                    $pdo->prepare("UPDATE swap_offers SET interest_count = interest_count + 1 WHERE id = :id")
                        ->execute([':id' => $offerId]);
                }
            } catch (PDOException $e) {
                error_log("Swap request DB error: " . $e->getMessage());
            }
        }

        echo json_encode([
            'success' => true,
            'message' => 'Đã gửi yêu cầu nhận giống / trao đổi thành công!',
            'data' => [
                'id' => $reqId,
                'offer_id' => $offerId,
                'offer_plant_name' => $offerPlantName,
                'offer_owner_id' => $offerOwnerId,
                'offer_owner_name' => $offerOwnerName,
                'offer_contact_note' => $offerContactNote,
                'requester_id' => $requesterId,
                'requester_name' => $requesterName,
                'requester_contact' => $requesterContact,
                'offered_in_return' => $offeredInReturn,
                'quantity_requested' => $qtyRequested,
                'delivery_choice' => $deliveryChoice,
                'message' => $message,
                'status' => 'pending',
                'created_at' => 'Vừa xong',
            ]
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    // -------- ACTION: UPDATE_REQUEST_STATUS (Chủ tin duyệt hoặc người gửi hủy) --------
    if ($action === 'update_request_status') {
        $reqId = trim($data['request_id'] ?? '');
        $nextStatus = trim($data['status'] ?? '');
        $actorUserId = trim($data['actor_user_id'] ?? '');
        $ownerToken = trim($data['owner_token'] ?? '');

        if ($reqId === '' || !in_array($nextStatus, ['accepted', 'completed', 'declined', 'cancelled'], true)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Trạng thái cập nhật không hợp lệ.'], JSON_UNESCAPED_UNICODE);
            exit;
        }

        $updatedOffer = null;
        if ($pdo) {
            try {
                $stmt = $pdo->prepare("SELECT * FROM swap_requests WHERE id = :id LIMIT 1");
                $stmt->execute([':id' => $reqId]);
                $reqRow = $stmt->fetch();

                if (!$reqRow) {
                    http_response_code(404);
                    echo json_encode(['success' => false, 'message' => 'Không tìm thấy yêu cầu trao đổi.'], JSON_UNESCAPED_UNICODE);
                    exit;
                }

                $stmtOffer = $pdo->prepare("SELECT * FROM swap_offers WHERE id = :oid LIMIT 1");
                $stmtOffer->execute([':oid' => $reqRow['offer_id']]);
                $offerRow = $stmtOffer->fetch();

                $isRequester = $actorUserId !== '' && $actorUserId === ($reqRow['requester_id'] ?? '');
                $isOwner = $offerRow ? verifyOfferOwnership($offerRow, $actorUserId, $ownerToken) : ($actorUserId !== '' && $actorUserId === ($reqRow['offer_owner_id'] ?? ''));

                if ($nextStatus === 'cancelled' && !$isRequester && !$isOwner) {
                    http_response_code(403);
                    echo json_encode(['success' => false, 'message' => 'Bạn không có quyền hủy yêu cầu này.'], JSON_UNESCAPED_UNICODE);
                    exit;
                }
                if ($nextStatus !== 'cancelled' && !$isOwner) {
                    http_response_code(403);
                    echo json_encode(['success' => false, 'message' => 'Chỉ chủ tin đăng mới có quyền duyệt yêu cầu này.'], JSON_UNESCAPED_UNICODE);
                    exit;
                }

                $prevStatus = $reqRow['status'] ?? 'pending';
                $pdo->prepare("UPDATE swap_requests SET status = :st WHERE id = :id")
                    ->execute([':st' => $nextStatus, ':id' => $reqId]);

                // Chỉ trừ suất khi chuyển từ pending sang accepted/completed (tránh trừ 2 lần)
                $wasReserved = in_array($prevStatus, ['accepted', 'completed'], true);
                $nowReserved = in_array($nextStatus, ['accepted', 'completed'], true);

                if ($offerRow && !$wasReserved && $nowReserved) {
                    $qty = max(1, (int)($reqRow['quantity_requested'] ?? 1));
                    $newAvail = max(0, (int)($offerRow['quantity_available'] ?? 1) - $qty);
                    $newFulfillment = $newAvail <= 0 ? 'fulfilled' : 'open';
                    $pdo->prepare("UPDATE swap_offers SET quantity_available = :avail, fulfillment_status = :fs WHERE id = :oid")
                        ->execute([':avail' => $newAvail, ':fs' => $newFulfillment, ':oid' => $offerRow['id']]);
                    $offerRow['quantity_available'] = $newAvail;
                    $offerRow['fulfillment_status'] = $newFulfillment;
                    $updatedOffer = formatSwapOfferRow($offerRow);
                }

                if ($nextStatus === 'completed' && $prevStatus !== 'completed') {
                    try {
                        $evt = $pdo->prepare("INSERT INTO user_events (user_id, event_type, points, reference_id, metadata_json)
                                              VALUES (:uid, 'share_seed', 10, :ref, :meta)");
                        $evt->execute([
                            ':uid' => $reqRow['offer_owner_id'] ?: $actorUserId,
                            ':ref' => $reqId,
                            ':meta' => json_encode(['offer_id' => $reqRow['offer_id'], 'action' => 'swap_completed'], JSON_UNESCAPED_UNICODE)
                        ]);
                    } catch (Exception $e) {}
                }
            } catch (PDOException $e) {
                http_response_code(500);
                echo json_encode(['success' => false, 'message' => 'Lỗi cập nhật trạng thái: ' . $e->getMessage()], JSON_UNESCAPED_UNICODE);
                exit;
            }
        }

        echo json_encode([
            'success' => true,
            'message' => 'Đã cập nhật trạng thái yêu cầu.',
            'status' => $nextStatus,
            'updated_offer' => $updatedOffer
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    // -------- ACTION: UPDATE_OFFER (Sửa tin / Đánh dấu hết suất) --------
    if ($action === 'update_offer') {
        $offerId = trim($data['id'] ?? '');
        $actorUserId = trim($data['user_id'] ?? '');
        $ownerToken = trim($data['owner_token'] ?? '');

        if ($offerId === '') {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Thiếu ID tin cần cập nhật.'], JSON_UNESCAPED_UNICODE);
            exit;
        }

        if ($pdo) {
            try {
                $stmt = $pdo->prepare("SELECT * FROM swap_offers WHERE id = :id LIMIT 1");
                $stmt->execute([':id' => $offerId]);
                $existing = $stmt->fetch();
                if (!$existing) {
                    http_response_code(404);
                    echo json_encode(['success' => false, 'message' => 'Không tìm thấy tin đăng.'], JSON_UNESCAPED_UNICODE);
                    exit;
                }
                if (!verifyOfferOwnership($existing, $actorUserId, $ownerToken)) {
                    http_response_code(403);
                    echo json_encode(['success' => false, 'message' => 'Bạn không có quyền chỉnh sửa tin này.'], JSON_UNESCAPED_UNICODE);
                    exit;
                }

                $plantName = isset($data['plant_name']) ? trim(htmlspecialchars($data['plant_name'], ENT_QUOTES, 'UTF-8')) : $existing['plant_name'];
                $scientificName = isset($data['scientific_name']) ? trim(htmlspecialchars($data['scientific_name'], ENT_QUOTES, 'UTF-8')) : $existing['scientific_name'];
                $locationName = isset($data['location_name']) ? trim(htmlspecialchars($data['location_name'], ENT_QUOTES, 'UTF-8')) : $existing['location_name'];
                $regionZone = in_array($data['region_zone'] ?? '', ['north', 'central', 'south'], true) ? $data['region_zone'] : $existing['region_zone'];
                $offerType = in_array($data['offer_type'] ?? '', ['giveaway', 'exchange', 'seek'], true) ? $data['offer_type'] : $existing['offer_type'];
                $itemType = isset($data['item_type']) ? trim(htmlspecialchars($data['item_type'], ENT_QUOTES, 'UTF-8')) : $existing['item_type'];
                $itemFormat = in_array($data['item_format'] ?? '', ['cutting', 'seedling', 'seed', 'bulb', 'potted'], true) ? $data['item_format'] : ($existing['item_format'] ?? 'cutting');
                $plantCategory = in_array($data['plant_category'] ?? '', ['herb', 'vegetable', 'fruit', 'ornamental', 'seed', 'rare'], true) ? $data['plant_category'] : ($existing['plant_category'] ?? 'herb');
                $deliveryMethod = in_array($data['delivery_method'] ?? '', ['meetup', 'postal_ship', 'both'], true) ? $data['delivery_method'] : ($existing['delivery_method'] ?? 'meetup');
                $qtyTotal = isset($data['quantity_total']) ? max(1, min(100, (int)$data['quantity_total'])) : (int)($existing['quantity_total'] ?? 1);
                $qtyAvail = isset($data['quantity_available']) ? max(0, min($qtyTotal, (int)$data['quantity_available'])) : (int)($existing['quantity_available'] ?? $qtyTotal);
                $wantedInReturn = array_key_exists('wanted_in_return', $data) ? trim(htmlspecialchars((string)$data['wanted_in_return'], ENT_QUOTES, 'UTF-8')) : ($existing['wanted_in_return'] ?? '');
                $description = isset($data['description']) ? trim(htmlspecialchars($data['description'], ENT_QUOTES, 'UTF-8')) : $existing['description'];
                $contactNote = isset($data['contact_note']) ? trim(htmlspecialchars($data['contact_note'], ENT_QUOTES, 'UTF-8')) : $existing['contact_note'];
                $imageUrl = isset($data['image_url']) ? normalizeSwapImageUrl($data['image_url']) : normalizeSwapImageUrl($existing['image_url']);
                $fulfillment = in_array($data['fulfillment_status'] ?? '', ['open', 'reserved', 'fulfilled'], true)
                    ? $data['fulfillment_status']
                    : ($qtyAvail <= 0 ? 'fulfilled' : 'open');

                $modWarn = scanSwapModeration($plantName . ' ' . $description . ' ' . $wantedInReturn . ' ' . $contactNote);
                if ($modWarn !== null) {
                    http_response_code(400);
                    echo json_encode(['success' => false, 'message' => $modWarn], JSON_UNESCAPED_UNICODE);
                    exit;
                }

                $upd = $pdo->prepare("UPDATE swap_offers SET
                    plant_name = :plant_name, scientific_name = :sci, location_name = :loc, region_zone = :reg,
                    offer_type = :otype, item_type = :itype, item_format = :ifmt, plant_category = :pcat,
                    delivery_method = :deliv, quantity_total = :qt, quantity_available = :qa,
                    wanted_in_return = :wanted, description = :descr, contact_note = :cnote,
                    image_url = :img, fulfillment_status = :fs
                    WHERE id = :id");
                $upd->execute([
                    ':plant_name' => $plantName,
                    ':sci' => $scientificName,
                    ':loc' => $locationName,
                    ':reg' => $regionZone,
                    ':otype' => $offerType,
                    ':itype' => $itemType,
                    ':ifmt' => $itemFormat,
                    ':pcat' => $plantCategory,
                    ':deliv' => $deliveryMethod,
                    ':qt' => $qtyTotal,
                    ':qa' => $qtyAvail,
                    ':wanted' => $wantedInReturn !== '' ? $wantedInReturn : null,
                    ':descr' => $description,
                    ':cnote' => $contactNote,
                    ':img' => $imageUrl,
                    ':fs' => $fulfillment,
                    ':id' => $offerId
                ]);

                $stmt->execute([':id' => $offerId]);
                $updated = formatSwapOfferRow($stmt->fetch());
                echo json_encode(['success' => true, 'message' => 'Đã cập nhật tin đăng.', 'data' => $updated], JSON_UNESCAPED_UNICODE);
                exit;
            } catch (PDOException $e) {
                http_response_code(500);
                echo json_encode(['success' => false, 'message' => 'Lỗi cập nhật tin: ' . $e->getMessage()], JSON_UNESCAPED_UNICODE);
                exit;
            }
        }

        echo json_encode(['success' => true, 'message' => 'Đã cập nhật tin đăng cục bộ.'], JSON_UNESCAPED_UNICODE);
        exit;
    }

    // -------- ACTION: DELETE_OFFER (Ẩn tin của chính chủ) --------
    if ($action === 'delete_offer') {
        $offerId = trim($data['id'] ?? '');
        $actorUserId = trim($data['user_id'] ?? '');
        $ownerToken = trim($data['owner_token'] ?? '');

        if ($offerId === '') {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Thiếu ID tin cần xóa.'], JSON_UNESCAPED_UNICODE);
            exit;
        }

        if ($pdo) {
            try {
                $stmt = $pdo->prepare("SELECT * FROM swap_offers WHERE id = :id LIMIT 1");
                $stmt->execute([':id' => $offerId]);
                $existing = $stmt->fetch();
                if ($existing) {
                    if (!verifyOfferOwnership($existing, $actorUserId, $ownerToken)) {
                        http_response_code(403);
                        echo json_encode(['success' => false, 'message' => 'Bạn không có quyền xóa tin này.'], JSON_UNESCAPED_UNICODE);
                        exit;
                    }
                    $pdo->prepare("UPDATE swap_offers SET status = 'hidden' WHERE id = :id")->execute([':id' => $offerId]);
                }
            } catch (PDOException $e) {
                http_response_code(500);
                echo json_encode(['success' => false, 'message' => 'Lỗi xóa tin: ' . $e->getMessage()], JSON_UNESCAPED_UNICODE);
                exit;
            }
        }

        echo json_encode(['success' => true, 'message' => 'Đã gỡ tin đăng khỏi bảng tin.'], JSON_UNESCAPED_UNICODE);
        exit;
    }

    // -------- ACTION: CREATE (Mặc định - Đăng tin trao đổi mới) --------
    if (!checkRateLimit($ip, 'create', 10, 900)) {
        http_response_code(429);
        echo json_encode([
            'success' => false,
            'message' => 'Bạn đã đăng quá số lượt tin trao đổi cho phép. Vui lòng thử lại sau 15 phút.'
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $plant_name     = isset($data['plant_name']) ? trim(htmlspecialchars($data['plant_name'], ENT_QUOTES, 'UTF-8')) : '';
    $scientific_name = isset($data['scientific_name']) ? trim(htmlspecialchars($data['scientific_name'], ENT_QUOTES, 'UTF-8')) : null;
    $location_name  = isset($data['location_name']) ? trim(htmlspecialchars($data['location_name'], ENT_QUOTES, 'UTF-8')) : '';
    $region_zone    = in_array($data['region_zone'] ?? '', ['north', 'central', 'south'], true) ? $data['region_zone'] : 'north';
    $offer_type     = in_array($data['offer_type'] ?? '', ['giveaway', 'exchange', 'seek', 'seeking'], true) ? $data['offer_type'] : 'giveaway';
    if ($offer_type === 'seeking') $offer_type = 'seek';

    $item_type      = isset($data['item_type']) ? trim(htmlspecialchars($data['item_type'], ENT_QUOTES, 'UTF-8')) : 'Cành giâm khỏe rễ';
    $item_format    = in_array($data['item_format'] ?? '', ['cutting', 'seedling', 'seed', 'bulb', 'potted'], true) ? $data['item_format'] : 'cutting';
    $plant_category = in_array($data['plant_category'] ?? '', ['herb', 'vegetable', 'fruit', 'ornamental', 'seed', 'rare'], true) ? $data['plant_category'] : 'herb';
    $delivery_method = in_array($data['delivery_method'] ?? '', ['meetup', 'postal_ship', 'both'], true) ? $data['delivery_method'] : 'meetup';
    $quantity_total = max(1, min(100, (int)($data['quantity_total'] ?? 1)));
    $quantity_available = isset($data['quantity_available']) ? max(0, min($quantity_total, (int)$data['quantity_available'])) : $quantity_total;
    $wanted_in_return = isset($data['wanted_in_return']) ? trim(htmlspecialchars($data['wanted_in_return'], ENT_QUOTES, 'UTF-8')) : null;
    $linked_plant_slug = isset($data['linked_plant_slug']) ? preg_replace('/[^a-z0-9\-]/', '', strtolower($data['linked_plant_slug'])) : null;
    $linked_plant_category = isset($data['linked_plant_category']) ? preg_replace('/[^a-z0-9_\-]/', '', strtolower($data['linked_plant_category'])) : null;

    $description    = isset($data['description']) ? trim(htmlspecialchars($data['description'], ENT_QUOTES, 'UTF-8')) : '';
    $contact_note   = isset($data['contact_note']) ? trim(htmlspecialchars($data['contact_note'], ENT_QUOTES, 'UTF-8')) : 'Nhắn tin qua hệ thống';
    $image_url      = normalizeSwapImageUrl($data['image_url'] ?? '');
    $user_name      = isset($data['user_name']) ? trim(htmlspecialchars($data['user_name'], ENT_QUOTES, 'UTF-8')) : 'Người Yêu Vườn';
    $user_avatar    = isset($data['user_avatar']) && trim($data['user_avatar']) !== ''
        ? trim($data['user_avatar'])
        : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80';
    $quarantine     = !empty($data['quarantine_pledge']) ? 1 : 0;

    if (empty($plant_name) || empty($location_name)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Vui lòng nhập tên giống cây và địa điểm trao đổi.'
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $id = 'swap-' . time() . '-' . rand(100, 999);
    $rawUserId = isset($data['user_id']) ? preg_replace('/[^a-zA-Z0-9_\-]/', '', trim($data['user_id'])) : '';
    $user_id = $rawUserId !== '' ? substr($rawUserId, 0, 50) : ('usr-' . substr(md5($ip), 0, 8));
    $ownerToken = trim($data['owner_token'] ?? '');
    $ownerTokenHash = $ownerToken !== '' ? hash('sha256', $ownerToken) : null;

    $mod_warning = scanSwapModeration($plant_name . ' ' . $description . ' ' . $wanted_in_return . ' ' . $contact_note);
    $status = $mod_warning !== null ? 'pending' : 'visible';

    if ($pdo) {
        try {
            $stmt = $pdo->prepare("INSERT INTO swap_offers (
                id, user_id, user_name, user_avatar, region_zone,
                location_name, plant_name, scientific_name, offer_type,
                item_type, item_format, plant_category, delivery_method,
                quantity_total, quantity_available, wanted_in_return,
                linked_plant_slug, linked_plant_category,
                description, image_url, quarantine_pledge,
                contact_note, status, fulfillment_status, interest_count, owner_token_hash
            ) VALUES (
                :id, :user_id, :user_name, :user_avatar, :region_zone,
                :location_name, :plant_name, :scientific_name, :offer_type,
                :item_type, :item_format, :plant_category, :delivery_method,
                :quantity_total, :quantity_available, :wanted_in_return,
                :linked_plant_slug, :linked_plant_category,
                :description, :image_url, :quarantine_pledge,
                :contact_note, :status, 'open', 0, :owner_token_hash
            )");

            $stmt->execute([
                ':id'                    => $id,
                ':user_id'               => $user_id,
                ':user_name'             => $user_name,
                ':user_avatar'           => $user_avatar,
                ':region_zone'           => $region_zone,
                ':location_name'         => $location_name,
                ':plant_name'            => $plant_name,
                ':scientific_name'       => $scientific_name,
                ':offer_type'            => $offer_type,
                ':item_type'             => $item_type,
                ':item_format'           => $item_format,
                ':plant_category'        => $plant_category,
                ':delivery_method'       => $delivery_method,
                ':quantity_total'        => $quantity_total,
                ':quantity_available'    => $quantity_available,
                ':wanted_in_return'      => $wanted_in_return !== '' ? $wanted_in_return : null,
                ':linked_plant_slug'     => $linked_plant_slug ?: null,
                ':linked_plant_category' => $linked_plant_category ?: null,
                ':description'           => $description,
                ':image_url'             => $image_url,
                ':quarantine_pledge'     => $quarantine,
                ':contact_note'          => $contact_note,
                ':status'                => $status,
                ':owner_token_hash'      => $ownerTokenHash,
            ]);
        } catch (PDOException $e) {
            error_log("Failed to insert swap offer into MySQL: " . $e->getMessage());
        }

        // Thưởng điểm Karma cho hành động chia sẻ mầm xanh (+15 điểm)
        if ($status === 'visible') {
            try {
                $evt = $pdo->prepare("INSERT INTO user_events (user_id, event_type, points, reference_id, metadata_json)
                                      VALUES (:uid, 'share_seed', 15, :ref, :meta)");
                $evt->execute([
                    ':uid'  => $user_id,
                    ':ref'  => $id,
                    ':meta' => json_encode(['plant_name' => $plant_name, 'location_name' => $location_name], JSON_UNESCAPED_UNICODE)
                ]);
            } catch (Exception $e) {
                // bỏ qua lỗi log event
            }
        }
    }

    echo json_encode([
        'success' => true,
        'moderation_warning' => $mod_warning,
        'message' => $status === 'pending'
            ? 'Tin đăng của bạn chứa từ khóa cần xem xét (' . ($mod_warning ?: 'kiểm duyệt') . ') và sẽ hiển thị sau khi Ban kiểm duyệt xác minh.'
            : 'Đăng tin trao đổi mầm xanh thành công!',
        'data' => [
            'id'                    => $id,
            'user_id'               => $user_id,
            'user_name'             => $user_name,
            'user_avatar'           => $user_avatar,
            'region_zone'           => $region_zone,
            'location_name'         => $location_name,
            'plant_name'            => $plant_name,
            'scientific_name'       => $scientific_name,
            'offer_type'            => $offer_type,
            'item_type'             => $item_type,
            'item_format'           => $item_format,
            'plant_category'        => $plant_category,
            'delivery_method'       => $delivery_method,
            'quantity_total'        => $quantity_total,
            'quantity_available'    => $quantity_available,
            'wanted_in_return'      => $wanted_in_return,
            'linked_plant_slug'     => $linked_plant_slug,
            'linked_plant_category' => $linked_plant_category,
            'description'           => $description,
            'quarantine_pledge'     => (bool)$quarantine,
            'image_url'             => $image_url,
            'contact_note'          => $contact_note,
            'status'                => $status,
            'fulfillment_status'    => 'open',
            'interest_count'        => 0,
            'created_at'            => 'Vừa xong'
        ]
    ], JSON_UNESCAPED_UNICODE);
    exit;
}
