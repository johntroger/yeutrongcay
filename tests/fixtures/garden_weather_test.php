<?php
require dirname(__DIR__, 2) . '/api/_garden_weather.php';

function same($expected, $actual, string $what): void {
    if ($expected !== $actual) {
        echo "FAIL {$what}\nexpected " . json_encode($expected) . "\nactual   " . json_encode($actual) . "\n";
        exit(1);
    }
}

// 24/12 giờ Việt Nam bắt đầu lúc 17:00 UTC ngày 23/12
$start = strtotime('2026-12-23T15:00:00Z');
$series = [];
for ($h = 0; $h < 26; $h++) {
    $t = $start + $h * 3600;
    $local = (int)gmdate('G', $t + 7 * 3600);
    $series[] = ['time' => gmdate('Y-m-d\TH:i:s\Z', $t), 'data' => [
        'instant' => ['details' => ['air_temperature' => $local === 13 ? 33.6 : 24.4]],
        'next_1_hours' => ['summary' => ['symbol_code' => $local === 12 ? 'rain' : 'fair_day'], 'details' => ['precipitation_amount' => 0.5]],
    ]];
}
// Ngày 25 chỉ có 6 giờ dự báo nên phải bỏ
$series[] = ['time' => '2026-12-24T18:00:00Z', 'data' => [
    'instant' => ['details' => ['air_temperature' => 25]],
    'next_6_hours' => ['summary' => ['symbol_code' => 'cloudy'], 'details' => ['precipitation_amount' => 9]],
]];
$body = ['properties' => ['timeseries' => $series]];
$days = ytcWeatherDays($body);
same([
    ['date' => '2026-12-23', 'tmin' => 24, 'tmax' => 24, 'rain_mm' => 1.0, 'symbol' => 'fair_day'],
    ['date' => '2026-12-24', 'tmin' => 24, 'tmax' => 34, 'rain_mm' => 12.0, 'symbol' => 'rain'],
], $days, 'days');
same([], ytcWeatherDays(['properties' => []]), 'empty');

$reply = fn(int $status, string $json = '') => fn(string $since) => ['status' => $status, 'body' => $json, 'expires' => 0, 'modified' => 'M1'];
$now = 1800000000;
$ok = ytcWeatherRefresh([], $reply(200, json_encode($body)), $now);
same([$days, $now, 'M1'], [$ok['days'], $ok['fetched_at'], $ok['modified']], 'refresh');
same(true, $ok['next_at'] >= $now + 3600, 'at most one request an hour');

$kept = ytcWeatherRefresh($ok, $reply(304), $now + 4000);
same([$days, $now + 4000], [$kept['days'], $kept['fetched_at']], 'not modified');
$down = ytcWeatherRefresh($ok, $reply(500), $now + 4000);
same([$days, $now, $now + 4600], [$down['days'], $down['fetched_at'], $down['next_at']], 'source down');
same(true, count(ytcWeatherPlaces()) > 60, 'places');
