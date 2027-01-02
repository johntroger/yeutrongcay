<?php
/** GET: giá nông sản và phân bón thế giới theo tháng của Ngân hàng Thế giới. Hỏi nguồn tối đa một lần mỗi ngày */
require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_market.php';
require_once __DIR__ . '/_market_world.php';

$seed = ytcMarketSeed('world-seed.json');
$newest = fn(array $state) => ($state['data']['updated'] ?? '') >= ($seed['updated'] ?? '') && isset($state['data']) ? $state['data'] : $seed;
ytcMarketServe(
    'world',
    86400,
    $newest,
    fn(array $state, int $now) => ytcWorldRefresh($newest($state), $state, 'ytcMarketDownload', $now, ytcGetStorageDir('market'))
);
