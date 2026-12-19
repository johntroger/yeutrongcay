import { AgritechCompany } from '../../types/agritech.ts';
import { buildAgritechCompany } from './companyBuilder.ts';

export const batch1HighTechFarmsAndIoT: AgritechCompany[] = [
  buildAgritechCompany({
    id: 1,
    slug: 'th-group',
    name: 'TH Group',
    tagline: 'Tập đoàn tiên phong mô hình chăn nuôi & nông nghiệp công nghệ cao khép kín',
    taglineEn: 'Pioneer in closed-loop high-tech dairy farming and sustainable agriculture',
    excerpt:
      'Ứng dụng quy trình quản trị đàn bò, trồng thức ăn chăn nuôi và chế biến sữa công nghệ cao theo chuỗi khép kín từ đồng cỏ đến bàn ăn.',
    excerptEn:
      'Operates a vertically integrated high-tech dairy, feed crop cultivation, and food processing ecosystem from pasture to table.',
    description:
      'TH Group được biết đến với hệ thống trang trại bò sữa tập trung ứng dụng công nghệ cao tại Nghệ An và nhiều tỉnh thành. Doanh nghiệp kết hợp công nghệ quản lý đàn, tự động hóa vắt sữa, trồng trọt hữu cơ và sản xuất đồ uống, dược liệu theo tiêu chuẩn kiểm soát chất lượng nghiêm ngặt.',
    descriptionEn:
      'TH Group operates large-scale high-tech dairy farms in Nghe An and across Vietnam, integrating herd-management telemetry, automated milking, organic crop cultivation, and beverage and herbal processing under strict quality control.',
    categorySlug: 'high-tech-farm-producers',
    secondaryCategories: ['post-harvest-coldchain', 'biotech-seeds-inputs'],
    companyType: 'Tập đoàn Nông nghiệp CNC',
    regions: ['Miền Trung', 'Hà Nội & ĐB Sông Hồng', 'Toàn quốc'],
    headquarters: 'Nghệ An',
    companySize: 'Large (200+)',
    foundedYear: 2009,
    officialUrl: 'https://www.thgroupglobal.com/',
    solutions: ['Chăn nuôi bò sữa CNC', 'Trồng trọt & thức ăn hữu cơ', 'Chế biến sữa & đồ uống', 'Chuỗi cung ứng khép kín'],
    solutionsEn: ['High-tech dairy farming', 'Organic feed cultivation', 'Dairy & beverage processing', 'Closed-loop supply chain'],
    targetSectors: ['Sữa tươi', 'Thực phẩm sạch', 'Dược liệu', 'Nông nghiệp hữu cơ'],
    strengths: [
      'Mô hình chuỗi giá trị khép kín từ nguyên liệu thô đến phân phối bán lẻ',
      'Ứng dụng công nghệ quản lý đàn và tự động hóa từ Israel và châu Âu',
      'Định hướng kinh tế tuần hoàn và phát triển bền vững',
    ],
    strengthsEn: [
      'Vertically integrated value chain from raw inputs to retail distribution',
      'Adoption of dairy automation and herd analytics technologies from Israel and Europe',
      'Commitment to circular agriculture and sustainability standards',
    ],
    cooperationOpportunity:
      'Mô hình tham khảo điển hình về nông nghiệp tuần hoàn và quản trị trang trại quy mô lớn; có chương trình hợp tác vùng nguyên liệu và phân phối.',
    cooperationOpportunityEn:
      'Reference benchmark for circular agriculture and large-scale farm management with raw-material sourcing and distribution partnerships.',
    transferReady: false,
    featured: true,
    tags: ['TH True Milk', 'Dairy', 'High-Tech Farm', 'Circular Agriculture', 'Nghe An'],
  }),
  buildAgritechCompany({
    id: 2,
    slug: 'loc-troi-group',
    name: 'Tập đoàn Lộc Trời',
    tagline: 'Hệ sinh thái dịch vụ nông nghiệp & chuỗi giá trị lúa gạo hàng đầu Việt Nam',
    taglineEn: 'Integrated agricultural services ecosystem and leading rice value chain',
    excerpt:
      'Cung cấp trọn gói từ giống cây trồng, vật tư sinh học, lực lượng kỹ sư nông nghiệp đến thu mua, chế biến và xuất khẩu gạo theo tiêu chuẩn SRP.',
    excerptEn:
      'Delivers end-to-end rice value chain services spanning seeds, crop protection, agronomy advisory, procurement, milling, and SRP-aligned export.',
    description:
      'Khởi nguồn từ lĩnh vực bảo vệ thực vật tại An Giang, Tập đoàn Lộc Trời đã mở rộng thành tập đoàn dịch vụ nông nghiệp toàn diện. Doanh nghiệp phối hợp cùng hợp tác xã và nông dân vùng ĐBSCL triển khai canh tác bền vững, truy xuất nguồn gốc và cơ giới hóa đồng bộ.',
    descriptionEn:
      'Founded in An Giang, Loc Troi Group evolved from crop protection into a full-service agricultural group partnering with Mekong Delta cooperatives on sustainable rice cultivation, mechanization, traceability, and export processing.',
    categorySlug: 'high-tech-farm-producers',
    secondaryCategories: ['biotech-seeds-inputs', 'drone-agri-robotics'],
    companyType: 'Tập đoàn Nông nghiệp CNC',
    regions: ['ĐB Sông Cửu Long', 'Toàn quốc'],
    headquarters: 'An Giang',
    companySize: 'Large (200+)',
    foundedYear: 1993,
    officialUrl: 'https://loctroi.vn/',
    solutions: ['Dịch vụ nông nghiệp trọn gói', 'Giống lúa & vật tư sinh học', 'Cơ giới hóa & Drone', 'Thu mua & xuất khẩu gạo'],
    solutionsEn: ['End-to-end agronomy services', 'Rice seeds & bio-inputs', 'Mechanization & agri-drones', 'Rice procurement & export'],
    targetSectors: ['Lúa gạo', 'Cây ăn trái', 'Hợp tác xã', 'Xuất khẩu'],
    strengths: [
      'Mạng lưới kỹ sư nông nghiệp đồng hành trực tiếp với nông dân tại ruộng',
      'Hệ thống nhà máy xay xát, sấy và chế biến gạo quy mô lớn tại ĐBSCL',
      'Thúc đẩy canh tác lúa bền vững hướng tới tiêu chuẩn quốc tế',
    ],
    strengthsEn: [
      'Extensive field-agronomist network supporting farmers throughout crop cycles',
      'Large-scale drying, milling, and rice processing infrastructure in the Mekong Delta',
      'Strong focus on sustainable rice cultivation aligned with export standards',
    ],
    cooperationOpportunity:
      'Phù hợp cho hợp tác xã và vùng trồng lúa liên kết chuỗi bao tiêu, tư vấn kỹ thuật và tiếp cận vật tư đầu vào đồng bộ.',
    cooperationOpportunityEn:
      'Well suited for rice cooperatives seeking contract-farming linkage, technical advisory, and coordinated agricultural inputs.',
    transferReady: true,
    featured: true,
    tags: ['Loc Troi', 'Rice', 'Mekong Delta', 'SRP', 'Agri Services'],
  }),
  buildAgritechCompany({
    id: 3,
    slug: 'dalat-hasfarm',
    name: 'Dalat Hasfarm',
    tagline: 'Doanh nghiệp tiên phong trồng hoa công nghệ cao & giải pháp sinh học tại Việt Nam',
    taglineEn: 'Pioneer in high-tech floriculture and biological crop protection in Vietnam',
    excerpt:
      'Vận hành hệ thống nhà kính hiện đại tại Lâm Đồng, tiên phong ứng dụng côn trùng có ích (Bio-Pro) để giảm phụ thuộc thuốc bảo vệ thực vật hóa học.',
    excerptEn:
      'Operates modern greenhouse farms in Lam Dong and pioneered Bio-Pro beneficial-insect programs to reduce chemical pesticide use.',
    description:
      'Được thành lập tại Đà Lạt, Dalat Hasfarm là đơn vị đi đầu trong sản xuất hoa cắt cành, hoa chậu và cây giống công nghệ cao tại Đông Nam Á. Ngoài chuỗi sản xuất và phân phối, doanh nghiệp còn nghiên cứu và thương mại hóa giải pháp sinh học kiểm soát sâu bệnh (Bio-Pro) phục vụ nông nghiệp bền vững.',
    descriptionEn:
      'Established in Da Lat, Dalat Hasfarm is a leading high-tech producer of cut flowers, potted plants, and young plants in Southeast Asia, while advancing Bio-Pro biological pest control solutions for sustainable farming.',
    categorySlug: 'high-tech-farm-producers',
    secondaryCategories: ['greenhouse-hydroponics', 'biotech-seeds-inputs'],
    companyType: 'Đa quốc gia tại VN',
    regions: ['Tây Nguyên & Lâm Đồng', 'TP.HCM & Đông Nam Bộ', 'Hà Nội & ĐB Sông Hồng', 'Toàn quốc'],
    headquarters: 'Đà Lạt, Lâm Đồng',
    companySize: 'Large (200+)',
    foundedYear: 1994,
    officialUrl: 'https://www.dalathasfarm.com/',
    solutions: ['Nhà kính trồng hoa CNC', 'Cây giống sạch bệnh', 'Kiểm soát sinh học Bio-Pro', 'Chuỗi lạnh hoa tươi'],
    solutionsEn: ['High-tech flower greenhouses', 'Disease-free planting material', 'Bio-Pro biological control', 'Cold-chain floriculture'],
    targetSectors: ['Hoa tươi', 'Cây cảnh', 'Nhà vườn CNC', 'Xuất khẩu'],
    strengths: [
      'Kinh nghiệm lâu năm vận hành nhà kính công nghệ cao tại khí hậu cao nguyên',
      'Tiên phong ứng dụng thiên địch và vi sinh trong phòng trừ dịch hại tổng hợp (IPM)',
      'Hệ thống phân phối chuyên nghiệp trong nước và xuất khẩu sang nhiều thị trường',
    ],
    strengthsEn: [
      'Longstanding operational expertise in high-altitude precision greenhouse farming',
      'Pioneer in integrated pest management (IPM) using beneficial insects and microbes',
      'Established domestic retail and regional export cold-chain logistics',
    ],
    cooperationOpportunity:
      'Nhà vườn trồng hoa và rau màu có thể tìm hiểu giải pháp thiên địch sinh học Bio-Pro và tham khảo quy trình quản lý nhà kính chuẩn hóa.',
    cooperationOpportunityEn:
      'Flower and vegetable growers can explore Bio-Pro biological pest control and benchmark standardized greenhouse operations.',
    transferReady: true,
    featured: true,
    tags: ['Dalat Hasfarm', 'Greenhouse', 'Floriculture', 'Bio-Pro', 'IPM', 'Da Lat'],
  }),
  buildAgritechCompany({
    id: 4,
    slug: 'wineco',
    name: 'WinEco',
    tagline: 'Hệ thống nông trại rau củ quả sạch công nghệ cao thuộc Masan Group',
    taglineEn: 'High-tech clean produce farm network under Masan Group',
    excerpt:
      'Phát triển mạng lưới nông trại nhà màng và cánh đồng mở theo tiêu chuẩn VietGAP, GlobalGAP, cung ứng rau quả tươi cho chuỗi bán lẻ toàn quốc.',
    excerptEn:
      'Develops greenhouse and open-field farms aligned with VietGAP and GlobalGAP standards to supply fresh produce to nationwide retail.',
    description:
      'WinEco tập trung vào sản xuất nông sản sạch quy mô công nghiệp, ứng dụng công nghệ nhà kính, tưới nhỏ giọt và giống cây trồng chọn lọc. Nông sản được kiểm soát dư lượng và phân phối nhanh qua hệ thống chuỗi cung ứng hiện đại để giữ độ tươi ngon khi đến tay người tiêu dùng.',
    descriptionEn:
      'WinEco focuses on industrial-scale clean produce farming using greenhouse infrastructure, drip irrigation, and selected cultivars, delivering quality-tested vegetables and fruits through modern retail supply chains.',
    categorySlug: 'high-tech-farm-producers',
    secondaryCategories: ['greenhouse-hydroponics', 'post-harvest-coldchain'],
    companyType: 'Tập đoàn Nông nghiệp CNC',
    regions: ['Hà Nội & ĐB Sông Hồng', 'Tây Nguyên & Lâm Đồng', 'TP.HCM & Đông Nam Bộ', 'Toàn quốc'],
    headquarters: 'Hà Nội',
    companySize: 'Large (200+)',
    foundedYear: 2015,
    parentGroup: 'Masan Group',
    officialUrl: 'https://wineco.vn/',
    solutions: ['Nông trại nhà màng VietGAP', 'Canh tác rau thủy canh', 'Tưới nhỏ giọt tự động', 'Kiểm soát dư lượng đầu ra'],
    solutionsEn: ['VietGAP greenhouse farms', 'Hydroponic leafy greens', 'Automated drip irrigation', 'Residue-tested distribution'],
    targetSectors: ['Rau ăn lá', 'Củ quả sạch', 'Bán lẻ hiện đại'],
    strengths: [
      'Liên kết trực tiếp với hệ thống phân phối bán lẻ quy mô toàn quốc',
      'Quy trình chuẩn hóa từ khâu xử lý đất, chọn giống đến sơ chế đóng gói',
      'Quỹ đất nông nghiệp phân bổ tại nhiều vùng khí hậu đặc trưng',
    ],
    strengthsEn: [
      'Direct integration with a nationwide modern retail distribution network',
      'Standardized SOPs from soil preparation and seeding through packhouse handling',
      'Diversified farm footprint across multiple Vietnamese climate zones',
    ],
    cooperationOpportunity:
      'Phù hợp cho hợp tác xã và nông hộ đạt chuẩn VietGAP tìm hiểu cơ hội liên kết sản xuất và cung ứng nông sản sạch.',
    cooperationOpportunityEn:
      'Relevant for VietGAP-certified farms and cooperatives exploring clean produce supply partnerships.',
    transferReady: false,
    featured: true,
    tags: ['WinEco', 'Masan', 'VietGAP', 'GlobalGAP', 'Clean Produce'],
  }),
  buildAgritechCompany({
    id: 5,
    slug: 'the-pan-group',
    name: 'The PAN Group',
    tagline: 'Tập đoàn nông nghiệp & thực phẩm tích hợp hướng tới phát triển bền vững',
    taglineEn: 'Integrated agriculture and food group committed to sustainable value chains',
    excerpt:
      'Sở hữu hệ sinh thái doanh nghiệp thành viên mạnh về giống cây trồng (Vinaseed), bảo vệ thực vật, thủy sản, hạt và thực phẩm chế biến.',
    excerptEn:
      'Leads a diversified portfolio of subsidiaries spanning seeds (Vinaseed), crop care, aquaculture, nuts, and packaged foods.',
    description:
      'The PAN Group đầu tư và vận hành chuỗi giá trị khép kín "Farm – Food – Family" với nhiều công ty đầu ngành tại Việt Nam. Tập đoàn đẩy mạnh ứng dụng nghiên cứu giống, canh tác giảm phát thải, truy xuất nguồn gốc và quản trị ESG trong sản xuất nông nghiệp.',
    descriptionEn:
      'The PAN Group runs an integrated "Farm – Food – Family" platform uniting leading Vietnamese agribusinesses. It prioritizes R&D in plant breeding, lower-emission farming, traceability, and ESG-aligned agricultural governance.',
    categorySlug: 'high-tech-farm-producers',
    secondaryCategories: ['biotech-seeds-inputs', 'aquatech-livestock-tech'],
    companyType: 'Tập đoàn Nông nghiệp CNC',
    regions: ['Hà Nội & ĐB Sông Hồng', 'TP.HCM & Đông Nam Bộ', 'ĐB Sông Cửu Long', 'Toàn quốc'],
    headquarters: 'TP.HCM',
    companySize: 'Large (200+)',
    foundedYear: 1998,
    officialUrl: 'https://thepangroup.vn/',
    solutions: ['Giống cây trồng R&D', 'Chuỗi nông nghiệp bền vững', 'Chế biến thực phẩm & hạt', 'Xuất khẩu thủy sản'],
    solutionsEn: ['R&D plant breeding', 'Sustainable agri-value chains', 'Food & nut processing', 'Aquaculture exports'],
    targetSectors: ['Lúa gạo', 'Thủy sản', 'Hạt điều & mắc ca', 'Thực phẩm đóng gói'],
    strengths: [
      'Hệ sinh thái đa ngành kết nối từ đầu vào giống đến thành phẩm tiêu dùng',
      'Năng lực R&D mạnh thông qua các đơn vị thành viên như Vinaseed',
      'Định hướng báo cáo phát triển bền vững và tiêu chuẩn xuất khẩu quốc tế',
    ],
    strengthsEn: [
      'Multi-sector portfolio connecting agricultural inputs to consumer packaged goods',
      'Strong breeding and R&D capabilities via subsidiaries including Vinaseed',
      'Structured sustainability reporting and international export compliance',
    ],
    cooperationOpportunity:
      'Điểm kết nối phù hợp cho doanh nghiệp nông nghiệp, tổ chức nghiên cứu và hợp tác xã quan tâm đến chuỗi giá trị đạt chuẩn xuất khẩu.',
    cooperationOpportunityEn:
      'Key anchor partner for agribusinesses, research bodies, and cooperatives building export-ready sustainable supply chains.',
    transferReady: false,
    featured: true,
    tags: ['PAN Group', 'ESG', 'Seeds', 'Food', 'Sustainable Agriculture'],
  }),
  buildAgritechCompany({
    id: 6,
    slug: 'nafoods-group',
    name: 'Nafoods Group',
    tagline: 'Doanh nghiệp tiên phong chuỗi giá trị chanh leo & trái cây chế biến CNC',
    taglineEn: 'Leading integrated passion fruit and high-tech processed fruit value chain',
    excerpt:
      'Số hóa vùng trồng cây ăn trái, sản xuất giống chanh leo sạch bệnh và chế biến nước ép cô đặc, trái cây sấy, IQF phục vụ xuất khẩu.',
    excerptEn:
      'Digitizes fruit growing regions, produces disease-free passion fruit seedlings, and processes juice concentrates, dried fruits, and IQF products for export.',
    description:
      'Nafoods Group xây dựng mô hình khép kín từ viện nghiên cứu giống cây ăn quả, liên kết vùng trồng với nông hộ đến hệ thống nhà máy chế biến hiện đại tại Nghệ An, Tây Nguyên và ĐBSCL. Doanh nghiệp ứng dụng số hóa nhật ký vùng trồng để đáp ứng yêu cầu truy xuất của thị trường quốc tế.',
    descriptionEn:
      'Nafoods Group integrates fruit breeding nurseries, grower network management, and modern processing plants across Nghe An, the Central Highlands, and the Mekong Delta, using digital farm logs to meet international traceability requirements.',
    categorySlug: 'high-tech-farm-producers',
    secondaryCategories: ['post-harvest-coldchain', 'biotech-seeds-inputs'],
    companyType: 'Tập đoàn Nông nghiệp CNC',
    regions: ['Miền Trung', 'Tây Nguyên & Lâm Đồng', 'ĐB Sông Cửu Long', 'Toàn quốc'],
    headquarters: 'Nghệ An',
    companySize: 'Large (200+)',
    foundedYear: 1995,
    officialUrl: 'https://www.nafoods.com/',
    solutions: ['Giống chanh leo CNC', 'Nước ép cô đặc & puree', 'Trái cây sấy & cấp đông IQF', 'Quản trị vùng trồng số'],
    solutionsEn: ['High-tech passion fruit seedlings', 'Juice concentrates & purees', 'Dried & IQF frozen fruits', 'Digital farm-zone management'],
    targetSectors: ['Chanh leo', 'Xoài', 'Thanh long', 'Trái cây xuất khẩu'],
    strengths: [
      'Làm chủ nguồn giống cây ăn trái sạch bệnh trong nhà màng',
      'Mạng lưới nhà máy chế biến đa vùng nguyên liệu giúp tối ưu hậu thu hoạch',
      'Kinh nghiệm xuất khẩu sản phẩm trái cây chế biến sang nhiều thị trường khó tính',
    ],
    strengthsEn: [
      'In-house production of clean, disease-free fruit seedlings under protected cultivation',
      'Multi-region processing footprint minimizing post-harvest transport losses',
      'Proven export compliance for processed fruit ingredients worldwide',
    ],
    cooperationOpportunity:
      'Phù hợp cho nhà vườn và hợp tác xã trồng chanh leo, cây ăn trái muốn tiếp cận giống chuẩn và liên kết tiêu thụ đầu ra.',
    cooperationOpportunityEn:
      'Suitable for passion fruit and tropical fruit growers seeking certified seedlings and export-oriented off-take links.',
    transferReady: true,
    tags: ['Nafoods', 'Passion Fruit', 'IQF', 'Fruit Processing', 'Export'],
  }),
  buildAgritechCompany({
    id: 7,
    slug: 'mimosatek',
    name: 'MimosaTEK',
    tagline: 'Nền tảng IoT nông nghiệp chính xác & tưới tiêu thông minh Made in Vietnam',
    taglineEn: 'Made-in-Vietnam precision agriculture IoT and smart irrigation platform',
    excerpt:
      'Cung cấp bộ thiết bị cảm biến độ ẩm đất, thời tiết, bộ điều khiển tưới châm phân tự động và phần mềm quản lý nông trại dựa trên dữ liệu thời gian thực.',
    excerptEn:
      'Delivers soil-moisture and climate sensors, automated fertigation controllers, and real-time cloud farm-management software.',
    description:
      'MimosaTEK là một trong những startup Agritech tiên phong tại Việt Nam chuyên phát triển giải pháp IoT và nông nghiệp chính xác (Precision Farming). Hệ thống hỗ trợ nhà vườn tại Lâm Đồng, Tây Nguyên và các tỉnh theo dõi vi khí hậu, tối ưu lượng nước và phân bón trực tiếp trên điện thoại.',
    descriptionEn:
      'MimosaTEK is a pioneering Vietnamese agritech startup specializing in IoT-enabled precision farming. Its hardware and cloud analytics help growers monitor microclimates and optimize water and fertilizer scheduling from mobile devices.',
    categorySlug: 'iot-smart-farming',
    secondaryCategories: ['greenhouse-hydroponics', 'ai-data-traceability'],
    companyType: 'Startup Agritech',
    regions: ['TP.HCM & Đông Nam Bộ', 'Tây Nguyên & Lâm Đồng', 'ĐB Sông Cửu Long', 'Toàn quốc'],
    headquarters: 'TP.HCM',
    companySize: 'Startup / SME (< 50)',
    foundedYear: 2014,
    officialUrl: 'https://www.mimosatek.com/',
    solutions: ['Cảm biến đất & vi khí hậu', 'Điều khiển tưới châm phân', 'Giám sát nhà màng từ xa', 'Nhật ký canh tác số'],
    solutionsEn: ['Soil & microclimate sensors', 'Automated fertigation control', 'Remote greenhouse monitoring', 'Digital crop logs'],
    targetSectors: ['Dưa lưới', 'Cà phê', 'Sầu riêng', 'Rau hoa nhà màng'],
    strengths: [
      'Thiết bị phần cứng và phần mềm thiết kế tối ưu cho điều kiện khí hậu Việt Nam',
      'Kinh nghiệm triển khai thực tế trên nhiều mô hình nhà màng và cây lâu năm',
      'Giao diện thân thiện giúp chủ vườn dễ vận hành và theo dõi cảnh báo',
    ],
    strengthsEn: [
      'Hardware and software engineered specifically for Vietnamese farm conditions',
      'Field deployment experience across greenhouses and perennial orchards',
      'Intuitive mobile interface for monitoring schedules and field alerts',
    ],
    cooperationOpportunity:
      'Phù hợp cho trang trại nhà màng, vườn cây ăn trái và hợp tác xã muốn chuyển đổi sang tưới châm phân tự động theo dữ liệu cảm biến.',
    cooperationOpportunityEn:
      'Ideal for greenhouse farms, orchards, and cooperatives adopting sensor-guided precision irrigation and fertigation.',
    transferReady: true,
    featured: true,
    tags: ['MimosaTEK', 'IoT', 'Smart Irrigation', 'Fertigation', 'Precision Farming'],
  }),
  buildAgritechCompany({
    id: 8,
    slug: 'nextfarm',
    name: 'NextFarm',
    tagline: 'Hệ sinh thái phần mềm quản trị nông trại & thiết bị IoT thông minh',
    taglineEn: 'Smart farm management software and agricultural IoT ecosystem',
    excerpt:
      'Tích hợp châm phân dinh dưỡng tự động, cảm biến môi trường, nhật ký sản xuất điện tử và phân tích dữ liệu phục vụ chuyển đổi số nông nghiệp.',
    excerptEn:
      'Combines automated fertigation hardware, environmental sensors, digital production logs, and analytics for farm digitization.',
    description:
      'NextFarm phát triển bộ giải pháp chuyển đổi số toàn diện cho trang trại, hợp tác xã và doanh nghiệp nông nghiệp tại Việt Nam. Sản phẩm bao gồm bộ điều khiển tưới thông minh NextFarm Fertigation, hệ thống giám sát nhà kính, quản lý vùng trồng VietGAP và truy xuất nguồn gốc.',
    descriptionEn:
      'NextFarm offers an integrated digital farming suite for Vietnamese growers, cooperatives, and enterprises, spanning NextFarm Fertigation controllers, greenhouse telemetry, VietGAP logbooks, and traceability workflows.',
    categorySlug: 'iot-smart-farming',
    secondaryCategories: ['ai-data-traceability', 'greenhouse-hydroponics'],
    companyType: 'Startup Agritech',
    regions: ['Hà Nội & ĐB Sông Hồng', 'TP.HCM & Đông Nam Bộ', 'Tây Nguyên & Lâm Đồng', 'Toàn quốc'],
    headquarters: 'Hà Nội',
    companySize: 'Mid-size (50–200)',
    foundedYear: 2016,
    officialUrl: 'https://nextfarm.vn/',
    solutions: ['NextFarm Fertigation', 'Giám sát nhà kính IoT', 'Quản lý trang trại & HTX', 'Truy xuất nguồn gốc QR'],
    solutionsEn: ['NextFarm Fertigation', 'IoT greenhouse monitoring', 'Farm & cooperative ERP', 'QR traceability'],
    targetSectors: ['Nhà màng', 'Vườn cây ăn trái', 'Hợp tác xã', 'Trang trại CNC'],
    strengths: [
      'Kết hợp đồng bộ cả phần cứng điều khiển và phần mềm quản trị ERP nông nghiệp',
      'Hỗ trợ chuẩn hóa quy trình canh tác theo VietGAP/GlobalGAP',
      'Có đội ngũ triển khai và hỗ trợ kỹ thuật ở cả miền Bắc và miền Nam',
    ],
    strengthsEn: [
      'Unified stack combining field control hardware and agricultural ERP software',
      'Supports standardized VietGAP and GlobalGAP record keeping',
      'Implementation and support presence across northern and southern Vietnam',
    ],
    cooperationOpportunity:
      'Trang trại và hợp tác xã có thể đặt tư vấn lắp đặt hệ thống tưới thông minh hoặc phần mềm quản lý sản xuất nhiều khu vườn.',
    cooperationOpportunityEn:
      'Farms and cooperatives can consult on smart irrigation retrofits or multi-site digital farm management software.',
    transferReady: true,
    featured: true,
    tags: ['NextFarm', 'IoT', 'Fertigation', 'Agri ERP', 'VietGAP'],
  }),
  buildAgritechCompany({
    id: 9,
    slug: 'rynan-technologies-vietnam',
    name: 'Rynan Technologies Vietnam',
    tagline: 'Doanh nghiệp công nghệ cao phát triển hệ sinh thái nông – thủy sản thông minh tại ĐBSCL',
    taglineEn: 'Mekong Delta technology pioneer building smart farming and aquaculture ecosystems',
    excerpt:
      'Nổi bật với phân bón thông minh tan chậm có kiểm soát, trạm giám sát côn trùng bằng AI, đo độ mặn tự động và giải pháp bao bì bảo quản hiện đại.',
    excerptEn:
      'Known for controlled-release smart fertilizers, AI insect-monitoring traps, automated salinity buoys, and intelligent food packaging.',
    description:
      'Đặt trụ sở tại Trà Vinh, Rynan Technologies Vietnam nghiên cứu và sản xuất hàng loạt thiết bị và vật tư công nghệ cao phục vụ thích ứng biến đổi khí hậu ở ĐBSCL. Danh mục của hãng trải dài từ IoT nông nghiệp, cảm biến nước nuôi tôm đến phân bón thông minh hỗ trợ giảm phát thải khí nhà kính.',
    descriptionEn:
      'Headquartered in Tra Vinh, Rynan Technologies Vietnam designs and manufactures climate-resilient agritech hardware and inputs for the Mekong Delta, spanning AI pest monitoring, salinity telemetry, aquaculture sensors, and controlled-release fertilizers.',
    categorySlug: 'iot-smart-farming',
    secondaryCategories: ['biotech-seeds-inputs', 'aquatech-livestock-tech'],
    companyType: 'Giải pháp & Thiết bị',
    regions: ['ĐB Sông Cửu Long', 'Toàn quốc'],
    headquarters: 'Trà Vinh',
    companySize: 'Large (200+)',
    foundedYear: 2015,
    officialUrl: 'https://rynantech.vn/',
    solutions: ['Bẫy côn trùng thông minh AI', 'Trạm quan trắc mặn & nước', 'Phân bón tan chậm CNC', 'Giải pháp giảm phát thải lúa'],
    solutionsEn: ['AI smart insect traps', 'Automated salinity & water stations', 'Controlled-release smart fertilizers', 'Low-emission rice tech'],
    targetSectors: ['Lúa gạo ĐBSCL', 'Tôm & thủy sản', 'Cây ăn trái', 'Bao bì thực phẩm'],
    strengths: [
      'Năng lực tự chủ R&D và sản xuất phần cứng IoT quy mô công nghiệp tại Việt Nam',
      'Hệ sinh thái giải pháp gắn sát bài toán xâm nhập mặn và dịch hại vùng ĐBSCL',
      'Kết hợp hài hòa giữa công nghệ số, cảm biến và vật tư nông nghiệp thế hệ mới',
    ],
    strengthsEn: [
      'In-house R&D and industrial manufacturing of agritech IoT hardware in Vietnam',
      'Solutions tailored directly to Mekong Delta salinity and pest challenges',
      'Bridges digital sensing with next-generation smart agricultural inputs',
    ],
    cooperationOpportunity:
      'Phù hợp cho địa phương, hợp tác xã và trang trại vùng ĐBSCL cần giải pháp quan trắc mặn, cảnh báo sâu rầy tự động và canh tác lúa giảm phát thải.',
    cooperationOpportunityEn:
      'Ideal for local agencies, cooperatives, and farms seeking salinity monitoring, automated pest alerts, and low-emission rice farming tools.',
    transferReady: true,
    featured: true,
    tags: ['Rynan', 'Tra Vinh', 'AI Insect Trap', 'Salinity Monitoring', 'Smart Fertilizer'],
  }),
  buildAgritechCompany({
    id: 10,
    slug: 'vnpt-smart-agriculture',
    name: 'VNPT Smart Agriculture',
    tagline: 'Nền tảng chuyển đổi số nông nghiệp & cơ sở dữ liệu vùng trồng quy mô quốc gia',
    taglineEn: 'Enterprise digital agriculture platform and regional crop database infrastructure',
    excerpt:
      'Cung cấp giải pháp nông nghiệp thông minh tích hợp IoT, hạ tầng viễn thông, quản lý mã số vùng trồng và hệ thống truy xuất nguồn gốc cho địa phương.',
    excerptEn:
      'Provides telecom-backed smart farming IoT, growing-area code management, and regional traceability platforms for agencies and enterprises.',
    description:
      'Thuộc hệ sinh thái số của Tập đoàn VNPT, giải pháp VNPT Smart Agriculture kết nối hạ tầng viễn thông, cảm biến môi trường và dữ liệu GIS giúp cơ quan quản lý, hợp tác xã và doanh nghiệp theo dõi mùa vụ, cấp mã số vùng trồng và minh bạch hóa chuỗi cung ứng nông sản.',
    descriptionEn:
      'Part of VNPT’s digital ecosystem, VNPT Smart Agriculture combines telecom connectivity, environmental sensors, and GIS analytics to help provinces, cooperatives, and agribusinesses manage crop zones and transparent supply chains.',
    categorySlug: 'iot-smart-farming',
    secondaryCategories: ['ai-data-traceability'],
    companyType: 'Tập đoàn Nông nghiệp CNC',
    regions: ['Hà Nội & ĐB Sông Hồng', 'Toàn quốc'],
    headquarters: 'Hà Nội',
    companySize: 'Large (200+)',
    foundedYear: 1995,
    parentGroup: 'VNPT',
    officialUrl: 'https://vnpt.com.vn/',
    solutions: ['Cơ sở dữ liệu nông nghiệp', 'Quản lý mã số vùng trồng', 'Quan trắc môi trường IoT', 'Truy xuất nguồn gốc số'],
    solutionsEn: ['Agricultural data platforms', 'Growing-area code management', 'IoT environmental telemetry', 'Digital traceability'],
    targetSectors: ['Chính quyền địa phương', 'Hợp tác xã', 'Trang trại quy mô lớn'],
    strengths: [
      'Hạ tầng viễn thông, điện toán đám mây và bảo mật phủ khắp 63 tỉnh thành',
      'Khả năng tích hợp hệ thống quản lý nông nghiệp liên ngành cấp tỉnh',
      'Đội ngũ kỹ sư triển khai và hỗ trợ tại chỗ trên toàn quốc',
    ],
    strengthsEn: [
      'Nationwide telecom, cloud, and cybersecurity infrastructure',
      'Enterprise integration capabilities for provincial agricultural databases',
      'Local technical deployment and support teams across Vietnam',
    ],
    cooperationOpportunity:
      'Phù hợp cho Sở Nông nghiệp, hợp tác xã liên xã và tập đoàn nông nghiệp triển khai nền tảng số hóa vùng trồng và truy xuất dữ liệu.',
    cooperationOpportunityEn:
      'Best suited for provincial departments, multi-commune cooperatives, and large agribusinesses digitizing growing areas.',
    transferReady: true,
    tags: ['VNPT', 'Digital Agriculture', 'IoT', 'Traceability', 'GIS'],
  }),
  buildAgritechCompany({
    id: 11,
    slug: 'hachi-vietnam',
    name: 'Hachi Việt Nam',
    tagline: 'Giải pháp nhà màng thủy canh & nông trại thông minh cho đô thị và trang trại',
    taglineEn: 'Turnkey smart hydroponic greenhouses and urban agriculture solutions',
    excerpt:
      'Thiết kế, thi công hệ thống thủy canh tự động, nhà màng công nghệ cao và bộ trồng rau thông minh tích hợp ứng dụng điều khiển cho gia đình và farm.',
    excerptEn:
      'Designs and installs automated hydroponic farms, high-tech greenhouses, and app-controlled urban growing kits for homes and commercial growers.',
    description:
      'Hachi Việt Nam nổi bật trong lĩnh vực nông nghiệp đô thị và nhà màng thủy canh thông minh. Doanh nghiệp cung cấp trọn gói từ khảo sát, thiết kế thi công giàn thủy canh, hệ thống điều khiển ánh sáng/dinh dưỡng tự động đến chuyển giao quy trình canh tác rau sạch, dưa lưới, dâu tây.',
    descriptionEn:
      'Hachi Vietnam specializes in urban agriculture and smart hydroponic greenhouses, offering end-to-end design, installation, automated lighting and nutrient controls, and agronomy training for leafy greens, melons, and strawberries.',
    categorySlug: 'iot-smart-farming',
    secondaryCategories: ['greenhouse-hydroponics'],
    companyType: 'Startup Agritech',
    regions: ['Hà Nội & ĐB Sông Hồng', 'TP.HCM & Đông Nam Bộ', 'Toàn quốc'],
    headquarters: 'Hà Nội',
    companySize: 'Startup / SME (< 50)',
    foundedYear: 2016,
    officialUrl: 'https://hachi.com.vn/',
    solutions: ['Nhà màng thủy canh tự động', 'Farm đô thị sân thượng', 'Tủ trồng rau Indoor LED', 'Chuyển giao kỹ thuật trồng'],
    solutionsEn: ['Automated hydroponic greenhouses', 'Rooftop urban farms', 'Indoor LED grow cabinets', 'Agronomy SOP transfer'],
    targetSectors: ['Nông nghiệp đô thị', 'Sân thượng/Ban công', 'Trang trại rau sạch', 'Giáo dục STEM'],
    strengths: [
      'Đa dạng quy mô từ bộ trồng gia đình, sân thượng đến farm thương mại',
      'Tích hợp phần mềm theo dõi nhiệt độ, độ ẩm và pha chế dinh dưỡng tự động',
      'Dịch vụ tư vấn thiết kế và hướng dẫn vận hành sát nhu cầu người mới bắt đầu',
    ],
    strengthsEn: [
      'Scalable solutions from home and rooftop kits to commercial hydroponic farms',
      'App-connected monitoring for microclimate and nutrient dosing',
      'Hands-on installation guidance and grower training for new operators',
    ],
    cooperationOpportunity:
      'Phù hợp cho hộ gia đình thành thị, trường học và nhà đầu tư nhỏ muốn xây dựng vườn thủy canh sân thượng hoặc farm rau sạch tự động.',
    cooperationOpportunityEn:
      'Great fit for urban homeowners, schools, and small investors building rooftop hydroponic gardens or compact commercial farms.',
    transferReady: true,
    featured: true,
    tags: ['Hachi', 'Hydroponics', 'Urban Farming', 'Rooftop Garden', 'Smart Greenhouse'],
  }),
];
