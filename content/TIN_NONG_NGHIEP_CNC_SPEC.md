# Tiêu chuẩn Sản xuất Bản tin & Biểu đồ — Chuyên mục "Tin Nông nghiệp Công nghệ cao" (`/tin-nong-nghiep-cnc`)

Tài liệu này là **bộ quy chuẩn chính thức** để sản xuất các gói bản tin tổng hợp **Tin tức Nông nghiệp Công nghệ cao & Agritech** trên **Yêu Trồng Cây** (`yeutrongcay.com`) theo 4 chu kỳ: **Ngày (`daily`)**, **Tuần (`weekly`)**, **Tháng (`monthly`)**, **Năm (`yearly`)** — học theo kiến trúc `/tin-tuc-marketing` của Marketing2Student và tối ưu cho hệ sinh thái song ngữ **Việt – Anh (VI / EN)** của Yêu Trồng Cây.

Gói mẫu chuẩn có sẵn tại: `content/agritech-news-incoming/mau-tin-nong-nghiep-cnc-template/` (`status: "draft"`).

---

## Quy chuẩn biên tập

Mỗi số ngày, tuần, tháng và năm đều có **Việt Nam** và **Quốc tế** trong cả hai bản ngữ. Gói mẫu là bản nháp có số liệu minh họa — phải thay toàn bộ nội dung, chỉ số, biểu đồ và nguồn thật trước khi chuyển `status` sang `"ready"`.

### Chọn tin và viết bài

- **Tin ngày (`daily`)** ưu tiên sự kiện vừa xảy ra hoặc có hiệu lực trong 24 giờ tính đến thời điểm chốt. Chọn ít nhất một diễn biến có thể kiểm chứng cho mỗi khu vực. Nếu dẫn thông tin công bố trước đó, ghi rõ ngày gốc và giải thích giá trị thời sự. Không đưa số liệu nền lên thành tin mới.
- **Tin tuần (`weekly`)** nối các diễn biến quan trọng trong tuần và chỉ ra điều gì đã thay đổi. **Tin tháng (`monthly`)** so sánh với tháng trước hoặc cùng kỳ năm trước, lưu ý yếu tố mùa vụ nông nghiệp. **Tin năm (`yearly`)** tổng hợp xu hướng qua các quý và tách riêng triển vọng năm sau. Không cộng dồn các báo cáo trùng kỳ.
- Chọn tin có tác động thực tiễn tới nông trại, hợp tác xã, doanh nghiệp Agritech, chuỗi cung ứng hoặc người làm nông nghiệp đô thị. Luân phiên theo dõi: IoT/cảm biến/tự động hóa, nhà màng/thủy canh/vertical farm, AI/drone/robot, công nghệ sinh học & giống, truy xuất & chuỗi lạnh, thủy sản/chăn nuôi CNC, và chính sách/đầu tư/tín chỉ carbon.
- Đặt tít bằng chủ thể và hành động cụ thể. Sapo gồm một đến hai câu nêu điểm mới của cả hai khu vực. Dùng `<h2>` cho khu vực (**Việt Nam** / **Quốc tế** tương ứng **Vietnam** / **International**), `<h3>` cho từng tin. Đoạn đầu nêu sự kiện, mốc thời gian và nguồn; đoạn tiếp bổ sung chi tiết kỹ thuật, bối cảnh hoặc hệ quả. Mỗi đoạn tập trung một ý.
- Viết câu ngắn, rõ ràng, giải nghĩa thuật ngữ kỹ thuật khi xuất hiện lần đầu. Không bịa kết quả thử nghiệm, độ chính xác cảm biến hay cam kết ROI; ghi rõ đâu là công bố của doanh nghiệp, số liệu cơ quan quản lý, phép tính của ban biên tập hay ví dụ giả định. Dùng `author_name: "Ban Biên tập Yêu Trồng Cây"`.

### Phiếu kiểm tra trước khi xuất bản

1. Đối chiếu tên chủ thể, địa bàn, ngày sự kiện, ngày công bố và URL trực tiếp của tài liệu gốc (không dẫn trang chủ thay cho bài/báo cáo cụ thể). Dẫn nguồn trong đoạn văn và trong `citations` của cả hai ngôn ngữ.
2. Đối chiếu từng con số ở tiêu đề, sapo, tóm tắt (`tldr`), KPI (`kpi_strip`), biểu đồ (`charts`) và thân bài với nguồn gốc. Kiểm tra đơn vị, mẫu số, kỳ so sánh, phạm vi và ngày chốt (`as_of`). Phân biệt phần trăm với điểm phần trăm, doanh thu với lợi nhuận, dự báo với thực tế.
3. Đọc lại bản tiếng Anh như một bản tin độc lập. Hai bản phải khớp sự kiện, con số, nguồn, mức độ chắc chắn và vị trí đáp án `quiz.correctIndex`. Không để sót ký tự tiếng Việt có dấu trong bất kỳ trường `.en` hoặc `body.en.html` nào.
4. Chạy chuỗi kiểm định & đồng bộ 3 ngôn ngữ (VI / EN / ZH): `npm run check:agritech-news`, sau đó `npm run publish:agritech-news` (`--apply` toàn danh mục), `node scripts/translate-content-zh.mjs --only=agritech` (cập nhật bản Tiếng Trung Giản thể vào `public/i18n/zh/agritech.zh.json`), `npm run generate:metadata`, `npm run validate:content`, `npm run typecheck`, `npm test`, `npm run build`. Commit cả `public/i18n/zh/agritech.zh.json` cùng bản tin.

### Lịch sản xuất gợi ý cho bản tin ngày

- Ưu tiên tin trong 24 giờ tính đến thời điểm chốt theo giờ Việt Nam (`Asia/Ho_Chi_Minh`, UTC+7).
- Hướng tới 2–4 tin mỗi khu vực, 3–5 điểm nhanh, 1–2 biểu đồ và phần góc nhìn ứng dụng cho nông trại/hợp tác xã/doanh nghiệp Agritech.
- Dùng đúng tiêu đề `<h2>`: `Việt Nam` và `Quốc tế` (bản Anh: `Vietnam` và `International`), mỗi mục có ít nhất một `<h3>` và một `<p>`.
- Mỗi ngôn ngữ cần tối thiểu **2 URL nguồn trực tiếp** (không phải trang chủ `/`), mục `faq` và mục `quiz` cùng `correctIndex`.
- Chỉ chuyển gói sang `status: "archived"` khi chủ động lưu trữ; pipeline `--apply` sẽ chặn nếu một bài đang xuất bản bị mất khỏi danh mục mà không đánh dấu `archived`.

### Sự kiện Nông nghiệp Công nghệ cao sắp diễn ra

Sau phần Quốc tế, thêm `<h2>Sự kiện Nông nghiệp Công nghệ cao sắp diễn ra</h2>` (bản Anh: `<h2>Upcoming high-tech agriculture events</h2>`).

- Ưu tiên hội nghị, triển lãm Agritech, hội thảo khoa học, workshop, webinar về nông nghiệp thông minh, nhà màng, drone, IoT, sinh học, chuỗi lạnh diễn ra tại Việt Nam hoặc do đơn vị tại Việt Nam tổ chức (trong 30 ngày tới).
- Mỗi sự kiện có một `<h3>`, đơn vị tổ chức, chủ đề, đối tượng phù hợp, **ngày giờ Việt Nam (UTC+7)**, địa điểm/nền tảng, phí & hạn đăng ký nếu công bố.
- Dùng **đúng một thẻ `<a>`** có `href` HTTPS trực tiếp do ban tổ chức cung cấp (không phải trang chủ `/` hay link rút gọn), nhãn bắt đầu bằng `Đăng ký ` (bản Việt) hoặc `Register ` (bản Anh). Hai bản phải khớp thứ tự và URL.
- Khi chưa có sự kiện đủ căn cứ đang mở đăng ký, chỉ đặt một đoạn `<p>` duy nhất dưới `<h2>`:
  - Bản Việt: `<p>Chưa có sự kiện nào được xác minh là đang mở đăng ký.</p>`
  - Bản Anh: `<p>No upcoming events with open registration could be verified.</p>`

---

## 1. Cấu trúc Thư mục Gói Bản tin

Mỗi bản tin là một thư mục độc lập trong `content/agritech-news-incoming/<slug>/`:

```text
content/agritech-news-incoming/<slug>/
├── meta.json        # Siêu dữ liệu song ngữ VI/EN, news_meta, kpi_strip, charts[], faq, citations, quiz
├── body.vi.html     # Thân bài tiếng Việt (HTML sạch, nhúng thẻ neo biểu đồ)
├── body.en.html     # Thân bài tiếng Anh 100% (không chứa ký tự tiếng Việt có dấu)
└── cover.webp       # (Tùy chọn) Ảnh bìa <= 600KB (.webp, .jpg, .png)
```

---

## 2. Quy ước Chu kỳ, `period_key` & Slug (Bắt buộc 1 kỳ – 1 bản tin chuẩn)

| Chu kỳ (`news_meta.cadence`) | Định dạng `period_key` | Quy ước `slug` | Số biểu đồ tối thiểu | Độ dài khuyến nghị |
|---|---|---|---|---|
| `daily` | `YYYY-MM-DD` (vd `2026-12-19`) | `tin-nong-nghiep-cnc-ngay-YYYY-MM-DD` | **≥ 1** | 600–1.000 từ |
| `weekly` | `YYYY-Www` chuẩn ISO (vd `2026-W51`) | `tin-nong-nghiep-cnc-tuan-51-2026` | **≥ 2** | 1.200–1.800 từ |
| `monthly` | `YYYY-MM` (vd `2026-12`) | `tin-nong-nghiep-cnc-thang-12-2026` | **≥ 3** | 1.800–2.800 từ |
| `yearly` | `YYYY` (vd `2026`) | `toan-canh-nong-nghiep-cnc-nam-2026` | **≥ 4** | 3.000–5.000 từ |

> Pipeline `scripts/publish-agritech-news.mjs` sẽ **từ chối build** nếu có 2 gói `ready` trùng cặp `(cadence, period_key)`. Nếu cần cập nhật số liệu cho một kỳ đã có, hãy sửa trực tiếp gói của kỳ đó.

---

## 3. Cấu trúc `news_meta` trong `meta.json`

- `cadence`: `"daily" | "weekly" | "monthly" | "yearly"`
- `period_key`: khớp định dạng bảng trên.
- `period_range`: `{ "from": "YYYY-MM-DD", "to": "YYYY-MM-DD" }` (`from <= to`).
- `focus_tags`: mảng 1–4 nhãn thuộc bộ 7 chủ đề Nông nghiệp Công nghệ cao:
  1. `iot-cam-bien-tu-dong` (IoT, Cảm biến & Tự động hóa)
  2. `nha-mang-thuy-canh` (Nhà màng, Thủy canh & Farm thẳng đứng)
  3. `ai-drone-robot` (AI, Drone & Robot nông nghiệp)
  4. `cong-nghe-sinh-hoc-giong` (Công nghệ sinh học & Giống mới)
  5. `truy-xuat-chuoi-lanh` (Truy xuất nguồn gốc & Chuỗi lạnh)
  6. `thuy-san-chan-nuoi-cnc` (Thủy sản & Chăn nuôi CNC)
  7. `chinh-sach-dau-tu-tin-chi-carbon` (Chính sách, Đầu tư & Nông nghiệp xanh)
- `kpi_strip`: mảng 2–6 chỉ số nổi bật, mỗi phần tử gồm:
  - `label`: `{ "vi": "...", "en": "..." }` (2–60 ký tự)
  - `value`: chuỗi số liệu gọn (vd `"+14.5%"`, `"38.4%"`, `"420 ha"`)
  - `change`: tùy chọn chuỗi hoặc `{ "vi": "...", "en": "..." }`
  - `trend`: `"up" | "down" | "neutral"`

---

## 4. Tiêu chuẩn Biểu đồ Khai báo JSON (`charts[]` + Thẻ neo HTML)

**Không** tự nhúng `<svg>`, `<canvas>`, `<script>`, `<style>` hay ảnh biểu đồ chứa chữ. Thay vào đó:

1. Khai báo số liệu chuẩn trong `meta.json -> charts[]`:
   - `id`: slug chữ thường (vd `"ty-trong-ung-dung-agritech-vn"`).
   - `type`: `"line" | "area" | "bar" | "grouped_bar" | "stacked_bar" | "combo" | "horizontal_bar" | "donut"`.
   - `title`, `unit`, `source`: bắt buộc đủ `{ vi, en }`.
   - `subtitle`: tùy chọn `{ vi, en }`.
   - `x_labels`: `{ vi: [...], en: [...] }`, tối thiểu 2 nhãn, cùng độ dài ở cả 2 ngôn ngữ.
   - `series`: mảng chuỗi số liệu:
     - `name`: `{ vi, en }`
     - `style`: `"bar" | "line"` (dùng cho `combo`)
     - `axis`: `"left" | "right"` (tùy chọn trục Y kép)
     - `values`: mảng số `number` thuần (hoặc `null` nếu khuyết), **bắt buộc khớp độ dài `x_labels`**.
   - `reference_line`: tùy chọn `{ "value": number, "label": { vi, en } }`.
   - `as_of`: ngày chốt số liệu `YYYY-MM-DD`.

2. Đặt thẻ neo vào đúng vị trí phân tích trong **cả 2 file** `body.vi.html` và `body.en.html`:
```html
<figure data-ytc-chart="ty-trong-ung-dung-agritech-vn"></figure>
```

---

## 5. Nguồn Dữ liệu Ưu tiên & Lệnh Kiểm định / Xuất bản

- Ưu tiên nguồn gốc đáng tin cậy: Bộ Nông nghiệp và Môi trường, Cục Trồng trọt & Bảo vệ thực vật, Cục Thủy sản, Tổng cục Thống kê, Hiệp hội Nông nghiệp Số Việt Nam (VIDA), FAO, World Bank, USDA, CGIAR / IRRI, AgFunder, PrecisionAg, Báo Nông nghiệp và Môi trường, VnEconomy, thông cáo chính thức của doanh nghiệp/viện nghiên cứu.
- Kiểm tra toàn bộ gói (kể cả bản nháp):

```bash
npm run check:agritech-news
```

- Kiểm tra riêng một gói:

```bash
node scripts/publish-agritech-news.mjs --check --include-drafts --slug=<slug>
```

- Xuất bản tất cả gói `status: "ready"` vào `src/data/agritechNewsCatalog.json` và `public/agritech-news-content/<slug>.json`:

```bash
npm run publish:agritech-news
```

- Sau đó đồng bộ metadata SEO server-side và chạy chuỗi kiểm tra:

```bash
npm run generate:metadata
npm run validate:content
npm run typecheck
npm test
npm run build
```
