<?php
/**
 * Đọc bảng giá nông sản do Sở Công Thương Đắk Lắk công bố.
 * Chỉ lấy đúng những dòng website dùng tới. Dòng nào ghi sai định dạng thì bỏ qua, không đoán.
 */

const YTC_MARKET_HOST = 'https://socongthuong.daklak.gov.vn';
const YTC_MARKET_PATH = '/vi/news/thong-tin-gia-ca-thi-truong/';
const YTC_MARKET_RSS = '/vi/news/rss/thong-tin-gia-ca-thi-truong/';

/** Lấy ngày trong tiêu đề bản tin, vì ngày trong đường dẫn có lúc bị gõ sai */
function ytcMarketTitleDate(string $title): ?string {
    $title = html_entity_decode($title, ENT_QUOTES | ENT_HTML5, 'UTF-8');
    if (!preg_match('/nông\s+sản/iu', $title) || !preg_match('#(\d{1,2})\s*[/.-]\s*(\d{1,2})\s*[/.-]\s*(20\d{2})#u', $title, $m)) {
        return null;
    }
    return checkdate((int)$m[2], (int)$m[1], (int)$m[3]) ? sprintf('%04d-%02d-%02d', $m[3], $m[2], $m[1]) : null;
}

/** @return array<int, array{date:string, path:string}> */
function ytcMarketParseFeed(string $xml): array {
    $out = [];
    preg_match_all('#<item>(.*?)</item>#s', $xml, $items);
    $prefix = preg_quote(YTC_MARKET_HOST . YTC_MARKET_PATH, '#');
    foreach ($items[1] as $item) {
        if (!preg_match('#<title>(.*?)</title>#s', $item, $t) || !preg_match('#<link>\s*(.*?)\s*</link>#s', $item, $l)) {
            continue;
        }
        $title = preg_replace('/^\s*<!\[CDATA\[|\]\]>\s*$/', '', $t[1]);
        $date = ytcMarketTitleDate($title);
        if ($date !== null && preg_match("#^{$prefix}([a-z0-9-]{5,120}\\.html)$#", $l[1], $p)) {
            $out[] = ['date' => $date, 'path' => $p[1]];
        }
    }
    return $out;
}

/** "104.000 - 115.000" thành [104000, 115000]. Trả null nếu không đúng định dạng */
function ytcMarketRange(string $text): ?array {
    $n = '\d{1,3}(?:\.\d{3})+';
    if (!preg_match("/^({$n})(?:\\s*[-–—]\\s*({$n}))?$/u", $text, $m)) {
        return null;
    }
    $lo = (int)str_replace('.', '', $m[1]);
    $hi = isset($m[2]) ? (int)str_replace('.', '', $m[2]) : $lo;
    return $lo >= 1000 && $hi <= 1000000 && $lo <= $hi ? [$lo, $hi] : null;
}

function ytcMarketCell(string $html): string {
    $text = html_entity_decode(strip_tags($html), ENT_QUOTES | ENT_HTML5, 'UTF-8');
    return trim((string)preg_replace('/[\s\x{00A0}]+/u', ' ', $text));
}

/** @return array<string, array{0:int,1:int}> */
function ytcMarketParseBulletin(string $html): array {
    $regions = [
        'đắk lắk' => 'daklak', 'đắk lăk' => 'daklak', 'đăk lăk' => 'daklak',
        'đắk nông' => 'daknong', 'đắk nông (tỉnh lâm đồng)' => 'daknong',
        'gia lai' => 'gialai', 'bà rịa – vũng tàu' => 'baria', 'bà rịa - vũng tàu' => 'baria', 'bình phước' => 'binhphuoc',
    ];
    $durian = [
        'sầu thái loại a – đbscl' => 'durian-thai-a-mekong',
        'sầu thái loại b – đbscl' => 'durian-thai-b-mekong',
        'sầu riêng ri6 loại a – đbscl' => 'durian-ri6-a-mekong',
        'sầu riêng ri6 loại b – đbscl' => 'durian-ri6-b-mekong',
        'sầu thái loại a – đắk lắk' => 'durian-thai-a-daklak',
        'sầu thái loại a – gia lai' => 'durian-thai-a-gialai',
        'sầu thái loại a – lâm đồng' => 'durian-thai-a-lamdong',
    ];
    $prices = [];
    $section = null;
    preg_match_all('#<tr\b[^>]*>(.*?)</tr>#is', $html, $rows);
    foreach ($rows[1] as $row) {
        preg_match_all('#<t[dh]\b[^>]*>(.*?)</t[dh]>#is', $row, $cells);
        $c = array_map('ytcMarketCell', $cells[1]);
        $label = mb_strtolower($c[0] ?? '', 'UTF-8');
        if ($label === 'tiêu') {
            $section = 'pepper';
            continue;
        }
        if ($label === 'cà phê' || $label === 'cà phê nhân xô') {
            $section = 'coffee';
            continue;
        }
        $key = $durian[str_replace(' - ', ' – ', $label)] ?? null;
        if ($key === null && $section !== null) {
            if (isset($regions[$label])) {
                $key = "{$section}-{$regions[$label]}";
            } elseif (strpos($label, 'tỉnh/huyện') !== 0) {
                // Hết khối tiêu hoặc cà phê. Các bảng sau cũng có tên tỉnh nhưng là mặt hàng khác
                $section = null;
            }
        }
        $range = $key !== null && !isset($prices[$key]) ? ytcMarketRange($c[1] ?? '') : null;
        if ($range !== null) {
            $prices[$key] = $range;
        }
    }
    return $prices;
}

/**
 * Bỏ giá lệch quá 40% so với lần gần nhất trong vòng 10 ngày, vì thường là gõ thừa hoặc thiếu số.
 * @param array<int, array{date:string, prices:array}> $days
 */
function ytcMarketDropOutliers(array $prices, string $date, array $days): array {
    $from = date('Y-m-d', strtotime($date . ' -10 days'));
    foreach ($prices as $key => $range) {
        $prev = null;
        foreach ($days as $day) {
            if ($day['date'] < $date && $day['date'] >= $from && isset($day['prices'][$key])) {
                $prev = $day['prices'][$key];
            }
        }
        if ($prev && (abs($range[0] / $prev[0] - 1) > 0.4 || abs($range[1] / $prev[1] - 1) > 0.4)) {
            unset($prices[$key]);
        }
    }
    return $prices;
}

/** Gộp hai danh sách bản tin theo ngày, danh sách sau thắng khi trùng ngày */
function ytcMarketMerge(array $a, array $b): array {
    $byDate = [];
    foreach (array_merge($a, $b) as $day) {
        $byDate[$day['date']] = $day;
    }
    ksort($byDate);
    return array_values($byDate);
}

/**
 * Tải các bản tin chưa có. $fetch nhận đường dẫn, trả nội dung hoặc null khi lỗi.
 * @return array trạng thái đệm mới: days, tries, checked_at, ok_at
 */
function ytcMarketRefresh(array $seedDays, array $state, callable $fetch, int $now): array {
    $state += ['days' => [], 'tries' => [], 'ok_at' => 0];
    $state['checked_at'] = $now;
    $xml = $fetch(YTC_MARKET_RSS);
    $feed = $xml === null ? [] : ytcMarketParseFeed($xml);
    if (!$feed) {
        return $state;
    }
    $state['ok_at'] = $now;
    $known = array_column(ytcMarketMerge($seedDays, $state['days']), 'date');
    $today = gmdate('Y-m-d', $now + 7 * 3600);
    $todo = array_filter($feed, fn($i) => $i['date'] <= $today && !in_array($i['date'], $known, true) && ($state['tries'][$i['path']] ?? 0) < 3);
    usort($todo, fn($x, $y) => strcmp($y['date'], $x['date']));
    $todo = array_reverse(array_slice($todo, 0, 3));
    foreach ($todo as $item) {
        $state['tries'][$item['path']] = ($state['tries'][$item['path']] ?? 0) + 1;
        $html = $fetch(YTC_MARKET_PATH . $item['path']);
        if ($html === null) {
            continue;
        }
        $all = ytcMarketMerge($seedDays, $state['days']);
        $prices = ytcMarketDropOutliers(ytcMarketParseBulletin($html), $item['date'], $all);
        if ($prices) {
            $state['days'] = array_slice(ytcMarketMerge($state['days'], [$item + ['prices' => $prices]]), -750);
            unset($state['tries'][$item['path']]);
        }
    }
    $state['tries'] = array_slice($state['tries'], -50, null, true);
    return $state;
}

function ytcMarketFetch(string $path): ?string {
    return ytcMarketDownload(YTC_MARKET_HOST . $path);
}

function ytcMarketDownload(string $url): ?string {
    if (!function_exists('curl_init')) {
        return null;
    }
    $body = '';
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_PROTOCOLS => CURLPROTO_HTTPS,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 20,
        CURLOPT_ENCODING => '',
        CURLOPT_USERAGENT => 'Mozilla/5.0 (compatible; MarketPriceReader/1.0)',
        CURLOPT_WRITEFUNCTION => function ($handle, $chunk) use (&$body) {
            $body .= $chunk;
            return strlen($body) > 2000000 ? 0 : strlen($chunk);
        },
    ]);
    $ok = curl_exec($ch) && (int)curl_getinfo($ch, CURLINFO_HTTP_CODE) === 200;
    if (!$ok) {
        error_log('market: ' . $url . ' ' . (curl_error($ch) ?: 'HTTP ' . curl_getinfo($ch, CURLINFO_HTTP_CODE)));
    }
    curl_close($ch);
    return $ok ? $body : null;
}

/** Bản lưu kèm trong mã nguồn. Trên máy chủ, thư mục public/ được đưa ra gốc web */
function ytcMarketSeed(string $file): array {
    foreach (['/market/', '/public/market/'] as $dir) {
        $path = dirname(__DIR__) . $dir . $file;
        if (is_file($path)) {
            $seed = json_decode((string)file_get_contents($path), true);
            return is_array($seed) ? $seed : [];
        }
    }
    return [];
}

/**
 * Trả lời ngay từ dữ liệu đã lưu, sau đó mới hỏi nguồn, để không ai phải chờ trang nguồn.
 * @param callable $body    nhận trạng thái đệm, trả mảng để gửi đi
 * @param callable $refresh nhận trạng thái đệm và thời điểm, trả trạng thái mới có checked_at
 */
function ytcMarketServe(string $cacheName, int $checkEvery, callable $body, callable $refresh): void {
    ytcSendSecurityHeaders();
    ytcApplyCors(['GET', 'OPTIONS']);
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
        ytcJsonError(405, 'Method not allowed');
        return;
    }
    $cacheFile = ytcGetStorageDir('market') . '/' . $cacheName . '.json';
    $readState = function () use ($cacheFile): array {
        $s = is_file($cacheFile) ? json_decode((string)@file_get_contents($cacheFile), true) : null;
        return is_array($s) ? $s : [];
    };
    $state = $readState();
    $json = json_encode($body($state), JSON_UNESCAPED_SLASHES);
    header('Cache-Control: public, max-age=600');
    if (time() - (int)($state['checked_at'] ?? 0) < $checkEvery) {
        echo $json;
        return;
    }

    ignore_user_abort(true);
    if (function_exists('fastcgi_finish_request')) {
        echo $json;
        fastcgi_finish_request();
    } elseif (function_exists('litespeed_finish_request')) {
        echo $json;
        litespeed_finish_request();
    } else {
        header('Connection: close');
        header('Content-Length: ' . strlen($json));
        echo $json;
        while (ob_get_level() > 0) {
            ob_end_flush();
        }
        flush();
    }

    $lock = @fopen($cacheFile . '.lock', 'c');
    if (!$lock || !flock($lock, LOCK_EX | LOCK_NB)) {
        return;
    }
    $state = $readState();
    if (time() - (int)($state['checked_at'] ?? 0) >= $checkEvery) {
        @set_time_limit(90);
        $tmp = $cacheFile . '.tmp';
        if (@file_put_contents($tmp, json_encode($refresh($state, time()), JSON_UNESCAPED_SLASHES)) !== false) {
            @rename($tmp, $cacheFile);
        }
    }
    flock($lock, LOCK_UN);
}
