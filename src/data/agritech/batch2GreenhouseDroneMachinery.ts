import { AgritechCompany } from '../../types/agritech.ts';
import { buildAgritechCompany } from './companyBuilder.ts';

export const batch2GreenhouseDroneMachinery: AgritechCompany[] = [
  buildAgritechCompany({
    id: 12,
    slug: 'netafim-vietnam',
    name: 'Netafim Vietnam',
    tagline: 'Thương hiệu tưới nhỏ giọt & nông nghiệp chính xác hàng đầu thế giới từ Israel',
    taglineEn: 'Global Israeli leader in precision drip irrigation and digital farming',
    excerpt:
      'Cung cấp giải pháp tưới nhỏ giọt, châm phân tự động và thiết bị nhà kính giúp tiết kiệm nước và phân bón cho cây công nghiệp, cây ăn trái và rau màu.',
    excerptEn:
      'Provides precision drip irrigation, automated fertigation, and greenhouse systems optimizing water and nutrient efficiency for crops nationwide.',
    description:
      'Netafim (thuộc tập đoàn Orbia) là thương hiệu tiên phong phát minh công nghệ tưới nhỏ giọt tại Israel và hiện diện sâu rộng tại Việt Nam. Giải pháp của hãng được triển khai rộng rãi trên vùng trồng cà phê, hồ tiêu, sầu riêng Tây Nguyên, thanh long, chuối và các trang trại nhà màng quy mô lớn.',
    descriptionEn:
      'Netafim (an Orbia business) pioneered drip irrigation in Israel and operates extensively in Vietnam across coffee, pepper, durian, banana, dragon fruit, and commercial greenhouse operations.',
    categorySlug: 'greenhouse-hydroponics',
    secondaryCategories: ['iot-smart-farming'],
    companyType: 'Đa quốc gia tại VN',
    regions: ['TP.HCM & Đông Nam Bộ', 'Tây Nguyên & Lâm Đồng', 'ĐB Sông Cửu Long', 'Toàn quốc'],
    headquarters: 'TP.HCM',
    companySize: 'Mid-size (50–200)',
    foundedYear: 1965,
    parentGroup: 'Orbia',
    officialUrl: 'https://www.netafim.com/',
    solutions: ['Hệ thống tưới nhỏ giọt Israel', 'Châm phân tự động Fertigation', 'Điều khiển tưới số hóa', 'Thiết bị nhà kính CNC'],
    solutionsEn: ['Israeli drip irrigation', 'Automated fertigation units', 'Digital irrigation control', 'Greenhouse irrigation systems'],
    targetSectors: ['Cà phê & hồ tiêu', 'Sầu riêng & cây ăn trái', 'Rau hoa nhà màng', 'Cây công nghiệp'],
    strengths: [
      'Công nghệ đầu nhỏ giọt bù áp độ bền cao, chống tắc nghẽn tốt',
      'Tiêu chuẩn thiết kế thủy lực bài bản từ đội ngũ kỹ sư chuyên ngành',
      'Mạng lưới đại lý và đối tác thi công rộng khắp các vùng nông nghiệp trọng điểm',
    ],
    strengthsEn: [
      'Pressure-compensating drip emitters engineered for long-term clog resistance',
      'Rigorous hydraulic engineering backed by specialized agronomic support',
      'Wide partner and dealer network covering key agricultural regions',
    ],
    cooperationOpportunity:
      'Phù hợp cho nhà vườn và trang trại cây ăn trái, cà phê, dưa lưới muốn đầu tư hệ thống tưới chính xác độ bền cao.',
    cooperationOpportunityEn:
      'Recommended for orchards, coffee estates, and greenhouses investing in durable precision irrigation systems.',
    transferReady: true,
    featured: true,
    tags: ['Netafim', 'Israel', 'Drip Irrigation', 'Fertigation', 'Precision Farming'],
  }),
  buildAgritechCompany({
    id: 13,
    slug: 'kieufarm',
    name: 'Kieufarm',
    tagline: 'Chuyên gia nhà màng trồng dưa lưới & chuyển giao kỹ thuật trọn gói',
    taglineEn: 'Turnkey melon greenhouse engineering and grower technology transfer',
    excerpt:
      'Thiết kế thi công nhà màng, cung cấp vật tư nông nghiệp, cây giống dưa lưới và hỗ trợ kỹ thuật, kết nối tiêu thụ cho chủ vườn trên toàn quốc.',
    excerptEn:
      'Builds high-tech greenhouses, supplies melon cultivation inputs and seedlings, and delivers end-to-end agronomy support nationwide.',
    description:
      'Kieufarm xây dựng hệ sinh thái chuyên sâu phục vụ mô hình trồng dưa lưới và rau quả trong nhà màng tại Việt Nam. Doanh nghiệp kết hợp thi công hạ tầng nhà màng, cung ứng giá thể, phân bón, hạt giống, kèm dịch vụ đồng hành kỹ thuật suốt mùa vụ và hỗ trợ đầu ra.',
    descriptionEn:
      'Kieufarm delivers an integrated ecosystem for protected melon and vegetable farming in Vietnam, combining greenhouse construction, substrates, fertilizers, seeds, seasonal technical advisory, and off-take guidance.',
    categorySlug: 'greenhouse-hydroponics',
    secondaryCategories: ['iot-smart-farming', 'high-tech-farm-producers'],
    companyType: 'Giải pháp & Thiết bị',
    regions: ['TP.HCM & Đông Nam Bộ', 'ĐB Sông Cửu Long', 'Tây Nguyên & Lâm Đồng', 'Toàn quốc'],
    headquarters: 'TP.HCM',
    companySize: 'Mid-size (50–200)',
    foundedYear: 2018,
    officialUrl: 'https://kieufarm.vn/',
    solutions: ['Thi công nhà màng dưa lưới', 'Vật tư & dinh dưỡng thủy canh', 'Hạt giống dưa lưới CNC', 'Tư vấn quy trình canh tác'],
    solutionsEn: ['Turnkey melon greenhouses', 'Hydroponic & substrate inputs', 'Hybrid melon seeds', 'Crop cycle advisory'],
    targetSectors: ['Dưa lưới', 'Rau quả nhà màng', 'Trang trại khởi nghiệp'],
    strengths: [
      'Đóng gói trọn gói từ hạ tầng nhà màng đến vật tư và kỹ thuật canh tác',
      'Kinh nghiệm triển khai nhiều dự án dưa lưới công nghệ cao trên khắp cả nước',
      'Hỗ trợ người mới bắt đầu xây dựng kế hoạch vận hành và quản trị rủi ro mùa vụ',
    ],
    strengthsEn: [
      'One-stop package spanning greenhouse structures, inputs, and crop protocols',
      'Extensive track record across commercial melon greenhouse builds in Vietnam',
      'Practical onboarding support for first-time protected-cultivation growers',
    ],
    cooperationOpportunity:
      'Phù hợp cho nhà đầu tư cá nhân và trang trại muốn làm nhà màng trồng dưa lưới, dưa leo baby hoặc rau sạch có người đồng hành kỹ thuật.',
    cooperationOpportunityEn:
      'Suitable for farm investors establishing melon or specialty vegetable greenhouses with technical mentoring.',
    transferReady: true,
    featured: true,
    tags: ['Kieufarm', 'Melon', 'Greenhouse', 'Turnkey Farm', 'Hydroponics'],
  }),
  buildAgritechCompany({
    id: 14,
    slug: 'finom',
    name: 'Finom',
    tagline: 'Nhà cung cấp giải pháp & thiết bị nông nghiệp công nghệ cao chuẩn quốc tế',
    taglineEn: 'Specialized supplier of international-grade high-tech agricultural equipment',
    excerpt:
      'Cung cấp màng nhà kính, lưới chắn côn trùng, giá thể xơ dừa, hệ thống tưới nhỏ giọt, châm phân và thiết bị điều khiển khí hậu cho nhà vườn chuyên nghiệp.',
    excerptEn:
      'Supplies greenhouse films, insect nets, coco-coir substrates, drip irrigation, fertigation, and climate-control equipment for professional farms.',
    description:
      'Khởi nguồn từ thủ phủ nông nghiệp công nghệ cao Lâm Đồng, Finom phân phối và tư vấn kỹ thuật cho các dòng vật tư nhà kính, tưới tiêu và dinh dưỡng nhập khẩu từ nhiều hãng uy tín toàn cầu. Doanh nghiệp phục vụ đông đảo trang trại hoa, dâu tây, dưa lưới và rau quả xuất khẩu.',
    descriptionEn:
      'Rooted in Lam Dong’s high-tech agricultural hub, Finom supplies and supports greenhouse materials, irrigation hardware, substrates, and crop-nutrition lines serving flower, strawberry, melon, and vegetable farms across Vietnam.',
    categorySlug: 'greenhouse-hydroponics',
    secondaryCategories: ['biotech-seeds-inputs'],
    companyType: 'Giải pháp & Thiết bị',
    regions: ['Tây Nguyên & Lâm Đồng', 'TP.HCM & Đông Nam Bộ', 'Hà Nội & ĐB Sông Hồng', 'Toàn quốc'],
    headquarters: 'Lâm Đồng',
    companySize: 'Mid-size (50–200)',
    foundedYear: 2016,
    officialUrl: 'https://finom.vn/',
    solutions: ['Màng & lưới nhà kính chuyên dụng', 'Giá thể xơ dừa & khay ươm', 'Tưới nhỏ giọt & phun sương', 'Phân bón hòa tan CNC'],
    solutionsEn: ['Technical greenhouse films & nets', 'Coco-coir substrates & trays', 'Drip & misting irrigation', 'Water-soluble fertilizers'],
    targetSectors: ['Rau màu nhà kính', 'Hoa cắt cành', 'Dâu tây & dưa lưới', 'Vườn ươm giống'],
    strengths: [
      'Danh mục vật tư chuyên sâu, rõ nguồn gốc xuất xứ cho nông nghiệp CNC',
      'Đội ngũ kỹ sư tại Lâm Đồng am hiểu thực tiễn vận hành nhà kính thương mại',
      'Hỗ trợ tư vấn lựa chọn thiết bị phù hợp ngân sách và khí hậu từng vùng',
    ],
    strengthsEn: [
      'Comprehensive catalog of vetted high-tech greenhouse and irrigation inputs',
      'Field-savvy agronomic engineers based in Lam Dong’s greenhouse cluster',
      'Tailored equipment selection aligned with budget and local microclimates',
    ],
    cooperationOpportunity:
      'Địa chỉ tin cậy cho nhà vườn và đơn vị thi công tìm nguồn màng nhà kính, lưới chắn côn trùng, giá thể sạch và hệ thống tưới.',
    cooperationOpportunityEn:
      'Reliable sourcing partner for farms and builders needing certified greenhouse films, insect screens, substrates, and irrigation parts.',
    transferReady: true,
    featured: true,
    tags: ['Finom', 'Lam Dong', 'Greenhouse Film', 'Coco Coir', 'Fertigation'],
  }),
  buildAgritechCompany({
    id: 15,
    slug: 'xuan-nong',
    name: 'Xuân Nông',
    tagline: 'Giải pháp nhà màng, thủy canh & vật tư nông nghiệp đô thị tại ĐBSCL',
    taglineEn: 'Greenhouse, hydroponic, and urban gardening solutions from the Mekong Delta',
    excerpt:
      'Cung cấp trọn bộ vật tư trồng rau thủy canh, thiết bị nhà màng, hạt giống, giá thể và tư vấn mô hình vườn sạch cho hộ gia đình lẫn trang trại.',
    excerptEn:
      'Offers hydroponic kits, greenhouse supplies, seeds, substrates, and practical consulting for both home growers and commercial farms.',
    description:
      'Đặt trụ sở tại Cần Thơ, Xuân Nông là đơn vị quen thuộc với cộng đồng trồng cây đô thị và nhà vườn khu vực ĐBSCL. Công ty cung ứng đa dạng vật tư từ mô hình tự trồng rau sạch tại nhà đến thiết kế thi công nhà màng, hệ thống tưới và thủy canh hồi lưu.',
    descriptionEn:
      'Based in Can Tho, Xuan Nong serves both urban gardeners and Mekong Delta commercial growers with hydroponic systems, greenhouse builds, irrigation parts, seeds, and soil substrates.',
    categorySlug: 'greenhouse-hydroponics',
    secondaryCategories: ['biotech-seeds-inputs'],
    companyType: 'Giải pháp & Thiết bị',
    regions: ['ĐB Sông Cửu Long', 'TP.HCM & Đông Nam Bộ', 'Toàn quốc'],
    headquarters: 'Cần Thơ',
    companySize: 'Mid-size (50–200)',
    foundedYear: 2015,
    officialUrl: 'https://xuannong.vn/',
    solutions: ['Thiết kế nhà màng & giàn thủy canh', 'Vật tư trồng rau đô thị', 'Hạt giống & giá thể sạch', 'Hệ thống tưới tự động'],
    solutionsEn: ['Greenhouse & hydroponic builds', 'Urban gardening supplies', 'Seeds & clean substrates', 'Automated watering kits'],
    targetSectors: ['Hộ gia đình', 'Nông nghiệp đô thị', 'Trang trại ĐBSCL'],
    strengths: [
      'Dễ tiếp cận cho cả người trồng tại nhà quy mô nhỏ lẫn chủ farm thương mại',
      'Danh mục vật tư đa dạng, sẵn có và giao hàng thuận tiện toàn quốc',
      'Kinh nghiệm thực tiễn với khí hậu nóng ẩm của miền Tây Nam Bộ',
    ],
    strengthsEn: [
      'Accessible product range spanning home balcony kits to commercial setups',
      'Well-stocked catalog with convenient nationwide delivery',
      'Practical adaptation for the hot, humid Mekong Delta climate',
    ],
    cooperationOpportunity:
      'Phù hợp cho người yêu trồng cây, chủ sân thượng và nhà vườn miền Tây muốn mua sắm vật tư thủy canh, nhà màng hoặc tư vấn thi công.',
    cooperationOpportunityEn:
      'Well suited for home growers and Mekong Delta farms sourcing hydroponic equipment, seeds, or compact greenhouse services.',
    transferReady: true,
    tags: ['Xuan Nong', 'Can Tho', 'Hydroponics', 'Urban Gardening', 'Greenhouse'],
  }),
  buildAgritechCompany({
    id: 16,
    slug: 'agridrone-vietnam',
    name: 'AgriDrone Việt Nam',
    tagline: 'Đơn vị tiên phong giải pháp máy bay nông nghiệp không người lái (Drone) tại VN',
    taglineEn: 'Leading provider of agricultural drone spraying and seeding solutions in Vietnam',
    excerpt:
      'Phân phối, bảo hành và đào tạo vận hành drone phun thuốc, rải phân, gieo sạ giúp tiết kiệm nước, giảm nhân công và nâng cao an toàn cho nông dân.',
    excerptEn:
      'Distributes, services, and trains operators for agricultural drones handling spraying, fertilizing, and seeding across major crop regions.',
    description:
      'AgriDrone Việt Nam là đối tác phân phối và dịch vụ kỹ thuật cho các dòng máy bay nông nghiệp DJI Agriculture và thiết bị bay không người lái chuyên dụng. Công ty sở hữu hệ thống trạm dịch vụ tại nhiều tỉnh thành, hỗ trợ đào tạo phi công, bảo trì và xây dựng đội dịch vụ bay tại địa phương.',
    descriptionEn:
      'AgriDrone Vietnam distributes and supports DJI Agriculture and specialized farm drones across Vietnam, offering service stations, pilot training, maintenance, and local spray-service network development.',
    categorySlug: 'drone-agri-robotics',
    secondaryCategories: ['iot-smart-farming'],
    companyType: 'Giải pháp & Thiết bị',
    regions: ['TP.HCM & Đông Nam Bộ', 'ĐB Sông Cửu Long', 'Tây Nguyên & Lâm Đồng', 'Miền Trung', 'Toàn quốc'],
    headquarters: 'TP.HCM',
    companySize: 'Mid-size (50–200)',
    foundedYear: 2018,
    officialUrl: 'https://agridrone.vn/',
    solutions: ['Drone phun thuốc & rải phân', 'Gieo sạ chính xác bằng Drone', 'Lập bản đồ vườn cây', 'Đào tạo & trạm bảo hành'],
    solutionsEn: ['Spraying & spreading drones', 'Precision aerial seeding', 'Orchard mapping', 'Pilot training & service centers'],
    targetSectors: ['Lúa gạo', 'Sầu riêng & cây ăn trái', 'Cà phê & hồ tiêu', 'Hợp tác xã'],
    strengths: [
      'Mạng lưới trạm dịch vụ và trung tâm bảo hành phủ rộng các vùng nông nghiệp lớn',
      'Quy trình đào tạo vận hành, an toàn bay và hỗ trợ kỹ thuật bài bản',
      'Hỗ trợ hiệu quả trên cả địa hình đồng bằng lúa nước lẫn đồi dốc Tây Nguyên',
    ],
    strengthsEn: [
      'Extensive service-center and spare-parts network in key farming provinces',
      'Structured pilot training and flight-safety onboarding programs',
      'Adaptable operations for both flat rice paddies and highland orchards',
    ],
    cooperationOpportunity:
      'Phù hợp cho hợp tác xã, đội dịch vụ nông nghiệp hoặc trang trại lớn đầu tư drone phun thuốc, rải phân và lập bản đồ vùng trồng.',
    cooperationOpportunityEn:
      'Ideal for cooperatives, spray-service entrepreneurs, and large estates deploying aerial crop management.',
    transferReady: true,
    featured: true,
    tags: ['AgriDrone', 'DJI Agriculture', 'Drone', 'UAV', 'Mechanization'],
  }),
  buildAgritechCompany({
    id: 17,
    slug: 'dai-thanh-globalcheck',
    name: 'Đại Thành (GlobalCheck)',
    tagline: 'Hệ sinh thái công nghệ nông nghiệp thông minh: Drone, NX510 & định vị DTALS',
    taglineEn: 'Integrated smart agri-machinery ecosystem: drones, auto-steer, and RTK positioning',
    excerpt:
      'Cung cấp máy bay nông nghiệp GlobalCheck, thiết bị dẫn đường tự động cho máy kéo/máy gặt và hạ tầng định vị chính xác DTALS phục vụ nông nghiệp số.',
    excerptEn:
      'Delivers GlobalCheck agri-drones, tractor auto-steering kits (NX510), and DTALS high-precision RTK positioning networks.',
    description:
      'Công ty CP Đại Thành phát triển thương hiệu GlobalCheck chuyên sâu về tự động hóa đồng ruộng tại Việt Nam. Bên cạnh drone phun xịt, doanh nghiệp đầu tư hạ tầng trạm định vị vệ tinh chính xác (RTK/DTALS), thiết bị san phẳng mặt ruộng laser và giống lúa lai chịu điều kiện khắc nghiệt.',
    descriptionEn:
      'Dai Thanh JSC operates the GlobalCheck smart farming brand, combining agricultural drones, satellite RTK positioning (DTALS), automated tractor steering, laser land leveling, and resilient rice seeds.',
    categorySlug: 'drone-agri-robotics',
    secondaryCategories: ['iot-smart-farming', 'biotech-seeds-inputs'],
    companyType: 'Giải pháp & Thiết bị',
    regions: ['Hà Nội & ĐB Sông Hồng', 'ĐB Sông Cửu Long', 'Miền Trung', 'Toàn quốc'],
    headquarters: 'Hà Nội',
    companySize: 'Mid-size (50–200)',
    foundedYear: 2012,
    officialUrl: 'https://daithanhtech.com/',
    solutions: ['Drone nông nghiệp GlobalCheck', 'Dẫn đường tự động NX510', 'Trạm định vị chính xác DTALS', 'San phẳng mặt ruộng laser'],
    solutionsEn: ['GlobalCheck agri-drones', 'NX510 auto-steering kits', 'DTALS RTK positioning network', 'Laser land leveling'],
    targetSectors: ['Lúa gạo quy mô lớn', 'Cây công nghiệp', 'Đội cơ giới hóa', 'HTX'],
    strengths: [
      'Đầu tư đồng bộ hạ tầng định vị chính xác độ lệch thấp phục vụ cơ giới tự động',
      'Kết hợp đa giải pháp từ drone, máy cày tự lái đến san phẳng ruộng',
      'Có kinh nghiệm làm việc với các mô hình cánh đồng mẫu lớn cả hai miền',
    ],
    strengthsEn: [
      'Dedicated RTK positioning infrastructure enabling precision field automation',
      'Broad automation stack covering aerial drones, auto-steer, and land leveling',
      'Proven deployment on large consolidated fields in northern and southern Vietnam',
    ],
    cooperationOpportunity:
      'Phù hợp cho trang trại cánh đồng lớn và tổ hợp tác cơ giới hóa muốn chuẩn hóa đường chạy máy và giảm hao phí giống, phân bón.',
    cooperationOpportunityEn:
      'Well suited for large-field operators and mechanization cooperatives looking to automate machinery paths and cut input waste.',
    transferReady: true,
    tags: ['GlobalCheck', 'Dai Thanh', 'Drone', 'RTK', 'Auto Steering'],
  }),
  buildAgritechCompany({
    id: 18,
    slug: 'nicotex-fly',
    name: 'Nicotex Fly',
    tagline: 'Dịch vụ bay phun thuốc BVTV bằng Drone gắn liền mạng lưới nông dược lâu năm',
    taglineEn: 'Agricultural drone spraying network backed by decades of crop protection expertise',
    excerpt:
      'Phát triển đội bay phun thuốc không người lái và trạm dịch vụ nông nghiệp ứng dụng công nghệ cao tại nhiều vùng sản xuất trọng điểm cả nước.',
    excerptEn:
      'Operates nationwide drone spraying teams and high-tech agronomy service stations backed by established crop protection logistics.',
    description:
      'Là mảng công nghệ nông nghiệp thuộc hệ sinh thái Nicotex, Nicotex Fly kết hợp ưu thế hệ thống phân phối thuốc bảo vệ thực vật, kiến thức dịch hại lâu năm với thiết bị bay không người lái hiện đại để cung cấp dịch vụ phun rải chuyên nghiệp và chuyển giao thiết bị cho nông dân.',
    descriptionEn:
      'As the agritech arm of Nicotex, Nicotex Fly pairs long-standing crop protection knowledge and distribution with modern UAV fleets to deliver professional spraying services and equipment onboarding.',
    categorySlug: 'drone-agri-robotics',
    secondaryCategories: ['biotech-seeds-inputs'],
    companyType: 'Tập đoàn Nông nghiệp CNC',
    regions: ['Hà Nội & ĐB Sông Hồng', 'ĐB Sông Cửu Long', 'Miền Trung', 'Tây Nguyên & Lâm Đồng', 'Toàn quốc'],
    headquarters: 'Hà Nội',
    companySize: 'Large (200+)',
    foundedYear: 1990,
    parentGroup: 'Nicotex',
    officialUrl: 'https://nicotex.vn/',
    solutions: ['Dịch vụ bay phun bằng Drone', 'Cung ứng máy bay nông nghiệp', 'Tư vấn quản lý dịch hại', 'Vật tư BVTV sinh học & hóa học'],
    solutionsEn: ['Aerial drone spraying services', 'Agri-drone supply', 'Integrated pest advisory', 'Crop protection inputs'],
    targetSectors: ['Lúa gạo', 'Cây ăn trái', 'Rau màu', 'Hợp tác xã'],
    strengths: [
      'Nền tảng kinh nghiệm lâu năm về dịch hại cây trồng và liều lượng phun an toàn',
      'Mạng lưới chi nhánh và đội kỹ thuật phủ rộng nhiều tỉnh thành',
      'Kết hợp thuận tiện giữa dịch vụ bay thuê và cung ứng vật tư nông dược',
    ],
    strengthsEn: [
      'Deep institutional knowledge of crop pests and safe spray calibration',
      'Broad provincial branch network supporting timely seasonal operations',
      'Seamless pairing of on-demand drone services with crop protection inputs',
    ],
    cooperationOpportunity:
      'Phù hợp cho hộ trồng lúa, cây ăn trái và hợp tác xã cần thuê dịch vụ bay phun nhanh trong cao điểm dịch bệnh.',
    cooperationOpportunityEn:
      'Practical option for rice and orchard growers needing rapid seasonal drone spraying services.',
    transferReady: true,
    tags: ['Nicotex', 'Nicotex Fly', 'Drone Service', 'Crop Protection', 'UAV'],
  }),
  buildAgritechCompany({
    id: 19,
    slug: 'kubota-vietnam',
    name: 'Kubota Việt Nam',
    tagline: 'Thương hiệu máy nông nghiệp Nhật Bản hàng đầu thúc đẩy cơ giới hóa đồng bộ',
    taglineEn: 'Leading Japanese agricultural machinery brand advancing field mechanization',
    excerpt:
      'Cung cấp máy kéo, máy cấy, máy gặt đập liên hợp và công nghệ nông nghiệp chính xác phục vụ hiện đại hóa sản xuất lúa gạo và hoa màu.',
    excerptEn:
      'Supplies tractors, rice transplanters, combine harvesters, and precision machinery driving modern crop mechanization in Vietnam.',
    description:
      'Kubota Việt Nam (thuộc Tập đoàn Kubota Nhật Bản) đóng vai trò trung tâm trong quá trình cơ giới hóa nông nghiệp tại Việt Nam. Bên cạnh hệ thống máy móc bền bỉ và mạng lưới đại lý rộng khắp, hãng liên tục cập nhật các giải pháp cơ giới hóa thông minh giúp tối ưu năng suất lao động và giảm thất thoát sau thu hoạch.',
    descriptionEn:
      'Kubota Vietnam, part of Japan’s Kubota Corporation, anchors agricultural mechanization in Vietnam with reliable tractors, transplanters, combine harvesters, and emerging smart-farming support via a nationwide dealer network.',
    categorySlug: 'drone-agri-robotics',
    secondaryCategories: ['high-tech-farm-producers'],
    companyType: 'Đa quốc gia tại VN',
    regions: ['TP.HCM & Đông Nam Bộ', 'ĐB Sông Cửu Long', 'Hà Nội & ĐB Sông Hồng', 'Miền Trung', 'Toàn quốc'],
    headquarters: 'Bình Dương',
    companySize: 'Large (200+)',
    foundedYear: 2008,
    parentGroup: 'Kubota Corporation',
    officialUrl: 'https://www.kubotavietnam.com/',
    solutions: ['Máy kéo nông nghiệp CNC', 'Máy gặt đập liên hợp', 'Máy cấy lúa tự động', 'Phụ tùng & dịch vụ hậu mãi'],
    solutionsEn: ['High-efficiency tractors', 'Combine harvesters', 'Automatic rice transplanters', 'Parts & after-sales service'],
    targetSectors: ['Lúa gạo', 'Cây công nghiệp', 'Hợp tác xã cơ giới hóa', 'Trang trại lớn'],
    strengths: [
      'Độ bền thiết bị cao, thích nghi tốt với điều kiện đồng ruộng Việt Nam',
      'Mạng lưới đại lý ủy quyền, bảo dưỡng và phụ tùng chính hãng toàn quốc',
      'Hỗ trợ mạnh mẽ lộ trình cơ giới hóa đồng bộ giảm tổn thất thu hoạch',
    ],
    strengthsEn: [
      'High durability tailored for Vietnamese paddy and upland field conditions',
      'Nationwide authorized dealer, maintenance, and genuine parts network',
      'Proven backbone for synchronized mechanization lowering harvest losses',
    ],
    cooperationOpportunity:
      'Phù hợp cho hợp tác xã và doanh nghiệp sản xuất lúa gạo, cây màu đầu tư máy móc cơ giới hóa hiện đại dài hạn.',
    cooperationOpportunityEn:
      'Ideal for cooperatives and commercial farms investing in long-term field mechanization equipment.',
    transferReady: true,
    tags: ['Kubota', 'Japan', 'Mechanization', 'Tractor', 'Harvester'],
  }),
];
