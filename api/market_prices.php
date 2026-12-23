<?php
/**
 * GET: giá cà phê, hồ tiêu, sầu riêng theo từng bản tin của Sở Công Thương Đắk Lắk.
 * Trả lời ngay từ dữ liệu đã lưu, sau đó mới hỏi nguồn xem có bản tin mới, tối đa 2 giờ một lần.
 */
require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_market.php';

const YTC_MARKET_CHECK_EVERY = 7200;

ytcSendSecurityHeaders();
ytcApplyCors(['GET', 'OPTIONS']);
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    ytcJsonError(405, 'Method not allowed');
    exit;
}

$seed = null;
foreach ([dirname(__DIR__) . '/market/prices-seed.json', dirname(__DIR__) . '/public/market/prices-seed.json'] as $file) {
    if (is_file($file)) {
        $seed = json_decode((string)file_get_contents($file), true);
        break;
    }
}
$seedDays = is_array($seed['days'] ?? null) ? $seed['days'] : [];
$cacheFile = ytcGetStorageDir('market') . '/prices.json';
$readState = function () use ($cacheFile): array {
    $s = is_file($cacheFile) ? json_decode((string)@file_get_contents($cacheFile), true) : null;
    return is_array($s) ? $s : [];
};
$state = $readState();

$body = json_encode([
    'source' => 'socongthuong.daklak.gov.vn',
    'checkedAt' => empty($state['ok_at']) ? null : gmdate('c', (int)$state['ok_at']),
    'days' => array_slice(ytcMarketMerge($seedDays, $state['days'] ?? []), -260),
], JSON_UNESCAPED_SLASHES);
header('Cache-Control: public, max-age=600');

$due = time() - (int)($state['checked_at'] ?? 0) >= YTC_MARKET_CHECK_EVERY;
if (!$due) {
    echo $body;
    exit;
}

// Gửi xong cho người đọc rồi mới tải, để không ai phải chờ trang nguồn
ignore_user_abort(true);
if (function_exists('fastcgi_finish_request')) {
    echo $body;
    fastcgi_finish_request();
} elseif (function_exists('litespeed_finish_request')) {
    echo $body;
    litespeed_finish_request();
} else {
    header('Connection: close');
    header('Content-Length: ' . strlen($body));
    echo $body;
    while (ob_get_level() > 0) {
        ob_end_flush();
    }
    flush();
}

$lock = @fopen($cacheFile . '.lock', 'c');
if (!$lock || !flock($lock, LOCK_EX | LOCK_NB)) {
    exit;
}
$state = $readState();
if (time() - (int)($state['checked_at'] ?? 0) >= YTC_MARKET_CHECK_EVERY) {
    @set_time_limit(60);
    $new = ytcMarketRefresh($seedDays, $state, 'ytcMarketFetch', time());
    $tmp = $cacheFile . '.tmp';
    if (@file_put_contents($tmp, json_encode($new, JSON_UNESCAPED_SLASHES)) !== false) {
        @rename($tmp, $cacheFile);
    }
}
flock($lock, LOCK_UN);
