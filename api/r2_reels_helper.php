<?php
/**
 * CLOUDFLARE R2 & FACEBOOK REELS HELPER
 * Hệ thống: Yêu Trồng Cây (yeutrongcay.com)
 *
 * Chức năng:
 * 1. Kết nối Cloudflare R2 qua S3 REST API (AWS Signature V4 thuần PHP, không cần SDK ngoài)
 * 2. Tự động tách slug cây trồng từ tên file <slug>-<hash>.mp4 để khớp dữ liệu plants_data.json / MySQL
 * 3. Chọn video chưa đăng (chống trùng lặp theo key file trên R2)
 * 4. Đăng Facebook Reels 3 bước (start -> rupload file_url -> finish) không tốn băng thông Plesk
 */

defined('YTC_APP') or die('Truy cập trực tiếp bị từ chối.');

/**
 * Ký AWS Signature V4 và gọi S3 ListObjectsV2 trên Cloudflare R2 để lấy danh sách video.
 *
 * @param array $r2Config Cấu hình R2 từ config.php['r2']
 * @return array{success: bool, videos: array, error: ?string}
 */
function r2ListVideos(array $r2Config): array {
    $accountId = trim($r2Config['account_id'] ?? '');
    $bucket    = trim($r2Config['bucket'] ?? '');
    $accessKey = trim($r2Config['access_key_id'] ?? '');
    $secretKey = trim($r2Config['secret_access_key'] ?? '');
    $prefix    = ltrim(trim($r2Config['prefix'] ?? ''), '/');

    if (empty($accountId) || empty($bucket) || empty($accessKey) || empty($secretKey)) {
        return [
            'success' => false,
            'videos'  => [],
            'error'   => 'Thiếu cấu hình Cloudflare R2 (account_id, bucket, access_key_id, secret_access_key) trong config.php'
        ];
    }

    $host    = "{$accountId}.r2.cloudflarestorage.com";
    $region  = 'auto';
    $service = 's3';
    $videos  = [];
    $continuationToken = null;
    $maxPages = 10;
    $page = 0;

    do {
        $page++;
        $amzDate   = gmdate('Ymd\THis\Z');
        $dateStamp = gmdate('Ymd');

        $queryParams = [
            'list-type' => '2',
            'max-keys'  => '1000',
        ];
        if ($prefix !== '') {
            $queryParams['prefix'] = $prefix;
        }
        if ($continuationToken !== null) {
            $queryParams['continuation-token'] = $continuationToken;
        }
        ksort($queryParams);

        $canonicalQueryParts = [];
        foreach ($queryParams as $k => $v) {
            $canonicalQueryParts[] = rawurlencode($k) . '=' . rawurlencode($v);
        }
        $canonicalQueryString = implode('&', $canonicalQueryParts);
        $canonicalUri = '/' . rawurlencode($bucket);

        $payloadHash = hash('sha256', '');
        $canonicalHeaders = "host:{$host}\nx-amz-content-sha256:{$payloadHash}\nx-amz-date:{$amzDate}\n";
        $signedHeaders = 'host;x-amz-content-sha256;x-amz-date';

        $canonicalRequest = "GET\n{$canonicalUri}\n{$canonicalQueryString}\n{$canonicalHeaders}\n{$signedHeaders}\n{$payloadHash}";
        $credentialScope = "{$dateStamp}/{$region}/{$service}/aws4_request";
        $stringToSign = "AWS4-HMAC-SHA256\n{$amzDate}\n{$credentialScope}\n" . hash('sha256', $canonicalRequest);

        $kDate    = hash_hmac('sha256', $dateStamp, 'AWS4' . $secretKey, true);
        $kRegion  = hash_hmac('sha256', $region, $kDate, true);
        $kService = hash_hmac('sha256', $service, $kRegion, true);
        $kSigning = hash_hmac('sha256', 'aws4_request', $kService, true);
        $signature = hash_hmac('sha256', $stringToSign, $kSigning);

        $authorization = "AWS4-HMAC-SHA256 Credential={$accessKey}/{$credentialScope}, SignedHeaders={$signedHeaders}, Signature={$signature}";
        $url = "https://{$host}{$canonicalUri}?{$canonicalQueryString}";

        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_TIMEOUT, 20);
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            "Host: {$host}",
            "x-amz-content-sha256: {$payloadHash}",
            "x-amz-date: {$amzDate}",
            "Authorization: {$authorization}"
        ]);
        $xmlRaw   = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $curlErr  = curl_error($ch);
        curl_close($ch);

        if ($httpCode !== 200 || empty($xmlRaw)) {
            return [
                'success' => false,
                'videos'  => [],
                'error'   => "Lỗi gọi R2 ListObjectsV2 (HTTP {$httpCode}): " . ($curlErr ?: substr((string)$xmlRaw, 0, 400))
            ];
        }

        libxml_use_internal_errors(true);
        $xml = simplexml_load_string($xmlRaw);
        if (!$xml) {
            return [
                'success' => false,
                'videos'  => [],
                'error'   => 'Không thể phân tích phản hồi XML từ Cloudflare R2'
            ];
        }

        if (isset($xml->Contents)) {
            foreach ($xml->Contents as $obj) {
                $key  = (string)$obj->Key;
                $size = (int)$obj->Size;
                $ext  = strtolower(pathinfo($key, PATHINFO_EXTENSION));
                if (in_array($ext, ['mp4', 'mov', 'm4v'], true) && $size > 10240) {
                    $videos[] = [
                        'key'           => $key,
                        'size'          => $size,
                        'last_modified' => (string)$obj->LastModified,
                    ];
                }
            }
        }

        $isTruncated = (isset($xml->IsTruncated) && strtolower((string)$xml->IsTruncated) === 'true');
        $continuationToken = ($isTruncated && isset($xml->NextContinuationToken))
            ? (string)$xml->NextContinuationToken
            : null;
    } while ($isTruncated && $continuationToken !== null && $page < $maxPages);

    usort($videos, function ($a, $b) {
        return strcmp($a['key'], $b['key']);
    });

    return [
        'success' => true,
        'videos'  => $videos,
        'error'   => null
    ];
}

/**
 * Tách slug cây trồng từ tên file R2 dạng <plant-slug>-<hash>.mp4.
 */
function r2ExtractSlugFromKey(string $key): string {
    $base = pathinfo(basename($key), PATHINFO_FILENAME);
    $clean = preg_replace('/-[a-f0-9]{8,64}$/i', '', $base);
    return strtolower(trim((string)$clean, '- '));
}

/**
 * Tìm dữ liệu cây khớp nhất trong danh sách $allPlants từ slug video.
 */
function r2FindMatchingPlant(string $videoSlug, array $allPlants): ?array {
    if (empty($videoSlug) || empty($allPlants)) {
        return null;
    }
    if (isset($allPlants[$videoSlug])) {
        return $allPlants[$videoSlug];
    }

    $bestMatch = null;
    $bestScore = 0;
    foreach ($allPlants as $plantSlug => $plant) {
        if (strpos($videoSlug, $plantSlug) === 0 || strpos($plantSlug, $videoSlug) === 0) {
            $score = strlen($plantSlug) + 100;
            if ($score > $bestScore) {
                $bestScore = $score;
                $bestMatch = $plant;
            }
        } elseif (strpos($videoSlug, $plantSlug) !== false) {
            $score = strlen($plantSlug);
            if ($score > $bestScore) {
                $bestScore = $score;
                $bestMatch = $plant;
            }
        }
    }

    return $bestMatch;
}

/**
 * Chuyển slug không dấu thành tiêu đề dễ đọc khi không khớp trực tiếp vào bảng plants.
 */
function r2HumanizeSlug(string $slug): string {
    $words = array_filter(explode('-', $slug));
    return mb_convert_case(implode(' ', $words), MB_CASE_TITLE, 'UTF-8');
}

/**
 * Chọn video tiếp theo chưa từng đăng từ R2 (tự động xoay vòng khi đã đăng hết 1 lượt).
 */
function r2PickNextVideo(array $videos, string $postedFile, ?PDO $pdo = null): ?array {
    if (empty($videos)) {
        return null;
    }

    $postedMap = [];
    if (file_exists($postedFile)) {
        $raw = json_decode(@file_get_contents($postedFile), true);
        if (is_array($raw)) {
            $postedMap = $raw;
        }
    }

    if ($pdo) {
        try {
            $stmt = $pdo->query("SELECT ref_slug FROM social_post_logs WHERE status = 'success' AND ref_slug LIKE 'r2:%'");
            $dbKeys = $stmt->fetchAll(PDO::FETCH_COLUMN) ?: [];
            foreach ($dbKeys as $rk) {
                $k = substr($rk, 3);
                if (!isset($postedMap[$k])) {
                    $postedMap[$k] = ['posted_at' => '1970-01-01 00:00:00'];
                }
            }
        } catch (\Throwable $e) {}
    }

    // Ưu tiên 1: Video mới chưa đăng bao giờ (ưu tiên file mới nhất trên R2 trước)
    $unposted = [];
    foreach ($videos as $v) {
        if (!isset($postedMap[$v['key']])) {
            $unposted[] = $v;
        }
    }
    if (!empty($unposted)) {
        usort($unposted, function ($a, $b) {
            return strcmp($b['last_modified'], $a['last_modified']);
        });
        return $unposted[0];
    }

    // Ưu tiên 2: Nếu tất cả video đã đăng ít nhất 1 lần, chọn video đã đăng lâu nhất (LRU)
    $oldestVideo = $videos[0];
    $oldestTime = $postedMap[$oldestVideo['key']]['posted_at'] ?? '9999-12-31 23:59:59';
    foreach ($videos as $v) {
        $t = $postedMap[$v['key']]['posted_at'] ?? '9999-12-31 23:59:59';
        if (strcmp($t, $oldestTime) < 0) {
            $oldestTime = $t;
            $oldestVideo = $v;
        }
    }
    return $oldestVideo;
}

/**
 * Lưu vết video R2 đã đăng để tránh trùng lặp.
 */
function r2MarkVideoPosted(string $postedFile, string $videoKey, ?string $fbPostId, string $slug): void {
    $postedMap = [];
    if (file_exists($postedFile)) {
        $raw = json_decode(@file_get_contents($postedFile), true);
        if (is_array($raw)) {
            $postedMap = $raw;
        }
    }

    $postedMap[$videoKey] = [
        'posted_at'  => date('Y-m-d H:i:s'),
        'fb_post_id' => $fbPostId,
        'slug'       => $slug,
        'count'      => (int)($postedMap[$videoKey]['count'] ?? 0) + 1
    ];
    @file_put_contents($postedFile, json_encode($postedMap, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
}

/**
 * Tạo caption chuẩn Reels buổi tối từ dữ liệu cây trồng hoặc slug của video.
 */
function r2BuildReelCaption(string $videoSlug, ?array $plantData, string $baseUrl): string {
    $utm = "utm_source=facebook&utm_medium=reels&utm_campaign=daily_evening_8pm";

    if ($plantData) {
        $commonName = trim($plantData['common_name'] ?? r2HumanizeSlug($videoSlug));
        $sciName    = trim($plantData['scientific_name'] ?? '');
        $desc       = trim($plantData['description'] ?? '');
        $uses       = $plantData['medical_info']['uses'] ?? [];
        require_once __DIR__ . '/url_helper.php';
        $plantSlug  = trim($plantData['slug'] ?? $videoSlug);
        $targetUrl  = getPlantCanonicalUrl($baseUrl, $plantData['category'] ?? 'herb', $plantSlug) . "?{$utm}";

        $caption  = "🎬 [VIDEO VƯỜN PHỐ] " . mb_strtoupper($commonName, 'UTF-8') . "\n\n";
        $caption .= "Chào buổi tối cộng đồng Yêu Trồng Cây! 🌙\n";
        $caption .= $commonName . ($sciName !== '' ? " ({$sciName})" : '') . ($desc !== '' ? " — {$desc}" : '') . "\n\n";

        if (!empty($uses) && is_array($uses)) {
            $caption .= "✨ ĐIỂM NỔI BẬT:\n";
            foreach (array_slice($uses, 0, 2) as $u) {
                $caption .= "• {$u}\n";
            }
            $caption .= "\n";
        }

        $caption .= "👉 Xem cẩm nang trồng & chăm sóc chi tiết tại:\n🔗 {$targetUrl}\n\n";
        $caption .= "📱 Follow kênh TikTok @yeutrongcay_com để xem thêm nhiều video ngắn mỗi ngày!\n";
        $caption .= "---\n🌱 Yêu Trồng Cây – Design your life\n";
        $caption .= "#YeuTrongCay #ReelsTrongCay #" . preg_replace('/\s+/', '', $commonName) . " #TrongCayBanCong #VuonPho";

        return $caption;
    }

    $title = r2HumanizeSlug($videoSlug);
    $targetUrl = "{$baseUrl}/?{$utm}";
    $caption  = "🎬 [VIDEO VƯỜN PHỐ] " . mb_strtoupper($title, 'UTF-8') . "\n\n";
    $caption .= "Chào buổi tối cộng đồng Yêu Trồng Cây! 🌙\n";
    $caption .= "Cùng thư giãn buổi tối và khám phá mẹo chăm sóc cây xanh ban công đơn giản, hiệu quả ngay tại nhà.\n\n";
    $caption .= "👉 Khám phá kho tri thức cây bản địa & Bác sĩ cây trồng AI 3s tại:\n🔗 {$targetUrl}\n\n";
    $caption .= "📱 Follow kênh TikTok @yeutrongcay_com để cập nhật video mới mỗi ngày!\n";
    $caption .= "---\n🌱 Yêu Trồng Cây – Design your life\n";
    $caption .= "#YeuTrongCay #ReelsTrongCay #TrongCayBanCong #NongNghiepDoThi";

    return $caption;
}

/**
 * Đăng video lên Facebook Fanpage dưới dạng Facebook Reels (3 bước chuẩn Meta Graph API).
 *
 * @return array{success: bool, fb_post_id: ?string, video_id: ?string, fb_response: ?array, error: ?string}
 */
function fbPublishReelFromUrl(string $pageId, string $pageToken, string $graphVer, string $videoUrl, string $caption): array {
    $reelsEndpoint = "https://graph.facebook.com/{$graphVer}/{$pageId}/video_reels";

    // Bước 1: Khởi tạo phiên upload Reels (upload_phase = start)
    $ch = curl_init($reelsEndpoint);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query([
        'upload_phase' => 'start',
        'access_token' => $pageToken
    ]));
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 20);
    $startRaw  = curl_exec($ch);
    $startCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    $startData = json_decode((string)$startRaw, true);
    $videoId   = $startData['video_id'] ?? null;
    $uploadUrl = $startData['upload_url'] ?? "https://rupload.facebook.com/video-upload/{$graphVer}/{$videoId}";

    if ($startCode !== 200 || empty($videoId)) {
        return [
            'success'     => false,
            'fb_post_id'  => null,
            'video_id'    => null,
            'fb_response' => $startData,
            'error'       => "Reels Bước 1 (start) thất bại (HTTP {$startCode}): {$startRaw}"
        ];
    }

    // Bước 2: Truyền file_url qua HTTP Header tới rupload.facebook.com để Meta tự kéo video từ R2
    $ch = curl_init($uploadUrl);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 120);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        "Authorization: OAuth {$pageToken}",
        "file_url: {$videoUrl}"
    ]);
    $uploadRaw  = curl_exec($ch);
    $uploadCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    $uploadData = json_decode((string)$uploadRaw, true);
    if ($uploadCode !== 200 || empty($uploadData['success'])) {
        return [
            'success'     => false,
            'fb_post_id'  => null,
            'video_id'    => $videoId,
            'fb_response' => $uploadData,
            'error'       => "Reels Bước 2 (rupload file_url) thất bại (HTTP {$uploadCode}): {$uploadRaw}"
        ];
    }

    // Bước 3: Hoàn tất và xuất bản Reels (upload_phase = finish)
    $ch = curl_init($reelsEndpoint);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query([
        'upload_phase' => 'finish',
        'video_id'     => $videoId,
        'video_state'  => 'PUBLISHED',
        'description'  => $caption,
        'access_token' => $pageToken
    ]));
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 30);
    $finishRaw  = curl_exec($ch);
    $finishCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    $finishData = json_decode((string)$finishRaw, true);
    if ($finishCode !== 200 || (empty($finishData['success']) && empty($finishData['post_id']))) {
        return [
            'success'     => false,
            'fb_post_id'  => null,
            'video_id'    => $videoId,
            'fb_response' => $finishData,
            'error'       => "Reels Bước 3 (finish) thất bại (HTTP {$finishCode}): {$finishRaw}"
        ];
    }

    $fbPostId = $finishData['post_id'] ?? $videoId;
    return [
        'success'     => true,
        'fb_post_id'  => $fbPostId,
        'video_id'    => $videoId,
        'fb_response' => $finishData,
        'error'       => null
    ];
}
