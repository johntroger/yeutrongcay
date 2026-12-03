import { EstateArticle } from './types.ts';

export const ESTATE_ARTICLES: EstateArticle[] = [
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
    coverImage: '/yeutrongcay-nong-nghiep-so.jpg',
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
    coverImage: '/banner-bg-hero.jpg',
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
    coverImage: '/digital_agriculture_sprout_hero.jpg',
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
    coverImage: '/yeutrongcay-web3-sandbox.webp',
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
    coverImage: '/banner-bg-hero.jpg',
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
