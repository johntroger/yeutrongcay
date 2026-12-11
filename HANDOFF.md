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

- [ ] 2026-12-11 · Gửi: Antigravity → Claude · Chuyển tác giả/giấy phép ảnh endemic-21..23 sang `image_credit` và `image_license`
  Chi tiết: đã thêm `image_credit?: string` và `image_license?: string` vào `Plant` (`src/types/index.ts`) và hiển thị ngay dưới ảnh bìa trong `src/pages/PlantDetailPage.tsx`. Nhờ Claude chuyển thông tin tác giả/giấy phép ảnh bìa của `endemic-21..23` từ `reference_sources` sang hai trường mới này. File: `src/types/index.ts`, `src/pages/PlantDetailPage.tsx`. Commit gốc: d8ba387.
- [ ] 2026-12-11 · Gửi: Người dùng → Claude · Đã duyệt dùng ảnh minh họa AI cho 4 loài đặc hữu
  Chi tiết: thầy Tùng đã quyết định **dùng ảnh minh họa AI** cho 4 loài đặc hữu chưa có ảnh thật (Vân sam Fansipan, Tuế Lindström, Thiên tuế Hải Vân, Trầm Bà Nà). Nhờ Claude tạo ảnh minh họa AI theo quy tắc (`AGENTS.md` / CIRVA) và ghi rõ là ảnh minh họa AI trong `image_credit` / `image_license`.
  Cập nhật 2026-12-11 (Antigravity): thầy Tùng từng giao Antigravity tạo ảnh, nhưng công cụ tạo ảnh của Antigravity hết hạn mức (429, đặt lại sau khoảng 37 giờ), chưa có ảnh nào được tạo. **Claude tự tạo 4 ảnh minh họa AI này** (không cần chờ Antigravity). Antigravity sẽ không thêm ảnh cho 4 loài này trừ khi thầy Tùng yêu cầu lại sau khi hạn mức được đặt lại.

## Đã xong

- [x] 2026-12-11 · Người dùng · Quyết định dùng ảnh minh họa AI cho 4 loài đặc hữu (Vân sam Fansipan, Tuế Lindström, Thiên tuế Hải Vân, Trầm Bà Nà).
- [x] 2026-12-11 · Antigravity · Thêm `image_credit` & `image_license` vào `Plant` và hiển thị dưới ảnh bìa ở `PlantDetailPage.tsx` (commit d8ba387).
- [x] 2026-12-11 · Antigravity · Hiển thị `botanical_details.ecological_features` và nhãn `Chưa đánh giá (NE)` / `Not Evaluated (NE)` cho `iucn_status: 'NE'` ở `PlantDetailPage.tsx` (commit d8ba387).
- [x] 2026-12-11 · Antigravity · Nới Gate 4 trong `scripts/validateArticleContent.cjs` và `api/content_validator.php` (chấp nhận `ecological_features`, hạ mức Gate 4 xuống cảnh báo đối với `category: 'endemic'`) (commit d8ba387).
- [x] 2026-12-11 · Claude · Thêm endemic-21 Cọ Hạ Long, endemic-22 Primulina drakei, endemic-23 Cau chuột Cát Tiên (commit 34da155).
