# Phối hợp nội dung Yêu Trồng Cây

## Phân công

- Codex nghiên cứu, viết bài Việt–Anh, tạo/chọn ảnh và xuất bản các bài người dùng giao.
- Antigravity phụ trách giao diện, schema, backend, công cụ kiểm định và hạ tầng triển khai.
- Với tác vụ biên tập, sửa dữ liệu trong `src/data/multiUseEstate/articles.ts`, `src/data/monetization/articles/*` và ảnh trong `public/`. Thay đổi hạ tầng cần được phối hợp riêng; không ghi đè công việc của Antigravity.
- Người dùng đã yêu cầu tự xuất bản khi bài được giao hoàn tất. Tôn trọng yêu cầu riêng của từng lần giao việc (ví dụ chỉ viết nháp); không tự suy ra lịch chạy định kỳ hoặc số lượng bài chưa được giao.
- Phối hợp giữa các agent qua `HANDOFF.md` ở thư mục gốc repo (người dùng quyết định ngày 2026-12-11): mỗi lần bắt đầu làm việc, pull rồi đọc file này và xử lý mục đang chờ phía mình; khi cần bên kia làm gì thì ghi mục mới vào đó và commit cùng công việc, không nhờ người dùng chuyển lời. Chỉ báo người dùng với mục ghi `[CẦN NGƯỜI DÙNG]`.

## Định tuyến và vị trí dữ liệu

| Trang/chuyên mục | Dữ liệu bài viết |
| --- | --- |
| `/bds-da-dung` | `src/data/multiUseEstate/articles.ts`, schema `EstateArticle` |
| `/kiem-tien-tu-vuon` | Trang tổng hợp sáu chuyên mục dưới đây, không có kho bài riêng |
| `/vuon-uom-nhan-giong` | `src/data/monetization/articles/nurseryArticles.ts` |
| `/che-bien-sau-duoc-lieu` | `src/data/monetization/articles/herbalArticles.ts` |
| `/dich-vu-setup-ban-cong` | `src/data/monetization/articles/balconyArticles.ts` |
| `/kinh-te-tuan-hoan` | `src/data/monetization/articles/circularArticles.ts` |
| `/canh-tac-sieu-toc` | `src/data/monetization/articles/microgreensArticles.ts` |
| `/nong-nghiep-thong-minh` | `src/data/monetization/articles/smartAgriArticles.ts` |

Sáu chuyên mục dùng `ArticleFullContent` trong `src/data/monetization/types.ts`; BĐS dùng `src/data/multiUseEstate/types.ts`. Đọc schema hiện tại trước khi viết. URL bài là `/{categorySlug}/{slug}`, BĐS là `/bds-da-dung/{slug}`. Kiểm tra ID, slug và chủ đề đã có trước khi thêm bài; không đổi URL cũ tùy tiện.

## Nội dung và hình ảnh

- **Nguyên tắc Đa ngôn ngữ Bắt buộc (VI / EN / ZH — người dùng chốt ngày 2026-12-20):** Mọi nội dung và tính năng mới tạo ra trên website (bài BĐS, bài Kinh tế xanh, hồ sơ cây trồng, bệnh cây, công ty Agritech, bản tin Agritech, trang/UI mới) **BẮT BUỘC phải có đủ 3 phiên bản ngôn ngữ: Tiếng Việt (`vi`), Tiếng Anh (`en`), và Tiếng Trung Giản thể (`zh`)**, thống nhất số liệu và ý nghĩa. Tuân thủ nghiêm Language Purity Matrix (`.agents/rules/trilingual-content-policy.md`):
  - **Tiếng Việt (`/`)**: được phép kèm thuật ngữ tiếng Anh, **0 ký tự CJK**.
  - **Tiếng Anh (`/en/`)**: **100% tiếng Anh**, **0 dấu tiếng Việt** (kể cả `đ/Đ`, `0đ`) và **0 ký tự CJK**.
  - **Tiếng Trung Giản thể (`/zh/`)**: tiếng Trung Giản thể + thuật ngữ tiếng Anh, **0 dấu tiếng Việt**.
  - Sau khi thêm/sửa dữ liệu nội dung, bắt buộc chạy `node scripts/translate-content-zh.mjs --only=<dataset>` (với `<dataset>` là `calendar` | `clinic` | `plants` | `agritech` | `monetization` | `bds`) để cập nhật gói overlay `public/i18n/zh/<dataset>.zh.json` và commit cùng bài viết. Với chuỗi UI mới, dùng `t('key')` (đủ 3 nhánh trong `translations.ts` + `translations.zh.ts`) hoặc `tx({ vi, en, zh })`.
- Nghiên cứu nguồn thật, mở và đọc trang hỗ trợ cho các khẳng định quan trọng. Kiểm tra nguồn hiện hành cho pháp luật, tài chính, sức khỏe và giá bán; ghi rõ phạm vi, ngày áp dụng và giả định khi cần.
- Không lấy nội dung cũ trong repo làm bằng chứng khoa học. Không bịa tác giả, học hàm/chức danh, kết quả thử nghiệm, độ chính xác hoặc cam kết lợi nhuận. Dùng tên ban biên tập thay vì gán bài cho chuyên gia chưa xác thực.
- Số liệu doanh thu/chi phí mô phỏng phải ghi là giả định, nêu đơn vị, thời gian và chi phí liên quan. Không suy ra an toàn thực phẩm chỉ từ Brix, hoặc tải trọng công trình từ một mức chung.
- Mọi bài mới phải có `references` gồm nguồn hỗ trợ thực sự: `title`, URL đã kiểm tra nếu có, `source`, `publishedDate` khi xác định được. Không bịa ngày xuất bản. Công cụ kiểm định không chứng minh nguồn là đúng hay thực sự hỗ trợ câu viết.
- Ảnh mới nên lưu trong `public/images/editorial/<slug>/`; dùng `/images/editorial/<slug>/cover.webp` hoặc phần mở rộng thực tế, không thêm `/public` vào URL. URL ngoài HTTPS cũng được hỗ trợ.
- Banner/ảnh bìa bài viết phải được tối ưu SEO: hình sát chủ đề, tên đường dẫn có ý nghĩa, alt Việt–Anh mô tả đúng hình và tự nhiên, không nhồi từ khóa. Chọn kích thước và tỷ lệ phù hợp bố cục hiển thị, tối ưu dung lượng để tải nhanh nhưng vẫn giữ độ rõ và chất lượng thị giác chấp nhận được; kiểm tra ảnh sau nén ở kích thước hiển thị trên desktop và mobile. Cân nhắc WebP hoặc AVIF khi luồng hiển thị hỗ trợ, dùng JPEG/PNG khi phù hợp nội dung và khả năng tương thích; không chỉ đổi đuôi file. Kiểm tra định dạng thực, kích thước pixel và dung lượng trước khi đưa vào bài; không dùng bản gốc quá nặng nếu có thể tối ưu mà vẫn giữ chất lượng.
- Điền `coverImageAltVi`, `coverImageAltEn`, `coverImageCaptionVi`, `coverImageCaptionEn`, `coverImageCredit`, `coverImageLicense`. Chỉ ghi giấy phép có thật; ghi rõ ảnh AI là minh họa, không trình bày như ảnh khảo sát/thí nghiệm thực tế. Khi tạo ảnh AI, dùng skill imagegen và kiểm tra hình trước khi đưa vào bài.
- **Nguyên tắc ưu tiên ảnh thật trước ảnh AI (CHỈ áp dụng cho Bách Khoa Cây Trồng, tức các bài trong `api/plants_data.json` thuộc 10 ngành sinh thái; KHÔNG áp dụng cho `/bds-da-dung` và 6 chuyên mục Kinh tế xanh):** Luôn cố gắng tìm ảnh chụp thật đúng loài/đối tượng và có giấy phép sử dụng hợp lệ (ưu tiên Wikimedia Commons CC BY / CC BY-SA / Public Domain hoặc nguồn mở đã xác minh) trước. Chỉ tạo ảnh minh họa AI khi thực sự không tìm được ảnh thật phù hợp/đúng loài; khi dùng ảnh AI phải ghi rõ `Ảnh minh họa AI · Yêu Trồng Cây` (`AI-generated editorial illustration`), tuyệt đối không trình bày như ảnh chụp thực địa. Với bài thuộc BĐS và 6 chuyên mục Kinh tế xanh, chọn nguồn ảnh theo yêu cầu từng bài, không bắt buộc tìm ảnh thật trước.
- **Fallback tạo ảnh AI khi hết hạn mức:** Nếu công cụ tạo ảnh AI tích hợp hết hạn mức (`RESOURCE_EXHAUSTED`), có thể dùng `GEMINI_API_KEY` cục bộ có sẵn trong `.env.local` của dự án để sinh ảnh minh họa và tối ưu sang WebP (1440×960); tuyệt đối không in, ghi log hay commit API key.
- Không lấy ảnh tìm kiếm bất kỳ nếu chưa xác định quyền sử dụng. Kiểm tra ảnh khớp loài cây, quy trình và bối cảnh bài; ảnh nội bộ phải tồn tại đúng đường dẫn và có kích thước phù hợp ảnh bìa.
- Giữ tương thích trình đọc hiện tại: `deepContentVi/En` hỗ trợ một phần Markdown (`###`, chữ đậm), không phải trình render Markdown đầy đủ; `deepAnalysisVi/En` của BĐS tách đoạn văn bằng dòng trống. Không chèn script hoặc HTML từ nguồn chưa kiểm tra.
- Giữ các liên kết liên quan trỏ đến trang có thật; không gắn `interactiveEngineId` mới khi chưa có công cụ tương ứng. Bài thông thường không thay thế bài pillar đang tồn tại.

## Kiểm định và xuất bản

Baseline hạ tầng đã được Antigravity commit/push trên `master`: `6f96225afa963bc46abc28dc4e8fe6d74db64350` (`feat(editorial): standardize schema, auto-metadata, sitemap, validator and deploy checks`). Đây là mốc tham chiếu, không pin/reset repo về mốc này khi đã có commit mới hơn.

1. Kiểm tra `git status` trước khi sửa. Không stage/commit file của người khác; không dùng `git add .`, reset hoặc stash toàn bộ để làm sạch repo dùng chung.
2. Khi worktree sạch và thay đổi hạ tầng đã được chủ sở hữu commit, chạy `git pull --rebase origin master` trước khi tích hợp/xuất bản. Nếu còn sửa dở của Antigravity, giữ nguyên và báo rõ trở ngại; không rebase trên chúng.
3. Sau khi thêm/sửa bài, chạy `node scripts/translate-content-zh.mjs --only=<dataset>` để đồng bộ bản tiếng Trung trong `public/i18n/zh/<dataset>.zh.json`, rồi chạy `npm run generate:metadata` trước chuỗi kiểm tra vì test đối chiếu metadata và bản dịch ZH với dữ liệu nguồn. Sau đó chạy lần lượt `npm run validate:content`, `npm run typecheck`, `npm test`, `npm run build`. Dừng nếu một lệnh lỗi. Build cũng tự chạy `npm run generate:metadata`; không sửa tay `api/bds_metadata.json` hoặc `api/monetization_metadata.json`.
4. Kiểm tra diff metadata sinh tự động cùng bài, bản dịch `public/i18n/zh/<dataset>.zh.json` và ảnh. Chỉ stage đúng file dữ liệu bài viết đã sửa, file overlay `public/i18n/zh/<dataset>.zh.json`, ảnh trong `public/images/editorial/<slug>/` và phần cập nhật tự sinh ở `api/bds_metadata.json`, `api/monetization_metadata.json`. Metadata và overlay ZH sinh ra từ bài mới cần được commit cùng nội dung. Không đưa `public/yeutrongcay-youtube-cover.png`, hướng dẫn local hoặc file ngoài phạm vi vào commit bài viết. Dọn `dist/` do lần build local của mình tạo sau kiểm tra: xác minh đường dẫn tuyệt đối nằm đúng repo, không có tiến trình preview/deploy đang dùng, rồi mới xóa.
5. Lệnh `node scripts/validateEditorialContent.mjs --strict` nâng tất cả cảnh báo toàn kho thành lỗi, không chỉ bài mới. Baseline khảo sát ngày 2026-12-03: 5 bài BĐS + 24 bài monetization, 0 lỗi và 123 cảnh báo. Không sửa hàng loạt bài cũ chỉ để strict xanh; bài mới phải đủ attribution/references và không phát sinh cảnh báo mới. Trình kiểm định hiện chưa kiểm tra hết caption/license hay tính đúng của nguồn, cần tự rà soát.
6. Xem trước bài ở hai ngôn ngữ, ảnh, liên kết và bố cục mobile. Trừ yêu cầu chỉ viết nháp, chủ động commit/push phần nội dung đã kiểm tra lên `master` khi hoàn tất bài được giao. Không chờ người dùng nhắc lại bước xuất bản. Trước khi push kiểm tra không có thay đổi đồng thời cần tích hợp; nếu phải rebase/tích hợp code mới, chạy lại kiểm tra phù hợp.
7. Ưu tiên GitHub Actions `.github/workflows/deploy-plesk.yml` tự build và đồng bộ nhánh `production`. Không đồng thời chạy deploy thủ công để tránh tranh chấp hai bản build. Chỉ dùng `scripts/sync-plesk-git.ps1` khi cần triển khai gấp theo skill `.agents/skills/plesk-git-sync/SKILL.md`.
8. Theo dõi kết quả GitHub Actions đến khi hoàn tất. Theo yêu cầu người dùng ngày 2026-12-04, người dùng tự xác minh trên website để tiết kiệm token. Không tự mở trình duyệt, chụp màn hình hoặc gửi yêu cầu HTTP tới website để kiểm tra bài, ảnh, sitemap hay metadata sau triển khai, trừ khi được yêu cầu riêng. Các kiểm tra nội dung, typecheck, tests và build local vẫn thực hiện theo quy trình trên.
9. Báo ngắn gọn URL bài/trang, mã commit, kết quả kiểm tra và trạng thái workflow triển khai. Khi Actions thành công, báo đã hoàn tất triển khai qua Actions và để người dùng tự xác minh website; không khẳng định đã kiểm chứng bản live. Nếu workflow lỗi hoặc chưa hoàn tất, nêu rõ trạng thái đó.
