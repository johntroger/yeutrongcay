<?php
/**
 * GET: giá cà phê, hồ tiêu, sầu riêng theo từng bản tin của Sở Công Thương Đắk Lắk.
 * Hỏi nguồn xem có bản tin mới tối đa 2 giờ một lần, khi có người mở trang.
 */
require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_market.php';

$seedDays = ytcMarketSeed('prices-seed.json')['days'] ?? [];
ytcMarketServe(
    'prices',
    7200,
    fn(array $state) => [
        'source' => 'socongthuong.daklak.gov.vn',
        'checkedAt' => empty($state['ok_at']) ? null : gmdate('c', (int)$state['ok_at']),
        'days' => array_slice(ytcMarketMerge($seedDays, $state['days'] ?? []), -260),
    ],
    fn(array $state, int $now) => ytcMarketRefresh($seedDays, $state, 'ytcMarketFetch', $now)
);
