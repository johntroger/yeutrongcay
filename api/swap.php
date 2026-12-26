<?php
/**
 * API TRẠM TRAO ĐỔI CÂY VÀ HẠT GIỐNG
 * - GET: bảng tin công khai (không kèm liên hệ, không kèm tin mẫu, không kèm tin quá 90 ngày chưa làm mới)
 * - POST: đăng, sửa, làm mới, gỡ tin; gửi và duyệt yêu cầu; xem tin và yêu cầu của chính mình
 * Chữ người dùng gõ được lưu nguyên văn, nơi hiển thị tự thoát ký tự HTML.
 * Lỗi trả về kèm `code` để giao diện hiện đúng ngôn ngữ của người xem.
 */

require_once __DIR__ . '/_bootstrap.php';
ytcSendSecurityHeaders(true);
ytcApplyCors(['GET', 'POST', 'OPTIONS']);

require_once __DIR__ . '/db.php';
$pdo = getDbConnection();

/** Thêm cột nếu chưa có. Lỗi được ném ra để bản nâng cấp không bị đánh dấu là đã xong. */
function ensureSwapColumnExists(PDO $pdo, string $table, string $column, string $definition): void {
    // SHOW COLUMNS không nhận tham số khi dùng prepared statement thật
    $stmt = $pdo->prepare("SELECT 1 FROM information_schema.COLUMNS
        WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = :tbl AND COLUMN_NAME = :col");
    $stmt->execute([':tbl' => $table, ':col' => $column]);
    if ($stmt->fetchColumn() !== false) {
        return;
    }
    try {
        $pdo->exec("ALTER TABLE `{$table}` ADD COLUMN `{$column}` {$definition}");
    } catch (PDOException $e) {
        // 1060: một yêu cầu chạy song song vừa thêm cột này
        if ((int)($e->errorInfo[1] ?? 0) !== 1060) {
            throw $e;
        }
    }
}

const SWAP_EXPIRE_DAYS = 90;
const SWAP_REFRESH_AFTER_DAYS = 14;
const SWAP_FORMATS = ['cutting', 'seedling', 'seed', 'bulb', 'potted'];
const SWAP_CATEGORIES = ['herb', 'vegetable', 'fruit', 'ornamental', 'seed', 'rare'];
const SWAP_DELIVERIES = ['meetup', 'postal_ship', 'both'];
// swap-01, swap-02...: tin mẫu nạp lúc dựng trang, không có chủ thật
const SWAP_SAMPLE_REGEX = '^swap-[0-9]{2}$';
const SWAP_TEXT_FIELDS = [
    'user_name', 'location_name', 'plant_name', 'scientific_name', 'item_type', 'description', 'contact_note', 'wanted_in_return',
    'offer_plant_name', 'offer_owner_name', 'offer_contact_note', 'requester_name', 'requester_contact', 'offered_in_return', 'message',
];

/** Chữ thường, bỏ ký tự điều khiển, cắt theo độ dài cột */
function swapText($value, int $max): string {
    if (!is_scalar($value)) {
        return '';
    }
    $text = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', (string)$value);
    return trim(mb_substr(trim((string)$text), 0, $max, 'UTF-8'));
}

/** Dòng lưu trước đây có thể đã bị đổi & thành &amp; */
function decodeSwapText(array $row): array {
    foreach (SWAP_TEXT_FIELDS as $field) {
        if (isset($row[$field])) {
            $row[$field] = html_entity_decode((string)$row[$field], ENT_QUOTES | ENT_HTML5, 'UTF-8');
        }
    }
    return $row;
}

/** Chỉ nhận ảnh tải lên trang này hoặc từ kho ảnh cây trang vẫn dùng */
function normalizeSwapImageUrl($url): string {
    $trimmed = trim(is_scalar($url) ? (string)$url : '');
    if (strlen($trimmed) > 500 || strpos($trimmed, 'photo-1544005313-94ddf0286df2') !== false) {
        return '/logo.jpg';
    }
    if (preg_match('#^/uploads/[A-Za-z0-9_./-]+$#', $trimmed) && strpos($trimmed, '..') === false) {
        return $trimmed;
    }
    return preg_match('#^https://(yeutrongcay\.com|upload\.wikimedia\.org|images\.unsplash\.com)/[^\s"\'<>]+$#', $trimmed) ? $trimmed : '/logo.jpg';
}

function normalizeSwapAvatar($url): ?string {
    $trimmed = trim(is_scalar($url) ? (string)$url : '');
    return strlen($trimmed) <= 500 && preg_match('#^https://([a-z0-9-]+\.googleusercontent\.com|yeutrongcay\.com)/[^\s"\'<>]+$#', $trimmed) ? $trimmed : null;
}

function formatSwapOfferRow(array $item, bool $withContact = true): array {
    $item = decodeSwapText($item);
    $item['quarantine_pledge'] = (bool)($item['quarantine_pledge'] ?? true);
    if (($item['offer_type'] ?? '') === 'seeking') {
        $item['offer_type'] = 'seek';
    }
    $item['image_url'] = normalizeSwapImageUrl($item['image_url'] ?? '');
    $item['user_avatar'] = normalizeSwapAvatar($item['user_avatar'] ?? '');
    $item['quantity_total'] = max(1, (int)($item['quantity_total'] ?? 1));
    $item['quantity_available'] = max(0, (int)($item['quantity_available'] ?? $item['quantity_total']));
    $item['interest_count'] = max(0, (int)($item['interest_count'] ?? 0));
    if (isset($item['age_seconds'])) {
        $item['age_seconds'] = max(0, (int)$item['age_seconds']);
        $item['is_expired'] = $item['age_seconds'] > SWAP_EXPIRE_DAYS * 86400;
    }
    if (empty($item['fulfillment_status']) || !in_array($item['fulfillment_status'], ['open', 'reserved', 'fulfilled'], true)) {
        $item['fulfillment_status'] = $item['quantity_available'] > 0 ? 'open' : 'fulfilled';
    }
    if (empty($item['delivery_method']) || !in_array($item['delivery_method'], SWAP_DELIVERIES, true)) {
        $item['delivery_method'] = 'meetup';
    }
    unset($item['owner_token_hash'], $item['refreshed_at']);
    // Liên hệ của chủ tin chỉ mở cho chính chủ hoặc người đã gửi yêu cầu nhận giống
    if (!$withContact) {
        unset($item['contact_note']);
    }
    return $item;
}

const SWAP_OFFER_SELECT = 'SELECT o.*, TIMESTAMPDIFF(SECOND, COALESCE(o.refreshed_at, o.created_at), NOW()) AS age_seconds FROM swap_offers o';

function fetchSwapOffer(PDO $pdo, string $id, bool $lock = false): ?array {
    $stmt = $pdo->prepare(SWAP_OFFER_SELECT . ' WHERE o.id = ? LIMIT 1' . ($lock ? ' FOR UPDATE' : ''));
    $stmt->execute([$id]);
    return $stmt->fetch() ?: null;
}

function ownSwapOffer(array $row): array {
    return array_merge(formatSwapOfferRow($row), ['is_mine' => true]);
}

/** Dừng giữa giao dịch: hoàn tác rồi báo lỗi */
function swapAbort(PDO $pdo, int $status, string $code, string $message, array $extra = []): void {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    ytcJsonError($status, $message, array_merge(['code' => $code], $extra));
}

function getSwapBannedTerms(): array {
    return [
        'cần sa' => 'Cây có chứa chất ma túy bị nghiêm cấm hoàn toàn.',
        'thuốc phiện' => 'Cây thuốc phiện bị nghiêm cấm theo luật pháp.',
        'cây anh túc' => 'Cây anh túc bị nghiêm cấm lưu hành và gieo trồng.',
        'ốc bươu vàng' => 'Loài phá hoại nông nghiệp nghiêm cấm chia sẻ phát tán.',
        'rùa tai đỏ' => 'Sinh vật ngoại lai xâm hại nguy hại, cấm phóng sinh và buôn bán.',
        'tôm càng đỏ' => 'Sinh vật ngoại lai xâm lấn nguy hiểm cấm nuôi trồng.',
        'tôm hùm đất' => 'Sinh vật ngoại lai xâm hại phá hủy công trình thủy lợi.',
        'cá lau kiếng' => 'Loài cá ngoại lai xâm lấn nguồn nước tự nhiên.',
        'cá tỳ bà' => 'Cá ngoại lai xâm hại đe dọa thủy sinh bản địa.',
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

/** Tên loài trong danh mục ngoại lai xâm hại nếu văn bản nhắc tới. Quy tắc giống src/engines/swap/swapSafety.ts */
function findInvasivePlant(string $text): ?string {
    static $terms = null;
    if ($terms === null) {
        $terms = json_decode((string)@file_get_contents(__DIR__ . '/invasive_plants.json'), true) ?: [];
        uksort($terms, fn($a, $b) => mb_strlen($b, 'UTF-8') - mb_strlen($a, 'UTF-8'));
    }
    $spaced = fn(string $s): string => ' ' . trim((string)preg_replace('/[^\p{L}\p{N}]+/u', ' ', $s)) . ' ';
    $lower = mb_strtolower($text, 'UTF-8');
    if (class_exists('Normalizer')) {
        $lower = Normalizer::normalize($lower, Normalizer::FORM_C) ?: $lower;
    }
    $hay = $spaced($lower);
    $plain = !preg_match('/[^\x00-\x7F]/', $lower);
    foreach ($terms as $term => $name) {
        if (mb_strpos($hay, $spaced($term)) !== false) {
            return $name;
        }
        if ($plain && strpos($term, ' ') !== false && strpos($hay, $spaced(swapStripAccents($term))) !== false) {
            return $name;
        }
    }
    return null;
}

function swapStripAccents(string $s): string {
    static $map = null;
    if ($map === null) {
        $map = [];
        foreach ([
            'a' => 'àáạảãâầấậẩẫăằắặẳẵ', 'e' => 'èéẹẻẽêềếệểễ', 'i' => 'ìíịỉĩ', 'o' => 'òóọỏõôồốộổỗơờớợởỡ',
            'u' => 'ùúụủũưừứựửữ', 'y' => 'ỳýỵỷỹ', 'd' => 'đ',
        ] as $to => $chars) {
            foreach (mb_str_split($chars, 1, 'UTF-8') as $ch) {
                $map[$ch] = $to;
            }
        }
    }
    return strtr($s, $map);
}

function rejectInvasivePlant(string $text): void {
    $name = findInvasivePlant($text);
    if ($name !== null) {
        ytcJsonError(400, "{$name} nằm trong danh mục loài ngoại lai xâm hại (Thông tư 47/2026/TT-BNNMT) nên trang không nhận tặng, đổi hay tìm loài này.", ['code' => 'invasive_species', 'species' => $name]);
    }
}

/**
 * Chủ tin = người giữ mã bí mật của tin, hoặc tài khoản đã xác minh trùng với tài khoản đăng tin.
 */
function verifyOfferOwnership(array $offer, array $actor, string $ownerToken): bool {
    if ($ownerToken !== '' && !empty($offer['owner_token_hash']) && hash_equals($offer['owner_token_hash'], hash('sha256', $ownerToken))) {
        return true;
    }
    return isSameSwapActor($actor, (string)($offer['user_id'] ?? ''));
}

function isSameSwapActor(array $actor, string $recordedId): bool {
    return $actor['has_secret'] && $recordedId !== '' && hash_equals($recordedId, $actor['id']);
}

// Chỉ khởi tạo & nâng cấp bảng swap_offers và swap_requests 1 lần duy nhất
if ($pdo && ytcNeedsSchemaBootstrap('swap_v4')) {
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

        // Bảng tạo từ migration 002 thiếu giá trị 'seek'
        $pdo->exec("ALTER TABLE swap_offers MODIFY COLUMN offer_type ENUM('giveaway', 'exchange', 'seeking', 'seek') NOT NULL");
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

        // Lần chủ tin xác nhận "cây vẫn còn", để tin cũ không nằm mãi trên bảng
        ensureSwapColumnExists($pdo, 'swap_offers', 'refreshed_at', "TIMESTAMP NULL DEFAULT NULL");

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
        ytcMarkSchemaBootstrapped('swap_v4');
    } catch (PDOException $e) {
        error_log("Failed to auto-create/migrate swap tables: " . $e->getMessage());
    }
}

/** Mã bí mật của các tin khách đang giữ, đã băm */
function swapTokenHashes($tokens): array {
    $hashes = [];
    foreach (array_slice(is_array($tokens) ? $tokens : [], 0, 50) as $token) {
        if (is_string($token) && strlen($token) >= 16 && strlen($token) <= 128) {
            $hashes[] = hash('sha256', $token);
        }
    }
    return $hashes;
}

function swapReply(array $payload): void {
    echo json_encode(array_merge(['success' => true], $payload), JSON_UNESCAPED_UNICODE);
    exit;
}

/** Tin của chính người gọi, kể cả tin chờ duyệt và tin đã quá hạn */
function listMySwapOffers(PDO $pdo, array $actor, array $hashes): void {
    $conditions = [];
    $params = [];
    if ($actor['has_secret']) {
        $conditions[] = 'o.user_id = ?';
        $params[] = $actor['id'];
    }
    if ($hashes) {
        $conditions[] = 'o.owner_token_hash IN (' . implode(',', array_fill(0, count($hashes), '?')) . ')';
        array_push($params, ...$hashes);
    }
    if (!$conditions) {
        swapReply(['data' => []]);
    }
    $stmt = $pdo->prepare(SWAP_OFFER_SELECT . " WHERE o.status <> 'hidden' AND (" . implode(' OR ', $conditions) . ') ORDER BY o.created_at DESC LIMIT 100');
    $stmt->execute($params);
    swapReply(['data' => array_map('ownSwapOffer', $stmt->fetchAll())]);
}

/** Yêu cầu mà người gọi đã gửi hoặc nhận được. Khách chứng minh quyền chủ tin bằng owner_token. */
function listSwapRequests(PDO $pdo, array $actor, array $hashes): void {
    $conditions = [];
    $params = [];
    if ($actor['has_secret']) {
        $conditions[] = 'r.requester_id = ? OR r.offer_owner_id = ?';
        array_push($params, $actor['id'], $actor['id']);
    }
    if ($hashes) {
        $conditions[] = 'o.owner_token_hash IN (' . implode(',', array_fill(0, count($hashes), '?')) . ')';
        array_push($params, ...$hashes);
    }
    if (!$conditions) {
        swapReply(['data' => []]);
    }
    $stmt = $pdo->prepare('SELECT r.*, o.user_name AS offer_owner_name, o.contact_note AS offer_contact_note,
            TIMESTAMPDIFF(SECOND, r.created_at, NOW()) AS age_seconds
        FROM swap_requests r
        LEFT JOIN swap_offers o ON o.id = r.offer_id
        WHERE ' . implode(' OR ', $conditions) . '
        ORDER BY r.created_at DESC
        LIMIT 100');
    $stmt->execute($params);
    swapReply(['data' => array_map(fn(array $r) => formatSwapRequestRow($r, $actor), $stmt->fetchAll())]);
}

function formatSwapRequestRow(array $r, array $actor): array {
    $r = decodeSwapText($r);
    $r['quantity_requested'] = (int)($r['quantity_requested'] ?? 1);
    $r['age_seconds'] = max(0, (int)($r['age_seconds'] ?? 0));
    $r['offer_owner_name'] = (string)($r['offer_owner_name'] ?? '');
    $r['role'] = isSameSwapActor($actor, (string)$r['requester_id']) ? 'sent' : 'received';
    return $r;
}

// ----------------------------------------------------
// 1. BẢNG TIN CÔNG KHAI
// ----------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (($_GET['action'] ?? 'list') === 'requests') {
        // Danh sách yêu cầu chứa thông tin liên hệ nên cần danh tính đã xác minh
        ytcRequireUser();
        if (!$pdo) swapReply(['data' => []]);
        listSwapRequests($pdo, ytcResolveActor(), []);
    }

    if (!$pdo) {
        swapReply(['database' => 'not_configured', 'data' => []]);
    }

    try {
        $where = ["o.status = 'visible'", "o.id NOT REGEXP '" . SWAP_SAMPLE_REGEX . "'"];
        $params = [];
        $param = fn(string $name): string => is_string($_GET[$name] ?? null) ? trim($_GET[$name]) : '';
        $add = function (string $condition, ...$values) use (&$where, &$params): void {
            $where[] = $condition;
            array_push($params, ...$values);
        };

        // Mở từ đường dẫn chia sẻ thì vẫn xem được tin đã quá hạn
        if ($param('offer_id') !== '') {
            $add('o.id = ?', $param('offer_id'));
        } else {
            $where[] = 'COALESCE(o.refreshed_at, o.created_at) > NOW() - INTERVAL ' . SWAP_EXPIRE_DAYS . ' DAY';
        }
        if ($param('user_id') !== '') $add('o.user_id = ?', $param('user_id'));
        if (in_array($param('region'), ['north', 'central', 'south'], true)) $add('o.region_zone = ?', $param('region'));
        if (in_array($param('type'), ['giveaway', 'exchange'], true)) $add('o.offer_type = ?', $param('type'));
        if (in_array($param('type'), ['seek', 'seeking'], true)) $where[] = "o.offer_type IN ('seek', 'seeking')";
        if (in_array($param('category'), SWAP_CATEGORIES, true)) $add('o.plant_category = ?', $param('category'));
        if (in_array($param('item_format'), SWAP_FORMATS, true)) $add('o.item_format = ?', $param('item_format'));
        if ($param('delivery') === 'both') $where[] = "o.delivery_method = 'both'";
        if (in_array($param('delivery'), ['meetup', 'postal_ship'], true)) $add("o.delivery_method IN (?, 'both')", $param('delivery'));
        if ($param('available_only') === '1') $where[] = "o.fulfillment_status <> 'fulfilled' AND o.quantity_available > 0";
        if ($param('q') !== '') {
            $like = '%' . addcslashes(mb_substr($param('q'), 0, 100, 'UTF-8'), '%_\\') . '%';
            $add('(o.plant_name LIKE ? OR o.location_name LIKE ? OR o.description LIKE ? OR o.wanted_in_return LIKE ?)', $like, $like, $like, $like);
        }

        $stmt = $pdo->prepare(SWAP_OFFER_SELECT . ' WHERE ' . implode(' AND ', $where) . ' ORDER BY COALESCE(o.refreshed_at, o.created_at) DESC LIMIT 200');
        $stmt->execute($params);
        $viewer = ytcResolveActor();
        $offers = array_map(function (array $row) use ($viewer): array {
            return isSameSwapActor($viewer, (string)$row['user_id']) ? ownSwapOffer($row) : formatSwapOfferRow($row, false);
        }, $stmt->fetchAll());
        swapReply(['database' => 'connected', 'total' => count($offers), 'data' => $offers]);
    } catch (PDOException $e) {
        ytcServerError('Swap offers query', $e, 'Chưa tải được danh sách tin trao đổi.');
    }
}

// ----------------------------------------------------
// 2. ĐĂNG, SỬA, LÀM MỚI, GỠ TIN; GỬI VÀ DUYỆT YÊU CẦU
// ----------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    exit;
}

$data = json_decode((string)file_get_contents('php://input'), true);
if (!is_array($data)) {
    $data = $_POST;
}

// Bẫy bot: ô ẩn mà người thật không điền
if (!empty($data['website_url'])) {
    swapReply(['message' => 'Tin đăng đã được tiếp nhận']);
}

$action = is_string($data['action'] ?? null) ? $data['action'] : 'create';
$actor = ytcResolveActor();
$ownerToken = swapText($data['owner_token'] ?? '', 128);

if ($action === 'list_requests' || $action === 'list_mine') {
    if (!$pdo) {
        swapReply(['database' => 'not_configured', 'data' => []]);
    }
    try {
        $hashes = swapTokenHashes($data['owner_tokens'] ?? []);
        $action === 'list_mine' ? listMySwapOffers($pdo, $actor, $hashes) : listSwapRequests($pdo, $actor, $hashes);
    } catch (PDOException $e) {
        ytcServerError('Swap personal list', $e, 'Chưa tải được tin và yêu cầu của bạn.');
    }
}

if (!$pdo) {
    ytcJsonError(503, 'Máy chủ đang bảo trì, tin của bạn chưa được gửi đi. Vui lòng thử lại sau ít phút.', ['code' => 'maintenance']);
}

// -------- Gửi yêu cầu nhận hoặc đổi giống --------
if ($action === 'request_swap') {
    if (!ytcCheckRateLimit('swap_request', 10, 900)) {
        ytcJsonError(429, 'Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau 15 phút.', ['code' => 'rate_limited']);
    }

    $offerId = swapText($data['offer_id'] ?? '', 50);
    $requesterContact = swapText($data['requester_contact'] ?? '', 255);
    $offeredInReturn = swapText($data['offered_in_return'] ?? '', 255);
    $message = swapText($data['message'] ?? '', 2000);
    $qty = max(1, min(20, (int)($data['quantity_requested'] ?? 1)));

    if ($offerId === '' || $requesterContact === '' || $message === '') {
        ytcJsonError(400, 'Vui lòng điền thông tin liên hệ và lời nhắn trao đổi.', ['code' => 'missing_fields']);
    }
    rejectInvasivePlant($offeredInReturn);
    $modWarn = scanSwapModeration($offeredInReturn . ' ' . $message);
    if ($modWarn !== null) {
        ytcJsonError(400, $modWarn, ['code' => 'moderation']);
    }

    try {
        $pdo->beginTransaction();
        $offer = fetchSwapOffer($pdo, $offerId, true);
        if (!$offer || $offer['status'] !== 'visible' || preg_match('/' . SWAP_SAMPLE_REGEX . '/', $offerId)) {
            swapAbort($pdo, 404, 'offer_gone', 'Tin này không còn trên hệ thống nên chưa thể gửi yêu cầu.');
        }
        if (verifyOfferOwnership($offer, $actor, $ownerToken)) {
            swapAbort($pdo, 409, 'own_offer', 'Đây là tin của bạn.');
        }
        $available = (int)$offer['quantity_available'];
        if ($offer['fulfillment_status'] === 'fulfilled' || $available <= 0) {
            swapAbort($pdo, 409, 'offer_closed', 'Tin này đã tặng/đổi hết suất rồi.');
        }
        if ($qty > $available) {
            swapAbort($pdo, 409, 'not_enough', "Tin này chỉ còn {$available} suất.", ['available' => $available]);
        }
        $dup = $pdo->prepare("SELECT 1 FROM swap_requests WHERE offer_id = ? AND requester_id = ? AND status IN ('pending', 'accepted') LIMIT 1");
        $dup->execute([$offerId, $actor['id']]);
        if ($actor['has_secret'] && $dup->fetchColumn()) {
            swapAbort($pdo, 409, 'already_requested', 'Bạn đã gửi yêu cầu cho tin này rồi. Xem trong mục Tin của tôi.');
        }

        $reqId = 'sreq-' . time() . '-' . bin2hex(random_bytes(4));
        $pdo->prepare("INSERT INTO swap_requests (
                id, offer_id, offer_plant_name, offer_owner_id, requester_id, requester_name, requester_contact,
                offered_in_return, quantity_requested, delivery_choice, message, status
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')")
            ->execute([
                $reqId, $offerId, $offer['plant_name'], $offer['user_id'], $actor['id'],
                swapText($data['requester_name'] ?? '', 150) ?: 'Bạn yêu cây', $requesterContact,
                $offeredInReturn !== '' ? $offeredInReturn : null, $qty,
                ($data['delivery_choice'] ?? '') === 'postal_ship' ? 'postal_ship' : 'meetup', $message,
            ]);
        $pdo->prepare('UPDATE swap_offers SET interest_count = interest_count + 1 WHERE id = ?')->execute([$offerId]);
        $pdo->commit();

        $stmt = $pdo->prepare('SELECT * FROM swap_requests WHERE id = ?');
        $stmt->execute([$reqId]);
        $row = array_merge($stmt->fetch(), ['offer_owner_name' => $offer['user_name'], 'offer_contact_note' => $offer['contact_note'] ?? '']);
    } catch (PDOException $e) {
        ytcServerError('Swap request insert', $e, 'Yêu cầu chưa được gửi do lỗi máy chủ. Vui lòng thử lại.');
    }
    swapReply(['message' => 'Đã gửi yêu cầu.', 'data' => array_merge(formatSwapRequestRow($row, $actor), ['role' => 'sent'])]);
}

// -------- Chủ tin duyệt, từ chối, hoàn tất; hai bên hủy --------
if ($action === 'update_request_status') {
    $reqId = swapText($data['request_id'] ?? '', 50);
    $next = $data['status'] ?? '';
    $flow = [
        'pending'  => ['accepted', 'declined', 'cancelled'],
        'accepted' => ['completed', 'cancelled'],
    ];
    if ($reqId === '' || !in_array($next, ['accepted', 'completed', 'declined', 'cancelled'], true)) {
        ytcJsonError(400, 'Trạng thái cập nhật không hợp lệ.', ['code' => 'bad_status']);
    }

    $updatedOffer = null;
    $awarded = false;
    try {
        $stmt = $pdo->prepare('SELECT offer_id FROM swap_requests WHERE id = ?');
        $stmt->execute([$reqId]);
        $offerId = $stmt->fetchColumn();
        if ($offerId === false) {
            ytcJsonError(404, 'Không tìm thấy yêu cầu trao đổi.', ['code' => 'request_gone']);
        }

        // Khóa tin trước, yêu cầu sau, cùng thứ tự với lúc gửi yêu cầu để không khóa chéo
        $pdo->beginTransaction();
        $offer = fetchSwapOffer($pdo, (string)$offerId, true);
        $stmt = $pdo->prepare('SELECT * FROM swap_requests WHERE id = ? FOR UPDATE');
        $stmt->execute([$reqId]);
        $req = $stmt->fetch();
        if (!$req) {
            swapAbort($pdo, 404, 'request_gone', 'Không tìm thấy yêu cầu trao đổi.');
        }

        $isRequester = isSameSwapActor($actor, (string)$req['requester_id']);
        $isOwner = $offer ? verifyOfferOwnership($offer, $actor, $ownerToken) : isSameSwapActor($actor, (string)$req['offer_owner_id']);
        if (!$isOwner && !($next === 'cancelled' && $isRequester)) {
            swapAbort($pdo, 403, 'forbidden', $next === 'cancelled' ? 'Bạn không có quyền hủy yêu cầu này.' : 'Chỉ chủ tin đăng mới có quyền duyệt yêu cầu này.');
        }
        if ($req['status'] !== $next) {
            if (!in_array($next, $flow[$req['status']] ?? [], true)) {
                swapAbort($pdo, 409, 'status_changed', 'Yêu cầu này đã đổi trạng thái. Vui lòng tải lại trang.', ['status' => $req['status']]);
            }
            $qty = max(1, (int)$req['quantity_requested']);
            $delta = $next === 'accepted' ? -$qty : ($next === 'cancelled' && $req['status'] === 'accepted' ? $qty : 0);
            if ($offer && $delta !== 0) {
                $available = (int)$offer['quantity_available'] + $delta;
                if ($available < 0) {
                    swapAbort($pdo, 409, 'not_enough', 'Tin này không còn đủ suất để nhận thêm yêu cầu.', ['available' => (int)$offer['quantity_available']]);
                }
                $available = min($available, (int)$offer['quantity_total']);
                $offer['quantity_available'] = $available;
                $offer['fulfillment_status'] = $available > 0 ? 'open' : 'fulfilled';
                $pdo->prepare('UPDATE swap_offers SET quantity_available = ?, fulfillment_status = ? WHERE id = ?')
                    ->execute([$available, $offer['fulfillment_status'], $offer['id']]);
                $updatedOffer = $isOwner ? ownSwapOffer($offer) : formatSwapOfferRow($offer, false);
            }
            $pdo->prepare('UPDATE swap_requests SET status = ? WHERE id = ?')->execute([$next, $reqId]);
        }
        $pdo->commit();

        // Chỉ thưởng khi hai bên là hai tài khoản thật khác nhau, mỗi yêu cầu một lần, tối đa 5 lần/ngày
        $ownerId = (string)$req['offer_owner_id'];
        $requesterId = (string)$req['requester_id'];
        $isAccount = fn(string $id): bool => $id !== '' && !preg_match('/^(gst|usr)-/', $id);
        if ($next === 'completed' && $isAccount($ownerId) && $isAccount($requesterId) && $ownerId !== $requesterId) {
            $awarded = ytcAwardPoints($pdo, $ownerId, 'swap_completed', 10, $reqId, ['offer_id' => $req['offer_id']], 'swap_completed:' . $reqId, 5);
        }
    } catch (PDOException $e) {
        ytcServerError('Swap status update', $e);
    }
    swapReply([
        'message' => 'Đã cập nhật trạng thái yêu cầu.',
        'status' => $next,
        'points_awarded' => $awarded && isSameSwapActor($actor, $ownerId) ? 10 : 0,
        'updated_offer' => $updatedOffer,
    ]);
}

// -------- Sửa tin, làm mới tin, gỡ tin --------
if (in_array($action, ['update_offer', 'renew_offer', 'delete_offer'], true)) {
    $offerId = swapText($data['id'] ?? '', 50);
    try {
        $pdo->beginTransaction();
        $offer = $offerId !== '' ? fetchSwapOffer($pdo, $offerId, true) : null;
        if (!$offer || $offer['status'] === 'hidden') {
            if ($action === 'delete_offer') {
                $pdo->rollBack();
                swapReply(['message' => 'Tin đã được gỡ trước đó.']);
            }
            swapAbort($pdo, 404, 'offer_gone', 'Không tìm thấy tin đăng.');
        }
        if (!verifyOfferOwnership($offer, $actor, $ownerToken)) {
            swapAbort($pdo, 403, 'forbidden', 'Bạn không có quyền sửa tin này.');
        }

        if ($action === 'delete_offer') {
            $pdo->prepare("UPDATE swap_offers SET status = 'hidden' WHERE id = ?")->execute([$offerId]);
            $pdo->prepare("UPDATE swap_requests SET status = 'declined' WHERE offer_id = ? AND status = 'pending'")->execute([$offerId]);
            $pdo->commit();
            swapReply(['message' => 'Đã gỡ tin đăng khỏi bảng tin.']);
        }

        if ($action === 'renew_offer') {
            if ((int)$offer['age_seconds'] < SWAP_REFRESH_AFTER_DAYS * 86400) {
                swapAbort($pdo, 409, 'too_soon', 'Tin vẫn còn mới, chưa cần làm mới.');
            }
            $pdo->prepare('UPDATE swap_offers SET refreshed_at = NOW() WHERE id = ?')->execute([$offerId]);
        } else {
            $pick = fn(string $key, array $allowed) => in_array($data[$key] ?? '', $allowed, true) ? $data[$key] : $offer[$key];
            $text = fn(string $key, int $max): ?string => array_key_exists($key, $data) ? swapText($data[$key], $max) : $offer[$key];
            $total = isset($data['quantity_total']) ? max(1, min(100, (int)$data['quantity_total'])) : (int)$offer['quantity_total'];
            // Đổi tổng số suất thì giữ nguyên số đã trao
            $available = isset($data['quantity_available'])
                ? max(0, min($total, (int)$data['quantity_available']))
                : max(0, min($total, (int)$offer['quantity_available'] + $total - (int)$offer['quantity_total']));
            $row = [
                'plant_name' => $text('plant_name', 255),
                'scientific_name' => $text('scientific_name', 255),
                'location_name' => $text('location_name', 255),
                'region_zone' => $pick('region_zone', ['north', 'central', 'south']),
                'offer_type' => $pick('offer_type', ['giveaway', 'exchange', 'seek']),
                'item_type' => $text('item_type', 100),
                'item_format' => $pick('item_format', SWAP_FORMATS),
                'plant_category' => $pick('plant_category', SWAP_CATEGORIES),
                'delivery_method' => $pick('delivery_method', SWAP_DELIVERIES),
                'quantity_total' => $total,
                'quantity_available' => $available,
                'wanted_in_return' => $text('wanted_in_return', 255) ?: null,
                'linked_plant_slug' => array_key_exists('linked_plant_slug', $data) ? (swapSlug($data['linked_plant_slug'], 150) ?: null) : $offer['linked_plant_slug'],
                'linked_plant_category' => array_key_exists('linked_plant_category', $data) ? (swapSlug($data['linked_plant_category'], 40) ?: null) : $offer['linked_plant_category'],
                'description' => $text('description', 3000),
                'contact_note' => $text('contact_note', 255),
                'image_url' => normalizeSwapImageUrl($data['image_url'] ?? $offer['image_url']),
                'quarantine_pledge' => array_key_exists('quarantine_pledge', $data) ? (int)!empty($data['quarantine_pledge']) : (int)$offer['quarantine_pledge'],
                'fulfillment_status' => ($data['fulfillment_status'] ?? '') === 'fulfilled' || $available <= 0 ? 'fulfilled' : 'open',
            ];
            if ($row['plant_name'] === '' || $row['location_name'] === '') {
                swapAbort($pdo, 400, 'missing_fields', 'Vui lòng nhập tên giống cây và địa điểm trao đổi.');
            }
            if (array_key_exists('plant_name', $data)) {
                rejectInvasivePlant($row['plant_name'] . ' | ' . $row['scientific_name'] . ' | ' . $row['wanted_in_return']);
                $modWarn = scanSwapModeration($row['plant_name'] . ' ' . $row['description'] . ' ' . $row['wanted_in_return'] . ' ' . $row['contact_note']);
                if ($modWarn !== null) {
                    swapAbort($pdo, 400, 'moderation', $modWarn);
                }
            }
            $pdo->prepare('UPDATE swap_offers SET ' . implode(', ', array_map(fn($c) => "$c = ?", array_keys($row))) . ' WHERE id = ?')
                ->execute([...array_values($row), $offerId]);
        }
        $pdo->commit();
        $updated = fetchSwapOffer($pdo, $offerId);
    } catch (PDOException $e) {
        ytcServerError('Swap offer change', $e);
    }
    swapReply(['message' => 'Đã cập nhật tin đăng.', 'data' => ownSwapOffer($updated)]);
}

function swapSlug($value, int $max): string {
    return substr((string)preg_replace('/[^a-z0-9_\-]/', '', strtolower(is_scalar($value) ? (string)$value : '')), 0, $max);
}

if ($action !== 'create') {
    ytcJsonError(400, 'Thao tác không hợp lệ.', ['code' => 'bad_action']);
}

// -------- Đăng tin mới --------
if (!ytcCheckRateLimit('swap_create', 10, 900)) {
    ytcJsonError(429, 'Bạn đã đăng quá số lượt tin trao đổi cho phép. Vui lòng thử lại sau 15 phút.', ['code' => 'rate_limited']);
}

$oneOf = fn(string $key, array $allowed, string $default): string => in_array($data[$key] ?? '', $allowed, true) ? $data[$key] : $default;
$offerType = $oneOf('offer_type', ['giveaway', 'exchange', 'seek', 'seeking'], 'giveaway');
$total = max(1, min(100, (int)($data['quantity_total'] ?? 1)));
$row = [
    'id' => 'swap-' . time() . '-' . bin2hex(random_bytes(4)),
    'user_id' => $actor['id'],
    'user_name' => swapText($data['user_name'] ?? '', 150) ?: 'Bạn yêu cây',
    'user_avatar' => normalizeSwapAvatar($data['user_avatar'] ?? ''),
    'region_zone' => $oneOf('region_zone', ['north', 'central', 'south'], 'north'),
    'location_name' => swapText($data['location_name'] ?? '', 255),
    'plant_name' => swapText($data['plant_name'] ?? '', 255),
    'scientific_name' => swapText($data['scientific_name'] ?? '', 255) ?: null,
    'offer_type' => $offerType === 'seeking' ? 'seek' : $offerType,
    'item_type' => swapText($data['item_type'] ?? '', 100),
    'item_format' => $oneOf('item_format', SWAP_FORMATS, 'cutting'),
    'plant_category' => $oneOf('plant_category', SWAP_CATEGORIES, 'herb'),
    'delivery_method' => $oneOf('delivery_method', SWAP_DELIVERIES, 'meetup'),
    'quantity_total' => $total,
    'quantity_available' => $total,
    'wanted_in_return' => swapText($data['wanted_in_return'] ?? '', 255) ?: null,
    'linked_plant_slug' => swapSlug($data['linked_plant_slug'] ?? '', 150) ?: null,
    'linked_plant_category' => swapSlug($data['linked_plant_category'] ?? '', 40) ?: null,
    'description' => swapText($data['description'] ?? '', 3000),
    'image_url' => normalizeSwapImageUrl($data['image_url'] ?? ''),
    'quarantine_pledge' => (int)!empty($data['quarantine_pledge']),
    'contact_note' => swapText($data['contact_note'] ?? '', 255),
    'fulfillment_status' => 'open',
    'interest_count' => 0,
    'owner_token_hash' => $ownerToken !== '' ? hash('sha256', $ownerToken) : null,
];

if ($row['plant_name'] === '' || $row['location_name'] === '' || $row['contact_note'] === '') {
    ytcJsonError(400, 'Vui lòng nhập tên giống cây, địa điểm và cách liên hệ.', ['code' => 'missing_fields']);
}
rejectInvasivePlant($row['plant_name'] . ' | ' . $row['scientific_name'] . ' | ' . $row['wanted_in_return']);

$modWarning = scanSwapModeration($row['plant_name'] . ' ' . $row['description'] . ' ' . $row['wanted_in_return'] . ' ' . $row['contact_note']);
$row['status'] = $modWarning !== null ? 'pending' : 'visible';

$points = 0;
try {
    $pdo->prepare('INSERT INTO swap_offers (' . implode(', ', array_keys($row)) . ') VALUES (' . implode(', ', array_fill(0, count($row), '?')) . ')')
        ->execute(array_values($row));
    $created = fetchSwapOffer($pdo, $row['id']);
    // Thưởng cho thành viên đã đăng nhập (+15 điểm, tối đa 3 tin/ngày)
    if ($row['status'] === 'visible' && $actor['verified']) {
        $points = ytcAwardPoints($pdo, $actor['id'], 'swap_offer', 15, $row['id'], ['plant_name' => $row['plant_name']], 'swap_offer:' . $row['id'], 3) ? 15 : 0;
    }
} catch (PDOException $e) {
    ytcServerError('Swap offer insert', $e, 'Tin chưa được đăng do lỗi máy chủ. Vui lòng thử lại.');
}

swapReply([
    'points_awarded' => $points,
    'moderation_warning' => $modWarning,
    'message' => $row['status'] === 'pending' ? 'Tin cần quản trị viên xem trước khi hiện trên bảng tin.' : 'Đã đăng tin.',
    'data' => ownSwapOffer($created),
]);
