# Cloudflare Worker — AI Thị Giác Cộng Đồng (`yeutrongcay.com`)

Worker nhẹ chạy **Cloudflare Workers AI** cho chế độ **AI Thị Giác Cộng Đồng** trên `/bac-si-cay-trong/phong-kham-ai`, xác thực bằng **HMAC-SHA256 token (hết hạn 60s)** do `api/clinic_ai_token.php` trên Plesk cấp theo bậc điểm Trái Tim (Karma).

## Hướng dẫn triển khai (3 bước)

1. **Cài đặt & đăng nhập Cloudflare Wrangler:**
   ```bash
   cd cloudflare-clinic-worker
   npm install
   npx wrangler login
   ```
2. **Đặt khóa bí mật chung (trùng khớp với `clinic_ai.hmac_secret` trong `api/config.php` trên Plesk):**
   ```bash
   npx wrangler secret put CLINIC_CF_AI_SECRET
   ```
3. **Deploy Worker và gắn URL vào biến môi trường build của Vite:**
   ```bash
   npx wrangler deploy
   ```
   Sau khi deploy xong, copy URL Worker (ví dụ `https://yeutrongcay-clinic-ai.<subdomain>.workers.dev` hoặc custom domain `https://ai.yeutrongcay.com`) và đặt vào biến môi trường `VITE_CLINIC_CF_AI_URL` trong `.env.local` / GitHub Actions Secrets.
