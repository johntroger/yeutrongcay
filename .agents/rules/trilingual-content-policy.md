# Quy tắc Đa ngôn ngữ Bắt buộc — 3 Phiên bản VI / EN / ZH (Trilingual Content & Routing Policy)

Áp dụng **bắt buộc cho 100% nội dung và tính năng mới** trên dự án **Yêu Trồng Cây** (`yeutrongcay.com`) theo quyết định của người dùng ngày 2026-12-20 (học theo kiến trúc `C:\Projects\VNEconomics`):

> **Nguyên tắc tối thượng:** Mọi nội dung sau này của website khi tạo ra (bài viết Kinh tế xanh, bài BĐS đa dụng, hồ sơ cây trồng, hồ sơ bệnh cây/công thức, doanh nghiệp Agritech, bản tin Agritech, trang/component mới, công cụ tương tác) **ĐỀU PHẢI CÓ ĐỦ 3 PHIÊN BẢN NGÔN NGỮ: Tiếng Việt (`vi`), Tiếng Anh (`en`), và Tiếng Trung Giản thể (`zh`)**. Không xuất bản nội dung chỉ có 1 hoặc 2 ngôn ngữ.

## 1. Cấu trúc Đường dẫn Ba Ngôn ngữ Đồng bộ
- **Tiếng Việt (`vi` — mặc định)**: Đường dẫn gốc `https://yeutrongcay.com/<slug>` (`<html lang="vi">`).
- **Tiếng Anh (`en`)**: Nhánh riêng `https://yeutrongcay.com/en/<slug>` (`<html lang="en">`).
- **Tiếng Trung Giản thể (`zh` — Mainland China)**: Nhánh riêng `https://yeutrongcay.com/zh/<slug>` (`<html lang="zh-CN">`, không tải Google Fonts / GA4 bị chặn tại Đại lục).
- Mọi trang khai báo đủ `hreflang="vi"`, `hreflang="en"`, `hreflang="zh-Hans"` và `hreflang="x-default"` trong cả client (`src/utils/useSEO.ts`), SSR crawler (`api/og_render.php`) và XML sitemap (`api/sitemap.php`).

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

## 3. Quy trình Bắt buộc Khi Tạo Nội dung / Tính năng Mới

### A. Giao diện & Thành phần UI (`src/`)
- Dùng `t('key')` từ `src/i18n/translations.ts` (bắt buộc thêm đủ key ở cả `vi`, `en` và `src/i18n/translations.zh.ts`) hoặc `tx({ vi, en, zh })` từ `src/utils/localeUtils.ts`.
- Không dùng `language === 'en'` để rẽ nhánh 2 ngôn ngữ; luôn dùng `isEn` (`language !== 'vi'`) cho nhánh fallback EN trên `/zh/` nếu chưa có overlay, tuyệt đối không để rò rỉ tiếng Việt sang `/zh/`.

### B. Dữ liệu Nội dung (`public/i18n/zh/*.zh.json`)
Sau khi thêm hoặc sửa bất kỳ dữ liệu nội dung nào dưới đây (đã có đủ VI + EN trong mã nguồn), **bắt buộc** chạy lệnh sinh overlay tiếng Trung tương ứng (tự động resume, chỉ dịch mục mới/chưa có) và commit file JSON cùng PR/commit:

| Loại nội dung | Tệp dữ liệu gốc | Lệnh cập nhật bản Tiếng Trung (`zh`) | Gói đầu ra |
| --- | --- | --- | --- |
| Lịch nông vụ, Bộ sưu tập, Chuyên mục, NFT Class | `seasonalCalendar.ts`, `collections.ts`, `monetization/categories.ts`, `pillars.ts`, `ecosystemRegistry.ts` | `node scripts/translate-content-zh.mjs --only=calendar` | `public/i18n/zh/calendar.zh.json` |
| Bệnh cây, Công thức hữu cơ, Ca cộng đồng, Đổi cây | `plantDiseases.ts`, `organicRecipes.ts`, `clinicCases.ts`, `swapOffers.ts` | `node scripts/translate-content-zh.mjs --only=clinic` | `public/i18n/zh/clinic.zh.json` |
| Bách Khoa Cây Trồng (10 ngành sinh thái) | `src/data/plants.ts` + `src/i18n/plantTranslations.ts` | `node scripts/translate-content-zh.mjs --only=plants` | `public/i18n/zh/plants.zh.json` |
| Sàn Agritech & Tin Nông nghiệp CNC | `src/data/agritech/*`, `agritechNewsCatalog.json`, `public/agritech-news-content/*.json` | `node scripts/translate-content-zh.mjs --only=agritech` | `public/i18n/zh/agritech.zh.json` |
| 6 Chuyên mục Kinh Tế Xanh | `src/data/monetization/articles/*` | `node scripts/translate-content-zh.mjs --only=monetization` | `public/i18n/zh/monetization.zh.json` |
| Bất Động Sản Đa Dụng | `src/data/multiUseEstate/articles.ts` | `node scripts/translate-content-zh.mjs --only=bds` | `public/i18n/zh/bds.zh.json` |

### C. Kiểm định Tự động Trước Khi Xuất bản
- Luôn chạy `npm run typecheck` và `npm test` (trong đó `tests/trilingual.test.mjs` kiểm định tự động: đối xứng key VI/EN/ZH, độ tinh khiết ngôn ngữ của mọi chuỗi `tx({ vi, en, zh })`, và độ đầy đủ + 0 dấu tiếng Việt của cả 6 gói `public/i18n/zh/*.zh.json`).
