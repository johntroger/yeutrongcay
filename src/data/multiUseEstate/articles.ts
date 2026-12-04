import { EstateArticle } from './types.ts';

export const ESTATE_ARTICLES: EstateArticle[] = [
  {
    id: 'bds-06',
    slug: 'khao-sat-hien-trang-dat-vuon-truoc-khi-lap-mo-hinh',
    pillarId: 'kien-truc-sinh-thai',
    titleVi: 'Khảo sát hiện trạng đất vườn: 6 nhóm dữ liệu trước khi lập mô hình đa dụng',
    titleEn: 'Garden Property Site Survey: Six Data Groups Before Planning Mixed Uses',
    subtitleVi: 'Lập hồ sơ đất, nước, nắng và vận hành để biết cần đo gì, hỏi ai và thử nghiệm ở đâu trước khi đầu tư.',
    subtitleEn: 'Build a record of soil, water, sunlight and operations to identify what to measure, whom to consult and where to run a small trial.',
    excerptVi: 'Một khu vườn đẹp chưa đủ để chọn mô hình khai thác. Hướng dẫn lập sơ đồ hiện trạng, kiểm tra nguồn nước, lấy mẫu đất theo vùng và ghi rõ những dữ liệu còn thiếu trước khi thiết kế.',
    excerptEn: 'An attractive garden is only a starting point. Learn to map existing conditions, document water supply, separate soil sampling zones and record missing evidence before choosing a design.',
    readTimeMinutes: 10,
    authorName: 'Ban Biên Tập Yêu Trồng Cây',
    authorRoleVi: 'Biên tập kiến thức làm vườn & sử dụng đất sinh thái',
    authorRoleEn: 'Gardening & Ecological Land Use Editorial Team',
    lastUpdated: '2026-12-03',
    isFeatured: false,
    coverImage: '/images/editorial/khao-sat-hien-trang-dat-vuon-truoc-khi-lap-mo-hinh/cover.jpg',
    coverImageAltVi: 'Tranh minh họa khảo sát vườn với sơ đồ, mẫu đất và thước đo; phía sau là luống rau, cây ăn quả và rãnh nước.',
    coverImageAltEn: 'Illustration of a garden survey with a site sketch, soil sample and tape measure, overlooking vegetable beds, fruit trees and a drainage swale.',
    coverImageCaptionVi: 'Ảnh minh họa do AI tạo cho bài viết; không mô tả khu đất hay kết quả khảo sát thực tế.',
    coverImageCaptionEn: 'AI-generated editorial illustration; it does not depict a real property or actual survey results.',
    coverImageCredit: 'Yêu Trồng Cây · OpenAI ImageGen',
    coverImageLicense: 'AI-generated illustration; no third-party stock license claimed',
    tags: ['Khảo sát đất vườn', 'Hiện trạng khu đất', 'Nguồn nước tưới', 'Lấy mẫu đất', 'Thiết kế vườn sinh thái'],
    executiveSummaryVi: 'Trước khi lập mô hình đất vườn đa dụng, hãy ghi nhận 6 nhóm dữ liệu: địa hình và thoát nước, nguồn nước, đất trồng, nắng và gió, lối tiếp cận và hạ tầng, nhân lực và chi phí duy trì. Phân biệt số đã đo, thông tin cần xác minh và giả định thiết kế. Hồ sơ này phục vụ sàng lọc kỹ thuật, không thay thế hồ sơ pháp lý hay khảo sát chuyên ngành.',
    executiveSummaryEn: 'Before planning mixed uses for a garden property, record six data groups: terrain and drainage, water supply, growing soil, sun and wind, access and infrastructure, and labour and maintenance costs. Separate measurements, unverified reports and design assumptions. This record supports technical screening; it does not replace legal checks or specialist surveys.',
    keyMetrics: [
      { labelVi: 'Phạm vi ghi chép', labelEn: 'Record scope', value: '6', unit: 'nhóm / groups', noteVi: 'Khung kiểm tra do ban biên tập đề xuất, không phải tiêu chuẩn bắt buộc.', noteEn: 'An editorial checklist, not a mandatory technical standard.' },
      { labelVi: 'Phương án đối chiếu', labelEn: 'Options to compare', value: '2+', noteVi: 'Gồm phương án giữ cách dùng hiện tại; số lượng là gợi ý của bài.', noteEn: 'Include continued current use; the count is an editorial suggestion.' },
      { labelVi: 'Mức độ tin cậy dữ liệu', labelEn: 'Evidence categories', value: '3', noteVi: 'Đã đo; cần xác minh; giả định. Đây là cách tổ chức hồ sơ đề xuất.', noteEn: 'Measured, unverified and assumed: a suggested record structure.' },
      { labelVi: 'Nhật ký dùng chung', labelEn: 'Shared field log', value: '1', noteVi: 'Gắn ảnh, ngày quan sát và người phụ trách từng việc cần kiểm tra.', noteEn: 'Connect photos, observation dates and ownership of follow-up tasks.' },
    ],
    comparisonTable: {
      headersVi: ['Nhóm dữ liệu', 'Cần ghi nhận', 'Khi cần kiểm tra chuyên môn'],
      headersEn: ['Data group', 'What to record', 'When specialist checks are needed'],
      rowsVi: [
        ['Địa hình & thoát nước', 'Điểm cao/thấp tương đối, dấu nước đọng, hướng nước chảy quan sát được.', 'Có sạt trượt, xói lở, taluy hoặc dự định san nền, làm kè.'],
        ['Nguồn nước', 'Nguồn cấp, lịch mất nước, lưu lượng đo kèm thời điểm, nhu cầu từng hoạt động.', 'Cần đánh giá chất lượng nước, công suất nguồn hoặc thiết kế cấp thoát nước.'],
        ['Đất trồng', 'Lịch sử sử dụng, vùng đất khác nhau, mã mẫu và kết quả phân tích.', 'Nghi ô nhiễm, đất đắp không rõ nguồn, rễ phát triển bất thường.'],
        ['Nắng & gió', 'Vùng bóng râm theo thời điểm, hướng gió quan sát và tác động lên cây.', 'Cần thiết kế kết cấu, chắn gió hoặc đánh giá rủi ro cây lớn.'],
        ['Tiếp cận & hạ tầng', 'Bề rộng thực tế tại điểm hẹp, mặt đường, điện, vị trí tập kết vật tư.', 'Chưa rõ quyền sử dụng lối đi hoặc cần nâng cấp điện, đường.'],
        ['Vận hành', 'Giờ công, công việc định kỳ, vật tư thay thế, chi phí đưa hàng ra ngoài.', 'Phương án chỉ vận hành được khi có nhân lực hoặc dịch vụ chưa xác nhận.'],
      ],
      rowsEn: [
        ['Terrain & drainage', 'Relative high and low points, ponding marks and observed flow directions.', 'Slope movement, erosion, retaining slopes or proposed earthworks.'],
        ['Water supply', 'Sources, interruptions, dated flow measurements and demand by activity.', 'Water quality, source capacity or supply and drainage design need assessment.'],
        ['Growing soil', 'Land-use history, distinct soil zones, sample IDs and laboratory results.', 'Suspected contamination, unknown fill or unusual root development.'],
        ['Sun & wind', 'Shade at different times, observed wind direction and effects on plants.', 'Structural design, wind protection or large-tree risk requires assessment.'],
        ['Access & infrastructure', 'Measured bottlenecks, road surface, power and material storage locations.', 'Access rights are unclear or roads and power need upgrading.'],
        ['Operations', 'Labour time, recurring tasks, replacement materials and outbound transport.', 'The option depends on unconfirmed staff or services.'],
      ],
    },
    deepAnalysisVi: `Bắt đầu bằng câu hỏi khu đất cần làm được việc gì. Một vườn cây ăn quả, một khu nhân giống và một khu vườn có hoạt động đón khách sẽ cần cách tổ chức khác nhau. FAO nhấn mạnh việc đánh giá độ thích hợp phải gắn với mục đích sử dụng cụ thể [1]. Vì vậy, hãy viết ngắn mục tiêu, người trực tiếp vận hành và những điều kiện chưa thể thay đổi trước khi vẽ phối cảnh.

Khung 6 nhóm dưới đây là gợi ý thực hành của ban biên tập, không phải quy trình chứng nhận của FAO. Với mỗi mục, dùng ba nhãn: “đã đo” kèm cách đo và ngày ghi nhận; “cần xác minh” kèm người cung cấp thông tin; “giả định” kèm lý do sử dụng tạm. Cách ghi này giúp một nhận xét như “đất ít ngập” không tự biến thành kết luận thiết kế.

1. Địa hình và đường nước: vẽ trước khi cải tạo. Trên sơ đồ phác, đặt tên cho cổng, cây lớn, rãnh hiện hữu, vùng trũng và nơi có dấu bùn. Chụp ảnh từ các điểm cố định để so sánh giữa những lần ghé vườn. Nếu có thể quan sát sau mưa trong điều kiện an toàn, ghi nơi nước vào, nơi đọng và nơi thoát; không đi xuống dòng chảy hoặc taluy đang bất ổn. Lời kể của người canh tác lâu năm là đầu mối để kiểm tra thêm, cần ghi rõ ai kể và thời điểm nào.

Đừng quyết định đào mương chỉ vì thấy một vũng nước trong một lần ghé. Việc đánh giá đất theo FAO xem xét nhiều yếu tố cùng nhau, như điều kiện rễ, thoát nước và nguy cơ xói mòn [2]. Với khu dốc hoặc công trình thoát nước dự kiến, hãy yêu cầu người có chuyên môn kiểm tra trước khi thay đổi dòng chảy. Sơ đồ đi bộ và ứng dụng bản đồ phổ thông không thay thế khảo sát địa hình, địa chất hay xác định ranh giới.

2. Nguồn nước: phân biệt nguồn đang có với lượng có thể sử dụng. Lập một dòng cho từng nguồn: ai quản lý, dùng vào việc gì, lúc nào thường gián đoạn và dữ liệu nào chưa biết. Một lần đo ở vòi không chứng minh nguồn cấp đủ cho cả mùa khô. Cần đối chiếu điều kiện nguồn và nhu cầu theo mùa của phương án trồng; FAO phân biệt khả năng cấp nước với lượng mưa đơn thuần [2]. Chất lượng nước cho tưới hoặc sinh hoạt phải được xem xét theo mục đích sử dụng, không kết luận bằng màu hay độ trong.

Ví dụ tính thuần túy để tập lập bảng: giả sử đo được 10 lít/phút tại đầu ra trong điều kiện cụ thể, và vận hành tổng cộng 60 phút/ngày, thể tích lý thuyết là 10 × 60 = 600 lít/ngày. Nếu tự giả định nhu cầu 800 lít/ngày, chênh lệch là 200 lít/ngày, trước khi xét tổn thất và biến động nguồn. Đây không phải định mức tưới, phép thử công suất giếng hay khuyến nghị chọn bồn. Hãy thay cả lưu lượng, thời gian và nhu cầu bằng dữ liệu phù hợp khu đất; bồn chứa chỉ hữu ích khi có nguồn để nạp lại.

3. Đất trồng: chia vùng trước khi lấy mẫu. Đánh dấu vùng từng bón phân khác nhau, vùng đất đắp và vùng có lịch sử cây trồng riêng. Penn State hướng dẫn lấy mẫu tách biệt khi loại đất hoặc lịch sử quản lý khác nhau [3]. Trao đổi trước với phòng thử nghiệm về loại phân tích, độ sâu, số điểm, dụng cụ, bảo quản và thông tin cây dự định trồng. Giữ sơ đồ mã mẫu để kết quả có thể quay lại đúng vị trí trên vườn.

Không áp một giá trị pH chung cho toàn bộ cây và hoạt động. Phiếu phân tích phải được diễn giải theo cây, phương pháp thử và điều kiện canh tác. Nếu nghi đất nhiễm bẩn hoặc có nguồn đổ thải cũ, nêu rõ nghi ngờ để được tư vấn phép thử phù hợp; một gói kiểm tra dinh dưỡng chưa đủ để kết luận đất an toàn. Trong hồ sơ, tách thông tin độ phì phục vụ trồng trọt khỏi yêu cầu khảo sát nền móng phục vụ xây dựng.

4. Nắng và gió: ghi thời điểm, không chỉ ghi hướng đất. Tạo các ô ghi chép buổi sáng, giữa ngày và chiều; chụp bóng của cây hoặc công trình hiện hữu cùng ngày quan sát. Ghi riêng gió làm cây nghiêng, cành va quệt hay bề mặt đất khô nhanh. Lịch ghi chép này là cách tổ chức công việc do bài đề xuất. Nếu chưa có dữ liệu mùa khác, đánh dấu khoảng trống thay vì suy ra toàn năm từ một buổi khảo sát.

5. Tiếp cận và hạ tầng: thử bằng công việc thật. Mang kích thước xe hoặc thiết bị dự định sử dụng để đối chiếu điểm hẹp, chỗ quay đầu và nơi dỡ vật tư. Kiểm tra ai có thể hỗ trợ khi máy bơm hoặc điện gặp sự cố. Lối đi hiện đang sử dụng không tự chứng minh quyền tiếp cận hợp pháp: hồ sơ và quyền liên quan phải được xác minh riêng. FAO cũng đưa vị trí và khả năng tiếp cận thị trường vào bối cảnh đánh giá [4]; một khu trồng được cây vẫn có thể bất tiện khi đưa hàng ra ngoài.

6. Vận hành: ghi cả việc vẫn phải làm khi chưa có doanh thu. Thay câu “cuối tuần về chăm” bằng danh sách ai kiểm tra nước, ai thu gom rác, ai thay vật tư và ai xử lý khi người chính vắng mặt. Với mỗi hạng mục, tách khoản làm ban đầu và khoản lặp lại; ghi báo giá có ngày hoặc ghi rõ chưa khảo sát. Cách xem xét cả chi phí cải tạo và duy trì phù hợp với nguyên tắc đánh giá trong FAO [4]. Không dùng bảng này để suy ra lợi nhuận khi chưa có dữ liệu đầu ra.

Chuyển hồ sơ thành quyết định nhỏ có thể kiểm tra. Bài đề xuất so sánh ít nhất hai phương án, trong đó có phương án tiếp tục cách sử dụng hiện tại. Ví dụ: giữ vườn cây hiện hữu với chăm sóc tốt hơn, hoặc thử một khu nhân giống nhỏ trong phạm vi được phép. Với mỗi phương án, ghi điều kiện cần, dữ liệu còn thiếu, người xác minh và tiêu chí dừng. Phần thử nghiệm không nên đòi hỏi san nền hoặc mua thiết bị lớn trước khi biết hạn chế chính.

Hồ sơ bàn giao có thể gói trong một thư mục: sơ đồ hiện trạng, ảnh có ngày, bảng nguồn nước, kết quả đất và danh sách câu hỏi còn mở. Người thiết kế sẽ dễ trao đổi hơn nếu biết chỗ nào là quan sát, chỗ nào là phép đo và chỗ nào mới là giả định. Đích đến của buổi khảo sát đầu tiên là một danh sách việc cần xác minh đủ rõ để chọn bước tiếp theo, không phải bản cam kết khu đất phù hợp mọi mô hình.`,
    deepAnalysisEn: `Start by defining what the property must support. A fruit garden, a propagation area and a garden with visitor activities require different operating arrangements. FAO treats suitability as relative to a specified land use [1]. Write down the intended activity, the person responsible for daily operations and constraints that cannot currently be changed before drawing a concept plan.

The six groups below are an editorial field checklist, not a FAO certification procedure. Label each entry as measured, with method and date; unverified, with the person who supplied the information; or assumed, with the reason for using it temporarily. This prevents a remark such as “it rarely floods” from silently becoming a design conclusion.

1. Terrain and drainage: map before altering. Give the gate, large trees, existing channels, low areas and visible sediment marks names on a simple sketch. Take photographs from repeatable viewpoints. When post-rain observation is safe, note where water enters, ponds and exits; stay out of moving water and unstable slopes. Long-term growers can offer useful leads, but record who reported an event and when it occurred.

Do not prescribe a new ditch from one puddle seen on one visit. FAO land evaluation considers interacting conditions, including rooting, drainage and erosion risk [2]. Obtain specialist advice before altering drainage on sloping ground or designing drainage works. A walking sketch and a general mapping app do not replace topographic, geotechnical or boundary surveys.

2. Water supply: separate an existing source from usable supply. Give each source a record covering its manager, current purpose, interruptions and missing information. One measurement at a tap does not demonstrate dry-season capacity. Compare seasonal supply with the proposed growing system; FAO distinguishes water availability from rainfall alone [2]. Water quality must be assessed for its intended use; appearance and clarity are insufficient evidence.

Here is an invented arithmetic example for practising the record. Suppose an outlet delivers 10 litres per minute under the measured conditions and runs for a total of 60 minutes per day. The theoretical volume is 10 × 60 = 600 litres per day. With a separately assumed demand of 800 litres per day, the gap is 200 litres per day before losses and source variability. This is neither an irrigation requirement, a well-capacity test nor a tank-sizing recommendation. Replace every input with suitable site evidence. Storage only helps when there is water available to refill it.

3. Growing soil: define sampling zones first. Mark areas with different fertiliser histories, imported fill or distinct cropping histories. Penn State advises separate samples where soil or management history differs [3]. Before collecting anything, ask the receiving laboratory about the analysis, depth, number of sampling points, tools, storage and crop information it needs. Keep a sample-ID map so each result can be traced to its zone.

Avoid prescribing one pH value for every plant and activity. Interpret laboratory results for the intended crop, test method and cultivation conditions. If contamination or past dumping is suspected, explain the concern and ask which additional tests are appropriate; a nutrient panel alone cannot establish safety. Keep fertility testing for planting separate from foundation investigations for structures.

4. Sun and wind: record time as well as orientation. Use morning, midday and afternoon entries to document shadows from existing trees and structures, together with the date. Record wind effects such as leaning plants, rubbing branches or rapidly drying exposed ground. This observation schedule is an editorial organising suggestion. Mark missing seasonal evidence instead of extrapolating a whole year from a single visit.

5. Access and infrastructure: test a real task. Compare the dimensions of the intended delivery vehicle or equipment with narrow points, turning space and unloading areas. Identify who can help if the pump or power fails. An existing track does not itself establish lawful access; documents and relevant rights need separate verification. FAO includes location and access to markets in the evaluation context [4]. A physically productive plot can still be awkward to supply or collect from.

6. Operations: record work that continues before revenue starts. Replace “we will visit at weekends” with named responsibilities for checking water, handling waste, replacing supplies and covering absences. Separate initial expenditure from recurring work, and date quotations or mark them as not yet obtained. Considering improvement and maintenance costs is consistent with FAO evaluation principles [4]. This record cannot establish profitability without evidence about outputs.

Turn the file into a small, testable decision. This article suggests comparing at least two options, including continued current use. Examples could be improving care of the existing orchard or testing a small propagation area within permitted activities. For each option, list prerequisites, missing evidence, the person who will check it and a stopping condition. Avoid a trial that requires major earthworks or equipment purchases before the main limitation is understood.

A useful handover folder contains the existing-condition sketch, dated photographs, water record, soil results and unresolved questions. Designers can work more clearly when they can distinguish observations, measurements and assumptions. The purpose of the first visit is a precise list of follow-up checks and a defensible next step, rather than a promise that the property suits every possible use.`,
    stepsVi: [
      { step: 1, title: 'Chốt mục tiêu và chuẩn bị sơ đồ', description: 'Ghi hoạt động dự định làm, người vận hành và giới hạn hiện tại. Chuẩn bị sơ đồ phác, ảnh cũ và danh sách câu hỏi; tách hồ sơ pháp lý cần xác minh riêng.' },
      { step: 2, title: 'Đi hiện trường và ghi dấu quan sát', description: 'Đặt mã cho các điểm chụp ảnh, vùng trũng, đường vào và nguồn nước. Ghi ngày, điều kiện thời tiết và phân biệt điều tự quan sát với thông tin được kể lại.', caution: 'Không tiếp cận nước lũ, taluy bất ổn hoặc đào gần đường điện, đường ống chưa xác định.' },
      { step: 3, title: 'Bổ sung phép đo và kế hoạch thử mẫu', description: 'Đo những đại lượng có thể đo an toàn bằng dụng cụ phù hợp. Liên hệ phòng thử nghiệm trước khi lấy mẫu đất hoặc nước và giữ mã mẫu khớp sơ đồ.' },
      { step: 4, title: 'Lập bảng vận hành và khoảng trống dữ liệu', description: 'Liệt kê việc định kỳ, người phụ trách, vật tư và nguồn hỗ trợ. Đánh dấu dữ liệu đã đo, cần xác minh và giả định; giao người xử lý từng câu hỏi còn mở.' },
      { step: 5, title: 'So sánh phương án và chọn bước nhỏ', description: 'Đối chiếu cách dùng hiện tại với phương án thay đổi. Chỉ chọn thử nghiệm phù hợp điều kiện đã kiểm tra, có tiêu chí dừng; chuyển vấn đề pháp lý hoặc kỹ thuật vượt khả năng cho người có chuyên môn.' },
    ],
    stepsEn: [
      { step: 1, title: 'Define the purpose and prepare a sketch', description: 'Record intended activities, the operator and existing constraints. Gather a rough plan, older photographs and questions; keep legal verification as a separate task.' },
      { step: 2, title: 'Walk the site and label observations', description: 'Assign IDs to photo points, low areas, access routes and water sources. Record date and weather, distinguishing direct observations from information reported by others.', caution: 'Stay away from floodwater and unstable slopes, and do not dig near unidentified utilities.' },
      { step: 3, title: 'Add measurements and plan sample testing', description: 'Measure quantities that can be checked safely with suitable tools. Contact the laboratory before collecting soil or water and link each sample ID to the sketch.' },
      { step: 4, title: 'Record operations and evidence gaps', description: 'List recurring tasks, responsible people, materials and support services. Label measured, unverified and assumed information, assigning a person to each follow-up question.' },
      { step: 5, title: 'Compare options and choose a small next step', description: 'Compare continued current use with an alternative. Select a trial consistent with verified conditions and a stopping rule; refer unresolved legal or technical issues to qualified professionals.' },
    ],
    legalNoteVi: 'Bài viết cung cấp khung ghi chép khảo sát sơ bộ, không phải tư vấn cho một thửa đất cụ thể. Kết quả quan sát không xác nhận quyền sử dụng đất, quyền lối đi, khả năng xây dựng hoặc được kinh doanh dịch vụ. Trước khi thay đổi mục đích sử dụng, xây dựng, khai thác nước hay đón khách, cần xác minh hồ sơ và yêu cầu hiện hành với cơ quan có thẩm quyền, đồng thời thuê chuyên môn phù hợp khi cần. Các con số trong ví dụ nước chỉ là giả định tính toán.',
    legalNoteEn: 'This article provides a preliminary recording framework, not advice for a particular parcel. Observations do not establish land or access rights, construction eligibility or permission to operate services. Verify documents and applicable requirements with the competent authorities before changing use, building, extracting water or receiving visitors, and obtain suitable professional advice where needed. The water example uses invented inputs for arithmetic only.',
    faqsVi: [
      { question: 'Chỉ khảo sát một buổi có đủ để chọn mô hình không?', answer: 'Một buổi giúp lập danh sách điều cần kiểm tra, nhưng chưa đại diện cho mùa khô, mùa mưa hoặc sự cố hiếm gặp. Hãy ghi rõ phạm vi quan sát và bổ sung dữ liệu còn thiếu trước quyết định khó đảo ngược.' },
      { question: 'Có thể trộn đất từ mọi góc vườn thành một mẫu không?', answer: 'Không nên gộp các vùng khác biệt về loại đất hoặc lịch sử quản lý chỉ để tiết kiệm mẫu. Hướng dẫn Penn State [3] yêu cầu tách vùng khác biệt; thống nhất cách lấy và gửi mẫu với phòng thử nghiệm tiếp nhận.' },
      { question: 'Đo nước được 600 lít/ngày có nghĩa là tưới đủ không?', answer: 'Chưa thể kết luận. Cần kiểm tra nhu cầu thực tế, tổn thất, mùa vụ, chất lượng và độ ổn định nguồn. Con số 600 lít trong bài chỉ là kết quả của hai đầu vào giả định, không phải năng lực của khu đất nào.' },
      { question: 'Sơ đồ hiện trạng có thay cho hồ sơ xin phép không?', answer: 'Không. Đây là tài liệu hỗ trợ trao đổi ban đầu. Hồ sơ pháp lý, khảo sát chuyên ngành và yêu cầu thủ tục phải được xác định riêng cho địa điểm, hoạt động và thời điểm dự kiến triển khai.' },
    ],
    faqsEn: [
      { question: 'Is one site visit enough to choose an operating model?', answer: 'One visit helps identify follow-up questions, but cannot represent dry and wet seasons or rare failures. State the limits of the observations and obtain missing evidence before making difficult-to-reverse decisions.' },
      { question: 'Can soil from every part of the garden be mixed into one sample?', answer: 'Do not combine areas with different soils or management histories merely to reduce sample numbers. Penn State guidance [3] separates such zones; agree on collection and submission with the receiving laboratory.' },
      { question: 'Does a measured supply of 600 litres per day mean irrigation is sufficient?', answer: 'Not by itself. Check actual demand, losses, seasonality, quality and source reliability. The 600-litre figure in this article is arithmetic from invented inputs, not the capacity of any property.' },
      { question: 'Can the existing-condition sketch replace permit documents?', answer: 'No. It supports an initial discussion. Legal records, specialist surveys and procedural requirements must be established separately for the location, activity and intended implementation date.' },
    ],
    references: [
      { title: 'A Framework for Land Evaluation — Chapter 1: The nature and principles of land evaluation', url: 'https://www.fao.org/4/x5310e/x5310e02.htm', source: 'FAO' },
      { title: 'Guidelines for Land-Use Planning — Step 5: Evaluate land suitability', url: 'https://www.fao.org/4/T0715e/t0715e06.htm', source: 'FAO' },
      { title: 'Soil Sampling Instructions', url: 'https://agsci.psu.edu/aasl/soil-testing/fertility/soil-sampling-instructions', source: 'Penn State Agricultural Analytical Services Laboratory' },
      { title: 'A Framework for Land Evaluation — Chapter 4: Land evaluation procedures', url: 'https://www.fao.org/4/x5310e/x5310e05.htm', source: 'FAO' },
    ],
    relatedEcosystemLinks: [
      { labelVi: 'Kiến trúc sinh thái và bố trí các khu chức năng', labelEn: 'Ecological design and functional zones', path: '/bds-da-dung/quy-hoach-permaculture-nha-lap-ghep-agrivoltaics-dung-luat' },
      { labelVi: 'Chi phí đầu tư, vận hành và thẩm định rủi ro', labelEn: 'Capital, operating costs and due diligence', path: '/bds-da-dung/bai-toan-capex-opex-va-due-diligence-truoc-khi-mua-dat-da-dung' },
      { labelVi: 'Vườn ươm và nhân giống', labelEn: 'Nursery and propagation', path: '/vuon-uom-nhan-giong' },
    ],
  },
  {
    id: 'bds-01',
    slug: 'dieu-218-luat-dat-dai-2024-su-dung-dat-da-muc-dich',
    pillarId: 'phap-ly-quy-hoach',
    titleVi: 'Giải Mã Điều 218 Luật Đất Đai 2024: Khung Pháp Lý Chuẩn Cho BĐS Đa Dụng & Farmstay',
    titleEn: 'Decoding Article 218 of Vietnam Land Law 2024: Legal Blueprint for Multi-Use Estates',
    subtitleVi:
      'Phân tích chi tiết Điều 218 Luật Đất đai 2024 và Điều 99 Nghị định 102/2024/NĐ-CP về cơ chế kết hợp thương mại, dịch vụ, du lịch sinh thái trên đất nông nghiệp mà không cần chuyển mục đích toàn phần.',
    subtitleEn:
      'In-depth breakdown of Article 218 and Decree 102/2024/ND-CP on combining agricultural land with commercial, herbal, and eco-tourism activities legally.',
    excerptVi:
      'Bước ngoặt pháp lý giúp chủ đất nông nghiệp, đất ở và đất lâm nghiệp khai thác đa công năng hợp pháp thông qua Phương án sử dụng đất kết hợp (Mẫu số 15).',
    excerptEn:
      'A landmark legal shift allowing landowners to stack commercial, wellness, and agricultural functions under an approved Multi-Use Land Plan.',
    readTimeMinutes: 12,
    authorName: 'Ban Nghiên Cứu Sinh Thái Yêu Trồng Cây',
    authorRoleVi: 'Chuyên Đề Pháp Lý & Quy Hoạch Xanh',
    authorRoleEn: 'Land Law & Ecological Zoning Desk',
    lastUpdated: '2026-12-01',
    isFeatured: true,
    coverImage: '/images/editorial/dieu-218-luat-dat-dai-2024-su-dung-dat-da-muc-dich/cover.jpg',
    coverImageAltVi: 'Tranh minh họa hồ sơ và sơ đồ khu đất trên bàn khảo sát, phía sau là vườn cây với cọc đánh dấu.',
    coverImageAltEn: 'Illustration of a document folder and site sketch on a survey table overlooking an orchard with marker stakes.',
    coverImageCaptionVi: 'Minh họa AI về việc chuẩn bị hồ sơ khu đất; không phải giấy chứng nhận hay văn bản phê duyệt thực tế.',
    coverImageCaptionEn: 'AI illustration of land-record preparation; not an actual certificate or approval document.',
    coverImageCredit: 'Yêu Trồng Cây · OpenAI ImageGen',
    coverImageLicense: 'AI-generated editorial illustration',
    tags: [
      'Điều 218 Luật Đất đai 2024',
      'Nghị định 102/2024/NĐ-CP',
      'Đất đa mục đích',
      'Pháp lý Farmstay',
      'Mẫu số 15',
    ],
    executiveSummaryVi:
      'Điều 218 Luật Đất đai 2024 và Điều 99 Nghị định 102/2024/NĐ-CP cho phép sử dụng kết hợp một phần diện tích đất nông nghiệp (cây lâu năm, hằng năm, rừng sản xuất) với thương mại, dịch vụ, trồng dược liệu hoặc du lịch sinh thái mà không phải chuyển mục đích toàn bộ thửa đất. Điều kiện tiên quyết là giữ nguyên bản chất loại đất chính, công trình phụ trợ phải dễ tháo dỡ và được cơ quan có thẩm quyền phê duyệt Phương án sử dụng đất kết hợp.',
    executiveSummaryEn:
      'Article 218 of the 2024 Land Law and Article 99 of Decree 102/2024/ND-CP permit combining a portion of agricultural, residential, or production forest land with commerce, medicinal herbs, or eco-tourism without full land-use conversion—provided primary soil integrity is preserved and structures remain reversible under an approved plan.',
    keyMetrics: [
      {
        labelVi: 'Căn cứ luật gốc',
        labelEn: 'Primary Statute',
        value: 'Điều 218',
        unit: 'Luật Đất đai 2024',
        noteVi: 'Mở cơ chế kết hợp 7 nhóm đất đa mục đích',
        noteEn: 'Establishes 7 eligible multi-purpose land groups',
      },
      {
        labelVi: 'Văn bản hướng dẫn',
        labelEn: 'Implementing Decree',
        value: 'Điều 99',
        unit: 'NĐ 102/2024/NĐ-CP',
        noteVi: 'Quy định hồ sơ & Mẫu số 15',
        noteEn: 'Defines dossier & Form 15 submission',
      },
      {
        labelVi: 'Giới hạn diện tích kết hợp',
        labelEn: 'Combined Area Cap',
        value: '≤ 50%',
        unit: 'diện tích thửa đất',
        noteVi: 'Áp dụng cho phần lớn trường hợp đất nông nghiệp kết hợp',
        noteEn: 'Typical ceiling for secondary use on agricultural plots',
      },
      {
        labelVi: 'Kết cấu công trình',
        labelEn: 'Structure Requirement',
        value: 'Tháo dỡ',
        unit: 'Vật liệu nhẹ',
        noteVi: 'Không bê tông hóa vĩnh viễn trên đất nông nghiệp',
        noteEn: 'Reversible, non-permanent foundations required',
      },
    ],
    comparisonTable: {
      headersVi: ['Loại đất chính', 'Mục đích được phép kết hợp', 'Yêu cầu pháp lý cốt lõi'],
      headersEn: ['Primary Land Type', 'Permitted Secondary Uses', 'Core Legal Requirement'],
      rowsVi: [
        [
          'Đất nông nghiệp (cây lâu năm, hằng năm, nuôi trồng thủy sản)',
          'Thương mại, dịch vụ, du lịch sinh thái, trồng cây dược liệu, chăn nuôi',
          'Không làm mất khả năng quay lại sản xuất nông nghiệp; lập Phương án khi thuộc diện bắt buộc',
        ],
        [
          'Đất ở (nông thôn & đô thị)',
          'Nông nghiệp đô thị, thương mại, dịch vụ, công trình sự nghiệp kinh doanh',
          'Đảm bảo mật độ xây dựng, PCCC, môi trường và không ảnh hưởng hộ liền kề',
        ],
        [
          'Đất phi nông nghiệp không phải đất ở',
          'Nông nghiệp, hạ tầng viễn thông, CNTT, điện mặt trời (Agrivoltaics)',
          'Tuân thủ quy hoạch sử dụng đất cấp huyện & an toàn lưới điện',
        ],
        [
          'Đất có mặt nước',
          'Kết hợp nuôi trồng thủy sản, du lịch sinh thái, dịch vụ trải nghiệm',
          'Không làm cản trở dòng chảy, không gây ô nhiễm nguồn nước mặt',
        ],
      ],
      rowsEn: [
        [
          'Agricultural land (perennial, annual, aquaculture)',
          'Commerce, services, eco-tourism, medicinal herb cultivation, livestock',
          'Must preserve soil reversibility; submit Multi-Use Plan when required',
        ],
        [
          'Residential land (rural & urban)',
          'Urban farming, retail, hospitality, service offices',
          'Comply with building density, fire safety, and neighborhood rules',
        ],
        [
          'Non-agricultural non-residential land',
          'Agriculture, telecom/IT infrastructure, rooftop or dual-use solar',
          'Align with district zoning and grid safety regulations',
        ],
        [
          'Water-surface land',
          'Aquaculture combined with eco-tourism and experiential services',
          'Preserve natural drainage and prevent water contamination',
        ],
      ],
    },
    stepsVi: [
      {
        step: 1,
        title: 'Kiểm tra quy hoạch & hiện trạng pháp lý thửa đất',
        description:
          'Tra cứu bản đồ quy hoạch sử dụng đất cấp huyện/tỉnh để xác định thửa đất không nằm trong vùng cấm (rừng phòng hộ, rừng đặc dụng, hành lang thoát lũ hoặc quy hoạch thu hồi).',
        duration: '3–5 ngày',
        proTip: 'Xin trích lục thông tin quy hoạch bằng văn bản tại Văn phòng Đăng ký đất đai cấp huyện.',
      },
      {
        step: 2,
        title: 'Xác định tỷ lệ phân khu & thiết kế công trình tháo lắp',
        description:
          'Lập bản vẽ tổng mặt bằng tách bạch vùng sản xuất nông nghiệp chính (tối thiểu 50%+ diện tích) và vùng công trình dịch vụ/lưu trú dùng kết cấu lắp ghép, sàn gỗ, móng vít xoắn.',
        duration: '1–2 tuần',
        caution: 'Tránh đổ móng bê tông cốt thép kiên cố trên phần đất nông nghiệp chưa chuyển thổ cư.',
      },
      {
        step: 3,
        title: 'Soạn thảo Phương án sử dụng đất kết hợp (Mẫu số 15)',
        description:
          'Chuẩn bị 01 bộ hồ sơ gồm: Văn bản đề nghị (Mẫu số 15 Phụ lục NĐ 102/2024/NĐ-CP), Phương án sử dụng đất kết hợp đa mục đích và bản sao Giấy chứng nhận quyền sử dụng đất.',
        duration: '5–7 ngày',
      },
      {
        step: 4,
        title: 'Nộp hồ sơ, thẩm định & hoàn tất nghĩa vụ tài chính (nếu có)',
        description:
          'Nộp tại cơ quan quản lý đất đai cấp huyện/tỉnh theo thẩm quyền. Sau khi được phê duyệt phương án mới tiến hành lắp dựng hạ tầng và đăng ký kinh doanh lưu trú/F&B.',
        duration: '15–30 ngày làm việc',
      },
    ],
    stepsEn: [
      {
        step: 1,
        title: 'Verify district zoning and parcel encumbrances',
        description:
          'Check district land-use maps to ensure the parcel is outside protection forests, flood corridors, or expropriation zones.',
        duration: '3–5 days',
        proTip: 'Request an official written zoning extract from the District Land Registration Office.',
      },
      {
        step: 2,
        title: 'Design spatial split and reversible structures',
        description:
          'Draft a site plan keeping primary agriculture dominant (50%+ area) while placing hospitality/service units on helical piles or modular frames.',
        duration: '1–2 weeks',
        caution: 'Never pour permanent reinforced concrete slabs on unconverted agricultural soil.',
      },
      {
        step: 3,
        title: 'Prepare the Multi-Use Land Plan (Form 15)',
        description:
          'Compile the application letter (Form 15, Decree 102/2024/ND-CP), detailed operating & environmental restoration plan, and Land Use Rights Certificate.',
        duration: '5–7 days',
      },
      {
        step: 4,
        title: 'Submit for appraisal and finalize permits',
        description:
          'File with the competent local land authority. Only begin modular installation and hospitality licensing after formal plan approval.',
        duration: '15–30 business days',
      },
    ],
    deepAnalysisVi:
      'Trước năm 2024, hàng nghìn mô hình farmstay và vườn sinh thái tại Lâm Đồng, Hòa Bình, Ba Vì hay Đồng Nai rơi vào thế "xám" pháp lý: muốn làm du lịch phải chuyển mục đích sang đất thương mại dịch vụ (TMDV) với chi phí thuế rất cao, còn nếu dựng bungalow trên đất vườn lại đối mặt nguy cơ cưỡng chế tháo dỡ.\n\nĐiều 218 Luật Đất đai 2024 giải quyết nút thắt này bằng tư duy "chồng lớp công năng" (Stacking Functions): Nhà nước giữ nguyên định danh đất nông nghiệp trên Sổ đỏ để bảo vệ quỹ đất sản xuất, nhưng cho phép chủ đất khai thác thêm giá trị dịch vụ, thương mại, dược liệu trên một phần diện tích có kiểm soát.\n\nĐiểm mấu chốt để hồ sơ được duyệt thuận lợi là chứng minh được 3 yếu tố: (1) Nông nghiệp/sinh thái vẫn là linh hồn của dự án chứ không phải chiêu bài phân lô; (2) Công trình phụ trợ có khả năng tháo dỡ hoàn nguyên mặt bằng; (3) Có giải pháp xử lý nước thải sinh hoạt và rác thải hữu cơ tuần hoàn, không gây hại cho tầng đất canh tác.',
    deepAnalysisEn:
      'Prior to 2024, thousands of eco-farmstays operated in a legal gray zone where full commercial rezoning was prohibitively expensive while unpermitted cabins risked demolition.\n\nArticle 218 introduces functional stacking: the underlying parcel retains its agricultural classification on the title deed, while a controlled footprint is legally authorized for hospitality, herbal retail, or experiential services.\n\nApproval hinges on proving three pillars: primary agricultural activity remains genuine, built structures are physically reversible, and wastewater/organic waste are managed in closed loops.',
    legalNoteVi:
      'Nội dung mang tính chất nghiên cứu và hệ thống hóa văn bản pháp luật (Luật Đất đai 2024, Nghị định 102/2024/NĐ-CP). Quy định chi tiết về tỷ lệ diện tích tối đa và thẩm quyền phê duyệt có thể khác nhau theo từng tỉnh/thành phố và loại đất cụ thể; vui lòng đối chiếu tại Phòng Tài nguyên & Môi trường địa phương trước khi đầu tư.',
    legalNoteEn:
      'This article synthesizes Vietnam Land Law 2024 and Decree 102/2024/ND-CP for research purposes. Local provincial caps and permitting steps vary; always verify with local authorities prior to capital deployment.',
    faqsVi: [
      {
        question: 'Đất trồng cây lâu năm có được dựng bungalow đón khách không?',
        answer:
          'Có thể thực hiện nếu đáp ứng Điều 218 Luật Đất đai 2024: lập Phương án sử dụng đất kết hợp được cơ quan có thẩm quyền phê duyệt, giữ nguyên mục đích chính là trồng cây và sử dụng công trình kết cấu nhẹ, dễ tháo dỡ.',
      },
      {
        question: 'Có cần chuyển toàn bộ đất vườn sang đất thổ cư để làm Farmstay không?',
        answer:
          'Không bắt buộc chuyển toàn bộ nếu bạn đi theo cơ chế sử dụng đất kết hợp đa mục đích. Tuy nhiên, nếu xây dựng khối nhà điều hành, bếp hoặc khu lưu trú bê tông kiên cố lâu dài, phần diện tích đó vẫn nên nằm trên phần đất ở hoặc đất thương mại dịch vụ hợp pháp.',
      },
      {
        question: 'Xây quá tỷ lệ cho phép trong phương án đa mục đích bị xử lý thế nào?',
        answer:
          'Sẽ bị xử phạt vi phạm hành chính về sử dụng đất sai mục đích, buộc khôi phục tình trạng ban đầu của đất và có thể bị thu hồi phương án đã phê duyệt.',
      },
    ],
    faqsEn: [
      {
        question: 'Can I place guest bungalows on perennial crop land?',
        answer:
          'Yes, under Article 218 if you obtain approval for a Multi-Use Land Plan, keep cultivation as the primary use, and build with lightweight, reversible structures.',
      },
      {
        question: 'Do I have to convert the entire farm to residential land?',
        answer:
          'No. Multi-purpose zoning avoids full conversion, though permanent concrete facilities (main kitchens or reception blocks) should still sit on residential or commercial portions.',
      },
      {
        question: 'What happens if structures exceed the approved footprint?',
        answer:
          'Unauthorized expansion triggers administrative fines, mandatory demolition to restore soil, and revocation of the multi-use approval.',
      },
    ],
    relatedEcosystemLinks: [
      { labelVi: 'Không Gian Trồng Phố & Bản Vẽ Sinh Thái', labelEn: 'Urban Space Blueprints', path: '/khong-gian-xanh' },
      { labelVi: 'Kinh Tế Xanh & Nông Nghiệp Đô Thị', labelEn: 'Green Economy Hub', path: '/kiem-tien-tu-vuon' },
    ],
  },
  {
    id: 'bds-02',
    slug: 'mo-hinh-farmstay-duoc-lieu-ket-hop-retreat-dong-tien-da-tang',
    pillarId: 'mo-hinh-dong-tien',
    titleVi: 'Mô Hình Farmstay Dược Liệu & Retreat: Cấu Trúc Dòng Tiền Đa Tầng Bền Vững',
    titleEn: 'Medicinal Herb Farmstay & Retreat: Multi-Layered Cashflow Architecture',
    subtitleVi:
      'Phân tích mô hình kết hợp vườn dược liệu bản địa + lưu trú trị liệu + F&B trà thảo mộc giúp tăng 2,4 lần doanh thu trên mỗi m² đất so với canh tác thuần túy.',
    subtitleEn:
      'How stacking native medicinal herb farming with wellness stays and artisanal tea F&B multiplies revenue per square meter by 2.4x.',
    excerptVi:
      'Thay vì phụ thuộc 100% vào công suất phòng cuối tuần, mô hình BĐS đa dụng lấy dược liệu làm trục trung tâm tạo ra 4 nguồn thu bổ trợ quanh năm.',
    excerptEn:
      'Moving beyond weekend-only room occupancy by anchoring multi-use estates on medicinal herbs with 4 year-round revenue streams.',
    readTimeMinutes: 10,
    authorName: 'Ban Nghiên Cứu Sinh Thái Yêu Trồng Cây',
    authorRoleVi: 'Chuyên Đề Mô Hình Kinh Tế Xanh',
    authorRoleEn: 'Green Business Model Desk',
    lastUpdated: '2026-12-01',
    isFeatured: true,
    coverImage: '/images/editorial/mo-hinh-farmstay-duoc-lieu-ket-hop-retreat-dong-tien-da-tang/cover.jpg',
    coverImageAltVi: 'Tranh minh họa căn nhà gỗ nhỏ giữa vườn thảo mộc và cây có múi, cạnh bàn trà dưới giàn leo.',
    coverImageAltEn: 'Illustration of a small timber cabin among herb beds and citrus trees beside a tea table under a leafy trellis.',
    coverImageCaptionVi: 'Ý tưởng vườn nghỉ dưỡng dược liệu do AI minh họa; không mô tả dự án hay phương án đã được cấp phép.',
    coverImageCaptionEn: 'AI-illustrated herbal garden retreat concept; not a real project or an approved development plan.',
    coverImageCredit: 'Yêu Trồng Cây · OpenAI ImageGen',
    coverImageLicense: 'AI-generated editorial illustration',
    tags: ['Farmstay dược liệu', 'Agrotourism', 'Dòng tiền đa tầng', 'Retreat sinh thái'],
    executiveSummaryVi:
      'Farmstay thuần lưu trú thường chết vì "lệch pha mùa vụ" (chỉ đông thứ Sáu–Chủ Nhật, trống 4 ngày đầu tuần). Khi tích hợp Vườn Dược Liệu Bản Địa (sả chanh, hương thảo, tía tô, đinh lăng, trà hoa vàng) làm lõi trải nghiệm, bất động sản tạo ra 4 tầng dòng tiền: (1) Lưu trú Retreat giá trị cao; (2) F&B đồ uống dưỡng sinh & ẩm thực tại vườn; (3) Sản phẩm chế biến sâu (tinh dầu, trà túi lọc, muối ngâm chân); (4) Workshop & bán cây giống mang về.',
    executiveSummaryEn:
      'Pure lodging farmstays suffer from 40% mid-week vacancy. Anchoring the estate on a Native Medicinal Herb Garden unlocks 4 complementary revenue streams: wellness stays, garden-to-cup herbal F&B, value-added botanicals (essential oils, teas), and experiential workshops.',
    keyMetrics: [
      {
        labelVi: 'Tỷ trọng lưu trú',
        labelEn: 'Lodging Share',
        value: '45–55%',
        unit: 'tổng doanh thu',
        noteVi: 'Giảm rủi ro phụ thuộc 100% vào phòng nghỉ',
        noteEn: 'Reduces over-reliance on room occupancy',
      },
      {
        labelVi: 'Biên gộp chế biến sâu',
        labelEn: 'Herbal Product Margin',
        value: '55–68%',
        unit: 'trà & tinh dầu',
        noteVi: 'Bán trực tiếp cho khách lưu trú & online',
        noteEn: 'Direct-to-guest and D2C e-commerce',
      },
      {
        labelVi: 'Thời gian hoàn vốn mục tiêu',
        labelEn: 'Target Payback',
        value: '3,5–5',
        unit: 'năm',
        noteVi: 'Trên chi phí đầu tư hạ tầng (chưa tính tăng giá đất)',
        noteEn: 'On infrastructure CAPEX excluding land appreciation',
      },
      {
        labelVi: 'Giá trị giỏ hàng / khách',
        labelEn: 'ARPU Uplift',
        value: '+42%',
        unit: 'so với homestay thường',
        noteVi: 'Nhờ gói tắm lá, trà chiều & quà mang về',
        noteEn: 'Driven by herbal baths, tea & take-home kits',
      },
    ],
    comparisonTable: {
      headersVi: ['Tiêu chí', 'Homestay/Farmstay truyền thống', 'BĐS Đa Dụng Vườn Dược Liệu'],
      headersEn: ['Metric', 'Traditional Homestay', 'Herbal Multi-Use Estate'],
      rowsVi: [
        ['Nguồn thu chính', 'Chỉ tiền phòng cuối tuần', 'Phòng + F&B dược thiện + Chế phẩm + Workshop'],
        ['Ngày thường (T2–T5)', 'Tỷ lệ lấp đầy thấp (10–20%)', 'Thu hoạch, chưng cất tinh dầu, đón đoàn trường học/doanh nghiệp'],
        ['Vòng đời khách hàng', '1 lần rồi thôi (khó quay lại)', 'Mua lại trà/tinh dầu định kỳ, đăng ký gói thành viên mùa vụ'],
        ['Rủi ro pháp lý đất', 'Dễ bị coi là kinh doanh lưu trú thuần túy', 'Thể hiện rõ công năng sản xuất nông nghiệp dược liệu thực chất'],
      ],
      rowsEn: [
        ['Primary Revenue', 'Weekend room nights only', 'Stays + Herbal F&B + Value-added goods + Workshops'],
        ['Mid-week Utilization', 'Low occupancy (10–20%)', 'Harvesting, distillation, corporate wellness & school tours'],
        ['Customer LTV', 'One-off visit', 'Repeat D2C herbal orders & seasonal memberships'],
        ['Zoning Alignment', 'Viewed as pure hospitality', 'Demonstrates genuine medicinal agriculture core'],
      ],
    },
    stepsVi: [
      {
        step: 1,
        title: 'Chọn 5–8 loài dược liệu chủ lực hợp thổ nhưỡng',
        description:
          'Ưu tiên cây vừa có cảnh quan đẹp, tỏa hương tự nhiên (hương thảo, oải hương nhiệt đới, sả chanh, bạc hà) vừa có giá trị chế biến (đinh lăng, tía tô, hoa đậu biếc, trà hoa vàng).',
        duration: 'Tháng 1',
      },
      {
        step: 2,
        title: 'Thiết kế "Vườn Giác Quan" làm trung tâm đón khách',
        description:
          'Bố trí lối đi dạo xen giữa luống thảo mộc, khu vực chưng cất tinh dầu mini bằng thủy tinh/inox để khách tận mắt xem quy trình từ cây tươi ra sản phẩm.',
        duration: 'Tháng 2–3',
      },
      {
        step: 3,
        title: 'Đóng gói Combo Trải Nghiệm thay vì bán phòng đơn lẻ',
        description:
          'Bán gói 2N1Đ gồm: Ngâm chân thảo mộc tươi hái tại vườn + Bữa tối dược thiện + Workshop tự pha trà hoa hoặc chiết tinh dầu.',
        duration: 'Tháng 4',
      },
    ],
    stepsEn: [
      {
        step: 1,
        title: 'Select 5–8 climate-adapted anchor herbs',
        description:
          'Pick aromatic landscaping species (lemongrass, rosemary, mint) alongside high-value processing herbs (Polyscias fruticosa, perilla, butterfly pea).',
        duration: 'Month 1',
      },
      {
        step: 2,
        title: 'Build a Sensory Herb Walk as the guest centerpiece',
        description:
          'Integrate walking paths through raised beds leading to an open-view micro-distillery and herbal tea pavilion.',
        duration: 'Months 2–3',
      },
      {
        step: 3,
        title: 'Bundle experience packages instead of bare room nights',
        description:
          'Offer 2D1N wellness bundles featuring fresh-picked herbal foot soaks, botanical dining, and DIY tea-blending workshops.',
        duration: 'Month 4',
      },
    ],
    deepAnalysisVi:
      'Sai lầm phổ biến nhất của nhà đầu tư BĐS nghỉ dưỡng ven đô là chi 80% ngân sách cho phần cứng (nhà cửa, hồ bơi, tiểu cảnh bê tông) và chỉ dành chưa tới 5% cho cây xanh và vận hành. Kết quả là công trình nhanh xuống cấp, thiếu bản sắc và không thể cạnh tranh giá phòng.\n\nNgược lại, khi đặt Nông nghiệp Dược liệu làm trục chính, mỗi gốc cây trong vườn vừa đóng vai trò cảnh quan giảm nhiệt, vừa là nguyên liệu đầu vào cho quầy F&B và xưởng chế biến mini. Ngày thường không có khách lưu trú, nhân sự tại chỗ vẫn có việc tạo giá trị (chăm vườn, thu hái, sấy lạnh thảo mộc) để bán trên kênh thương mại điện tử.',
    deepAnalysisEn:
      'The most common mistake in peri-urban estates is spending 80% of CAPEX on concrete hardware and under 5% on living ecology. By making medicinal herbs the operational backbone, every plant serves as cooling landscape, F&B ingredient, and D2C product inventory—keeping staff productive even on quiet weekdays.',
    legalNoteVi:
      'Khi chế biến và đóng gói trà thảo mộc, tinh dầu bán thương mại, chủ cơ sở cần tuân thủ quy định về an toàn thực phẩm (ATVSTP), công bố sản phẩm và đăng ký hộ kinh doanh hoặc doanh nghiệp theo ngành nghề phù hợp.',
    legalNoteEn:
      'Commercializing herbal teas or essential oils requires compliance with food safety certification, product labeling, and proper business registration.',
    faqsVi: [
      {
        question: 'Diện tích tối thiểu bao nhiêu để làm Farmstay dược liệu?',
        answer:
          'Quy mô tối ưu để vận hành hiệu quả là từ 2.000 m² đến 10.000 m² (1 ha). Với diện tích nhỏ hơn (1.000 m²), nên tập trung mô hình Vườn trà thảo mộc + Workshop cuối tuần kết hợp 1–2 phòng nghỉ tinh gọn.',
      },
      {
        question: 'Nên trồng dược liệu gì để khách thích chụp ảnh và dễ tiêu thụ?',
        answer:
          'Nhóm dễ trồng, thơm và lên hình đẹp gồm: Hoa đậu biếc, hương thảo, sả chanh, cúc chi, bạc hà, tía tô và cây ăn quả lùn như chanh vàng, sung Mỹ.',
      },
    ],
    faqsEn: [
      {
        question: 'What is the minimum land size for a herbal farmstay?',
        answer:
          '2,000 m² to 10,000 m² (1 ha) is ideal. Smaller plots (~1,000 m²) work best as weekend herbal tea gardens and workshop hubs with 1–2 compact cabins.',
      },
      {
        question: 'Which herbs offer both visual appeal and high margin?',
        answer:
          'Butterfly pea, rosemary, lemongrass, chrysanthemum, peppermint, and dwarf citrus/fig trees perform well across aesthetics and processing.',
      },
    ],
    relatedEcosystemLinks: [
      { labelVi: 'Tủ Thuốc Xanh (Thảo Dược Bản Địa)', labelEn: 'Native Medicinal Herbs', path: '/thao-duoc' },
      { labelVi: 'Chế Biến Sâu Dược Liệu', labelEn: 'Artisanal Herbal Processing', path: '/che-bien-sau-duoc-lieu' },
    ],
  },
  {
    id: 'bds-03',
    slug: 'quy-hoach-permaculture-nha-lap-ghep-agrivoltaics-dung-luat',
    pillarId: 'kien-truc-sinh-thai',
    titleVi: 'Kiến Trúc Sinh Thái: Quy Hoạch Permaculture, Nhà Lắp Ghép & Điện Mặt Trời Agrivoltaics',
    titleEn: 'Eco-Architecture: Permaculture Zoning, Modular Cabins & Agrivoltaics',
    subtitleVi:
      'Hướng dẫn thiết kế tổng mặt bằng BĐS đa dụng theo 5 vòng tròn Permaculture, kết hợp nhà lắp ghép móng vít xoắn đúng chuẩn tháo dỡ và hệ thống điện – nước tự chủ.',
    subtitleEn:
      'Engineering multi-use estates with Permaculture Zones 1–5, helical-pile reversible cabins, and dual-use Agrivoltaic solar canopies.',
    excerptVi:
      'Cách thiết kế hạ tầng xanh giúp giảm 35% chi phí vận hành dài hạn, chống ngập úng, giữ ẩm đất và tuân thủ nghiêm ngặt quy định không bê tông hóa đất nông nghiệp.',
    excerptEn:
      'How regenerative site engineering cuts long-term OPEX by 35%, prevents runoff, and meets strict soil-reversibility mandates.',
    readTimeMinutes: 11,
    authorName: 'Ban Nghiên Cứu Sinh Thái Yêu Trồng Cây',
    authorRoleVi: 'Chuyên Đề Kiến Trúc & Hạ Tầng Xanh',
    authorRoleEn: 'Regenerative Architecture Desk',
    lastUpdated: '2026-12-01',
    isFeatured: false,
    coverImage: '/images/editorial/quy-hoach-permaculture-nha-lap-ghep-agrivoltaics-dung-luat/cover.jpg',
    coverImageAltVi: 'Tranh minh họa khu vườn với luống trồng cong, cây ăn quả, rãnh nước và mái che có tấm pin mặt trời.',
    coverImageAltEn: 'Illustration of a garden with curved planting beds, fruit trees, a drainage swale and a shelter with solar panels.',
    coverImageCaptionVi: 'Minh họa ý tưởng sinh thái bằng AI; không thay thế bản vẽ kỹ thuật hoặc xác nhận tính pháp lý công trình.',
    coverImageCaptionEn: 'AI illustration of an ecological design concept; not an engineering drawing or confirmation of building legality.',
    coverImageCredit: 'Yêu Trồng Cây · OpenAI ImageGen',
    coverImageLicense: 'AI-generated editorial illustration',
    tags: ['Permaculture', 'Nhà lắp ghép', 'Agrivoltaics', 'Hạ tầng tự chủ', 'Móng vít xoắn'],
    executiveSummaryVi:
      'Một khu BĐS đa dụng bền vững cần được quy hoạch theo nguyên lý Permaculture (Zone 0–5) dựa trên hướng nắng, hướng gió và đường đồng mức nước chảy. Thay vì san ủi phẳng và đổ bê tông, việc dùng móng vít xoắn (Helical Piles) cho nhà lắp ghép gỗ/thép tiền chế, kết hợp mương giữ nước Swale, bể lọc sinh học Wetland và giàn pin mặt trời Agrivoltaics che mát cho cây ưa bóng bán phần vừa bảo vệ tầng đất mặt, vừa hợp pháp hóa tính "dễ tháo dỡ".',
    executiveSummaryEn:
      'Sustainable multi-use estates follow Permaculture Zones 0–5 mapped to sun paths, wind corridors, and water contours. Replacing concrete slabs with helical piles, contour swales, constructed wetlands, and Agrivoltaic solar canopies preserves topsoil while satisfying legal reversibility.',
    keyMetrics: [
      {
        labelVi: 'Giảm chi phí điện nước',
        labelEn: 'Utility OPEX Reduction',
        value: '30–45%',
        unit: 'hàng năm',
        noteVi: 'Nhờ Agrivoltaics + thu hồi nước mưa',
        noteEn: 'Via Agrivoltaics & rainwater harvesting',
      },
      {
        labelVi: 'Thời gian lắp dựng Cabin',
        labelEn: 'Modular Install Time',
        value: '7–14',
        unit: 'ngày / căn',
        noteVi: 'Không phá vỡ kết cấu đất xung quanh',
        noteEn: 'Minimal site disturbance',
      },
      {
        labelVi: 'Tỷ lệ thấm nước mặt',
        labelEn: 'Permeable Surface',
        value: '> 85%',
        unit: 'diện tích khu đất',
        noteVi: 'Đường dạo rải sỏi/gạch cỏ thay vì bê tông',
        noteEn: 'Gravel & grass-paver paths instead of asphalt',
      },
      {
        labelVi: 'Hiệu quả che bóng PV',
        labelEn: 'Agrivoltaic Shade',
        value: '25–35%',
        unit: 'giảm bốc hơi nước',
        noteVi: 'Tốt cho gừng, nghệ, lan, rau ăn lá nhiệt đới',
        noteEn: 'Ideal microclimate for ginger, turmeric & leafy greens',
      },
    ],
    comparisonTable: {
      headersVi: ['Hạng mục', 'Xây dựng bê tông truyền thống', 'Kiến trúc Sinh thái Đa dụng'],
      headersEn: ['Element', 'Conventional Concrete', 'Ecological Multi-Use'],
      rowsVi: [
        ['Móng công trình', 'Đào móng băng/cọc bê tông, hỏng tầng đất mặt', 'Móng vít xoắn (Helical Pile) hoặc kê đá hộc, tháo dỡ 100%'],
        ['Thoát nước mưa', 'Cống bê tông đẩy nước ra ngoài gây xói mòn', 'Mương đồng mức (Swale) + ao sinh thái giữ nước ngầm'],
        ['Xử lý nước thải', 'Bể phốt xả thẳng ra môi trường', 'Bể tách mỡ + Vườn lọc thủy sinh (Constructed Wetland) tưới cây'],
        ['Năng lượng', 'Phụ thuộc hoàn toàn điện lưới (dễ quá tải vùng sâu)', 'Điện mặt trời kết hợp giàn cây (Agrivoltaics) + lưu trữ'],
      ],
      rowsEn: [
        ['Foundation', 'Excavated concrete footings damaging topsoil', 'Helical steel piles or dry-stone piers, 100% removable'],
        ['Stormwater', 'Concrete drains causing downstream erosion', 'Contour swales & retention ponds recharging groundwater'],
        ['Wastewater', 'Septic tanks with untreated overflow', 'Grease traps + Constructed Wetland bio-filters for irrigation'],
        ['Energy', '100% grid-dependent (unstable in rural areas)', 'Dual-use Agrivoltaic solar canopies + battery storage'],
      ],
    },
    stepsVi: [
      {
        step: 1,
        title: 'Đo đạc địa hình, đường nước chảy & hướng nắng gió',
        description:
          'Quan sát khu đất sau cơn mưa lớn để xác định dòng chảy tự nhiên, hướng gió Tây Nam/Đông Bắc và các vùng trũng có thể làm hồ điều hòa.',
        duration: '1 tuần',
      },
      {
        step: 2,
        title: 'Phân vùng Permaculture (Zone 1 đến Zone 5)',
        description:
          'Zone 1 (gần nhà chính): Vườn gia vị, ủ phân; Zone 2: Cây ăn quả, chuồng trại tuần hoàn; Zone 3: Cây lâu năm/dược liệu lớn; Zone 4: Rừng sản xuất; Zone 5: Vùng bảo tồn hoang dã.',
        duration: '2 tuần',
      },
      {
        step: 3,
        title: 'Thi công hạ tầng ngầm & mô-đun lắp ghép',
        description:
          'Đào mương Swale giữ nước trước khi trồng cây; lắp đặt nhà mô-đun trên móng vít xoắn nâng cao 40–60cm để thông gió, chống ẩm và giữ nguyên thảm cỏ bên dưới.',
        duration: '3–6 tuần',
      },
    ],
    stepsEn: [
      {
        step: 1,
        title: 'Map topography, runoff paths & solar orientation',
        description:
          'Observe water flow after heavy rain, prevailing winds, and natural depressions suitable for retention ponds.',
        duration: '1 week',
      },
      {
        step: 2,
        title: 'Establish Permaculture Zones 1–5',
        description:
          'Zone 1: culinary herbs & compost near dwellings; Zone 2: orchards & poultry; Zone 3: main medicinal crops; Zone 4: timber/agroforestry; Zone 5: wild buffer.',
        duration: '2 weeks',
      },
      {
        step: 3,
        title: 'Install water earthworks before modular cabins',
        description:
          'Cut contour swales first, then mount elevated modular cabins on helical piles (40–60 cm clearance) for airflow and zero concrete footprint.',
        duration: '3–6 weeks',
      },
    ],
    deepAnalysisVi:
      'Trong thiết kế Bất động sản đa dụng, "nhà đẹp" chưa đủ mà phải "đất khỏe". Việc san ủi phẳng lì làm mất lớp mùn hữu cơ tích tụ hàng chục năm, khiến đất trơ sỏi đá và tốn hàng trăm triệu đồng mua phân bón cải tạo lại.\n\nÁp dụng Permaculture giúp biến chính địa hình dốc hay đất trũng thành lợi thế: mương Swale giữ nước mưa thấm sâu xuống mạch ngầm giúp cây vượt qua mùa khô miền Trung hay Tây Nguyên mà không tốn nhiều điện bơm. Đồng thời, hệ thống nhà lắp ghép nâng sàn không chỉ đúng tinh thần tháo dỡ của Luật Đất đai 2024 mà còn giảm thiểu nồm ẩm, rắn rết và giữ cảnh quan tự nhiên nguyên vẹn.',
    deepAnalysisEn:
      'In ecological real estate, earthworks come before architecture. Clearing and grading topsoil destroys decades of organic humus. Permaculture swales turn slope and rainfall into free subsurface irrigation, while elevated helical-pile cabins satisfy legal reversibility and protect against tropical humidity.',
    legalNoteVi:
      'Khi lắp đặt hệ thống điện mặt trời Agrivoltaics trên đất nông nghiệp/phi nông nghiệp, cần tuân thủ quy định về công suất tự sản tự tiêu và an toàn phòng cháy chữa cháy theo quy định hiện hành.',
    legalNoteEn:
      'Agrivoltaic solar installations must comply with self-consumption capacity rules and local fire safety codes.',
    faqsVi: [
      {
        question: 'Móng vít xoắn có chịu được gió bão lớn không?',
        answer:
          'Nếu được khảo sát địa chất và khoan sâu đúng tải trọng (thường sâu 1,5–2,5m tùy nền đất), móng vít xoắn thép mạ kẽm nhúng nóng chịu lực nhổ và gió bão rất tốt, được dùng phổ biến cho nhà lắp ghép vùng ven biển và đồi núi.',
      },
      {
        question: 'Cây gì trồng tốt dưới giàn pin mặt trời Agrivoltaics?',
        answer:
          'Các loài ưa bóng bán phần như gừng, nghệ, sâm đất, lá lốt, đinh lăng, xà lách và nấm nông nghiệp phát triển rất tốt dưới độ che bóng 30% của tấm pin nâng cao 2,5–3m.',
      },
    ],
    faqsEn: [
      {
        question: 'Can helical piles withstand tropical storms?',
        answer:
          'Yes. Hot-dip galvanized helical piles driven 1.5–2.5m deep based on soil testing provide strong uplift resistance for coastal and highland cabins.',
      },
      {
        question: 'Which crops thrive under Agrivoltaic canopies?',
        answer:
          'Partial-shade species like ginger, turmeric, Polyscias fruticosa, Piper lolot, and leafy greens flourish under elevated (2.5–3m) solar panels.',
      },
    ],
    relatedEcosystemLinks: [
      { labelVi: 'Kinh Tế Tuần Hoàn & Ủ Phân', labelEn: 'Circular Bio-Economy', path: '/kinh-te-tuan-hoan' },
      { labelVi: 'Nông Nghiệp Thông Minh IoT', labelEn: 'Smart IoT Farming', path: '/nong-nghiep-thong-minh' },
    ],
  },
  {
    id: 'bds-04',
    slug: 'kinh-te-vuon-rung-lay-ngan-nuoi-dai-va-tin-chi-carbon',
    pillarId: 'kinh-te-vuon-rung',
    titleVi: 'Kinh Tế Vườn – Rừng Đa Tầng: Chiến Lược Lấy Ngắn Nuôi Dài & Giá Trị Carbon',
    titleEn: 'Multi-Strata Agroforestry: Short-Term Cashflow & Carbon Credit Value',
    subtitleVi:
      'Cách thiết kế 4 tầng tán sinh thái trên đất vườn đồi và đất rừng sản xuất: kết hợp cây gỗ bản địa dài hạn, cây ăn quả trung hạn và dược liệu ngắn ngày dưới tán.',
    subtitleEn:
      'Designing 4-layer agroforestry systems combining native timber, mid-term fruit orchards, and short-cycle medicinal understory crops.',
    excerptVi:
      'Bài toán sống còn của đất lớn (1–10 ha): làm sao có dòng tiền ngay từ tháng thứ 4 trong khi chờ tán rừng và cây ăn trái trưởng thành, đồng thời tích lũy tài sản sinh khối.',
    excerptEn:
      'Solving the cashflow gap on 1–10 ha estates: generating harvest income from month 4 while building long-term timber and carbon assets.',
    readTimeMinutes: 10,
    authorName: 'Ban Nghiên Cứu Sinh Thái Yêu Trồng Cây',
    authorRoleVi: 'Chuyên Đề Lâm Sinh & Carbon Số',
    authorRoleEn: 'Agroforestry & dMRV Carbon Desk',
    lastUpdated: '2026-12-01',
    isFeatured: false,
    coverImage: '/images/editorial/kinh-te-vuon-rung-lay-ngan-nuoi-dai-va-tin-chi-carbon/cover.jpg',
    coverImageAltVi: 'Tranh minh họa vườn rừng nhiều tầng với cây tán cao, cây ăn quả, bụi thấp và cây thân thảo dọc lối đất.',
    coverImageAltEn: 'Illustration of layered agroforestry with tall canopy trees, fruit trees, smaller shrubs and herbaceous plants along an earthen path.',
    coverImageCaptionVi: 'Minh họa AI về vườn rừng đa tầng; không phải ảnh khảo sát hay bằng chứng về lượng carbon hoặc năng suất.',
    coverImageCaptionEn: 'AI illustration of layered agroforestry; not a field photograph or evidence of carbon storage or yield.',
    coverImageCredit: 'Yêu Trồng Cây · OpenAI ImageGen',
    coverImageLicense: 'AI-generated editorial illustration',
    tags: ['Vườn rừng', 'Agroforestry', 'Dược liệu dưới tán', 'Tín chỉ Carbon', 'Lấy ngắn nuôi dài'],
    executiveSummaryVi:
      'Đầu tư đất đồi, đất rừng sản xuất thường bị "chôn vốn" 4–6 năm đầu nếu chỉ trồng một loại cây gỗ hoặc cây ăn trái lâu năm. Mô hình Vườn – Rừng đa tầng (Agroforestry) giải quyết triệt để bằng 4 tầng sinh thái: Tầng vượt tán (cây gỗ bản địa/cây họ đậu cố định đạm), Tầng trung (cây ăn trái giá trị cao), Tầng thấp (chuối, đu đủ, sả che phủ nhanh) và Tầng thảm dưới tán (dược liệu ưa râm). Đồng thời, việc số hóa cây lâu năm qua hệ thống dMRV mở ra cơ hội đo đạc sinh khối và tín chỉ carbon trong dài hạn.',
    executiveSummaryEn:
      'Single-crop forestry locks up capital for 4–6 years. Four-strata Agroforestry combines nitrogen-fixing canopy trees, mid-layer fruit orchards, fast nurse crops, and shade-tolerant medicinal herbs—generating early cashflow while accumulating verifiable biomass for future carbon markets.',
    keyMetrics: [
      {
        labelVi: 'Thu hoạch lứa đầu',
        labelEn: 'First Harvest Cycle',
        value: '3–6',
        unit: 'tháng',
        noteVi: 'Từ cây ngắn ngày & thảo mộc tầng thấp',
        noteEn: 'From understory herbs and nurse crops',
      },
      {
        labelVi: 'Khả năng hấp thụ CO₂',
        labelEn: 'CO₂ Sequestration',
        value: '8–18',
        unit: 'tấn / ha / năm',
        noteVi: 'Tùy mật độ cây gỗ bản địa & tuổi rừng',
        noteEn: 'Depending on native tree density and stand age',
      },
      {
        labelVi: 'Giảm phân bón hóa học',
        labelEn: 'Fertilizer Savings',
        value: '50–70%',
        unit: 'sau năm thứ 2',
        noteVi: 'Nhờ thảm thực vật che phủ & cây họ đậu',
        noteEn: 'Through living mulch and nitrogen-fixing legumes',
      },
      {
        labelVi: 'Diện tích chuẩn dMRV',
        labelEn: 'Standard dMRV Plot',
        value: '10.000',
        unit: 'm² (1 ha)',
        noteVi: 'Tương thích chuẩn chứng chỉ lô rừng Yêu Trồng Cây',
        noteEn: 'Aligned with 10,000m² forest conservation unit',
      },
    ],
    comparisonTable: {
      headersVi: ['Tầng sinh thái', 'Nhóm cây tiêu biểu', 'Chu kỳ tạo dòng tiền'],
      headersEn: ['Canopy Stratum', 'Representative Species', 'Cashflow Horizon'],
      rowsVi: [
        ['Tầng 1: Vượt tán & Cố định đạm', 'Muồng đen, Keo dậu, Giáng hương, Lát hoa', 'Dài hạn (7–15+ năm) & Tích lũy Carbon'],
        ['Tầng 2: Cây ăn trái & Công nghiệp', 'Bơ, Sầu riêng, Mắc ca, Xoài, Bưởi, Cà phê', 'Trung hạn (3–5 năm) ổn định hàng năm'],
        ['Tầng 3: Cây tiên phong che bóng', 'Chuối, Đu đủ, Chanh dây, Cốt khí', 'Ngắn–Trung hạn (8–18 tháng), tạo sinh khối ủ đất'],
        ['Tầng 4: Thảm dược liệu dưới tán', 'Sa nhân tím, Gừng, Nghệ, Đinh lăng, Sả, Lá lốt', 'Ngắn hạn (3–12 tháng), thu cuốn chiếu'],
      ],
      rowsEn: [
        ['Stratum 1: Emergent & Nitrogen-Fixers', 'Senna siamea, Leucaena, Pterocarpus, Chukrasia', 'Long-term (7–15+ yrs) & Carbon asset'],
        ['Stratum 2: Mid-Canopy Orchards', 'Avocado, Durian, Macadamia, Citrus, Coffee', 'Medium-term (3–5 yrs) recurring yield'],
        ['Stratum 3: Pioneer Nurse Crops', 'Banana, Papaya, Passionfruit, Tephrosia', 'Short-mid (8–18 mos) & biomass mulch'],
        ['Stratum 4: Shade-Tolerant Understory', 'Amomum, Ginger, Turmeric, Polyscias, Lemongrass', 'Short-term (3–12 mos) rolling harvest'],
      ],
    },
    stepsVi: [
      {
        step: 1,
        title: 'Trồng cây tiên phong & phủ xanh đất trống ngay đầu mùa mưa',
        description:
          'Không để đất trần dưới nắng gắt. Trồng ngay các dải cỏ Vetiver, cốt khí, chuối để chắn gió, giữ ẩm và tạo bóng râm sơ cấp cho cây chính.',
        duration: 'Tháng 1–2',
      },
      {
        step: 2,
        title: 'Xuống giống cây tầng trung & tầng vượt tán theo mật độ mở',
        description:
          'Giữ khoảng cách hàng đủ rộng (6–8m) để ánh sáng vẫn lọt xuống tầng dưới trong 3 năm đầu, giúp cây ngắn ngày phát triển.',
        duration: 'Tháng 2–4',
      },
      {
        step: 3,
        title: 'Định danh số & theo dõi tăng trưởng sinh khối (dMRV)',
        description:
          'Ghi nhận tọa độ GPS phân khu, số lượng cây bản địa và nhật ký chăm sóc định kỳ để làm hồ sơ minh bạch nguồn gốc nông sản hoặc tham gia chương trình bảo tồn.',
        duration: 'Định kỳ hàng quý',
      },
    ],
    stepsEn: [
      {
        step: 1,
        title: 'Establish pioneer cover & windbreaks at rainy season onset',
        description:
          'Plant vetiver grass, tephrosia, and banana strips immediately to stop erosion, retain moisture, and shade young saplings.',
        duration: 'Months 1–2',
      },
      {
        step: 2,
        title: 'Interplant mid-canopy and emergent trees with wide alleys',
        description:
          'Maintain 6–8m alley spacing so understory herbs receive ample light during the first 3 years.',
        duration: 'Months 2–4',
      },
      {
        step: 3,
        title: 'Digitize tree inventory & growth logs (dMRV)',
        description:
          'Log GPS plot boundaries, native species counts, and seasonal biomass milestones for transparent provenance and future carbon verification.',
        duration: 'Quarterly',
      },
    ],
    deepAnalysisVi:
      'Tại Việt Nam, nhiều chủ đất rừng sản xuất hoặc đất vườn đồi 2–5 ha chỉ biết trồng keo lai lấy gỗ dăm. Cách làm này tuy dễ nhưng biên lợi nhuận thấp, dễ xói mòn đất sau mỗi chu kỳ khai thác trắng và hầu như không có giá trị cảnh quan để kết hợp du lịch.\n\nKhi chuyển sang Vườn – Rừng đa tầng, bạn không bao giờ khai thác trắng toàn bộ. Tầng thảm dược liệu (gừng, nghệ, sa nhân tím, đinh lăng) mang lại tiền mặt xoay vòng chi phí nhân công ngay từ năm đầu; tầng chuối và cây ăn quả nuôi giai đoạn năm 2–4; còn cây gỗ quý bản địa vừa tạo vi khí hậu mát mẻ cho du khách Farmstay, vừa là "tài khoản tiết kiệm xanh" tăng giá trị bền vững theo từng năm.',
    deepAnalysisEn:
      'Monoculture acacia plantations degrade soil and offer zero tourism appeal. Multi-strata agroforestry eliminates clear-cutting: understory herbs fund labor from year 1, fruit orchards bridge years 2–4, and native timber builds both cooling microclimates for guests and long-term carbon wealth.',
    legalNoteVi:
      'Việc giao dịch tín chỉ carbon rừng thương mại cần đáp ứng các tiêu chuẩn đo đạc – báo cáo – thẩm định (MRV) quốc gia hoặc quốc tế (Verra/Gold Standard) và quy mô tập hợp đủ lớn. Các mô hình nhỏ nên coi giá trị carbon là phần cộng thêm dài hạn và tập trung vào dòng tiền nông sản – du lịch trước.',
    legalNoteEn:
      'Commercial carbon credit issuance requires formal MRV standards and aggregated scale; smaller estates should treat carbon as long-term upside while anchoring economics on harvests and eco-tourism.',
    faqsVi: [
      {
        question: 'Đất rừng sản xuất có được trồng xen cây dược liệu và làm du lịch sinh thái không?',
        answer:
          'Có. Theo Luật Lâm nghiệp và Điều 218 Luật Đất đai 2024, mô hình nông lâm kết hợp (trồng dược liệu dưới tán rừng) và dịch vụ du lịch sinh thái dưới tán rừng sản xuất được khuyến khích nếu không làm suy giảm độ che phủ rừng và có phương án được duyệt.',
      },
      {
        question: 'Cây gì cố định đạm tốt nhất cho đất đồi bạc màu?',
        answer:
          'Cốt khí, keo dậu, muồng đen và lạc dại (cỏ đậu phộng) là những loài bản địa dễ sống, cắt tỉa lá làm phân xanh cực tốt.',
      },
    ],
    faqsEn: [
      {
        question: 'Can medicinal herbs and eco-tourism operate on production forest land?',
        answer:
          'Yes. Under Vietnam Forestry Law and Article 218 of the 2024 Land Law, under-canopy medicinal agroforestry and eco-tourism are permitted when canopy cover is preserved under an approved plan.',
      },
      {
        question: 'Which nitrogen-fixers work best on degraded hillsides?',
        answer:
          'Tephrosia candida, Leucaena, Senna siamea, and perennial peanut (Arachis pintoi) rapidly rebuild soil organic matter.',
      },
    ],
    relatedEcosystemLinks: [
      { labelVi: 'Rừng Tự Nhiên & Khu Sinh Thái', labelEn: 'Natural Forests & Parks', path: '/vuon-quoc-gia' },
      { labelVi: 'Hộ Chiếu Cây & dMRV Web3 Sandbox', labelEn: 'Plant Passport & dMRV', path: '/web3-sandbox' },
    ],
  },
  {
    id: 'bds-05',
    slug: 'bai-toan-capex-opex-va-due-diligence-truoc-khi-mua-dat-da-dung',
    pillarId: 'tai-chinh-quan-tri',
    titleVi: 'Bài Toán Tài Chính CAPEX/OPEX & Bộ Khung Thẩm Định (Due Diligence) BĐS Đa Dụng',
    titleEn: 'CAPEX/OPEX Modeling & Pre-Acquisition Due Diligence for Multi-Use Estates',
    subtitleVi:
      'Vì sao 80% dự án Farmstay tự phát thua lỗ? Phân tích cơ cấu vốn đầu tư theo 3 quy mô (1.000m², 5.000m², 2ha) và 10 điểm kiểm tra bắt buộc trước khi đặt cọc.',
    subtitleEn:
      'Why 80% of amateur farmstays lose money: capital allocation benchmarks across 1,000m²–2ha plots and a 10-point acquisition checklist.',
    excerptVi:
      'Đừng dùng tư duy "lướt sóng đất nền" để làm BĐS đa dụng. Nắm chắc công thức phân bổ vốn (45% đất – 35% hạ tầng & cây – 20% vốn lưu động) để không đứt gánh giữa đường.',
    excerptEn:
      'Avoid speculative land-flipping traps by applying the 45-35-20 capital allocation rule and strict pre-purchase due diligence.',
    readTimeMinutes: 13,
    authorName: 'Ban Nghiên Cứu Sinh Thái Yêu Trồng Cây',
    authorRoleVi: 'Chuyên Đề Tài Chính & Thẩm Định Rủi Ro',
    authorRoleEn: 'Finance & Risk Due Diligence Desk',
    lastUpdated: '2026-12-01',
    isFeatured: false,
    coverImage: '/images/editorial/bai-toan-capex-opex-va-due-diligence-truoc-khi-mua-dat-da-dung/cover.jpg',
    coverImageAltVi: 'Tranh minh họa sổ ngân sách, máy tính, bút chì và sơ đồ vườn trên bàn gỗ trước khu vườn nông thôn.',
    coverImageAltEn: 'Illustration of a budget notebook, calculator, pencil and garden plan on a wooden desk overlooking a rural garden.',
    coverImageCaptionVi: 'Minh họa AI cho việc lập ngân sách khu đất; không thể hiện số liệu tài chính hay kết quả đầu tư thực tế.',
    coverImageCaptionEn: 'AI illustration of property budgeting; it does not represent actual financial records or investment outcomes.',
    coverImageCredit: 'Yêu Trồng Cây · OpenAI ImageGen',
    coverImageLicense: 'AI-generated editorial illustration',
    tags: ['CAPEX OPEX', 'Due Diligence', 'Định giá BĐS đa dụng', 'Quản trị rủi ro', 'ROI Farmstay'],
    executiveSummaryVi:
      'Phần lớn các dự án nhà vườn/farmstay thất bại vì 3 lỗi tài chính: (1) Dồn 100% tiền mua đất xong hết vốn cải tạo; (2) Không tính chi phí duy tu cảnh quan & nhân sự định kỳ (OPEX); (3) Mua nhầm đất dính quy hoạch, thiếu nước ngầm hoặc đường tiếp cận yếu. Nguyên tắc an toàn là giữ tỷ lệ vốn: Tối đa 45–50% cho quỹ đất, 30–35% cho hạ tầng – cây xanh – công trình tháo lắp, và bắt buộc dự phòng 15–20% vốn lưu động vận hành trong 12–18 tháng đầu.',
    executiveSummaryEn:
      'Most failed rural estates suffer from three errors: spending 100% of capital on land acquisition, underestimating landscape maintenance OPEX, and missing water or zoning red flags. A resilient budget allocates 45–50% to land, 30–35% to reversible infrastructure & plantings, and reserves 15–20% for 12–18 months of working capital.',
    keyMetrics: [
      {
        labelVi: 'Tỷ lệ vốn mua đất an toàn',
        labelEn: 'Safe Land Cap',
        value: '45–50%',
        unit: 'tổng ngân sách',
        noteVi: 'Tránh cảnh "có đất nhưng không có tiền làm"',
        noteEn: 'Prevents land-rich, cash-poor paralysis',
      },
      {
        labelVi: 'Dự phòng vận hành (OPEX)',
        labelEn: 'Operating Runway',
        value: '12–18',
        unit: 'tháng',
        noteVi: 'Nuôi vườn & nhân sự giai đoạn chưa hòa vốn',
        noteEn: 'Covers staffing & garden care before break-even',
      },
      {
        labelVi: 'Chi phí bảo dưỡng cảnh quan',
        labelEn: 'Landscape Upkeep',
        value: '8–12%',
        unit: 'doanh thu / năm',
        noteVi: 'Cắt tỉa, phân hữu cơ, xử lý sâu bệnh',
        noteEn: 'Pruning, organic inputs & pest control',
      },
      {
        labelVi: 'Công suất hòa vốn lưu trú',
        labelEn: 'Break-Even Occupancy',
        value: '35–42%',
        unit: 'số đêm / tháng',
        noteVi: 'Nếu có thêm nguồn thu nông sản/F&B phụ trợ',
        noteEn: 'When paired with herbal/F&B secondary streams',
      },
    ],
    comparisonTable: {
      headersVi: ['Quy mô khu đất', 'Phân bổ CAPEX hạ tầng gợi ý', 'Mô hình khai thác tối ưu'],
      headersEn: ['Estate Scale', 'Indicative Infra CAPEX Split', 'Optimal Operating Format'],
      rowsVi: [
        [
          'Nhỏ (1.000 – 2.000 m²)',
          'Nhà lắp ghép 1–2 căn + Quầy trà/Workshop + Vườn gia vị cao cấp',
          'Second-home cho thuê cuối tuần + Cafe vườn thảo mộc / Workshop',
        ],
        [
          'Trung bình (3.000 – 7.000 m²)',
          '3–5 Bungalow tháo lắp + Bếp dược thiện + Ao sinh thái + Vườn trái cây',
          'Boutique Herbal Farmstay + Tiệc gia đình/Team-building nhỏ',
        ],
        [
          'Lớn (1 – 5 ha)',
          'Hạ tầng nước/điện Agrivoltaics + Khu lưu trú 6–10 căn + Vườn rừng đa tầng',
          'Retreat sinh thái + Sản xuất dược liệu/trà chế biến sâu + Giáo dục trải nghiệm',
        ],
      ],
      rowsEn: [
        [
          'Compact (1,000 – 2,000 m²)',
          '1–2 modular cabins + Tea pavilion + Intensive culinary herb beds',
          'Weekend second-home rental + Botanical cafe / Workshops',
        ],
        [
          'Medium (3,000 – 7,000 m²)',
          '3–5 reversible bungalows + Herbal kitchen + Pond + Dwarf orchard',
          'Boutique Herbal Farmstay + Small private retreats',
        ],
        [
          'Large (1 – 5 ha)',
          'Agrivoltaic power + 6–10 eco-units + Multi-strata agroforestry',
          'Eco-Retreat + Artisanal herbal processing + Agritourism hub',
        ],
      ],
    },
    stepsVi: [
      {
        step: 1,
        title: 'Thẩm định 4 trụ cột thực địa (Pháp lý – Nước – Đường – Điện)',
        description:
          'Kiểm tra quy hoạch 1/2000 hoặc 1/5000, đo thực tế lưu lượng nước giếng/suối vào cuối mùa khô, kiểm tra đường xe 16 chỗ vào được và khoảng cách tới trạm biến áp.',
        duration: 'Trước khi đặt cọc',
        caution: 'Thiếu nước mùa khô là nguyên nhân khiến chi phí vận hành đội lên gấp 3 lần.',
      },
      {
        step: 2,
        title: 'Lập bảng dòng tiền 36 tháng theo kịch bản thận trọng',
        description:
          'Chỉ tính công suất phòng 30–35% trong năm đầu, cộng chi phí khấu hao nhà lắp ghép 8–10 năm và dự phòng 15% cho rủi ro thời tiết/sâu bệnh.',
        duration: '3–5 ngày',
      },
      {
        step: 3,
        title: 'Triển khai cuốn chiếu theo từng giai đoạn (Phased Rollout)',
        description:
          'Làm hạ tầng nước, hàng rào sinh thái và trồng cây trước; chỉ lắp dựng 30–50% số phòng ở giai đoạn 1 để kiểm chứng thị trường rồi mới mở rộng.',
        duration: '6–12 tháng',
      },
    ],
    stepsEn: [
      {
        step: 1,
        title: 'Run 4-pillar field Due Diligence (Law – Water – Access – Grid)',
        description:
          'Verify zoning maps, test dry-season water yield, confirm 16-seater road access, and check transformer proximity before paying a deposit.',
        duration: 'Pre-deposit',
        caution: 'Dry-season water scarcity can triple operating expenses.',
      },
      {
        step: 2,
        title: 'Build a conservative 36-month cashflow model',
        description:
          'Assume 30–35% occupancy in Year 1, amortize modular cabins over 8–10 years, and include a 15% weather/crop contingency.',
        duration: '3–5 days',
      },
      {
        step: 3,
        title: 'Execute a phased rollout instead of all-in construction',
        description:
          'Complete earthworks, water, and plantings first; deploy 30–50% of lodging capacity in Phase 1 to validate demand before scaling.',
        duration: '6–12 months',
      },
    ],
    deepAnalysisVi:
      'Một sai lầm kinh điển khác là "lãng mạn hóa" việc làm nông nghiệp nghỉ dưỡng: chỉ nhìn những bức ảnh lung linh mà bỏ qua thực tế cỏ dại mọc cao ngang người sau 2 tuần mưa, hoặc chi phí thuê 2–3 nhân sự bảo vệ, làm vườn cố định hàng tháng ngay cả khi không có khách.\n\nVì vậy, khi tính toán tài chính cho BĐS đa dụng, hãy tách rõ 2 lớp giá trị: Lớp 1 là Giá trị tài sản đất (tăng trưởng dài hạn theo hạ tầng và độ hoàn thiện cảnh quan cây xanh); Lớp 2 là Dòng tiền vận hành (phải tự nuôi được chi phí bảo dưỡng vườn, điện nước và nhân sự, tức tối thiểu hòa vốn OPEX từ năm thứ 2). Khi dòng tiền tự nuôi được đất, bạn sẽ không bao giờ bị áp lực phải bán tháo tài sản trong các chu kỳ trầm lắng của thị trường.',
    deepAnalysisEn:
      'Romanticizing rural life leads owners to overlook rapid tropical weed growth and fixed monthly payrolls. Separate your return into two layers: long-term land appreciation enhanced by mature greenery, and operating cashflow that must at least cover OPEX by Year 2 so you are never forced to sell during market downturns.',
    legalNoteVi:
      'Các tỷ lệ phân bổ vốn và công suất hòa vốn trong bài là số liệu tham chiếu từ các mô hình vận hành thực tế, không phải cam kết lợi nhuận đầu tư. Nhà đầu tư cần tự lập dự toán chi tiết theo đơn giá vật liệu, nhân công và mặt bằng giá dịch vụ tại từng địa phương.',
    legalNoteEn:
      'Budget ratios and occupancy benchmarks are reference models, not guaranteed financial returns. Always build localized cost estimates.',
    faqsVi: [
      {
        question: 'Nên thuê đất dài hạn 10–20 năm hay mua đứt để làm mô hình đa dụng?',
        answer:
          'Nếu vốn mỏng hoặc muốn thử nghiệm mô hình (nhất là glamping, vườn ươm, cafe vườn), thuê đất 10–15 năm kèm điều khoản gia hạn giúp giảm 50% áp lực vốn ban đầu. Nếu hướng tới tích sản truyền đời và trồng cây gỗ/vườn rừng lâu năm, sở hữu sổ đỏ đứng tên mình vẫn an toàn hơn.',
      },
      {
        question: 'Khoản mục nào dễ bị đội vốn nhất khi cải tạo đất vườn?',
        answer:
          'Làm đường nội bộ, kéo điện 3 pha, khoan giếng sâu/làm hồ chống thấm và chi phí san gạt/chống sạt lở đất dốc thường chiếm tới 25–35% chi phí phát sinh ngoài dự kiến.',
      },
    ],
    faqsEn: [
      {
        question: 'Is a 10–20 year land lease better than buying?',
        answer:
          'Long-term leases suit asset-light models like glamping or nurseries, cutting upfront capital by 50%. Ownership is preferable for multi-decade agroforestry and estate appreciation.',
      },
      {
        question: 'Which site items cause the biggest budget overruns?',
        answer:
          'Internal access roads, 3-phase power extension, deep-well drilling or pond lining, and slope retaining walls are the top overrun drivers.',
      },
    ],
    relatedEcosystemLinks: [
      { labelVi: 'Kinh Tế Xanh & Bộ Tính Toán ROI', labelEn: 'Green Economy Calculators', path: '/kiem-tien-tu-vuon' },
      { labelVi: 'Cây Ăn Quả Ban Công & Sân Thượng', labelEn: 'Balcony & Terrace Fruits', path: '/cay-an-trai' },
    ],
  },
];
