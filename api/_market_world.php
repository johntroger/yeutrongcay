<?php
/**
 * Đọc bảng giá hàng tháng "Pink Sheet" của Ngân hàng Thế giới (giấy phép CC BY 4.0).
 * Nguồn là file Excel, mỗi hàng một tháng, mỗi cột một mặt hàng.
 */

const YTC_WORLD_PAGE = 'https://www.worldbank.org/en/research/commodity-markets';
/** File của năm 2026, dùng khi không mở được trang trên. Đường dẫn đổi mỗi năm, nội dung cập nhật hằng tháng */
const YTC_WORLD_FILE = 'https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Historical-Data-Monthly.xlsx';
const YTC_WORLD_MONTHS = 60;
/** Mã dùng trên website => [tên cột, đơn vị] trong file nguồn. Sai đơn vị thì bỏ cột đó */
const YTC_WORLD_SERIES = [
    'coffee-robusta' => ['Coffee, Robusta', '($/kg)'],
    'coffee-arabica' => ['Coffee, Arabica', '($/kg)'],
    'rice-vn5' => ['Rice, Viet Namese 5%', '($/mt)'],
    'rice-thai5' => ['Rice, Thai 5%', '($/mt)'],
    'rubber-tsr20' => ['Rubber, TSR20', '($/kg)'],
    'rubber-rss3' => ['Rubber, RSS3', '($/kg)'],
    'cocoa' => ['Cocoa', '($/kg)'],
    'maize' => ['Maize', '($/mt)'],
    'soybeans' => ['Soybeans', '($/mt)'],
    'sugar' => ['Sugar, world', '($/kg)'],
    'urea' => ['Urea', '($/mt)'],
    'dap' => ['DAP', '($/mt)'],
    'kcl' => ['Potassium chloride', '($/mt)'],
    'tsp' => ['TSP', '($/mt)'],
];

function ytcWorldText(string $xml): string {
    preg_match_all('#<t\b[^>]*>(.*?)</t>#s', $xml, $m);
    $text = html_entity_decode(implode('', $m[1]), ENT_QUOTES | ENT_XML1, 'UTF-8');
    return trim((string)preg_replace('/\s*\*+$/', '', trim($text)));
}

/** @return array{updated:string, months:string[], series:array<string, array<int, float|null>>}|null */
function ytcWorldParse(string $xlsxFile): ?array {
    if (!class_exists('ZipArchive')) {
        error_log('market_world: thiếu ZipArchive');
        return null;
    }
    $zip = new ZipArchive();
    if ($zip->open($xlsxFile) !== true) {
        return null;
    }
    $read = function (string $name) use ($zip): string {
        $stat = $zip->statName($name);
        return $stat && $stat['size'] < 20000000 ? (string)$zip->getFromName($name) : '';
    };
    // Tìm đúng trang tính "Monthly Prices", vì thứ tự trang có lúc thay đổi
    $sheet = '';
    if (preg_match('#<sheet\b[^>]*name="Monthly Prices"[^>]*r:id="([^"]+)"#', $read('xl/workbook.xml'), $m)
        && preg_match('#<Relationship\b(?=[^>]*Id="' . preg_quote($m[1], '#') . '")[^>]*Target="(?:/xl/)?(worksheets/[a-z0-9]+\.xml)"#i', $read('xl/_rels/workbook.xml.rels'), $t)) {
        $sheet = $read('xl/' . $t[1]);
    }
    preg_match_all('#<si>(.*?)</si>#s', $read('xl/sharedStrings.xml'), $si);
    $zip->close();
    $strings = array_map('ytcWorldText', $si[1]);

    $updated = null;
    $columns = [];
    $names = [];
    $months = [];
    $offset = 0;
    while (preg_match('#<row\b[^>]*>(.*?)</row>#s', $sheet, $row, PREG_OFFSET_CAPTURE, $offset)) {
        $offset = $row[0][1] + strlen($row[0][0]);
        preg_match_all('#<c r="([A-Z]+)\d+"([^>]*)>(.*?)</c>#s', preg_replace('#<c\b[^>]*/>#', '', $row[1][0]), $cells, PREG_SET_ORDER);
        $c = [];
        foreach ($cells as $cell) {
            if (strpos($cell[2], 't="inlineStr"') !== false) {
                $c[$cell[1]] = ytcWorldText($cell[3]);
            } elseif (preg_match('#<v>(.*?)</v>#s', $cell[3], $v)) {
                $c[$cell[1]] = strpos($cell[2], 't="s"') !== false ? ($strings[(int)$v[1]] ?? '') : $v[1];
            }
        }
        $first = $c['A'] ?? '';
        if (preg_match('/^(\d{4})M(\d{2})$/', $first, $d)) {
            if (!$columns) {
                return null;
            }
            $values = [];
            foreach ($columns as $key => $col) {
                $n = $c[$col] ?? '';
                $values[$key] = is_numeric($n) && $n > 0 ? round((float)$n, 2) : null;
            }
            $months["{$d[1]}-{$d[2]}"] = $values;
        } elseif (preg_match('/^Updated on (.+)$/', $first, $u) && strtotime($u[1])) {
            $updated = date('Y-m-d', strtotime($u[1]));
        } elseif (in_array('Coffee, Robusta', $c, true)) {
            $names = $c;
        } elseif ($names && !$columns) {
            foreach (YTC_WORLD_SERIES as $key => [$name, $unit]) {
                $col = array_search($name, $names, true);
                if ($col !== false && ($c[$col] ?? '') === $unit) {
                    $columns[$key] = $col;
                }
            }
        }
    }
    ksort($months);
    $months = array_slice($months, -YTC_WORLD_MONTHS, null, true);
    if ($updated === null || count($months) < YTC_WORLD_MONTHS || count($columns) < count(YTC_WORLD_SERIES) - 3) {
        return null;
    }
    $series = [];
    foreach (array_keys($columns) as $key) {
        $series[$key] = array_column($months, $key);
    }
    return ['updated' => $updated, 'months' => array_keys($months), 'series' => $series];
}

/** @return array trạng thái đệm mới: data, checked_at, ok_at */
function ytcWorldRefresh(array $current, array $state, callable $download, int $now, string $dir): array {
    $state['checked_at'] = $now;
    $page = $download(YTC_WORLD_PAGE);
    $found = preg_match('#https://thedocs\.worldbank\.org/[A-Za-z0-9/_.-]+/CMO-Historical-Data-Monthly\.xlsx#', (string)$page, $m);
    $xlsx = $download($found ? $m[0] : YTC_WORLD_FILE);
    if ($xlsx === null) {
        return $state;
    }
    $file = tempnam($dir, 'wb');
    file_put_contents($file, $xlsx);
    $data = ytcWorldParse($file);
    @unlink($file);
    if ($data && $data['updated'] >= ($current['updated'] ?? '')) {
        $state['data'] = $data;
        $state['ok_at'] = $now;
    }
    return $state;
}
