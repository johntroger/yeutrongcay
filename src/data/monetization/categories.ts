import { CategoryDefinition } from './types';

export const MONETIZATION_CATEGORIES: CategoryDefinition[] = [
  {
    id: 'cat-nursery',
    slug: 'vuon-uom-nhan-giong',
    titleVi: 'Vườn Ươm & Nhân Giống Vô Tính',
    titleEn: 'Urban Micro-Nursery & Plant Propagation',
    taglineVi: 'Biến 2m² ban công thành vườn ươm sinh thái tạo thu nhập bền vững',
    taglineEn: 'Transform 2sqm balcony into an eco-propagation micro-nursery',
    descriptionVi: 'Chuyên mục làm chủ kỹ thuật nhân giống vô tính thực vật: giâm cành, chiết cành, ghép cành và phối trộn giá thể vô trùng vi sinh. Giúp người làm vườn đô thị tạo ra hàng chục cây giống thuần chủng mỗi tháng với tỷ lệ sống trên 95%.',
    descriptionEn: 'Master asexual plant propagation: stem cuttings, air-layering, grafting, and sterile bio-active substrate mixing. Empower urban growers to produce dozens of certified saplings monthly with >95% survival rate.',
    icon: 'Sprout',
    badgeVi: 'Nhân giống vi mô F1',
    badgeEn: 'Micro F1 Propagation',
    color: 'emerald',
    pillarArticleSlug: 'nhan-giong-ban-cong-micro-nursery',
    interactiveEngineId: 'substrate-mixer',
    subcategories: [
      { slug: 'bat-dau-vuon-uom', titleVi: 'Bắt đầu vườn ươm', titleEn: 'Getting started', descriptionVi: 'Chọn cách nhân giống và bố trí góc ươm cho lô cây đầu tiên.', descriptionEn: 'Choose a propagation method and prepare a nursery space for your first batch.' },
      { slug: 'ky-thuat-nhan-giong', titleVi: 'Kỹ thuật nhân giống', titleEn: 'Propagation techniques', descriptionVi: 'So sánh giâm nước, giâm giá thể và thực hành tách bụi, tách cây con.', descriptionEn: 'Compare water and medium rooting and learn division and plantlet propagation.' },
      { slug: 'nhan-giong-tung-cay', titleVi: 'Nhân giống từng cây', titleEn: 'Plant-by-plant guides', descriptionVi: 'Chọn vật liệu và chăm hom, cành chiết theo từng loài cây.', descriptionEn: 'Select material and care for cuttings and layers according to the plant species.' },
      { slug: 'cham-soc-cay-giong', titleVi: 'Chăm sóc cây giống', titleEn: 'Young plant care', descriptionVi: 'Phòng chết rạp, sang chậu và dưỡng cây sau ra rễ.', descriptionEn: 'Prevent damping-off, pot rooted cuttings and help young plants establish.' },
      { slug: 'kinh-doanh-cay-giong', titleVi: 'Kinh doanh cây giống', titleEn: 'Nursery business', descriptionVi: 'Tính đủ chi phí, hao hụt và thử đầu ra trước khi tăng số lượng.', descriptionEn: 'Account for costs and losses and test demand before increasing production.' },
    ],
    seoKeywordsVi: [
      'nhân giống cây ban công',
      'giâm cành đinh lăng nếp',
      'chiết cành ổi lê bonsai',
      'giâm cành rosemary không thối',
      'giá thể vô trùng giâm cành',
      'micro nursery đô thị'
    ],
    seoKeywordsEn: [
      'urban plant propagation',
      'balcony micro nursery',
      'stem cutting substrate',
      'rosemary cutting guide',
      'dinh lang propagation'
    ]
  },
  {
    id: 'cat-herbal',
    slug: 'che-bien-sau-duoc-lieu',
    titleVi: 'Chế Biến Sâu & Dược Liệu Thủ Công',
    titleEn: 'Artisanal Herbal Processing & Apothecary',
    taglineVi: 'Gia tăng giá trị nông sản đô thị bằng dược lý và thủ công tinh hoa',
    taglineEn: 'Multiply urban farm value with pharmacology & artisanal processing',
    descriptionVi: 'Quy trình chuẩn hóa sản xuất siro ho thảo mộc, trà túi lọc sấy mộc và muối ngâm chân dược liệu tự nhiên. Ứng dụng nguyên lý cân bằng độ ngọt Brix tự bảo quản và bảo toàn tinh dầu dược tính mà không dùng hóa chất bảo quản.',
    descriptionEn: 'Standardized SOPs for crafting herbal cough syrups, solar-dried tea infusions, and botanical foot soak salts. Apply natural Brix preservation and volatile essential oil retention without chemical additives.',
    icon: 'FlaskConical',
    badgeVi: 'Dược liệu chế biến sâu',
    badgeEn: 'Artisanal Apothecary',
    color: 'amber',
    pillarArticleSlug: 'che-bien-sau-siro-tra-thao-moc',
    interactiveEngineId: 'herbal-brix',
    subcategories: [
      { slug: 'so-che-say-bao-quan', titleVi: 'Sơ chế & bảo quản', titleEn: 'Preparation & storage', descriptionVi: 'Chọn và làm sạch nguyên liệu, theo dõi mẻ sấy và bảo quản thảo mộc khô.', descriptionEn: 'Select and clean ingredients, monitor drying batches and store dried herbs.' },
      { slug: 'tra-thao-moc', titleVi: 'Trà thảo mộc', titleEn: 'Herbal tea', descriptionVi: 'Chọn đúng cây dùng làm thực phẩm, làm trà và thử phối hương vị theo mẻ nhỏ.', descriptionEn: 'Identify food-suitable herbs, prepare tea and trial small flavor blends.' },
      { slug: 'siro-do-uong', titleVi: 'Siro & đồ uống', titleEn: 'Syrups & drinks', descriptionVi: 'Ghi công thức, theo dõi mẻ siro và hiểu giới hạn của Brix khi đánh giá bảo quản.', descriptionEn: 'Record recipes, monitor syrup batches and understand the limits of Brix in preservation assessment.' },
      { slug: 'huong-thom-dung-ngoai', titleVi: 'Hương thơm & dùng ngoài', titleEn: 'Fragrance & external use', descriptionVi: 'Tìm hiểu túi thơm, sản phẩm ngâm chân và giới hạn an toàn của sản phẩm dùng ngoài.', descriptionEn: 'Explore scented sachets, foot-soak formats and safety limits for external-use products.' },
      { slug: 'dong-goi-kinh-doanh', titleVi: 'Đóng gói & kinh doanh', titleEn: 'Packaging & business', descriptionVi: 'Chọn bao bì, quản lý từng lô và tính giá thành, điểm hòa vốn theo giả định rõ ràng.', descriptionEn: 'Choose packaging, track batches and calculate unit costs and break-even with explicit assumptions.' },
    ],
    seoKeywordsVi: [
      'cách nấu siro húng chanh',
      'siro quất đường phèn',
      'trà tía tô sấy lạnh',
      'muối ngâm chân thảo dược',
      'chế biến sâu dược liệu tại nhà',
      'độ ngọt brix siro ho'
    ],
    seoKeywordsEn: [
      'homemade herbal syrup',
      'coleus amboinicus syrup',
      'artisanal herbal tea drying',
      'botanical bath soak recipe',
      'natural food preservation brix'
    ]
  },
  {
    id: 'cat-balcony',
    slug: 'dich-vu-setup-ban-cong',
    titleVi: 'Dịch Vụ Thiết Kế & Thi Công Vườn',
    titleEn: 'Urban Balcony Garden Design & Setup Service',
    taglineVi: 'Thiết kế hệ sinh thái ban công 3 tầng: Tải trọng an toàn, nắng tối ưu',
    taglineEn: '3-tier balcony garden ecosystems: Structural safety & optimal solar DLI',
    descriptionVi: 'Cung cấp cẩm nang và công cụ tính toán toàn diện cho dịch vụ thiết kế, cải tạo ban công chung cư và nhà phố. Tối ưu tích phân ánh sáng DLI, bảo đảm giới hạn tải trọng kiến trúc < 150kg/m² và hệ thống tưới tự chảy không rò rỉ.',
    descriptionEn: 'Comprehensive handbooks and CAD calculators for urban apartment balcony garden consulting. Optimize daily light integral (DLI), maintain architectural floor load limit < 150kg/sqm, and leak-free gravity drip systems.',
    icon: 'Hammer',
    badgeVi: 'Thi công sinh thái',
    badgeEn: 'Eco-Setup Service',
    color: 'blue',
    pillarArticleSlug: 'dich-vu-setup-tu-thuoc-ban-cong',
    interactiveEngineId: 'balcony-solar-stager',
    subcategories: [
      { slug: 'khao-sat-an-toan', titleVi: 'Khảo sát & an toàn', titleEn: 'Survey & safety', descriptionVi: 'Ghi nhận hiện trạng, kiểm tra điều kiện và xác định phần cần đánh giá chuyên môn trước khi setup.', descriptionEn: 'Record the site, check conditions and identify where professional assessment is needed before setup.' },
      { slug: 'thiet-ke-chon-cay', titleVi: 'Thiết kế & chọn cây', titleEn: 'Design & plant selection', descriptionVi: 'Bố trí không gian và chọn cây theo ánh sáng, vi khí hậu và nhu cầu sử dụng.', descriptionEn: 'Plan the space and select plants for light, microclimate and household needs.' },
      { slug: 'vat-tu-thi-cong', titleVi: 'Vật tư & thi công', titleEn: 'Materials & installation', descriptionVi: 'Chọn chậu, kệ, giá thể và phương án tưới, thu gom nước phù hợp hiện trạng.', descriptionEn: 'Choose pots, racks, growing media, irrigation and runoff arrangements for the site.' },
      { slug: 'cham-soc-cai-tao', titleVi: 'Chăm sóc & cải tạo', titleEn: 'Care & renovation', descriptionVi: 'Bàn giao cách chăm, theo dõi cây và đánh giá phương án cải tạo vườn cũ.', descriptionEn: 'Hand over care, monitor plants and assess options for renovating an existing garden.' },
      { slug: 'kinh-doanh-dich-vu', titleVi: 'Kinh doanh dịch vụ', titleEn: 'Service business', descriptionVi: 'Tính đủ chi phí, lập báo giá, xây gói dịch vụ và thử kênh tìm khách.', descriptionEn: 'Account for costs, prepare quotes, define packages and test customer acquisition channels.' },
    ],
    seoKeywordsVi: [
      'thiết kế vườn ban công chung cư',
      'trồng cây ban công hướng tây',
      'tải trọng sàn ban công trồng cây',
      'công thức đất sống 3 năm',
      'tưới nhỏ giọt trọng lực không bơm'
    ],
    seoKeywordsEn: [
      'apartment balcony garden design',
      'west facing balcony plants',
      'balcony load capacity garden',
      'living soil urban formula',
      'gravity drip irrigation balcony'
    ]
  },
  {
    id: 'cat-circular',
    slug: 'kinh-te-tuan-hoan',
    titleVi: 'Kinh Tế Tuần Hoàn & Tái Chế Sinh Thái',
    titleEn: 'Circular Economy & Urban Composting',
    taglineVi: 'Khép kín vòng rác hữu cơ nhà bếp thành vàng đen phân vi sinh',
    taglineEn: 'Close the loop: Transform kitchen bio-waste into living black gold',
    descriptionVi: 'Kỹ thuật nuôi trùn quế căn hộ, ủ men vi sinh Bokashi khử mùi amoniac tuyệt đối và chế tạo than sinh học Biochar. Giải pháp không phát thải rác hữu cơ, tự chủ 100% phân bón và thuốc bảo vệ sinh học cho khu vườn đô thị.',
    descriptionEn: 'Indoor vermicomposting, zero-odor Bokashi bio-fermentation, and backyard activated Biochar. Zero-waste circular techniques to achieve 100% organic fertilizer autonomy and bio-protection.',
    icon: 'Recycle',
    badgeVi: 'Tuần hoàn rác 0 đồng',
    badgeEn: 'Zero-Waste Circular',
    color: 'teal',
    pillarArticleSlug: 'kinh-te-tuan-hoan-nuoi-trun-que-ban-cong',
    interactiveEngineId: 'biowaste-cn-balancer',
    subcategories: [
      { slug: 'u-phan-nuoi-trun', titleVi: 'Ủ phân & nuôi trùn', titleEn: 'Composting & worms', descriptionVi: 'Chọn phương pháp, chăm thùng và kiểm tra thành phẩm trước khi dùng.', descriptionEn: 'Choose a method, maintain bins and assess the finished material before use.' },
      { slug: 'tan-dung-phu-pham', titleVi: 'Tận dụng phụ phẩm', titleEn: 'Byproduct reuse', descriptionVi: 'Phân loại và tận dụng bã cà phê, lá khô, cành tỉa và vật liệu từ vườn.', descriptionEn: 'Sort and reuse coffee grounds, leaves, prunings and garden byproducts.' },
      { slug: 'tai-dung-dat-vat-tu', titleVi: 'Tái dùng đất & vật tư', titleEn: 'Media & equipment reuse', descriptionVi: 'Đánh giá giá thể cũ, vệ sinh chậu và chọn vật tư phù hợp để dùng lại.', descriptionEn: 'Assess used growing media, clean pots and select suitable equipment for reuse.' },
      { slug: 'thu-gom-tai-dung-nuoc', titleVi: 'Thu gom & tái dùng nước', titleEn: 'Water collection & reuse', descriptionVi: 'Thu nước mưa cho cây cảnh, quản lý lưu trữ và đường tràn phù hợp.', descriptionEn: 'Collect rainwater for ornamentals and manage storage and overflow appropriately.' },
      { slug: 'chi-phi-mo-hinh-dich-vu', titleVi: 'Chi phí & mô hình dịch vụ', titleEn: 'Costs & service models', descriptionVi: 'Tính đủ công, vật tư và vận chuyển; thử dịch vụ nhỏ trước khi mở rộng.', descriptionEn: 'Include labor, supplies and transport costs; pilot a small service before expanding.' },
    ],
    seoKeywordsVi: [
      'nuôi trùn quế thùng xốp',
      'ủ rác nhà bếp bokashi không hôi',
      'than sinh học biochar tại nhà',
      'tỷ lệ carbon nito ủ phân',
      'kinh tế tuần hoàn gia đình'
    ],
    seoKeywordsEn: [
      'indoor apartment vermicomposting',
      'bokashi kitchen waste ferment',
      'diy activated biochar',
      'compost carbon nitrogen ratio',
      'circular urban agriculture'
    ]
  },
  {
    id: 'cat-microgreens',
    slug: 'canh-tac-sieu-toc',
    titleVi: 'Rau mầm, Microgreens & Nấm ăn',
    titleEn: 'Sprouts, Microgreens & Edible Mushrooms',
    taglineVi: 'Bắt đầu một lô nhỏ, chăm đúng loại, ghi nhận kết quả thật',
    taglineEn: 'Start small, follow crop-specific care and record actual results',
    descriptionVi: 'Hướng dẫn trồng rau mầm, microgreens và nấm ăn trong không gian nhỏ: chọn hạt và phôi, thực hành từng loại, an toàn sau thu hoạch và tính chi phí trước khi bán thử.',
    descriptionEn: 'Small-space guides to sprouts, microgreens and edible mushrooms: choose seeds and blocks, follow crop-specific care, handle harvests safely and calculate costs before trial sales.',
    icon: 'Wheat',
    badgeVi: 'Trồng nhỏ, học từ từng mẻ',
    badgeEn: 'Small batches, practical learning',
    color: 'rose',
    pillarArticleSlug: 'rau-mam-microgreens-nam-an-do-thi',
    // Legacy fixed-yield/profit simulator is not presented as validated guidance.
    interactiveEngineId: '',
    subcategories: [
      { slug: 'bat-dau-trong', titleVi: 'Bắt đầu trồng', titleEn: 'Getting started', descriptionVi: 'Phân biệt sản phẩm, chọn hạt, khay và vị trí cho mẻ đầu.', descriptionEn: 'Understand products and choose seed, trays and a site for your first batch.' },
      { slug: 'trong-tung-loai-rau', titleVi: 'Trồng từng loại rau', titleEn: 'Crop guides', descriptionVi: 'Chăm theo từng loài và nhận biết thời điểm thu hoạch.', descriptionEn: 'Follow species-specific care and recognize harvest readiness.' },
      { slug: 'nam-an-tai-nha', titleVi: 'Nấm ăn tại nhà', titleEn: 'Home mushrooms', descriptionVi: 'Chọn phôi, bố trí nơi đặt và theo dõi từng đợt nấm.', descriptionEn: 'Choose blocks, prepare the site and monitor mushroom flushes.' },
      { slug: 'an-toan-sau-thu-hoach', titleVi: 'An toàn & Sau thu hoạch', titleEn: 'Safety & postharvest', descriptionVi: 'Xử lý khay bất thường, thu hoạch sạch và bảo quản phù hợp.', descriptionEn: 'Handle abnormal trays, harvest cleanly and store appropriately.' },
      { slug: 'chi-phi-kinh-doanh', titleVi: 'Chi phí & Kinh doanh', titleEn: 'Costs & business', descriptionVi: 'Ghi đủ chi phí, hao hụt và thử nhu cầu trước khi mở rộng.', descriptionEn: 'Record full costs and losses and test demand before expanding.' },
    ],
    seoKeywordsVi: [
      'trồng rau mầm súp lơ xanh',
      'trồng microgreens tại nhà',
      'trồng nấm sò ban công',
      'giá thành rau microgreens',
      'nông nghiệp đô thị siêu tốc'
    ],
    seoKeywordsEn: [
      'home broccoli microgreens',
      'oyster mushroom balcony rack',
      'microgreens business plan',
      'fast cycle urban farming',
      'hyper local organic veggies'
    ]
  },
  {
    id: 'cat-smart-agri',
    slug: 'nong-nghiep-thong-minh',
    titleVi: 'Nông Nghiệp Thông Minh & Tự Động Hóa',
    titleEn: 'Smart Urban Agriculture & IoT Automation',
    taglineVi: 'Đo đúng, tưới phù hợp và theo dõi khu vườn bằng dữ liệu',
    taglineEn: 'Measure reliably, water appropriately and keep useful garden records',
    descriptionVi: 'Hướng dẫn thực hành tưới tự động, cảm biến và IoT, ánh sáng và vi khí hậu, theo dõi thủy canh, AI hỗ trợ quan sát và nhật ký vườn. Chọn thiết bị theo điều kiện thực tế, kiểm tra số đo và tính đủ công bảo trì trước khi mở rộng.',
    descriptionEn: 'Practical guides to automatic irrigation, sensors and IoT, lighting and microclimate, hydroponic monitoring, AI-assisted observation and garden records. Match equipment to actual conditions, verify readings and include maintenance before scaling up.',
    icon: 'Cpu',
    badgeVi: 'IoT & Năng lượng xanh',
    badgeEn: 'IoT & Solar Powered',
    color: 'purple',
    pillarArticleSlug: 'cam-bien-iot-tu-dong-hoa-ban-cong',
    interactiveEngineId: 'smart-irrigation-solar',
    subcategories: [
      { slug: 'tuoi-tu-dong', titleVi: 'Tưới tự động', titleEn: 'Automatic watering', descriptionVi: 'Chọn bộ điều khiển, chia vùng và kiểm tra lượng nước đến từng chậu.', descriptionEn: 'Choose controllers, divide zones and check water delivery to individual pots.' },
      { slug: 'cam-bien-iot', titleVi: 'Cảm biến & IoT', titleEn: 'Sensors & IoT', descriptionVi: 'Kiểm tra đầu đo, hiểu dữ liệu và chuẩn bị phương án khi hệ thống gặp lỗi.', descriptionEn: 'Verify probes, interpret data and prepare for system failures.' },
      { slug: 'anh-sang-vi-khi-hau', titleVi: 'Ánh sáng & vi khí hậu', titleEn: 'Light & microclimate', descriptionVi: 'Khảo sát ánh sáng, nhiệt độ và độ ẩm quanh tán trước khi điều khiển.', descriptionEn: 'Survey light, temperature and humidity around the canopy before controlling conditions.' },
      { slug: 'thuy-canh-thong-minh', titleVi: 'Thủy canh thông minh', titleEn: 'Smart hydroponics', descriptionVi: 'Đo pH, EC, mức nước và nhiệt dung dịch; kiểm tra cảnh báo vận hành.', descriptionEn: 'Measure pH, EC, water level and solution temperature; verify operational alerts.' },
      { slug: 'ai-nhat-ky-vuon', titleVi: 'AI & nhật ký vườn', titleEn: 'AI & garden records', descriptionVi: 'Ghi ảnh và lịch chăm, đối chiếu gợi ý AI và đánh giá hiệu quả từ dữ liệu thực.', descriptionEn: 'Record photos and care history, check AI suggestions and evaluate results with real records.' },
    ],
    seoKeywordsVi: [
      'tự làm cảm biến tưới esp32',
      'đèn led quang hợp ban công',
      'đo ppfd dli trồng cây căn hộ',
      'nhận diện bệnh cây bằng ai',
      'nông nghiệp thông minh tự chế'
    ],
    seoKeywordsEn: [
      'diy esp32 soil moisture sensor',
      'grow light ppfd calculation apartment',
      'ai plant disease detector',
      'solar powered smart irrigation',
      'smart urban balcony garden'
    ]
  }
];

export const getCategoryBySlug = (slug: string): CategoryDefinition | undefined => {
  return MONETIZATION_CATEGORIES.find((c) => c.slug === slug);
};
