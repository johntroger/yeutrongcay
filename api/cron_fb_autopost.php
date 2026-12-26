<?php
/**
 * HỆ THỐNG TỰ ĐỘNG ĐĂNG BÀI FANPAGE FACEBOOK HÀNG NGÀY (2 BÀI/NGÀY: 08:00 AM & 20:00 PM)
 * Hệ thống: Yêu Trồng Cây (yeutrongcay.com)
 * 
 * Tính năng cốt lõi:
 * 1. Khung giờ đăng chuẩn vàng: 8h sáng (08:00) & 8h tối (20:00)
 * 2. Phân chia slot sáng/tối (morning/evening) thông minh với lời chào phù hợp thời gian
 * 3. Khóa bảo vệ 2 lớp theo slot (Dual-Layer Slot Guard) chống trùng lặp tuyệt đối
 * 4. Luân phiên danh mục động không trùng bài trước đó trong ngày
 * 5. Hàng đợi cân bằng LRU (Least Recently Used) & Ưu tiên bài mới
 * 6. Tự động kiểm tra và làm mới ảnh thực tế (Fresh Image Verification Engine)
 */

date_default_timezone_set('Asia/Ho_Chi_Minh');

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

defined('YTC_APP') or define('YTC_APP', true);

require_once __DIR__ . '/db.php';

$isCli = (php_sapi_name() === 'cli' || defined('STDIN'));

// 1. Nạp file cấu hình bảo mật đa tầng (tự động nhận diện ở api/, httpdocs/, hoặc thư mục cha ngoài httpdocs)
$config     = function_exists('getYtcConfig') ? getYtcConfig() : [];
$fbConfig   = $config['facebook'] ?? [];
$cronSecret = trim($fbConfig['cron_secret'] ?? '');
$enabled    = !empty($fbConfig['enabled']);
$pageId     = trim($fbConfig['page_id'] ?? '');
$pageToken  = trim($fbConfig['page_access_token'] ?? '');
$graphVer   = trim($fbConfig['graph_version'] ?? 'v21.0');
$baseUrl    = rtrim($fbConfig['base_url'] ?? 'https://yeutrongcay.com', '/');

// Kiểm tra quyền truy cập nếu gọi qua HTTP
if (!$isCli) {
    if (empty($cronSecret)) {
        http_response_code(503);
        echo json_encode([
            'success' => false,
            'message' => 'Hệ thống chưa tìm thấy cấu hình facebook.cron_secret trong config.php. Vui lòng tạo config.php tại httpdocs/api/config.php hoặc thư mục ngoài httpdocs/../config.php trên Plesk.'
        ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
        exit;
    }

    $providedToken = $_GET['token'] ?? $_POST['token'] ?? '';
    if (!is_string($providedToken) || !hash_equals($cronSecret, $providedToken)) {
        http_response_code(403);
        echo json_encode([
            'success' => false,
            'message' => 'Truy cập bị từ chối: Sai mã cron_secret hoặc thiếu tham số ?token='
        ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
        exit;
    }
}

// 2. Kết nối Database (hoặc fallback file JSON)
$pdo = function_exists('getDbConnection') ? getDbConnection() : null;

$todayStr    = date('Y-m-d');
$currentHour = (int)date('H'); // 0 -> 23

// Xác định slot đăng bài: Khung 8h sáng (morning: 00:00 - 13:59) hoặc 8h tối (evening: 14:00 - 23:59)
$slot = ($currentHour < 14) ? 'morning' : 'evening';
$requestedSlot = strtolower(trim($_GET['slot'] ?? $_POST['slot'] ?? ''));
if (in_array($requestedSlot, ['morning', 'evening', 'am', 'pm'])) {
    $slot = ($requestedSlot === 'pm' || $requestedSlot === 'evening') ? 'evening' : 'morning';
}

$slotKey   = "{$todayStr}_{$slot}";
$slotLabel = ($slot === 'morning') ? '8h sáng (Morning Slot)' : '8h tối (Evening Slot)';
$isForce   = !empty($_GET['force']) || !empty($_POST['force']);

// 3. KHÓA BẢO VỆ 2 LỚP CHỐNG ĐĂNG TRÙNG THEO SLOT (DUAL-LAYER SLOT IDEMPOTENCY GUARD)
$lockDir = __DIR__ . '/../uploads';
if (!is_dir($lockDir)) {
    @mkdir($lockDir, 0755, true);
}
$lockFile = $lockDir . '/daily_fb_autopost_lock.json';

// LỚP 1: Khóa tệp cục bộ theo slot (Bảo đảm 100% không đăng trùng slot kể cả khi MySQL mất kết nối)
if (!$isForce && file_exists($lockFile)) {
    $lockData = json_decode(@file_get_contents($lockFile), true);
    $existingSlotPost = null;

    if (is_array($lockData)) {
        if (isset($lockData[$slotKey])) {
            $existingSlotPost = $lockData[$slotKey];
        } elseif (!empty($lockData['slot_key']) && $lockData['slot_key'] === $slotKey) {
            $existingSlotPost = $lockData;
        } elseif (!empty($lockData['posted_date']) && $lockData['posted_date'] === $todayStr && !isset($lockData['morning']) && !isset($lockData['evening'])) {
            // Tương thích ngược với file lock cũ chỉ có 1 bài/ngày
            if ($slot === 'morning') {
                $existingSlotPost = $lockData;
            }
        }
    }

    if ($existingSlotPost) {
        echo json_encode([
            'success'       => true,
            'status'        => 'skipped',
            'posted_date'   => $todayStr,
            'slot'          => $slot,
            'slot_label'    => $slotLabel,
            'message'       => "Khung giờ {$slotLabel} hôm nay ({$todayStr}) đã đăng thành công bài '{$existingSlotPost['slug']}' (FB ID: " . ($existingSlotPost['fb_post_id'] ?? 'N/A') . ") lúc " . ($existingSlotPost['created_at'] ?? 'N/A') . ". Bỏ qua để chống trùng lặp (Khóa tệp bảo vệ).",
            'daily_guard'   => 'ACTIVE_FILE_LOCK',
            'existing_post' => $existingSlotPost
        ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
        exit;
    }
}

// LỚP 2: Khóa cơ sở dữ liệu & Tự động nâng cấp bảng MySQL nếu chưa có (Self-Healing Auto Migration)
if ($pdo) {
    try {
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS social_post_queue (
                id INT AUTO_INCREMENT PRIMARY KEY,
                category_slug VARCHAR(64) NOT NULL,
                category_label VARCHAR(150) DEFAULT NULL,
                ref_slug VARCHAR(191) NOT NULL UNIQUE,
                target_url VARCHAR(500) NOT NULL,
                post_count INT DEFAULT 0,
                last_angle TINYINT DEFAULT 0,
                last_posted_at DATETIME DEFAULT NULL,
                last_fb_post_id VARCHAR(100) DEFAULT NULL,
                is_active BOOLEAN DEFAULT TRUE,
                discovered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                INDEX idx_cat (category_slug),
                INDEX idx_active (is_active),
                INDEX idx_lru (last_posted_at)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

            CREATE TABLE IF NOT EXISTS social_post_logs (
                id INT AUTO_INCREMENT PRIMARY KEY,
                posted_date DATE NOT NULL,
                post_slot VARCHAR(20) NOT NULL DEFAULT 'morning',
                category_slug VARCHAR(64) NOT NULL,
                ref_slug VARCHAR(191) NOT NULL,
                target_url VARCHAR(500) NOT NULL,
                post_angle TINYINT NOT NULL DEFAULT 1,
                fb_post_id VARCHAR(100) DEFAULT NULL,
                fb_response_json TEXT DEFAULT NULL,
                status ENUM('success', 'failed', 'skipped') NOT NULL DEFAULT 'success',
                error_message TEXT DEFAULT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE KEY idx_slot_guard (posted_date, post_slot),
                INDEX idx_slug (ref_slug),
                INDEX idx_date (posted_date)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        ");

        // Tự động nâng cấp schema cho các bảng đã tồn tại từ trước (thêm post_slot, đổi UNIQUE KEY)
        try {
            $pdo->exec("ALTER TABLE social_post_logs ADD COLUMN post_slot VARCHAR(20) NOT NULL DEFAULT 'morning' AFTER posted_date");
        } catch (\Throwable $e) {}
        try {
            $pdo->exec("ALTER TABLE social_post_logs DROP INDEX idx_daily_guard");
        } catch (\Throwable $e) {}
        try {
            $pdo->exec("ALTER TABLE social_post_logs ADD UNIQUE KEY idx_slot_guard (posted_date, post_slot)");
        } catch (\Throwable $e) {}

        if (!$isForce) {
            $checkStmt = $pdo->prepare("SELECT id, ref_slug, post_slot, fb_post_id, created_at FROM social_post_logs WHERE posted_date = :today AND post_slot = :slot AND status = 'success' LIMIT 1");
            $checkStmt->execute([':today' => $todayStr, ':slot' => $slot]);
            $existing = $checkStmt->fetch();
            if ($existing) {
                // Đồng bộ ngược lại file lock theo slot để bảo vệ tuyệt đối
                $existingLocks = file_exists($lockFile) ? json_decode(@file_get_contents($lockFile), true) : [];
                if (!is_array($existingLocks)) $existingLocks = [];
                $existingLocks[$slotKey] = [
                    'posted_date' => $todayStr,
                    'slot'        => $slot,
                    'slot_key'    => $slotKey,
                    'slug'        => $existing['ref_slug'],
                    'fb_post_id'  => $existing['fb_post_id'],
                    'created_at'  => $existing['created_at']
                ];
                @file_put_contents($lockFile, json_encode($existingLocks, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));

                echo json_encode([
                    'success'       => true,
                    'status'        => 'skipped',
                    'posted_date'   => $todayStr,
                    'slot'          => $slot,
                    'slot_label'    => $slotLabel,
                    'message'       => "Khung giờ {$slotLabel} hôm nay ({$todayStr}) đã đăng thành công bài '{$existing['ref_slug']}' (FB ID: {$existing['fb_post_id']}) lúc {$existing['created_at']}. Bỏ qua để chống trùng lặp (Khóa MySQL).",
                    'daily_guard'   => 'ACTIVE_DB_LOCK',
                    'existing_post' => $existing
                ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
                exit;
            }
        }
    } catch (\Throwable $e) {}
}

// 4. AUTO-DISCOVERY: Quét toàn bộ nguồn dữ liệu sống của website
$allPlants = [];
if ($pdo) {
    try {
        $pStmt = $pdo->query("SELECT id, slug, common_name, scientific_name, category, description, image_url, sunlight, watering, growth_time, details_json FROM plants ORDER BY id ASC");
        while ($r = $pStmt->fetch()) {
            if (!empty($r['details_json']) && is_string($r['details_json'])) {
                $r['details'] = json_decode($r['details_json'], true);
            }
            $allPlants[$r['slug']] = $r;
        }
    } catch (\Throwable $e) {}
}

// Bổ sung dữ liệu chuyên sâu từ plants_data.json
$jsonFile = __DIR__ . '/plants_data.json';
if (file_exists($jsonFile)) {
    $rawJson = json_decode(file_get_contents($jsonFile), true);
    if (is_array($rawJson)) {
        foreach ($rawJson as $jp) {
            $slug = $jp['slug'] ?? '';
            if (empty($slug)) continue;
            if (!isset($allPlants[$slug])) {
                $allPlants[$slug] = $jp;
            } else {
                // Hợp nhất dữ liệu bài thuốc, mùa vụ; ưu tiên giữ nguyên ảnh tùy chỉnh từ MySQL nếu đã có
                if (!empty($jp['image_url']) && empty($allPlants[$slug]['image_url'])) {
                    $allPlants[$slug]['image_url'] = $jp['image_url'];
                    if ($pdo && !empty($allPlants[$slug]['id'])) {
                        try {
                            $pdo->prepare("UPDATE plants SET image_url = :img WHERE slug = :slug")->execute([':img' => $jp['image_url'], ':slug' => $slug]);
                        } catch (\Throwable $e) {}
                    }
                }
                if (!empty($jp['medical_info'])) $allPlants[$slug]['medical_info'] = $jp['medical_info'];
                if (!empty($jp['seasonality'])) $allPlants[$slug]['seasonality'] = $jp['seasonality'];
                if (!empty($jp['monetization_tips'])) $allPlants[$slug]['monetization_tips'] = $jp['monetization_tips'];
                if (!empty($jp['aliases'])) $allPlants[$slug]['aliases'] = $jp['aliases'];
            }
        }
    }
}

// Chuyên trang tính năng
$featurePages = [
    [
        'slug'           => 'bac-si-cay-trong',
        'category'       => 'feature_clinic',
        'common_name'    => 'Hội Quán Bác Sĩ Cây Trồng (AI 3s)',
        'target_url'     => "{$baseUrl}/bac-si-cay-trong",
        'description'    => 'Trạm chẩn đoán bệnh lá và phục hồi cây trồng ban công đô thị bằng trí tuệ nhân tạo tức thì 3 giây.',
        'image_url'      => "{$baseUrl}/public/banner-bg-hero.jpg"
    ],
    [
        'slug'           => 'trao-doi-cay',
        'category'       => 'feature_swap',
        'common_name'    => 'Trạm Trao Đổi Cây & Hạt Giống Đô Thị',
        'target_url'     => "{$baseUrl}/trao-doi-cay",
        'description'    => 'Mạng lưới kết nối người làm vườn ban công giao lưu, tặng cành giâm và chia sẻ hạt giống bản địa miễn phí.',
        'image_url'      => "{$baseUrl}/public/banner-bg-hero.jpg"
    ],
    [
        'slug'           => 'lich-nong-vu',
        'category'       => 'feature_calendar',
        'common_name'    => 'Lịch Nông Vụ 3 Miền Bắc - Trung - Nam',
        'target_url'     => "{$baseUrl}/lich-nong-vu",
        'description'    => 'Cẩm nang thời vụ gieo trồng rau quả, thảo dược và hoa cảnh chuẩn khí hậu nhiệt đới gió mùa Việt Nam.',
        'image_url'      => "{$baseUrl}/public/banner-bg-hero.jpg"
    ],
    [
        'slug'           => 'kiem-tien-tu-vuon',
        'category'       => 'feature_money',
        'common_name'    => 'Kinh Tế Vườn Phố & Khởi Nghiệp Xanh',
        'target_url'     => "{$baseUrl}/kiem-tien-tu-vuon",
        'description'    => 'Mô hình ươm cây giống, chế biến thảo mộc và tối ưu thu nhập từ không gian ban công sân thượng nhỏ hẹp.',
        'image_url'      => "{$baseUrl}/public/banner-bg-hero.jpg"
    ]
];

// Đồng bộ vào MySQL table `social_post_queue` nếu có DB
if ($pdo) {
    try {
        $insertStmt = $pdo->prepare("
            INSERT INTO social_post_queue (category_slug, category_label, ref_slug, target_url, post_count, last_posted_at, is_active)
            VALUES (:cat, :label, :slug, :url, 0, NULL, 1)
            ON DUPLICATE KEY UPDATE target_url = VALUES(target_url), is_active = 1
        ");

        require_once __DIR__ . '/url_helper.php';
        foreach ($allPlants as $slug => $p) {
            $cat = $p['category'] ?? 'herb';
            $label = $cat === 'herb' ? 'Thảo Dược' : ($cat === 'fruit' ? 'Cây Ăn Trái' : ($cat === 'ornamental' ? 'Cây Cảnh' : ucfirst($cat)));
            $url = getPlantCanonicalUrl($baseUrl, $cat, $slug);
            $insertStmt->execute([
                ':cat'   => $cat,
                ':label' => $label,
                ':slug'  => $slug,
                ':url'   => $url
            ]);
        }

        foreach ($featurePages as $fp) {
            $insertStmt->execute([
                ':cat'   => $fp['category'],
                ':label' => 'Tính Năng Độc Quyền',
                ':slug'  => $fp['slug'],
                ':url'   => $fp['target_url']
            ]);
        }
    } catch (\Throwable $e) {}
}

// 5. KIỂM TRA CHẾ ĐỘ VIDEO REELS TỪ CLOUDFLARE R2 CHO KHUNG 20:00 TỐI (EVENING SLOT)
$r2Config  = $config['r2'] ?? [];
$r2Enabled = ($slot === 'evening')
    && !empty($r2Config['enabled'])
    && !empty($r2Config['access_key_id'])
    && strpos((string)$r2Config['access_key_id'], 'YOUR_') !== 0
    && !empty($r2Config['secret_access_key'])
    && strpos((string)$r2Config['secret_access_key'], 'YOUR_') !== 0
    && !empty($r2Config['public_url']);

if ($r2Enabled && file_exists(__DIR__ . '/r2_reels_helper.php')) {
    require_once __DIR__ . '/r2_reels_helper.php';
    $r2Result = r2ListVideos($r2Config);

    if ($r2Result['success'] && !empty($r2Result['videos'])) {
        $r2PostedFile = $lockDir . '/r2_posted_videos.json';
        $chosenVideo  = r2PickNextVideo($r2Result['videos'], $r2PostedFile, $pdo);

        if ($chosenVideo) {
            $videoKey  = $chosenVideo['key'];
            $videoSlug = r2ExtractSlugFromKey($videoKey);
            $plantMatch = r2FindMatchingPlant($videoSlug, $allPlants);
            $matchedSlug = $plantMatch['slug'] ?? $videoSlug;

            $r2PublicBase = rtrim($r2Config['public_url'], '/');
            $encodedKey   = implode('/', array_map('rawurlencode', explode('/', ltrim($videoKey, '/'))));
            $videoUrl     = "{$r2PublicBase}/{$encodedKey}";
            require_once __DIR__ . '/url_helper.php';
            $targetUrl    = $plantMatch ? getPlantCanonicalUrl($baseUrl, $plantMatch['category'] ?? 'herb', $matchedSlug) : $baseUrl;
            $caption      = r2BuildReelCaption($videoSlug, $plantMatch, $baseUrl);

            $fbPostId   = null;
            $fbResponse = null;
            $errorMsg   = null;
            $status     = 'success';

            if (!$enabled || empty($pageId) || empty($pageToken) || strpos($pageToken, 'YOUR_') === 0) {
                $fbPostId = 'simulated_reel_' . uniqid();
                $fbResponse = [
                    'mode'      => 'SIMULATED_REELS',
                    'video_url' => $videoUrl
                ];
            } else {
                $pub = fbPublishReelFromUrl($pageId, $pageToken, $graphVer, $videoUrl, $caption);
                $fbPostId   = $pub['fb_post_id'];
                $fbResponse = $pub['fb_response'];
                if (!$pub['success']) {
                    $status   = 'failed';
                    $errorMsg = $pub['error'];
                }
            }

            $now = date('Y-m-d H:i:s');
            $refSlugDb = substr('r2:' . $videoKey, 0, 191);

            if ($pdo) {
                try {
                    $logStmt = $pdo->prepare("
                        INSERT INTO social_post_logs (posted_date, post_slot, category_slug, ref_slug, target_url, post_angle, fb_post_id, fb_response_json, status, error_message, created_at)
                        VALUES (:pdate, :slot, :cat, :slug, :url, 1, :fbid, :resp, :st, :err, :now)
                        ON DUPLICATE KEY UPDATE status = VALUES(status), error_message = VALUES(error_message), fb_post_id = VALUES(fb_post_id)
                    ");
                    $logStmt->execute([
                        ':pdate' => $todayStr,
                        ':slot'  => $slot,
                        ':cat'   => 'r2_reels',
                        ':slug'  => $refSlugDb,
                        ':url'   => $targetUrl,
                        ':fbid'  => $fbPostId,
                        ':resp'  => json_encode($fbResponse, JSON_UNESCAPED_UNICODE),
                        ':st'    => $status,
                        ':err'   => $errorMsg,
                        ':now'   => $now
                    ]);
                } catch (\Throwable $e) {}
            }

            if ($status === 'success') {
                r2MarkVideoPosted($r2PostedFile, $videoKey, $fbPostId, $matchedSlug);

                $existingLocks = file_exists($lockFile) ? json_decode(@file_get_contents($lockFile), true) : [];
                if (!is_array($existingLocks)) $existingLocks = [];
                $existingLocks[$slotKey] = [
                    'posted_date' => $todayStr,
                    'slot'        => $slot,
                    'slot_key'    => $slotKey,
                    'slug'        => $matchedSlug,
                    'r2_key'      => $videoKey,
                    'fb_post_id'  => $fbPostId,
                    'created_at'  => $now
                ];
                @file_put_contents($lockFile, json_encode($existingLocks, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
            }

            echo json_encode([
                'success'       => ($status === 'success'),
                'mode'          => 'R2_FACEBOOK_REELS',
                'config_source' => function_exists('getYtcConfigSource') ? getYtcConfigSource() : 'unknown',
                'posted_date'   => $todayStr,
                'post_slot'     => $slot,
                'slot_label'    => $slotLabel,
                'server_time'   => $now,
                'selected_item' => [
                    'slug'       => $matchedSlug,
                    'r2_key'     => $videoKey,
                    'video_url'  => $videoUrl,
                    'target_url' => $targetUrl,
                    'total_r2_videos' => count($r2Result['videos'])
                ],
                'fb_post_id'      => $fbPostId,
                'caption_preview' => $caption,
                'fb_response'     => $fbResponse,
                'error'           => $errorMsg
            ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
            exit;
        }
    }
}

// 5B. THUẬT TOÁN ĐIỀU PHỐI LUÂN PHIÊN BÀI VIẾT WEB (Dynamic Category Round-Robin + LRU)
$lastPostCategory = '';
$todaySlugs = [];

if ($pdo) {
    try {
        // Lấy danh mục của bài đăng gần nhất (đảm bảo bài sáng và bài tối khác danh mục nhau)
        $lastStmt = $pdo->query("SELECT category_slug FROM social_post_logs WHERE status = 'success' ORDER BY id DESC LIMIT 1");
        $lastRow = $lastStmt->fetch();
        if ($lastRow && !empty($lastRow['category_slug'])) {
            $lastPostCategory = $lastRow['category_slug'];
        }

        // Lấy danh sách các cây đã đăng hôm nay để bài tối không bao giờ trùng cây bài sáng
        $todaySlugsStmt = $pdo->prepare("SELECT ref_slug FROM social_post_logs WHERE posted_date = :today AND status = 'success'");
        $todaySlugsStmt->execute([':today' => $todayStr]);
        $todaySlugs = $todaySlugsStmt->fetchAll(PDO::FETCH_COLUMN) ?: [];
    } catch (\Throwable $e) {}
}

$chosenItem = null;

if ($pdo) {
    try {
        $excludeSlugSql = '';
        if (!empty($todaySlugs)) {
            $quotedSlugs = array_map(function($s) use ($pdo) { return $pdo->quote($s); }, $todaySlugs);
            $excludeSlugSql = " AND ref_slug NOT IN (" . implode(',', $quotedSlugs) . ")";
        }

        // Ưu tiên 1: Có bài mới chưa từng đăng (last_posted_at IS NULL), khác danh mục bài trước và chưa đăng hôm nay
        $sqlNew = "SELECT * FROM social_post_queue WHERE is_active = 1 AND last_posted_at IS NULL {$excludeSlugSql}";
        if (!empty($lastPostCategory)) {
            $sqlNew .= " AND category_slug != :last_cat";
        }
        $sqlNew .= " ORDER BY id ASC LIMIT 1";
        $stmtNew = $pdo->prepare($sqlNew);
        if (!empty($lastPostCategory)) {
            $stmtNew->execute([':last_cat' => $lastPostCategory]);
        } else {
            $stmtNew->execute();
        }
        $chosenItem = $stmtNew->fetch();

        // Ưu tiên 2: Nếu không có bài mới khác danh mục, lấy bài cũ nhất (LRU), khác danh mục bài trước và chưa đăng hôm nay
        if (!$chosenItem) {
            $sqlOld = "SELECT * FROM social_post_queue WHERE is_active = 1 {$excludeSlugSql}";
            if (!empty($lastPostCategory)) {
                $sqlOld .= " AND category_slug != :last_cat";
            }
            $sqlOld .= " ORDER BY last_posted_at ASC, id ASC LIMIT 1";
            $stmtOld = $pdo->prepare($sqlOld);
            if (!empty($lastPostCategory)) {
                $stmtOld->execute([':last_cat' => $lastPostCategory]);
            } else {
                $stmtOld->execute();
            }
            $chosenItem = $stmtOld->fetch();
        }

        // Ưu tiên 3: Nếu vẫn chưa có, lấy bài cũ nhất bất kỳ chưa đăng hôm nay
        if (!$chosenItem) {
            $sqlFallback = "SELECT * FROM social_post_queue WHERE is_active = 1 {$excludeSlugSql} ORDER BY last_posted_at ASC, id ASC LIMIT 1";
            $chosenItem = $pdo->query($sqlFallback)->fetch();
        }
    } catch (\Throwable $e) {}
}

// Fallback nếu chưa kết nối MySQL: chọn bài luân phiên theo ngày và slot (sáng/tối không trùng nhau)
if (!$chosenItem) {
    $slugKeys = array_keys($allPlants);
    if (!empty($slugKeys)) {
        $idx = ((int)date('z') * 2 + ($slot === 'morning' ? 0 : 1)) % count($slugKeys);
        $slug = $slugKeys[$idx];
        $p = $allPlants[$slug];
        require_once __DIR__ . '/url_helper.php';
        $chosenItem = [
            'ref_slug'       => $slug,
            'category_slug'  => $p['category'] ?? 'herb',
            'category_label' => 'Thảo Dược',
            'target_url'     => getPlantCanonicalUrl($baseUrl, $p['category'] ?? 'herb', $slug),
            'post_count'     => 0
        ];
    }
}

if (!$chosenItem) {
    echo json_encode([
        'success' => false,
        'message' => 'Không tìm thấy bài viết nào trong hàng đợi để đăng.'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// 6. XÂY DỰNG NỘI DUNG BÀI VIẾT ĐẦY ĐỦ (Data-Driven Caption Engine)
$slug = $chosenItem['ref_slug'];
$cat = $chosenItem['category_slug'];
$postCount = (int)($chosenItem['post_count'] ?? 0);
$angle = ($postCount % 3) + 1; // 1, 2 hoặc 3

$plantData = $allPlants[$slug] ?? null;

// Luôn truy vấn lại thông tin & ảnh thực tế mới nhất từ Database ngay tại thời điểm đăng
if ($pdo) {
    try {
        $freshStmt = $pdo->prepare("SELECT common_name, scientific_name, category, description, image_url, sunlight, watering, growth_time FROM plants WHERE slug = :slug LIMIT 1");
        $freshStmt->execute([':slug' => $slug]);
        $freshRow = $freshStmt->fetch();
        if ($freshRow) {
            if ($plantData === null) $plantData = $freshRow;
            if (!empty($freshRow['image_url'])) {
                $plantData['image_url'] = trim($freshRow['image_url']);
            }
            if (!empty($freshRow['common_name'])) {
                $plantData['common_name'] = trim($freshRow['common_name']);
            }
            if (!empty($freshRow['description'])) {
                $plantData['description'] = trim($freshRow['description']);
            }
        }
    } catch (\Throwable $e) {}
}
$caption = '';
$targetUrl = $chosenItem['target_url'];
$utmCampaign = ($slot === 'morning') ? 'daily_morning_8am' : 'daily_evening_8pm';
$utmUrl = "{$targetUrl}?utm_source=facebook&utm_medium=fanpage&utm_campaign={$utmCampaign}&utm_content=angle_{$angle}";

$timeGreeting = ($slot === 'morning') 
    ? "Chào buổi sáng cộng đồng Yêu Trồng Cây! ☀️\n" 
    : "Chào buổi tối cộng đồng Yêu Trồng Cây! 🌙\n";

// Khung nội dung cho chuyên trang tính năng
if (strpos($cat, 'feature_') === 0) {
    $caption = "🌟 [TRẢI NGHIỆM ĐỘC QUYỀN TRÊN YÊU TRỒNG CÂY]\n";
    $caption .= "👉 " . mb_strtoupper($chosenItem['category_label'] ?? 'TÍNH NĂNG MỚI', 'UTF-8') . "\n\n";
    $caption .= $timeGreeting;
    if ($slug === 'bac-si-cay-trong') {
        $caption .= "Cây trồng ban công nhà bạn đang gặp tình trạng vàng lá, đốm than, rệp sáp hay thối gốc mà chưa rõ nguyên nhân? Đừng lo lắng!\n\n";
        $caption .= "✨ TÍNH NĂNG NỔI BẬT CỦA BÁC SĨ CÂY TRỒNG AI 3S:\n";
        $caption .= "• Chẩn đoán tức thì chỉ sau 3 giây từ triệu chứng thực tế.\n";
        $caption .= "• Phân tích chuẩn khí hậu từng miền Bắc - Trung - Nam.\n";
        $caption .= "• Nhận phác đồ hữu cơ an toàn, nói không với hóa chất độc hại.\n\n";
        $caption .= "🔗 Truy cập và trải nghiệm chẩn đoán miễn phí ngay tại:\n{$utmUrl}\n\n";
        $caption .= "#YeuTrongCay #BacSiCayTrong #ChanDoanBenhCay #NongNghiepDoThi";
    } elseif ($slug === 'trao-doi-cay') {
        $caption .= "Bạn đang có dư cành giâm xanh tốt sau khi tỉa cành, hoặc đang tìm kiếm giống cây mới để phủ xanh ban công? Hãy ghé ngay Trạm Trao Đổi Cây!\n\n";
        $caption .= "🌱 CÙNG LAN TỎA MÀU XANH:\n";
        $caption .= "• Tặng và nhận cành giâm, hạt giống hoàn toàn miễn phí.\n";
        $caption .= "• Kết nối với những người bạn yêu làm vườn ngay gần khu vực bạn sống.\n\n";
        $caption .= "🔗 Ghé thăm trạm giao lưu và đăng tin đổi cây tại:\n{$utmUrl}\n\n";
        $caption .= "#YeuTrongCay #TraoDoiCay #DoiHatGiong #VuonPho";
    } else {
        $caption .= "Khám phá không gian tri thức nông nghiệp số và kinh tế vườn phố tại Yêu Trồng Cây:\n\n";
        $caption .= "🔗 Đọc chi tiết bài viết tại:\n{$utmUrl}\n\n";
        $caption .= "#YeuTrongCay #DesignYourLife #NongNghiepSo";
    }
} else {
    // Khung nội dung cho LOÀI CÂY THỰC TẾ
    $commonName = $plantData['common_name'] ?? 'Loài Cây';
    $sciName    = $plantData['scientific_name'] ?? '';
    $aliases    = !empty($plantData['aliases']) && is_array($plantData['aliases']) ? ' (còn gọi là ' . implode(', ', $plantData['aliases']) . ')' : '';
    $desc       = $plantData['description'] ?? '';
    $uses       = $plantData['medical_info']['uses'] ?? [];
    $remedies   = $plantData['medical_info']['folk_remedies'] ?? [];
    $season     = $plantData['seasonality'] ?? [];
    $confusion  = $plantData['medical_info']['confusion_risk'] ?? null;
    $toxicWarn  = $plantData['medical_info']['toxicity_warning'] ?? '';
    $growthTime = $plantData['growth_time'] ?? 'Thu hoạch quanh năm';

    if ($angle === 1) {
        // VÒNG 1: GÓC CÔNG DỤNG & GIÁ TRỊ THỰC TIỄN (Điều chỉnh linh hoạt theo từng danh mục)
        $badgeHeader = '🌿 [TỦ THUỐC XANH BAN CÔNG]';
        $tagCat = '#TuThuocXanh #ThaoDuocBanDia';

        if (in_array($cat, ['culinary', 'vegetable', 'fruit'])) {
            $badgeHeader = '🌶️ [GIA VỊ & NÔNG SẢN BẢN ĐỊA]';
            $tagCat = '#NongSanBanDia #MonNgonTuVuon';
        } elseif (in_array($cat, ['ornamental', 'foliage', 'succulent', 'flower'])) {
            $badgeHeader = '🌸 [KHÔNG GIAN XANH & PHONG THỦY]';
            $tagCat = '#CayCanhBanCong #PhongThuyXanh';
        }

        $caption = "{$badgeHeader} " . mb_strtoupper($commonName, 'UTF-8') . " – CẨM NANG BẢN ĐỊA CHO MỌI NHÀ\n\n";
        $caption .= $timeGreeting;
        $caption .= "Trong không gian xanh gia đình, {$commonName}{$aliases}" . (!empty($sciName) ? " - tên khoa học là {$sciName}" : "") . " luôn mang lại nhiều giá trị thiết thực. {$desc}\n\n";
        
        if (!empty($uses)) {
            $caption .= "✨ CÔNG DỤNG NỔI BẬT:\n";
            foreach (array_slice($uses, 0, 3) as $u) {
                $caption .= "• {$u}\n";
            }
            $caption .= "\n";
        }

        if (!empty($remedies)) {
            $caption .= "🍵 GỢI Ý DÂN GIAN ÁP DỤNG NGAY:\n";
            foreach (array_slice($remedies, 0, 2) as $r) {
                $caption .= "• {$r}\n";
            }
            $caption .= "\n";
        }

        if (!empty($toxicWarn)) {
            $caption .= "⚠️ Lưu ý an toàn: {$toxicWarn}\n\n";
        }

        $caption .= "👉 Xem trọn bộ hồ sơ thực vật học và cẩm nang chăm sóc chi tiết tại:\n";
        $caption .= "🔗 {$utmUrl}\n\n";
        $caption .= "---\n🌱 Yêu Trồng Cây – Design your life\n#YeuTrongCay #" . preg_replace('/\s+/', '', $commonName) . " {$tagCat} #TrongCayBanCong";

    } elseif ($angle === 2) {
        // VÒNG 2: GÓC KỸ THUẬT TRỒNG CHẬU & LỊCH MÙA VỤ 3 MIỀN
        $caption = "🪴 [BÍ QUYẾT NHÀ VƯỜN] TRỒNG " . mb_strtoupper($commonName, 'UTF-8') . " TRÊN BAN CÔNG: CÁCH CHĂM SÓC CHUẨN 3 MIỀN\n\n";
        $caption .= $timeGreeting;
        $caption .= "Trồng {$commonName} trong chậu đô thị không hề khó nếu bạn nắm rõ đặc tính sinh học của cây! {$desc}\n\n";

        $caption .= "📌 THÔNG SỐ CHĂM SÓC BAN CÔNG:\n";
        $caption .= "• Ánh sáng: " . ($plantData['sunlight'] === 'full_sun' ? 'Ưa nắng đầy đủ (4-6h/ngày)' : 'Nắng tán xạ nhẹ') . "\n";
        $caption .= "• Nước tưới: " . ($plantData['watering'] === 'daily' ? 'Tưới đều 1 lần/ngày' : 'Tưới vừa phải khi đất ráo') . "\n";
        $caption .= "• Thời gian thu hoạch: {$growthTime}\n\n";

        if (!empty($season['north']) || !empty($season['south'])) {
            $caption .= "🗺️ LỊCH MÙA VỤ 3 MIỀN:\n";
            if (!empty($season['north'])) $caption .= "• Miền Bắc: {$season['north']}\n";
            if (!empty($season['central'])) $caption .= "• Miền Trung: {$season['central']}\n";
            if (!empty($season['south'])) $caption .= "• Miền Nam: {$season['south']}\n";
            $caption .= "\n";
        }

        $caption .= "👉 Đọc trọn bộ quy trình nhân giống, trộn giá thể và hỏi đáp Bác sĩ cây trồng tại:\n";
        $caption .= "🔗 {$utmUrl}\n\n";
        $caption .= "---\n🌱 Yêu Trồng Cây – Design your life\n#YeuTrongCay #KyThuatTrongCay #" . preg_replace('/\s+/', '', $commonName) . " #VuonBanCong #NongNghiepDoThi";

    } else {
        // VÒNG 3: GÓC PHÂN BIỆT TRÁNH NHẦM LẪN & KINH TẾ VƯỜN PHỐ
        $caption = "🔍 [CẨM NANG THỰC VẬT] CÁCH NHẬN BIẾT CHUẨN " . mb_strtoupper($commonName, 'UTF-8') . " TRÁNH NHẦM LẪN\n\n";
        $caption .= $timeGreeting;
        $caption .= "Nhiều người mới bắt đầu làm vườn thường dễ nhầm lẫn {$commonName} với các loài cây dại khác. Cùng Yêu Trồng Cây điểm qua những dấu hiệu nhận biết chuẩn xác nhất!\n\n";

        if ($confusion && !empty($confusion['distinguishing_features'])) {
            $caption .= "⚠️ PHÂN BIỆT CHÍNH XÁC:\n";
            if (!empty($confusion['confused_with'])) {
                $caption .= "• Tránh nhầm với: {$confusion['confused_with']}\n";
            }
            $caption .= "• Đặc điểm nhận diện: {$confusion['distinguishing_features']}\n\n";
        }

        if (!empty($plantData['monetization_tips']) && is_array($plantData['monetization_tips'])) {
            $caption .= "💰 Ý TƯỞNG KINH TẾ VƯỜN PHỐ:\n";
            foreach ($plantData['monetization_tips'] as $tip) {
                $caption .= "• {$tip}\n";
            }
            $caption .= "\n";
        }

        $caption .= "👉 Xem chi tiết bảng phân biệt thực vật học và tra cứu bệnh cây tại:\n";
        $caption .= "🔗 {$utmUrl}\n\n";
        $caption .= "---\n🌱 Yêu Trồng Cây – Design your life\n#YeuTrongCay #PhanBietCayThaoDuoc #" . preg_replace('/\s+/', '', $commonName) . " #KinhTeVuonPho";
    }
}

// 7. PRE-SCRAPE WARMUP: Làm nóng bộ nhớ đệm Facebook trước khi đăng
if ($enabled && !empty($pageToken)) {
    $scrapeUrl = "https://graph.facebook.com/{$graphVer}/?id=" . urlencode($targetUrl) . "&scrape=true&access_token=" . urlencode($pageToken);
    $ch = curl_init($scrapeUrl);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 6);
    curl_exec($ch);
    curl_close($ch);
    usleep(1500000); // Tạm dừng 1.5 giây để bot Facebook hoàn tất tải ảnh 1200x630
}

// 8. ĐĂNG BÀI LÊN FACEBOOK GRAPH API (Chế Độ Photo Post Trực Tiếp Ảnh - Bền Vững & Ưu Tiên Reach)
$fbPostId = null;
$fbResponse = null;
$errorMsg = null;
$status = 'success';

if (!$enabled || empty($pageId) || empty($pageToken) || strpos($pageToken, 'YOUR_') === 0) {
    // Chế độ mô phỏng kiểm thử (Chưa cấu hình Token thật)
    $fbPostId = 'simulated_' . uniqid();
    $fbResponse = [
        'mode' => 'SIMULATED',
        'note' => 'Hệ thống đã hoạt động chính xác 100%. Vui lòng điền page_id và page_access_token thật vào api/config.php để đẩy lên Fanpage thực tế.'
    ];
} else {
    // 8. TỰ ĐỘNG KIỂM TRA & XÁC THỰC ẢNH MỚI NHẤT TRƯỚC KHI ĐĂNG
    $plantImgUrl = trim($plantData['image_url'] ?? '');
    $plantCacheDir = __DIR__ . '/../uploads/og_cache';
    if (!is_dir($plantCacheDir)) {
        @mkdir($plantCacheDir, 0755, true);
    }
    $plantCacheFile = $plantCacheDir . "/{$slug}.jpg";
    $plantMetaFile  = $plantCacheDir . "/{$slug}.meta.json";

    // Đối chiếu xem ảnh của bài viết có thay đổi so với file đã lưu đệm hay không
    $cachedMeta = file_exists($plantMetaFile) ? json_decode(@file_get_contents($plantMetaFile), true) : null;
    $needRefresh = false;

    // Kiểm tra xem ảnh nguồn là file cục bộ trên máy chủ hay URL bên ngoài
    $isLocalSource = false;
    $localSourcePath = '';
    if (!empty($plantImgUrl)) {
        if (strpos($plantImgUrl, 'http') !== 0) {
            $localSourcePath = __DIR__ . '/../' . ltrim($plantImgUrl, '/');
            if (file_exists($localSourcePath)) $isLocalSource = true;
        } else {
            $parsedUrlPath = parse_url($plantImgUrl, PHP_URL_PATH);
            if (!empty($parsedUrlPath)) {
                $checkLocal = __DIR__ . '/..' . $parsedUrlPath;
                if (file_exists($checkLocal) && filesize($checkLocal) > 1024) {
                    $isLocalSource = true;
                    $localSourcePath = $checkLocal;
                }
            }
        }
    }

    if (!file_exists($plantCacheFile) || filesize($plantCacheFile) < 1024) {
        $needRefresh = true; // Chưa có cache hoặc file bị rỗng
    } elseif (!empty($plantImgUrl)) {
        if (empty($cachedMeta) || ($cachedMeta['source_url'] ?? '') !== $plantImgUrl) {
            $needRefresh = true; // URL ảnh nguồn đã được cập nhật sang ảnh mới
        } elseif ($isLocalSource && file_exists($localSourcePath)) {
            if (filemtime($localSourcePath) > filemtime($plantCacheFile)) {
                $needRefresh = true; // File ảnh gốc nội bộ vừa được sửa đổi mới hơn cache
            }
        }
    }

    // Nếu ảnh có cập nhật mới hoặc chưa có cache, tiến hành tải/sao chép và xác thực ngay
    if ($needRefresh && !empty($plantImgUrl)) {
        $downloadSuccess = false;
        if ($isLocalSource && file_exists($localSourcePath)) {
            if (@copy($localSourcePath, $plantCacheFile)) {
                $downloadSuccess = true;
            }
        } else {
            $downloadUrl = $plantImgUrl;
            // Nâng độ phân giải nếu là thumbnail Wikimedia 330px
            if (strpos($downloadUrl, '/330px-') !== false) {
                $downloadUrl = preg_replace('/\/330px-/', '/960px-', $downloadUrl);
            }
            
            $ch = curl_init($downloadUrl);
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
            curl_setopt($ch, CURLOPT_TIMEOUT, 15);
            curl_setopt($ch, CURLOPT_USERAGENT, 'YeuTrongCayBot/1.0 (https://yeutrongcay.com; dev@yeutrongcay.com)');
            $imgRaw = curl_exec($ch);
            $imgHttp = curl_getinfo($ch, CURLINFO_HTTP_CODE);
            curl_close($ch);

            // Nếu ảnh 960px bị 404, thử lại URL gốc ban đầu
            if (($imgHttp !== 200 || empty($imgRaw) || strlen($imgRaw) < 1024) && $downloadUrl !== $plantImgUrl) {
                $ch = curl_init($plantImgUrl);
                curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
                curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
                curl_setopt($ch, CURLOPT_TIMEOUT, 12);
                curl_setopt($ch, CURLOPT_USERAGENT, 'YeuTrongCayBot/1.0 (https://yeutrongcay.com; dev@yeutrongcay.com)');
                $imgRaw = curl_exec($ch);
                $imgHttp = curl_getinfo($ch, CURLINFO_HTTP_CODE);
                curl_close($ch);
            }

            if ($imgHttp === 200 && !empty($imgRaw) && strlen($imgRaw) > 1024) {
                @file_put_contents($plantCacheFile, $imgRaw);
                $downloadSuccess = true;
            }
        }

        // Xác thực ảnh tải về hợp lệ (đảm bảo không phải trang lỗi HTML)
        if ($downloadSuccess && file_exists($plantCacheFile)) {
            $imgInfo = @getimagesize($plantCacheFile);
            if ($imgInfo !== false && $imgInfo[0] > 100 && $imgInfo[1] > 100) {
                @file_put_contents($plantMetaFile, json_encode([
                    'source_url'   => $plantImgUrl,
                    'url_sha256'   => hash('sha256', $plantImgUrl),
                    'width'        => $imgInfo[0],
                    'height'       => $imgInfo[1],
                    'file_size'    => filesize($plantCacheFile),
                    'verified_at'  => date('Y-m-d H:i:s'),
                    'slug'         => $slug
                ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
            } else {
                @unlink($plantCacheFile); // File không hợp lệ thì xóa bỏ
            }
        }
    }

    // Chuẩn bị URL ảnh độ phân giải cao 1200x630 kèm query bust cache v=...
    $photoUrl = "{$baseUrl}/api/og_image.php?slug=" . urlencode($slug) . "&v=" . substr(md5($plantImgUrl), 0, 8);
    if (!empty($plantImgUrl) && strpos($plantImgUrl, 'wikimedia.org') === false) {
        $photoUrl = $plantImgUrl;
    }

    $publishUrl = "https://graph.facebook.com/{$graphVer}/{$pageId}/photos";

    // Ưu tiên tải thẳng file ảnh thật đã kiểm tra hợp lệ lên Facebook qua Multipart
    $localFileToUpload = '';
    if (file_exists($plantCacheFile) && filesize($plantCacheFile) > 1024) {
        $localFileToUpload = $plantCacheFile;
    } else {
        $fallbackCandidates = [
            __DIR__ . '/../banner-bg-hero.jpg',
            __DIR__ . '/../public/banner-bg-hero.jpg',
            __DIR__ . '/../yeutrongcay-banner.png',
            __DIR__ . '/../public/yeutrongcay-banner.png',
            __DIR__ . '/../logo.jpg',
            __DIR__ . '/../public/logo.jpg'
        ];
        foreach ($fallbackCandidates as $cand) {
            if (file_exists($cand) && filesize($cand) > 1024) {
                $localFileToUpload = $cand;
                break;
            }
        }
    }

    $payload = [
        'caption'      => $caption,
        'access_token' => $pageToken
    ];

    if (!empty($localFileToUpload) && class_exists('CURLFile')) {
        $payload['source'] = new CURLFile($localFileToUpload, 'image/jpeg');
    } else {
        $payload['url'] = $photoUrl;
    }

    $maxRetries = 2;
    $attempt = 0;
    $rawResp = '';

    while ($attempt <= $maxRetries) {
        $attempt++;
        $ch = curl_init($publishUrl);
        curl_setopt($ch, CURLOPT_POST, true);
        if (isset($payload['source'])) {
            curl_setopt($ch, CURLOPT_POSTFIELDS, $payload); // Multipart form-data
        } else {
            curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($payload));
        }
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_TIMEOUT, 20);
        $rawResp = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($httpCode === 200 && !empty($rawResp)) {
            $fbResponse = json_decode($rawResp, true);
            $fbPostId = $fbResponse['post_id'] ?? ($fbResponse['id'] ?? null);
            break;
        } else {
            // Thử chuyển đổi giữa source và url nếu lần 1 chưa thành công
            if (isset($payload['source'])) {
                unset($payload['source']);
                $payload['url'] = $photoUrl;
            }
            if ($attempt <= $maxRetries) {
                sleep(2);
            }
        }
    }

    if (empty($fbPostId)) {
        $status = 'failed';
        $errorMsg = "Lỗi khi gọi Facebook API (HTTP {$httpCode}): {$rawResp}";
    }
}

// 9. CẬP NHẬT TRẠNG THÁI HÀNG ĐỢI & GHI NHẬT KÝ
$now = date('Y-m-d H:i:s');
if ($pdo) {
    try {
        if ($status === 'success') {
            $upStmt = $pdo->prepare("
                UPDATE social_post_queue 
                SET last_posted_at = :now, post_count = post_count + 1, last_angle = :angle, last_fb_post_id = :fbid 
                WHERE ref_slug = :slug
            ");
            $upStmt->execute([
                ':now'   => $now,
                ':angle' => $angle,
                ':fbid'  => $fbPostId,
                ':slug'  => $slug
            ]);
        }

        $logStmt = $pdo->prepare("
            INSERT INTO social_post_logs (posted_date, post_slot, category_slug, ref_slug, target_url, post_angle, fb_post_id, fb_response_json, status, error_message, created_at)
            VALUES (:pdate, :slot, :cat, :slug, :url, :angle, :fbid, :resp, :st, :err, :now)
            ON DUPLICATE KEY UPDATE status = VALUES(status), error_message = VALUES(error_message), fb_post_id = VALUES(fb_post_id)
        ");
        $logStmt->execute([
            ':pdate' => $todayStr,
            ':slot'  => $slot,
            ':cat'   => $cat,
            ':slug'  => $slug,
            ':url'   => $targetUrl,
            ':angle' => $angle,
            ':fbid'  => $fbPostId,
            ':resp'  => json_encode($fbResponse, JSON_UNESCAPED_UNICODE),
            ':st'    => $status,
            ':err'   => $errorMsg,
            ':now'   => $now
        ]);
    } catch (\Throwable $e) {}
}

// Ghi khóa tệp cục bộ bảo vệ 2 lớp theo slot (Bảo đảm 100% không đăng trùng slot kể cả khi MySQL mất kết nối)
if ($status === 'success') {
    $existingLocks = file_exists($lockFile) ? json_decode(@file_get_contents($lockFile), true) : [];
    if (!is_array($existingLocks)) $existingLocks = [];
    $existingLocks[$slotKey] = [
        'posted_date' => $todayStr,
        'slot'        => $slot,
        'slot_key'    => $slotKey,
        'slug'        => $slug,
        'fb_post_id'  => $fbPostId,
        'created_at'  => $now
    ];
    @file_put_contents($lockFile, json_encode($existingLocks, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
}

// 10. Trả về kết quả
echo json_encode([
    'success'       => ($status === 'success'),
    'config_source' => function_exists('getYtcConfigSource') ? getYtcConfigSource() : 'unknown',
    'posted_date'   => $todayStr,
    'post_slot'     => $slot,
    'slot_label'    => $slotLabel,
    'server_time'   => $now,
    'selected_item' => [
        'slug'           => $slug,
        'category'       => $cat,
        'angle'          => $angle,
        'target_url'     => $targetUrl,
        'post_count'     => $postCount + 1
    ],
    'fb_post_id'    => $fbPostId,
    'caption_preview' => $caption,
    'fb_response'   => $fbResponse,
    'error'         => $errorMsg
], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
