<?php
/**
 * DYNAMIC SITEMAP GENERATOR - TỰ ĐỘNG ĐỒNG BỘ 100%
 * Hệ thống: Yêu Trồng Cây (yeutrongcay.com)
 *
 * Tính năng:
 * - Tự động phát hiện cây trồng mới trong MySQL Database
 * - Fallback tự động đọc từ api/plants_data.json nếu chưa kết nối MySQL
 * - Tự động cập nhật thẻ <lastmod> theo thời gian thực (updated_at)
 * - Cache HTTP 1 giờ để tối ưu tốc độ máy chủ LiteSpeed
 */

header('Content-Type: application/xml; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: public, max-age=3600');

$baseUrl = 'https://yeutrongcay.com';
$today   = date('Y-m-d');

// 1. Danh sách các URL trang tĩnh chính
$staticPages = [
    [
        'loc'        => $baseUrl . '/',
        'changefreq' => 'daily',
        'priority'   => '1.0',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/thao-duoc',
        'changefreq' => 'daily',
        'priority'   => '0.9',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/cay-an-trai',
        'changefreq' => 'daily',
        'priority'   => '0.9',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/cay-canh',
        'changefreq' => 'daily',
        'priority'   => '0.9',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/khong-gian-xanh',
        'changefreq' => 'daily',
        'priority'   => '0.9',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/sang-che-tai-che',
        'changefreq' => 'daily',
        'priority'   => '0.9',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/am-thuc-duoc-thien',
        'changefreq' => 'daily',
        'priority'   => '0.9',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/vuon-quoc-gia',
        'changefreq' => 'daily',
        'priority'   => '0.9',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/cay-da-dung',
        'changefreq' => 'daily',
        'priority'   => '0.9',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/dac-huu-viet-nam',
        'changefreq' => 'daily',
        'priority'   => '0.9',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/bao-quan-rau-cu-qua',
        'changefreq' => 'daily',
        'priority'   => '0.9',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/bac-si-cay-trong',
        'changefreq' => 'weekly',
        'priority'   => '0.8',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/trao-doi-cay',
        'changefreq' => 'daily',
        'priority'   => '0.8',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/trao-doi-cay/kham-pha-ban-do',
        'changefreq' => 'daily',
        'priority'   => '0.8',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/trao-doi-cay/khop-cap-doi-cay',
        'changefreq' => 'daily',
        'priority'   => '0.7',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/trao-doi-cay/tin-cua-toi',
        'changefreq' => 'weekly',
        'priority'   => '0.6',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/trao-doi-cay/cach-ly-dong-goi',
        'changefreq' => 'monthly',
        'priority'   => '0.7',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/lich-nong-vu',
        'changefreq' => 'weekly',
        'priority'   => '0.9',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/thi-truong',
        'changefreq' => 'daily',
        'priority'   => '0.9',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/thi-truong/gia-the-gioi',
        'changefreq' => 'monthly',
        'priority'   => '0.8',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/thi-truong/gia-phan-bon',
        'changefreq' => 'weekly',
        'priority'   => '0.8',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/thi-truong/canh-bao-du-cung',
        'changefreq' => 'weekly',
        'priority'   => '0.8',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/mo-phong',
        'changefreq' => 'weekly',
        'priority'   => '0.9',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/mo-phong/cung-cau-gia',
        'changefreq' => 'weekly',
        'priority'   => '0.8',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/mo-phong/thoi-tiet-nang-suat',
        'changefreq' => 'weekly',
        'priority'   => '0.8',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/mo-phong/bao-hiem-nong-nghiep',
        'changefreq' => 'weekly',
        'priority'   => '0.8',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/mo-phong/da-dang-hoa-rai-vu',
        'changefreq' => 'weekly',
        'priority'   => '0.8',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/vuon-cua-toi',
        'changefreq' => 'weekly',
        'priority'   => '0.7',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/kiem-tien-tu-vuon',
        'changefreq' => 'monthly',
        'priority'   => '0.7',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/bds-da-dung',
        'changefreq' => 'weekly',
        'priority'   => '0.9',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/san-agritech',
        'changefreq' => 'weekly',
        'priority'   => '0.9',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/tin-nong-nghiep-cnc',
        'changefreq' => 'daily',
        'priority'   => '0.9',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/tin-nong-nghiep-cnc/theo-ngay',
        'changefreq' => 'daily',
        'priority'   => '0.8',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/tin-nong-nghiep-cnc/theo-tuan',
        'changefreq' => 'weekly',
        'priority'   => '0.8',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/tin-nong-nghiep-cnc/theo-thang',
        'changefreq' => 'monthly',
        'priority'   => '0.8',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/tin-nong-nghiep-cnc/theo-nam',
        'changefreq' => 'yearly',
        'priority'   => '0.8',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/about',
        'changefreq' => 'monthly',
        'priority'   => '0.8',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/lien-he',
        'changefreq' => 'monthly',
        'priority'   => '0.6',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/web3-sandbox',
        'changefreq' => 'weekly',
        'priority'   => '0.7',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/web3-sandbox/hoc-vien-quiz',
        'changefreq' => 'weekly',
        'priority'   => '0.7',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/web3-sandbox/tram-gas-0d',
        'changefreq' => 'weekly',
        'priority'   => '0.7',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/web3-sandbox/duc-ho-chieu-nft',
        'changefreq' => 'weekly',
        'priority'   => '0.7',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/web3-sandbox/tra-cuu-sha256',
        'changefreq' => 'weekly',
        'priority'   => '0.7',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/web3-sandbox/escrow-doi-cay',
        'changefreq' => 'weekly',
        'priority'   => '0.7',
        'lastmod'    => $today,
    ],
    [
        'loc'        => $baseUrl . '/web3-sandbox/agri-defi-dao',
        'changefreq' => 'weekly',
        'priority'   => '0.7',
        'lastmod'    => $today,
    ],
];

require_once __DIR__ . '/url_helper.php';

// 2. Lấy danh sách URL động của các loài cây (từ MySQL Database hoặc plants_data.json)
$plants = [];

$dbFile = __DIR__ . '/db.php';
if (file_exists($dbFile)) {
    require_once $dbFile;
    if (function_exists('getDbConnection')) {
        $pdo = getDbConnection();
        if ($pdo) {
            try {
                $stmt = $pdo->query("SELECT slug, category, updated_at FROM plants ORDER BY id ASC");
                while ($row = $stmt->fetch()) {
                    if (!empty($row['slug'])) {
                        $lastmod = !empty($row['updated_at']) ? substr($row['updated_at'], 0, 10) : $today;
                        $plants[] = [
                            'slug'     => $row['slug'],
                            'category' => $row['category'] ?? 'herb',
                            'lastmod'  => $lastmod
                        ];
                    }
                }
            } catch (Exception $e) {
                error_log("Sitemap DB Query Error: " . $e->getMessage());
            }
        }
    }
}

// Nếu chưa có DB hoặc bảng rỗng, đọc từ plants_data.json
if (empty($plants)) {
    $jsonFile = __DIR__ . '/plants_data.json';
    if (file_exists($jsonFile)) {
        $raw = file_get_contents($jsonFile);
        $jsonPlants = json_decode($raw, true);
        if (is_array($jsonPlants)) {
            foreach ($jsonPlants as $p) {
                if (!empty($p['slug'])) {
                    $plants[] = [
                        'slug'     => $p['slug'],
                        'category' => $p['category'] ?? 'herb',
                        'lastmod'  => $today
                    ];
                }
            }
        }
    }
}

// 3. Xuất file XML chuẩn sitemaps.org kèm xhtml:link hreflang cho 3 ngôn ngữ VI / EN / ZH
echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' . "\n";

function emitSitemapUrl($baseUrl, $loc, $lastmod, $changefreq, $priority) {
    $path = substr($loc, strlen($baseUrl));
    if ($path === '' || $path === false) {
        $path = '/';
    }
    $enLoc = ($path === '/') ? ($baseUrl . '/en/') : ($baseUrl . '/en' . $path);
    $zhLoc = ($path === '/') ? ($baseUrl . '/zh/') : ($baseUrl . '/zh' . $path);
    echo "  <url>\n";
    echo "    <loc>" . htmlspecialchars($loc, ENT_XML1, 'UTF-8') . "</loc>\n";
    echo "    <xhtml:link rel=\"alternate\" hreflang=\"vi\" href=\"" . htmlspecialchars($loc, ENT_XML1, 'UTF-8') . "\" />\n";
    echo "    <xhtml:link rel=\"alternate\" hreflang=\"en\" href=\"" . htmlspecialchars($enLoc, ENT_XML1, 'UTF-8') . "\" />\n";
    echo "    <xhtml:link rel=\"alternate\" hreflang=\"zh-Hans\" href=\"" . htmlspecialchars($zhLoc, ENT_XML1, 'UTF-8') . "\" />\n";
    echo "    <xhtml:link rel=\"alternate\" hreflang=\"x-default\" href=\"" . htmlspecialchars($loc, ENT_XML1, 'UTF-8') . "\" />\n";
    echo "    <lastmod>" . $lastmod . "</lastmod>\n";
    echo "    <changefreq>" . $changefreq . "</changefreq>\n";
    echo "    <priority>" . $priority . "</priority>\n";
    echo "  </url>\n";
}

// Xuất các trang tĩnh
foreach ($staticPages as $page) {
    emitSitemapUrl($baseUrl, $page['loc'], $page['lastmod'], $page['changefreq'], $page['priority']);
}

// Xuất các trang chi tiết theo đúng chuyên mục (/{categoryPath}/{slug})
foreach ($plants as $plant) {
    $loc = getPlantCanonicalUrl($baseUrl, $plant['category'] ?? 'herb', $plant['slug']);
    emitSitemapUrl($baseUrl, $loc, $plant['lastmod'], 'weekly', '0.8');
}

// Xuất các bài viết chuyên sâu Bất Động Sản Đa Dụng
$bdsMetaFile = __DIR__ . '/bds_metadata.json';
if (file_exists($bdsMetaFile)) {
    $bdsData = json_decode(file_get_contents($bdsMetaFile), true);
    if (is_array($bdsData)) {
        foreach ($bdsData as $routeKey => $meta) {
            if ($routeKey === 'bds-da-dung') continue;
            $loc = $baseUrl . '/' . ltrim($routeKey, '/');
            $lastmod = (!empty($meta['lastmod']) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $meta['lastmod']))
                ? $meta['lastmod']
                : $today;
            emitSitemapUrl($baseUrl, $loc, $lastmod, 'weekly', '0.8');
        }
    }
}

// Xuất 6 chuyên mục Kinh Tế Xanh và các bài viết chuyên sâu Monetization
$monetizationMetaFile = __DIR__ . '/monetization_metadata.json';
if (file_exists($monetizationMetaFile)) {
    $monetizationData = json_decode(file_get_contents($monetizationMetaFile), true);
    if (is_array($monetizationData)) {
        if (!empty($monetizationData['categories']) && is_array($monetizationData['categories'])) {
            foreach ($monetizationData['categories'] as $catSlug => $meta) {
                if ($catSlug === 'kiem-tien-tu-vuon') continue;
                $loc = $baseUrl . '/' . ltrim($catSlug, '/');
                emitSitemapUrl($baseUrl, $loc, $today, 'weekly', '0.9');
            }
        }
        if (!empty($monetizationData['articles']) && is_array($monetizationData['articles'])) {
            foreach ($monetizationData['articles'] as $routeKey => $meta) {
                $loc = $baseUrl . '/' . ltrim($routeKey, '/');
                $lastmod = (!empty($meta['lastmod']) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $meta['lastmod']))
                    ? $meta['lastmod']
                    : $today;
                emitSitemapUrl($baseUrl, $loc, $lastmod, 'weekly', '0.8');
            }
        }
    }
}

// Xuất các hồ sơ công ty Agritech & Nông nghiệp công nghệ cao
$agritechMetaFile = __DIR__ . '/agritech_metadata.json';
if (file_exists($agritechMetaFile)) {
    $agritechData = json_decode(file_get_contents($agritechMetaFile), true);
    if (is_array($agritechData)) {
        foreach ($agritechData as $routeKey => $meta) {
            if ($routeKey === 'san-agritech') continue;
            $loc = $baseUrl . '/' . ltrim($routeKey, '/');
            $lastmod = (!empty($meta['lastmod']) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $meta['lastmod']))
                ? $meta['lastmod']
                : $today;
            emitSitemapUrl($baseUrl, $loc, $lastmod, 'monthly', '0.7');
        }
    }
}

// Xuất các bản tin Nông nghiệp Công nghệ cao
$agritechNewsMetaFile = __DIR__ . '/agritech_news_metadata.json';
if (file_exists($agritechNewsMetaFile)) {
    $agritechNewsData = json_decode(file_get_contents($agritechNewsMetaFile), true);
    if (is_array($agritechNewsData)) {
        $skipNewsKeys = [
            'tin-nong-nghiep-cnc',
            'tin-nong-nghiep-cnc/theo-ngay',
            'tin-nong-nghiep-cnc/theo-tuan',
            'tin-nong-nghiep-cnc/theo-thang',
            'tin-nong-nghiep-cnc/theo-nam',
        ];
        foreach ($agritechNewsData as $routeKey => $meta) {
            if (in_array($routeKey, $skipNewsKeys, true)) continue;
            $loc = $baseUrl . '/' . ltrim($routeKey, '/');
            $lastmod = (!empty($meta['lastmod']) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $meta['lastmod']))
                ? $meta['lastmod']
                : $today;
            emitSitemapUrl($baseUrl, $loc, $lastmod, 'weekly', '0.8');
        }
    }
}

// Xuất các hồ sơ bệnh cây chi tiết (/bac-si-cay-trong/:slug)
$clinicMetaFile = __DIR__ . '/clinic_diseases_metadata.json';
if (file_exists($clinicMetaFile)) {
    $clinicData = json_decode(file_get_contents($clinicMetaFile), true);
    if (is_array($clinicData)) {
        foreach ($clinicData as $routeKey => $meta) {
            $loc = $baseUrl . '/' . ltrim($routeKey, '/');
            emitSitemapUrl($baseUrl, $loc, $today, 'monthly', '0.8');
        }
    }
}

echo '</urlset>' . "\n";
