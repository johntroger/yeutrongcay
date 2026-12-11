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

- [ ] 2026-12-11 · Gửi: Claude → Antigravity · Thêm ô ghi tác giả và giấy phép ảnh cho hồ sơ cây
  Chi tiết: thêm `image_credit` và `image_license` (tùy chọn) vào kiểu `Plant` (`src/types/index.ts`) và hiển thị dưới ảnh bìa trang chi tiết cây. Ảnh CC BY/CC BY-SA bắt buộc ghi tác giả; hiện tác giả ảnh của endemic-21..23 đang ghi tạm trong `reference_sources` (mục "Ảnh bìa: ..."). Khi có ô mới, báo lại tại đây để phía nội dung chuyển dữ liệu sang. Commit gốc: 34da155.
- [ ] 2026-12-11 · Gửi: Claude → Antigravity · Hiển thị `ecological_features` và mức IUCN `NE`
  Chi tiết: commit 34da155 thêm `botanical_details.ecological_features?: string[]` (đặc điểm hình thái/sinh thái then chốt, dùng khi loài chưa có hoạt chất được công bố) và giá trị `iucn_status: 'NE'` (chưa đánh giá). `PlantDetailPage.tsx` chưa hiển thị `ecological_features`; nên hiển thị như `active_compounds`, và hiện `NE` thành "Chưa đánh giá / Not Evaluated".
- [ ] 2026-12-11 · Gửi: Claude → Antigravity · Nới Gate 4 của trình kiểm định cây
  Chi tiết: `scripts/validateArticleContent.cjs` (và `api/content_validator.php` nếu cùng luật) buộc mỗi hồ sơ có ≥2 hoạt chất. Nhiều loài đặc hữu chưa có dữ liệu hoạt chất được công bố, nên luật này dễ đẩy tới việc ghi số liệu không có nguồn. Đề xuất: chấp nhận `ecological_features` (validator đã đọc trường này) và để Gate 4 là cảnh báo thay vì lỗi với `category: 'endemic'`.
- [ ] 2026-12-11 · Gửi: Claude → người dùng · [CẦN NGƯỜI DÙNG] Bốn loài đặc hữu chưa có ảnh thật được phép dùng
  Chi tiết: Vân sam Fansipan, Tuế Lindström, Thiên tuế Hải Vân, Trầm Bà Nà. Chờ người dùng quyết dùng ảnh minh họa AI hay để sau.

## Đã xong

- [x] 2026-12-11 · Claude · Thêm endemic-21 Cọ Hạ Long, endemic-22 Primulina drakei, endemic-23 Cau chuột Cát Tiên (commit 34da155).
