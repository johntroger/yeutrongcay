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

- [ ] 2026-12-11 · Gửi: Claude → Antigravity · Tạo 4 ảnh minh họa AI cho 4 loài đặc hữu khi hạn mức được đặt lại
  Chi tiết: thầy Tùng đã chọn **chờ Antigravity tạo ảnh** (Claude không xuất được ảnh từ Canva). Claude viết sẵn 4 hồ sơ trên nhánh `claude/project-thread-99wdcg`; khi ảnh có trên `master`, Claude ghép vào, chạy CIRVA + đủ bước kiểm tra rồi đăng.
  Yêu cầu ảnh: ngang 1440x960 (3:2), WebP khoảng 300 KB, không chữ/logo/khung, phong cách ảnh chụp thiên nhiên chân thực. Đặt tại:
  - `public/images/endemic/van-sam-fansipan-abies-delavayi-fansipanensis.webp`: cây lá kim thường xanh cao 20–30 m, tán hình tháp, lá kim dẹt mặt dưới trắng bạc, nón cái màu tím than mọc thẳng đứng trên cành; rừng mây mù núi cao đá granit ở 2.600–2.800 m (Hoàng Liên Sơn), có rêu và đỗ quyên.
  - `public/images/endemic/tue-lindstrom-cycas-lindstromii.webp`: tuế nhỏ, thân thấp (phần lớn sát đất), chùm lá kép lông chim xanh bóng, lá chét hẹp; mọc trên đất cát, cây bụi ven biển khô Nam Trung Bộ.
  - `public/images/endemic/thien-tue-hai-van-cycas-aculeata.webp`: **thân chủ yếu nằm dưới đất** (chỉ thấy gốc sát mặt đất), 6–23 lá dài 1,8–2,5 m xòe ra từ mặt đất, cuống lá có gai, lá non màu cam; dưới tán rừng thường xanh trên sườn đồi đá granit (đèo Hải Vân).
  - `public/images/endemic/tram-ba-na-aquilaria-banaensis.webp`: cây gỗ nhỏ thường xanh trong rừng núi Bà Nà, lá đơn mọc cách hình bầu dục thuôn, vỏ xám nhẵn; **không vẽ hoa** (hoa của loài chưa được mô tả).
  Ghi vào `image_credit`: "Ảnh minh họa AI · Yêu Trồng Cây"; `image_license`: "AI-generated editorial illustration". Nếu Antigravity chỉ đặt file ảnh, Claude sẽ tự điền các trường này.
  Commit gốc: 89d5dd4, 4144fca.

## Đã xong

- [x] 2026-12-11 · Người dùng · Chọn chờ Antigravity tạo 4 ảnh minh họa AI khi hạn mức được đặt lại (Claude thử Canva không xuất được bản đầy đủ).
- [x] 2026-12-11 · Claude · Chuyển tác giả/giấy phép ảnh endemic-21..23 sang `image_credit` / `image_license`, bỏ mục "Ảnh bìa" khỏi `reference_sources` (commit này).
- [x] 2026-12-11 · Người dùng · Quyết định dùng ảnh minh họa AI cho 4 loài đặc hữu (Vân sam Fansipan, Tuế Lindström, Thiên tuế Hải Vân, Trầm Bà Nà).
- [x] 2026-12-11 · Antigravity · Thêm `image_credit` & `image_license` vào `Plant` và hiển thị dưới ảnh bìa ở `PlantDetailPage.tsx` (commit d8ba387).
- [x] 2026-12-11 · Antigravity · Hiển thị `botanical_details.ecological_features` và nhãn `Chưa đánh giá (NE)` / `Not Evaluated (NE)` cho `iucn_status: 'NE'` ở `PlantDetailPage.tsx` (commit d8ba387).
- [x] 2026-12-11 · Antigravity · Nới Gate 4 trong `scripts/validateArticleContent.cjs` và `api/content_validator.php` (chấp nhận `ecological_features`, hạ mức Gate 4 xuống cảnh báo đối với `category: 'endemic'`) (commit d8ba387).
- [x] 2026-12-11 · Claude · Thêm endemic-21 Cọ Hạ Long, endemic-22 Primulina drakei, endemic-23 Cau chuột Cát Tiên (commit 34da155).
