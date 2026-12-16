import type { PlantDiseaseEntry } from '../features/clinic/types.ts';

export const PLANT_DISEASES: PlantDiseaseEntry[] = [
  // =========================================================================
  // 1. NHÓM SÂU HẠI & CHÍCH HÚT (9 LOẠI)
  // =========================================================================
  {
    id: 'mealybug',
    nameVi: 'Rệp Sáp Trắng Bông',
    nameEn: 'Citrus & Ornamental Mealybug',
    scientificName: 'Planococcus citri / Pseudococcidae',
    category: 'pest',
    severity: 'medium',
    contagious: true,
    affectedParts: ['leaf_lower', 'new_shoot', 'stem_branch', 'flower_fruit'],
    symptomIds: ['white_cotton', 'sticky_ants', 'curled_shoot', 'flower_drop'],
    keywords: [
      'rep sap', 'rệp sáp', 'bông trắng', 'sáp trắng', 'kiến đen', 'dịch ngọt',
      'mealybug', 'white cotton', 'sticky honeydew', 'oi le', 'ổi', 'chanh', 'na', 'hoa hồng'
    ],
    commonHosts: ['Ổi lê', 'Chanh', 'Na', 'Hoa hồng', 'Sung Mỹ', 'Hoa giấy', 'Cà tím'],
    riskEnvironment: {
      sunlight: ['low_light', 'moderate'],
      regions: ['south', 'central', 'north'],
    },
    visualSignsVi: [
      'Cụm bông sáp trắng xốp bám dày ở nách lá, gân dưới lá và cuống hoa/quả non.',
      'Mặt lá có dịch dính bóng (mật ngọt) thu hút kiến đen bò thành đàn.',
      'Đọt non xoăn chùn lại, nụ hoa hoặc trái non chuyển thâm đen rồi rụng.',
    ],
    visualSignsEn: [
      'White cottony wax clusters nestled in leaf axils, undersides, and young fruit pedicels.',
      'Sticky honeydew glaze on foliage attracting trails of black ants.',
      'Stunted, curled shoots and premature blackening or drop of buds and fruitlets.',
    ],
    causeVi:
      'Ban công kín gió, thiếu nắng sáng trực tiếp kết hợp kiến cộng sinh tha rệp non từ chậu này sang chậu khác.',
    causeEn:
      'Stagnant airflow on enclosed balconies, insufficient morning sun, and ants farming/spreading nymphs across pots.',
    organicProtocolVi: [
      'Cách ly chậu bệnh; dùng tăm bông thấm cồn y tế 70° chấm trực tiếp để hòa tan lớp sáp bảo vệ của rệp.',
      'Phun đẫm Dầu Neem nhũ hóa (5ml Neem + 2ml xà phòng sinh học/1L nước ấm) vào chiều mát 3 ngày/lần trong 2 tuần.',
      'Rắc vòng vôi nông nghiệp hoặc quét băng dính hai mặt quanh chân chậu để cắt đứt đường kiến đen đưa rệp lên tán.',
    ],
    organicProtocolEn: [
      'Isolate the pot; dab heavy colonies directly with a cotton swab dipped in 70% isopropyl alcohol to strip the wax shield.',
      'Spray emulsified Neem oil (5ml Neem + 2ml bio soap per 1L warm water) thoroughly under leaves every 3 days for 2 weeks.',
      'Dust a perimeter ring of agricultural lime or apply a sticky barrier around the pot rim to block ants from re-seeding nymphs.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Chấm cồn ổ lớn, cách ly chậu, cắt đường kiến.', actionEn: 'Alcohol-dab heavy clusters, isolate pot, block ants.' },
      { dayLabelVi: 'Ngày 3', dayLabelEn: 'Day 3', actionVi: 'Phun Dầu Neem nhũ hóa lần 1 vào 17:30.', actionEn: 'Apply first emulsified Neem spray at dusk.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Xịt nước rửa trôi xác rệp khô và phun Neem nhắc lại.', actionEn: 'Rinse off dried scales and apply follow-up Neem coat.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Kiểm tra nách lá non; tỉa thoáng cành đón nắng sáng.', actionEn: 'Inspect new shoot axils; prune inner twigs for airflow.' },
    ],
    recommendedRecipeIds: ['neem_oil', 'potassium_soap', 'garlic_chili_ginger'],
    preventionVi: 'Định kỳ 2 tuần phun nước mạnh vào mặt dưới lá lúc tưới sáng và không bón thừa đạm làm đọt quá non mềm.',
    preventionEn: 'Flush leaf undersides with morning water every 2 weeks and avoid excess nitrogen that creates soft susceptible shoots.',
    safetyNoteVi: 'Cách ly thu hoạch quả/rau ít nhất 24 giờ sau khi phun Neem hoặc xà phòng Kali; rửa sạch trước khi dùng.',
    safetyNoteEn: 'Wait at least 24 hours after Neem or potassium soap before harvesting edibles, and rinse well.',
    clarifyingQuestionsVi: [
      'Bạn có thấy kiến đen bò dọc thân cây hoặc tụ quanh ổ bông trắng không?',
      'Lớp trắng này có mềm dính khi bóp nhẹ hay nằm rời như phấn bột mịn trên mặt lá?',
    ],
    clarifyingQuestionsEn: [
      'Are black ants marching along the stems toward the white clusters?',
      'Is the white deposit waxy/sticky when touched, or dry floury dust across upper leaves?',
    ],
  },
  {
    id: 'spider_mites',
    nameVi: 'Nhện Đỏ Hại Lá Nắng Nóng',
    nameEn: 'Two-Spotted Spider Mites',
    scientificName: 'Tetranychus urticae',
    category: 'pest',
    severity: 'high',
    contagious: true,
    affectedParts: ['leaf_lower', 'leaf_upper', 'new_shoot'],
    symptomIds: ['stippled_yellow', 'fine_webbing', 'curled_shoot'],
    keywords: [
      'nhen do', 'nhện đỏ', 'chấm li ti', 'lấm tấm vàng', 'tơ nhện', 'bạc lá', 'mạng nhện mỏng',
      'spider mite', 'stippling', 'webbing', 'hoa hồng', 'dâu tây', 'ớt', 'cà chua', 'nắng nóng'
    ],
    commonHosts: ['Hoa hồng', 'Dâu tây', 'Ớt', 'Cà chua', 'Dưa leo', 'Bạc hà'],
    riskEnvironment: {
      sunlight: ['harsh_sun'],
      watering: ['dry'],
      regions: ['south', 'central', 'north'],
    },
    visualSignsVi: [
      'Mặt trên lá xuất hiện hàng nghìn chấm trắng vàng li ti như mũi kim châm, lá mất độ bóng.',
      'Soi mặt dưới lá thấy chấm đỏ hoặc vàng nâu rất nhỏ di chuyển và lớp tơ nhện siêu mịn ở nách lá.',
      'Lá chuyển màu đồng xỉn, giòn khô và rụng hàng loạt khi trời nắng hanh.',
    ],
    visualSignsEn: [
      'Thousands of pinpoint yellow/white stipple dots across upper leaves giving a dull bronze cast.',
      'Microscopic reddish or amber mites moving on leaf undersides with gossamer silk webbing.',
      'Leaves turn brittle, papery bronze and drop rapidly during hot dry spells.',
    ],
    causeVi:
      'Thời tiết nắng nóng, độ ẩm không khí thấp (< 50%) trên ban công hướng Tây hoặc sân thượng bê tông tích nhiệt.',
    causeEn:
      'Hot, dry microclimates (< 50% humidity) typical of west-facing balconies and heat-radiating rooftops.',
    organicProtocolVi: [
      'Dùng vòi xịt tia nước mạnh rửa trôi trực tiếp mặt dưới lá 2 ngày liên tiếp vào sáng sớm để phá vỡ tơ và trứng nhện.',
      'Phun luân phiên Xà phòng Kali hoặc Dầu Neem nhũ hóa (5ml/1L nước) phủ kín mặt dưới lá 3 ngày/lần x 3 đợt.',
      'Tăng ẩm cục bộ cho chậu bằng khay sỏi nước hoặc che lưới lan 30% vào buổi trưa hè.',
    ],
    organicProtocolEn: [
      'Blast leaf undersides with a strong clean water jet for 2 consecutive mornings to dislodge mites and webbing.',
      'Alternate Potassium soap and emulsified Neem oil (5ml/1L) coating leaf undersides every 3 days for 3 rounds.',
      'Raise local humidity using pebble water trays or 30% afternoon shade cloth during heatwaves.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Tỉa bỏ lá già cháy đồng, xịt rửa áp lực mặt dưới lá.', actionEn: 'Prune bronzed lower leaves, pressure-rinse leaf undersides.' },
      { dayLabelVi: 'Ngày 3', dayLabelEn: 'Day 3', actionVi: 'Phun Xà phòng Kali phủ kỹ gân dưới lá vào chiều mát.', actionEn: 'Spray Potassium soap thoroughly under leaves at dusk.' },
      { dayLabelVi: 'Ngày 6', dayLabelEn: 'Day 6', actionVi: 'Phun Dầu Neem diệt lứa trứng mới nở (chu kỳ trứng 3–5 ngày).', actionEn: 'Apply Neem spray to break the 3–5 day egg hatch cycle.' },
      { dayLabelVi: 'Ngày 12', dayLabelEn: 'Day 12', actionVi: 'Kiểm tra chồi non mới bung xem còn chấm châm kim hay không.', actionEn: 'Check newly unfurled foliage for absence of fresh stippling.' },
    ],
    recommendedRecipeIds: ['potassium_soap', 'neem_oil'],
    preventionVi: 'Tránh để cây khát khô kéo dài trong nắng gắt; phun sương làm ẩm mặt dưới lá vào buổi sáng những ngày hanh khô.',
    preventionEn: 'Avoid prolonged drought stress in intense sun; mist undersides on dry mornings.',
    safetyNoteVi: 'Tuyệt đối không phun dầu Neem giữa trưa nắng trên ban công nóng vì dễ gây bỏng nhiệt cho lá.',
    safetyNoteEn: 'Never apply Neem oil during hot midday sun to prevent phytotoxic scorching.',
    clarifyingQuestionsVi: [
      'Khi đưa tờ giấy trắng xuống dưới lá và gõ nhẹ, bạn có thấy các chấm nhỏ li ti bò trên giấy không?',
      'Cây có đặt ở ban công nắng Tây hoặc sát cục nóng điều hòa không?',
    ],
    clarifyingQuestionsEn: [
      'If you tap a leaf over white paper, do tiny specks crawl across the page?',
      'Is the pot placed near harsh west sun or an AC condenser unit?',
    ],
  },
  {
    id: 'thrips',
    nameVi: 'Bọ Trĩ Hại Đọt Non & Nụ Hoa',
    nameEn: 'Chilli & Flower Thrips',
    scientificName: 'Scirtothrips dorsalis / Frankliniella occidentalis',
    category: 'pest',
    severity: 'high',
    contagious: true,
    affectedParts: ['new_shoot', 'flower_fruit', 'leaf_upper'],
    symptomIds: ['curled_shoot', 'silvery_scars', 'flower_drop'],
    keywords: [
      'bo tri', 'bọ trĩ', 'xoăn ngọn', 'xoăn lá non', 'khảm bạc', 'cánh hoa thâm', 'hoa không nở',
      'thrips', 'curled young leaves', 'silvery streaks', 'hoa hồng', 'ớt', 'dưa leo', 'cà chua'
    ],
    commonHosts: ['Hoa hồng', 'Ớt', 'Cà chua', 'Chanh', 'Dưa leo', 'Hoa cúc'],
    riskEnvironment: {
      sunlight: ['harsh_sun', 'moderate'],
      regions: ['south', 'central', 'north'],
    },
    visualSignsVi: [
      'Lá non mới nhú bị xoăn tít, dày cứng, mép lá cong lên hình lòng thuyền.',
      'Mặt dưới lá hoặc cánh hoa có vệt sẹo màu xám bạc hoặc nâu đồng gồ ghề.',
      'Nụ hoa sượng cứng, viền cánh hoa cháy nâu và không thể bung nở.',
    ],
    visualSignsEn: [
      'Newly emerging leaves curl upward like canoes, turn thick, rigid, and stunted.',
      'Silvery or bronze scarred streaks along leaf undersides and petal edges.',
      'Flower buds harden, develop scorched brown rims, and fail to open.',
    ],
    causeVi:
      'Bọ trĩ siêu nhỏ (1–1.5mm) ẩn trong khe nụ hoa, đọt non và đất chậu; phát triển bùng phát vào mùa khô nắng ấm.',
    causeEn:
      'Tiny (1–1.5mm) thrips hiding deep inside unopened buds and pupating in topsoil during warm dry weather.',
    organicProtocolVi: [
      'Cắt bỏ toàn bộ nụ hoa và đọt non đã bị xoăn nặng cho vào túi buộc kín (chứa hàng chục trứng và ấu trùng).',
      'Phun luân phiên Dịch Tỏi - Ớt - Gừng (cách 3 ngày) và Dầu Neem nhũ hóa vào lúc chạng vạng tối khi bọ trĩ bò ra kiếm ăn.',
      'Treo bẫy dính màu xanh dương hoặc vàng trên tán chậu; tưới bề mặt giá thể bằng nấm Trichoderma/Beauveria diệt nhộng.',
    ],
    organicProtocolEn: [
      'Prune and seal heavily curled shoots and damaged buds in a trash bag to remove hidden eggs.',
      'Alternate Garlic-Chili-Ginger spray and emulsified Neem oil every 3 days at twilight when thrips emerge to feed.',
      'Hang blue or yellow sticky traps near the canopy and lightly cultivate topsoil to disrupt pupae.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Cắt tỉa đọt xoăn, treo bẫy dính xanh/vàng.', actionEn: 'Trim curled tips and hang blue/yellow sticky traps.' },
      { dayLabelVi: 'Ngày 3', dayLabelEn: 'Day 3', actionVi: 'Phun Dịch Tỏi-Ớt-Gừng lúc 18:00 phủ kỹ kẽ nụ.', actionEn: 'Spray Garlic-Chili-Ginger at dusk targeting shoot crevices.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Phun Dầu Neem lần 2 diệt lứa ấu trùng từ đất chui lên.', actionEn: 'Second Neem application for emerging soil pupae.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Quan sát chồi non thế hệ mới bung lá phẳng phiu.', actionEn: 'Verify newly unfurling leaves open flat and glossy.' },
    ],
    recommendedRecipeIds: ['garlic_chili_ginger', 'neem_oil'],
    preventionVi: 'Không để hoa tàn rụng lưu lại trên mặt chậu; thay 2cm lớp giá thể mặt định kỳ nếu bị tái nhiễm nhiều lần.',
    preventionEn: 'Remove spent blooms from pot soil promptly; refresh top 2cm potting mix after outbreaks.',
    safetyNoteVi: 'Ngưng phun Dịch Tỏi-Ớt 48 giờ trước khi thu hái ớt, rau thơm hoặc hoa làm trà.',
    safetyNoteEn: 'Respect a 48-hour pre-harvest interval for chili peppers, culinary herbs, or edible flowers.',
    clarifyingQuestionsVi: [
      'Lá non mới ra có bị xoăn cứng kèm vết sẹo màu xám bạc ở mặt dưới không?',
      'Cây có đang ra nụ hoa bị thâm mép hoặc rụng sớm không?',
    ],
    clarifyingQuestionsEn: [
      'Do young leaves curl stiffly with silvery scarred streaks underneath?',
      'Are flower buds turning brown at petal margins before opening?',
    ],
  },
  {
    id: 'aphids',
    nameVi: 'Rệp Vừng / Rệp Muội Đọt Non',
    nameEn: 'Green & Black Aphids',
    scientificName: 'Aphis gossypii / Myzus persicae',
    category: 'pest',
    severity: 'medium',
    contagious: true,
    affectedParts: ['new_shoot', 'leaf_lower', 'flower_fruit'],
    symptomIds: ['sticky_ants', 'curled_shoot', 'small_bugs'],
    keywords: [
      'rep vung', 'rệp vừng', 'rệp muội', 'rầy mềm', 'bọ xanh', 'bám kín ngọn', 'kiến bu',
      'aphids', 'greenfly', 'blackfly', 'cải', 'xà lách', 'hoa hồng', 'dưa leo', 'rau mầm'
    ],
    commonHosts: ['Rau cải', 'Ớt', 'Hoa hồng', 'Dưa leo', 'Đậu bắp', 'Chanh'],
    riskEnvironment: {
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Từng đám côn trùng thân mềm màu xanh lục, đen hoặc vàng bám dày đặc quanh ngọn non và nụ hoa.',
      'Lá non quăn nhẹ, mất sức sống, trên mặt lá có lớp dịch dính trong suốt.',
      'Xuất hiện kiến đen và vỏ xác lột màu trắng nhỏ rải rác trên bề mặt lá.',
    ],
    visualSignsEn: [
      'Dense clusters of soft-bodied green, black, or yellow insects crowding tender shoot tips and buds.',
      'Young foliage distorts slightly with glistening sticky honeydew droplets.',
      'Ant traffic and tiny white shed exoskeleton skins scattered on upper leaves.',
    ],
    causeVi:
      'Bón dư đạm tạo nhiều chồi non mọng nước hoặc gió mùa giao mùa mang rệp có cánh đáp xuống ban công.',
    causeEn:
      'Over-fertilizing with nitrogen producing succulent shoots, or seasonal breezes carrying winged aphids.',
    organicProtocolVi: [
      'Xịt tia nước sạch khá mạnh vào ngọn để rửa trôi 80% rệp mềm trước khi phun chế phẩm.',
      'Phun Xà phòng Kali (10ml/1L nước mềm) hoặc Dầu Neem nhũ hóa trực tiếp lên đàn rệp 3 ngày/lần.',
      'Nếu trồng rau ăn lá ngắn ngày, ưu tiên Xà phòng Kali rửa trôi bằng nước sạch sau 2 giờ để thu hoạch an toàn.',
    ],
    organicProtocolEn: [
      'Dislodge 80% of soft aphids immediately with a focused stream of clean water.',
      'Coat remaining clusters with Potassium insecticidal soap (10ml/1L soft water) or Neem oil every 3 days.',
      'For fast-harvest leafy greens, use Potassium soap and rinse cleanly after 2 hours.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Xịt rửa bằng nước sạch và phun Xà phòng Kali.', actionEn: 'Water-blast clusters and apply Potassium soap.' },
      { dayLabelVi: 'Ngày 3', dayLabelEn: 'Day 3', actionVi: 'Kiểm tra mặt dưới lá non, phun nhắc lại nếu còn rệp sót.', actionEn: 'Re-inspect new tips and spot-treat stragglers.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Ngưng bón đạm cao; chuyển phân trùn quế cân bằng.', actionEn: 'Pause high-nitrogen feeds; balance with vermicompost.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Ngọn mới bung khỏe, không còn mật ngọt hay kiến.', actionEn: 'Clean shoot elongation free of honeydew and ants.' },
    ],
    recommendedRecipeIds: ['potassium_soap', 'garlic_chili_ginger', 'neem_oil'],
    preventionVi: 'Trồng xen cúc vạn thọ hoặc húng quế cạnh luống rau; hạn chế phân đạm hòa tan liều cao.',
    preventionEn: 'Companion plant marigolds or basil nearby and avoid excessive soluble nitrogen.',
    safetyNoteVi: 'Xà phòng Kali có thời gian cách ly 0 ngày sau khi rửa sạch lá bằng nước lã.',
    safetyNoteEn: 'Potassium soap has a 0-day PHI once leaves are rinsed with clean water.',
    clarifyingQuestionsVi: [
      'Các con rệp có thân tròn mềm màu xanh/đen tụ thành đám không có lớp bông trắng phủ ngoài đúng không?',
      'Bạn có bón phân đạm hoặc phân cá liều cao gần đây không?',
    ],
    clarifyingQuestionsEn: [
      'Are the clustered insects soft green or black bodies without waxy cotton fluff?',
      'Have you recently applied high-nitrogen or fish emulsion fertilizer?',
    ],
  },
  {
    id: 'whitefly',
    nameVi: 'Bọ Phấn Trắng Truyền Virus',
    nameEn: 'Silverleaf Whitefly',
    scientificName: 'Bemisia tabaci / Trialeurodes vaporariorum',
    category: 'pest',
    severity: 'high',
    contagious: true,
    affectedParts: ['leaf_lower', 'new_shoot'],
    symptomIds: ['small_bugs', 'sticky_ants', 'yellow_spots'],
    keywords: [
      'bo phan trang', 'bọ phấn trắng', 'ruồi trắng', 'bay rào rào', 'cà chua', 'dưa leo', 'ớt',
      'whitefly', 'flying white bugs', 'sooty mold'
    ],
    commonHosts: ['Cà chua', 'Dưa leo', 'Ớt', 'Cà tím', 'Hoa trạng nguyên', 'Húng quế'],
    riskEnvironment: {
      sunlight: ['moderate', 'harsh_sun'],
      regions: ['south', 'central', 'north'],
    },
    visualSignsVi: [
      'Khi chạm hoặc rung nhẹ tán lá, hàng loạt bướm nhỏ màu trắng bay vọt lên rồi đậu lại mặt dưới lá.',
      'Mặt dưới lá có nhiều vảy trứng bầu dục nhỏ xíu màu vàng nhạt hoặc trắng đục.',
      'Lá úa vàng loang lổ, phủ dịch dính và dễ nhiễm thêm virus xoăn lá cà chua/ớt.',
    ],
    visualSignsEn: [
      'Clouds of tiny white moth-like insects flutter up when foliage is disturbed.',
      'Minute oval pale-yellow nymph scales clinging flat to leaf undersides.',
      'Chlorotic leaf mottling, sticky residue, and secondary risk of viral leaf curl.',
    ],
    causeVi:
      'Môi trường ấm kín gió, mật độ trồng dày khiến bọ phấn sinh sản liên tục và di trú giữa các chậu.',
    causeEn:
      'Warm stagnant canopies and crowded pots enabling rapid reproduction and inter-pot flight.',
    organicProtocolVi: [
      'Treo bẫy dính màu vàng tươi ngay ngang tầm tán lá để bắt bọ trưởng thành đang bay.',
      'Phun Dầu Neem nhũ hóa hoặc Xà phòng Kali phủ đẫm mặt dưới lá lúc sáng sớm (khi bọ phấn ít bay nhất).',
      'Tỉa bỏ lá già tầng dưới bám dày ấu trùng bất động.',
    ],
    organicProtocolEn: [
      'Hang bright yellow sticky traps at canopy height to capture flying adults.',
      'Spray emulsified Neem or Potassium soap on leaf undersides at dawn when adults are sluggish.',
      'Remove heavily infested lower leaves bearing immobile nymph scales.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Treo bẫy dính vàng, tỉa lá già mặt dưới bám nhiều trứng.', actionEn: 'Deploy yellow sticky traps and prune heavily colonized lower leaves.' },
      { dayLabelVi: 'Ngày 3', dayLabelEn: 'Day 3', actionVi: 'Phun Dầu Neem vào 06:00 sáng phủ kín mặt dưới lá.', actionEn: 'Apply Neem spray at 06:00 targeting leaf undersides.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Phun Xà phòng Kali rửa dịch ngọt và ấu trùng mới nở.', actionEn: 'Potassium soap spray to clear honeydew and newly hatched nymphs.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Kiểm tra bẫy dính; nếu còn bay nhiều, lặp thêm 1 đợt Neem.', actionEn: 'Check sticky traps; repeat one Neem cycle if adults persist.' },
    ],
    recommendedRecipeIds: ['neem_oil', 'potassium_soap', 'garlic_chili_ginger'],
    preventionVi: 'Giữ khoảng cách giữa các chậu thông thoáng và đặt lưới chắn côn trùng nếu trồng cà chua/ớt chuyên canh.',
    preventionEn: 'Space containers for airflow and consider fine insect mesh for susceptible tomatoes or peppers.',
    safetyNoteVi: 'Rửa sạch quả cà chua/ớt ít nhất 24 giờ sau khi phun Neem.',
    safetyNoteEn: 'Wait 24 hours and rinse tomatoes or peppers thoroughly before consumption.',
    clarifyingQuestionsVi: [
      'Khi bạn lắc nhẹ cành, có đám côn trùng trắng nhỏ xíu bay túa ra không?',
      'Trên ngọn cây cà chua/ớt có kèm biểu hiện lá non co dúm vàng không?',
    ],
    clarifyingQuestionsEn: [
      'Do clouds of tiny white insects fly out when you shake the stem?',
      'Are new tomato or pepper shoots also curling and yellowing?',
    ],
  },
  {
    id: 'leaf_miner',
    nameVi: 'Sâu Vẽ Bùa Đục Đường Hầm Lá',
    nameEn: 'Citrus & Vegetable Leaf Miner',
    scientificName: 'Phyllocnistis citrella / Liriomyza spp.',
    category: 'pest',
    severity: 'medium',
    contagious: true,
    affectedParts: ['new_shoot', 'leaf_upper'],
    symptomIds: ['leaf_tunnels', 'curled_shoot'],
    keywords: [
      'sau ve bua', 'sâu vẽ bùa', 'đường ngoằn ngoèo', 'đường hầm trắng', 'vẽ bản đồ trên lá',
      'leaf miner', 'serpentine trails', 'chanh', 'bưởi', 'quất', 'cà chua', 'cải'
    ],
    commonHosts: ['Chanh', 'Quất', 'Bưởi', 'Cà chua', 'Dưa leo', 'Rau cải'],
    riskEnvironment: {
      sunlight: ['moderate', 'harsh_sun'],
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Trên phiến lá non có các đường ngoằn ngoèo màu trắng bạc như nét vẽ bùa ẩn dưới lớp biểu bì.',
      'Đoạn cuối đường hầm có thể thấy chấm sâu non màu vàng nhạt dài 2–3mm.',
      'Lá bị vẽ bùa dày sẽ cong queo, giảm khả năng quang hợp và dễ nhiễm thêm loét vi khuẩn.',
    ],
    visualSignsEn: [
      'Silvery serpentine winding tunnels etched right beneath the upper leaf cuticle.',
      'A tiny pale-yellow larva (2–3mm) often visible at the widening end of the trail.',
      'Heavily mined young leaves twist and invite secondary bacterial canker.',
    ],
    causeVi:
      'Bướm đêm nhỏ đẻ trứng lên đọt non mới nhú; sâu non chui thẳng vào giữa hai lớp biểu bì lá để ăn mô diệp lục.',
    causeEn:
      'Tiny nocturnal moths lay eggs on tender new flushes; larvae bore between leaf layers immediately upon hatching.',
    organicProtocolVi: [
      'Dùng tay bóp nhẹ vào điểm cuối đường hầm để tiêu diệt sâu non bên trong mà vẫn giữ lại lá xanh cho cây quang hợp (chỉ ngắt lá nếu hư > 60%).',
      'Khi cây vừa nhú chồi non (lộc non dài 1–2cm), phun phủ Dầu Neem nhũ hóa (5ml/1L) để xua đuổi bướm cái đẻ trứng.',
      'Treo bẫy dính vàng gần tầng đọt non; phun nhắc Dịch Tỏi - Ớt - Gừng 5 ngày/lần trong giai đoạn cây ra lộc.',
    ],
    organicProtocolEn: [
      'Gently pinch the widening end of each tunnel between thumb and finger to crush the larva while preserving green leaf area.',
      'As soon as new 1–2cm flushes appear, mist emulsified Neem oil (5ml/1L) to deter moths from laying eggs.',
      'Place yellow sticky traps near young shoots and alternate Garlic-Chili spray every 5 days during flush periods.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Bóp diệt sâu trong đường hầm mới, ngắt bỏ lá quá nát.', actionEn: 'Pinch active mines and discard shredded leaves.' },
      { dayLabelVi: 'Ngày 3', dayLabelEn: 'Day 3', actionVi: 'Phun phủ Dầu Neem bảo vệ toàn bộ lộc non chưa bị đục.', actionEn: 'Coat emerging flushes with Neem oil.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Phun lặp Dầu Neem hoặc Dịch Tỏi-Ớt khi lộc mới tiếp tục vươn.', actionEn: 'Reapply Neem/Garlic-Chili as shoots elongate.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Lá bánh tẻ cứng cáp, sâu vẽ bùa hết giai đoạn tấn công.', actionEn: 'Leaves harden into mature stage, resistant to mining.' },
    ],
    recommendedRecipeIds: ['neem_oil', 'garlic_chili_ginger'],
    preventionVi: 'Phun phòng Dầu Neem định kỳ ngay khi thấy cây có múi (chanh, quất, bưởi) bắt đầu bật đọt non.',
    preventionEn: 'Apply preventive Neem spray the moment citrus trees push a new flush.',
    safetyNoteVi: 'Lá đã có sẹo vẽ bùa cũ sẽ không tự lành phẳng lại nhưng không ảnh hưởng lộc mới sau khi đã xử lý.',
    safetyNoteEn: 'Old scarred trails stay visible permanently; judge recovery by clean new flushes.',
    clarifyingQuestionsVi: [
      'Đường vệt trắng trên lá có dạng đường hầm ngoằn ngoèo liên tục dưới lớp màng bóng của lá không?',
      'Tình trạng này xảy ra tập trung trên lứa lá non mới ra phải không?',
    ],
    clarifyingQuestionsEn: [
      'Are the pale marks continuous winding tunnels inside the leaf thickness?',
      'Are the marks concentrated mainly on newly emerged tender leaves?',
    ],
  },
  {
    id: 'scale_insect',
    nameVi: 'Rệp Vảy Nâu / Vảy Ốc Bám Thân',
    nameEn: 'Armored & Soft Scale Insects',
    scientificName: 'Coccus hesperidum / Diaspididae',
    category: 'pest',
    severity: 'medium',
    contagious: true,
    affectedParts: ['stem_branch', 'leaf_lower', 'leaf_upper'],
    symptomIds: ['sticky_ants', 'crusty_bumps', 'yellow_spots'],
    keywords: [
      'rep vay', 'rệp vảy', 'vảy nâu', 'vảy ốc', 'hạt nâu bám cành', 'cạy ra được', 'nấm bồ hóng',
      'scale insect', 'brown bumps on stem', 'mai vàng', 'nguyệt quế', 'chanh', 'tắc', 'cây cảnh'
    ],
    commonHosts: ['Chanh', 'Quất', 'Nguyệt quế', 'Mai vàng', 'Lan', 'Ficus / Si'],
    riskEnvironment: {
      sunlight: ['low_light', 'moderate'],
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Các vảy tròn hoặc bầu dục màu nâu, xám hoặc trắng đục bám chặt như vỏ ốc nhỏ dọc thân gỗ và gân lá.',
      'Dùng móng tay khẽ cạy thấy lớp vỏ cứng bong ra, bên dưới có dịch ẩm.',
      'Lá phía dưới bị phủ lớp muội đen (nấm bồ hóng) do dịch rệp tiết ra, cây còi cọc vàng lá.',
    ],
    visualSignsEn: [
      'Round or oval brown/gray shell-like bumps firmly encrusted along woody stems and midribs.',
      'Bumps scrape off cleanly with a fingernail, distinguishing them from natural bark lenticels.',
      'Lower leaves develop black sooty mold from secretions and gradually yellow.',
    ],
    causeVi:
      'Tán cây rậm rạp thiếu nắng và ít lưu thông gió; rệp vảy trưởng thành có giáp sáp cứng nên thuốc phun thông thường khó thấm.',
    causeEn:
      'Dense, shaded canopies with poor airflow; adult scales have hard armor shells resisting light sprays.',
    organicProtocolVi: [
      'Dùng bàn chải đánh răng mềm thấm nước Xà phòng Kali hoặc cồn 70° chải sạch lớp vỏ vảy bám trên thân cành.',
      'Cắt tỉa gọn các cành tăm bị bám dày đặc rồi bỏ vào túi kín.',
      'Phun Dầu Neem nhũ hóa (6ml/1L nước ấm) 4 ngày/lần trong 2 tuần để làm ngạt lớp rệp con mới bò ra từ dưới vỏ mẹ.',
    ],
    organicProtocolEn: [
      'Scrub encrusted stems and midribs gently using an old soft toothbrush dipped in Potassium soap or 70% alcohol.',
      'Prune out heavily encrusted deadwood or crowded inner twigs.',
      'Spray emulsified Neem oil (6ml/1L warm water) every 4 days for 2 weeks to smother emerging mobile crawlers.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Chải cọ cơ học bằng bàn chải + xà phòng Kali.', actionEn: 'Manually scrub armored shells with Potassium soap.' },
      { dayLabelVi: 'Ngày 4', dayLabelEn: 'Day 4', actionVi: 'Phun Dầu Neem lần 1 diệt rệp non mới nở.', actionEn: 'Apply Neem oil to target newly emerged crawlers.' },
      { dayLabelVi: 'Ngày 8', dayLabelEn: 'Day 8', actionVi: 'Rửa sạch lá dính bồ hóng và phun Neem lần 2.', actionEn: 'Wash sooty leaves and repeat Neem treatment.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Kiểm tra nách cành, cắt đường kiến đen.', actionEn: 'Inspect branch forks and maintain ant barriers.' },
    ],
    recommendedRecipeIds: ['potassium_soap', 'neem_oil'],
    preventionVi: 'Tỉa tán thông thoáng định kỳ sau mỗi đợt hoa/quả để ánh nắng rọi vào thân chính.',
    preventionEn: 'Prune interior branches seasonally so sunlight reaches main woody stems.',
    safetyNoteVi: 'Không dùng bàn chải cứng chà mạnh làm trầy vỏ cây non, tránh tạo vết thương cho nấm xâm nhập.',
    safetyNoteEn: 'Use soft bristles only so green bark is not bruised or torn.',
    clarifyingQuestionsVi: [
      'Những nốt nâu bám trên cành có thể dùng móng tay cạy bong ra rời khỏi vỏ cây không?',
      'Mặt lá dưới các cành đó có bị phủ màng bụi đen bồ hóng không?',
    ],
    clarifyingQuestionsEn: [
      'Can the brown bumps be gently scraped off intact with a fingernail?',
      'Are lower leaves coated in black soot below the affected branches?',
    ],
  },
  {
    id: 'fruit_fly',
    nameVi: 'Ruồi Vàng Đục Trái Non',
    nameEn: 'Oriental Fruit Fly',
    scientificName: 'Bactrocera dorsalis',
    category: 'pest',
    severity: 'high',
    contagious: true,
    affectedParts: ['flower_fruit'],
    symptomIds: ['fruit_rot_puncture', 'flower_drop'],
    keywords: [
      'ruoi vang', 'ruồi vàng', 'đục trái', 'chích quả', 'giòi trong quả', 'ổi thối', 'mướp thối',
      'fruit fly', 'stung fruit', 'maggots in guava', 'ổi', 'khổ qua', 'mướp', 'cà chua', 'táo'
    ],
    commonHosts: ['Ổi lê', 'Mướp đắng', 'Cà chua', 'Táo ta', 'Ớt chuông', 'Cóc Thái'],
    riskEnvironment: {
      regions: ['south', 'central', 'north'],
    },
    visualSignsVi: [
      'Trên vỏ quả xanh xuất hiện vết chấm kim nhỏ rỉ giọt nhựa trong hoặc hơi vàng.',
      'Quả phát triển méo mó, vùng bị chích mềm nhũn nhanh và rụng sớm.',
      'Bổ quả thấy dòi trắng nhỏ ngoe nguẩy bên trong phần thịt bị thối ủng.',
    ],
    visualSignsEn: [
      'Pinpoint sting marks on young green fruit weeping a tiny bead of sap or gum.',
      'Fruits deform, turn water-soaked and soft around the sting, and drop prematurely.',
      'Cutting the fruit reveals white larvae tunneling inside decaying pulp.',
    ],
    causeVi:
      'Ruồi cái chích đẻ trứng trực tiếp vào dưới vỏ quả non khi quả bắt đầu chuyển từ giai đoạn đậu trái sang lớn nhanh.',
    causeEn:
      'Female fruit flies pierce young skin to lay eggs right as fruitlets start swelling.',
    organicProtocolVi: [
      'Bao bọc quả ngay khi quả còn nhỏ bằng ngón tay cái (cỡ đồng xu) bằng túi vải không dệt hoặc túi xốp lưới chuyên dụng.',
      'Thu gom toàn bộ quả rụng bị dòi bỏ vào túi nilon buộc kín phơi nắng hoặc chôn sâu (tuyệt đối không vứt xuống góc vườn).',
      'Làm bẫy sinh học bằng chai nhựa có nước cốt chuối chín/giấm táo + 1 giọt nước rửa chén hoặc dùng Dịch Tỏi-Ớt-Gừng xịt quanh tán 5 ngày/lần.',
    ],
    organicProtocolEn: [
      'Bag young fruitlets individually using breathable non-woven fabric or foam sleeves when thumb-sized.',
      'Collect all fallen stung fruit into sealed plastic bags for disposal—never leave them to compost in pots.',
      'Hang DIY bottle traps baited with ripe banana/apple cider vinegar + 1 drop soap, and mist Garlic-Chili deterrent around foliage.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Hái bỏ quả đã có vết chích chảy nhựa, treo bẫy chai giấm.', actionEn: 'Cull stung fruit showing sap beads; hang vinegar bottle traps.' },
      { dayLabelVi: 'Ngày 2', dayLabelEn: 'Day 2', actionVi: 'Bao toàn bộ quả non khỏe mạnh còn lại bằng túi vải thoáng khí.', actionEn: 'Sleeve all healthy young fruitlets with breathable fruit bags.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Kiểm tra bẫy chai, thay mồi và bao bổ sung lứa quả mới đậu.', actionEn: 'Refresh bait traps and bag newly set fruitlets.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Xới nhẹ đất mặt chậu để lộ nhộng ruồi nếu trước đó có quả rụng.', actionEn: 'Lightly turn pot topsoil to expose any pupae from prior drops.' },
    ],
    recommendedRecipeIds: ['garlic_chili_ginger'],
    preventionVi: 'Bao trái sớm là biện pháp hữu cơ hiệu quả > 95% trên ban công và sân thượng đô thị.',
    preventionEn: 'Early individual fruit bagging provides > 95% organic protection on urban balconies.',
    safetyNoteVi: 'Dùng túi vải không dệt màu trắng thoáng khí để quả không bị hấp hơi nóng thối bên trong túi.',
    safetyNoteEn: 'Use breathable white non-woven bags rather than sealed plastic bags that trap solar heat.',
    clarifyingQuestionsVi: [
      'Trên vỏ quả có chấm chích nhỏ rỉ nhựa hoặc vùng thịt mềm nhũn không?',
      'Bạn đã tiến hành bao trái ngay từ khi quả còn nhỏ chưa?',
    ],
    clarifyingQuestionsEn: [
      'Do fruit skins show tiny sap-weeping punctures or localized soft mushy spots?',
      'Were the young fruits bagged early after petal drop?',
    ],
  },
  {
    id: 'fungus_gnats',
    nameVi: 'Muỗi Nấm Giá Thể & Giòi Ăn Rễ Tơ',
    nameEn: 'Fungus Gnats & Soil Larvae',
    scientificName: 'Bradysia spp. / Sciaridae',
    category: 'pest',
    severity: 'low',
    contagious: true,
    affectedParts: ['root_soil'],
    symptomIds: ['small_bugs', 'wilted_wet'],
    keywords: [
      'muoi nam', 'muỗi nấm', 'ruồi giấm đất', 'bọ đen bay quanh chậu', 'dòi đất', 'giá thể ẩm',
      'fungus gnats', 'tiny black flies soil', 'indoor plants', 'cây trong nhà', 'trầu bà', 'bã cà phê'
    ],
    commonHosts: ['Trầu bà', 'Cây nội thất', 'Cây con mới ươm', 'Húng bạc hà', 'Xà lách'],
    riskEnvironment: {
      watering: ['daily_heavy'],
      sunlight: ['low_light'],
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Rất nhiều ruồi/muỗi đen nhỏ li ti bay lượn sát mặt đất chậu, đặc biệt khi tưới nước.',
      'Mặt đất chậu luôn ẩm ướt, có thể có lớp rêu xanh hoặc bã trà/cà phê chưa hoai mục.',
      'Cây con mới ươm chậm lớn, rễ tơ bị gặm cụt dần.',
    ],
    visualSignsEn: [
      'Swarms of tiny black gnat-like flies hovering over pot soil, especially right after watering.',
      'Persistently damp soil surface, often with green algae or uncomposted coffee grounds/tea leaves.',
      'Seedlings stall in growth as translucent larvae nibble fine root hairs.',
    ],
    causeVi:
      'Mặt đất ẩm liên tục và chứa nhiều chất hữu cơ tươi chưa hoai mục (bã cà phê, vỏ trái cây, phân chuồng ướt) thu hút muỗi nấm đẻ trứng.',
    causeEn:
      'Continuously wet topsoil rich in uncomposted organic debris (coffee grounds, kitchen scraps) attracting egg-laying adults.',
    organicProtocolVi: [
      'Ngừng tưới nước cho đến khi lớp đất mặt khô sâu 2–3cm (ấu trùng muỗi nấm chết nhanh khi mặt đất khô ráo).',
      'Hớt bỏ 2cm lớp đất mặt cũ, phủ lên một lớp cát thô sạch, sỏi nhỏ hoặc đá perlite dày 1.5–2cm để ngăn muỗi đẻ trứng.',
      'Cắm bẫy dính màu vàng sát mặt chậu bắt muỗi trưởng thành và tưới chế phẩm Trichoderma/vi khuẩn Bti (nếu có) vào lần tưới tiếp theo.',
    ],
    organicProtocolEn: [
      'Allow the top 2–3cm of potting soil to dry completely between waterings—larvae cannot survive dry surface media.',
      'Skim off the top 2cm of soggy debris and top-dress with 1.5–2cm of clean coarse sand, fine gravel, or perlite to block egg laying.',
      'Place yellow sticky traps low at soil level for adults and drench with Trichoderma when resuming watering.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Ngưng tưới, dọn sạch bã hữu cơ trên mặt chậu, cắm bẫy vàng.', actionEn: 'Stop watering, remove surface organic scraps, set yellow traps.' },
      { dayLabelVi: 'Ngày 3', dayLabelEn: 'Day 3', actionVi: 'Rải lớp phủ cát/đá perlite dày 1.5cm lên mặt chậu.', actionEn: 'Top-dress soil surface with 1.5cm coarse sand or perlite.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Chỉ tưới từ khay đáy hoặc tưới khi mặt đất thực sự khô.', actionEn: 'Switch to bottom-watering or water only when topsoil dries.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Bẫy dính không còn bắt thêm muỗi mới; rễ tơ phục hồi.', actionEn: 'Traps remain clean; root zone stabilized.' },
    ],
    recommendedRecipeIds: ['trichoderma_drench'],
    preventionVi: 'Không rắc bã cà phê hay xác trà tươi trực tiếp lên mặt chậu cây trong nhà; luôn ủ hoai trước khi bón.',
    preventionEn: 'Never top-dress indoor pots with raw coffee grounds or fresh tea leaves; compost them fully first.',
    safetyNoteVi: 'Kiểm tra tránh nhầm muỗi nấm (bay là đà sát đất) với bọ phấn trắng (đậu mặt dưới lá).',
    safetyNoteEn: 'Distinguish soil-hugging dark gnats from leaf-underside whiteflies.',
    clarifyingQuestionsVi: [
      'Côn trùng bay quanh mặt đất chậu màu đen nhỏ hay đậu dưới mặt lá màu trắng?',
      'Bạn có thói quen rắc bã cà phê hoặc tưới nước hàng ngày cho chậu đặt trong nhà không?',
    ],
    clarifyingQuestionsEn: [
      'Are the flies dark and hovering around soil rather than white under leaves?',
      'Do you water daily or top-dress indoor pots with raw coffee grounds?',
    ],
  },

  // =========================================================================
  // 2. NHÓM NẤM BỆNH (7 LOẠI)
  // =========================================================================
  {
    id: 'root_rot',
    nameVi: 'Úng Nước & Thối Rễ Nấm Pythium / Phytophthora',
    nameEn: 'Overwatering & Pythium/Phytophthora Root Rot',
    scientificName: 'Pythium spp. / Phytophthora spp.',
    category: 'fungal',
    severity: 'high',
    contagious: true,
    affectedParts: ['root_soil', 'leaf_lower', 'stem_branch'],
    symptomIds: ['wilted_wet', 'yellow_lower_leaves', 'stem_black_rot'],
    keywords: [
      'thoi re', 'thối rễ', 'úng nước', 'héo rũ dù đất ẩm', 'rễ đen', 'mùi chua', 'đất nén chặt',
      'root rot', 'overwatering', 'wilted despite wet soil', 'đinh lăng', 'sen đá', 'cây chậu', 'sân thượng'
    ],
    commonHosts: ['Đinh lăng', 'Cây nội thất', 'Chanh', 'Ổi', 'Sen đá', 'Cà chua', 'Hoa hồng'],
    riskEnvironment: {
      watering: ['daily_heavy'],
      sunlight: ['low_light', 'moderate'],
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Lá héo rũ mềm nhũn ngay cả khi đất trong chậu vẫn ướt đẫm nước.',
      'Lá tầng gốc chuyển vàng ồ ạt và rụng sớm; cổ rễ sát mặt đất có thể thâm nâu.',
      'Nhấc bầu kiểm tra thấy rễ tơ chuyển màu nâu đen, tuột vỏ rễ và có mùi ẩm chua.',
    ],
    visualSignsEn: [
      'Foliage droops limp and wilted even though the container soil feels saturated.',
      'Lower canopy leaves turn yellow rapidly and shed; stem collar may darken.',
      'Roots appear dark brown/black, mushy with sloughing outer bark and a sour odor.',
    ],
    causeVi:
      'Giá thể đất thịt nén chặt thiếu xốp, lỗ thoát nước đáy chậu bị bít hoặc tưới đẫm hàng ngày khiến rễ thiếu oxy ngạt thở tạo điều kiện cho nấm nước Pythium tấn công.',
    causeEn:
      'Compacted heavy soil, blocked drainage holes, or daily overwatering starving roots of oxygen and triggering Pythium water molds.',
    organicProtocolVi: [
      'Ngưng tưới nước ngay lập tức; kê đáy chậu lên cao hơn mặt sàn 2–3cm để lỗ thoát nước thông thoáng.',
      'Nếu đất bí nặng, nhấc bầu thay giá thể tơi xốp mới (50% đất sạch/mun dừa xử lý chát + 30% trấu hun/perlite + 20% phân trùn quế), cắt bỏ rễ đen thối bằng kéo khử trùng cồn 70°.',
      'Khi đất vừa ráo mặt, tưới đẫm vùng rễ bằng Nấm đối kháng Trichoderma (3g/1L nước khử Clo) để ức chế nấm hại và kích rễ trắng mới.',
    ],
    organicProtocolEn: [
      'Stop watering immediately and elevate the pot base 2–3cm on pot feet for unobstructed drainage.',
      'If soil is soggy and compacted, unpot, trim blackened mushy roots with alcohol-sterilized shears, and repot into airy mix (perlite + coco coir + vermicompost).',
      'Once media drains to slightly moist, drench the root zone with Trichoderma solution (3g/1L dechlorinated water).',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Ngưng tưới, kê cao đáy chậu, xới nhẹ mép chậu tạo khe oxy.', actionEn: 'Halt watering, elevate pot base, aerate pot perimeter.' },
      { dayLabelVi: 'Ngày 3', dayLabelEn: 'Day 3', actionVi: 'Tỉa bớt 30% lá héo giảm thoát hơi nước; tưới Trichoderma khi đất se.', actionEn: 'Trim 30% wilted foliage to cut transpiration; drench Trichoderma as soil dries.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Đặt nơi sáng gián tiếp thoáng gió; kiểm tra độ ẩm bằng ngón tay trước khi tưới.', actionEn: 'Keep in bright shade with airflow; finger-test 3cm depth before watering.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Lá đứng thẳng trở lại, bật chồi rễ mới; chỉ tưới khi đất mặt khô 2–3cm.', actionEn: 'Turgor returns and new buds swell; water only when top 2–3cm dries.' },
    ],
    recommendedRecipeIds: ['trichoderma_drench', 'clarified_lime_water'],
    preventionVi: 'Luôn lót 3–5cm viên đất nung/xỉ than sạch dưới đáy chậu và chỉ tưới khi chọc ngón tay sâu 2–3cm thấy đất se khô.',
    preventionEn: 'Line pot bottoms with clay pebbles and only water when the top 2–3cm feels dry.',
    safetyNoteVi: 'Không bón bất kỳ loại phân đạm hay phân bò tươi nào khi bộ rễ đang thối tổn thương vì sẽ làm rễ xót chết nhanh hơn.',
    safetyNoteEn: 'Never apply fertilizer to damaged rotting roots—wait until new white rootlets and shoots recover.',
    clarifyingQuestionsVi: [
      'Khi chạm ngón tay sâu 2cm xuống đất chậu, đất đang ướt nhão hay khô rời?',
      'Phần cổ thân sát mặt đất có bị thâm đen nhũn hoặc có mùi hôi chua không?',
    ],
    clarifyingQuestionsEn: [
      'When pressing a finger 2cm into the soil, does it feel waterlogged or bone dry?',
      'Is the stem base near soil level darkened, mushy, or sour-smelling?',
    ],
  },
  {
    id: 'powdery_mildew',
    nameVi: 'Nấm Phấn Trắng Thực Vật',
    nameEn: 'Powdery Mildew Fungal Infection',
    scientificName: 'Podosphaera pannosa / Erysiphales',
    category: 'fungal',
    severity: 'medium',
    contagious: true,
    affectedParts: ['leaf_upper', 'new_shoot', 'flower_fruit'],
    symptomIds: ['white_powder', 'curled_shoot'],
    keywords: [
      'phan trang', 'phấn trắng', 'mốc trắng', 'bột mì trên lá', 'đốm phấn', 'nụ thui',
      'powdery mildew', 'white flour', 'hoa hồng', 'bí ngòi', 'dưa leo', 'mướp', 'đậu'
    ],
    commonHosts: ['Hoa hồng', 'Dưa leo', 'Bí ngòi', 'Mướp', 'Cà chua', 'Đậu bắp'],
    riskEnvironment: {
      sunlight: ['low_light', 'moderate'],
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Lớp bột phấn màu trắng xám như rắc bột mì phủ từng mảng trên mặt trên lá non, cuống hoa và nụ.',
      'Lá non quăn mép, giòn dễ rách; lớp phấn lan nhanh sang lá lân cận theo gió.',
      'Nụ hoa bị phủ phấn trắng khiến cánh hoa biến dạng và không nở.',
    ],
    visualSignsEn: [
      'Floury white or pale gray powdery patches spreading across upper leaf surfaces, petioles, and flower buds.',
      'Affected young leaves curl, thicken, and turn brittle as wind disperses spores.',
      'Flower buds coated in white powder distort and fail to open cleanly.',
    ],
    causeVi:
      'Thời tiết giao mùa đêm lạnh ngày ấm, độ ẩm không khí cao nhưng lá thiếu gió lưu thông hoặc bị tưới ướt tán vào chiều tối.',
    causeEn:
      'Warm days with cool humid nights, poor canopy airflow, or wetting foliage late in the evening.',
    organicProtocolVi: [
      'Cắt bỏ các lá và nụ nhiễm phấn trắng nặng bỏ vào túi rác kín (không vứt vào thùng ủ phân compost).',
      'Phun dung dịch Baking Soda sinh học (5g Baking soda + 3ml dầu ăn/Neem + 1.5ml xà phòng sinh học trong 1L nước) vào sáng sớm nắng nhẹ.',
      'Tỉa bớt cành đan chéo bên trong tán và chuyển sang tưới nước trực tiếp vào gốc buổi sáng.',
    ],
    organicProtocolEn: [
      'Prune and discard heavily coated leaves and buds in sealed trash (never compost infected trimmings).',
      'Spray Baking Soda bio-fungicide (5g baking soda + 3ml oil + 1.5ml bio soap per 1L water) in early morning sun.',
      'Thin overcrowded interior stems and water strictly at the root zone in the morning.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Tỉa bỏ lá phấn nặng, cách ly nhẹ khỏi chậu mẫn cảm khác.', actionEn: 'Prune heavily mildewed leaves and space pots apart.' },
      { dayLabelVi: 'Ngày 2', dayLabelEn: 'Day 2', actionVi: 'Phun Baking Soda + Neem lần 1 vào 07:00 sáng.', actionEn: 'Apply Baking Soda + Neem spray at 07:00.' },
      { dayLabelVi: 'Ngày 6', dayLabelEn: 'Day 6', actionVi: 'Phun nhắc lại lần 2; kiểm tra vết phấn đã xẹp chuyển xám chết.', actionEn: 'Second spray; confirm white colonies collapse into dry gray.' },
      { dayLabelVi: 'Ngày 12', dayLabelEn: 'Day 12', actionVi: 'Bón bổ sung kali hữu cơ/vỏ chuối tăng độ dày thành tế bào lá.', actionEn: 'Feed balanced organic potassium to strengthen leaf cuticles.' },
    ],
    recommendedRecipeIds: ['baking_soda_fungicide', 'neem_oil', 'clarified_lime_water'],
    preventionVi: 'Không tưới phun mưa lên lá sau 16:00 chiều và giữ khoảng cách thoáng giữa các chậu.',
    preventionEn: 'Avoid overhead foliar watering after 16:00 and keep adequate spacing between pots.',
    safetyNoteVi: 'Không pha quá 5g Baking soda/1L nước để tránh cháy viền lá non.',
    safetyNoteEn: 'Never exceed 5g baking soda per liter to avoid alkaline margin scorch.',
    clarifyingQuestionsVi: [
      'Lớp trắng có dễ dùng ngón tay quệt đi như bụi phấn mì trên mặt lá trên không?',
      'Ban công chỗ đặt cây có hay bị khuất gió hoặc độ ẩm ban đêm cao không?',
    ],
    clarifyingQuestionsEn: [
      'Does the white coating wipe off like dry flour powder from upper leaf surfaces?',
      'Does the plant sit in a humid, still-air corner?',
    ],
  },
  {
    id: 'anthracnose',
    nameVi: 'Thán Thư & Nấm Đốm Nâu Cháy Lá',
    nameEn: 'Anthracnose & Fungal Leaf Spot',
    scientificName: 'Colletotrichum gloeosporioides',
    category: 'fungal',
    severity: 'high',
    contagious: true,
    affectedParts: ['leaf_upper', 'flower_fruit', 'stem_branch'],
    symptomIds: ['brown_spots_halo', 'leaf_scorch_margin', 'fruit_rot_puncture'],
    keywords: [
      'than thu', 'thán thư', 'đốm nâu', 'đốm đen viền vàng', 'cháy lá loang', 'thối lõm trái',
      'anthracnose', 'brown spot yellow halo', 'ớt', 'ổi', 'xoài', 'hoa lan', 'hoa hồng'
    ],
    commonHosts: ['Ớt', 'Ổi', 'Hoa lan', 'Xoài lùn', 'Dâu tây', 'Cà chua'],
    riskEnvironment: {
      watering: ['daily_heavy'],
      regions: ['south', 'central', 'north'],
    },
    visualSignsVi: [
      'Đốm tròn màu nâu sẫm hoặc đen hơi lõm xuống, xung quanh có quầng vàng rõ rệt.',
      'Các đốm bệnh liên kết thành mảng cháy loang lổ lớn khiến lá khô rụng hàng loạt.',
      'Trên quả chín (ớt, ổi, cà chua) xuất hiện đốm thối tròn lõm sâu có các vòng đồng tâm.',
    ],
    visualSignsEn: [
      'Sunken circular dark brown or black lesions ringed by distinct yellow chlorotic halos.',
      'Spots coalesce into large necrotic patches leading to heavy defoliation.',
      'Ripening fruits (peppers, guava, tomato) show sunken circular rot spots with concentric rings.',
    ],
    causeVi:
      'Bào tử nấm Colletotrichum bắn lên theo giọt nước mưa hoặc nước tưới văng từ đất mặt lên lá và giữ ẩm qua đêm.',
    causeEn:
      'Colletotrichum fungal spores splashing up from soil onto wet leaves during rain or overhead watering.',
    organicProtocolVi: [
      'Khử trùng kéo bằng cồn 70°, cắt bỏ sạch lá, quả và cành có đốm thán thư; gom gọn bỏ thùng rác.',
      'Phun Dịch Tỏi - Ớt - Gừng hoặc Dầu Neem nhũ hóa liều trị (6ml/1L nước) 2 lần cách nhau 4 ngày.',
      'Phủ 1 lớp rơm khô, vỏ trấu sạch hoặc sỏi nhẹ trên mặt chậu để ngăn đất bắn bào tử nấm lên lá khi tưới.',
    ],
    organicProtocolEn: [
      'Sterilize pruning shears with 70% alcohol and remove all spotted leaves, twigs, and sunken fruit.',
      'Spray Garlic-Chili-Ginger bio-extract or Neem oil (6ml/1L) twice, 4 days apart.',
      'Mulch pot topsoil with clean straw, rice hulls, or light pebbles to prevent soil splash.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Cắt sạch lá/quả bệnh, khử trùng kéo, rải lớp phủ mặt chậu.', actionEn: 'Excise spotted tissues, sterilize blades, mulch topsoil.' },
      { dayLabelVi: 'Ngày 2', dayLabelEn: 'Day 2', actionVi: 'Phun Dầu Neem hoặc Dịch Tỏi-Ớt phủ 2 mặt lá.', actionEn: 'Apply Neem or Garlic-Chili spray across foliage.' },
      { dayLabelVi: 'Ngày 6', dayLabelEn: 'Day 6', actionVi: 'Phun nhắc lại và đưa chậu ra vị trí nhiều nắng sáng hơn.', actionEn: 'Repeat spray and shift pot toward brighter morning sun.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Bổ sung vỏ trứng nghiền hoặc canxi hữu cơ làm dày vách tế bào lá.', actionEn: 'Top-dress crushed eggshells to strengthen new leaf cell walls.' },
    ],
    recommendedRecipeIds: ['neem_oil', 'garlic_chili_ginger', 'clarified_lime_water'],
    preventionVi: 'Không tưới xối từ trên cao vào chiều tối; luôn vệ sinh lá rụng trên mặt chậu sau mưa.',
    preventionEn: 'Avoid evening overhead watering; clear fallen leaves promptly after rain.',
    safetyNoteVi: 'Rửa sạch kéo cắt giữa mỗi cây khác nhau bằng cồn 70° để tránh lây lan bào tử nấm.',
    safetyNoteEn: 'Wipe pruning blades with 70% alcohol between plants to prevent cross-infection.',
    clarifyingQuestionsVi: [
      'Đốm nâu trên lá có viền quầng vàng bao quanh hoặc vết lõm vòng đồng tâm trên quả không?',
      'Bệnh có xuất hiện ngay sau đợt mưa nhiều ngày hoặc tưới ướt lá ban đêm không?',
    ],
    clarifyingQuestionsEn: [
      'Do the brown lesions have yellow halos or concentric sunken rings on fruit?',
      'Did symptoms flare up after prolonged rain or wet foliage overnight?',
    ],
  },
  {
    id: 'rust_fungus',
    nameVi: 'Nấm Gỉ Sắt Mặt Dưới Lá',
    nameEn: 'Leaf Rust Fungus',
    scientificName: 'Puccinia spp. / Phakopsora spp.',
    category: 'fungal',
    severity: 'medium',
    contagious: true,
    affectedParts: ['leaf_lower', 'leaf_upper'],
    symptomIds: ['rust_pustules', 'brown_spots_halo'],
    keywords: [
      'gi sat', 'rỉ sắt', 'gỉ sắt', 'mụn cam', 'bột nâu đỏ', 'mặt dưới lá',
      'rust fungus', 'orange pustules', 'bạc hà', 'đậu', 'hoa cúc', 'hoa hồng', 'sung'
    ],
    commonHosts: ['Bạc hà', 'Đậu bắp / Đậu đũa', 'Hoa cúc', 'Hoa hồng', 'Sung Mỹ', 'Húng lủi'],
    riskEnvironment: {
      sunlight: ['low_light', 'moderate'],
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Mặt dưới lá nổi nhiều ổ mụn nhỏ li ti màu cam, vàng rỉ sắt hoặc nâu đỏ (quệt tay lên dính bụi cam).',
      'Mặt trên lá tương ứng hiện chấm vàng nhạt lốm đốm.',
      'Lá nhanh chóng úa khô và rụng hàng loạt từ tầng lá già lên ngọn.',
    ],
    visualSignsEn: [
      'Raised dusty orange, rust-brown, or cinnamon pustules clustered on leaf undersides (rubs off onto fingers).',
      'Corresponding pale yellow speckles visible on the upper leaf blade.',
      'Foliage dries out and drops prematurely from lower nodes upward.',
    ],
    causeVi:
      'Độ ẩm không khí cao kèm sương đêm kéo dài giúp bào tử nấm gỉ sắt nảy mầm trên mặt lá ẩm.',
    causeEn:
      'High ambient humidity and overnight leaf dew allowing rust urediniospores to germinate.',
    organicProtocolVi: [
      'Ngắt nhẹ nhàng các lá có ổ mụn cam cho thẳng vào túi nilon (tránh rung lắc mạnh làm bay bụi bào tử).',
      'Phun dung dịch Baking Soda sinh học hoặc Dầu Neem nhũ hóa (5ml/1L) phủ kín mặt dưới lá 5 ngày/lần.',
      'Tỉa thoáng tán gốc và đặt cây nơi có gió lưu thông tốt.',
    ],
    organicProtocolEn: [
      'Carefully snip pustule-bearing leaves straight into a bag without shaking spores onto neighboring plants.',
      'Spray Baking Soda fungicide or emulsified Neem oil (5ml/1L) thoroughly on leaf undersides every 5 days.',
      'Improve lower-canopy airflow and switch to morning root-only watering.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Ngắt lá có mụn cam, vệ sinh mặt chậu sạch sẽ.', actionEn: 'Remove pustule-laden leaves and clean pot surface.' },
      { dayLabelVi: 'Ngày 2', dayLabelEn: 'Day 2', actionVi: 'Phun Baking Soda + Neem kỹ mặt dưới lá.', actionEn: 'Apply Baking Soda + Neem beneath foliage.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Phun nhắc lại; theo dõi lá non không xuất hiện chấm vàng mới.', actionEn: 'Repeat spray; confirm fresh leaves stay spot-free.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Bón phân trùn quế giúp cây bật chồi lá mới thay thế.', actionEn: 'Top-dress vermicompost to support clean foliage regrowth.' },
    ],
    recommendedRecipeIds: ['baking_soda_fungicide', 'neem_oil'],
    preventionVi: 'Không trồng bạc hà hay rau thơm quá dày khít; tỉa thu hoạch ngọn định kỳ để nắng lọt vào thân.',
    preventionEn: 'Avoid overcrowding mint or herbs; harvest tips regularly to keep lower stems sunny and airy.',
    safetyNoteVi: 'Với bạc hà và rau gia vị ăn sống, chờ ít nhất 24–48 giờ và rửa sạch lá sau khi phun Neem/Baking Soda.',
    safetyNoteEn: 'For fresh culinary mint, wait 24–48 hours and wash leaves before consuming.',
    clarifyingQuestionsVi: [
      'Khi dùng ngón tay quệt vào mặt dưới lá có dính bột bụi màu cam hoặc nâu gỉ sắt không?',
      'Vết bệnh nằm chủ yếu ở tầng lá già phía dưới trước phải không?',
    ],
    clarifyingQuestionsEn: [
      'Does rubbing the underside bumps leave rusty-orange powder on your fingertip?',
      'Did symptoms begin on older lower leaves first?',
    ],
  },
  {
    id: 'downy_mildew',
    nameVi: 'Nấm Sương Mai Vàng Ô Bàn Cờ',
    nameEn: 'Downy Mildew',
    scientificName: 'Pseudoperonospora / Peronospora belbahrii',
    category: 'fungal',
    severity: 'high',
    contagious: true,
    affectedParts: ['leaf_upper', 'leaf_lower'],
    symptomIds: ['brown_spots_halo', 'white_powder', 'yellow_lower_leaves'],
    keywords: [
      'suong mai', 'sương mai', 'vàng góc cạnh', 'ô bàn cờ', 'mốc xám tím mặt dưới',
      'downy mildew', 'angular yellow patches', 'hung que', 'húng quế', 'dưa leo', 'cải', 'hoa hồng'
    ],
    commonHosts: ['Húng quế', 'Dưa leo', 'Rau cải', 'Xà lách', 'Hoa hồng', 'Mướp'],
    riskEnvironment: {
      watering: ['daily_heavy'],
      sunlight: ['low_light', 'moderate'],
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Mặt trên lá xuất hiện mảng vàng có đường viền góc cạnh sắc nét bị chặn bởi các đường gân lá (dạng ô bàn cờ).',
      'Mặt dưới lá tương ứng có lớp tơ mốc màu xám tím hoặc trắng xám mịn vào sáng sớm ẩm.',
      'Vết vàng nhanh chóng chuyển nâu sẫm, lá quăn rủ và thối rụng khi ẩm độ cao.',
    ],
    visualSignsEn: [
      'Angular yellow patches on upper leaf blades neatly bordered by leaf veins.',
      'Fuzzy purplish-gray or dirty-white spore growth on corresponding undersides in damp mornings.',
      'Lesions rapidly turn dark brown and collapse leaves in wet weather.',
    ],
    causeVi:
      'Thủy nấm giả (Oomycete) phát triển bùng phát khi trời mưa dầm, sương mù lạnh (Miền Bắc mùa đông xuân) hoặc ban công ẩm kéo dài.',
    causeEn:
      'Oomycete pathogen thriving in prolonged cool damp weather, morning fog, or continuously wet canopies.',
    organicProtocolVi: [
      'Loại bỏ ngay các lá có mảng vàng góc cạnh để cắt nguồn phát tán bào tử.',
      'Phun Nước Vôi Trong pha loãng (1:1 với nước sạch) hoặc dung dịch Baking Soda + Dầu Neem vào sáng sớm nắng nhẹ.',
      'Đặt cây nơi đón nắng nhiều hơn, thông thoáng gió; tưới gốc 100% vào buổi sáng.',
    ],
    organicProtocolEn: [
      'Remove all leaves displaying angular vein-bounded yellowing immediately.',
      'Spray diluted clarified lime water (1:1) or Baking Soda + Neem solution in gentle morning sun.',
      'Relocate pot to brighter, well-ventilated air and water strictly at soil level in the morning.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Ngắt lá bệnh, di chuyển chậu ra nơi thoáng nắng.', actionEn: 'Remove affected leaves and move pot to sunlit airflow.' },
      { dayLabelVi: 'Ngày 2', dayLabelEn: 'Day 2', actionVi: 'Phun Nước Vôi Trong loãng hoặc Baking Soda kỹ 2 mặt lá.', actionEn: 'Spray diluted lime water or Baking Soda across both sides.' },
      { dayLabelVi: 'Ngày 6', dayLabelEn: 'Day 6', actionVi: 'Kiểm tra mặt dưới lá sáng sớm không còn tơ xám tím.', actionEn: 'Verify undersides remain free of gray-purple fuzz at dawn.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Thu hái đọt húng quế/rau mới sạch bệnh.', actionEn: 'Clean healthy shoots ready for safe harvest.' },
    ],
    recommendedRecipeIds: ['clarified_lime_water', 'baking_soda_fungicide', 'neem_oil'],
    preventionVi: 'Tránh tưới phun lên lá húng quế và dưa leo khi dự báo có mưa hoặc sương lạnh.',
    preventionEn: 'Avoid wetting basil or cucumber foliage ahead of rainy or cool misty nights.',
    safetyNoteVi: 'Khác với Phấn Trắng (bột trắng mặt trên lá), Sương Mai có mảng vàng bị gân lá chặn góc cạnh và mốc xám tím mặt dưới.',
    safetyNoteEn: 'Unlike powdery mildew (white flour on top), downy mildew shows vein-bordered yellow tiles and gray fuzz beneath.',
    clarifyingQuestionsVi: [
      'Vết vàng trên mặt lá có bị đường gân chia thành các ô góc cạnh sắc nét không?',
      'Mặt dưới vùng vàng vào buổi sáng có lớp lông mốc xám tím không?',
    ],
    clarifyingQuestionsEn: [
      'Are upper yellow patches sharply bounded by leaf veins like tiles?',
      'Is there grayish-purple fuzz underneath the yellow spots in the morning?',
    ],
  },
  {
    id: 'sooty_mold',
    nameVi: 'Nấm Muội Đen Bồ Hóng Phủ Mặt Lá',
    nameEn: 'Black Sooty Mold Coating',
    scientificName: 'Capnodium spp. / Fumago spp.',
    category: 'fungal',
    severity: 'low',
    contagious: false,
    affectedParts: ['leaf_upper', 'stem_branch', 'flower_fruit'],
    symptomIds: ['black_soot', 'sticky_ants'],
    keywords: [
      'bo hong', 'bồ hóng', 'muội đen', 'bụi đen trên lá', 'nhọ nồi', 'màng đen lau được',
      'sooty mold', 'black powder on leaves', 'chanh', 'ổi', 'mai vàng', 'nguyệt quế'
    ],
    commonHosts: ['Chanh', 'Ổi', 'Nguyệt quế', 'Mai vàng', 'Hoa sứ', 'Cây ăn trái'],
    riskEnvironment: {
      sunlight: ['low_light', 'moderate'],
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Mặt trên lá và cành bị phủ lớp màng bột màu đen như muội than hoặc nhọ nồi.',
      'Dùng khăn ẩm lau nhẹ thì lớp đen trôi đi để lộ màu lá xanh hoặc vàng nhạt bên dưới.',
      'Thường đi kèm rệp sáp, rệp vừng, rệp vảy hoặc bọ phấn trắng ở tầng lá phía trên.',
    ],
    visualSignsEn: [
      'A papery or powdery black charcoal-like crust coats upper leaf surfaces and fruits.',
      'Wiping with a damp cloth removes the black film, revealing intact leaf tissue beneath.',
      'Almost always accompanied by sap-sucking pests (mealybugs, aphids, scale, whiteflies) above.',
    ],
    causeVi:
      'Nấm hoại sinh không ăn mô lá trực tiếp mà sống nhờ mật ngọt do rệp sáp, rệp vảy, rệp vừng và kiến thải ra; che ánh sáng khiến cây quang hợp kém.',
    causeEn:
      'Saprophytic fungi feeding on insect honeydew rather than plant tissue, blocking sunlight and photosynthesis.',
    organicProtocolVi: [
      'Xử lý dứt điểm nguồn côn trùng chích hút (rệp sáp/rệp vừng/vảy) ở tán trên bằng Dầu Neem hoặc cồn 70°.',
      'Phun đẫm Xà phòng Kali (10ml/1L nước mềm) lên lớp muội đen, chờ 30–60 phút cho mềm rồi xịt nước sạch rửa trôi hoặc lau nhẹ lá.',
      'Chặn kiến đen leo lên chậu bằng vòng vôi nông nghiệp.',
    ],
    organicProtocolEn: [
      'Eliminate the underlying honeydew-producing pests (mealybugs, scale, aphids, whiteflies) on upper stems first.',
      'Mist Potassium soap (10ml/1L soft water) over blackened leaves, wait 30–60 minutes, then rinse or wipe soot away cleanly.',
      'Block ants from tending honeydew pests around the pot base.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Phun Xà phòng Kali làm mềm lớp bồ hóng và rửa trôi lá.', actionEn: 'Apply Potassium soap to loosen soot and rinse foliage clean.' },
      { dayLabelVi: 'Ngày 2', dayLabelEn: 'Day 2', actionVi: 'Kiểm tra tán trên diệt sạch rệp sáp/rệp vảy gốc.', actionEn: 'Treat underlying sap-sucking pests on upper branches.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Phun nhắc Dầu Neem bảo vệ tán lá sạch.', actionEn: 'Follow-up Neem spray to keep leaves pest-free.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Lá quang hợp trở lại bình thường, không mọc lại muội đen.', actionEn: 'Foliage photosynthesizing cleanly without soot return.' },
    ],
    recommendedRecipeIds: ['potassium_soap', 'neem_oil'],
    preventionVi: 'Kiểm soát sớm kiến và rệp trên tán cây; bồ hóng sẽ tự biến mất hoàn toàn khi hết mật ngọt.',
    preventionEn: 'Stop ants and sap-suckers early; sooty mold disappears permanently once honeydew ceases.',
    safetyNoteVi: 'Đừng chỉ lau sạch muội đen mà quên diệt rệp ở tầng lá trên, nếu không bồ hóng sẽ phủ đen lại sau 1 tuần.',
    safetyNoteEn: 'Simply wiping soot without treating overhead pests will let black mold return within a week.',
    clarifyingQuestionsVi: [
      'Khi dùng khăn ướt lau thử lên vết đen trên lá, vết đen có trôi đi để lộ mặt lá xanh bên dưới không?',
      'Trên các cành phía trên có rệp sáp, rệp vảy hoặc kiến đen không?',
    ],
    clarifyingQuestionsEn: [
      'Does the black coating wipe off cleanly with a wet cloth?',
      'Are mealybugs, scales, or aphids present on branches above the blackened leaves?',
    ],
  },
  {
    id: 'damping_off',
    nameVi: 'Chết Rạp Cây Con (Lở Cổ Rễ)',
    nameEn: 'Seedling Damping-Off',
    scientificName: 'Rhizoctonia solani / Pythium ultimum',
    category: 'fungal',
    severity: 'high',
    contagious: true,
    affectedParts: ['stem_branch', 'root_soil'],
    symptomIds: ['stem_black_rot', 'wilted_wet'],
    keywords: [
      'chet rap', 'chết rạp cây con', 'lở cổ rễ', 'gãy ngang gốc', 'thắt eo thân', 'ươm hạt',
      'damping off', 'seedling collapse', 'rau mầm', 'cà chua con', 'ớt con'
    ],
    commonHosts: ['Rau mầm', 'Cây con mới gieo hạt', 'Cà chua con', 'Ớt con', 'Xà lách'],
    riskEnvironment: {
      watering: ['daily_heavy'],
      sunlight: ['low_light'],
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Cây con đang xanh tốt đột ngột ngã rạp ngang sát mặt đất như bị cắt.',
      'Đoạn thân sát mặt giá thể bị thắt nhỏ lại, mềm nhũn và chuyển màu nâu sũng nước.',
      'Có thể thấy màng tơ nấm trắng mỏng bò lan trên mặt khay ươm ẩm.',
    ],
    visualSignsEn: [
      'Healthy-looking seedlings suddenly topple flat at the soil line.',
      'The stem collar at soil level pinches thin, water-soaked, and brownish.',
      'Fine white cobweb-like mycelium may spread across overly wet seed trays.',
    ],
    causeVi:
      'Gieo hạt quá dày, giá thể chưa xử lý mầm bệnh, tưới phun sương liên tục trong không gian thiếu nắng gió.',
    causeEn:
      'Overcrowded seed trays, unsterilized potting mix, and excessive misting in stagnant low-light conditions.',
    organicProtocolVi: [
      'Nhổ bỏ ngay các cây con đã ngã rạp cùng một chút đất xung quanh gốc để chặn sợi nấm bò sang cây khỏe.',
      'Rắc nhẹ bột quế (Cinnamon) nguyên chất lên mặt khay ươm như chất kháng nấm tự nhiên an toàn cho cây non, hoặc tưới rất nhẹ Trichoderma.',
      'Ngưng phun đẫm; mở nắp che ẩm khay ươm và đặt nơi sáng thoáng có gió nhẹ.',
    ],
    organicProtocolEn: [
      'Remove collapsed seedlings and a pinch of surrounding media immediately to halt mycelial spread.',
      'Dust ground culinary cinnamon lightly over topsoil as a gentle natural fungicide, or apply dilute Trichoderma.',
      'Remove humidity domes, pause heavy misting, and provide gentle air circulation and bright indirect light.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Tỉa bỏ cây rạp, mở thoáng khay ươm, rắc bột quế mỏng.', actionEn: 'Cull collapsed seedlings, ventilate tray, dust light cinnamon.' },
      { dayLabelVi: 'Ngày 3', dayLabelEn: 'Day 3', actionVi: 'Chỉ tưới từ khay đáy khi giá thể se nhẹ.', actionEn: 'Bottom-water gently only when surface mix begins drying.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Thân cây con còn lại cứng cáp dần dưới nắng sáng.', actionEn: 'Surviving stems toughen under gentle morning sun.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Khi có 2 cặp lá thật, sang bầu giá thể sạch tơi xốp.', actionEn: 'Transplant at 2 true-leaf stage into clean airy mix.' },
    ],
    recommendedRecipeIds: ['trichoderma_drench', 'clarified_lime_water'],
    preventionVi: 'Dùng giá thể ươm sạch mới (mun dừa đã xả chát + vermiculite/perlite + trộn sẵn Trichoderma); gieo thưa vừa phải.',
    preventionEn: 'Sow thinly in fresh sterile seed-starting mix pre-inoculated with Trichoderma.',
    safetyNoteVi: 'Rau mầm ăn trực tiếp không dùng nước vôi; ưu tiên bột quế sạch, ánh sáng và thông gió.',
    safetyNoteEn: 'For edible microgreens, rely on airflow, light, and clean media rather than lime water.',
    clarifyingQuestionsVi: [
      'Cây bị gãy thắt nhỏ ngay sát mặt đất khi còn là cây mầm mới lên lá mầm đúng không?',
      'Khay ươm có đang đậy nắp giữ ẩm hoặc đặt ở nơi thiếu gió/nắng không?',
    ],
    clarifyingQuestionsEn: [
      'Are seedlings pinching thin right at the soil line during the cotyledon stage?',
      'Is the seed tray covered or kept in stagnant humid shade?',
    ],
  },

  // =========================================================================
  // 3. NHÓM VI KHUẨN & VIRUS (3 LOẠI)
  // =========================================================================
  {
    id: 'bacterial_wilt',
    nameVi: 'Héo Xanh Vi Khuẩn Mạch Dẫn',
    nameEn: 'Bacterial Wilt',
    scientificName: 'Ralstonia solanacearum',
    category: 'bacterial_viral',
    severity: 'high',
    contagious: true,
    affectedParts: ['stem_branch', 'root_soil'],
    symptomIds: ['wilted_wet', 'stem_black_rot'],
    keywords: [
      'heo xanh', 'héo xanh', 'chết xanh', 'vẫn xanh nhưng héo rũ', 'dịch đục cắt thân',
      'bacterial wilt', 'green wilt', 'cà chua', 'ớt', 'cà tím', 'khoai tây', 'dưa leo'
    ],
    commonHosts: ['Cà chua', 'Ớt', 'Cà tím', 'Dưa leo', 'Cúc'],
    riskEnvironment: {
      watering: ['daily_heavy'],
      regions: ['south', 'central', 'north'],
    },
    visualSignsVi: [
      'Cây đang tươi xanh (lá chưa kịp chuyển vàng) đột ngột héo rũ toàn thân vào buổi trưa nắng, chiều tối có thể hơi hồi lại 1–2 ngày đầu rồi héo chết hẳn.',
      'Cắt ngang thân sát gốc không thấy thối đen ngoài vỏ nhưng lõi mạch dẫn bên trong hóa nâu.',
      'Thả đoạn thân cắt vào ly nước trong 3–5 phút thấy sợi dịch nhầy màu trắng đục chảy ra từ mặt cắt.',
    ],
    visualSignsEn: [
      'Plant wilts rapidly while foliage is still completely green—partially recovering overnight for 1–2 days before collapsing.',
      'Cross-section of lower stem reveals browned internal vascular rings.',
      'Suspending a cut stem piece in a glass of clear water releases milky white bacterial ooze threads within minutes.',
    ],
    causeVi:
      'Vi khuẩn Ralstonia xâm nhập từ đất bị nhiễm bệnh qua vết thương rễ (do tuyến trùng hoặc xới đất mạnh) và làm tắc nghẽn hoàn toàn mạch dẫn nước.',
    causeEn:
      'Soil-borne Ralstonia bacteria entering root wounds and clogging water-transporting xylem vessels.',
    organicProtocolVi: [
      'Kiểm tra nhanh bằng ly nước trong: nếu thấy dòng dịch trắng đục chảy ra từ thân, KHÔNG thể cứu chữa được — cần nhổ bỏ ngay cả bầu đất vào túi rác kín để tránh lây sang chậu khác.',
      'Khử trùng chậu nhựa bằng nước vôi đặc hoặc phơi nắng gắt ít nhất 7 ngày; rửa dụng cụ làm vườn bằng cồn 70°.',
      'Không trồng lại họ Cà (cà chua, ớt, cà tím) vào đất cũ; thay đất mới phối trộn Trichoderma và luân canh với hành lá/rau cải.',
    ],
    organicProtocolEn: [
      'Run the clear-water stem test: if milky bacterial threads stream out, the plant cannot recover—bag and discard the entire plant and soil immediately.',
      'Sanitize the empty container with lime wash or 7 days of direct solarization, and alcohol-wipe all tools.',
      'Never replant Solanaceae (tomatoes, peppers, eggplant) in the old soil; rotate with green onions or leafy brassicas.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Thử nghiệm ly nước; cách ly triệt để chậu nghi ngờ.', actionEn: 'Perform glass-water ooze test; strictly quarantine pot.' },
      { dayLabelVi: 'Ngày 2', dayLabelEn: 'Day 2', actionVi: 'Nếu dương tính héo xanh, loại bỏ bầu đất và khử trùng chậu/kéo.', actionEn: 'If positive, discard infected media and sanitize pot/shears.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Phơi nắng chậu sạch và chuẩn bị giá thể mới giàu Trichoderma.', actionEn: 'Solarize clean container and prep fresh Trichoderma-rich mix.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Trồng giống cây khác họ (húng, hành, cải) hoặc ghép cà chua gốc kháng.', actionEn: 'Replant non-host crop (herbs, onions) or grafted resistant rootstock.' },
    ],
    recommendedRecipeIds: ['clarified_lime_water', 'trichoderma_drench'],
    preventionVi: 'Không dùng lại đất cũ vừa trồng cà chua/ớt bị chết; rải thêm hoa vạn thọ nghiền hoặc trùn quế tăng vi sinh vật có ích đối kháng.',
    preventionEn: 'Never reuse soil from wilted tomatoes/peppers; maintain high beneficial microbial diversity with vermicompost.',
    safetyNoteVi: 'Tuyệt đối không dùng đất từ chậu héo xanh để trộn trồng cho chậu khác vì vi khuẩn tồn tại nhiều năm trong đất.',
    safetyNoteEn: 'Never recycle potting mix from a bacterial wilt case into other planters.',
    clarifyingQuestionsVi: [
      'Lá cây có héo rũ đồng loạt trong khi vẫn giữ màu xanh lục (chưa vàng rụng) không?',
      'Khi cắt thử 1 đoạn cành/thân dưới thả vào ly nước sạch, có thấy sợi dịch trắng đục chảy xuống không?',
    ],
    clarifyingQuestionsEn: [
      'Did the entire plant collapse while leaves were still green rather than yellowing first?',
      'Does a cut lower stem stream milky threads when suspended in clear water?',
    ],
  },
  {
    id: 'bacterial_leaf_spot',
    nameVi: 'Đốm Lá Vi Khuẩn Loang Nước',
    nameEn: 'Bacterial Leaf Spot & Canker',
    scientificName: 'Xanthomonas campestris / Pseudomonas syringae',
    category: 'bacterial_viral',
    severity: 'medium',
    contagious: true,
    affectedParts: ['leaf_upper', 'leaf_lower', 'flower_fruit'],
    symptomIds: ['brown_spots_halo', 'leaf_scorch_margin'],
    keywords: [
      'dom vi khuan', 'đốm vi khuẩn', 'vết úng nước', 'đốm trong mờ', 'loét lá', 'mụn sần vỏ quả',
      'bacterial leaf spot', 'water soaked lesions', 'ớt', 'cà chua', 'chanh', 'bưởi'
    ],
    commonHosts: ['Ớt', 'Cà chua', 'Chanh', 'Quất', 'Xà lách', 'Húng quế'],
    riskEnvironment: {
      watering: ['daily_heavy'],
      regions: ['south', 'central', 'north'],
    },
    visualSignsVi: [
      'Đốm nhỏ góc cạnh có vẻ sũng nước (nhìn xuyên sáng thấy trong mờ như thấm dầu) rồi chuyển nâu đen.',
      'Xung quanh đốm có viền vàng sáng; đôi khi phần giữa đốm khô rách thủng lỗ.',
      'Trên quả ớt/chanh tạo các nốt sần sùi thô ráp (ghẻ loét).',
    ],
    visualSignsEn: [
      'Tiny angular water-soaked spots appearing translucent when backlit, darkening to brown-black.',
      'Bright yellow halos ring lesions, and dry centers may crack into shot-holes.',
      'Raised corky scabs develop on pepper or citrus rinds.',
    ],
    causeVi:
      'Vi khuẩn lây lan cực nhanh qua giọt nước mưa gió bão, nước tưới phun từ trên xuống hoặc qua tay/kéo chạm vào lá ướt.',
    causeEn:
      'Bacteria spreading rapidly via wind-driven rain splash, overhead watering, or touching wet infected foliage.',
    organicProtocolVi: [
      'Tuyệt đối không động vào hoặc cắt tỉa cây khi lá đang ướt sương hay vừa mưa xong.',
      'Chờ lá khô ráo, khử trùng kéo bằng cồn 70°, cắt bỏ lá nhiễm nặng; tưới Nước Vôi Trong loãng (1:1) phun phủ bề mặt lá sáng sớm.',
      'Tạm chuyển chậu vào mái hiên thoáng tránh mưa tạt trực tiếp 5–7 ngày và chỉ tưới vào gốc.',
    ],
    organicProtocolEn: [
      'Never handle or prune plants while foliage is wet from rain or dew.',
      'Once dry, remove spotted leaves with alcohol-wiped shears and mist diluted clarified lime water (1:1) in morning light.',
      'Shelter pots from splashing rain for 5–7 days and water exclusively at soil level.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Chờ lá khô, cắt lá bệnh, dời vào nơi tránh mưa tạt.', actionEn: 'Wait until dry, prune lesions, shelter from rain splash.' },
      { dayLabelVi: 'Ngày 2', dayLabelEn: 'Day 2', actionVi: 'Phun Nước Vôi Trong loãng hoặc Dịch Tỏi-Gừng sáng sớm.', actionEn: 'Mist diluted lime water or Garlic-Ginger extract at dawn.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Theo dõi không xuất hiện thêm đốm sũng nước mới trên lá non.', actionEn: 'Confirm young leaves remain free of water-soaked dots.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Tỉa thưa tán tăng lưu thông gió tự nhiên.', actionEn: 'Thin canopy slightly for rapid morning drying.' },
    ],
    recommendedRecipeIds: ['clarified_lime_water', 'garlic_chili_ginger'],
    preventionVi: 'Không tưới phun lên tán vào buổi chiều; rửa tay sạch sau khi xử lý cây bệnh trước khi chạm cây khác.',
    preventionEn: 'Water soil only and wash hands after touching diseased plants.',
    safetyNoteVi: 'Đốm vi khuẩn không đáp ứng với Baking soda yếu; cần kết hợp cách ly nước bắn lên lá và giữ tán khô thoáng.',
    safetyNoteEn: 'Keeping foliage dry and splash-free is essential because bacteria multiply in surface water films.',
    clarifyingQuestionsVi: [
      'Khi giơ lá bệnh ra trước ánh sáng, quanh đốm nâu có viền trong mờ như thấm dầu/sũng nước không?',
      'Bệnh có bùng phát ngay sau mưa lớn gió tạt không?',
    ],
    clarifyingQuestionsEn: [
      'Do spots look translucent or oil-soaked around the edges when held to light?',
      'Did spots appear shortly after heavy wind-driven rain?',
    ],
  },
  {
    id: 'leaf_curl_virus',
    nameVi: 'Virus Khảm & Xoăn Đầu Lân (Bọ Phấn Truyền)',
    nameEn: 'Viral Leaf Curl & Mosaic',
    scientificName: 'Tomato Yellow Leaf Curl Virus (TYLCV) / Begomovirus',
    category: 'bacterial_viral',
    severity: 'high',
    contagious: true,
    affectedParts: ['new_shoot', 'leaf_upper', 'flower_fruit'],
    symptomIds: ['curled_shoot', 'yellow_spots', 'small_bugs'],
    keywords: [
      'xoan dau lan', 'xoăn đầu lân', 'khảm lá', 'virus', 'lá non co dúm', 'biến dạng loang lổ',
      'leaf curl virus', 'mosaic', 'tyclv', 'cà chua', 'ớt', 'dưa leo', 'đu đủ'
    ],
    commonHosts: ['Cà chua', 'Ớt', 'Dưa leo', 'Đu đủ', 'Bí đỏ'],
    riskEnvironment: {
      regions: ['south', 'central', 'north'],
    },
    visualSignsVi: [
      'Ngọn non chùn lại thành búi dày, lá non xoăn dúm nhỏ hơn bình thường nhiều lần (xoăn đầu lân).',
      'Phiến lá loang lổ mảng xanh đậm – vàng nhạt xen kẽ (khảm), gân lá biến dạng.',
      'Hoa rụng hàng loạt hoặc không đậu quả; toàn thân cây lùn hẳn so với cây cùng lứa.',
    ],
    visualSignsEn: [
      'Shoot tips bunch into stunted rosettes with severely puckered, dwarfed young leaves.',
      'Distinct mottled mosaic of dark green and pale yellow patches with distorted veins.',
      'Heavy blossom drop and overall stunting compared to healthy companions.',
    ],
    causeVi:
      'Virus thực vật truyền từ cây bệnh qua cây khỏe do bọ phấn trắng, rệp vừng hoặc bọ trĩ chích hút; virus nằm trong nhựa cây nên không có thuốc phun diệt khỏi được.',
    causeEn:
      'Plant viruses transmitted in sap by whiteflies, aphids, or thrips; systemic viral infection cannot be cured chemically or organically.',
    organicProtocolVi: [
      'Nhổ bỏ cây nhiễm virus nặng ngay lập tức nếu trồng chung với nhiều cây cà chua/ớt khỏe khác để bảo toàn cả vườn.',
      'Nếu cây chỉ mới có triệu chứng nhẹ và trồng riêng 1 chậu: tuyệt đối giữ cách ly xa, phun Dầu Neem + treo bẫy vàng diệt sạch bọ phấn/rệp để không truyền bệnh sang chậu hàng xóm.',
      'Rửa sạch tay và kéo cắt bằng xà phòng + cồn 70° sau khi chạm vào cây nhiễm virus.',
    ],
    organicProtocolEn: [
      'Rogue out severely stunted virus-infected plants promptly if growing alongside healthy susceptible crops.',
      'If isolating a single mild pot, aggressively control whiteflies and aphids with Neem oil and yellow sticky traps so vectors cannot spread sap.',
      'Scrub hands and tools with soap and 70% alcohol after handling.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Treo bẫy dính vàng diệt bọ phấn/rệp, cách ly triệt để chậu.', actionEn: 'Hang yellow traps for vectors and strictly isolate container.' },
      { dayLabelVi: 'Ngày 3', dayLabelEn: 'Day 3', actionVi: 'Phân biệt xoăn do bọ trĩ (chồi mới phục hồi sau phun) với virus (ngọn lùn khảm liên tục).', actionEn: 'Differentiate insect curl (new shoots recover) from systemic virus.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Nếu ngọn mới vẫn xoăn vàng khảm không phục hồi, nhổ bỏ thay giống kháng.', actionEn: 'If new flushes remain stunted and mosaic, replace with resistant seed.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Khử trùng dụng cụ và chọn giống F1 kháng TYLCV cho vụ sau.', actionEn: 'Sanitize tools and select virus-resistant varieties next cycle.' },
    ],
    recommendedRecipeIds: ['neem_oil', 'potassium_soap'],
    preventionVi: 'Diệt bọ phấn/rệp ngay từ lúc cây còn non và chọn hạt giống F1 có nhãn kháng bệnh xoăn lá virus.',
    preventionEn: 'Control whiteflies and aphids from seedling stage and choose virus-resistant varieties.',
    safetyNoteVi: 'Cần phân biệt kỹ với xoăn ngọn do Bọ Trĩ/Rệp: sâu chích hút chữa hết sâu là ngọn mới phẳng lại; virus thì ngọn mới vẫn xoăn lùn liên tục.',
    safetyNoteEn: 'Confirm it is not simple thrips/aphid curl: pest curl recovers after spraying, whereas viral stunting persists on every new leaf.',
    clarifyingQuestionsVi: [
      'Trình trạng xoăn ngọn có kèm các mảng loang màu xanh đậm - vàng nhạt kiểu bức tranh khảm trên lá không?',
      'Trên cây trước đó có bọ phấn trắng bay ra hoặc rệp vừng bám không?',
    ],
    clarifyingQuestionsEn: [
      'Is leaf curling accompanied by blotchy dark-green and yellow mosaic patterns?',
      'Were whiteflies or aphids spotted on the plant earlier?',
    ],
  },

  // =========================================================================
  // 4. NHÓM THIẾU DINH DƯỠNG & VI LƯỢNG (4 LOẠI)
  // =========================================================================
  {
    id: 'nitrogen_deficiency',
    nameVi: 'Thiếu Đạm Hữu Cơ (Vàng Lá Già Tầng Dưới)',
    nameEn: 'Nitrogen (N) Deficiency',
    scientificName: 'Foliar Macronutrient Chlorosis (N)',
    category: 'nutrient',
    severity: 'low',
    contagious: false,
    affectedParts: ['leaf_lower', 'new_shoot'],
    symptomIds: ['yellow_lower_leaves'],
    keywords: [
      'thieu dam', 'thiếu đạm', 'vàng đều lá già', 'lá dưới vàng nhạt', 'cây còi cọc', 'bạc màu',
      'nitrogen deficiency', 'uniform yellowing old leaves', 'rau ăn lá', 'cải', 'xà lách', 'cà chua'
    ],
    commonHosts: ['Rau cải', 'Xà lách', 'Cà chua', 'Chanh', 'Ổi', 'Húng quế'],
    riskEnvironment: {
      watering: ['daily_heavy'],
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Các lá già ở tầng gốc chuyển màu vàng nhạt đồng đều cả phiến lá lẫn gân lá rồi rụng dần.',
      'Trong khi đó lá non ở ngọn vẫn xanh nhưng kích thước nhỏ hơn bình thường, thân mảnh.',
      'Không có dấu hiệu đốm nấm, tơ nhện hay đất úng thối.',
    ],
    visualSignsEn: [
      'Older lower leaves turn uniformly pale green to yellow across both blade and veins before dropping.',
      'Upper shoots remain green but grow thin, slow, and undersized.',
      'No fungal lesions, insects, or waterlogged root rot present.',
    ],
    causeVi:
      'Đất chậu nhỏ trồng lâu ngày cạn kiệt đạm hữu cơ hoặc tưới quá nhiều nước làm rửa trôi dinh dưỡng khỏi đáy chậu.',
    causeEn:
      'Nutrient depletion in small aging container soil or frequent heavy watering leaching soluble nitrogen.',
    organicProtocolVi: [
      'Rải 1 lớp phân trùn quế hoặc phân compost hoai mục dày 2cm lên bề mặt chậu rồi xới nhẹ.',
      'Tưới bổ sung đạm hữu cơ dễ hấp thu: dịch cá thủy phân pha loãng 1:100, nước vo gạo ủ chua pha 1:10 hoặc trà phân trùn quế 7 ngày/lần.',
      'Với rau ăn lá, tăng ánh nắng sáng 4–5 giờ/ngày để cây tổng hợp diệp lục nhanh.',
    ],
    organicProtocolEn: [
      'Top-dress 2cm of mature vermicompost or aged compost onto the pot surface.',
      'Water with gentle organic nitrogen tea—diluted fish hydrolysate (1:100) or aerated worm casting tea weekly.',
      'Ensure 4–5 hours of direct morning sun so leafy crops rebuild chlorophyll rapidly.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Tỉa bỏ lá già đã vàng rục hoàn toàn; bón phân trùn quế mặt chậu.', actionEn: 'Remove fully spent yellow lower leaves; top-dress vermicompost.' },
      { dayLabelVi: 'Ngày 3', dayLabelEn: 'Day 3', actionVi: 'Tưới 1 đợt đạm cá/trà trùn quế loãng buổi sáng.', actionEn: 'Drench diluted organic fish or worm-casting tea.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Tán giữa và lá non bắt đầu đậm xanh trở lại.', actionEn: 'Mid-canopy and new foliage deepen in green tone.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Chồi mới mập khỏe; duy trì bón bổ sung định kỳ 15 ngày/lần.', actionEn: 'Vigorous shoot growth; maintain bi-weekly organic feeding.' },
    ],
    recommendedRecipeIds: ['trichoderma_drench'],
    preventionVi: 'Trộn 20–30% phân trùn quế khi chuẩn bị giá thể và bổ sung lớp phân mặt mỗi 3–4 tuần.',
    preventionEn: 'Blend 20–30% vermicompost into initial potting mixes and refresh top-dressing every 3–4 weeks.',
    safetyNoteVi: 'Đạm hữu cơ (cá ủ, đậu tương, trùn quế) cần tưới loãng; không bón đạm cá chưa pha loãng sát gốc gây xót rễ.',
    safetyNoteEn: 'Always dilute liquid organic nitrogen fertilizers per label to avoid root burn.',
    clarifyingQuestionsVi: [
      'Vàng lá bắt đầu từ các lá già sát gốc và vàng đều cả gân lẫn phiến lá đúng không?',
      'Lần gần nhất bạn bổ sung phân bón hoặc thay lớp đất mặt chậu là bao lâu rồi?',
    ],
    clarifyingQuestionsEn: [
      'Did uniform yellowing begin on older lower leaves across both veins and blades?',
      'How long ago was the container last fertilized or top-dressed?',
    ],
  },
  {
    id: 'iron_magnesium_chlorosis',
    nameVi: 'Vàng Lá Gân Xanh (Thiếu Vi Lượng Sắt / Magie)',
    nameEn: 'Iron & Magnesium Interveinal Chlorosis',
    scientificName: 'Fe / Mg Micronutrient Immobilization',
    category: 'nutrient',
    severity: 'low',
    contagious: false,
    affectedParts: ['new_shoot', 'leaf_upper', 'leaf_lower'],
    symptomIds: ['green_veins_yellow_leaf'],
    keywords: [
      'vang la gan xanh', 'vàng lá gân xanh', 'thiếu sắt', 'thiếu magie', 'gân xanh nổi rõ', 'kiềm đất',
      'chlorosis', 'interveinal yellowing', 'green veins', 'chanh', 'hoa hồng', 'mai vàng', 'cẩm tú cầu'
    ],
    commonHosts: ['Chanh', 'Hoa hồng', 'Mai vàng', 'Cẩm tú cầu', 'Cây ăn trái chậu'],
    riskEnvironment: {
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Phiến lá chuyển màu vàng chanh hoặc trắng ngà trong khi hệ thống gân lá vẫn giữ màu xanh đậm nổi hình mạng lưới rất rõ.',
      'Nếu xuất hiện trước ở LÁ NON trên ngọn → thiếu Sắt (Fe); nếu ở LÁ GIÀ bên dưới → thiếu Magie (Mg).',
      'Không có sâu bọ hay vết thối; lá mỏng và ngọn chậm vươn.',
    ],
    visualSignsEn: [
      'Leaf blades turn lemon-yellow or ivory while the network of veins remains sharply dark green.',
      'Appearing first on YOUNG tip leaves indicates Iron (Fe) deficiency; on OLDER lower leaves indicates Magnesium (Mg).',
      'No pests or lesions; shoot elongation slows down.',
    ],
    causeVi:
      'Đất chậu bị kiềm hóa (pH > 7.2) do tưới nước máy có nhiều canxi/clo lâu ngày hoặc rải vôi quá tay khiến rễ không hấp thụ được sắt và magie.',
    causeEn:
      'Alkaline potting soil (pH > 7.2) from prolonged municipal hard-water irrigation or excess lime locking out trace iron and magnesium.',
    organicProtocolVi: [
      'Rải lớp phân trùn quế giàu axit humic dày 2cm lên mặt chậu để đệm cân bằng pH vùng rễ về mức 6.0–6.5.',
      'Tưới dịch chuối trứng sữa ủ men vi sinh pha loãng 1:30 hoặc nước trà bã cà phê đã ủ hoai (chua nhẹ) 10 ngày/lần.',
      'Nếu thiếu nặng trên chanh/hoa hồng: phun phân bón lá Chelated Iron (Fe-EDDHA 0.1%) hoặc pha 2g muối Epsom (MgSO₄) vào 1L nước tưới gốc lúc chiều mát.',
    ],
    organicProtocolEn: [
      'Top-dress 2cm of humic-rich vermicompost to gently buffer soil pH back into the optimal 6.0–6.5 window.',
      'Drench diluted fermented banana bio-tea (1:30) every 10 days to supply chelated trace minerals.',
      'For severe citrus/rose chlorosis, foliar-spray organic chelated Iron (0.1%) or drench 2g Epsom salt (MgSO₄) per 1L water.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Ngừng bón vôi/tro bếp nếu đang dùng; rải trùn quế mặt chậu.', actionEn: 'Stop lime or wood ash immediately; top-dress vermicompost.' },
      { dayLabelVi: 'Ngày 3', dayLabelEn: 'Day 3', actionVi: 'Phun/tưới vi lượng Sắt hữu cơ hoặc Epsom (Magie) buổi sáng.', actionEn: 'Apply chelated Iron or Epsom salt drench in the morning.' },
      { dayLabelVi: 'Ngày 10', dayLabelEn: 'Day 10', actionVi: 'Lứa lá non mới ra có màu xanh mướt đồng đều.', actionEn: 'Newly unfurled flush emerges uniformly vibrant green.' },
      { dayLabelVi: 'Ngày 21', dayLabelEn: 'Day 21', actionVi: 'Thay 30% đất mặt chậu để phục hồi độ tơi xốp dài hạn.', actionEn: 'Refresh top 30% potting soil for lasting pH stability.' },
    ],
    recommendedRecipeIds: ['trichoderma_drench'],
    preventionVi: 'Dùng nước mưa hoặc nước máy để bay hơi qua đêm; thay 30% giá thể mặt chậu mỗi 6 tháng.',
    preventionEn: 'Use rainwater or rested tap water and refresh 30% of top potting mix every 6 months.',
    safetyNoteVi: 'Tránh rắc tro bếp hoặc vôi thường xuyên cho cây chanh, hoa hồng, việt quất vì dễ làm tăng pH đất gây khóa vi lượng Sắt.',
    safetyNoteEn: 'Avoid frequent wood ash or lime applications on citrus and roses to prevent pH lockout.',
    clarifyingQuestionsVi: [
      'Gân lá vẫn xanh đậm nổi bật như mạng nhện trên nền phiến lá vàng đúng không?',
      'Hiện tượng này xuất hiện ở lá non trên ngọn (thiếu Sắt) hay lá già tầng dưới (thiếu Magie)?',
    ],
    clarifyingQuestionsEn: [
      'Do veins stay distinctly dark green like a net over yellow leaf tissue?',
      'Is this primarily on upper new leaves (Iron) or lower mature leaves (Magnesium)?',
    ],
  },
  {
    id: 'calcium_blossom_end_rot',
    nameVi: 'Thối Đít Quả (Thiếu Canxi & Tưới Thất Thường)',
    nameEn: 'Blossom End Rot (Calcium Imbalance)',
    scientificName: 'Physiological Calcium Disorder',
    category: 'nutrient',
    severity: 'medium',
    contagious: false,
    affectedParts: ['flower_fruit', 'new_shoot'],
    symptomIds: ['blossom_end_rot', 'flower_drop'],
    keywords: [
      'thoi dit qua', 'thối đít quả', 'thối đáy trái', 'đen đít cà chua', 'thối đầu trái ớt', 'thiếu canxi',
      'blossom end rot', 'black bottom tomato', 'pepper rot', 'cà chua', 'ớt chuông', 'bí ngòi'
    ],
    commonHosts: ['Cà chua', 'Ớt chuông', 'Ớt sừng', 'Bí ngòi', 'Dưa hấu chậu'],
    riskEnvironment: {
      watering: ['dry', 'daily_heavy'],
      sunlight: ['harsh_sun'],
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Phần đáy quả (phía đối diện cuống) xuất hiện mảng tròn sũng nước rồi chuyển màu nâu đen phẳng lì như miếng da thuộc.',
      'Bệnh thường xuất hiện trên lứa quả đầu tiên khi quả đang lớn nhanh.',
      'Vùng đít quả khô dai chứ không mềm nhũn bốc mùi như ruồi đục trái (trừ khi nhiễm nấm phụ sau đó).',
    ],
    visualSignsEn: [
      'A sunken, leathery dark-brown to black patch develops on the blossom end (bottom) of young fruit opposite the stem.',
      'Most common on first fruit clusters during rapid cell expansion.',
      'The lesion starts dry and leathery rather than mushy with maggots.',
    ],
    causeVi:
      'Không hẳn đất thiếu Canxi hoàn toàn mà do tưới nước thất thường (lúc khô rang lúc tưới ngập) khiến dòng nhựa không vận chuyển được Canxi lên đỉnh quả đang phát triển.',
    causeEn:
      'Erratic watering cycles (wet-dry swings) preventing xylem transport of dissolved calcium to rapidly expanding fruit tips.',
    organicProtocolVi: [
      'Hái bỏ quả đã đen đít để cây tập trung dinh dưỡng nuôi chùm quả tiếp theo khỏe mạnh.',
      'Ổn định lịch tưới đều đặn hàng ngày, kết hợp phủ rơm/xơ dừa dày 3cm giữ ẩm bề mặt chậu không bị khô sốc.',
      'Bổ sung Canxi hữu cơ dễ tiêu: ngâm vỏ trứng giã mịn với giấm táo/chanh 24h rồi pha loãng 1:50 tưới gốc, hoặc dùng Canxi Bo hữu cơ.',
    ],
    organicProtocolEn: [
      'Pick off affected fruits so the plant redirects energy into sound new clusters.',
      'Stabilize watering moisture consistently and mulch topsoil 3cm deep to stop wet-dry swings.',
      'Supply bio-available calcium: soak crushed eggshells in apple cider vinegar for 24h, dilute 1:50, and drench root zone.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Hái bỏ quả hỏng, phủ gốc giữ ẩm đều.', actionEn: 'Remove damaged fruit and mulch pot surface for steady moisture.' },
      { dayLabelVi: 'Ngày 3', dayLabelEn: 'Day 3', actionVi: 'Tưới Canxi vỏ trứng giấm loãng hoặc Canxi-Bo hữu cơ.', actionEn: 'Drench diluted eggshell-vinegar calcium solution.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Ngừng bón phân đạm cao; duy trì độ ẩm đất ổn định.', actionEn: 'Avoid high-nitrogen surges; maintain even soil moisture.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Lứa quả non mới lớn tròn bóng, hết vết thối đáy.', actionEn: 'Newly forming fruit sets swell smoothly without bottom rot.' },
    ],
    recommendedRecipeIds: ['clarified_lime_water'],
    preventionVi: 'Chậu trồng cà chua/ớt tối thiểu 25–30 lít đất để giữ ẩm ổn định; trộn vỏ trứng nghiền mịn và vôi nông nghiệp khi làm đất.',
    preventionEn: 'Use at least 25–30L pots for tomatoes/peppers and pre-mix ground eggshells or dolomitic lime into soil.',
    safetyNoteVi: 'Rắc vỏ trứng khô nguyên mảnh không phân hủy kịp cho lứa quả hiện tại; cần nghiền bột mịn hoặc chiết xuất bằng axit nhẹ (giấm) trước.',
    safetyNoteEn: 'Large raw eggshell pieces break down too slowly; grind to powder or vinegar-extract for rapid uptake.',
    clarifyingQuestionsVi: [
      'Vết thâm đen nằm đúng ở phần đáy (đít) quả cà chua/ớt và khô phẳng như da thuộc đúng không?',
      'Gần đây chậu cây có bị khô héo giữa trưa nắng rồi mới tưới đẫm lại không?',
    ],
    clarifyingQuestionsEn: [
      'Is the dark leathery patch located strictly at the bottom blossom end of the fruit?',
      'Has the pot fluctuated between wilting dry and heavy soaking?',
    ],
  },
  {
    id: 'potassium_deficiency',
    nameVi: 'Cháy Mép Lá Già & Trái Nhạt (Thiếu Kali)',
    nameEn: 'Potassium (K) Deficiency',
    scientificName: 'Foliar Marginal Scorch (K)',
    category: 'nutrient',
    severity: 'low',
    contagious: false,
    affectedParts: ['leaf_lower', 'flower_fruit'],
    symptomIds: ['leaf_scorch_margin', 'flower_drop'],
    keywords: [
      'thieu kali', 'thiếu kali', 'cháy viền lá già', 'cháy mép lá', 'trái không ngọt', 'dịch chuối',
      'potassium deficiency', 'marginal leaf scorch', 'ổi', 'cà chua', 'chanh', 'sung mỹ'
    ],
    commonHosts: ['Cà chua', 'Ổi', 'Sung Mỹ', 'Chanh', 'Hoa hồng', 'Ớt'],
    riskEnvironment: {
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Mép ngoài của các lá già tầng dưới chuyển vàng rồi cháy nâu khô giòn chạy dọc viền lá, phần giữa lá vẫn xanh.',
      'Cây dễ rụng nụ hoặc quả lớn chậm, hương vị nhạt, màu sắc kém tươi.',
      'Thân cành mềm yếu, dễ bị gió làm gãy đổ hoặc nấm tấn công.',
    ],
    visualSignsEn: [
      'Outer edges of older lower leaves turn yellow then crisp brown along the margins while leaf centers remain green.',
      'Undersized blooms or fruits with weak sweetness and poor color.',
      'Stems lack stiffness and bruise easily.',
    ],
    causeVi:
      'Cây bước vào giai đoạn nuôi hoa và trái tiêu tốn rất nhiều Kali (K) nhưng chỉ được bón phân đạm hoặc chưa bổ sung nguồn Kali hữu cơ.',
    causeEn:
      'Heavy potassium demand during flowering and fruiting without sufficient potassium-rich organic replenishment.',
    organicProtocolVi: [
      'Tưới dịch chuối ủ men vi sinh (hoặc nước ngâm vỏ chuối chín 5–7 ngày) pha loãng 1:20 tưới gốc 7 ngày/lần.',
      'Rải bổ sung phân dơi, phân gà hoai mục hoặc 1 thìa cà phê tro trấu/tro củi sạch rắc xa gốc cho 1 chậu 30–50L (trừ cây ưa đất chua).',
      'Cắt tỉa gọn các mép lá già đã cháy khô để tán cây sạch đẹp.',
    ],
    organicProtocolEn: [
      'Drench diluted fermented banana peel bio-tea (1:20) weekly during flowering and fruit fill.',
      'Top-dress aged poultry manure or 1 teaspoon clean rice-hull ash per 30–50L pot (avoid on acid-loving plants).',
      'Trim back severely scorched older margins neatly.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Tưới đợt dịch chuối hoặc phân kali hữu cơ đầu tiên.', actionEn: 'Apply first fermented banana tea or organic potash feed.' },
      { dayLabelVi: 'Ngày 5', dayLabelEn: 'Day 5', actionVi: 'Lá tầng giữa không còn lan rộng vết cháy viền.', actionEn: 'Marginal scorching stops progressing upward.' },
      { dayLabelVi: 'Ngày 10', dayLabelEn: 'Day 10', actionVi: 'Bổ sung lần 2 khi quả non đang vào giai đoạn lớn trái.', actionEn: 'Second feed as fruit enters rapid expansion.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Cành cứng cáp, lá mới ra dày và giữ mép xanh hoàn toàn.', actionEn: 'New foliage emerges thick with crisp green edges.' },
    ],
    recommendedRecipeIds: ['trichoderma_drench'],
    preventionVi: 'Chuyển sang chế độ phân giàu Kali (dịch chuối, phân dơi, tro trấu) ngay từ khi cây bắt đầu nhú nụ hoa.',
    preventionEn: 'Switch to potassium-rich organic feeds as soon as flower buds appear.',
    safetyNoteVi: 'Nếu cháy mép xuất hiện đột ngột trên CẢ LÁ NON ngay sau khi bón phân thì đó là Xót Phân (Fertilizer Burn), cần xả nước rửa đất ngay thay vì bón thêm.',
    safetyNoteEn: 'If scorch hits young leaves immediately after fertilizing, treat as Fertilizer Burn and flush soil instead of adding nutrients.',
    clarifyingQuestionsVi: [
      'Vết cháy mép chỉ xuất hiện ở các lá già tầng dưới và cây đang mang hoa/trái đúng không?',
      'Gần đây bạn có vừa bón phân NPK hay phân đậm đặc nào không?',
    ],
    clarifyingQuestionsEn: [
      'Is marginal scorching limited to older lower leaves during flowering/fruiting?',
      'Have you recently applied concentrated fertilizer that might indicate salt burn?',
    ],
  },

  // =========================================================================
  // 5. NHÓM MÔI TRƯỜNG & SINH LÝ (3 LOẠI)
  // =========================================================================
  {
    id: 'sunburn_heat_stress',
    nameVi: 'Cháy Nắng & Sốc Nhiệt Ban Công',
    nameEn: 'Sunscald & Balcony Heat Stress',
    scientificName: 'Solar Radiation & Thermal Necrosis',
    category: 'environmental',
    severity: 'medium',
    contagious: false,
    affectedParts: ['leaf_upper', 'flower_fruit'],
    symptomIds: ['leaf_scorch_margin', 'bleached_patches'],
    keywords: [
      'chay nang', 'cháy nắng', 'sốc nhiệt', 'bạc trắng mặt lá', 'khô xém phần hướng nắng', 'nắng gắt',
      'sunburn', 'sunscald', 'bleached leaves', 'heat stress', 'ban công hướng tây', 'sân thượng'
    ],
    commonHosts: ['Cây nội thất đưa ra nắng', 'Ớt chuông', 'Cà chua', 'Dâu tây', 'Hoa hồng', 'Lan'],
    riskEnvironment: {
      sunlight: ['harsh_sun'],
      watering: ['dry'],
      regions: ['south', 'central', 'north'],
    },
    visualSignsVi: [
      'Các mảng lớn khô trắng bệch như tờ giấy hoặc nâu xám xuất hiện đúng tại bề mặt lá/quả hứng ánh nắng trực tiếp buổi trưa.',
      'Vết cháy không có viền vàng loang kiểu nấm, ranh giới rõ rệt và thường chỉ nằm ở mặt lá quay về hướng nắng.',
      'Lá có hiện tượng cụp xuống lúc 12–15 giờ dù đất vẫn ẩm nhẹ, tối dịu lại.',
    ],
    visualSignsEn: [
      'Large papery bleached-white or tan patches strictly on sun-facing upper leaf or fruit surfaces.',
      'Lesions lack concentric fungal rings or yellow halos; shaded lower leaves remain intact.',
      'Midday leaf curling/flagging between 12:00 and 15:00 that rebounds after sunset.',
    ],
    causeVi:
      'Chuyển cây từ nơi râm mát ra nắng gắt đột ngột hoặc nhiệt bức xạ phản chiếu từ tường gạch/sàn bê tông ban công hướng Tây vượt 38–42°C.',
    causeEn:
      'Sudden move from shade to full sun, or intense reflected thermal radiation (> 38°C) off west-facing concrete walls.',
    organicProtocolVi: [
      'Kéo ngay lưới che nắng 30–50% trong khung giờ 11:00–15:30 hoặc di chuyển chậu vào vị trí chỉ đón nắng sáng.',
      'Kê chậu lên kệ gỗ/gạch cách sàn bê tông nóng; quấn bao bố/bìa carton cách nhiệt quanh thân chậu nhựa đen nếu nắng chiều chiếu thẳng.',
      'Không cắt vội toàn bộ lá cháy ngay lúc nắng gắt (chờ trời dịu và cây ra lá mới hãy tỉa); tưới đẫm mát gốc vào sáng sớm.',
    ],
    organicProtocolEn: [
      'Install 30–50% shade cloth between 11:00 and 15:30 or shift containers to morning-sun zones.',
      'Elevate black plastic pots off hot concrete floors and shield sun-facing pot walls with breathable burlap or wood.',
      'Leave partially scorched leaves temporarily to shade lower foliage until fresh growth replaces them; water deeply early morning.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Che lưới giảm nhiệt trưa, kê cách sàn, tưới mát gốc lúc 06:30.', actionEn: 'Deploy midday shade cloth, elevate off hot floor, water at dawn.' },
      { dayLabelVi: 'Ngày 3', dayLabelEn: 'Day 3', actionVi: 'Lá không xuất hiện thêm mảng bạc trắng mới.', actionEn: 'Bleaching stops expanding across exposed leaves.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Phun B1 hữu cơ hoặc dịch rong biển loãng vào chiều mát giúp giải stress.', actionEn: 'Mist dilute seaweed extract at dusk to relieve heat stress.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Tỉa gọn lá cháy cũ khi chồi non mới đã thích nghi nắng.', actionEn: 'Trim old sunburnt leaves once new acclimated foliage matures.' },
    ],
    recommendedRecipeIds: [],
    preventionVi: 'Khi đưa cây mới mua từ vườn ươm lưới che về, luyện nắng từ từ (2 giờ nắng sáng tuần đầu, tăng dần mỗi tuần).',
    preventionEn: 'Harden off newly purchased nursery plants gradually over 10–14 days starting with gentle morning sun.',
    safetyNoteVi: 'Tuyệt đối không phun bất kỳ loại dầu (kể cả Dầu Neem) khi cây đang bị sốc nhiệt nắng nóng.',
    safetyNoteEn: 'Never apply oil sprays onto heat-stressed foliage.',
    clarifyingQuestionsVi: [
      'Mảng cháy trắng bạc chỉ xuất hiện ở mặt lá/quả hướng thẳng ra nắng trưa chiều đúng không?',
      'Bạn mới dời vị trí chậu ra chỗ nắng gắt hoặc vừa gặp đợt nắng nóng gay gắt phải không?',
    ],
    clarifyingQuestionsEn: [
      'Are bleached patches confined to upper surfaces facing direct midday/afternoon sun?',
      'Was the pot recently relocated or exposed to a sudden heatwave?',
    ],
  },
  {
    id: 'fertilizer_burn',
    nameVi: 'Xót Phân & Ngộ Độc Muối Dinh Dưỡng',
    nameEn: 'Fertilizer Burn & Salt Toxicity',
    scientificName: 'Osmotic Root Salt Stress',
    category: 'environmental',
    severity: 'high',
    contagious: false,
    affectedParts: ['root_soil', 'leaf_upper', 'new_shoot'],
    symptomIds: ['leaf_scorch_margin', 'wilted_wet'],
    keywords: [
      'xot phan', 'xót phân', 'sốc phân', 'cháy đầu lá', 'muối trắng mặt chậu', 'bón quá liều',
      'fertilizer burn', 'burnt leaf tips', 'npk quá liều', 'nước tiểu', 'phân gà tươi'
    ],
    commonHosts: ['Hoa hồng', 'Ớt', 'Cà chua', 'Rau ăn lá', 'Lan', 'Cây chậu'],
    riskEnvironment: {
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Chóp lá và mép lá (cả lá non lẫn lá già) đột ngột cháy đen hoặc nâu khô giòn chỉ 1–3 ngày sau khi bón phân.',
      'Mặt đất hoặc thành chậu đất nung có đóng váng muối trắng.',
      'Cây héo xụ dù đất ẩm do nồng độ muối cao hút ngược nước ra khỏi rễ (hiện tượng thẩm thấu ngược).',
    ],
    visualSignsEn: [
      'Leaf tips and margins across both young and mature foliage scorch dark brown or black within 1–3 days of fertilizing.',
      'White crusty mineral salt deposits visible on topsoil or terracotta rims.',
      'Plant wilts despite moist media due to reverse osmotic dehydration of root hairs.',
    ],
    causeVi:
      'Bón quá liều phân NPK hóa học, phân cá/phân gà chưa ủ hoai, hoặc bón phân khi đất chậu đang khô ráo.',
    causeEn:
      'Over-applying soluble fertilizers, uncomposted manure, or fertilizing into dry soil.',
    organicProtocolVi: [
      'XẢ ĐẤT KHẨN CẤP (Flushing): Đặt chậu vào bồn/sàn thoát nước, tưới xối nước sạch liên tục lượng nước gấp 3–4 lần thể tích chậu để rửa trôi hết muối phân dư thừa.',
      'Nếu vừa bón phân viên/phân gà tươi trên mặt chậu, dùng thìa hớt bỏ toàn bộ lớp phân đó trước khi xả nước.',
      'Ngưng hoàn toàn mọi loại phân trong ít nhất 21 ngày; sau 3 ngày đất se có thể tưới nhẹ Trichoderma phục hồi rễ.',
    ],
    organicProtocolEn: [
      'FLUSH IMMEDIATELY: Scoop off any visible surface fertilizer granules/manure, then slowly leach clean water equal to 3–4x pot volume through drainage holes.',
      'Ensure drainage holes run freely during leaching so dissolved salts escape.',
      'Withhold all fertilizers for at least 21 days; apply gentle Trichoderma drench after 3 days to soothe rootlets.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Hớt bỏ phân mặt, xả nước rửa muối gấp 3 lần thể tích chậu.', actionEn: 'Remove surface fertilizer and leach with 3x pot volume of clean water.' },
      { dayLabelVi: 'Ngày 3', dayLabelEn: 'Day 3', actionVi: 'Đặt chậu nơi râm mát thoáng khí tránh thoát hơi nước mạnh.', actionEn: 'Place pot in bright shade to ease root water demand.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Tưới nhẹ Trichoderma hoặc nước lã sạch; cắt bỏ phần chóp lá cháy.', actionEn: 'Light Trichoderma drench; snip crisped necrotic leaf tips.' },
      { dayLabelVi: 'Ngày 21', dayLabelEn: 'Day 21', actionVi: 'Khi thấy chồi non bật lá khỏe mới bắt đầu bón lại trùn quế nhẹ.', actionEn: 'Resume mild vermicompost only after healthy new shoots emerge.' },
    ],
    recommendedRecipeIds: ['trichoderma_drench'],
    preventionVi: 'Luôn tưới ẩm đất trước khi bón phân; với cây trồng chậu chỉ dùng 1/2 liều khuyến cáo trên bao bì.',
    preventionEn: 'Pre-moisten soil before feeding and use half-strength fertilizer rates for container plants.',
    safetyNoteVi: 'KHÔNG bón thêm B1 liều cao hay kích rễ đậm đặc ngay lúc mới xả phân; chỉ dùng nước sạch là cứu cánh số 1.',
    safetyNoteEn: 'Do not add concentrated root boosters during acute salt burn—plain water leaching is the primary cure.',
    clarifyingQuestionsVi: [
      'Triệu chứng cháy chóp/mép lá có xuất hiện trong vòng 1–3 ngày ngay sau khi bạn bón phân không?',
      'Trên bề mặt đất hoặc thành chậu có vệt cặn phấn muối trắng đóng lại không?',
    ],
    clarifyingQuestionsEn: [
      'Did tip burn appear within 1–3 days of a fertilizer application?',
      'Is there white mineral crusting on topsoil or pot edges?',
    ],
  },
  {
    id: 'low_light_etiolation',
    nameVi: 'Vươn Thân Yếu & Rụng Lá Do Thiếu Nắng',
    nameEn: 'Low-Light Etiolation & Foliage Drop',
    scientificName: 'Photosynthetic Photon Deficit',
    category: 'environmental',
    severity: 'low',
    contagious: false,
    affectedParts: ['new_shoot', 'stem_branch', 'leaf_lower'],
    symptomIds: ['leggy_weak', 'yellow_lower_leaves'],
    keywords: [
      'thieu nang', 'thiếu nắng', 'vươn dài', 'còi cọc', 'lá thưa', 'không ra hoa', 'logia khuất nắng',
      'etiolation', 'leggy stems', 'low light', 'húng', 'cà chua', 'sen đá', 'cây ban công'
    ],
    commonHosts: ['Sen đá', 'Húng quế', 'Cà chua', 'Ớt', 'Cây ăn trái', 'Rau ăn lá'],
    riskEnvironment: {
      sunlight: ['low_light'],
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Thân cây vươn dài bất thường nhưng mảnh yếu, đốt thân kéo dài thưa thớt và nghiêng đổ về phía cửa sổ/ban công.',
      'Lá non mọc nhỏ, mỏng, màu xanh nhợt; cây lâu năm không chịu ra hoa dù chăm tưới đủ.',
      'Lá gốc rụng dần từ dưới lên tạo dáng thân cao lỏng khỏng.',
    ],
    visualSignsEn: [
      'Stems stretch abnormally thin and weak with wide internodes leaning aggressively toward the nearest light source.',
      'New leaves emerge small and pale green; fruiting plants refuse to bloom.',
      'Lower leaves drop steadily, leaving bare leggy stems.',
    ],
    causeVi:
      'Cường độ ánh sáng tại logia hoặc trong phòng thấp hơn ngưỡng quang hợp tối thiểu của loài cây (đặc biệt cây rau quả và sen đá cần 4–6 giờ nắng trực tiếp).',
    causeEn:
      'Ambient indoor or shaded loggia light falls below the species photosynthetic compensation point.',
    organicProtocolVi: [
      'Di chuyển chậu ra sát lan can đón nắng hoặc bổ sung đèn LED trồng cây (Full-spectrum Grow Light 20–36W treo cách ngọn 25–35cm, bật 10–12 giờ/ngày).',
      'Giảm tần suất tưới nước xuống 50% vì cây thiếu nắng tiêu thụ nước rất ít (tránh biến thiếu nắng thành thối rễ).',
      'Bấm ngọn các nhánh vươn quá dài để kích đâm chồi nách khi đã có đủ ánh sáng mới.',
    ],
    organicProtocolEn: [
      'Shift pots closer to unobstructed sunlight or mount a 20–36W full-spectrum LED grow light 25–35cm above the canopy for 10–12 hours/day.',
      'Cut watering frequency by half because low-light plants transpire slowly and easily develop secondary root rot.',
      'Pinch back stretched stems only after upgrading light levels to encourage compact branching.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Tăng nắng từ từ hoặc lắp đèn trồng cây; giảm lượng nước tưới.', actionEn: 'Increase light exposure gradually or install grow light; reduce watering.' },
      { dayLabelVi: 'Ngày 5', dayLabelEn: 'Day 5', actionVi: 'Xoay chậu 180° mỗi 3 ngày để thân mọc thẳng cân đối.', actionEn: 'Rotate pot 180° every 3 days for balanced upright growth.' },
      { dayLabelVi: 'Ngày 10', dayLabelEn: 'Day 10', actionVi: 'Bấm ngọn các cành vống yếu kích thích nảy chồi mới mập.', actionEn: 'Pinch leggy tips to trigger stout lateral shoots.' },
      { dayLabelVi: 'Ngày 21', dayLabelEn: 'Day 21', actionVi: 'Lá mới dày, đốt ngắn khỏe khoắn và màu xanh đậm chuẩn.', actionEn: 'New internodes grow compact with thick deep-green foliage.' },
    ],
    recommendedRecipeIds: [],
    preventionVi: 'Chọn đúng nhóm cây chịu bóng (trầu bà, lưỡi hổ, lá lốt, diếp cá) cho logia ít nắng thay vì ép trồng cà chua, ổi hay sen đá.',
    preventionEn: 'Match shade-tolerant species (pothos, snake plant, piper lolot) to shaded loggias rather than sun-demanding fruiting crops.',
    safetyNoteVi: 'Đừng nhầm thiếu nắng với thiếu phân mà bón dồn phân đạm—cây thiếu sáng được bón nhiều đạm sẽ càng vươn yếu và dễ đổ ngã.',
    safetyNoteEn: 'Avoid pushing nitrogen fertilizers in low light—this only accelerates weak spindly growth.',
    clarifyingQuestionsVi: [
      'Chậu cây mỗi ngày nhận được bao nhiêu giờ ánh nắng chiếu trực tiếp lên lá?',
      'Thân cây có vươn dài mảnh và nghiêng hẳn về phía ánh sáng bên ngoài không?',
    ],
    clarifyingQuestionsEn: [
      'How many hours of direct sunlight reach the leaves daily?',
      'Are stems stretching thin and leaning sharply toward a window or balcony edge?',
    ],
  },
  // =========================================================================
  // BỔ SUNG THÊM 5 BỆNH PHỔ BIẾN ĐỂ ĐẠT CHUẨN 26+ BỆNH ĐÔ THỊ
  // =========================================================================
  {
    id: 'broad_mites',
    nameVi: 'Nhện Trắng Hại Ngọn Ớt / Rau (Bạc Mặt Dưới Lá)',
    nameEn: 'Broad Mites (Leaf Puckering)',
    scientificName: 'Polyphagotarsonemus latus',
    category: 'pest',
    severity: 'high',
    contagious: true,
    affectedParts: ['new_shoot', 'leaf_lower', 'flower_fruit'],
    symptomIds: ['curled_shoot', 'silvery_scars', 'flower_drop'],
    keywords: [
      'nhen trang', 'nhện trắng', 'cúp lá xuống', 'bóng dầu mặt dưới', 'lá ớt nhỏ xoăn', 'thâm đọt',
      'broad mite', 'downward curl', 'glossy bronze underside', 'ớt', 'cà chua', 'chậu cảnh'
    ],
    commonHosts: ['Ớt', 'Cà chua', 'Cà tím', 'Chanh', 'Hoa đồng tiền', 'Dưa leo'],
    riskEnvironment: {
      sunlight: ['moderate', 'harsh_sun'],
      regions: ['south', 'central', 'north'],
    },
    visualSignsVi: [
      'Lá non mới ra bị thu nhỏ lại, mép lá cụp cong XUỐNG dưới (khác bọ trĩ thường cong lên).',
      'Mặt dưới lá non có độ bóng loáng như tráng dầu hoặc màu đồng tím xỉn.',
      'Đọt ngọn chùn cứng, hóa nâu khô dần và rụng hoa.',
    ],
    visualSignsEn: [
      'Young shoots become narrow and curl sharply DOWNWARD at the margins (unlike thrips).',
      'Leaf undersides take on a glazed, oily, or purplish-bronze sheen.',
      'Apical buds harden, brown off, and fail to set fruit.',
    ],
    causeVi:
      'Loài nhện siêu nhỏ mắt thường không thấy được, tiết độc tố khi chích nhựa làm biến dạng mô non của ớt và hoa.',
    causeEn:
      'Microscopic mites invisible to the naked eye injecting growth-distorting toxins while feeding on tender tips.',
    organicProtocolVi: [
      'Tỉa bỏ sạch các ngọn non đã biến dạng cứng sượng.',
      'Phun Dầu Neem nhũ hóa (5ml/1L) hoặc Xà phòng Kali (10ml/1L) kỹ vào mặt dưới các lá non mỗi 3 ngày trong 2 tuần.',
      'Luân phiên thêm 1 lần Nước Vôi Trong loãng hoặc Dịch Tỏi - Ớt để cắt đứt lứa trứng.',
    ],
    organicProtocolEn: [
      'Prune out hardened, severely distorted shoot tips.',
      'Coat undersides of young foliage with emulsified Neem oil (5ml/1L) or Potassium soap (10ml/1L) every 3 days for 2 weeks.',
      'Alternate with Garlic-Chili spray to disrupt mite generations.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Tỉa bỏ đọt xoăn sượng, phun Neem lần 1 kỹ mặt dưới lá.', actionEn: 'Remove distorted tips; apply first Neem spray underneath.' },
      { dayLabelVi: 'Ngày 4', dayLabelEn: 'Day 4', actionVi: 'Phun Xà phòng Kali/Dịch Tỏi-Ớt phủ kín đỉnh sinh trưởng.', actionEn: 'Apply Potassium soap/Garlic-Chili across upper shoots.' },
      { dayLabelVi: 'Ngày 8', dayLabelEn: 'Day 8', actionVi: 'Phun Neem nhắc lại lần 2.', actionEn: 'Second Neem cycle.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Đọt nách mới nhú phẳng và xanh mướt trở lại.', actionEn: 'New axillary shoots emerge flat and supple.' },
    ],
    recommendedRecipeIds: ['neem_oil', 'potassium_soap', 'garlic_chili_ginger'],
    preventionVi: 'Tránh đặt cây ớt gần cây đang nhiễm bọ phấn trắng (nhện trắng hay bám chân bọ phấn để di chuyển).',
    preventionEn: 'Control whiteflies early as broad mites hitchhike on whitefly legs between pots.',
    safetyNoteVi: 'Phun ướt kỹ tầng ngọn trên cùng và mặt dưới lá vì nhện trắng tập trung gần như 100% ở đó.',
    safetyNoteEn: 'Focus spray thoroughly on the youngest apical leaves and their undersides.',
    clarifyingQuestionsVi: [
      'Lá non ớt/cây có bị cụp cong xuống dưới kèm mặt dưới bóng dầu màu đồng không?',
      'Cây có bị xoăn đọt nhưng soi không thấy con bọ nào bằng mắt thường không?',
    ],
    clarifyingQuestionsEn: [
      'Do young leaves curl downward with a glossy bronze sheen underneath?',
      'Are shoots distorted even though no insects are visible to the naked eye?',
    ],
  },
  {
    id: 'slugs_snails',
    nameVi: 'Ốc Sên & Sên Trần Gặm Lá Đêm',
    nameEn: 'Slugs & Snails',
    scientificName: 'Gastropoda / Lissachatina fulica',
    category: 'pest',
    severity: 'low',
    contagious: false,
    affectedParts: ['leaf_upper', 'new_shoot', 'flower_fruit'],
    symptomIds: ['chewed_holes'],
    keywords: [
      'oc sen', 'ốc sên', 'sên trần', 'ăn khuyết lá', 'vệt nhớt bạc', 'cắn cây con', 'ăn đêm',
      'slugs', 'snails', 'jagged holes', 'slime trails', 'xà lách', 'cải', 'hoa lan', 'dâu tây'
    ],
    commonHosts: ['Xà lách', 'Rau cải', 'Hoa lan', 'Dâu tây', 'Cúc', 'Cây con'],
    riskEnvironment: {
      watering: ['daily_heavy'],
      sunlight: ['low_light'],
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Phiến lá và trái dâu tây có vết gặm nham nhở lỗ lớn không đều, cây con bị cắn cụt qua một đêm.',
      'Để lại vệt dịch nhớt khô lấp lánh ánh bạc trên mặt lá hoặc thành chậu vào sáng sớm.',
      'Ban ngày không thấy sâu, nhưng soi đèn lúc 20:00–22:00 thấy ốc sên/sên trần bò ra.',
    ],
    visualSignsEn: [
      'Large irregular chewed holes in leaves or scooped cavities in strawberries overnight.',
      'Silvery dried slime trails glistening across leaves, mulch, and pot rims at dawn.',
      'Pests hide beneath pot rims during the day and emerge after dark.',
    ],
    causeVi:
      'Đáy chậu ẩm ướt, nhiều khay đọng nước hoặc lá mục trên mặt chậu tạo nơi trú ẩn ban ngày cho ốc sên.',
    causeEn:
      'Damp pot saucers, shaded mulch, and leaf litter providing cool daytime shelter.',
    organicProtocolVi: [
      'Bắt thủ công vào buổi tối (20:00–21:00) hoặc kiểm tra mặt dưới đáy chậu/vành chậu vào sáng sớm.',
      'Rắc vòng vỏ trứng gà giã vụn thô, bã cà phê khô hoặc dải đồng mỏng quanh gốc cây (vỏ trứng sắc cạnh làm sên không bò qua).',
      'Đặt bẫy chén bia nông chôn ngang mặt đất chậu qua đêm để thu hút và loại bỏ sên trần.',
    ],
    organicProtocolEn: [
      'Hand-pick after dark (20:00–21:00) or inspect pot rims and drainage undersides at sunrise.',
      'Create a coarse barrier ring of crushed dry eggshells or diatomaceous earth around vulnerable stems.',
      'Sink a shallow saucer of stale beer flush with soil overnight as an effective organic trap.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Dọn lá mục, rải vòng vỏ trứng giã vụn, đặt bẫy chén bia tối.', actionEn: 'Clear debris, ring stems with crushed eggshells, set beer trap.' },
      { dayLabelVi: 'Ngày 3', dayLabelEn: 'Day 3', actionVi: 'Kiểm tra bẫy và vành đáy chậu vào sáng sớm.', actionEn: 'Empty traps and inspect pot rims at dawn.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Chuyển lịch tưới sang buổi sáng để mặt đất ráo về đêm.', actionEn: 'Water only in morning so soil surface dries before nightfall.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Lá non mới mọc nguyên vẹn không còn vết gặm nham nhở.', actionEn: 'Fresh foliage grows intact free of night chewing.' },
    ],
    recommendedRecipeIds: [],
    preventionVi: 'Tưới vào buổi sáng sớm thay vì chiều tối và kê chậu trên kệ thoáng thay vì đặt trực tiếp lên nền ẩm.',
    preventionEn: 'Water early morning and elevate pots on open slatted stands rather than damp tiles.',
    safetyNoteVi: 'Tuyệt đối không rải muối ăn trực tiếp vào đất chậu để diệt sên vì sẽ làm chết cây do mặn đất.',
    safetyNoteEn: 'Never pour table salt onto potting soil to kill slugs—sodium permanently ruins soil and kills roots.',
    clarifyingQuestionsVi: [
      'Bạn có thấy vệt nhớt khô bóng màu bạc trên mặt lá hoặc thành chậu vào buổi sáng không?',
      'Vết cắn trên lá là lỗ gặm lớn nham nhở xuất hiện sau mỗi đêm đúng không?',
    ],
    clarifyingQuestionsEn: [
      'Do you notice glistening silvery slime trails on leaves or pot edges in the morning?',
      'Do large irregular chewed holes appear overnight?',
    ],
  },
  {
    id: 'caterpillars',
    nameVi: 'Sâu Xanh Ăn Lá & Sâu Khoang Đêm',
    nameEn: 'Leaf-Eating Caterpillars & Loopers',
    scientificName: 'Spodoptera litura / Plutella xylostella',
    category: 'pest',
    severity: 'medium',
    contagious: false,
    affectedParts: ['leaf_upper', 'leaf_lower', 'new_shoot'],
    symptomIds: ['chewed_holes'],
    keywords: [
      'sau an la', 'sâu ăn lá', 'sâu xanh', 'sâu khoang', 'sâu tơ', 'phân sâu đen', 'lá thủng trơ gân',
      'caterpillar', 'chewed leaves', 'frass', 'rau cải', 'cà chua', 'hoa hồng', 'bưởi', 'chanh'
    ],
    commonHosts: ['Rau cải', 'Bưởi / Chanh', 'Cà chua', 'Hoa hồng', 'Húng quế'],
    riskEnvironment: {
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Lá bị ăn thủng lỗ lớn hoặc mất từng mảng, nặng có thể trơ lại mỗi cọng gân lá.',
      'Trên bề mặt lá phía dưới hoặc mặt đất có hạt phân sâu nhỏ màu xanh đen/nâu.',
      'Lật mặt dưới lá hoặc xem kỹ thân xanh sẽ thấy sâu xanh ngụy trang trùng màu lá.',
    ],
    visualSignsEn: [
      'Ragged holes or large missing sections of leaf blades, sometimes stripped down to midribs.',
      'Dark green or brown cylindrical frass pellets scattered on lower leaves or soil.',
      'Camouflaged green or striped caterpillars clinging to leaf undersides or petioles.',
    ],
    causeVi:
      'Bướm trắng hoặc ngài đêm bay đến ban công đẻ trứng thành ổ nhỏ dưới mặt lá vào chiều tối.',
    causeEn:
      'Butterflies or nocturnal moths depositing egg clusters on leaf undersides at dusk.',
    organicProtocolVi: [
      'Kiểm tra mặt dưới lá (đặc biệt vị trí phía trên chỗ có hạt phân đen) để bắt bỏ sâu và ổ trứng màu vàng/xám.',
      'Phun Dịch Tỏi - Ớt - Gừng (50ml/1L nước) hoặc chế phẩm vi sinh Bt (Bacillus thuringiensis) nếu có để diệt sâu non ăn lá an toàn tuyệt đối.',
      'Với rau cải trồng chậu ngắn ngày, phủ màn lưới chắn côn trùng (lưới 32 mesh) là cách bền vững nhất.',
    ],
    organicProtocolEn: [
      'Inspect leaf undersides directly above fresh frass pellets to hand-remove caterpillars and egg masses.',
      'Spray Garlic-Chili-Ginger repellent (50ml/1L) or organic Bt (Bacillus thuringiensis) targeted strictly at leaf-chewing larvae.',
      'Drape fine insect netting over leafy greens to block egg-laying butterflies.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Soi đèn tìm bắt sâu và bóp sạch ổ trứng mặt dưới lá.', actionEn: 'Hand-pick caterpillars and squash egg clusters under leaves.' },
      { dayLabelVi: 'Ngày 2', dayLabelEn: 'Day 2', actionVi: 'Phun Dịch Tỏi-Ớt-Gừng xua bướm đẻ trứng tiếp.', actionEn: 'Spray Garlic-Chili-Ginger to deter further egg laying.' },
      { dayLabelVi: 'Ngày 5', dayLabelEn: 'Day 5', actionVi: 'Kiểm tra xem còn hạt phân sâu mới rơi trên lá không.', actionEn: 'Watch for absence of fresh dark frass pellets.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Cây ra lứa lá mới thay thế toàn bộ lá bị thủng.', actionEn: 'Fresh unchewed leaves replace damaged foliage.' },
    ],
    recommendedRecipeIds: ['garlic_chili_ginger', 'neem_oil'],
    preventionVi: 'Kiểm tra mặt dưới lá tuần 2 lần để phát hiện và lau bỏ ổ trứng trước khi nở thành sâu.',
    preventionEn: 'Check leaf undersides twice weekly to wipe away egg clusters before hatching.',
    safetyNoteVi: 'Rửa rau sạch sau 48 giờ nếu phun Dịch Tỏi - Ớt; vi sinh Bt (nếu dùng) vô hại với người và ong.',
    safetyNoteEn: 'Respect 48-hour wait and rinse greens after Garlic-Chili spray.',
    clarifyingQuestionsVi: [
      'Trên các lá phía dưới vùng bị cắn thủng có các hạt phân nhỏ màu xanh đen không?',
      'Bạn có thấy bướm nhỏ bay quanh chậu rau những ngày gần đây không?',
    ],
    clarifyingQuestionsEn: [
      'Are dark green or black frass pellets visible on leaves beneath the holes?',
      'Have moths or white butterflies been visiting your balcony recently?',
    ],
  },
  {
    id: 'black_spot_rose',
    nameVi: 'Bệnh Đốm Đen Rụng Lá Hoa Hồng',
    nameEn: 'Rose Black Spot Fungus',
    scientificName: 'Diplocarpon rosae',
    category: 'fungal',
    severity: 'medium',
    contagious: true,
    affectedParts: ['leaf_upper', 'leaf_lower'],
    symptomIds: ['brown_spots_halo', 'yellow_lower_leaves'],
    keywords: [
      'dom den hoa hong', 'đốm đen hoa hồng', 'viền tia lông vũ', 'vàng rụng lá hoa hồng',
      'rose black spot', 'diplocarpon', 'hoa hồng', 'hoa hồng ngoại', 'mùa mưa'
    ],
    commonHosts: ['Hoa hồng', 'Hoa hồng leo', 'Hoa hồng bụi'],
    riskEnvironment: {
      watering: ['daily_heavy'],
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Đốm tròn màu đen tuyền có mép viền tưa ra như lông vũ trên mặt trên lá.',
      'Xung quanh đốm đen nhanh chóng lan quầng vàng rực khiến cả lá vàng úa và rụng sớm.',
      'Bắt đầu từ tầng lá gốc rồi lan dần lên phía trên làm cây trơ cành.',
    ],
    visualSignsEn: [
      'Circular jet-black spots with feathery, fringed margins on upper rose leaves.',
      'Broad yellow halos quickly engulf the leaflet, causing premature leaf drop.',
      'Progresses upward from lower canes, leaving bare stems.',
    ],
    causeVi:
      'Bào tử nấm Diplocarpon rosae tồn tại trên lá rụng dưới gốc chậu, nảy mầm khi mặt lá bị ẩm ướt liên tục trên 6 giờ.',
    causeEn:
      'Fungal spores overwintering on fallen rose litter germinating whenever foliage remains wet for > 6 hours.',
    organicProtocolVi: [
      'Ngắt bỏ sạch toàn bộ lá có đốm đen trên cây và thu gom HẾT lá rụng trên mặt đất chậu bỏ thùng rác.',
      'Phun dung dịch Baking Soda sinh học (5g Baking soda + 3ml Dầu Neem + 1.5ml xà phòng sinh học/1L nước) 5 ngày/lần.',
      'Tưới nước vào gốc buổi sáng; phủ 1 lớp vỏ thông/trấu hun sạch che mặt đất cũ.',
    ],
    organicProtocolEn: [
      'Strip all spotted leaves and remove every fallen leaf from the pot surface immediately.',
      'Spray Baking Soda + Neem blend (5g baking soda + 3ml Neem + 1.5ml bio soap/1L) every 5 days.',
      'Water strictly at the base in early morning and mulch over old soil with clean bark or rice hulls.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Vệ sinh 100% lá rụng và ngắt lá đốm đen.', actionEn: 'Strip spotted foliage and clean all fallen litter.' },
      { dayLabelVi: 'Ngày 2', dayLabelEn: 'Day 2', actionVi: 'Phun Baking Soda + Neem lần 1 vào sáng sớm.', actionEn: 'Apply first Baking Soda + Neem spray at dawn.' },
      { dayLabelVi: 'Ngày 7', dayLabelEn: 'Day 7', actionVi: 'Phun nhắc lần 2; giữ lá luôn khô ráo trước tối.', actionEn: 'Second spray; keep leaves dry before sunset.' },
      { dayLabelVi: 'Ngày 14', dayLabelEn: 'Day 14', actionVi: 'Bón phân trùn quế giúp hồng bật mầm đỏ mới khỏe.', actionEn: 'Feed vermicompost to push clean red new shoots.' },
    ],
    recommendedRecipeIds: ['baking_soda_fungicide', 'neem_oil'],
    preventionVi: 'Tỉa thông thoáng tâm bụi hồng và không tưới vòi sen lên lá vào buổi tối.',
    preventionEn: 'Prune rose centers open for airflow and never overhead-water in the evening.',
    safetyNoteVi: 'Rửa sạch kéo cắt bằng cồn 70° sau khi tỉa bụi hồng bị đốm đen.',
    safetyNoteEn: 'Wipe pruning shears with 70% alcohol between rose bushes.',
    clarifyingQuestionsVi: [
      'Đốm đen trên lá hoa hồng có viền tưa lông vũ và nhanh chóng vàng cả lá rồi rụng không?',
      'Lá rụng có bị đọng lại trên mặt đất chậu không?',
    ],
    clarifyingQuestionsEn: [
      'Do the black spots on rose leaves have feathery edges with rapid yellowing and leaf drop?',
      'Are fallen leaves sitting on the potting soil surface?',
    ],
  },
  {
    id: 'stem_blight_collar_rot',
    nameVi: 'Thối Nhũn Cổ Thân & Cành (Nấm Phytophthora / Erwinia)',
    nameEn: 'Stem Collar & Soft Rot',
    scientificName: 'Phytophthora spp. / Pectobacterium carotovorum',
    category: 'fungal',
    severity: 'high',
    contagious: true,
    affectedParts: ['stem_branch', 'root_soil'],
    symptomIds: ['stem_black_rot', 'wilted_wet'],
    keywords: [
      'thoi than', 'thối thân', 'thối nhũn', 'thối cổ rễ', 'gãy thân mềm', 'sen đá thối gốc', 'lan thối nhũn',
      'collar rot', 'soft rot', 'sen đá', 'hoa lan', 'xương rồng', 'đinh lăng', 'nha đam'
    ],
    commonHosts: ['Sen đá', 'Nha đam', 'Hoa lan', 'Đinh lăng', 'Cà chua', 'Đu đủ'],
    riskEnvironment: {
      watering: ['daily_heavy'],
      sunlight: ['low_light'],
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Vùng gốc thân sát mặt đất hoặc thân mọng nước chuyển màu nâu đen/vàng trong mờ, sờ vào mềm nhũn và có thể có mùi hôi.',
      'Lá tầng gốc của sen đá/nha đam rụng hàng loạt khi khẽ chạm nhẹ dù lá vẫn mọng.',
      'Vết thối lan rất nhanh lên phần thân trên chỉ trong 24–72 giờ.',
    ],
    visualSignsEn: [
      'Lower stem collar or succulent tissue turns dark brown or translucent yellow, soft to the touch.',
      'Plump lower leaves on succulents or aloe drop at the slightest brush.',
      'Decay advances rapidly up the stem within 24–72 hours.',
    ],
    causeVi:
      'Đọng nước tại kẽ lá hoặc cổ thân quá lâu trong thời tiết nồm ẩm/mưa dầm, hoặc trồng thân chậu quá sâu trong giá thể bí ẩm.',
    causeEn:
      'Water trapped in leaf rosettes or around stem collars in humid weather, or planting stems too deep in soggy media.',
    organicProtocolVi: [
      'CẮT CỨU NGAY: Dùng dao/kéo khử trùng cồn 70° cắt dứt khoát phía trên vùng thối ít nhất 2cm cho đến khi mặt cắt trắng xanh sạch hoàn toàn (không còn chấm nâu bên trong mạch).',
      'Bôi bột quế hoặc chấm nước vôi đặc/vôi ăn trầu lên mặt cắt để làm khô liền sẹo, để nơi khô ráo râm mát 3–5 ngày cho khô nhựa hoàn toàn.',
      'Vứt bỏ toàn bộ phần gốc và giá thể cũ bị thối; giâm lại phần ngọn khỏe vào giá thể sạch khô thoáng (perlite/pumice/cát sạch).',
    ],
    organicProtocolEn: [
      'EMERGENCY BEHEADING: With an alcohol-sterilized blade, slice at least 2cm above the rot until the cross-section is 100% clean green-white.',
      'Dust cut surface with ground cinnamon or lime paste, and air-dry the healthy cutting in bright shade for 3–5 days until calloused.',
      'Discard the rotted base and old media; re-root the healthy top in fresh porous mineral mix.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Cắt lọc sạch phần thối, bôi bột quế/vôi, để khô sẹo.', actionEn: 'Excise above rot, seal cut with cinnamon/lime, air-dry.' },
      { dayLabelVi: 'Ngày 4', dayLabelEn: 'Day 4', actionVi: 'Mặt cắt đã se cứng; đặt lên mặt giá thể khô sạch (chưa tưới).', actionEn: 'Set calloused cutting on dry porous mix (no water yet).' },
      { dayLabelVi: 'Ngày 10', dayLabelEn: 'Day 10', actionVi: 'Phun sương thật nhẹ quanh gốc khi thấy nhú rễ trắng.', actionEn: 'Mist lightly only once tiny white root nubs appear.' },
      { dayLabelVi: 'Ngày 21', dayLabelEn: 'Day 21', actionVi: 'Cây con bén rễ vững, bắt đầu chế độ tưới thưa chuẩn.', actionEn: 'Roots anchored; transition to measured dry-cycle watering.' },
    ],
    recommendedRecipeIds: ['clarified_lime_water', 'trichoderma_drench'],
    preventionVi: 'Không tưới đọng nước vào nõn sen đá/lan và lót lớp sỏi/pumice quanh cổ thân để giữ cổ rễ khô ráo.',
    preventionEn: 'Avoid pooling water in leaf crowns and collar succulents with porous pumice grit.',
    safetyNoteVi: 'Nếu mặt cắt vẫn còn dù chỉ 1 chấm nâu nhỏ bên trong lõi, phải khử trùng lại dao và cắt cao thêm nữa nếu không vết thối sẽ tiếp tục lan.',
    safetyNoteEn: 'If any brown vascular speck remains on the cut face, re-sterilize the blade and slice higher.',
    clarifyingQuestionsVi: [
      'Phần thân gốc có đang mềm nhũn trong mờ hoặc có lá rụng khi chạm nhẹ không?',
      'Nước tưới hay mưa có đọng vào kẽ lá hoặc sát cổ thân không?',
    ],
    clarifyingQuestionsEn: [
      'Is the stem collar soft, translucent, or shedding turgid leaves at a light touch?',
      'Does water pool in leaf axils or against the stem base?',
    ],
  },
  {
    id: 'edema_blisters',
    nameVi: 'Bệnh Phù Nề Mô Lá (Mụn Nước Dưới Lá)',
    nameEn: 'Plant Edema (Oedema)',
    scientificName: 'Physiological Turgor Rupture',
    category: 'environmental',
    severity: 'low',
    contagious: false,
    affectedParts: ['leaf_lower', 'leaf_upper'],
    symptomIds: ['crusty_bumps', 'wilted_wet'],
    keywords: [
      'phu ne la', 'phù nề lá', 'mụn nước dưới lá', 'nốt sần mặt dưới', 'u bần', 'tưới chiều tối',
      'edema', 'oedema', 'water blisters under leaves', 'corky bumps', 'cà chua', 'sen đá', 'sung'
    ],
    commonHosts: ['Cà chua', 'Sen đá', 'Sung Mỹ', 'Hoa phong lữ', 'Trầu bà', 'Ớt'],
    riskEnvironment: {
      watering: ['daily_heavy'],
      sunlight: ['low_light'],
      regions: ['north', 'central', 'south'],
    },
    visualSignsVi: [
      'Mặt dưới lá xuất hiện các mụn nước nhỏ màu xanh nhạt, sau vỡ ra hóa lớp vảy sần sùi màu nâu gỗ (thường bị nhầm với rệp vảy hoặc nấm gỉ sắt).',
      'Các nốt sần này gắn liền với mô lá, KHÔNG cạy bong ra như rệp và KHÔNG có bột cam như nấm gỉ sắt.',
      'Xảy ra khi đất ấm ướt nhiều nhưng không khí ban đêm mát ẩm khiến lá không thoát hơi nước kịp.',
    ],
    visualSignsEn: [
      'Small water-filled blisters on leaf undersides that rupture into rough corky tan/brown bumps.',
      'Unlike scale or rust, bumps are fused leaf tissue—they do not scrape off or rub orange dust.',
      'Triggered when roots absorb moisture faster than humid cool air allows leaves to transpire.',
    ],
    causeVi:
      'Mất cân bằng nước: rễ hút nước liên tục từ đất ẩm ấm trong khi độ ẩm không khí cao, thiếu nắng và gió khiến tế bào lá trương vỡ.',
    causeEn:
      'Water uptake imbalance: warm wet roots pumping water faster than cool, humid, still air permits transpiration.',
    organicProtocolVi: [
      'KHÔNG phun thuốc diệt nấm hay thuốc trừ sâu (đây là rối loạn sinh lý, không phải sâu bệnh truyền nhiễm).',
      'Giảm tần suất tưới và chỉ tưới vào buổi sáng sớm; chuyển cây ra chỗ sáng hơn có gió lưu thông.',
      'Giữ nguyên lá cũ (lá chỉ bị sẹo bần chứ không chết); chồi lá non mới mọc ra sẽ phẳng mịn bình thường.',
    ],
    organicProtocolEn: [
      'DO NOT spray fungicides or insecticides—edema is a non-contagious physiological water disorder.',
      'Cut back watering, water only in the morning, and increase light and airflow.',
      'Leave existing scarred leaves intact to photosynthesize; new foliage will grow smooth.',
    ],
    recoveryTimeline: [
      { dayLabelVi: 'Ngày 1', dayLabelEn: 'Day 1', actionVi: 'Dời chậu ra chỗ thoáng sáng, tạm giãn cách lần tưới tiếp theo.', actionEn: 'Increase airflow and light; stretch intervals between waterings.' },
      { dayLabelVi: 'Ngày 4', dayLabelEn: 'Day 4', actionVi: 'Không xuất hiện thêm mụn phồng nước mới mặt dưới lá.', actionEn: 'New blister formation ceases.' },
      { dayLabelVi: 'Ngày 10', dayLabelEn: 'Day 10', actionVi: 'Tưới vào buổi sáng khi đất mặt khô 2cm.', actionEn: 'Maintain morning-only watering when topsoil dries 2cm.' },
      { dayLabelVi: 'Ngày 21', dayLabelEn: 'Day 21', actionVi: 'Lứa lá mới phẳng hoàn toàn, cây khỏe mạnh bình thường.', actionEn: 'New leaves emerge completely smooth.' },
    ],
    recommendedRecipeIds: [],
    preventionVi: 'Không tưới đẫm vào những ngày trời âm u mưa phùn nồm ẩm (nhất là mùa nồm Miền Bắc).',
    preventionEn: 'Skip heavy watering during overcast humid spells when leaf transpiration drops.',
    safetyNoteVi: 'Các vết sẹo bần trên lá cũ sẽ tồn tại vĩnh viễn nhưng hoàn toàn vô hại cho cây và không lây.',
    safetyNoteEn: 'Existing corky scars remain permanently but are harmless and non-infectious.',
    clarifyingQuestionsVi: [
      'Các nốt sần ở mặt dưới lá có dính chặt vào thịt lá (không cạy rời ra được và không dính bột cam ra tay) đúng không?',
      'Cây có đang được tưới vào chiều tối trong không gian ẩm ít gió không?',
    ],
    clarifyingQuestionsEn: [
      'Are the underside bumps fused into the leaf tissue (cannot be scraped off and leave no orange dust)?',
      'Has the plant been watered late in the day in humid, low-airflow conditions?',
    ],
  },
];
