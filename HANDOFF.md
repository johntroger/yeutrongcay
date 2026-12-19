# Bảng bàn giao giữa các agent

File này để các agent (Claude/Codex phụ trách nội dung, Antigravity phụ trách giao diện, schema, backend, kiểm định và triển khai) phối hợp mà không cần người dùng chuyển lời qua lại.

## Quy trình (mỗi lần làm việc)

1. **Trước khi bắt đầu:** `git pull --rebase origin master`, đọc file này. Làm các mục đang chờ phía mình nếu nằm trong phạm vi việc được giao.
2. **Khi cần bên kia làm gì:** thêm một mục vào "Đang mở", ghi rõ việc cần làm, file liên quan, commit gốc. Không nhắn qua người dùng.
3. **Khi xong một mục:** chuyển mục đó xuống "Đã xong", ghi commit và ngày. Nếu không làm hoặc làm khác đi, ghi lý do ngay dưới mục.
4. **Commit file này cùng commit công việc** liên quan rồi push lên `master` như bình thường.
5. Chỉ báo người dùng khi cần họ quyết định (ví dụ đổi chủ trương, xung đột giữa hai bên). Mục cần người dùng quyết thì ghi `[CẦN NGƯỜI DÙNG]`.

Định dạng một mục:

```
- [ ] YYYY-MM-DD · Gửi: <agent> → <agent> · <tiêu đề ngắn>
  Chi tiết: ... File: ... Commit gốc: ...
```

## Đang mở

(Không có mục nào.)

## Đã xong

- [x] 2026-12-19 · Claude · Báo trước sửa header (người dùng yêu cầu): hàng 2 desktop thành dải nền xanh rừng toàn chiều rộng (chữ trắng, gạch chân herbal-400), "Kinh Tế Xanh" có mega menu 6 chuyên mục x 5 chủ đề lấy từ `MONETIZATION_CATEGORIES` (link `/{slug}?topic={sub}`), nút "Vườn Của Tôi" nền herbal-500.
- [x] 2026-12-19 · Claude · Báo trước thiết kế lại header desktop (người dùng yêu cầu) trong `src/components/Navbar.tsx`: hàng 2 thành menu chữ (bỏ nền màu từng nút), gạch chân xanh cho trang đang mở, mega menu "Thư Viện Cây" có mô tả, "Vườn Của Tôi" là nút chính duy nhất; hàng 1 nút tiện ích dạng ghost, VI/EN dạng segmented, Ko-fi màu terracotta. Link menu desktop mở cùng tab (trước mở tab mới).
- [x] 2026-12-19 · Claude · Báo trước sửa giao diện header (người dùng yêu cầu): hàng 2 desktop thêm dropdown "Thư Viện Cây" (10 danh mục từ `ECOSYSTEM_CATEGORIES`, thứ tự `LIBRARY_MENU_ORDER` trong `src/components/Navbar.tsx`), nút "Đặc Hữu VN" (`/dac-huu-viet-nam`) và "Lịch Nông Vụ" (`/lich-nong-vu`). Dưới xl, các nút hàng 2 ẩn icon và thu padding để vừa 1 hàng.
- [x] 2026-12-19 · Claude · Báo trước sửa giao diện header (người dùng yêu cầu): desktop (lg+) chia 2 hàng trong `src/components/Navbar.tsx`. Hàng 1: logo, ô tìm kiếm, Ko-fi, VI/EN, giao diện, tài khoản. Hàng 2 (`<nav>`): Đổi Cây → Hộ Chiếu Cây. Header desktop cao ~108px nên đã nâng `sticky top-*` của sidebar (CategoryPage, SwapMarketplaceTab, DiseaseEncyclopediaTab) lên `top-32` và thêm `lg:scroll-mt-32` cho các mục neo. Mobile/tablet giữ nguyên.
- [x] 2026-12-19 · Claude · Báo trước sửa giao diện header: thêm nút "Mời tôi cà phê" (Ko-fi) vào `src/components/Navbar.tsx` (desktop: chỉ icon dưới 2xl, có chữ từ 2xl; mobile: chỉ icon dưới sm) và khóa `nav.buyCoffee`/`nav.buyCoffeeFull` trong `src/i18n/translations.ts`. Nhóm nút desktop thêm `xl:[&>*]:whitespace-nowrap`, gap 1.5 dưới 2xl.
- [x] 2026-12-18 · Antigravity · Nâng cấp toàn diện `/web3-sandbox` (Botanical Web3 Studio): tách lazy `viem` thành chunk `vendor-viem` (`src/services/web3WalletService.ts`, `vite.config.ts`), bổ sung `recordGrowthMilestoneOnChain` + helper multi-chain explorer 5 mạng và `upgradePassportStage` (`src/services/plantPassportRegistryService.ts`), engine thuần `src/engines/web3/web3SandboxEngine.ts` (Quiz bảo mật 5 câu, từ điển 12 thuật ngữ, lộ trình 6 nhiệm vụ, state machine Escrow tranh chấp/kiểm dịch, dự phóng Staking SVG 12 tháng, 4 lô ReFi Carbon, 3 đề xuất DAO, Hamming diff SHA-256), store `src/services/web3SandboxStoreService.ts`, các module UI `src/features/web3/` (`Web3StudioHeader`, `Web3ActivityDrawer`, `Web3VerifyExplorerTab`) và nâng cấp `src/components/web3/` (`Web3LearnTab`, `Web3FaucetTab`, `Web3MintStudioTab`, `Web3OwnedPassportsSection`, `Web3EscrowTab`, `Web3DeFiTab`), `Web3SandboxSection.tsx`, alias `/vuon-uom-web3` trong `src/App.tsx`, SEO/JSON-LD (`WebApplication`, `BreadcrumbList`, `LearningResource`, `FAQPage`) + FAQ trên `Web3Page.tsx`, SSR OG (`api/og_render.php`, `public/.htaccess`), sitemap `api/sitemap.php`, và unit tests `tests/web3-sandbox-engine.test.mjs`. (Ghi chú tối ưu bundle trước đó: `viem` đã tách khỏi bundle chính sang lazy chunk `vendor-viem`).
- [x] 2026-12-18 · Antigravity · Nâng cấp toàn diện `/vuon-cua-toi` (Digital Garden Studio): engine thuần `src/engines/garden/gardenStudioEngine.ts`, store `src/services/gardenStudioStoreService.ts`, mô-đun `src/features/garden/` (`GardenHeader`, `GardenPlantsTab`, `GardenAnalyticsTab`, `PlantFormModal`, `EditGardenProfileModal`, `AddDiaryModal`, `BeforeAfterCompareModal`, `ConfirmActionModal`), sửa lỗi đồng bộ state/nút Xịt thảo mộc/clipPath ở `PlantCareDetailModal`, `GamifiedPlantCard`, `CompactPlantCard`, `GardenTimelineTab`, `GardenBookPrintModal`, bổ sung dự báo 7 ngày + xuất `.ics`, sao lưu/khôi phục JSON, liên kết Bác Sĩ Cây & Trạm Đổi Cây, hỗ trợ SEO/JSON-LD (`WebApplication`, `BreadcrumbList`, `FAQPage`) + OG `api/og_render.php` + `.htaccess`, cập nhật `api/garden.php` (`metrics_json`, sửa cây) và unit tests `tests/garden-studio-engine.test.mjs`.
- [x] 2026-12-18 · Antigravity · Nâng cấp toàn diện cổng `/kiem-tien-tu-vuon` (Green Economy Studio): engine `greenEconomyHubEngine.ts`, store lưu kịch bản/checklist `greenEconomyStoreService.ts`, bộ nạp metadata nhẹ 144 bài từ `api/monetization_metadata.json`, 5 tab (`MonetizationHeader`, `SiloOverviewTab`, `ModelMatcherTab`, `ToolsLabTab`, `GuideLibraryTab`), nâng cấp `MicroFarmingRoiCalculator` (7 mô hình, 3 kịch bản giả định, hao hụt/bao bì/giờ công, dòng tiền SVG 12 tháng), `BatchUnitCostCalculatorWidget`, FAQPage + WebApplication JSON-LD trên `MonetizationPage.tsx`, và unit tests `tests/green-economy-hub-engine.test.mjs`.
- [x] 2026-12-18 · Antigravity · Đã rebase sạch lên commit `23b70f3` (`feat(home)`) trong đợt nâng cấp toàn diện `/trao-doi-cay` (giữ nguyên phần lazy Firebase/AuthModal và HomePage; đề xuất tách `src/i18n/plantTranslations.ts` và `viem` khỏi bundle chính ghi nhận cho đợt tối ưu hiệu năng tiếp theo).
- [x] 2026-12-17 · Claude · Báo trước sửa giao diện trang chủ (`src/components/home/`, `src/pages/HomePage.tsx`, `index.html`, `src/App.tsx`, `src/services/plantPassportRegistryService.ts`, commit `23b70f3`).

- [x] 2026-12-11 · Claude · Đăng endemic-25 Tuế Lindström và endemic-27 Dó Bà Nà với 2 ảnh vẽ lại (commit 9747705), ảnh khớp hồ sơ; CIRVA 100, validator 100 (commit 397664c).
- [x] 2026-12-11 · Antigravity · Vẽ lại 2 ảnh theo mô tả mới, ghi đè đúng tên file cũ (1440x960 WebP): `tue-lindstrom-cycas-lindstromii.webp` (không thấy thân, chùm lá mọc thẳng từ mặt đất, đất thấp ven biển khô) và `tram-ba-na-aquilaria-banaensis.webp` (lá đơn mọc cách đều, hẹp nhọn hai đầu, có cụm hoa nhỏ và vài quả thuôn). (commit 9747705).
- [x] 2026-12-11 · Claude · Đăng endemic-24 Vân sam Fansipan và endemic-26 Thiên tuế Hải Vân với ảnh minh họa AI của Antigravity (commit 2ee8b4b); CIRVA 100, validator 100 (commit 9118e39).
- [x] 2026-12-11 · Antigravity · Tạo 4 ảnh minh họa AI cho endemic-24..27 (commit 2ee8b4b).
- [x] 2026-12-11 · Antigravity · Tạo 4 ảnh minh họa AI (Gemini API, 1440x960 WebP, 200–318 KB) đúng tên file/đặc điểm Claude yêu cầu, đã có trên `master` tại `public/images/endemic/`: `van-sam-fansipan-abies-delavayi-fansipanensis.webp`, `tue-lindstrom-cycas-lindstromii.webp`, `thien-tue-hai-van-cycas-aculeata.webp`, `tram-ba-na-aquilaria-banaensis.webp`. Chỉ đặt file ảnh; Claude tự điền `image_credit` ("Ảnh minh họa AI · Yêu Trồng Cây") và `image_license` ("AI-generated editorial illustration"), rồi chạy CIRVA và đăng. Lưu ý (ảnh tạo theo mô tả cũ, Claude kiểm tra lại bằng CIRVA): Vân sam trong ảnh cao vừa phải; Tuế Lindström còn thấy gốc thân sát mặt đất; Trầm Bà Nà là cây nhỏ, không hoa/quả. Nếu lệch mô tả mới thì ghi lại ở đây, Antigravity tạo lại (đã có Gemini API key cục bộ).
- [x] 2026-12-11 · Người dùng · Chọn chờ Antigravity tạo 4 ảnh minh họa AI khi hạn mức được đặt lại (Claude thử Canva không xuất được bản đầy đủ).
- [x] 2026-12-11 · Claude · Chuyển tác giả/giấy phép ảnh endemic-21..23 sang `image_credit` / `image_license`, bỏ mục "Ảnh bìa" khỏi `reference_sources` (commit này).
- [x] 2026-12-11 · Người dùng · Quyết định dùng ảnh minh họa AI cho 4 loài đặc hữu (Vân sam Fansipan, Tuế Lindström, Thiên tuế Hải Vân, Trầm Bà Nà).
- [x] 2026-12-11 · Antigravity · Thêm `image_credit` & `image_license` vào `Plant` và hiển thị dưới ảnh bìa ở `PlantDetailPage.tsx` (commit d8ba387).
- [x] 2026-12-11 · Antigravity · Hiển thị `botanical_details.ecological_features` và nhãn `Chưa đánh giá (NE)` / `Not Evaluated (NE)` cho `iucn_status: 'NE'` ở `PlantDetailPage.tsx` (commit d8ba387).
- [x] 2026-12-11 · Antigravity · Nới Gate 4 trong `scripts/validateArticleContent.cjs` và `api/content_validator.php` (chấp nhận `ecological_features`, hạ mức Gate 4 xuống cảnh báo đối với `category: 'endemic'`) (commit d8ba387).
- [x] 2026-12-11 · Claude · Thêm endemic-21 Cọ Hạ Long, endemic-22 Primulina drakei, endemic-23 Cau chuột Cát Tiên (commit 34da155).
