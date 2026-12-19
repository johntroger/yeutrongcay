import { AgritechCompany } from '../../types/agritech.ts';
import { buildAgritechCompany } from './companyBuilder.ts';

export const batch4SupplyChainPostHarvestAqua: AgritechCompany[] = [
  buildAgritechCompany({
    id: 28,
    slug: 'kamereo',
    name: 'Kamereo',
    tagline: 'Nền tảng B2B cung ứng thực phẩm & nông sản số hóa hàng đầu cho ngành HoReCa',
    taglineEn: 'Leading B2B digital food and fresh-produce sourcing platform for HoReCa',
    excerpt:
      'Kết nối trực tiếp nông trại, nhà cung cấp đạt chuẩn với nhà hàng, khách sạn, quán cà phê và bếp ăn thông qua nền tảng đặt hàng số và kho lạnh chuẩn hóa.',
    excerptEn:
      'Connects certified farms and suppliers directly with restaurants, hotels, and kitchens via digital procurement and standardized cold warehousing.',
    description:
      'Kamereo xây dựng chuỗi cung ứng B2B minh bạch nhằm giải quyết bài toán đầu ra ổn định cho nhà vườn và tối ưu khâu thu mua cho doanh nghiệp F&B. Nhờ kho lạnh, đội ngũ kiểm định chất lượng và giao vận buổi sáng sớm, Kamereo giúp giảm hao hụt nông sản tươi trong khâu trung gian.',
    descriptionEn:
      'Kamereo streamlines B2B fresh-produce sourcing for restaurants and retailers while giving partner farms predictable demand. Standardized cold warehousing, QA checks, and early-morning fulfillment minimize post-harvest spoilage.',
    categorySlug: 'supply-chain-b2b',
    secondaryCategories: ['post-harvest-coldchain'],
    companyType: 'Startup Agritech',
    regions: ['TP.HCM & Đông Nam Bộ', 'Hà Nội & ĐB Sông Hồng', 'Tây Nguyên & Lâm Đồng'],
    headquarters: 'TP.HCM',
    companySize: 'Large (200+)',
    foundedYear: 2018,
    officialUrl: 'https://kamereo.vn/',
    solutions: ['Sàn đặt hàng nông sản B2B', 'Kho lạnh & kiểm định chất lượng', 'Thu mua trực tiếp tại farm', 'Giao vận buổi sáng cho F&B'],
    solutionsEn: ['B2B digital produce platform', 'Cold warehousing & QA', 'Direct farm sourcing', 'Early-morning HoReCa delivery'],
    targetSectors: ['Nhà hàng & Khách sạn', 'Siêu thị', 'Trang trại rau củ quả', 'Bếp ăn công nghiệp'],
    strengths: [
      'Quy trình quản trị thu mua số hóa, hóa đơn và nguồn gốc rõ ràng',
      'Hệ thống kho mát tại TP.HCM và Hà Nội đảm bảo độ tươi của rau củ quả',
      'Rút ngắn khâu trung gian giúp kết nối trực tiếp nhà vườn với khách hàng F&B',
    ],
    strengthsEn: [
      'Digitized procurement with transparent billing and supplier traceability',
      'Temperature-controlled fulfillment centers in HCMC and Hanoi',
      'Shorter supply chain linking farms directly with F&B buyers',
    ],
    cooperationOpportunity:
      'Trang trại rau củ, trái cây sạch có thể đăng ký trở thành nhà cung cấp; nhà hàng và bếp ăn có thể đặt nguồn nông sản ổn định.',
    cooperationOpportunityEn:
      'Clean produce farms can apply as supply partners while F&B businesses source consistent daily ingredients.',
    transferReady: true,
    featured: true,
    tags: ['Kamereo', 'B2B', 'HoReCa', 'Supply Chain', 'Fresh Produce'],
  }),
  buildAgritechCompany({
    id: 29,
    slug: 'koina',
    name: 'Koina',
    tagline: 'Nền tảng công nghệ chuỗi cung ứng & phân phối nông sản Việt Nam',
    taglineEn: 'Tech-enabled agricultural supply chain and distribution ecosystem in Vietnam',
    excerpt:
      'Kết nối nhà vườn, hợp tác xã với hệ thống siêu thị, cửa hàng thực phẩm và khách hàng B2B thông qua thu mua minh bạch, dữ liệu thị trường và logistics nông sản.',
    excerptEn:
      'Links farmers and cooperatives with modern retail and B2B buyers through transparent procurement, demand analytics, and produce logistics.',
    description:
      'Koina ứng dụng công nghệ để xây dựng mạng lưới phân phối nông sản khép kín, từ kết nối vùng trồng, chuẩn hóa phân loại đóng gói đến vận chuyển và phân phối tới kênh bán lẻ hiện đại. Mô hình hướng tới giảm biến động giá và hạn chế tình trạng được mùa mất giá.',
    descriptionEn:
      'Koina builds a tech-driven agricultural distribution network from farm-gate sourcing and grading to cold logistics and retail fulfillment, helping stabilize farmer incomes and retail produce quality.',
    categorySlug: 'supply-chain-b2b',
    secondaryCategories: ['post-harvest-coldchain'],
    companyType: 'Startup Agritech',
    regions: ['TP.HCM & Đông Nam Bộ', 'Tây Nguyên & Lâm Đồng', 'ĐB Sông Cửu Long', 'Hà Nội & ĐB Sông Hồng'],
    headquarters: 'TP.HCM',
    companySize: 'Mid-size (50–200)',
    foundedYear: 2021,
    officialUrl: 'https://koina.vn/',
    solutions: ['Kết nối vùng trồng – bán lẻ', 'Chuẩn hóa sơ chế & phân loại', 'Dự báo nhu cầu thị trường', 'Logistics nông sản tươi'],
    solutionsEn: ['Farm-to-retail linkage', 'Grading & packhouse SOPs', 'Demand forecasting', 'Fresh-produce logistics'],
    targetSectors: ['Trái cây đặc sản', 'Rau củ sạch', 'Siêu thị & cửa hàng tiện lợi', 'HTX'],
    strengths: [
      'Tập trung giải quyết bài toán đầu ra và phân phối cho nông sản nội địa',
      'Quy trình phân loại theo tiêu chuẩn đồng đều cho kênh bán lẻ hiện đại',
      'Kết nối linh hoạt giữa nhiều vùng trồng chủ lực và đô thị lớn',
    ],
    strengthsEn: [
      'Focused on solving market access and distribution bottlenecks for local crops',
      'Consistent grading standards tailored for modern retail buyers',
      'Flexible sourcing across key growing provinces into major cities',
    ],
    cooperationOpportunity:
      'Phù hợp cho nhà vườn và hợp tác xã trái cây, rau màu tìm kênh tiêu thụ B2B ổn định và phản hồi chất lượng từ thị trường.',
    cooperationOpportunityEn:
      'Suitable for fruit and vegetable cooperatives seeking reliable B2B off-take and market-quality feedback.',
    transferReady: true,
    tags: ['Koina', 'Supply Chain', 'Agri Logistics', 'Farm to Retail', 'B2B'],
  }),
  buildAgritechCompany({
    id: 30,
    slug: 'foodmap',
    name: 'FoodMap',
    tagline: 'Nền tảng thương mại điện tử nông sản đặc sản & truy xuất câu chuyện vùng trồng',
    taglineEn: 'Specialty agri-commerce platform highlighting origin stories and traceability',
    excerpt:
      'Đưa nông sản đặc sản, trái cây theo mùa và sản phẩm OCOP từ các vùng trồng Việt Nam trực tiếp đến người tiêu dùng và khách hàng doanh nghiệp.',
    excerptEn:
      'Connects Vietnamese specialty crops, seasonal fruits, and OCOP goods directly from regional farms to consumers and corporate buyers.',
    description:
      'FoodMap hoạt động như cầu nối số hóa giữa nông hộ làm nông sản chất lượng cao với thị trường tiêu dùng đô thị. Nền tảng chú trọng kể câu chuyện vùng trồng, áp dụng truy xuất nguồn gốc minh bạch và hỗ trợ phát triển thương hiệu cho các đặc sản địa phương.',
    descriptionEn:
      'FoodMap bridges quality-focused Vietnamese growers with urban consumers and corporate gifting channels, emphasizing origin storytelling, traceability, and local specialty brand building.',
    categorySlug: 'supply-chain-b2b',
    secondaryCategories: ['ai-data-traceability'],
    companyType: 'Startup Agritech',
    regions: ['TP.HCM & Đông Nam Bộ', 'Tây Nguyên & Lâm Đồng', 'ĐB Sông Cửu Long', 'Toàn quốc'],
    headquarters: 'TP.HCM',
    companySize: 'Mid-size (50–200)',
    foundedYear: 2018,
    officialUrl: 'https://foodmap.asia/',
    solutions: ['Thương mại điện tử nông sản', 'Phát triển thương hiệu đặc sản', 'Truy xuất vùng trồng', 'Phân phối quà tặng doanh nghiệp'],
    solutionsEn: ['Agri e-commerce marketplace', 'Specialty crop branding', 'Origin traceability', 'Corporate gifting & B2B'],
    targetSectors: ['Đặc sản vùng miền', 'Sản phẩm OCOP', 'Trái cây theo mùa', 'Cà phê & trà'],
    strengths: [
      'Thế mạnh truyền thông câu chuyện sản phẩm và xây dựng giá trị thương hiệu nông sản',
      'Tiếp cận đa kênh từ thương mại điện tử trực tiếp đến đơn hàng doanh nghiệp',
      'Gắn bó với nhiều hợp tác xã và nông hộ làm nông nghiệp tử tế trên cả nước',
    ],
    strengthsEn: [
      'Strong storytelling and branding capabilities elevating local specialty produce',
      'Omnichannel reach spanning direct-to-consumer e-commerce and B2B orders',
      'Collaborative network with specialty growers and cooperatives nationwide',
    ],
    cooperationOpportunity:
      'Phù hợp cho nhà vườn đặc sản, chủ cơ sở OCOP và farm chế biến sâu muốn mở rộng kênh bán lẻ online và xây dựng thương hiệu.',
    cooperationOpportunityEn:
      'Great fit for specialty growers and OCOP producers looking to expand online reach and strengthen brand identity.',
    transferReady: true,
    tags: ['FoodMap', 'E-commerce', 'OCOP', 'Specialty Produce', 'Branding'],
  }),
  buildAgritechCompany({
    id: 31,
    slug: 'techcoop',
    name: 'Techcoop',
    tagline: 'Nền tảng công nghệ & tài chính chuỗi cung ứng cho hợp tác xã nông nghiệp',
    taglineEn: 'Digital supply-chain and embedded agri-fintech platform for cooperatives',
    excerpt:
      'Hỗ trợ hợp tác xã và doanh nghiệp nông nghiệp số hóa hoạt động thu mua, cung ứng vật tư đầu vào và tiếp cận nguồn vốn lưu động theo chuỗi giá trị.',
    excerptEn:
      'Equips agricultural cooperatives and agribusinesses with procurement digitization, input supply, and value-chain working capital.',
    description:
      'Techcoop tập trung vào mắt xích hợp tác xã và doanh nghiệp vừa và nhỏ trong chuỗi nông sản Việt Nam. Bằng việc kết hợp phần mềm quản lý chuỗi cung ứng với các đối tác tài chính và bao tiêu đầu ra, nền tảng giúp tăng khả năng mở rộng quy mô của các vùng nguyên liệu.',
    descriptionEn:
      'Techcoop empowers cooperatives and agri-SMEs by pairing supply-chain digitization with input sourcing, buyer linkages, and embedded financing solutions designed around crop cycles.',
    categorySlug: 'supply-chain-b2b',
    secondaryCategories: ['ai-data-traceability'],
    companyType: 'Startup Agritech',
    regions: ['TP.HCM & Đông Nam Bộ', 'ĐB Sông Cửu Long', 'Tây Nguyên & Lâm Đồng', 'Toàn quốc'],
    headquarters: 'TP.HCM',
    companySize: 'Mid-size (50–200)',
    foundedYear: 2022,
    officialUrl: 'https://techcoop.com/',
    solutions: ['Tài chính chuỗi giá trị nông nghiệp', 'Quản trị hợp tác xã số', 'Cung ứng vật tư đầu vào', 'Kết nối bao tiêu xuất khẩu'],
    solutionsEn: ['Embedded agri-fintech', 'Digital cooperative management', 'Coordinated input sourcing', 'Export buyer linkage'],
    targetSectors: ['Hợp tác xã', 'Cà phê & hồ tiêu', 'Trái cây xuất khẩu', 'Lúa gạo'],
    strengths: [
      'Giải quyết đồng thời cả nút thắt vốn lưu động lẫn minh bạch dữ liệu chuỗi cung ứng',
      'Mô hình hợp tác linh hoạt với doanh nghiệp chế biến và xuất khẩu',
      'Đội ngũ sáng lập có nền tảng sâu về nông nghiệp và tài chính chuỗi',
    ],
    strengthsEn: [
      'Addresses working-capital gaps alongside supply-chain transparency',
      'Flexible partnerships spanning cooperatives, processors, and exporters',
      'Founding expertise combining Vietnamese agribusiness and supply-chain finance',
    ],
    cooperationOpportunity:
      'Phù hợp cho hợp tác xã và doanh nghiệp nông sản đang mở rộng vùng nguyên liệu cần giải pháp vốn lưu động và quản trị đơn hàng minh bạch.',
    cooperationOpportunityEn:
      'Well suited for scaling cooperatives and agri-SMEs seeking structured working capital and digital order tracking.',
    transferReady: true,
    featured: true,
    tags: ['Techcoop', 'Agri-Fintech', 'Cooperatives', 'Supply Chain', 'B2B'],
  }),
  buildAgritechCompany({
    id: 32,
    slug: 'mactech-vietnam',
    name: 'Mactech Việt Nam',
    tagline: 'Chuyên gia sản xuất máy sấy lạnh, sấy thăng hoa & sấy nhiệt nông sản',
    taglineEn: 'Vietnamese manufacturer of heat-pump, freeze, and thermal food dryers',
    excerpt:
      'Thiết kế và chế tạo đa dạng thiết bị sấy nông sản, dược liệu, hoa quả quy mô từ hộ gia đình đến nhà xưởng công nghiệp tiết kiệm điện năng.',
    excerptEn:
      'Designs and manufactures energy-efficient drying machines for fruits, herbs, and agricultural goods from small-batch to industrial scale.',
    description:
      'Mactech Việt Nam là đơn vị nội địa chuyên nghiên cứu và sản xuất máy sấy dân dụng lẫn công nghiệp: sấy nhiệt đối lưu, sấy lạnh giữ màu hương và sấy thăng hoa cao cấp. Thiết bị hỗ trợ nhà vườn và cơ sở OCOP kéo dài thời gian bảo quản, nâng cao giá trị chế biến sâu cho nông sản.',
    descriptionEn:
      'Mactech Vietnam engineers domestic and industrial drying systems—including convection, heat-pump cold drying, and freeze-drying units—helping growers and OCOP producers preserve color, aroma, and nutritional value.',
    categorySlug: 'post-harvest-coldchain',
    companyType: 'Giải pháp & Thiết bị',
    regions: ['Hà Nội & ĐB Sông Hồng', 'TP.HCM & Đông Nam Bộ', 'Toàn quốc'],
    headquarters: 'Hà Nội',
    companySize: 'Mid-size (50–200)',
    foundedYear: 2013,
    officialUrl: 'https://mactech.com.vn/',
    solutions: ['Máy sấy lạnh nông sản', 'Máy sấy thăng hoa dược liệu', 'Máy sấy nhiệt đối lưu', 'Tư vấn quy trình sấy OCOP'],
    solutionsEn: ['Heat-pump cold dryers', 'Freeze-drying machines', 'Convection thermal dryers', 'OCOP drying workflow support'],
    targetSectors: ['Dược liệu & trà hoa', 'Trái cây sấy', 'Sản phẩm OCOP', 'Thực phẩm chế biến'],
    strengths: [
      'Sản xuất trực tiếp trong nước giúp chủ động bảo hành, linh kiện và chi phí đầu tư',
      'Dải công suất đa dạng từ xưởng thử nghiệm nhỏ đến dây chuyền sản xuất lớn',
      'Tối ưu kiểm soát nhiệt độ và độ ẩm giúp giữ màu sắc, hoạt chất thảo dược',
    ],
    strengthsEn: [
      'Local manufacturing ensures responsive warranty, parts, and cost efficiency',
      'Broad capacity range from R&D pilot units to commercial factory lines',
      'Precise temperature and humidity controls preserving herbal active compounds',
    ],
    cooperationOpportunity:
      'Phù hợp cho nhà vườn thảo dược, cơ sở sản xuất trà hoa, trái cây sấy và dự án khởi nghiệp chế biến sâu.',
    cooperationOpportunityEn:
      'Ideal for herbal farms, dried-fruit makers, and startups launching value-added processing.',
    transferReady: true,
    tags: ['Mactech', 'Cold Drying', 'Freeze Drying', 'OCOP', 'Post-Harvest'],
  }),
  buildAgritechCompany({
    id: 33,
    slug: 'sunsay-vietnam',
    name: 'SUNSAY Việt Nam',
    tagline: 'Giải pháp máy sấy lạnh, máy sấy thăng hoa & thiết bị chế biến thực phẩm CNC',
    taglineEn: 'Cold-drying, freeze-drying, and food-processing engineering solutions',
    excerpt:
      'Cung cấp dây chuyền sấy lạnh, sấy thăng hoa, sấy vĩ ngang và thiết bị bảo quản nông sản giúp giảm thất thoát sau thu hoạch cho trang trại và nhà máy.',
    excerptEn:
      'Supplies cold-drying, freeze-drying, flatbed drying, and post-harvest equipment tailored for farms and food factories.',
    description:
      'SUNSAY Việt Nam chuyên thiết kế và lắp đặt hệ thống sấy, bảo quản và chế biến nông sản từ quy mô vừa đến công nghiệp. Doanh nghiệp phục vụ đa dạng mặt hàng như trái cây, rau củ, mắc ca, dược liệu, lúa gạo và thủy hải sản trên khắp Việt Nam.',
    descriptionEn:
      'SUNSAY Vietnam designs and installs commercial drying and preservation lines serving fruits, vegetables, macadamia, herbs, rice, and seafood processors nationwide.',
    categorySlug: 'post-harvest-coldchain',
    companyType: 'Giải pháp & Thiết bị',
    regions: ['Miền Trung', 'TP.HCM & Đông Nam Bộ', 'Tây Nguyên & Lâm Đồng', 'Toàn quốc'],
    headquarters: 'Đà Nẵng',
    companySize: 'Mid-size (50–200)',
    foundedYear: 2012,
    officialUrl: 'https://sunsay.vn/',
    solutions: ['Máy sấy lạnh inox công nghiệp', 'Hệ thống sấy thăng hoa', 'Máy sấy vĩ ngang nông sản', 'Thiết kế dây chuyền chế biến'],
    solutionsEn: ['Stainless steel cold dryers', 'Industrial freeze dryers', 'Flatbed grain & nut dryers', 'Turnkey processing lines'],
    targetSectors: ['Nông sản sấy', 'Mắc ca & hạt', 'Dược liệu', 'Hợp tác xã chế biến'],
    strengths: [
      'Thiết kế thân vỏ inox chuẩn vệ sinh an toàn thực phẩm, độ bền cao',
      'Hỗ trợ tư vấn, chạy thử mẫu sản phẩm và chuyển giao quy trình vận hành',
      'Đáp ứng linh hoạt từ sấy lát trái cây giữ màu đến sấy hạt nông sản sản lượng lớn',
    ],
    strengthsEn: [
      'Food-grade stainless-steel fabrication designed for hygiene and durability',
      'Includes sample drying trials and hands-on operator commissioning',
      'Versatile lineup covering delicate fruit slices and bulk nut or grain drying',
    ],
    cooperationOpportunity:
      'Phù hợp cho hợp tác xã và xưởng nông sản khu vực miền Trung, Tây Nguyên và cả nước muốn đầu tư thiết bị chế biến sâu.',
    cooperationOpportunityEn:
      'Suitable for cooperatives and processors investing in commercial drying and value-added preservation lines.',
    transferReady: true,
    tags: ['SUNSAY', 'Da Nang', 'Cold Dryer', 'Freeze Dryer', 'Post-Harvest'],
  }),
  buildAgritechCompany({
    id: 34,
    slug: 'aba-cooltrans',
    name: 'ABA Cooltrans',
    tagline: 'Đơn vị dẫn đầu logistics chuỗi cung ứng lạnh tích hợp tại Việt Nam',
    taglineEn: 'Leading integrated cold-chain logistics provider in Vietnam',
    excerpt:
      'Vận hành hệ thống kho lạnh và đội xe tải lạnh chuyên dụng, giúp bảo toàn chất lượng nông sản tươi sống, trái cây và thực phẩm trong suốt hành trình phân phối.',
    excerptEn:
      'Operates temperature-controlled warehouses and refrigerated fleets preserving fresh produce and perishable foods across Vietnam.',
    description:
      'ABA Cooltrans cung cấp giải pháp chuỗi cung ứng lạnh khép kín (End-to-End Cold Chain) bao gồm vận tải lạnh liên tỉnh, phân phối nội đô kiểm soát nhiệt độ và kho lạnh quản lý bằng hệ thống WMS/TMS hiện đại, phục vụ siêu thị, nhà hàng và doanh nghiệp xuất khẩu nông sản.',
    descriptionEn:
      'ABA Cooltrans delivers end-to-end cold-chain logistics—including interprovincial reefer transport, urban cold delivery, and WMS/TMS-managed cold storage—supporting retailers, F&B brands, and agricultural exporters.',
    categorySlug: 'post-harvest-coldchain',
    secondaryCategories: ['supply-chain-b2b'],
    companyType: 'Giải pháp & Thiết bị',
    regions: ['TP.HCM & Đông Nam Bộ', 'Hà Nội & ĐB Sông Hồng', 'ĐB Sông Cửu Long', 'Toàn quốc'],
    headquarters: 'TP.HCM',
    companySize: 'Large (200+)',
    foundedYear: 2008,
    officialUrl: 'https://aba.com.vn/',
    solutions: ['Vận tải xe lạnh liên tỉnh', 'Hệ thống kho lạnh chuẩn hóa', 'Phân phối hàng tươi nội đô', 'Giám sát nhiệt độ hành trình'],
    solutionsEn: ['Interprovincial reefer trucking', 'Standardized cold storage', 'Urban chilled distribution', 'In-transit temperature tracking'],
    targetSectors: ['Nông sản tươi sống', 'Siêu thị & F&B', 'Thủy sản & thịt', 'Xuất khẩu lạnh'],
    strengths: [
      'Năng lực kiểm soát nhiệt độ ổn định xuyên suốt trục Bắc – Nam',
      'Quy trình quản lý kho và vận tải số hóa đáp ứng tiêu chuẩn khách hàng lớn',
      'Giúp giảm đáng kể tỷ lệ hư hao sau thu hoạch cho nông sản giá trị cao',
    ],
    strengthsEn: [
      'Consistent cold-chain integrity along Vietnam’s North–South corridor',
      'Digitized WMS/TMS operations meeting enterprise food-safety audits',
      'Helps substantially curb spoilage for high-value perishable crops',
    ],
    cooperationOpportunity:
      'Phù hợp cho doanh nghiệp nông sản, hợp tác xã lớn và đơn vị xuất khẩu cần đối tác vận tải và lưu kho lạnh chuyên nghiệp.',
    cooperationOpportunityEn:
      'Best suited for agribusinesses, large cooperatives, and exporters requiring dependable cold storage and refrigerated transit.',
    transferReady: true,
    tags: ['ABA Cooltrans', 'Cold Chain', 'Logistics', 'Post-Harvest', 'Reefer'],
  }),
  buildAgritechCompany({
    id: 35,
    slug: 'tep-bac',
    name: 'Tép Bạc',
    tagline: 'Hệ sinh thái số hóa & thiết bị IoT tiên phong cho ngành thủy sản Việt Nam',
    taglineEn: 'Leading digital ecosystem and IoT platform for Vietnamese aquaculture',
    excerpt:
      'Kết hợp cổng thông tin chuyên ngành thủy sản, phần mềm quản lý ao nuôi Farmext và thiết bị quan trắc môi trường nước tự động (Envisor) cho người nuôi tôm cá.',
    excerptEn:
      'Combines a specialized aquaculture knowledge portal, Farmext farm-management software, and automated Envisor water-quality IoT hardware.',
    description:
      'Tép Bạc là một trong những nền tảng AquaTech nổi bật nhất tại Việt Nam. Bên cạnh cộng đồng tri thức kỹ thuật nuôi trồng thủy sản đông đảo, công ty phát triển giải pháp Farmext (nhật ký điện tử, tính toán chi phí/lãi lỗ ao nuôi) và thiết bị IoT tự động theo dõi pH, oxy hòa tan, nhiệt độ.',
    descriptionEn:
      'Tep Bac is a flagship Vietnamese aquatech platform uniting a widely read aquaculture technical portal with Farmext digital pond management and Envisor IoT water-quality sensors monitoring pH, dissolved oxygen, and temperature.',
    categorySlug: 'aquatech-livestock-tech',
    secondaryCategories: ['iot-smart-farming', 'ai-data-traceability'],
    companyType: 'Startup Agritech',
    regions: ['TP.HCM & Đông Nam Bộ', 'ĐB Sông Cửu Long', 'Miền Trung', 'Toàn quốc'],
    headquarters: 'TP.HCM',
    companySize: 'Mid-size (50–200)',
    foundedYear: 2012,
    officialUrl: 'https://tepbac.com/',
    solutions: ['Phần mềm quản lý ao Farmext', 'Thiết bị đo nước IoT Envisor', 'Thương mại điện tử vật tư thủy sản', 'Cổng tri thức kỹ thuật'],
    solutionsEn: ['Farmext pond management app', 'Envisor IoT water sensors', 'Aquaculture input marketplace', 'Technical knowledge hub'],
    targetSectors: ['Nuôi tôm công nghệ cao', 'Cá tra & cá biển', 'Đại lý vật tư thủy sản'],
    strengths: [
      'Kết hợp chặt chẽ cộng đồng chuyên môn sâu với sản phẩm công nghệ thực tiễn',
      'Giao diện đơn giản giúp chủ ao dễ cập nhật nhật ký và phát hiện sớm rủi ro môi trường nước',
      'Số hóa dữ liệu chi phí giúp người nuôi kiểm soát hiệu quả từng vụ nuôi',
    ],
    strengthsEn: [
      'Combines a trusted technical community with practical aquaculture software and hardware',
      'Easy-to-use alerts for early detection of critical water-quality shifts',
      'Tracks pond costs and feed metrics across each farming cycle',
    ],
    cooperationOpportunity:
      'Phù hợp cho hộ nuôi tôm cá, trang trại thủy sản CNC và doanh nghiệp vật tư muốn chuyển đổi số quản lý ao nuôi.',
    cooperationOpportunityEn:
      'Ideal for shrimp and fish farms adopting digital pond monitoring and cost-tracking tools.',
    transferReady: true,
    featured: true,
    tags: ['Tep Bac', 'AquaTech', 'Farmext', 'Shrimp', 'IoT Water Sensor'],
  }),
  buildAgritechCompany({
    id: 36,
    slug: 'viet-uc-group',
    name: 'Tập đoàn Việt Úc',
    tagline: 'Doanh nghiệp tiên phong chuỗi giá trị tôm công nghệ cao khép kín tại Việt Nam',
    taglineEn: 'Pioneer in closed-loop high-tech shrimp breeding and farming in Vietnam',
    excerpt:
      'Đầu tư nghiên cứu di truyền tôm bố mẹ, sản xuất tôm giống chất lượng cao và mô hình nuôi tôm siêu thâm canh trong nhà kính bảo vệ môi trường.',
    excerptEn:
      'Invests in selective shrimp genetics, high-health hatcheries, and biosecure greenhouse intensive shrimp farming.',
    description:
      'Tập đoàn Việt Úc đóng vai trò quan trọng trong việc ứng dụng công nghệ cao cho ngành tôm Việt Nam, với các khu phức hợp sản xuất giống và khu nuôi tôm thương phẩm công nghệ cao tại Bạc Liêu, Bình Thuận và nhiều tỉnh ven biển. Doanh nghiệp chú trọng an toàn sinh học và truy xuất nguồn gốc toàn chuỗi.',
    descriptionEn:
      'Viet Uc Group advances high-tech Vietnamese shrimp aquaculture through genetics R&D, biosecure hatcheries, and greenhouse commercial farms in Bac Lieu and coastal provinces, prioritizing sustainability and end-to-end traceability.',
    categorySlug: 'aquatech-livestock-tech',
    secondaryCategories: ['biotech-seeds-inputs', 'high-tech-farm-producers'],
    companyType: 'Tập đoàn Nông nghiệp CNC',
    regions: ['ĐB Sông Cửu Long', 'Miền Trung', 'Toàn quốc'],
    headquarters: 'Bạc Liêu',
    companySize: 'Large (200+)',
    foundedYear: 2001,
    officialUrl: 'https://vietuc.com/',
    solutions: ['Di truyền & chọn giống tôm', 'Tôm giống an toàn sinh học', 'Nuôi tôm siêu thâm canh nhà kính', 'Truy xuất nguồn gốc chuỗi tôm'],
    solutionsEn: ['Selective shrimp genetics', 'Biosecure shrimp hatcheries', 'Greenhouse intensive farming', 'Full-chain traceability'],
    targetSectors: ['Ngành tôm', 'Thủy sản xuất khẩu', 'Trang trại ven biển'],
    strengths: [
      'Đầu tư bài bản vào công nghệ chọn giống và kiểm soát mầm bệnh',
      'Mô hình nhà kính nuôi tôm giúp ổn định môi trường và giảm rủi ro thời tiết',
      'Định hướng chuẩn hóa chuỗi giá trị tôm Việt nâng cao sức cạnh tranh xuất khẩu',
    ],
    strengthsEn: [
      'Strong investment in genetics R&D and biosecurity pathogen control',
      'Protected greenhouse culture stabilizing water conditions against weather swings',
      'Integrated value-chain governance supporting export competitiveness',
    ],
    cooperationOpportunity:
      'Phù hợp cho trang trại nuôi tôm và đối tác thủy sản tìm hiểu nguồn tôm giống sạch bệnh và mô hình nuôi an toàn sinh học.',
    cooperationOpportunityEn:
      'Relevant for shrimp farms and aquaculture partners seeking biosecure post-larvae and modern farming benchmarks.',
    transferReady: true,
    tags: ['Viet Uc', 'AquaTech', 'Shrimp Genetics', 'Bac Lieu', 'High-Tech Aquaculture'],
  }),
];
