<?php
require dirname(__DIR__, 2) . '/api/_market.php';
require dirname(__DIR__, 2) . '/api/_market_world.php';

function same($expected, $actual, string $what): void {
    if ($expected !== $actual) {
        echo "FAIL {$what}\nexpected " . json_encode($expected) . "\nactual   " . json_encode($actual) . "\n";
        exit(1);
    }
}

// Cùng cấu trúc với bản tin 22/12/2026
$row = fn(...$c) => '<tr>' . implode('', array_map(fn($x) => "<td style=\"width:1pt;\"><p><span>{$x}</span></p></td>", $c)) . '</tr>';
$html = '<table><tbody>'
    . $row('<strong>Tiêu&nbsp;</strong>') . $row('Tỉnh/huyện&nbsp;', 'Giá thu mua')
    . $row('Đắk Lắk', '132.000&nbsp;', '-') . $row('Gia Lai', '130.500', '+500') . $row('Bà Rịa – Vũng Tàu', '131.500')
    . $row('Cà phê', '&nbsp;') . $row('Cà phê nhân xô', 'Giá trung bình')
    . $row('Đắk Lăk', '72.600', '+300') . $row('Đắk Nông (tỉnh Lâm Đồng)', '72.100')
    . $row('Tỷ giá USD/VND', '25,890') . $row('Giá điều tươi', 'Giá') . $row('Gia Lai', '25.000 – 30.000')
    . '</tbody></table><table>'
    . $row('Sầu Thái loại A – ĐBSCL&nbsp;', '83.00 - 98.000') . $row('Sầu Thái loại B – ĐBSCL&nbsp;', '104.000 - 115.000')
    . $row('Sầu riêng Ri6 loại C – ĐBSCL', 'Thương lượng') . '</table>';
$prices = ytcMarketParseBulletin($html);
same([
    'pepper-daklak' => [132000, 132000], 'pepper-gialai' => [130500, 130500], 'pepper-baria' => [131500, 131500],
    'coffee-daklak' => [72600, 72600], 'coffee-daknong' => [72100, 72100], 'durian-thai-b-mekong' => [104000, 115000],
], $prices, 'bulletin');

same('2026-12-22', ytcMarketTitleDate('Bảng giá nông sản ngày 22&#x002F;12&#x002F;2026'), 'title');
same('2026-12-09', ytcMarketTitleDate('Bàng giá nông sản 09/12/2026'), 'title typo');
same(null, ytcMarketTitleDate('Bảng giá nông sản ngày 32/12/2026'), 'bad date');
same(null, ytcMarketTitleDate('Giá xăng dầu 22/12/2026'), 'other news');
same(null, ytcMarketRange('115.000 - 104.000'), 'reversed');

$base = YTC_MARKET_HOST . YTC_MARKET_PATH;
$item = fn($title, $link) => "<item><title>{$title}</title><link>{$link}</link></item>";
$feed = '<rss>' . $item('Bảng giá nông sản ngày 23/12/2026', $base . 'gia-23.html')
    . $item('Bảng giá nông sản ngày 22/12/2026', $base . 'gia-22.html')
    . $item('Bảng giá nông sản ngày 21/12/2026', 'https://example.com/gia-21.html')
    . $item('Bảng giá nông sản ngày 30/12/2026', $base . 'gia-30.html') . '</rss>';
$seed = [['date' => '2026-12-22', 'path' => 'gia-22.html', 'prices' => ['pepper-daklak' => [13200, 13200], 'coffee-daklak' => [72300, 72300]]]];
$asked = [];
$fetch = function ($path) use (&$asked, $feed, $html) {
    $asked[] = $path;
    return $path === YTC_MARKET_RSS ? $feed : $html;
};
$now = strtotime('2026-12-23T04:00:00Z');
$state = ytcMarketRefresh($seed, [], $fetch, $now);
same([YTC_MARKET_RSS, YTC_MARKET_PATH . 'gia-23.html'], $asked, 'only the new bulletin on the source host is fetched');
same(['2026-12-23'], array_column($state['days'], 'date'), 'one new day');
same(false, isset($state['days'][0]['prices']['pepper-daklak']), 'outlier dropped');
same([72600, 72600], $state['days'][0]['prices']['coffee-daklak'], 'normal move kept');
same(2, count(ytcMarketMerge($seed, $state['days'])), 'merged');

$down = ytcMarketRefresh($seed, $state, fn() => null, $now + 9000);
same($state['days'], $down['days'], 'source down keeps saved days');
same([$now, $now + 9000], [$down['ok_at'], $down['checked_at']], 'source down is not recorded as a success');
$broken = [];
for ($i = 0; $i < 5; $i++) {
    $broken = ytcMarketRefresh($seed, $broken, fn($p) => $p === YTC_MARKET_RSS ? $feed : '<p>empty</p>', $now);
}
same(3, $broken['tries']['gia-23.html'], 'a broken bulletin is tried three times at most');

// File Excel tối giản cùng cấu trúc với bảng giá của Ngân hàng Thế giới
if (class_exists('ZipArchive')) {
    $make = function (string $updated, string $ureaUnit = '($/mt)'): string {
        $cols = range('B', 'O');
        $cell = fn($ref, $v) => is_string($v) ? "<c r=\"{$ref}\" t=\"inlineStr\"><is><t>{$v}</t></is></c>" : "<c r=\"{$ref}\"><v>{$v}</v></c>";
        $line = function (int $n, string $a, array $vals) use ($cols, $cell): string {
            $out = "<row r=\"{$n}\">" . ($a === '' ? "<c r=\"A{$n}\" s=\"1\"/>" : $cell("A{$n}", $a));
            foreach ($vals as $i => $v) {
                $out .= $cell($cols[$i] . $n, $v);
            }
            return $out . '</row>';
        };
        $names = $units = [];
        foreach (YTC_WORLD_SERIES as $key => [$name, $unit]) {
            $names[] = $name . ($name === 'Urea' ? ' **' : '');
            $units[] = $key === 'urea' ? $ureaUnit : $unit;
        }
        $xml = $line(1, 'World Bank Commodity Price Data', []) . $line(4, $updated, []) . $line(5, '', $names) . $line(6, '', $units);
        for ($i = 0; $i < 70; $i++) {
            $vals = array_map(fn($k) => $k + 1 + $i / 100, range(0, 13));
            if ($i === 69) {
                $vals[0] = '…';
            }
            $xml .= $line(7 + $i, sprintf('%dM%02d', 2021 + intdiv($i, 12), $i % 12 + 1), $vals);
        }
        $file = tempnam(sys_get_temp_dir(), 'ytc');
        $zip = new ZipArchive();
        $zip->open($file, ZipArchive::OVERWRITE);
        $zip->addFromString('xl/workbook.xml', '<sheets><sheet name="AFOSHEET" sheetId="1" r:id="rId9"/><sheet name="Monthly Prices" sheetId="2" r:id="rId2"/></sheets>');
        $zip->addFromString('xl/_rels/workbook.xml.rels', '<Relationship Id="rId9" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Target="worksheets/sheet7.xml"/>');
        $zip->addFromString('xl/worksheets/sheet7.xml', "<sheetData>{$xml}</sheetData>");
        $zip->close();
        $bytes = file_get_contents($file);
        unlink($file);
        return $bytes;
    };
    $link = 'https://thedocs.worldbank.org/en/doc/abc-123/related/CMO-Historical-Data-Monthly.xlsx';
    $serve = fn(string $xlsx, string $href) => fn(string $url) => $url === YTC_WORLD_PAGE ? "<a href=\"{$href}\">Monthly</a>" : ($url === $link ? $xlsx : null);
    $old = ['updated' => '2026-10-02', 'months' => [], 'series' => []];
    $w = ytcWorldRefresh($old, [], $serve($make('Updated on November 03, 2026'), $link), $now, sys_get_temp_dir());
    same('2026-11-03', $w['data']['updated'], 'world date');
    same([60, '2021-11', '2026-10'], [count($w['data']['months']), $w['data']['months'][0], $w['data']['months'][59]], 'world months');
    same([null, 1.68], [$w['data']['series']['coffee-robusta'][59], $w['data']['series']['coffee-robusta'][58]], 'world missing value');
    same(11.69, $w['data']['series']['urea'][59], 'world urea');
    same(false, isset(ytcWorldRefresh($w['data'], [], $serve($make('Updated on October 02, 2026'), $link), $now, sys_get_temp_dir())['data']), 'older edition ignored');
    same(false, isset(ytcWorldRefresh($old, [], $serve($make('Updated on November 03, 2026', '($/lb)'), $link), $now, sys_get_temp_dir())['data']['series']['urea']), 'changed unit is dropped');
    same(['checked_at' => $now], ytcWorldRefresh($old, [], $serve('not a zip', $link), $now, sys_get_temp_dir()), 'broken file');
    same(['checked_at' => $now], ytcWorldRefresh($old, [], $serve('', 'https://evil.example/CMO-Historical-Data-Monthly.xlsx'), $now, sys_get_temp_dir()), 'foreign link ignored');
}
echo "ok\n";
