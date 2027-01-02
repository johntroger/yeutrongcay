<?php
/**
 * Single Source of Truth cho đường dẫn URL bài viết chi tiết theo 10 ngành hàng sinh thái.
 * Đồng bộ tuyệt đối với ECOSYSTEM_CATEGORIES trong src/config/ecosystemRegistry.ts.
 */

if (!function_exists('getPlantCategoryPath')) {
    function getPlantCategoryPath(?string $category): string {
        static $map = [
            'herb'         => 'thao-duoc',
            'fruit'        => 'cay-an-trai',
            'ornamental'   => 'cay-canh',
            'space'        => 'khong-gian-xanh',
            'recycle'      => 'sang-che-tai-che',
            'culinary'     => 'am-thuc-duoc-thien',
            'forest'       => 'vuon-quoc-gia',
            'multipurpose' => 'cay-da-dung',
            'endemic'      => 'dac-huu-viet-nam',
            'preservation' => 'bao-quan-rau-cu-qua',
        ];
        $key = strtolower(trim((string)$category));
        return $map[$key] ?? 'thao-duoc';
    }
}

if (!function_exists('getPlantCanonicalUrl')) {
    function getPlantCanonicalUrl(string $baseUrl, ?string $category, string $slug): string {
        $base = rtrim($baseUrl, '/');
        $catPath = getPlantCategoryPath($category);
        $cleanSlug = ltrim(trim($slug), '/');
        return "{$base}/{$catPath}/{$cleanSlug}";
    }
}
