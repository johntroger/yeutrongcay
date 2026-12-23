<?php
/**
 * Dự báo thời tiết theo tỉnh cho Vườn Của Tôi, lấy từ MET Norway (Locationforecast 2.0, giấy phép CC BY 4.0).
 * Điều khoản nguồn yêu cầu: có User-Agent nhận diện, tọa độ tối đa 4 số lẻ, tôn trọng Expires và If-Modified-Since.
 */

const YTC_WEATHER_URL = 'https://api.met.no/weatherapi/locationforecast/2.0/compact';
const YTC_WEATHER_AGENT = 'yeutrongcay.com/1.0 https://yeutrongcay.com/vuon-cua-toi';
const YTC_WEATHER_OFFSET = 7 * 3600; // Giờ Việt Nam
const YTC_WEATHER_KEEP = 12 * 3600;  // Nguồn lỗi thì dùng bản cũ tối đa 12 giờ

/** @return array<string, array{0: float, 1: float}> */
function ytcWeatherPlaces(): array {
    $places = json_decode((string)file_get_contents(__DIR__ . '/weather_places.json'), true);
    return is_array($places) ? $places : [];
}

/**
 * Gom dự báo từng giờ thành từng ngày theo giờ Việt Nam. Nguồn cho mốc 1 giờ trong khoảng 2-3 ngày đầu, sau đó là mốc 6 giờ.
 * Bỏ các ngày cuối không đủ dữ liệu; ngày đầu là phần còn lại của hôm nay.
 */
function ytcWeatherDays(array $forecast, int $limit = 7): array {
    $days = [];
    foreach ($forecast['properties']['timeseries'] ?? [] as $entry) {
        $time = strtotime($entry['time'] ?? '');
        $data = $entry['data'] ?? [];
        $step = isset($data['next_1_hours']) ? 1 : (isset($data['next_6_hours']) ? 6 : 0);
        if (!$time || !$step) {
            continue;
        }
        $period = $data["next_{$step}_hours"];
        $local = $time + YTC_WEATHER_OFFSET;
        $date = gmdate('Y-m-d', $step === 6 ? $local + 3 * 3600 : $local);
        $day = $days[$date] ?? ['date' => $date, 'temps' => [], 'rain' => 0.0, 'hours' => 0, 'symbol' => null, 'noon' => PHP_INT_MAX];
        foreach ([$data['instant']['details']['air_temperature'] ?? null, $period['details']['air_temperature_max'] ?? null, $period['details']['air_temperature_min'] ?? null] as $temp) {
            if (is_numeric($temp)) {
                $day['temps'][] = (float)$temp;
            }
        }
        $day['rain'] += (float)($period['details']['precipitation_amount'] ?? 0);
        $day['hours'] += $step;
        $fromNoon = abs((int)gmdate('G', $local) - 12);
        if ($fromNoon < $day['noon'] && isset($period['summary']['symbol_code'])) {
            $day['noon'] = $fromNoon;
            $day['symbol'] = preg_replace('/[^a-z_]/', '', (string)$period['summary']['symbol_code']);
        }
        $days[$date] = $day;
    }

    $out = [];
    foreach (array_values($days) as $i => $day) {
        if (!$day['temps'] || ($i > 0 && $day['hours'] < 18)) {
            continue;
        }
        $out[] = [
            'date' => $day['date'],
            'tmin' => (int)round(min($day['temps'])),
            'tmax' => (int)round(max($day['temps'])),
            'rain_mm' => round($day['rain'], 1),
            'symbol' => $day['symbol'],
        ];
        if (count($out) >= $limit) {
            break;
        }
    }
    return $out;
}

/** @return array{status: int, body: string, expires: int, modified: string} */
function ytcWeatherFetch(float $lat, float $lng, string $modifiedSince): array {
    $result = ['status' => 0, 'body' => '', 'expires' => 0, 'modified' => ''];
    if (!function_exists('curl_init')) {
        return $result;
    }
    $ch = curl_init(YTC_WEATHER_URL . '?' . http_build_query(['lat' => round($lat, 4), 'lon' => round($lng, 4)]));
    curl_setopt_array($ch, [
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_PROTOCOLS => CURLPROTO_HTTPS,
        CURLOPT_CONNECTTIMEOUT => 4,
        CURLOPT_TIMEOUT => 8,
        CURLOPT_ENCODING => '',
        CURLOPT_USERAGENT => YTC_WEATHER_AGENT,
        CURLOPT_HTTPHEADER => $modifiedSince !== '' ? ['If-Modified-Since: ' . $modifiedSince] : [],
        CURLOPT_HEADERFUNCTION => function ($handle, $line) use (&$result) {
            if (stripos($line, 'expires:') === 0) {
                $result['expires'] = (int)strtotime(trim(substr($line, 8)));
            } elseif (stripos($line, 'last-modified:') === 0) {
                $result['modified'] = trim(substr($line, 14));
            }
            return strlen($line);
        },
        CURLOPT_WRITEFUNCTION => function ($handle, $chunk) use (&$result) {
            $result['body'] .= $chunk;
            return strlen($result['body']) > 2000000 ? 0 : strlen($chunk);
        },
    ]);
    curl_exec($ch);
    $result['status'] = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    if (!in_array($result['status'], [200, 203, 304], true)) {
        error_log('garden weather: ' . (curl_error($ch) ?: 'HTTP ' . $result['status']));
    }
    curl_close($ch);
    return $result;
}

/** Trạng thái đệm mới sau một lần hỏi nguồn. $fetch nhận giá trị If-Modified-Since */
function ytcWeatherRefresh(array $state, callable $fetch, int $now): array {
    $res = $fetch((string)($state['modified'] ?? ''));
    $days = in_array($res['status'], [200, 203], true) ? ytcWeatherDays((array)json_decode($res['body'], true)) : [];
    if ($days) {
        $state = ['days' => $days, 'fetched_at' => $now, 'modified' => $res['modified']];
    } elseif ($res['status'] === 304 && !empty($state['days'])) {
        $state['fetched_at'] = $now;
    } else {
        // Nguồn lỗi: nghỉ 10 phút rồi mới hỏi lại
        $state['next_at'] = $now + 600;
        return $state;
    }
    $state['next_at'] = max($now + 3600, min($now + 6 * 3600, (int)$res['expires'])) + random_int(0, 300);
    return $state;
}
