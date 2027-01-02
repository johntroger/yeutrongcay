<?php
/**
 * API SỔ CÁI HỘ CHIẾU NFT ĐỘC BẢN & HỒ SƠ CÔNG KHAI - YEUTRONGECAY.COM
 * Cho phép đồng bộ công khai 100% danh sách NFT và Hồ sơ cá nhân cho mọi khách truy cập
 * (Kể cả khi khách chưa đăng nhập Firebase Auth / mở trình duyệt ẩn danh)
 */

require_once __DIR__ . '/_bootstrap.php';
ytcSendSecurityHeaders(true);
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
ytcApplyCors(['GET', 'POST', 'OPTIONS']);

require_once __DIR__ . '/db.php';
$pdo = getDbConnection();

// File lưu trữ dự phòng tại thư mục uploads (nếu MySQL chưa cấu hình)
$storeDir = dirname(__DIR__) . '/uploads';
if (!is_dir($storeDir)) {
    @mkdir($storeDir, 0755, true);
}
$storeFile = $storeDir . '/nft_registry_store.json';

function readJsonStore($file) {
    if (!file_exists($file)) {
        return ['passports' => [], 'profiles' => [], 'handle_owners' => []];
    }
    $raw = @file_get_contents($file);
    $data = $raw ? json_decode($raw, true) : null;
    if (!is_array($data)) {
        return ['passports' => [], 'profiles' => [], 'handle_owners' => []];
    }
    return [
        'passports' => isset($data['passports']) && is_array($data['passports']) ? $data['passports'] : [],
        'profiles'  => isset($data['profiles']) && is_array($data['profiles']) ? $data['profiles'] : [],
        'handle_owners' => isset($data['handle_owners']) && is_array($data['handle_owners']) ? $data['handle_owners'] : []
    ];
}

function writeJsonStore($file, $data): bool {
    $json = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    $tmp = $file . '.' . bin2hex(random_bytes(4)) . '.tmp';
    if ($json === false || @file_put_contents($tmp, $json, LOCK_EX) === false) {
        return false;
    }
    return @rename($tmp, $file); // Thay thế nguyên tử: người đọc không bao giờ thấy file ghi dở
}

/** Tên định danh gốc suy ra từ email, giống getUsernameFromEmail() ở giao diện */
function passportHandleFromEmail(string $email): string {
    if (strpos($email, '@') === false) return '';
    return preg_replace('/[^a-z0-9_-]/', '', strtolower(explode('@', $email)[0]));
}

function normalizePassportHandle($value): string {
    return strtolower(ltrim(trim((string)$value), '@'));
}

/**
 * Xác nhận người đăng nhập được dùng tên định danh nào. Tên đã gắn với tài khoản khác thì từ chối;
 * tên đã có dữ liệu công khai từ trước chỉ nhận được bằng địa chỉ Gmail đã xác minh.
 */
function claimPassportHandle(?PDO $pdo, array &$store, array $member): string {
    $handle = passportHandleFromEmail($member['email']);
    if ($handle === '') return '';
    $owner = $store['handle_owners'][$handle] ?? null;
    if ($pdo) {
        $stmt = $pdo->prepare('SELECT owner_uid FROM ytc_handle_owners WHERE handle = :h');
        $stmt->execute([':h' => $handle]);
        $owner = $stmt->fetchColumn() ?: $owner;
    }
    if ($owner !== null) {
        return hash_equals((string)$owner, $member['uid']) ? $handle : '';
    }

    $hasHistory = isset($store['profiles'][$handle]);
    foreach ($store['passports'] as $p) {
        if (normalizePassportHandle($p['creator_username'] ?? '') === $handle || normalizePassportHandle($p['current_owner_username'] ?? '') === $handle) {
            $hasHistory = true;
            break;
        }
    }
    if ($handle === 'tranthanhtung37') $hasHistory = true; // Chủ trang: hồ sơ mẫu nằm sẵn trong giao diện
    if ($hasHistory && !($member['email_verified'] && str_ends_with($member['email'], '@gmail.com'))) {
        return '';
    }
    if ($pdo) {
        $pdo->prepare('INSERT IGNORE INTO ytc_handle_owners (handle, owner_uid) VALUES (:h, :u)')
            ->execute([':h' => $handle, ':u' => $member['uid']]);
    }
    $store['handle_owners'][$handle] = $member['uid'];
    return $handle;
}

// Tự động khởi tạo bảng MySQL nếu có kết nối DB
if ($pdo && ytcNeedsSchemaBootstrap('passports_v2')) {
    try {
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS ytc_nft_passports (
                unique_key VARCHAR(160) PRIMARY KEY,
                token_id VARCHAR(64) NOT NULL,
                plant_key VARCHAR(190) NOT NULL,
                creator_username VARCHAR(100) DEFAULT 'tranthanhtung37',
                owner_address VARCHAR(100) NOT NULL,
                payload_json LONGTEXT NOT NULL,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        ");
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS ytc_public_profiles (
                original_handle VARCHAR(100) PRIMARY KEY,
                custom_handle VARCHAR(100) NOT NULL,
                payload_json LONGTEXT NOT NULL,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        ");
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS ytc_handle_owners (
                handle VARCHAR(100) PRIMARY KEY,
                owner_uid VARCHAR(50) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        ");
        ytcMarkSchemaBootstrapped('passports_v2');
    } catch (PDOException $e) {
        error_log('Init NFT tables error: ' . $e->getMessage());
    }
}

/** Gộp dữ liệu MySQL (ưu tiên) với file dự phòng */
function loadPassportRegistry(?PDO $pdo, array $store): array {
    $passportsMap = [];
    $profilesMap = $store['profiles'];

    foreach ($store['passports'] as $p) {
        if (isset($p['contract_address'], $p['token_id'])) {
            $uKey = strtolower($p['contract_address']) . '_' . $p['token_id'];
            $passportsMap[$uKey] = $p;
        }
    }

    if ($pdo) {
        try {
            $stmt = $pdo->query("SELECT unique_key, payload_json FROM ytc_nft_passports ORDER BY updated_at DESC");
            while ($row = $stmt->fetch()) {
                $decoded = json_decode($row['payload_json'], true);
                if (is_array($decoded)) {
                    $passportsMap[$row['unique_key']] = $decoded;
                }
            }

            $pStmt = $pdo->query("SELECT original_handle, payload_json FROM ytc_public_profiles");
            while ($pRow = $pStmt->fetch()) {
                $decoded = json_decode($pRow['payload_json'], true);
                if (is_array($decoded)) {
                    $profilesMap[strtolower($pRow['original_handle'])] = $decoded;
                }
            }
        } catch (PDOException $e) {
            error_log('GET NFT passports error: ' . $e->getMessage());
        }
    }
    return [$passportsMap, $profilesMap];
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    [$passportsMap, $profilesMap] = loadPassportRegistry($pdo, readJsonStore($storeFile));

    echo json_encode([
        'success'   => true,
        'passports' => array_values($passportsMap),
        'profiles'  => $profilesMap
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($method === 'POST') {
    if (isset($_SERVER['CONTENT_LENGTH']) && intval($_SERVER['CONTENT_LENGTH']) > 524288) {
        http_response_code(413);
        echo json_encode(['success' => false, 'error' => 'Payload too large (max 512KB)'], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $rawBody = file_get_contents('php://input');
    if (strlen($rawBody) > 524288) {
        http_response_code(413);
        echo json_encode(['success' => false, 'error' => 'Payload too large (max 512KB)'], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $body = json_decode($rawBody, true);
    if (!is_array($body)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Invalid JSON body'], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $action = $body['action'] ?? '';
    $member = ytcRequireUser();
    if (!ytcCheckRateLimit('passport_write', 40, 600, $member['uid'])) {
        ytcJsonError(429, 'Bạn thao tác quá nhanh. Vui lòng thử lại sau vài phút.', ['error' => 'Bạn thao tác quá nhanh. Vui lòng thử lại sau vài phút.']);
    }
    ytcLockUser('passport_store'); // Đọc rồi ghi cả file nên mọi lượt ghi phải xếp hàng
    $store = readJsonStore($storeFile);
    $myHandles = [];
    try {
        [$passportsMap, $profilesMap] = loadPassportRegistry($pdo, $store);
        $store['passports'] = array_values($passportsMap);
        $store['profiles'] = $profilesMap;
        $myHandle = claimPassportHandle($pdo, $store, $member);
        if ($myHandle !== '') {
            $myHandles[] = $myHandle;
            $custom = normalizePassportHandle($profilesMap[$myHandle]['custom_handle'] ?? '');
            if ($custom !== '') $myHandles[] = $custom;
        }
    } catch (PDOException $e) {
        ytcServerError('Passport registry load', $e);
    }
    if (!$myHandles) {
        $msg = 'Tên định danh này đã thuộc về tài khoản khác hoặc email chưa được xác minh.';
        ytcJsonError(403, $msg, ['error' => $msg, 'code' => 'handle_not_owned']);
    }

    if ($action === 'save_passport' || $action === 'sync_passports') {
        $incoming = [];
        if ($action === 'save_passport' && isset($body['passport']) && is_array($body['passport'])) {
            $incoming[] = $body['passport'];
        } elseif ($action === 'sync_passports' && isset($body['passports']) && is_array($body['passports'])) {
            $incoming = $body['passports'];
        }

        $existingMap = [];
        foreach ($store['passports'] as $p) {
            if (isset($p['contract_address'], $p['token_id'])) {
                $uKey = strtolower($p['contract_address']) . '_' . $p['token_id'];
                $existingMap[$uKey] = $p;
            }
        }

        $savedCount = 0;
        foreach (array_slice($incoming, 0, 300) as $p) {
            if (!is_array($p)) continue;
            if (!isset($p['contract_address'], $p['token_id'], $p['plant_name'])) continue;
            if (!preg_match('/^0x[a-fA-F0-9]{40}$/', (string)$p['contract_address']) || !preg_match('/^[A-Za-z0-9#_\-]{1,64}$/', (string)$p['token_id'])) continue;
            
            // Validate address format
            if (!empty($p['owner_address']) && !preg_match('/^0x[a-fA-F0-9]{40}$/', $p['owner_address'])) {
                continue;
            }
            if (!empty($p['transaction_hash']) && !preg_match('/^0x[a-fA-F0-9]{64}$/', $p['transaction_hash'])) {
                continue;
            }

            // Sanitize text fields
            $p['plant_name'] = strip_tags(trim($p['plant_name']));
            $p['scientific_name'] = strip_tags(trim($p['scientific_name'] ?? ''));
            $p['creator_username'] = strip_tags(trim($p['creator_username'] ?? 'tranthanhtung37'));
            unset($p['creator_email'], $p['current_owner_email']); // Never store raw email in public registry

            $uKey = strtolower($p['contract_address']) . '_' . $p['token_id'];

            // Chỉ người tạo hoặc chủ sở hữu hiện tại (theo dữ liệu máy chủ) mới được sửa; hộ chiếu mới phải đứng tên mình
            $record = $existingMap[$uKey] ?? $p;
            $recordOwner = normalizePassportHandle($record['current_owner_username'] ?? '');
            $controller = $recordOwner !== '' ? $recordOwner : normalizePassportHandle($record['creator_username'] ?? '');
            // Người dùng vừa đổi tên định danh: tên mới đã nằm trong $myHandles nên vẫn sửa được hộ chiếu đứng tên cũ
            if (!in_array($controller, $myHandles, true)) {
                continue;
            }

            // Write-Once Immutability: nếu token đã tồn tại, bảo toàn người tạo gốc & ngày đúc
            if (isset($existingMap[$uKey])) {
                $prev = $existingMap[$uKey];
                if (!in_array(normalizePassportHandle($prev['creator_username'] ?? ''), $myHandles, true) || !in_array(normalizePassportHandle($p['creator_username']), $myHandles, true)) {
                    $p['creator_username'] = $prev['creator_username'] ?? $p['creator_username'];
                }
                $p['creator_wallet'] = $prev['creator_wallet'] ?? ($p['creator_wallet'] ?? '');
                $p['minted_at'] = $prev['minted_at'] ?? ($p['minted_at'] ?? '');
                if (isset($prev['forest_slug'])) $p['forest_slug'] = $prev['forest_slug'];
                if (isset($prev['lot_number'])) $p['lot_number'] = $prev['lot_number'];
                if (isset($prev['nft_class'])) $p['nft_class'] = $prev['nft_class'];
            }

            $existingMap[$uKey] = $p;
            $savedCount++;

            if ($pdo) {
                try {
                    $stmt = $pdo->prepare("
                        INSERT INTO ytc_nft_passports (unique_key, token_id, plant_key, creator_username, owner_address, payload_json)
                        VALUES (:ukey, :tid, :pkey, :uname, :owner, :json)
                        ON DUPLICATE KEY UPDATE
                            creator_username = VALUES(creator_username),
                            owner_address = VALUES(owner_address),
                            payload_json = VALUES(payload_json)
                    ");
                    $stmt->execute([
                        ':ukey'  => $uKey,
                        ':tid'   => (string)$p['token_id'],
                        ':pkey'  => (string)($p['plant_key'] ?? ''),
                        ':uname' => (string)($p['creator_username'] ?? 'tranthanhtung37'),
                        ':owner' => (string)($p['owner_address'] ?? ''),
                        ':json'  => json_encode($p, JSON_UNESCAPED_UNICODE)
                    ]);
                } catch (PDOException $e) {
                    ytcServerError('Upsert NFT passport', $e, 'Hộ chiếu chưa được lưu lên máy chủ. Vui lòng thử lại.');
                }
            }
        }

        $store['passports'] = array_values($existingMap);
        if (!writeJsonStore($storeFile, $store) && !$pdo) {
            ytcJsonError(500, 'Hộ chiếu chưa được lưu lên máy chủ. Vui lòng thử lại.');
        }
        if ($action === 'save_passport' && $savedCount === 0) {
            $msg = 'Bạn không có quyền sửa hộ chiếu này hoặc dữ liệu chưa hợp lệ.';
            ytcJsonError(403, $msg, ['error' => $msg]);
        }

        echo json_encode([
            'success' => true,
            'saved'   => $savedCount,
            'count'   => count($store['passports'])
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    if ($action === 'save_profile' && isset($body['profile']) && is_array($body['profile'])) {
        $prof = $body['profile'];
        $origHandle = normalizePassportHandle($prof['original_handle'] ?? '');
        if ($origHandle !== $myHandle) {
            $msg = 'Bạn chỉ sửa được hồ sơ của chính mình.';
            ytcJsonError(403, $msg, ['error' => $msg]);
        }
        $customHandle = normalizePassportHandle($prof['custom_handle'] ?? $origHandle);
        if (!preg_match('/^[a-z0-9_-]{3,32}$/', $customHandle)) {
            $msg = 'Mã định danh phải từ 3 đến 32 ký tự chữ thường, số, gạch ngang hoặc gạch dưới.';
            ytcJsonError(400, $msg, ['error' => $msg]);
        }
        if ($customHandle !== $origHandle) {
            $taken = isset($store['profiles'][$customHandle]) || isset($store['handle_owners'][$customHandle]) || $customHandle === 'tranthanhtung37';
            foreach ($store['profiles'] as $key => $other) {
                if ($key !== $origHandle && normalizePassportHandle($other['custom_handle'] ?? '') === $customHandle) $taken = true;
            }
            foreach ($store['passports'] as $other) {
                if (normalizePassportHandle($other['creator_username'] ?? '') === $customHandle || normalizePassportHandle($other['current_owner_username'] ?? '') === $customHandle) $taken = true;
            }
            if ($pdo && !$taken) {
                $chk = $pdo->prepare('SELECT COUNT(*) FROM ytc_handle_owners WHERE handle = :h');
                $chk->execute([':h' => $customHandle]);
                $taken = (int)$chk->fetchColumn() > 0;
            }
            if ($taken) {
                $msg = 'Mã định danh này đã thuộc về nhà vườn khác.';
                ytcJsonError(409, $msg, ['error' => $msg]);
            }
        }
        if ($origHandle !== '') {
            // Server-Side One-Time Profile Lock: Kiểm tra nếu đã từng chỉnh sửa
            $existingProf = $store['profiles'][$origHandle] ?? null;
            if ($existingProf && !empty($existingProf['has_edited_once'])) {
                http_response_code(403);
                echo json_encode([
                    'success' => false,
                    'error' => 'Hồ sơ đã khóa vĩnh viễn sau 1/1 lượt chỉnh sửa'
                ], JSON_UNESCAPED_UNICODE);
                exit;
            }

            // Sanitize profile fields
            $prof['display_name'] = strip_tags(trim($prof['display_name'] ?? ''));
            $prof['bio'] = strip_tags(trim($prof['bio'] ?? ''));
            $prof['location'] = strip_tags(trim($prof['location'] ?? ''));
            $prof['specialty_tag'] = strip_tags(trim($prof['specialty_tag'] ?? ''));

            $prof['original_handle'] = $origHandle;
            $prof['custom_handle'] = $customHandle;
            // Giữ chỗ tên mới để tài khoản khác không nhận được
            $store['handle_owners'][$customHandle] = $member['uid'];
            $store['profiles'][$origHandle] = $prof;
            if (!writeJsonStore($storeFile, $store) && !$pdo) {
                ytcJsonError(500, 'Hồ sơ chưa được lưu lên máy chủ. Vui lòng thử lại.');
            }

            if ($pdo) {
                try {
                    $pdo->prepare('INSERT IGNORE INTO ytc_handle_owners (handle, owner_uid) VALUES (:h, :u)')
                        ->execute([':h' => $customHandle, ':u' => $member['uid']]);
                    $stmt = $pdo->prepare("
                        INSERT INTO ytc_public_profiles (original_handle, custom_handle, payload_json)
                        VALUES (:orig, :cust, :json)
                        ON DUPLICATE KEY UPDATE
                            custom_handle = VALUES(custom_handle),
                            payload_json = VALUES(payload_json)
                    ");
                    $stmt->execute([
                        ':orig' => $origHandle,
                        ':cust' => $customHandle,
                        ':json' => json_encode($prof, JSON_UNESCAPED_UNICODE)
                    ]);
                } catch (PDOException $e) {
                    ytcServerError('Upsert public profile', $e, 'Hồ sơ chưa được lưu lên máy chủ. Vui lòng thử lại.');
                }
            }
        }

        echo json_encode(['success' => true], JSON_UNESCAPED_UNICODE);
        exit;
    }

    echo json_encode(['success' => false, 'error' => 'Unknown action']);
    exit;
}
