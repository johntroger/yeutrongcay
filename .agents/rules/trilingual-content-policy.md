# Quy tắc Đa ngôn ngữ Bắt buộc — 3 Phiên bản VI / EN / ZH (Trilingual Content & Routing Policy)

Áp dụng cho toàn bộ mã nguồn, giao diện, SEO/SSR và nội dung mới trên dự án **Yêu Trồng Cây** (học theo kiến trúc từ `C:\Projects\VNEconomics`):

## 1. Cấu trúc Đường dẫn Ba Ngôn ngữ Đồng bộ
- **Tiếng Việt (`vi` — mặc định)**: Đường dẫn gốc `https://yeutrongcay.com/<slug>` (`<html lang="vi">`).
- **Tiếng Anh (`en`)**: Nhánh riêng `https://yeutrongcay.com/en/<slug>` (`<html lang="en">`).
- **Tiếng Trung Giản thể (`zh` — Mainland China)**: Nhánh riêng `https://yeutrongcay.com/zh/<slug>` (`<html lang="zh-CN">`, không tải Google Fonts / GA4 bị chặn tại Đại lục).
- Mọi trang khai báo đủ `hreflang="vi"`, `hreflang="en"`, `hreflang="zh-Hans"` và `hreflang="x-default"` trỏ về đúng URL tương ứng.

## 2. Nguyên tắc Tinh khiết Ngôn ngữ (Language Purity Matrix)
1. **Phiên bản Tiếng Việt (`language === 'vi'`)**:
   - **ĐƯỢC PHÉP** xuất hiện thuật ngữ chuyên ngành Tiếng Anh (*Web3*, *NFT*, *AI*, *Agritech*, *Brix*, *SOP*, *CITES*, *MPTS*, *SHA-256*...).
   - **TUYỆT ĐỐI KHÔNG** xuất hiện chữ Hán / ký tự CJK (`[\u4e00-\u9fff]`).
2. **Phiên bản Tiếng Anh (`language === 'en'`)**:
   - **CHỈ CÓ TIẾNG ANH 100%** — **TUYỆT ĐỐI KHÔNG** xuất hiện bất kỳ ký tự/dấu tiếng Việt nào (kể cả `đ/Đ`, `0đ`) và **TUYỆT ĐỐI KHÔNG** xuất hiện chữ Hán / ký tự CJK (`[\u4e00-\u9fff]`).
   - Tên thương hiệu ở bản EN dùng `Yeu Trong Cay` (không dấu).
3. **Phiên bản Tiếng Trung Giản thể (`language === 'zh'`)**:
   - Sử dụng **Chữ Hán Giản thể (`简体中文`)**, **ĐƯỢC PHÉP** xuất hiện thuật ngữ chuyên ngành hoặc tên riêng Tiếng Anh (*YeuTrongCay*, *AI*, *Web3*, *NFT*, *Agritech*, *Ko-fi*, *Brix*, *SHA-256*...).
   - **TUYỆT ĐỐI KHÔNG** xuất hiện bất kỳ ký tự có dấu tiếng Việt nào (kể cả `đ/Đ`).

## 3. Quy chuẩn Khi Phát triển Tính năng Mới
- Dùng `t('key')` từ `src/i18n/translations.ts` (đủ `vi`, `en`, `zh`) hoặc `tx({ vi, en, zh })` từ `useLanguage()`.
- Không dùng `language === 'en'` để rẽ nhánh 2 ngôn ngữ; luôn dùng `isEn` (true cho cả `/en/` và `/zh/` để fallback tiếng Anh thay vì rò rỉ tiếng Việt trên `/zh/`).
- Chạy `npm test` (gồm `tests/trilingual.test.mjs`) trước khi commit.
