<?php
/**
 * MẪU CẤU HÌNH CƠ SỞ DỮ LIỆU MYSQL & FACEBOOK API - YÊU TRỒNG CÂY
 * 
 * Hướng dẫn:
 * 1. Đổi tên file này thành config.php (hoặc tạo file config.php cùng thư mục)
 * 2. Điền thông tin database được cấp từ Plesk
 * 3. Điền thông tin Page ID và Page Access Token từ Meta for Developers
 * 4. File này được bảo mật, không commit lên GitHub
 */

defined('YTC_APP') or die('Truy cập trực tiếp bị từ chối.');

return [
    'db' => [
        'host' => 'localhost',
        'port' => 3306,
        'database' => 'yeutrongcay_db',
        'username' => 'yeutrongcay_u',
        'password' => 'MAT_KHAU_MANH_O_DAY',
        'charset'  => 'utf8mb4'
    ],
    'security' => [
        'admin_token'    => 'THAY_BANG_CHUOI_TOKEN_ADMIN_MANH_32_KY_TU',
        'admin_username' => 'admin',
        'admin_password' => 'MAT_KHAU_QUAN_TRI_MANH_O_DAY',
        'seed_key'       => 'THAY_BANG_CHUOI_SEED_TOKEN_BI_MAT_2026'
    ],
    // Không bắt buộc: mã dự án Firebase dùng để xác minh đăng nhập (bỏ trống sẽ dùng dự án mặc định của web)
    'firebase' => [
        'project_id' => ''
    ],
    'facebook' => [
        'enabled'           => true,
        'page_id'           => 'YOUR_FACEBOOK_PAGE_ID',
        'page_access_token' => 'YOUR_NEVER_EXPIRING_PAGE_ACCESS_TOKEN',
        'graph_version'     => 'v21.0',
        'cron_secret'       => 'THAY_BANG_CRON_SECRET_MANH_32_KY_TU',
        'base_url'          => 'https://yeutrongcay.com'
    ],
    'r2' => [
        'enabled'           => false,
        'account_id'        => 'YOUR_R2_ACCOUNT_ID',
        'bucket'            => 'YOUR_R2_BUCKET_NAME',
        'prefix'            => '',
        'public_url'        => 'https://YOUR_R2_PUBLIC_URL',
        'access_key_id'     => 'YOUR_R2_ACCESS_KEY_ID',
        'secret_access_key' => 'YOUR_R2_SECRET_ACCESS_KEY'
    ],
    'clinic_ai' => [
        // Khóa bí mật chia sẻ giữa Plesk PHP và Cloudflare Worker (trùng với wrangler secret CLINIC_CF_AI_SECRET)
        'hmac_secret'        => 'THAY_BANG_CHUOI_BI_MAT_HMAC_32_KY_TU',
        // Van an toàn tổng lượt/ngày toàn web để giữ trong quỹ 10,000 Neurons miễn phí
        'global_daily_limit' => 85,
        // Giới hạn tối đa mỗi IP/ngày để chống tạo tài khoản rác
        'ip_daily_limit'     => 12
    ]
];
