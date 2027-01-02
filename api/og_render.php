<?php
/**
 * SERVER-SIDE OPEN GRAPH RENDERER CHO BOT MẠNG XÃ HỘI
 * Hệ thống: Yêu Trồng Cây (yeutrongcay.com)
 * 
 * Tính năng:
 * - Trả về đầy đủ thẻ OpenGraph (og:title, og:description, og:image 1200x630) cho Facebook, Zalo, Twitter
 * - Chống LiteSpeed Cache nhầm lẫn bằng header Vary: User-Agent
 * - Tự động phát hiện chi tiết loài cây qua slug
 */

header('Content-Type: text/html; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Vary: User-Agent');
header('X-LiteSpeed-Cache-Control: no-cache');
header('Cache-Control: public, max-age=3600');

require_once __DIR__ . '/url_helper.php';

$baseUrl = 'https://yeutrongcay.com';
$slug = isset($_GET['slug']) ? preg_replace('/[^a-z0-9\-]/', '', strtolower($_GET['slug'])) : '';
$route = isset($_GET['route']) ? trim(preg_replace('/[^a-z0-9\-\/]/', '', strtolower($_GET['route'])), '/') : '';
$rawLang = isset($_GET['lang']) ? strtolower(trim($_GET['lang'])) : '';
if ($rawLang === '' && preg_match('#^(en|zh)(?:/(.*))?$#', $route, $m)) {
    $rawLang = $m[1];
    $route = isset($m[2]) ? trim($m[2], '/') : '';
}
$lang = in_array($rawLang, ['en', 'zh'], true) ? $rawLang : 'vi';
$htmlLang = $lang === 'zh' ? 'zh-CN' : $lang;
$ogLocale = $lang === 'zh' ? 'zh_CN' : ($lang === 'en' ? 'en_US' : 'vi_VN');
$siteName = $lang === 'zh' ? 'YeuTrongCay' : ($lang === 'en' ? 'Yeu Trong Cay' : 'Yêu Trồng Cây');
$localePrefix = $lang === 'vi' ? '' : "/{$lang}";

// Đường dẫn cũ mà giao diện chuyển hướng về trang chính
$routeAliases = [
    'agritech' => 'san-agritech',
    'cong-ty-agritech' => 'san-agritech',
    'tin-agritech' => 'tin-nong-nghiep-cnc',
    'tin-tuc-agritech' => 'tin-nong-nghiep-cnc',
    'tin-tuc-nong-nghiep-cnc' => 'tin-nong-nghiep-cnc',
    'bac-si-cay' => 'bac-si-cay-trong',
    'benh-cay' => 'bac-si-cay-trong',
    'bac-si-cay-trong/phong-kham-ai' => 'bac-si-cay-trong',
    'danh-muc-duoc-lieu-2026-2030' => 'duoc-lieu-trong-diem-2026-2030',
];
$route = $routeAliases[$route] ?? $route;

$monetizationItem = null;
$notFound = false;
if (!empty($route)) {
    $metaFile = __DIR__ . '/monetization_metadata.json';
    if (file_exists($metaFile)) {
        $metaData = json_decode(file_get_contents($metaFile), true);
        if (!empty($metaData['articles'][$route])) {
            $monetizationItem = $metaData['articles'][$route];
        } elseif (!empty($metaData['categories'][$route])) {
            $monetizationItem = $metaData['categories'][$route];
        }
    }
    if (!$monetizationItem) {
        $bdsMetaFile = __DIR__ . '/bds_metadata.json';
        if (file_exists($bdsMetaFile)) {
            $bdsData = json_decode(file_get_contents($bdsMetaFile), true);
            if (!empty($bdsData[$route])) {
                $monetizationItem = $bdsData[$route];
            }
        }
    }
    if (!$monetizationItem) {
        $agritechMetaFile = __DIR__ . '/agritech_metadata.json';
        if (file_exists($agritechMetaFile)) {
            $agritechData = json_decode(file_get_contents($agritechMetaFile), true);
            if (!empty($agritechData[$route])) {
                $monetizationItem = $agritechData[$route];
            }
        }
    }
    if (!$monetizationItem) {
        $agritechNewsMetaFile = __DIR__ . '/agritech_news_metadata.json';
        if (file_exists($agritechNewsMetaFile)) {
            $agritechNewsData = json_decode(file_get_contents($agritechNewsMetaFile), true);
            $newsRouteKey = in_array($route, ['tin-agritech', 'tin-tuc-agritech', 'tin-tuc-nong-nghiep-cnc'], true)
                ? 'tin-nong-nghiep-cnc'
                : $route;
            if (!empty($agritechNewsData[$newsRouteKey])) {
                $monetizationItem = $agritechNewsData[$newsRouteKey];
            }
        }
    }
    if (!$monetizationItem) {
        $clinicMetaFile = __DIR__ . '/clinic_diseases_metadata.json';
        if (file_exists($clinicMetaFile)) {
            $clinicData = json_decode(file_get_contents($clinicMetaFile), true);
            $clinicRouteKey = preg_replace('#^benh-cay/#', 'bac-si-cay-trong/', $route);
            if (!empty($clinicData[$clinicRouteKey])) {
                $monetizationItem = $clinicData[$clinicRouteKey];
                $route = $clinicRouteKey;
            }
        }
    }
}

$plant = null;

// 1. Tra cứu thông tin từ MySQL nếu có
$dbFile = __DIR__ . '/db.php';
if (file_exists($dbFile) && !empty($slug)) {
    require_once $dbFile;
    if (function_exists('getDbConnection')) {
        $pdo = getDbConnection();
        if ($pdo) {
            try {
                $stmt = $pdo->prepare("SELECT * FROM plants WHERE slug = :slug LIMIT 1");
                $stmt->execute([':slug' => $slug]);
                $plant = $stmt->fetch();
            } catch (\Throwable $e) {}
        }
    }
}

// 2. Fallback tra cứu từ plants_data.json
if (!$plant && !empty($slug)) {
    $jsonFile = __DIR__ . '/plants_data.json';
    if (file_exists($jsonFile)) {
        $plants = json_decode(file_get_contents($jsonFile), true);
        if (is_array($plants)) {
            foreach ($plants as $p) {
                if (!empty($p['slug']) && $p['slug'] === $slug) {
                    $plant = $p;
                    break;
                }
            }
        }
    }
}

// 3. Chuẩn bị tiêu đề, mô tả và ảnh cho thẻ OpenGraph
if ($route === 'about' || $route === 'gioi-thieu' || $route === 've-chung-toi') {
    // Giữ khớp với ABOUT_SEO trong src/data/aboutContent.ts
    $route = 'about';
    [$pageTitle, $cleanDesc] = [
        'vi' => ['Giới Thiệu Yêu Trồng Cây: Tra Cứu Cây, Giá Nông Sản, Mô Phỏng Vụ Mùa', 'Yêu Trồng Cây giúp người Việt trồng cây có căn cứ: bách khoa cây trồng, lịch nông vụ, giá nông sản và công cụ tính lãi lỗ. Xem ai đứng sau và số liệu lấy từ đâu.'],
        'en' => ['About Yeu Trong Cay: Plant Guides, Farm Prices and Crop Simulators', 'Yeu Trong Cay helps people in Vietnam grow with evidence: plant profiles, a sowing calendar, farm prices and profit calculators. See who runs it and where the data comes from.'],
        'zh' => ['关于 YeuTrongCay：植物百科、农产品价格与种植模拟', 'YeuTrongCay 帮助越南种植者有据可依：植物百科、农事历、农产品价格与盈亏测算工具。了解网站由谁运营、数据来自哪里。'],
    ][$lang];
    $pageUrl = "{$baseUrl}{$localePrefix}/about";
    $ogImageUrl = "{$baseUrl}/yeutrongcay-nong-nghiep-so.jpg";
} elseif ($route === 'duoc-lieu-trong-diem-2026-2030') {
    // Giữ khớp với PRIORITY_MEDICINAL_SEO trong src/data/priorityMedicinalPlants.ts
    $priorityMedicinalSeo = [
        'vi' => ['Danh Mục 100 Cây Dược Liệu Trọng Điểm 2026-2030 (QĐ 4009/QĐ-BYT) | Yêu Trồng Cây', 'Tra cứu đầy đủ 100 cây dược liệu có giá trị y tế và kinh tế cao để tập trung phát triển giai đoạn 2026-2030 theo Quyết định 4009/QĐ-BYT ngày 23/12/2026 của Bộ Y tế, kèm tên khoa học, họ thực vật và liên kết hồ sơ trồng trọt.'],
        'en' => ['100 Priority Medicinal Plants of Vietnam 2026-2030 (Decision 4009/QD-BYT) | Yeu Trong Cay', 'Complete searchable directory of 100 high-value medicinal and economic plants prioritized for 2026-2030 under Vietnam Ministry of Health Decision 4009/QD-BYT (Dec 23, 2026), with scientific names, botanical families, and cultivation profiles.'],
        'zh' => ['越南2026-2030年100种重点药用植物名录（第4009/QD-BYT号决定）| YeuTrongCay', '完整检索越南卫生部2026年12月23日第4009/QD-BYT号决定发布的2026-2030年100种高医疗与经济价值重点药用植物名录，附拉丁学名、植物科属及栽培档案链接。'],
    ];
    [$pageTitle, $cleanDesc] = $priorityMedicinalSeo[$lang];
    $pageUrl = "{$baseUrl}{$localePrefix}/duoc-lieu-trong-diem-2026-2030";
    $ogImageUrl = "{$baseUrl}/yeutrongcay-nong-nghiep-so.jpg";
} elseif ($route === 'lich-nong-vu') {
    // Giữ khớp với CALENDAR_SEO trong src/data/cropCalendarContent.ts
    $calendarSeo = [
        'vi' => ['Lịch Nông Vụ 12 Tháng 3 Miền: Tháng Này Trồng Cây Gì? | Yêu Trồng Cây', 'Tra tháng này nên gieo cây gì ở miền Bắc, Trung, Nam: 36 loại rau, củ, quả, hoa trồng chậu, ngày thu hoạch, việc cần làm, tiết khí và cách tính ngược cho kịp Tết.'],
        'en' => ['Vietnam Planting Calendar: What to Sow Each Month by Region | Yeu Trong Cay', 'See what to sow this month in Northern, Central and Southern Vietnam: 36 container crops, harvest dates, monthly tasks, solar terms and a countdown planner for Tet.'],
        'zh' => ['越南三地12个月种植日历：本月种什么？ | YeuTrongCay', '查询越南北部、中部、南部本月适合播种的作物：36种盆栽蔬果花卉、收获日期、每月农事、节气，以及春节倒推计划。'],
    ];
    [$pageTitle, $cleanDesc] = $calendarSeo[$lang];
    $pageUrl = "{$baseUrl}{$localePrefix}/lich-nong-vu";
    $ogImageUrl = "{$baseUrl}/yeutrongcay-nong-nghiep-so.jpg";
} elseif (in_array($route, ['thi-truong', 'thi-truong/gia-the-gioi', 'thi-truong/gia-phan-bon', 'thi-truong/canh-bao-du-cung', 'mo-phong', 'mo-phong/cung-cau-gia', 'mo-phong/thoi-tiet-nang-suat', 'mo-phong/bao-hiem-nong-nghiep', 'mo-phong/da-dang-hoa-rai-vu'], true)) {
    // Giữ khớp với các hằng *_SEO trong src/data/marketContent.ts , src/data/marketInputs.ts, src/data/breakEvenContent.ts, src/data/supplyDemandContent.ts, src/data/weatherYieldContent.ts, src/data/insuranceContent.ts và src/data/diversifyContent.ts
    $marketSeo = [
        'thi-truong' => [
            'vi' => ['Giá Nông Sản Hôm Nay: Cà Phê, Hồ Tiêu, Sầu Riêng | Yêu Trồng Cây', 'Xem giá cà phê, hồ tiêu, sầu riêng theo từng vùng, mức tăng giảm so với bản tin trước và một tháng trước, kèm nguồn Sở Công Thương Đắk Lắk cho từng ngày.'],
            'en' => ['Vietnam Farm Prices Today: Coffee, Pepper, Durian | Yeu Trong Cay', 'Coffee, black pepper and durian prices by region in Vietnam, with changes since the last bulletin and the last month, each linked to its official source.'],
            'zh' => ['越南今日农产品价格：咖啡、胡椒、榴莲 | YeuTrongCay', '按产区查看越南咖啡、胡椒和榴莲价格，以及与上期公告和一个月前相比的涨跌，每个日期均附官方来源链接。'],
        ],
        'thi-truong/gia-the-gioi' => [
            'vi' => ['Giá Nông Sản Thế Giới: Cà Phê, Gạo, Cao Su, Ca Cao | Yêu Trồng Cây', 'Giá thế giới theo tháng của cà phê, gạo, cao su, ca cao, ngô, đậu tương và đường trong 5 năm, lấy từ Ngân hàng Thế giới, kèm cách đọc cho nhà vườn.'],
            'en' => ['World Crop Prices: Coffee, Rice, Rubber, Cocoa | Yeu Trong Cay', 'Five years of monthly world prices for coffee, rice, rubber, cocoa, maize, soybeans and sugar from the World Bank, with notes on how growers can use them.'],
            'zh' => ['国际农产品价格：咖啡、大米、橡胶、可可 | YeuTrongCay', '世界银行发布的咖啡、大米、橡胶、可可、玉米、大豆和食糖近五年月度国际价格，并说明种植者如何参考。'],
        ],
        'thi-truong/gia-phan-bon' => [
            'vi' => ['Giá Phân Bón: Urê, DAP, Kali và Cách So Giá Đại Lý | Yêu Trồng Cây', 'Nhập giá đại lý báo để biết đắt hay rẻ so với mức tham khảo, tính một bao NPK đáng giá bao nhiêu và xem giá urê, DAP, kali thế giới 5 năm qua.'],
            'en' => ['Fertilizer Prices in Vietnam: Urea, DAP, Potash | Yeu Trong Cay', 'Check a dealer quote against dated reference prices in Vietnam, work out what a bag of NPK is worth, and follow five years of world urea, DAP and potash prices.'],
            'zh' => ['越南化肥价格：尿素、磷酸二铵、钾肥 | YeuTrongCay', '将经销商报价与注明日期的参考价对比，估算一袋NPK的价值，并查看近五年尿素、磷酸二铵和钾肥的国际价格。'],
        ],
        'thi-truong/canh-bao-du-cung' => [
            'vi' => ['Cảnh Báo Dư Cung Nông Sản: Cây Nào Dễ Mất Giá? | Yêu Trồng Cây', 'Sầu riêng, mít, cam sành, dưa hấu, ớt, dứa từng rớt giá trong năm 2026 vì sao. Trả lời 7 câu hỏi để tự kiểm tra rủi ro trước khi xuống giống.'],
            'en' => ['Crop Oversupply Warnings in Vietnam: What May Lose Value | Yeu Trong Cay', 'Why durian, jackfruit, oranges, watermelon, chili and pineapple prices fell in 2026, plus 7 questions to check your own risk before planting.'],
            'zh' => ['越南农产品供过于求预警：哪些作物易跌价？ | YeuTrongCay', '2026年榴莲、菠萝蜜、橙子、西瓜、辣椒和菠萝为何跌价，并用7个问题在种植前自查风险。'],
        ],
        'mo-phong' => [
            'vi' => ['Tính Chi Phí và Giá Hòa Vốn Cho Vụ Mùa | Yêu Trồng Cây', 'Nhập chi phí, sản lượng và giá để biết bán bao nhiêu thì hòa vốn, và lãi lỗ ra sao khi được mùa mất giá hoặc được giá mất mùa. Có số mẫu cà phê, hồ tiêu, sầu riêng, lúa.'],
            'en' => ['Farm Break-Even Calculator for Vietnam Crops | Yeu Trong Cay', 'Enter costs, harvest and price to see your break-even price and what happens to profit when yields or prices move. Sample figures for coffee, pepper, durian and rice.'],
            'zh' => ['越南农作物成本与保本价计算 | YeuTrongCay', '输入成本、产量和价格，即可得出保本价，并查看产量或价格变动时的盈亏。附咖啡、胡椒、榴莲和水稻参考数据。'],
        ],
        'mo-phong/cung-cau-gia' => [
            'vi' => ['Mô Phỏng Cung Cầu và Giá Nông Sản | Yêu Trồng Cây', 'Nếu nhiều người cùng trồng, đến lúc thu hoạch giá còn bao nhiêu? Thử với sầu riêng, cà phê, hồ tiêu hoặc cây của bạn, rồi so với giá hòa vốn.'],
            'en' => ['Crop Supply, Demand and Price Simulator | Yeu Trong Cay', 'If many growers plant the same crop, what will the price be at harvest? Try durian, coffee, pepper or your own crop and compare it with your break-even price.'],
            'zh' => ['农产品供需与价格模拟 | YeuTrongCay', '如果大家都种同一种作物，收获时价格还剩多少？可用榴莲、咖啡、胡椒或自己的作物测试，并与保本价比较。'],
        ],
        'mo-phong/thoi-tiet-nang-suat' => [
            'vi' => ['Mô Phỏng Thời Tiết và Năng Suất Cây Trồng | Yêu Trồng Cây', 'Hạn, mặn, nắng nóng làm mất bao nhiêu sản lượng thì vụ này lỗ? Thử với cà phê, hồ tiêu, sầu riêng, lúa, kèm nhận định mùa khô 2026-2027.'],
            'en' => ['Weather and Crop Yield Simulator for Vietnam | Yeu Trong Cay', 'How much harvest can you lose to drought, salinity or heat before the season makes a loss? Try coffee, pepper, durian or rice, with the 2026-2027 dry season outlook.'],
            'zh' => ['天气与作物产量模拟 | YeuTrongCay', '干旱、咸潮、高温造成多少减产，这一季就会亏损？可用咖啡、胡椒、榴莲和水稻测试，并附2026-2027年旱季展望。'],
        ],
        'mo-phong/bao-hiem-nong-nghiep' => [
            'vi' => ['Có Nên Mua Bảo Hiểm Nông Nghiệp? Tính Thử | Yêu Trồng Cây', 'Nhập phí, số tiền bảo hiểm và mức hỗ trợ để biết năm mất mùa nhận lại bao nhiêu và mấy năm thì đủ phí. Có mức hỗ trợ mới tới 95% từ 20/10/2026.'],
            'en' => ['Is Crop Insurance Worth It in Vietnam? Simulator | Yeu Trong Cay', 'Enter the premium, sum insured and state support to see what you get back in a bad year and when the premium pays off. Includes the new support of up to 95%.'],
            'zh' => ['越南农业保险值不值得买？模拟测算 | YeuTrongCay', '输入保费、保额和补贴比例，即可看出歉收年能拿回多少、几年能回本。含2026年10月20日起最高95%的保费补贴。'],
        ],
        'mo-phong/da-dang-hoa-rai-vu' => [
            'vi' => ['Trồng Xen, Rải Vụ Có Lợi Hơn Không? Tính Thử | Yêu Trồng Cây', 'So sánh trồng một cây với chia đất cho hai cây khi giá rớt, và tính xem để một phần sang trái vụ được thêm bao nhiêu. Có số mẫu cà phê, hồ tiêu, sầu riêng, lúa.'],
            'en' => ['Crop Diversification and Off-Season Simulator | Yeu Trong Cay', 'Compare one crop with two when prices fall, and see what you gain by moving part of the harvest off-season. Sample figures for coffee, pepper, durian and rice.'],
            'zh' => ['多种作物与错峰上市模拟 | YeuTrongCay', '比较价格下跌时种一种与两种作物的盈亏，并计算把部分产量放到反季节能多赚多少。附咖啡、胡椒、榴莲和水稻参考数据。'],
        ],
    ];
    [$pageTitle, $cleanDesc] = $marketSeo[$route][$lang];
    $pageUrl = "{$baseUrl}{$localePrefix}/{$route}";
    $ogImageUrl = "{$baseUrl}/yeutrongcay-nong-nghiep-so.jpg";
} elseif ($route === 'vuon-cua-toi' || $route === 'khu-vuon-cua-toi') {
    [$pageTitle, $cleanDesc] = [
        'vi' => ['Vườn Của Tôi: lịch tưới, thời tiết và sổ thu hoạch | Yêu Trồng Cây', 'Mỗi ngày biết chậu nào cần tưới, cần bón, thời tiết ra sao và khi nào hái được. Ghi sổ thu hoạch, chi phí và nhật ký ảnh cho vườn ban công, sân thượng.'],
        'en' => ['My Garden: watering plan, weather and harvest log | Yeu Trong Cay', 'See each day which pots need water or feed, the local forecast and when you can harvest. Log harvests, costs and photos for a balcony or rooftop garden.'],
        'zh' => ['我的花园：浇水计划、天气与收获记录 | YeuTrongCay', '每天了解哪些盆栽需要浇水施肥、当地天气以及何时可以采收。为阳台和屋顶花园记录收获、支出和照片。'],
    ][$lang];
    $pageUrl = "{$baseUrl}{$localePrefix}/vuon-cua-toi";
    $ogImageUrl = "{$baseUrl}/yeutrongcay-nong-nghiep-so.jpg";
} elseif (
    $route === 'web3-sandbox' ||
    $route === 'web3' ||
    $route === 'vuon-uom-web3' ||
    $route === 'web3-sandbox/hoc-vien-quiz' ||
    $route === 'web3-sandbox/tram-gas-0d' ||
    $route === 'web3-sandbox/duc-ho-chieu-nft' ||
    $route === 'web3-sandbox/tra-cuu-sha256' ||
    $route === 'web3-sandbox/escrow-doi-cay' ||
    $route === 'web3-sandbox/agri-defi-dao'
) {
    $web3OgMap = [
        'web3-sandbox/hoc-vien-quiz' => [
            'title' => 'Học Viện Web3 & Quiz Chống Lừa Đảo — Hộ Chiếu Cây | Yêu Trồng Cây',
            'desc'  => 'Học Web3 an toàn 0đ tiền thật: lộ trình 6 bước, bài kiểm tra chống lừa đảo Seed Phrase & Mainnet (+15 Trái Tim) và từ điển 12 thuật ngữ nhà vườn.',
        ],
        'web3-sandbox/tram-gas-0d' => [
            'title' => 'Trạm Gas 0đ & Vòi Faucet 5 Mạng Testnet — Hộ Chiếu Cây | Yêu Trồng Cây',
            'desc'  => 'Nhận ETH, BaseETH, tBNB, POL, ArbETH miễn phí 0đ trên 5 mạng Testnet từ Google Cloud, Coinbase, Alchemy, Chainlink và kiểm tra mức gas khả dụng.',
        ],
        'web3-sandbox/duc-ho-chieu-nft' => [
            'title' => 'Đúc Hộ Chiếu Cây Dynamic NFT ERC-721 | Yêu Trồng Cây',
            'desc'  => 'Ký số EIP-191 0đ gas hoặc đúc NFT ERC-721 on-chain cho cây trồng, bản vẽ ban công, sáng chế xanh, bí phương và lô rừng 10.000 m².',
        ],
        'web3-sandbox/tra-cuu-sha256' => [
            'title' => 'Tra Cứu Sổ Cái & Kiểm Chứng SHA-256 (Không Cần Ví) | Yêu Trồng Cây',
            'desc'  => 'Băm ảnh/dữ liệu SHA-256 trực tiếp trên trình duyệt, đo hiệu ứng tuyết lở (Avalanche Effect), tra cứu sổ cái hộ chiếu và gọi RPC ownerOf không cần cài ví.',
        ],
        'web3-sandbox/escrow-doi-cay' => [
            'title' => 'Mô Phỏng Escrow Đổi Cây & Cách Ly 7 Ngày — Hộ Chiếu Cây | Yêu Trồng Cây',
            'desc'  => 'Thực hành hợp đồng thông minh ký quỹ Escrow khi trao đổi cây giống: khóa cọc, checklist cách ly 7 ngày, nghiệm thu hoàn cọc và xử lý tranh chấp rệp sáp.',
        ],
        'web3-sandbox/agri-defi-dao' => [
            'title' => 'Agri-DeFi, Staking Hạt Giống & ReFi DAO — Hộ Chiếu Cây | Yêu Trồng Cây',
            'desc'  => 'Mô phỏng Staking hạt giống APY 12.5%, biểu đồ lãi kép 12 tháng, ước tính bù trừ CO₂ tại 4 khu rừng Việt Nam và biểu quyết 3 đề xuất DAO cộng đồng.',
        ],
    ];
    $pageTitle = $web3OgMap[$route]['title'] ?? 'Phòng Lab Web3 Thực Vật & Hộ Chiếu Cây Trồng Số (100% Testnet) | Yêu Trồng Cây';
    $cleanDesc = $web3OgMap[$route]['desc'] ?? 'Thực hành Web3 an toàn 0đ tiền thật: trắc nghiệm chống lừa đảo, vòi Faucet 5 mạng Testnet, đúc Hộ Chiếu Cây Dynamic NFT ERC-721, tra cứu SHA-256 không cần ví, mô phỏng Escrow 7 ngày và Agri-DeFi ReFi DAO.';
    $canonicalWeb3 = ($route === 'web3' || $route === 'vuon-uom-web3') ? 'web3-sandbox' : $route;
    $pageUrl = "{$baseUrl}{$localePrefix}/{$canonicalWeb3}";
    $ogImageUrl = "{$baseUrl}/yeutrongcay-nong-nghiep-so.jpg";
} elseif (
    $route === 'trao-doi-cay' ||
    $route === 'doi-cay' ||
    $route === 'trao-doi-cay/kham-pha-ban-do' ||
    $route === 'trao-doi-cay/khop-cap-doi-cay' ||
    $route === 'trao-doi-cay/tin-cua-toi' ||
    $route === 'trao-doi-cay/cach-ly-dong-goi'
) {
    // Giữ khớp với SWAP_SEO trong src/data/swapContent.ts
    $swapSeo = [
        'trao-doi-cay' => [
            'vi' => ['Trao Đổi Cây, Tặng Cành Giâm và Hạt Giống Miễn Phí | Yêu Trồng Cây', 'Tặng, đổi hoặc tìm cành giâm, cây con, hạt giống với người trồng cây ở 34 tỉnh, thành phố. Không thu phí, xem được trên bản đồ, liên hệ chỉ hiện khi gửi yêu cầu.'],
            'en' => ['Plant Swap in Vietnam: Free Cuttings, Seedlings and Seeds | Yeu Trong Cay', 'Give away, swap or look for cuttings, seedlings and seeds with growers across Vietnam. No fees, map view, and contacts are shown only after a request.'],
            'zh' => ['越南植物交换：免费赠送插条、幼苗与种子 | YeuTrongCay', '与越南 34 个省市的种植者赠送、交换或求购插条、幼苗和种子。不收费，可在地图上查看，发送申请后才显示联系方式。'],
        ],
        'trao-doi-cay/khop-cap-doi-cay' => [
            'vi' => ['Tìm Người Có Cây Bạn Cần | Trao Đổi Cây | Yêu Trồng Cây', 'Ghi tên cây đang tìm để đối chiếu với các tin tặng và đổi đang mở, xem những tin hợp với cây bạn đã đăng.'],
            'en' => ['Find Who Has the Plant You Want | Plant Swap | Yeu Trong Cay', 'List the plants you want and check them against open giveaways and swaps, and see which posts fit the plants you have listed.'],
            'zh' => ['找到拥有您想要植物的人 | 植物交换 | YeuTrongCay', '写下想找的植物，与当前赠送和交换信息比对，并查看与您已发布植物匹配的信息。'],
        ],
        'trao-doi-cay/tin-cua-toi' => [
            'vi' => ['Tin và Yêu Cầu Của Tôi | Trao Đổi Cây | Yêu Trồng Cây', 'Trả lời người muốn nhận cây, theo dõi yêu cầu đã gửi, sửa hoặc gỡ tin của bạn.'],
            'en' => ['My Listings and Requests | Plant Swap | Yeu Trong Cay', 'Answer people who want your plants, follow your requests, and edit or remove your listings.'],
            'zh' => ['我的信息与申请 | 植物交换 | YeuTrongCay', '回复想要植物的人，跟进您的申请，编辑或移除您的信息。'],
        ],
        'trao-doi-cay/cach-ly-dong-goi' => [
            'vi' => ['Cách Ly Cây Mới, Đóng Gói Gửi Xa, Tra Loài Xâm Hại | Yêu Trồng Cây', 'Sổ nhắc soi sâu bệnh cho cây mới trong 2 đến 3 tuần, cách gói cành giâm, cây con, củ và hạt, cùng danh mục 28 loài thực vật ngoại lai xâm hại áp dụng từ 15/12/2026.'],
            'en' => ['Quarantine New Plants, Pack Them for Post, Check Invasives | Yeu Trong Cay', 'A 2 to 3 week pest check log for new plants, packing steps for cuttings, seedlings, bulbs and seeds, and Vietnam’s list of 28 invasive plants in force since 15 December 2026.'],
            'zh' => ['新植物隔离、邮寄打包与入侵物种查询 | YeuTrongCay', '新植物 2 至 3 周病虫检查记录，插条、幼苗、球根和种子的打包方法，以及 2026 年 12 月 15 日起施行的 28 种外来入侵植物名录。'],
        ],
    ];
    $swapRoute = isset($swapSeo[$route]) ? $route : 'trao-doi-cay';
    [$pageTitle, $cleanDesc] = $swapSeo[$swapRoute][$lang];
    $pageUrl = "{$baseUrl}{$localePrefix}/{$swapRoute}";
    $ogImageUrl = "{$baseUrl}/banner-bg-hero.jpg";

    $offerParam = isset($_GET['offer']) ? preg_replace('/[^a-zA-Z0-9\-_]/', '', trim($_GET['offer'])) : '';
    if (!empty($offerParam) && !preg_match('/^swap-\d{2}$/', $offerParam) && file_exists($dbFile)) {
        require_once $dbFile;
        if (function_exists('getDbConnection')) {
            $pdoSwap = getDbConnection();
            if ($pdoSwap) {
                try {
                    $stmtSwap = $pdoSwap->prepare("SELECT id, plant_name, location_name, description, image_url FROM swap_offers WHERE id = :id AND status = 'visible' LIMIT 1");
                    $stmtSwap->execute([':id' => $offerParam]);
                    $swapRow = $stmtSwap->fetch();
                    if ($swapRow) {
                        // Tin cũ lưu sẵn &amp;, tin mới lưu chữ thường
                        $plain = static fn($v) => htmlspecialchars(html_entity_decode((string)$v, ENT_QUOTES | ENT_HTML5, 'UTF-8'), ENT_QUOTES, 'UTF-8');
                        $brand = ['vi' => 'Trao đổi cây | Yêu Trồng Cây', 'en' => 'Plant swap | Yeu Trong Cay', 'zh' => '植物交换 | YeuTrongCay'][$lang];
                        $pageTitle = $plain($swapRow['plant_name']) . ' (' . $plain($swapRow['location_name']) . ") | {$brand}";
                        $cleanDesc = $plain(mb_substr(html_entity_decode((string)$swapRow['description'], ENT_QUOTES | ENT_HTML5, 'UTF-8'), 0, 220, 'UTF-8'));
                        $pageUrl = "{$baseUrl}{$localePrefix}/trao-doi-cay?offer=" . urlencode($offerParam);
                        $rawImg = trim((string)($swapRow['image_url'] ?? ''));
                        if ($rawImg !== '' && strpos($rawImg, 'photo-1544005313-94ddf0286df2') === false) {
                            $ogImageUrl = preg_match('#^https?://#i', $rawImg)
                                ? htmlspecialchars($rawImg, ENT_QUOTES, 'UTF-8')
                                : htmlspecialchars($baseUrl . '/' . ltrim($rawImg, '/'), ENT_QUOTES, 'UTF-8');
                        } else {
                            $ogImageUrl = "{$baseUrl}/logo.jpg";
                        }
                    }
                } catch (\Throwable $e) {}
            }
        }
    }
} elseif ($monetizationItem) {
    $titleVal = ($lang === 'zh' && !empty($monetizationItem['titleZh'])) ? $monetizationItem['titleZh'] : (($lang !== 'vi' && !empty($monetizationItem['titleEn'])) ? $monetizationItem['titleEn'] : ($monetizationItem['title'] ?? $siteName));
    $descVal = ($lang === 'zh' && !empty($monetizationItem['descriptionZh'])) ? $monetizationItem['descriptionZh'] : (($lang !== 'vi' && !empty($monetizationItem['descriptionEn'])) ? $monetizationItem['descriptionEn'] : ($monetizationItem['description'] ?? ''));
    $pageTitle = htmlspecialchars($titleVal, ENT_QUOTES, 'UTF-8');
    $cleanDesc = htmlspecialchars($descVal, ENT_QUOTES, 'UTF-8');
    $pageUrl = "{$baseUrl}{$localePrefix}/{$route}";
    $rawImage = trim((string)($monetizationItem['image'] ?? ''));
    if ($rawImage === '') {
        $resolvedImage = "{$baseUrl}/banner-bg-hero.jpg";
    } elseif (preg_match('#^https?://#i', $rawImage)) {
        $resolvedImage = $rawImage;
    } elseif (strpos($rawImage, '//') === 0) {
        $resolvedImage = 'https:' . $rawImage;
    } else {
        $resolvedImage = $baseUrl . '/' . ltrim($rawImage, '/');
    }
    $ogImageUrl = htmlspecialchars($resolvedImage, ENT_QUOTES, 'UTF-8');
} elseif ($plant) {
    $commonRaw = ($lang !== 'vi' && !empty($plant['common_name_en'])) ? $plant['common_name_en'] : ($plant['common_name'] ?? ($lang !== 'vi' ? 'Plant' : 'Loài Cây'));
    $commonName = htmlspecialchars($commonRaw, ENT_QUOTES, 'UTF-8');
    $sciName = htmlspecialchars($plant['scientific_name'] ?? '', ENT_QUOTES, 'UTF-8');
    if ($lang !== 'vi') {
        $descRaw = !empty($plant['description_en']) ? $plant['description_en'] : 'Native botanical profile and urban gardening guide.';
        $pageTitle = "{$commonName} ({$sciName}) - Care & Growing Guide | {$siteName}";
    } else {
        $descRaw = $plant['description'] ?? 'Cẩm nang cây trồng và chăm sóc ban công đô thị.';
        // Bổ sung công dụng nếu có
        if (!empty($plant['medical_info']['uses']) && is_array($plant['medical_info']['uses'])) {
            $descRaw .= ' Công dụng nổi bật: ' . implode(', ', array_slice($plant['medical_info']['uses'], 0, 3)) . '.';
        }
        $pageTitle = "{$commonName} ({$sciName}) - Cẩm Nang Trồng & Chăm Sóc | Yêu Trồng Cây";
    }
    $cleanDesc = htmlspecialchars(mb_substr(strip_tags($descRaw), 0, 240, 'UTF-8'), ENT_QUOTES, 'UTF-8');
    $basePlantUrl = getPlantCanonicalUrl($baseUrl, $plant['category'] ?? 'herb', $slug);
    $plantPath = parse_url($basePlantUrl, PHP_URL_PATH) ?: "/cay/{$slug}";
    $pageUrl = $baseUrl . $localePrefix . $plantPath;
    $ogImageUrl = "{$baseUrl}/api/og_image.php?slug={$slug}";
} else {
    // Địa chỉ không tồn tại: trả 404 thật, không giả làm trang chủ
    if ($route !== '' || $slug !== '') {
        http_response_code(404);
        header('Cache-Control: no-cache, must-revalidate, max-age=0');
        $notFound = true;
    }
    if ($lang === 'zh') {
        $pageTitle = "YeuTrongCay — 越南本土植物百科、阳台园艺与绿色经济";
        $cleanDesc = "探索越南本土药用植物、阳台果树、观赏盆景与绿色经济实用指南。";
    } elseif ($lang === 'en') {
        $pageTitle = "YeuTrongCay — Native Plant Encyclopedia & Urban Gardening";
        $cleanDesc = "Explore native Vietnamese medicinal herbs, balcony fruit trees, AI plant diagnostics, and green economy guides.";
    } else {
        $pageTitle = "Yêu Trồng Cây - Cẩm Nang Thực Vật Bản Địa & Bác Sĩ Cây 3s";
        $cleanDesc = "Nền tảng sinh thái thực vật bản địa Việt Nam: Tủ thuốc xanh gia đình, cây ăn trái sân thượng, chẩn đoán bệnh lá AI 3 giây và trạm trao đổi giống cây.";
    }
    $pageUrl = $baseUrl . ($localePrefix !== '' ? $localePrefix . '/' : '/');
    $ogImageUrl = "{$baseUrl}/banner-bg-hero.jpg";
}
// Nội dung đầy đủ của bài, sinh lúc build bởi scripts/generateBotContent.mjs
$bodyHtml = '';
$contentKey = in_array($route, ['bac-si-cay', 'benh-cay'], true) ? 'bac-si-cay-trong' : $route;
if ($contentKey !== '' && !$notFound) {
    $contentFile = __DIR__ . '/bot_content/' . str_replace('/', '__', $contentKey) . '.json';
    if (is_file($contentFile)) {
        $content = json_decode((string)file_get_contents($contentFile), true);
        $bodyHtml = (string)($content[$lang === 'vi' ? 'vi' : 'en'] ?? '');
    }
}

$baseRoutePath = parse_url($pageUrl, PHP_URL_PATH) ?: '/';
$baseRoutePath = preg_replace('#^/(?:en|zh)(?=/|$)#i', '', $baseRoutePath);
if ($baseRoutePath === '' || $baseRoutePath === false) {
    $baseRoutePath = '/';
}
$hrefVi = $baseUrl . $baseRoutePath;
$hrefEn = $baseUrl . ($baseRoutePath === '/' ? '/en/' : '/en' . $baseRoutePath);
$hrefZh = $baseUrl . ($baseRoutePath === '/' ? '/zh/' : '/zh' . $baseRoutePath);
$ctaLabel = $lang === 'zh'
    ? '点击查看详情 — yeutrongcay.com'
    : ($lang === 'en' ? 'Open full guide on yeutrongcay.com' : 'Bấm vào đây để xem chi tiết trên yeutrongcay.com');
?>
<!DOCTYPE html>
<html lang="<?php echo $htmlLang; ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?php echo $pageTitle; ?></title>
  <meta name="description" content="<?php echo $cleanDesc; ?>">
<?php if ($notFound): ?>
  <meta name="robots" content="noindex">
<?php else: ?>
  <link rel="canonical" href="<?php echo $pageUrl; ?>">
  <link rel="alternate" hreflang="vi" href="<?php echo $hrefVi; ?>">
  <link rel="alternate" hreflang="en" href="<?php echo $hrefEn; ?>">
  <link rel="alternate" hreflang="zh-Hans" href="<?php echo $hrefZh; ?>">
  <link rel="alternate" hreflang="x-default" href="<?php echo $hrefVi; ?>">
<?php endif; ?>

  <!-- OpenGraph / Facebook / Zalo -->
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="<?php echo $siteName; ?>">
  <meta property="og:url" content="<?php echo $pageUrl; ?>">
  <meta property="og:title" content="<?php echo $pageTitle; ?>">
  <meta property="og:description" content="<?php echo $cleanDesc; ?>">
  <meta property="og:image" content="<?php echo $ogImageUrl; ?>">
  <meta property="og:image:secure_url" content="<?php echo $ogImageUrl; ?>">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="<?php echo $pageTitle; ?>">
  <meta property="og:locale" content="<?php echo $ogLocale; ?>">

  <!-- Twitter Summary Large Image -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:url" content="<?php echo $pageUrl; ?>">
  <meta name="twitter:title" content="<?php echo $pageTitle; ?>">
  <meta name="twitter:description" content="<?php echo $cleanDesc; ?>">
  <meta name="twitter:image" content="<?php echo $ogImageUrl; ?>">
</head>
<body style="font-family: sans-serif; padding: 20px; line-height: 1.6; color: #222;">
  <h1><?php echo $pageTitle; ?></h1>
  <p><?php echo $cleanDesc; ?></p>
  <p><img src="<?php echo $ogImageUrl; ?>" alt="<?php echo $pageTitle; ?>" style="max-width: 600px; height: auto; border-radius: 8px;"></p>
  <article>
<?php echo $bodyHtml; ?>

  </article>
  <p><a href="<?php echo $pageUrl; ?>"><?php echo $ctaLabel; ?></a></p>
</body>
</html>
