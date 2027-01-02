<?php
/** GET ?place=ha-noi : dự báo vài ngày tới cho tỉnh của khu vườn. Chỉ nhận mã tỉnh trong weather_places.json */
require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_garden_weather.php';

ytcSendSecurityHeaders(true);
ytcApplyCors(['GET', 'OPTIONS']);
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    ytcJsonError(405, 'Method not allowed');
    exit;
}

$place = (string)($_GET['place'] ?? '');
$coords = ytcWeatherPlaces()[$place] ?? null;
if (!$coords) {
    ytcJsonError(404, 'Unknown place');
    exit;
}

$file = ytcGetStorageDir('weather') . '/' . $place . '.json';
$read = function () use ($file): array {
    $state = is_file($file) ? json_decode((string)@file_get_contents($file), true) : null;
    return is_array($state) ? $state : [];
};
$now = time();
$state = $read();
$usable = fn(array $s): bool => !empty($s['days']) && $now - (int)$s['fetched_at'] < YTC_WEATHER_KEEP;

if ($now >= (int)($state['next_at'] ?? 0)) {
    $lock = @fopen($file . '.lock', 'c');
    // Đã có bản dùng được thì không chờ người đang cập nhật
    if ($lock && flock($lock, $usable($state) ? LOCK_EX | LOCK_NB : LOCK_EX)) {
        $state = $read();
        if ($now >= (int)($state['next_at'] ?? 0)) {
            $state = ytcWeatherRefresh($state, fn(string $since) => ytcWeatherFetch($coords[0], $coords[1], $since), $now);
            if (@file_put_contents($file . '.tmp', json_encode($state)) !== false) {
                @rename($file . '.tmp', $file);
            }
        }
        flock($lock, LOCK_UN);
    }
}

if (!$usable($state)) {
    header('Cache-Control: no-store');
    ytcJsonError(503, 'Weather is unavailable');
    exit;
}
header('Cache-Control: public, max-age=1800');
$today = gmdate('Y-m-d', $now + YTC_WEATHER_OFFSET);
echo json_encode([
    'success' => true,
    'place' => $place,
    'fetched_at' => gmdate('c', (int)$state['fetched_at']),
    'days' => array_values(array_filter($state['days'], fn(array $d): bool => $d['date'] >= $today)),
], JSON_UNESCAPED_SLASHES);
