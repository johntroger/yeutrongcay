import { PlantCollection, PlantCategory } from '../types/index.ts';
import { isZhPathname } from '../utils/localeUtils.ts';
import { getZhCollection, getZhSubcategory } from '../services/zhContentService.ts';

export const PLANT_COLLECTIONS: PlantCollection[] = [
  {
    id: 'col-01',
    slug: 'bo-tu-thuoc-cho-be',
    title: 'Bộ Tủ Thuốc Cho Trẻ Nhỏ & Gia Đình',
    title_en: 'Family & Children Herbal First-Aid Kit',
    subtitle: 'Kháng sinh tự nhiên trị ho, sổ mũi, hạ sốt không dùng thuốc tây',
    subtitle_en: 'Natural remedies for cough, cold, and mild fever relief',
    description: 'Tuyển tập 5 thảo dược lành tính nhất chuyên trị các bệnh đường hô hấp, ho đờm dai dẳng, khản tiếng và sốt nhẹ thường gặp ở trẻ nhỏ và người cao tuổi trong gia đình.',
    description_en: 'A curated selection of 5 gentle, time-tested home herbs for treating common coughs, congestion, and fevers without immediate reliance on synthetic medicine.',
    icon: '👶',
    badge: 'Tủ Thuốc Gia Đình',
    badge_en: 'Family First-Aid',
    themeColor: 'emerald',
    plantIds: ['herb-01', 'herb-02', 'herb-03', 'herb-12', 'fruit-08', 'herb-40', 'herb-47', 'herb-67', 'herb-81', 'herb-94'],
    benefits: [
      'Tinh dầu Carvacrol & Thymol sát khuẩn vòm họng cực mạnh',
      'Hạ sốt tức thì bằng cách giã đắp trán và lòng bàn chân',
      'Nấu siro chanh đào - húng chanh dùng quanh năm'
    ],
    benefits_en: [
      'Potent antimicrobial action from Thymol and Carvacrol oils',
      'Fast natural fever cooling through topical herbal compresses',
      'Homemade organic cough syrup ready for all seasons'
    ],
    companion_planting_tip: 'Trồng húng chanh và tía tô chung khay đất dài 60cm, đặt nơi đón nắng sáng dịu 3-4 tiếng/ngày.',
    companion_planting_tip_en: 'Plant Cuban oregano and perilla in a 60cm rectangular planter facing mild morning sunlight.'
  },
  {
    id: 'bo-ban-cong-nang-tay',
    slug: 'bo-ban-cong-nang-tay',
    title: 'Bộ Ban Công Hướng Tây Chịu Nắng Gắt',
    title_en: 'West-Facing Balcony Heat-Shield Set',
    subtitle: 'Chịu nhiệt trên 40°C, giảm bức xạ bê tông, trĩu quả ngọt lịm',
    subtitle_en: 'Withstands 40°C+ heat, absorbs wall radiation, yields bountiful fruits',
    description: 'Giải pháp phủ xanh kiên cường cho những ban công chung cư và sân thượng hướng Tây thiêu đốt. Cây hấp thu nhiệt lượng, tạo bóng mát tự nhiên và vẫn đơm hoa kết trái đều đặn.',
    description_en: 'Resilient green solutions for harsh west-facing balconies and scorching rooftops, cooling indoor temperatures while bearing delicious fruits.',
    icon: '☀️',
    badge: 'Chịu Nắng Cực Hạn',
    badge_en: 'Extreme Heat Proof',
    themeColor: 'amber',
    plantIds: ['fruit-01', 'fruit-02', 'fruit-04', 'orn-01', 'herb-22', 'orn-15', 'fruit-20', 'fruit-23', 'fruit-66', 'orn-37', 'orn-42', 'orn-57'],
    benefits: [
      'Chịu nắng gắt trực diện trên 6-8 tiếng mỗi ngày',
      'Lá dày mọng nước giảm thoát hơi nước và cách nhiệt tường nhà',
      'Càng nhiều nắng quả càng ngọt đậm đà và sai trĩu'
    ],
    benefits_en: [
      'Tolerates 6-8 hours of direct afternoon sun without leaf scorch',
      'Insulates concrete walls and significantly lowers ambient room heat',
      'Intense sunlight increases brix sweetness in fruits'
    ],
    companion_planting_tip: 'Đặt chậu ổi lê và cóc Thái sát lan can đón nắng chính, dùng chậu cúc tần hoặc sen đá móng rồng che phủ tầng dưới gốc để giữ ẩm đất.',
    companion_planting_tip_en: 'Position guava and ambarella directly along the outer railing; use groundcover herbs around root bases to conserve soil moisture.'
  },
  {
    id: 'bo-loc-khong-khi-nasa',
    slug: 'bo-loc-khong-khi-nasa',
    title: 'Bộ Thanh Lọc Khí Độc Chuẩn NASA',
    title_en: 'NASA Clean Air Living Space Set',
    subtitle: 'Hút formaldehyde, benzen, bụi mịn và giải phóng oxy ban đêm',
    subtitle_en: 'Filters formaldehyde, benzene, particulate matter and generates night oxygen',
    description: 'Bộ sưu tập các loài thực vật được NASA chứng minh có khả năng hấp thụ độc tố từ sơn tường, sàn gỗ công nghiệp, khói bụi xe cộ và bức xạ thiết bị điện tử trong phòng kín.',
    description_en: 'Plant varieties verified by NASA Clean Air studies to absorb airborne toxins from paint, manufactured furniture, and electronics.',
    icon: '🛡️',
    badge: 'Lọc Độc NASA',
    badge_en: 'NASA Certified Air',
    themeColor: 'teal',
    plantIds: ['orn-06', 'orn-08', 'orn-03', 'orn-09', 'orn-10', 'orn-16', 'orn-18', 'orn-23', 'orn-26', 'orn-28', 'orn-44', 'orn-45', 'orn-46'],
    benefits: [
      'Cơ chế quang hợp CAM mở khí khổng nhả oxy vào ban đêm giúp ngủ sâu',
      'Hấp thụ các chất bay hơi độc hại (VOCs) từ keo dán nội thất',
      'Tán lá rộng bẫy bụi mịn PM2.5 lơ lửng trong không khí'
    ],
    benefits_en: [
      'CAM photosynthesis produces clean oxygen overnight for deeper sleep',
      'Removes hazardous volatile organic compounds (VOCs) from indoor air',
      'Expansive foliage traps airborne PM2.5 dust particles'
    ],
    companion_planting_tip: 'Đặt lưỡi hổ trong phòng ngủ và lan ý, trầu bà thanh xuân tại phòng khách hoặc bàn làm việc gần máy tính.',
    companion_planting_tip_en: 'Place snake plants in the bedroom for nocturnal oxygen, and peace lilies / philodendrons in living or home office spaces.'
  },
  {
    id: 'bo-trai-ngot-mini-chanh-chay',
    slug: 'bo-trai-ngot-mini-chanh-chay',
    title: 'Bộ Vườn Trái Cây Lùn Trĩu Quả Ban Công',
    title_en: 'Urban Balcony High-Yield Dwarf Orchard',
    subtitle: 'Cây giống lùn thuần chậu, ra hoa đậu quả quanh năm trong diện tích nhỏ',
    subtitle_en: 'Compact dwarf cultivars bearing fruits continuously in small pots',
    description: 'Biến ban công nhỏ hẹp 2m - 5m² thành vườn quả sum suê với các giống ăn trái được lai tạo và tuyển chọn đặc biệt cho môi trường đô thị: ổi, cóc, chanh, sung Mỹ, quất ngọt và dâu tằm.',
    description_en: 'Transform modest 2-5m² balconies into thriving mini-orchards with dwarf fruit varieties bred specifically for container living.',
    icon: '🍋',
    badge: 'Siêu Sai Trái',
    badge_en: 'High Yield Patio',
    themeColor: 'rose',
    plantIds: ['fruit-01', 'fruit-02', 'fruit-03', 'fruit-04', 'fruit-11', 'fruit-12', 'fruit-21', 'fruit-22', 'fruit-24', 'fruit-26', 'fruit-28', 'fruit-31', 'fruit-32', 'fruit-35', 'fruit-44', 'fruit-45'],
    benefits: [
      'Thu hoạch trái tươi sạch 100% không hóa chất bảo quản ngay tại nhà',
      'Cây thân gỗ lùn chỉ cao từ 80cm - 1.4m, không tốn diện tích trần',
      'Tự thụ phấn tốt trong không gian ban công kín gió'
    ],
    benefits_en: [
      'Enjoy crisp, pesticide-free fresh fruits harvested right at home',
      'Compact canopy heights between 80cm and 1.4m fit tight balconies',
      'Highly self-fertile varieties that set abundant fruit without manual pollination'
    ],
    companion_planting_tip: 'Dùng chậu thông minh thoát nước đường kính 40cm-50cm, bón phân trùn quế và phân bón hữu cơ giàu Kali định kỳ 20 ngày/lần.',
    companion_planting_tip_en: 'Use smart aeration pots (40-50cm diameter) and supplement organic worm castings every 20 days during flowering.'
  },
  {
    id: 'bo-tra-thao-moc-duong-tam',
    slug: 'bo-tra-thao-moc-duong-tam',
    title: 'Bộ Trà Thảo Mộc Dưỡng Nhan & An Thần',
    title_en: 'Herbal Tea & Zen Wellness Collection',
    subtitle: 'Thưởng trà tươi tại ban công, thanh lọc cơ thể, xua tan căng thẳng',
    subtitle_en: 'Fresh organic garden teas to detoxify, soothe anxiety, and rejuvenate',
    description: 'Trọn bộ thảo mộc thơm lành để tự pha những tách trà thượng hạng mỗi sáng và tối: vị ngọt tự nhiên không calo của cỏ ngọt, hương sảng khoái bạc hà, cúc hoa thanh nhiệt và hương thảo kích hoạt trí não.',
    description_en: 'A restorative sanctuary collection for brewing fresh, zero-calorie teas: invigorating peppermint, calming chrysanthemum, mind-focusing rosemary, and sweet stevia.',
    icon: '🍵',
    badge: 'Trà Dưỡng Sinh',
    badge_en: 'Herbal Tea Sanctuary',
    themeColor: 'purple',
    plantIds: ['orn-11', 'herb-20', 'herb-19', 'herb-25', 'herb-04', 'orn-12', 'herb-37', 'herb-39', 'herb-43', 'herb-48', 'orn-21'],
    benefits: [
      'Vị ngọt mát lành tự nhiên không chứa calorie từ lá Cỏ ngọt Stevia',
      'Hương thơm tinh dầu tự nhiên kích hoạt sóng alpha não bộ, giảm lo âu',
      'Chống oxy hóa, bảo vệ collagen và làm sáng hồng làn da'
    ],
    benefits_en: [
      'Zero-calorie natural sweetness from fresh Stevia leaves',
      'Therapeutic essential oils induce alpha brainwaves to alleviate workday stress',
      'Rich in polyphenols and antioxidants supporting glowing skin and restful sleep'
    ],
    companion_planting_tip: 'Đặt cụm chậu trà gần bàn trà hoặc góc đọc sách nơi có gió thoảng để hương hoa nhài và hương thảo khuếch tán tự nhiên.',
    companion_planting_tip_en: 'Group tea herbs near your patio reading nook or outdoor bench where gentle breezes circulate natural aromatherapy scents.'
  },
  {
    id: 'bo-phong-thuy-chieu-tai',
    slug: 'bo-phong-thuy-chieu-tai',
    title: 'Bộ Cây Phong Thủy Chiêu Tài & Hưng Vượng',
    title_en: 'Prosperity & Harmonious Feng Shui Suite',
    subtitle: 'Kích hoạt tài lộc, cân bằng ngũ hành, mang lại bình an cho gia đạo',
    subtitle_en: 'Attract prosperity, balance the five elements, and bring peace to home',
    description: 'Tập hợp các loài cây mang biểu tượng may mắn, tài lộc dồi dào và thịnh vượng bền vững cho gia chủ: Kim tiền, Kim ngân bện thắt, Lựu đỏ lùn phú quý, Trúc phú quý và Bonsai lộc vừng kiêu sa.',
    description_en: 'Cultivate abundance and harmonic flow with esteemed botanical symbols of fortune, perseverance, and flourishing prosperity.',
    icon: '🎋',
    badge: 'Chiêu Tài Hút Lộc',
    badge_en: 'Prosperity Magnet',
    themeColor: 'amber',
    plantIds: ['orn-04', 'orn-07', 'fruit-05', 'orn-14', 'orn-13', 'fruit-06', 'orn-17', 'orn-19', 'fruit-25', 'orn-22', 'orn-24', 'orn-25'],
    benefits: [
      'Ngũ hành Mộc tương sinh Hỏa đem đến sinh khí dồi dào',
      'Lá xanh bóng quanh năm tượng trưng cho tài chính vững chắc',
      'Cây thế bonsai uy nghi nâng tầm đẳng cấp không gian sống'
    ],
    benefits_en: [
      'Wood element energy stimulates vitality and fresh beginnings',
      'Evergreen glossy foliage represents lasting abundance and resilience',
      'Artistic bonsai forms elevate home aesthetics and quiet dignity'
    ],
    companion_planting_tip: 'Đặt Kim Tiền hoặc Kim Ngân tại cung Tài Lộc (hướng Đông Nam của phòng khách) và cây Lựu đỏ lùn ngoài cửa đón ánh nắng.',
    companion_planting_tip_en: 'Position Money Trees in the southeast wealth corner of your living room, and dwarf pomegranates near entryways.'
  },
  {
    id: 'bo-cay-nguoi-moi-bat-dau',
    slug: 'bo-cay-nguoi-moi-bat-dau',
    title: 'Bộ Cây Bất Tử Dành Cho Người Mới Trồng',
    title_en: 'Foolproof Starter Garden (Cannot Kill)',
    subtitle: 'Sức sống kiên cường, quên tưới vài ngày vẫn xanh tốt mơn mởn',
    subtitle_en: 'Unstoppable resilience; stays vibrant even if watering is neglected',
    description: 'Lựa chọn hoàn hảo cho người bận rộn, người mới bắt đầu làm quen với cây trồng hoặc từng tự ti "trồng cây nào chết cây đó". Các loài cây này có khả năng tự phục hồi kỳ diệu.',
    description_en: 'The ultimate zero-stress starter kit for busy professionals who think they lack a green thumb. Highly forgiving varieties that bounce back easily.',
    icon: '🌱',
    badge: 'Cực Kỳ Dễ Sống',
    badge_en: 'Beginner Friendly',
    themeColor: 'blue',
    plantIds: ['herb-01', 'herb-03', 'fruit-02', 'orn-04', 'orn-06', 'herb-38', 'orn-20', 'orn-42', 'orn-44', 'orn-45', 'orn-48', 'herb-82', 'orn-53', 'orn-60'],
    benefits: [
      'Không yêu cầu kỹ thuật cắt tỉa hay bón phân phức tạp',
      'Sống tốt trong cả điều kiện thiếu sáng hoặc quên tưới 3-5 ngày',
      'Tỷ lệ nhân giống giâm cành thành công đạt trên 95%'
    ],
    benefits_en: [
      'No complicated soil formulations or frequent pruning required',
      'Endures low light and thrives through irregular watering schedules',
      'Over 95% cutting propagation success rate in plain tap water'
    ],
    companion_planting_tip: 'Sử dụng đất trộn sẵn tơi xốp có đá perlite và xơ dừa đã xử lý chát, tưới khi thấy mặt đất se khô.',
    companion_planting_tip_en: 'Use standard well-aerated potting mix with perlite; simply water when the top inch of soil feels dry to the touch.'
  },
  {
    id: 'bo-duoi-muoi-con-trung',
    slug: 'bo-duoi-muoi-con-trung',
    title: 'Bộ Thảo Mộc Đuổi Muỗi Tự Nhiên',
    title_en: 'Natural Mosquito & Pest Repellent Shield',
    subtitle: 'Tinh dầu tự nhiên xua đuổi muỗi vằn, ruồi bọ mà không cần hóa chất',
    subtitle_en: 'Natural essential oil vapours deter mosquitoes safely without sprays',
    description: 'Hàng rào sinh học bảo vệ không gian sống của gia đình khỏi muỗi truyền sốt xuất huyết và côn trùng gây hại bằng chính hương thơm tự nhiên của các loại tinh dầu thực vật thơm mát.',
    description_en: 'An organic botanical shield to safeguard your family from mosquitoes and nuisance pests, powered by aromatic plant defenses.',
    icon: '🦟',
    badge: 'Đuổi Muỗi Tự Nhiên',
    badge_en: 'Eco Pest Shield',
    themeColor: 'emerald',
    plantIds: ['herb-16', 'orn-11', 'orn-03', 'herb-19', 'herb-01', 'herb-46', 'herb-91', 'herb-93'],
    benefits: [
      'Hàm lượng Citronella, Eucalyptol và Cineole gây ức chế cơ quan khứu giác của muỗi',
      'Hoàn toàn không độc hại cho trẻ sơ sinh và thú cưng như bình xịt hóa học',
      'Mỗi khi lướt tay qua lá, mùi hương tinh dầu tỏa ra sảng khoái tức thì'
    ],
    benefits_en: [
      'Citronella, Eucalyptol, and Cineole compounds confuse insect olfactory sensors',
      '100% safe around infants and pets with zero chemical aerosol residue',
      'Brushing past leaves naturally releases refreshing aromatic vapors'
    ],
    companion_planting_tip: 'Bố trí các chậu cây dọc theo lối đi, cửa sổ và cửa ban công phòng ngủ nơi gió lùa để tinh dầu khuếch tán vào nhà.',
    companion_planting_tip_en: 'Line windowsills, balcony doorways, and hallways with aromatic pots so drafts waft bug-deterring fragrances inside.'
  },
  {
    id: 'col-09',
    slug: 'bo-cay-da-dung-vuon-rung',
    title: 'Bộ Cây Đa Dụng & Vườn Rừng Bền Vững (ICRAF)',
    title_en: 'Multipurpose Trees & Food Forest Collection (ICRAF)',
    subtitle: 'Cố định đạm, chắn gió, giữ đất kết hợp thu hoạch hạt, tinh dầu & dược liệu',
    subtitle_en: 'Nitrogen-fixing, windbreak & soil-building trees yielding nuts, oils & NTFPs',
    description: 'Tuyển tập các loài cây thân gỗ và cây bụi đa dụng theo chuẩn ICRAF kết nối từ BĐS Đa Dụng tới Vườn Rừng 5 tầng: vừa cung cấp sản phẩm kinh tế ngắn-dài hạn vừa tái tạo đất và điều hòa vi khí hậu.',
    description_en: 'Curated ICRAF-aligned multipurpose trees and shrubs linking multi-use estates with five-strata food forests: delivering diversified yields while rebuilding soil and microclimates.',
    icon: '🌳',
    badge: 'ICRAF MPTS',
    badge_en: 'Agroforestry MPTS',
    themeColor: 'teal',
    plantIds: ['mpts-01', 'mpts-02', 'mpts-03', 'mpts-04', 'mpts-06', 'mpts-08', 'mpts-12', 'mpts-14', 'mpts-15', 'mpts-16', 'mpts-21', 'mpts-22', 'mpts-23', 'mpts-24', 'mpts-25', 'mpts-27', 'herb-10', 'herb-86', 'herb-83', 'fruit-33', 'orn-22'],
    benefits: [
      'Cộng sinh cố định đạm sinh học & bơm khoáng tầng sâu lên lớp đất mặt',
      'Tạo hàng rào sống, đai chắn gió bão và băng xanh cản lửa tự nhiên',
      'Đa dạng hóa dòng tiền ngắn – trung – dài hạn trên cùng một diện tích đất'
    ],
    benefits_en: [
      'Symbiotic nitrogen fixation and deep subsoil mineral cycling',
      'Living farm fences, storm windbreaks, and natural green firebreaks',
      'Multi-horizon revenue streams across short, medium, and long rotations'
    ],
    companion_planting_tip: 'Bố trí tầng vượt tán (Giổi xanh, Trám) kết hợp tầng trung chắn gió (Mắc ca, Quế) và băng đồng mức cố định đạm (Đậu triều, Đỗ mai, Cốt khí) theo chuẩn Permaculture.',
    companion_planting_tip_en: 'Pair emergent canopy trees (Magnolia, Canarium) with windbreak rows (Macadamia, Cinnamon) and nitrogen-fixing contour hedges (Pigeon pea, Gliricidia, Tephrosia).'
  },
  {
    id: 'col-10',
    slug: 'bo-thuc-vat-dac-huu-viet-nam',
    title: 'Bộ Báu Vật Thực Vật Đặc Hữu 100% Việt Nam',
    title_en: 'Strictly Endemic Flora of Vietnam Collection',
    subtitle: 'Những loài thực vật độc nhất trên Trái Đất chỉ phân bố tự nhiên tại Việt Nam',
    subtitle_en: 'Irreplaceable botanical species found naturally nowhere else on Earth',
    description: 'Tuyển tập các loài cổ thực vật, Trà hoa vàng, Lan hài, Sâm Ngọc Linh và thực vật đá vôi chỉ có duy nhất tại Việt Nam theo chuẩn Kew POWO, gắn liền hồ sơ IUCN, Nghị định 84/2021 và các Vườn Quốc Gia bảo tồn.',
    description_en: 'Curated strictly Vietnam-endemic conifers, cycads, golden camellias, slipper orchids, and Ngoc Linh ginseng documented with IUCN, Decree 84/2021, and national park links.',
    icon: '🏵️',
    badge: 'Đặc Hữu 100% VN',
    badge_en: '100% VN Endemic',
    themeColor: 'rose',
    plantIds: ['endemic-01', 'endemic-02', 'endemic-03', 'endemic-04', 'endemic-06', 'endemic-07', 'endemic-08', 'endemic-11', 'endemic-12', 'endemic-13', 'endemic-16', 'endemic-17', 'endemic-18', 'endemic-20', 'endemic-21', 'endemic-22', 'endemic-23', 'endemic-24', 'endemic-25', 'endemic-26', 'endemic-27', 'endemic-28', 'endemic-29', 'endemic-30', 'endemic-31', 'endemic-32', 'endemic-33', 'endemic-34', 'endemic-35', 'endemic-36', 'endemic-37', 'endemic-38', 'endemic-39', 'endemic-40', 'endemic-41', 'endemic-42', 'endemic-43', 'endemic-44', 'endemic-45', 'endemic-46', 'endemic-47', 'endemic-48', 'endemic-49', 'endemic-50', 'endemic-51', 'endemic-52', 'endemic-53', 'endemic-54', 'endemic-55', 'endemic-56', 'endemic-57', 'endemic-58', 'endemic-59', 'endemic-60', 'endemic-61', 'endemic-62', 'endemic-63', 'endemic-64', 'endemic-65', 'endemic-66', 'endemic-67', 'endemic-68', 'endemic-69', 'endemic-70', 'endemic-71', 'endemic-72', 'endemic-73', 'endemic-74', 'endemic-75', 'endemic-76', 'endemic-77', 'endemic-78', 'endemic-79', 'endemic-80', 'endemic-81', 'endemic-82', 'endemic-83', 'endemic-84', 'endemic-85', 'endemic-86', 'endemic-87', 'endemic-88', 'endemic-89', 'endemic-90', 'endemic-91', 'endemic-92', 'endemic-93', 'endemic-94', 'endemic-95', 'endemic-96', 'endemic-97', 'endemic-98', 'endemic-99', 'endemic-100', 'endemic-101', 'endemic-102', 'endemic-103', 'endemic-104', 'endemic-105', 'endemic-106', 'endemic-107', 'endemic-108', 'endemic-109', 'endemic-110', 'endemic-111', 'endemic-112', 'endemic-113', 'endemic-114', 'endemic-115', 'endemic-116', 'endemic-117'],
    benefits: [
      'Chuẩn phân bố đặc hữu nghiêm ngặt 100% tại Việt Nam theo Royal Botanic Gardens, Kew (POWO)',
      'Ẩn tọa độ GPS chi tiết chống săn trộm & minh bạch tình trạng IUCN / CITES / NĐ 84',
      'Kết nối trực tiếp tới 22 Vườn Quốc Gia và nguồn giống nhân tạo hợp pháp'
    ],
    benefits_en: [
      'Verified 100% Vietnam-only natural distribution per Royal Botanic Gardens, Kew (POWO)',
      'Anti-poaching coordinate masking with clear IUCN, CITES & Decree 84/2021 legal status',
      'Direct links to Vietnam National Parks and legal ex-situ conservation nurseries'
    ],
    companion_planting_tip: 'Với các loài được phép nhân giống hợp pháp (Trà hoa vàng, Hải đường, Cẩm cù, Thu hải đường karst), luôn chọn cây giâm cành/nuôi cấy mô từ vườn ươm và tuyệt đối nói KHÔNG với cây khai thác rừng tự nhiên.',
    companion_planting_tip_en: 'For legally propagated endemics, choose only nursery cuttings or lab-flasked seedlings and strictly refuse wild-dug forest plants.'
  },
  {
    id: 'col-11',
    slug: 'bo-bao-quan-rau-cu-qua-sau-thu-hoach',
    title: 'Bộ Cẩm Nang Bảo Quản Rau - Củ - Quả Chuẩn UC Davis & FAO',
    title_en: 'UC Davis & FAO Post-Harvest Produce Preservation Kit',
    subtitle: 'Giữ tươi rau lá 14 ngày, củ quả 3–6 tháng, cấp đông & lên men an toàn không lãng phí',
    subtitle_en: 'Keep greens crisp 14 days, roots 3–6 months, plus safe freezing, drying & fermentation',
    description: 'Tuyển tập 20 quy trình bảo quản nông sản sau thu hoạch chuẩn hóa theo UC Davis Postharvest Technology Center, FAO, VIAEP và USDA/FDA: kiểm soát nhiệt độ, độ ẩm RH%, khí Ethylene, hong vỏ Curing, chần cấp đông, sấy khô và phòng tránh độc tố thực phẩm tại nhà.',
    description_en: '20 science-backed post-harvest preservation protocols aligned with UC Davis, FAO, VIAEP, and USDA/FDA: temperature/RH zoning, ethylene separation, root curing, blanch-freezing, dehydration, lacto-fermentation, and home food safety.',
    icon: '🧊',
    badge: 'Sau Thu Hoạch',
    badge_en: 'Post-Harvest',
    themeColor: 'blue',
    plantIds: ['pres-01', 'pres-02', 'pres-03', 'pres-04', 'pres-05', 'pres-06', 'pres-07', 'pres-08', 'pres-09', 'pres-10', 'pres-11', 'pres-12', 'pres-13', 'pres-14', 'pres-15', 'pres-16', 'pres-17', 'pres-18', 'pres-19', 'pres-20'],
    benefits: [
      'Giảm 40–60% lượng rau củ quả bị héo úng, thâm lạnh và bỏ phí trong gia đình',
      'Chuẩn hóa bảng nhiệt độ, độ ẩm RH% và tách nhóm khí Ethylene theo UC Davis & FAO',
      'Kiểm soát an toàn thực phẩm tuyệt đối: phòng Botulinum, Aflatoxin, Solanine & Nitrit'
    ],
    benefits_en: [
      'Cuts household produce spoilage, chilling injury, and food waste by 40–60%',
      'Quantified temperature, RH%, and ethylene zoning aligned with UC Davis & FAO',
      'Comprehensive home food-safety barriers against Botulinum, Aflatoxin, Solanine & Nitrite'
    ],
    companion_planting_tip: 'Bắt đầu ngay bằng Bản đồ tách nhóm Ethylene trong tủ lạnh (pres-05) và kỹ thuật quay ráo nước rau lá (pres-01) để thấy hiệu quả giữ tươi tăng gấp đôi ngay trong tuần đầu tiên.',
    companion_planting_tip_en: 'Start with the Fridge Ethylene Zoning Map (pres-05) and spin-dry leafy green protocol (pres-01) to double produce freshness in your first week.'
  }
];

export interface SubCategory {
  id: string;
  category: PlantCategory;
  name: string;
  name_en: string;
  icon: string;
  description: string;
  description_en: string;
}

export const SUBCATEGORIES: SubCategory[] = [
  // Herb
  { id: 'tri-ho-ho-hap', category: 'herb', name: 'Trị Ho & Hô Hấp', name_en: 'Cough & Respiratory', icon: '🫁', description: 'Thảo dược tinh dầu trị ho đờm, khản tiếng, viêm họng hạt', description_en: 'Herbs for sore throat, chronic cough, and clear lungs' },
  { id: 'thanh-nhiet-giai-doc', category: 'herb', name: 'Thanh Nhiệt & Giải Độc', name_en: 'Cooling & Detox', icon: '💧', description: 'Mát gan, hạ sốt, lợi tiểu, đào thải độc tố cơ thể', description_en: 'Cooling teas, fever relief, and liver detoxification' },
  { id: 'xuong-khop-phong-han', category: 'herb', name: 'Xương Khớp & Phong Hàn', name_en: 'Joints & Warming', icon: '🦴', description: 'Ấm kinh lạc, trừ phong thấp, giảm đau nhức xương khớp', description_en: 'Herbal warming and relief for joints and muscles' },
  { id: 'bo-huyet-duong-sinh', category: 'herb', name: 'Bổ Huyết & Dưỡng Sinh', name_en: 'Vitality & Blood Tonic', icon: '✨', description: 'Bổ khí huyết, an thần ngủ ngon, tăng cường sinh lực', description_en: 'Deep sleep, vital circulation, and herbal tonics' },
  { id: 'tra-thao-moc-tieu-hoa', category: 'herb', name: 'Trà Thảo Mộc & Tiêu Hóa', name_en: 'Herbal Tea & Digestion', icon: '🍵', description: 'Trà thảo mộc thơm lành, êm dạ dày, hỗ trợ tiêu hóa', description_en: 'Aromatic infusions for gut and stomach comfort' },

  // Fruit
  { id: 'cam-chanh-gia-vi', category: 'fruit', name: 'Họ Cam Chanh & Gia Vị', name_en: 'Citrus & Kitchen Staples', icon: '🍋', description: 'Chanh, quất, tắc sai hoa đậu quả bốn mùa thơm mát', description_en: 'Year-round citrus fruits and culinary essentials' },
  { id: 'cay-bui-qua-mong', category: 'fruit', name: 'Cây Bụi & Quả Mọng', name_en: 'Berries & Bush Fruits', icon: '🫐', description: 'Dâu tằm, dâu tây, việt quất, ổi lê trĩu quả', description_en: 'Compact berry bushes and heavy-bearing fruit varieties' },
  { id: 'than-go-lun-ghep', category: 'fruit', name: 'Thân Gỗ Lùn Ghép Bonsai', name_en: 'Dwarf Grafted Trees', icon: '🌳', description: 'Cóc Thái, sung Mỹ, lựu đỏ, nho thân gỗ thuần chậu', description_en: 'Dwarf container trees yielding bountiful sweet fruits' },
  { id: 'day-leo-gian-qua', category: 'fruit', name: 'Dây Leo Giàn Ăn Quả', name_en: 'Fruiting Vines & Climbers', icon: '🍇', description: 'Nho leo giàn vừa cho bóng mát vừa sai chùm quả ngọt', description_en: 'Shading vines bearing delicious fruit clusters' },

  // Ornamental
  { id: 'loc-khong-khi-nasa', category: 'ornamental', name: 'Thanh Lọc Không Khí (NASA)', name_en: 'NASA Air Purifiers', icon: '🛡️', description: 'Hút formaldehyde, benzen, nhả oxy ban đêm cho giấc ngủ ngon', description_en: 'NASA verified air cleansers for healthy bedrooms' },
  { id: 'bonsai-huong-thom', category: 'ornamental', name: 'Bonsai Hương Thơm & Hoa', name_en: 'Fragrant Bonsai & Flowers', icon: '🌸', description: 'Mai chiếu thủy, hoa nhài, hoa hồng, hương thảo thơm ngát', description_en: 'Artistic bonsai and sweet lingering floral fragrance' },
  { id: 'phong-thuy-tai-loc', category: 'ornamental', name: 'Phong Thủy Tài Lộc', name_en: 'Feng Shui & Prosperity', icon: '🎋', description: 'Kim tiền, kim ngân, trúc phú quý thu hút tài vận bình an', description_en: 'Good fortune, auspicious greenery, and prosperity' },
  { id: 'kieng-la-nhiet-doi', category: 'ornamental', name: 'Kiểng Lá Nhiệt Đới & Decor', name_en: 'Tropical Foliage Decor', icon: '🌿', description: 'Monstera lá xẻ, trầu bà thanh xuân, sen đá móng rồng', description_en: 'Architectural foliage and stunning interior green accents' },

  // Space (Không Gian & Phương Pháp)
  { id: 'ban-cong-chung-cu', category: 'space', name: 'Ban Công Chung Cư', name_en: 'Apartment Balconies', icon: '🏢', description: 'Thiết kế vườn vi khí hậu tối ưu diện tích 2-6m²', description_en: 'Micro-climate balcony gardens tailored for 2-6m² apartments' },
  { id: 'san-thuong-nhiet-doi', category: 'space', name: 'Sân Thượng Nhiệt Đới', name_en: 'Rooftop Micro-Farms', icon: '☀️', description: 'Vườn sân thượng đa tầng chống nóng và chịu gió bão đô thị', description_en: 'Multi-layered cooling rooftop farms built for intense urban heat' },
  { id: 'vuon-tuong-dung', category: 'space', name: 'Vườn Tường Đứng & Khung Treo', name_en: 'Vertical Living Walls', icon: '📐', description: 'Mô đun tường xanh tiết kiệm mặt sàn và tự động tưới ngấm', description_en: 'Space-saving modular vertical gardens with automated wick irrigation' },

  // Recycle (Tái Chế & Sáng Chế)
  { id: 'u-rac-huu-co', category: 'recycle', name: 'Ủ Rác Hữu Cơ & Phân Trùn', name_en: 'Compost & Vermiculture', icon: '🪱', description: 'Bokashi, thùng ủ rác nhà bếp không mùi và nuôi trùn quế tại nhà', description_en: 'Odorless kitchen bokashi composting and home vermiculture systems' },
  { id: 'thuy-canh-tu-che', category: 'recycle', name: 'Thủy Canh & Aquaponics Tự Chế', name_en: 'DIY Hydro/Aquaponics', icon: '🐟', description: 'Hệ thống tuần hoàn khép kín từ vật liệu tái chế gia dụng', description_en: 'Circular recirculating plant-fish systems crafted from recycled materials' },
  { id: 'he-thong-tuoi-tu-dong', category: 'recycle', name: 'Tưới Tự Động & Chậu Tái Chế', name_en: 'Auto Drip & Recycled Pots', icon: '💧', description: 'Bộ tưới bấc ngấm và chậu trồng thông minh từ chai nhựa cũ', description_en: 'Smart self-watering capillary pots and drip setups from repurposed bottles' },

  // Culinary (Ẩm Thực & Dưỡng Sinh)
  { id: 'tra-thao-duoc-duong-sinh', category: 'culinary', name: 'Trà Thảo Dược Dưỡng Sinh', name_en: 'Herbal Elixirs & Teas', icon: '🫖', description: 'Công thức sấy lạnh, phối trà thảo mộc thanh lọc và định tâm', description_en: 'Artisan cold-dried herbal blends for cellular detox and mindfulness' },
  { id: 'siro-chua-lanh', category: 'culinary', name: 'Siro & Cồn Thuốc Tự Nhiên', name_en: 'Healing Syrups & Tinctures', icon: '🍯', description: 'Siro trị ho ngâm đường phèn mật ong và cồn chiết thảo mộc dân gian', description_en: 'Raw honey syrups and artisanal herbal folk tinctures' },
  { id: 'gia-vi-len-men', category: 'culinary', name: 'Gia Vị & Lên Men Sinh Học', name_en: 'Fermented Herbs & Seasonings', icon: '🧂', description: 'Muối thảo mộc, giấm hoa quả và tương ớt men vi sinh tự nhiên', description_en: 'Probiotic herb salts, botanical vinegars, and artisanal hot sauces' },

  // Forest (Rừng & Khu Sinh Thái)
  { id: 'rung-nguyen-sinh', category: 'forest', name: 'Rừng Nguyên Sinh & Vườn Quốc Gia', name_en: 'Primary Forests & National Parks', icon: '🌲', description: 'Hệ sinh thái cổ thụ nghìn năm và đa dạng sinh học cốt lõi', description_en: 'Ancient primeval forest canopies and core biodiversity sanctuaries' },
  { id: 'khu-bao-ton-sinh-thai', category: 'forest', name: 'Khu Dự Trữ Sinh Quyển & Bảo Tồn', name_en: 'Biosphere Reserves', icon: '🏞️', description: 'Các vùng sinh thái đệm, rạn san hô và hành lang bảo tồn động thực vật', description_en: 'Buffer conservation corridors, marine sanctuaries, and protected biomes' },
  { id: 'vung-ngap-nuoc-rung-ngap-man', category: 'forest', name: 'Rừng Ngập Mặn & Vùng Ngập Nước', name_en: 'Mangroves & Wetland Biomes', icon: '🦀', description: 'Lá chắn sóng xanh, đầm lầy Ramsar và bể hấp thụ carbon khổng lồ', description_en: 'Coastal green tidal shields, Ramsar wetlands, and blue carbon sinks' },

  // Multipurpose (Cây Đa Dụng - ICRAF MPTS)
  { id: 'co-dinh-dam-cai-tao-dat', category: 'multipurpose', name: 'Cố Định Đạm & Cải Tạo Đất', name_en: 'Nitrogen-Fixing & Soil Builders', icon: '🌱', description: 'Cộng sinh cố định đạm, cắt tỉa tủ gốc phân xanh và chống xói mòn đất dốc', description_en: 'Symbiotic N₂ fixers for chop-and-drop mulch and contour slope protection' },
  { id: 'lam-san-ngoai-go-duoc-lieu', category: 'multipurpose', name: 'Lâm Sản Ngoài Gỗ & Dược Liệu Thân Gỗ', name_en: 'NTFPs, Oils & Woody Medicinals', icon: '🌿', description: 'Thu hoạch vỏ, hạt, tinh dầu, nhựa và hoa mật kết hợp giữ đất đầu nguồn', description_en: 'Sustainable bark, seed oil, essential oil, resin, and watershed canopy' },
  { id: 'hang-rao-sinh-hoc-chan-gio', category: 'multipurpose', name: 'Hàng Rào Sinh Học & Chắn Gió', name_en: 'Living Fences & Windbreaks', icon: '🛡️', description: 'Hàng rào gai/xanh bảo vệ trang trại, đai chắn gió bão và điều hòa vi khí hậu', description_en: 'Living security hedges, storm shelterbelts, and microclimate buffers' },
  { id: 'cay-khung-vuon-rung-sinh-khoi', category: 'multipurpose', name: 'Cây Khung Vườn Rừng & Sinh Khối', name_en: 'Canopy, Apiculture & Biomass', icon: '🌳', description: 'Tầng tán cao vườn rừng 5 tầng, cây di sản, nguồn mật ong và tích lũy carbon', description_en: 'Emergent food-forest anchors, heritage species, bee forage, and carbon sinks' },

  // Endemic (Đặc Hữu Việt Nam - 100% Native to Vietnam)
  { id: 'hat-tran-tue-dac-huu', category: 'endemic', name: 'Hạt Trần & Tuế Đặc Hữu', name_en: 'Endemic Conifers & Cycads', icon: '🌲', description: 'Thông lá dẹt, Hoàng đàn Hữu Liên, Dẻ tùng và các loài Tuế đặc hữu Việt Nam', description_en: 'Ancient flat-needled pine, cypress, yew, and karst cycads native only to Vietnam' },
  { id: 'tra-hoa-vang-dac-huu', category: 'endemic', name: 'Trà & Hải Đường Đặc Hữu', name_en: 'Endemic Camellias', icon: '🌼', description: 'Trà hoa vàng Tam Đảo, Cúc Phương, Cát Tiên và Hải đường cổ truyền Việt Nam', description_en: 'Rare golden camellias and traditional Hai Duong strictly endemic to Vietnam' },
  { id: 'lan-dac-huu-viet-nam', category: 'endemic', name: 'Lan Hài & Lan Đặc Hữu', name_en: 'Endemic Orchids', icon: '🌺', description: 'Lan hài Việt Nam, Hài hồng, Hài Xuân Cảnh và các loài phong lan núi cao đặc hữu', description_en: 'Critically rare slipper orchids and montane epiphytes exclusive to Vietnam' },
  { id: 'thao-moc-karst-quoc-bao', category: 'endemic', name: 'Quốc Bảo, Nắp Ấm & Karst', name_en: 'National Treasures & Karst Flora', icon: '🏵️', description: 'Sâm Ngọc Linh, Nắp ấm Thorel, Cẩm cù, Tỏi rừng và Thu hải đường đá vôi đặc hữu', description_en: 'Ngoc Linh ginseng, rediscovered pitcher plants, hoyas, and limestone karst endemics' },
  { id: 'co-cau-dac-huu', category: 'endemic', name: 'Cọ & Cau Đặc Hữu', name_en: 'Endemic Palms', icon: '🌴', description: 'Cọ Hạ Long trên đảo đá vôi và Cau chuột Cát Tiên dưới tán rừng ngập theo mùa', description_en: 'Ha Long fan palm on limestone islands and the Cat Tien pinanga of seasonally flooded forest' },
  { id: 'thuoc-nam-duoc-lieu-dac-huu', category: 'endemic', name: 'Thuốc Nam & Dược Liệu Đặc Hữu', name_en: 'Endemic Medicinal Plants', icon: '🌿', description: 'Sâm Ngọc Linh, Sâm Langbiang, Khổ sâm cho lá, Vù hương, Bổ béo đen và chi Gừng đen Distichochlamys chỉ có duy nhất tại Việt Nam', description_en: 'Ngoc Linh & Langbiang ginsengs, Croton tonkinensis, Cinnamomum balansae, and endemic Distichochlamys medicinal gingers native solely to Vietnam' },

  // Preservation (Bảo Quản Rau - Củ - Quả - UC Davis / FAO / VIAEP)
  { id: 'bao-quan-rau-la-thao-moc', category: 'preservation', name: 'Rau Lá, Thảo Mộc & Nấm Tươi', name_en: 'Leafy Greens, Herbs & Mushrooms', icon: '🥬', description: 'Giữ tươi rau cải, xà lách, húng quế, nấm, rút nhiệt Hydro-cooling & tách nhóm Ethylene', description_en: 'Crisp leafy greens, chilling-safe herbs, dry mushrooms, hydro-cooling & ethylene zoning' },
  { id: 'bao-quan-cu-hat-nhiet-do-thuong', category: 'preservation', name: 'Củ, Hạt & Quả Nhiệt Độ Thường', name_en: 'Ambient Curing & Dry Storage', icon: '🥔', description: 'Hong vỏ khoai lang khoai tây, hành tỏi khô, bí đỏ nguyên trái, chôn cát ẩm & chống mọt hạt', description_en: 'Root curing, dry alliums, winter squash, damp sand clamps & hermetic weevil-free seeds' },
  { id: 'bao-quan-trai-cay-do-chin', category: 'preservation', name: 'Trái Cây Tươi & Điều Khiển Độ Chín', name_en: 'Fresh Fruits & Ripening Control', icon: '🥭', description: 'Ủ chín bơ xoài chuối, giữ hương cà chua dưa leo, cam bưởi, chống mốc quả mọng & HWT 52°C', description_en: 'Tropical ripening control, 10–13°C fruiting veggies, citrus curing, berries & hot water treatment' },
  { id: 'cap-dong-say-kho-len-men', category: 'preservation', name: 'Cấp Đông, Sấy Khô, Lên Men & ATTP', name_en: 'Freezing, Drying, Fermenting & Safety', icon: '🫙', description: 'Chần sơ cấp đông, sấy thảo mộc trái cây, muối chua Lactic 2–3%, Water-bath & an toàn thực phẩm', description_en: 'Blanch-freezing, low-temp dehydration, lacto-fermentation, water-bath canning & food safety' }
];

const PLANT_SUBCATEGORY_MAP: Record<string, string> = {
  // Herb
  'herb-01': 'tri-ho-ho-hap',
  'herb-02': 'tri-ho-ho-hap',
  'herb-11': 'tri-ho-ho-hap',
  'herb-24': 'tri-ho-ho-hap',
  'herb-03': 'thanh-nhiet-giai-doc',
  'herb-09': 'thanh-nhiet-giai-doc',
  'herb-12': 'thanh-nhiet-giai-doc',
  'herb-13': 'thanh-nhiet-giai-doc',
  'herb-14': 'thanh-nhiet-giai-doc',
  'herb-05': 'xuong-khop-phong-han',
  'herb-06': 'xuong-khop-phong-han',
  'herb-07': 'xuong-khop-phong-han',
  'herb-17': 'xuong-khop-phong-han',
  'herb-22': 'xuong-khop-phong-han',
  'herb-04': 'bo-huyet-duong-sinh',
  'herb-08': 'bo-huyet-duong-sinh',
  'herb-10': 'bo-huyet-duong-sinh',
  'herb-15': 'bo-huyet-duong-sinh',
  'herb-21': 'bo-huyet-duong-sinh',
  'herb-16': 'tra-thao-moc-tieu-hoa',
  'herb-18': 'tra-thao-moc-tieu-hoa',
  'herb-19': 'tra-thao-moc-tieu-hoa',
  'herb-20': 'tra-thao-moc-tieu-hoa',
  'herb-23': 'tra-thao-moc-tieu-hoa',
  'herb-25': 'tra-thao-moc-tieu-hoa',
  // Sprint 1 & Sprint 2 Herbs
  'herb-26': 'bo-huyet-duong-sinh',
  'herb-27': 'xuong-khop-phong-han',
  'herb-29': 'thanh-nhiet-giai-doc',
  'herb-30': 'tra-thao-moc-tieu-hoa',
  'herb-31': 'thanh-nhiet-giai-doc',
  'herb-34': 'bo-huyet-duong-sinh',
  'herb-36': 'xuong-khop-phong-han',
  'herb-37': 'bo-huyet-duong-sinh',
  'herb-38': 'thanh-nhiet-giai-doc',
  'herb-39': 'bo-huyet-duong-sinh',
  'herb-40': 'thanh-nhiet-giai-doc',
  'herb-41': 'xuong-khop-phong-han',
  'herb-42': 'thanh-nhiet-giai-doc',
  'herb-43': 'bo-huyet-duong-sinh',
  'herb-44': 'thanh-nhiet-giai-doc',
  'herb-45': 'bo-huyet-duong-sinh',
  'herb-46': 'tra-thao-moc-tieu-hoa',
  'herb-47': 'thanh-nhiet-giai-doc',
  'herb-48': 'tra-thao-moc-tieu-hoa',

  // Fruit
  'fruit-03': 'cam-chanh-gia-vi',
  'fruit-08': 'cam-chanh-gia-vi',
  'fruit-11': 'cay-bui-qua-mong',
  'fruit-12': 'cam-chanh-gia-vi',
  'fruit-14': 'day-leo-gian-qua',
  'fruit-01': 'cay-bui-qua-mong',
  'fruit-07': 'cay-bui-qua-mong',
  'fruit-15': 'than-go-lun-ghep',
  'fruit-02': 'than-go-lun-ghep',
  'fruit-04': 'than-go-lun-ghep',
  'fruit-05': 'than-go-lun-ghep',
  'fruit-06': 'than-go-lun-ghep',
  'fruit-10': 'than-go-lun-ghep',
  'fruit-13': 'cay-bui-qua-mong',
  'fruit-09': 'day-leo-gian-qua',
  // Sprint 1, 2 & 3 Fruits
  'fruit-17': 'cay-bui-qua-mong',
  'fruit-18': 'cay-bui-qua-mong',
  'fruit-19': 'cay-bui-qua-mong',
  'fruit-20': 'day-leo-gian-qua',
  'fruit-21': 'cam-chanh-gia-vi',
  'fruit-22': 'cam-chanh-gia-vi',
  'fruit-23': 'day-leo-gian-qua',
  'fruit-24': 'day-leo-gian-qua',
  'fruit-25': 'than-go-lun-ghep',
  'fruit-26': 'than-go-lun-ghep',
  'fruit-27': 'than-go-lun-ghep',
  'fruit-28': 'than-go-lun-ghep',
  'fruit-29': 'than-go-lun-ghep',
  'fruit-30': 'cam-chanh-gia-vi',
  'fruit-31': 'cay-bui-qua-mong',

  // Ornamental
  'orn-03': 'loc-khong-khi-nasa',
  'orn-06': 'loc-khong-khi-nasa',
  'orn-08': 'loc-khong-khi-nasa',
  'orn-01': 'bonsai-huong-thom',
  'orn-02': 'bonsai-huong-thom',
  'orn-11': 'phong-thuy-tai-loc',
  'orn-12': 'kieng-la-nhiet-doi',
  'orn-13': 'loc-khong-khi-nasa',
  'orn-04': 'phong-thuy-tai-loc',
  'orn-07': 'loc-khong-khi-nasa',
  'orn-14': 'phong-thuy-tai-loc',
  'orn-05': 'kieng-la-nhiet-doi',
  'orn-09': 'kieng-la-nhiet-doi',
  'orn-10': 'loc-khong-khi-nasa',
  'orn-15': 'phong-thuy-tai-loc',
  // Sprint 2 & 3 Ornamentals
  'orn-16': 'kieng-la-nhiet-doi',
  'orn-17': 'phong-thuy-tai-loc',
  'orn-18': 'loc-khong-khi-nasa',
  'orn-19': 'bonsai-huong-thom',
  'orn-20': 'kieng-la-nhiet-doi',
  'orn-21': 'bonsai-huong-thom',
  'orn-22': 'phong-thuy-tai-loc',
  'orn-23': 'loc-khong-khi-nasa',
  'orn-24': 'phong-thuy-tai-loc',
  'orn-25': 'bonsai-huong-thom',
  'orn-26': 'loc-khong-khi-nasa',

  // 4 New Categories Sample Items
  'space-01': 'ban-cong-chung-cu',
  'recycle-01': 'he-thong-tuoi-tu-dong',
  'culinary-01': 'siro-chua-lanh',
  'forest-01': 'rung-nguyen-sinh',

  // Milestone 3 New Items (space-02..05, recycle-02..05, culinary-02..05, forest-02..05)
  'space-02': 'san-thuong-nhiet-doi',
  'space-03': 'vuon-tuong-dung',
  'space-04': 'ban-cong-chung-cu',
  'space-05': 'san-thuong-nhiet-doi',

  'recycle-02': 'u-rac-huu-co',
  'recycle-03': 'he-thong-tuoi-tu-dong',
  'recycle-04': 'u-rac-huu-co',
  'recycle-05': 'thuy-canh-tu-che',

  'culinary-02': 'tra-thao-duoc-duong-sinh',
  'culinary-03': 'tra-thao-duoc-duong-sinh',
  'culinary-04': 'gia-vi-len-men',
  'culinary-05': 'gia-vi-len-men',

  'forest-02': 'rung-nguyen-sinh',
  'forest-03': 'rung-nguyen-sinh',
  'forest-04': 'khu-bao-ton-sinh-thai',
  'forest-05': 'vung-ngap-nuoc-rung-ngap-man',

  // Milestone 4 New Items (space-06..10, recycle-06..10, culinary-06..10, forest-06..10)
  'space-06': 'san-thuong-nhiet-doi',
  'space-07': 'vuon-tuong-dung',
  'space-08': 'ban-cong-chung-cu',
  'space-09': 'vuon-tuong-dung',
  'space-10': 'san-thuong-nhiet-doi',

  'recycle-06': 'u-rac-huu-co',
  'recycle-07': 'he-thong-tuoi-tu-dong',
  'recycle-08': 'u-rac-huu-co',
  'recycle-09': 'thuy-canh-tu-che',
  'recycle-10': 'he-thong-tuoi-tu-dong',

  'culinary-06': 'siro-chua-lanh',
  'culinary-07': 'gia-vi-len-men',
  'culinary-08': 'tra-thao-duoc-duong-sinh',
  'culinary-09': 'siro-chua-lanh',
  'culinary-10': 'gia-vi-len-men',

  'forest-06': 'khu-bao-ton-sinh-thai',
  'forest-07': 'khu-bao-ton-sinh-thai',
  'forest-08': 'rung-nguyen-sinh',
  'forest-09': 'vung-ngap-nuoc-rung-ngap-man',
  'forest-10': 'vung-ngap-nuoc-rung-ngap-man',

  // Milestone 5 Final Items (space-11..15, recycle-11..15, culinary-11..15, forest-11..15)
  'space-11': 'san-thuong-nhiet-doi',
  'space-12': 'ban-cong-chung-cu',
  'space-13': 'vuon-tuong-dung',
  'space-14': 'san-thuong-nhiet-doi',
  'space-15': 'ban-cong-chung-cu',

  'recycle-11': 'u-rac-huu-co',
  'recycle-12': 'thuy-canh-tu-che',
  'recycle-13': 'he-thong-tuoi-tu-dong',
  'recycle-14': 'u-rac-huu-co',
  'recycle-15': 'thuy-canh-tu-che',

  'culinary-11': 'tra-thao-duoc-duong-sinh',
  'culinary-12': 'gia-vi-len-men',
  'culinary-13': 'siro-chua-lanh',
  'culinary-14': 'tra-thao-duoc-duong-sinh',
  'culinary-15': 'gia-vi-len-men',

  'forest-11': 'khu-bao-ton-sinh-thai',
  'forest-12': 'vung-ngap-nuoc-rung-ngap-man',
  'forest-13': 'khu-bao-ton-sinh-thai',
  'forest-14': 'rung-nguyen-sinh',
  'forest-15': 'rung-nguyen-sinh',

  // Đợt 1 Bổ sung (Sprint 1 - 3: 50 bài, 161 -> 210)
  'herb-49': 'tri-ho-ho-hap',
  'herb-50': 'tri-ho-ho-hap',
  'herb-51': 'thanh-nhiet-giai-doc',
  'herb-52': 'tra-thao-moc-tieu-hoa',
  'herb-53': 'tri-ho-ho-hap',
  'herb-54': 'bo-huyet-duong-sinh',
  'herb-55': 'xuong-khop-phong-han',
  'herb-56': 'bo-huyet-duong-sinh',
  'herb-57': 'bo-huyet-duong-sinh',
  'herb-58': 'tra-thao-moc-tieu-hoa',
  'herb-59': 'thanh-nhiet-giai-doc',
  'herb-60': 'tri-ho-ho-hap',
  'herb-61': 'bo-huyet-duong-sinh',
  'herb-62': 'thanh-nhiet-giai-doc',

  'fruit-32': 'than-go-lun-ghep',
  'fruit-33': 'than-go-lun-ghep',
  'fruit-34': 'cam-chanh-gia-vi',
  'fruit-35': 'cam-chanh-gia-vi',
  'fruit-36': 'cam-chanh-gia-vi',
  'fruit-37': 'than-go-lun-ghep',
  'fruit-38': 'day-leo-gian-qua',
  'fruit-39': 'than-go-lun-ghep',
  'fruit-40': 'cay-bui-qua-mong',
  'fruit-41': 'than-go-lun-ghep',
  'fruit-42': 'than-go-lun-ghep',
  'fruit-43': 'than-go-lun-ghep',

  'orn-27': 'phong-thuy-tai-loc',
  'orn-28': 'loc-khong-khi-nasa',
  'orn-29': 'kieng-la-nhiet-doi',
  'orn-30': 'bonsai-huong-thom',
  'orn-31': 'bonsai-huong-thom',
  'orn-32': 'phong-thuy-tai-loc',
  'orn-33': 'loc-khong-khi-nasa',
  'orn-34': 'kieng-la-nhiet-doi',
  'orn-35': 'loc-khong-khi-nasa',
  'orn-36': 'bonsai-huong-thom',

  'space-16': 'ban-cong-chung-cu',
  'space-17': 'vuon-tuong-dung',
  'space-18': 'san-thuong-nhiet-doi',
  'space-19': 'ban-cong-chung-cu',

  'recycle-16': 'u-rac-huu-co',
  'recycle-17': 'u-rac-huu-co',
  'recycle-18': 'he-thong-tuoi-tu-dong',
  'recycle-19': 'he-thong-tuoi-tu-dong',

  'culinary-16': 'tra-thao-duoc-duong-sinh',
  'culinary-17': 'siro-chua-lanh',
  'culinary-18': 'tra-thao-duoc-duong-sinh',

  'forest-16': 'vung-ngap-nuoc-rung-ngap-man',
  'forest-17': 'rung-nguyen-sinh',
  'forest-18': 'vung-ngap-nuoc-rung-ngap-man',

  // Đợt 2 Bổ sung (Sprint 5 - 7: 50 bài, 211 -> 260)
  'herb-63': 'tra-thao-moc-tieu-hoa',
  'herb-64': 'tra-thao-moc-tieu-hoa',
  'herb-65': 'tra-thao-moc-tieu-hoa',
  'herb-66': 'tra-thao-moc-tieu-hoa',
  'herb-67': 'tri-ho-ho-hap',
  'herb-68': 'tra-thao-moc-tieu-hoa',
  'herb-69': 'xuong-khop-phong-han',
  'herb-70': 'xuong-khop-phong-han',
  'herb-71': 'tri-ho-ho-hap',
  'herb-72': 'thanh-nhiet-giai-doc',
  'herb-73': 'xuong-khop-phong-han',
  'herb-74': 'thanh-nhiet-giai-doc',
  'herb-75': 'tra-thao-moc-tieu-hoa',
  'herb-76': 'tra-thao-moc-tieu-hoa',
  'herb-77': 'bo-huyet-duong-sinh',
  'herb-78': 'thanh-nhiet-giai-doc',
  'herb-79': 'thanh-nhiet-giai-doc',
  'herb-80': 'tri-ho-ho-hap',

  'fruit-44': 'than-go-lun-ghep',
  'fruit-45': 'than-go-lun-ghep',
  'fruit-46': 'than-go-lun-ghep',
  'fruit-47': 'than-go-lun-ghep',
  'fruit-48': 'than-go-lun-ghep',
  'fruit-49': 'cay-bui-qua-mong',
  'fruit-50': 'cay-bui-qua-mong',
  'fruit-51': 'cay-bui-qua-mong',
  'fruit-52': 'cay-bui-qua-mong',
  'fruit-53': 'than-go-lun-ghep',
  'fruit-54': 'than-go-lun-ghep',
  'fruit-55': 'cam-chanh-gia-vi',
  'fruit-56': 'than-go-lun-ghep',
  'fruit-57': 'day-leo-gian-qua',

  'orn-37': 'bonsai-huong-thom',
  'orn-38': 'bonsai-huong-thom',
  'orn-39': 'bonsai-huong-thom',
  'orn-40': 'bonsai-huong-thom',
  'orn-41': 'bonsai-huong-thom',
  'orn-42': 'kieng-la-nhiet-doi',
  'orn-43': 'bonsai-huong-thom',
  'orn-44': 'loc-khong-khi-nasa',
  'orn-45': 'loc-khong-khi-nasa',
  'orn-46': 'loc-khong-khi-nasa',
  'orn-47': 'bonsai-huong-thom',
  'orn-48': 'phong-thuy-tai-loc',

  'space-20': 'san-thuong-nhiet-doi',
  'space-21': 'ban-cong-chung-cu',

  'recycle-20': 'u-rac-huu-co',

  'culinary-19': 'tra-thao-duoc-duong-sinh',

  'forest-19': 'rung-nguyen-sinh',
  'forest-20': 'rung-nguyen-sinh',

  // Đợt 3 Bổ sung (Sprint 9 - 11: 50 bài, 261 -> 310)
  'herb-81': 'tri-ho-ho-hap',
  'herb-82': 'tra-thao-moc-tieu-hoa',
  'herb-83': 'xuong-khop-phong-han',
  'herb-84': 'xuong-khop-phong-han',
  'herb-85': 'xuong-khop-phong-han',
  'herb-86': 'bo-huyet-duong-sinh',
  'herb-87': 'bo-huyet-duong-sinh',
  'herb-88': 'thanh-nhiet-giai-doc',
  'herb-89': 'thanh-nhiet-giai-doc',
  'herb-90': 'thanh-nhiet-giai-doc',
  'herb-91': 'tri-ho-ho-hap',
  'herb-92': 'tri-ho-ho-hap',
  'herb-93': 'bo-huyet-duong-sinh',
  'herb-94': 'tri-ho-ho-hap',
  'herb-95': 'xuong-khop-phong-han',
  'herb-96': 'tri-ho-ho-hap',

  'fruit-58': 'day-leo-gian-qua',
  'fruit-59': 'day-leo-gian-qua',
  'fruit-60': 'day-leo-gian-qua',
  'fruit-61': 'day-leo-gian-qua',
  'fruit-62': 'day-leo-gian-qua',
  'fruit-63': 'cam-chanh-gia-vi',
  'fruit-64': 'cam-chanh-gia-vi',
  'fruit-65': 'cay-bui-qua-mong',
  'fruit-66': 'cay-bui-qua-mong',
  'fruit-67': 'cay-bui-qua-mong',
  'fruit-68': 'cay-bui-qua-mong',
  'fruit-69': 'than-go-lun-ghep',
  'fruit-70': 'than-go-lun-ghep',
  'fruit-71': 'than-go-lun-ghep',

  'orn-49': 'phong-thuy-tai-loc',
  'orn-50': 'kieng-la-nhiet-doi',
  'orn-51': 'kieng-la-nhiet-doi',
  'orn-52': 'kieng-la-nhiet-doi',
  'orn-53': 'kieng-la-nhiet-doi',
  'orn-54': 'kieng-la-nhiet-doi',
  'orn-55': 'kieng-la-nhiet-doi',
  'orn-56': 'kieng-la-nhiet-doi',
  'orn-57': 'bonsai-huong-thom',
  'orn-58': 'bonsai-huong-thom',
  'orn-59': 'bonsai-huong-thom',
  'orn-60': 'phong-thuy-tai-loc',

  'space-22': 'vuon-tuong-dung',
  'space-23': 'san-thuong-nhiet-doi',

  'recycle-21': 'thuy-canh-tu-che',
  'recycle-22': 'u-rac-huu-co',

  'culinary-20': 'siro-chua-lanh',
  'culinary-21': 'gia-vi-len-men',

  'forest-21': 'khu-bao-ton-sinh-thai',
  'forest-22': 'khu-bao-ton-sinh-thai',
  'forest-23': 'rung-nguyen-sinh',
  'forest-24': 'rung-nguyen-sinh',
  'forest-25': 'rung-nguyen-sinh',
  'forest-26': 'khu-bao-ton-sinh-thai',
  'forest-27': 'khu-bao-ton-sinh-thai',
  'forest-28': 'khu-bao-ton-sinh-thai',
  'forest-29': 'vung-ngap-nuoc-rung-ngap-man',
  'forest-30': 'vung-ngap-nuoc-rung-ngap-man',

  // Multipurpose Trees & Shrubs (mpts-01..28)
  'mpts-01': 'co-dinh-dam-cai-tao-dat',
  'mpts-02': 'co-dinh-dam-cai-tao-dat',
  'mpts-03': 'co-dinh-dam-cai-tao-dat',
  'mpts-04': 'co-dinh-dam-cai-tao-dat',
  'mpts-05': 'co-dinh-dam-cai-tao-dat',
  'mpts-21': 'co-dinh-dam-cai-tao-dat',
  'mpts-22': 'co-dinh-dam-cai-tao-dat',
  'mpts-06': 'lam-san-ngoai-go-duoc-lieu',
  'mpts-07': 'lam-san-ngoai-go-duoc-lieu',
  'mpts-08': 'lam-san-ngoai-go-duoc-lieu',
  'mpts-09': 'lam-san-ngoai-go-duoc-lieu',
  'mpts-10': 'lam-san-ngoai-go-duoc-lieu',
  'mpts-23': 'lam-san-ngoai-go-duoc-lieu',
  'mpts-24': 'lam-san-ngoai-go-duoc-lieu',
  'mpts-11': 'hang-rao-sinh-hoc-chan-gio',
  'mpts-12': 'hang-rao-sinh-hoc-chan-gio',
  'mpts-13': 'hang-rao-sinh-hoc-chan-gio',
  'mpts-14': 'hang-rao-sinh-hoc-chan-gio',
  'mpts-15': 'hang-rao-sinh-hoc-chan-gio',
  'mpts-25': 'hang-rao-sinh-hoc-chan-gio',
  'mpts-26': 'hang-rao-sinh-hoc-chan-gio',
  'mpts-16': 'cay-khung-vuon-rung-sinh-khoi',
  'mpts-17': 'cay-khung-vuon-rung-sinh-khoi',
  'mpts-18': 'cay-khung-vuon-rung-sinh-khoi',
  'mpts-19': 'cay-khung-vuon-rung-sinh-khoi',
  'mpts-20': 'cay-khung-vuon-rung-sinh-khoi',
  'mpts-27': 'cay-khung-vuon-rung-sinh-khoi',
  'mpts-28': 'cay-khung-vuon-rung-sinh-khoi',

  // Endemic Flora of Vietnam (endemic-01..20)
  'endemic-01': 'hat-tran-tue-dac-huu',
  'endemic-02': 'hat-tran-tue-dac-huu',
  'endemic-03': 'hat-tran-tue-dac-huu',
  'endemic-04': 'hat-tran-tue-dac-huu',
  'endemic-05': 'hat-tran-tue-dac-huu',
  'endemic-06': 'tra-hoa-vang-dac-huu',
  'endemic-07': 'tra-hoa-vang-dac-huu',
  'endemic-08': 'tra-hoa-vang-dac-huu',
  'endemic-09': 'tra-hoa-vang-dac-huu',
  'endemic-10': 'tra-hoa-vang-dac-huu',
  'endemic-11': 'lan-dac-huu-viet-nam',
  'endemic-12': 'lan-dac-huu-viet-nam',
  'endemic-13': 'lan-dac-huu-viet-nam',
  'endemic-14': 'lan-dac-huu-viet-nam',
  'endemic-15': 'lan-dac-huu-viet-nam',
  'endemic-16': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-17': 'thao-moc-karst-quoc-bao',
  'endemic-18': 'thao-moc-karst-quoc-bao',
  'endemic-19': 'thao-moc-karst-quoc-bao',
  'endemic-20': 'thao-moc-karst-quoc-bao',
  'endemic-21': 'co-cau-dac-huu',
  'endemic-22': 'thao-moc-karst-quoc-bao',
  'endemic-23': 'co-cau-dac-huu',
  'endemic-24': 'hat-tran-tue-dac-huu',
  'endemic-25': 'hat-tran-tue-dac-huu',
  'endemic-26': 'hat-tran-tue-dac-huu',
  'endemic-27': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-28': 'hat-tran-tue-dac-huu',
  'endemic-29': 'hat-tran-tue-dac-huu',
  'endemic-30': 'hat-tran-tue-dac-huu',
  'endemic-31': 'tra-hoa-vang-dac-huu',
  'endemic-32': 'tra-hoa-vang-dac-huu',
  'endemic-33': 'lan-dac-huu-viet-nam',
  'endemic-34': 'lan-dac-huu-viet-nam',
  'endemic-35': 'thao-moc-karst-quoc-bao',
  'endemic-36': 'co-cau-dac-huu',
  'endemic-37': 'co-cau-dac-huu',
  'endemic-38': 'hat-tran-tue-dac-huu',
  'endemic-39': 'hat-tran-tue-dac-huu',
  'endemic-40': 'lan-dac-huu-viet-nam',
  'endemic-41': 'lan-dac-huu-viet-nam',
  'endemic-42': 'thao-moc-karst-quoc-bao',
  'endemic-43': 'co-cau-dac-huu',
  'endemic-44': 'tra-hoa-vang-dac-huu',
  'endemic-45': 'tra-hoa-vang-dac-huu',
  'endemic-46': 'thao-moc-karst-quoc-bao',
  'endemic-47': 'co-cau-dac-huu',
  'endemic-48': 'tra-hoa-vang-dac-huu',
  'endemic-49': 'tra-hoa-vang-dac-huu',
  'endemic-50': 'tra-hoa-vang-dac-huu',
  'endemic-51': 'tra-hoa-vang-dac-huu',
  'endemic-52': 'lan-dac-huu-viet-nam',
  'endemic-53': 'lan-dac-huu-viet-nam',
  'endemic-54': 'thao-moc-karst-quoc-bao',
  'endemic-55': 'thao-moc-karst-quoc-bao',
  'endemic-56': 'thao-moc-karst-quoc-bao',
  'endemic-57': 'co-cau-dac-huu',
  'endemic-58': 'lan-dac-huu-viet-nam',
  'endemic-59': 'lan-dac-huu-viet-nam',
  'endemic-60': 'tra-hoa-vang-dac-huu',
  'endemic-61': 'tra-hoa-vang-dac-huu',
  'endemic-62': 'tra-hoa-vang-dac-huu',
  'endemic-63': 'thao-moc-karst-quoc-bao',
  'endemic-64': 'thao-moc-karst-quoc-bao',
  'endemic-65': 'thao-moc-karst-quoc-bao',
  'endemic-66': 'thao-moc-karst-quoc-bao',
  'endemic-67': 'co-cau-dac-huu',
  'endemic-68': 'lan-dac-huu-viet-nam',
  'endemic-69': 'lan-dac-huu-viet-nam',
  'endemic-70': 'tra-hoa-vang-dac-huu',
  'endemic-71': 'tra-hoa-vang-dac-huu',
  'endemic-72': 'thao-moc-karst-quoc-bao',
  'endemic-73': 'thao-moc-karst-quoc-bao',
  'endemic-74': 'thao-moc-karst-quoc-bao',
  'endemic-75': 'thao-moc-karst-quoc-bao',
  'endemic-76': 'thao-moc-karst-quoc-bao',
  'endemic-77': 'thao-moc-karst-quoc-bao',
  'endemic-78': 'thao-moc-karst-quoc-bao',
  'endemic-79': 'thao-moc-karst-quoc-bao',
  'endemic-80': 'tra-hoa-vang-dac-huu',
  'endemic-81': 'tra-hoa-vang-dac-huu',
  'endemic-82': 'thao-moc-karst-quoc-bao',
  'endemic-83': 'thao-moc-karst-quoc-bao',
  'endemic-84': 'thao-moc-karst-quoc-bao',
  'endemic-85': 'co-cau-dac-huu',
  'endemic-86': 'lan-dac-huu-viet-nam',
  'endemic-87': 'lan-dac-huu-viet-nam',
  'endemic-88': 'hat-tran-tue-dac-huu',
  'endemic-89': 'tra-hoa-vang-dac-huu',
  'endemic-90': 'tra-hoa-vang-dac-huu',
  'endemic-91': 'lan-dac-huu-viet-nam',
  'endemic-92': 'co-cau-dac-huu',
  'endemic-93': 'co-cau-dac-huu',
  'endemic-94': 'thao-moc-karst-quoc-bao',
  'endemic-95': 'thao-moc-karst-quoc-bao',
  'endemic-96': 'thao-moc-karst-quoc-bao',
  'endemic-97': 'thao-moc-karst-quoc-bao',
  'endemic-98': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-99': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-100': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-101': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-102': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-103': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-104': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-105': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-106': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-107': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-108': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-109': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-110': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-111': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-112': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-113': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-114': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-115': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-116': 'thuoc-nam-duoc-lieu-dac-huu',
  'endemic-117': 'thuoc-nam-duoc-lieu-dac-huu',

  // Preservation (Bảo Quản Rau - Củ - Quả)
  'pres-01': 'bao-quan-rau-la-thao-moc',
  'pres-02': 'bao-quan-rau-la-thao-moc',
  'pres-03': 'bao-quan-rau-la-thao-moc',
  'pres-04': 'bao-quan-rau-la-thao-moc',
  'pres-05': 'bao-quan-rau-la-thao-moc',
  'pres-06': 'bao-quan-cu-hat-nhiet-do-thuong',
  'pres-07': 'bao-quan-cu-hat-nhiet-do-thuong',
  'pres-08': 'bao-quan-cu-hat-nhiet-do-thuong',
  'pres-09': 'bao-quan-cu-hat-nhiet-do-thuong',
  'pres-10': 'bao-quan-cu-hat-nhiet-do-thuong',
  'pres-11': 'bao-quan-trai-cay-do-chin',
  'pres-12': 'bao-quan-trai-cay-do-chin',
  'pres-13': 'bao-quan-trai-cay-do-chin',
  'pres-14': 'bao-quan-trai-cay-do-chin',
  'pres-15': 'bao-quan-trai-cay-do-chin',
  'pres-16': 'cap-dong-say-kho-len-men',
  'pres-17': 'cap-dong-say-kho-len-men',
  'pres-18': 'cap-dong-say-kho-len-men',
  'pres-19': 'cap-dong-say-kho-len-men',
  'pres-20': 'cap-dong-say-kho-len-men',
  // 72 Priority Medicinal Plants (Decision 4009/QD-BYT, 2026-2030)
  'herb-97': 'thanh-nhiet-giai-doc',
  'herb-98': 'bo-huyet-duong-sinh',
  'herb-99': 'tri-ho-ho-hap',
  'herb-100': 'tri-ho-ho-hap',
  'herb-101': 'tri-ho-ho-hap',
  'herb-102': 'tri-ho-ho-hap',
  'herb-103': 'tra-thao-moc-tieu-hoa',
  'herb-104': 'thanh-nhiet-giai-doc',
  'herb-105': 'thanh-nhiet-giai-doc',
  'herb-106': 'thanh-nhiet-giai-doc',
  'herb-107': 'thanh-nhiet-giai-doc',
  'herb-108': 'tri-ho-ho-hap',
  'herb-109': 'tri-ho-ho-hap',
  'herb-110': 'tri-ho-ho-hap',
  'herb-111': 'bo-huyet-duong-sinh',
  'herb-112': 'bo-huyet-duong-sinh',
  'herb-113': 'xuong-khop-phong-han',
  'herb-114': 'xuong-khop-phong-han',
  'herb-115': 'bo-huyet-duong-sinh',
  'herb-116': 'tra-thao-moc-tieu-hoa',
  'herb-117': 'thanh-nhiet-giai-doc',
  'herb-118': 'xuong-khop-phong-han',
  'herb-119': 'xuong-khop-phong-han',
  'herb-120': 'bo-huyet-duong-sinh',
  'herb-121': 'bo-huyet-duong-sinh',
  'herb-122': 'thanh-nhiet-giai-doc',
  'herb-123': 'tra-thao-moc-tieu-hoa',
  'herb-124': 'thanh-nhiet-giai-doc',
  'herb-125': 'thanh-nhiet-giai-doc',
  'herb-126': 'thanh-nhiet-giai-doc',
  'herb-127': 'bo-huyet-duong-sinh',
  'herb-128': 'thanh-nhiet-giai-doc',
  'herb-129': 'bo-huyet-duong-sinh',
  'herb-130': 'bo-huyet-duong-sinh',
  'herb-131': 'thanh-nhiet-giai-doc',
  'herb-132': 'xuong-khop-phong-han',
  'herb-133': 'bo-huyet-duong-sinh',
  'herb-134': 'thanh-nhiet-giai-doc',
  'herb-135': 'tri-ho-ho-hap',
  'herb-136': 'tra-thao-moc-tieu-hoa',
  'herb-137': 'bo-huyet-duong-sinh',
  'herb-138': 'bo-huyet-duong-sinh',
  'herb-139': 'tri-ho-ho-hap',
  'herb-140': 'tra-thao-moc-tieu-hoa',
  'herb-141': 'bo-huyet-duong-sinh',
  'herb-142': 'xuong-khop-phong-han',
  'herb-143': 'xuong-khop-phong-han',
  'herb-144': 'bo-huyet-duong-sinh',
  'herb-145': 'xuong-khop-phong-han',
  'herb-146': 'thanh-nhiet-giai-doc',
  'herb-147': 'bo-huyet-duong-sinh',
  'herb-148': 'xuong-khop-phong-han',
  'herb-149': 'tra-thao-moc-tieu-hoa',
  'herb-150': 'bo-huyet-duong-sinh',
  'herb-151': 'bo-huyet-duong-sinh',
  'herb-152': 'bo-huyet-duong-sinh',
  'herb-153': 'bo-huyet-duong-sinh',
  'herb-154': 'xuong-khop-phong-han',
  'herb-155': 'bo-huyet-duong-sinh',
  'herb-156': 'thanh-nhiet-giai-doc',
  'herb-157': 'tri-ho-ho-hap',
  'herb-158': 'xuong-khop-phong-han',
  'herb-159': 'thanh-nhiet-giai-doc',
  'herb-160': 'bo-huyet-duong-sinh',
  'herb-161': 'thanh-nhiet-giai-doc',
  'herb-162': 'xuong-khop-phong-han',
  'herb-163': 'xuong-khop-phong-han',
  'herb-164': 'thanh-nhiet-giai-doc',
  'herb-165': 'bo-huyet-duong-sinh',
  'herb-166': 'xuong-khop-phong-han',
  'herb-167': 'bo-huyet-duong-sinh',
  'herb-168': 'tra-thao-moc-tieu-hoa',

};

/**
 * Lấy danh sách Bộ sưu tập chứa cây này
 */
export function getCollectionsForPlant(plantId: string): PlantCollection[] {
  const list = PLANT_COLLECTIONS.filter((c) => c.plantIds.includes(plantId));
  if (typeof window !== 'undefined' && isZhPathname()) {
    return list.map((c) => {
      const ov = getZhCollection(c.slug);
      if (!ov) return c;
      return {
        ...c,
        title_en: ov.title || c.title_en,
        subtitle_en: ov.subtitle || c.subtitle_en,
        description_en: ov.description || c.description_en,
        badge_en: ov.badge || c.badge_en,
        benefits_en: ov.benefits?.length ? ov.benefits : c.benefits_en,
        companion_planting_tip_en: ov.companion_planting_tip || c.companion_planting_tip_en,
      };
    });
  }
  return list;
}

/**
 * Lấy danh sách cây thuộc một Bộ sưu tập
 */
export function getPlantsForCollection<T extends { id: string }>(
  collectionSlug: string,
  plants: T[]
): T[] {
  const col = PLANT_COLLECTIONS.find(
    (c) => c.slug === collectionSlug || c.id === collectionSlug
  );
  if (!col) return [];
  return plants.filter((p) => col.plantIds.includes(p.id));
}

/**
 * Lấy thông tin tiểu danh mục của cây
 */
export function getPlantSubcategory(plantId: string): SubCategory | undefined {
  const subId = PLANT_SUBCATEGORY_MAP[plantId];
  const sub = SUBCATEGORIES.find((s) => s.id === subId);
  if (sub && typeof window !== 'undefined' && isZhPathname()) {
    const ov = getZhSubcategory(sub.id);
    if (ov) {
      return {
        ...sub,
        name_en: ov.name || sub.name_en,
        description_en: ov.description || sub.description_en,
      };
    }
  }
  return sub;
}

