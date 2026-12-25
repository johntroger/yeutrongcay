import type { L10n } from '../cropCalendar.ts';
import type { SymptomInfo } from '../../features/clinic/symptomCatalog.ts';
import type { ClinicSource, DiseaseOutcome } from '../clinicSources.ts';

const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });
const s = (publisher: string, title: string, url: string): ClinicSource => ({ publisher, title, url });

const UC_WATER = s('UC IPM', 'Water Deficit and Excess', 'https://ipm.ucanr.edu/home-and-landscape/water-deficit-and-excess/');
const UC_HOUSE = s('UC IPM', 'Houseplant Problems', 'https://ipm.ucanr.edu/home-and-landscape/houseplant-problems/');
const UC_ABIOTIC = s('UC IPM', 'Abiotic Disorders', 'https://ipm.ucanr.edu/home-and-landscape/abiotic-disorders/');
const UC_OIL = s('UC IPM', 'Pesticide Phytotoxicity', 'https://ipm.ucanr.edu/home-and-landscape/less-toxic-insecticides/');
const UF_TOM = s('UF/IFAS Extension', 'Tomato Physiological Disorders', 'https://edis.ifas.ufl.edu/publication/HS1183');
const UF_AVO = s('UF/IFAS Extension', 'Avocado Growing in the Florida Home Landscape', 'https://edis.ifas.ufl.edu/publication/MG213');
const RHS_SUN = s('RHS', 'Sunburn and heat stress', 'https://www.rhs.org.uk/problems/sun-damage');
const RHS_WATER = s('RHS', 'Waterlogging', 'https://www.rhs.org.uk/problems/waterlogging');
const RHS_ORCHID = s('RHS', 'Orchids: growing guide', 'https://www.rhs.org.uk/plants/orchids/growing-guide');
const RHS_LICHEN = s('RHS', 'Algae, lichens, liverworts and moss', 'https://www.rhs.org.uk/problems/algae-lichens-moss');
const UMN_HEAT = s('University of Minnesota Extension', 'Heat stress in vegetable gardens', 'https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/heat-stress');
const UMN_MUSH = s('University of Minnesota Extension', 'Mushrooms in houseplants', 'https://extension.umn.edu/yard-and-garden-news/what-are-these-mushrooms-my-houseplant');
const NCSU_SUCC = s('NC State Extension', 'Cacti and Succulents Care', 'https://content.ces.ncsu.edu/extension-gardener-handbook/15-insects-and-related-pests');
const CLEMSON_HYDRO = s('Clemson Extension', 'Hydroponic Lettuce and Leafy Greens', 'https://hgic.clemson.edu/factsheet/hydroponics/');
const CORNELL_LIGHT = s('Cornell Extension', 'Houseplant Lighting and Acclimation', 'https://gardening.cals.cornell.edu/garden-guidance/houseplants/');
const UMD_ABIOTIC = s('University of Maryland Extension', 'Environmental Stress and Disorders', 'https://extension.umd.edu/resource/environmental-stress-and-abiotic-disorders/');

export const BATCH3_ENVIRONMENTAL_SYMPTOMS: SymptomInfo[] = [
  { id: 'crispy_heatwave_upper_canopy_scorch', detail: true, label: t('Đỉnh tán khô giòn nâu xám sau 1–2 ngày nắng nóng > 38°C', 'Upper canopy turns papery brown-gray after > 38°C heat wave', '超过38度高温后顶部叶片干枯焦褐'), parts: ['leaf_upper', 'new_shoot'], category: 'environmental' },
  { id: 'white_tan_blotch_after_moving_outdoors', detail: true, label: t('Lá bạc trắng loang rộng ngay sau khi đưa cây từ nhà ra nắng gắt', 'Leaves bleach white-tan right after moving from shade into full sun', '从阴处猛移强光后叶片大面积白化'), parts: ['leaf_upper'], category: 'environmental' },
  { id: 'green_leaves_falling_after_relocation', detail: true, label: t('Lá xanh rụng hàng loạt ngay sau khi đổi chỗ đặt chậu họ Ficus', 'Healthy-looking Ficus leaves drop suddenly right after moving the pot', '移动位置后榕属植物绿叶突然大量脱落'), parts: ['leaf_lower', 'leaf_upper'], category: 'environmental' },
  { id: 'blackened_limp_frost_bitten_tips', detail: true, label: t('Lá non đen sẫm, nhũn nước sau đêm rét đậm hoặc sương giá', 'Tender leaves turn dark, water-soaked, and limp after freezing night', '霜冻寒夜后嫩叶发黑水渍状萎蔫'), parts: ['leaf_upper', 'new_shoot'], category: 'environmental' },
  { id: 'tattered_holes_and_dented_fruit_bruises', detail: true, label: t('Lá rách mép không có sâu kèm vết lõm mặt trên quả sau mưa đá', 'Shredded leaves with zero frass and upper fruit dents after hail', '冰雹后叶片撕裂无虫且果面顶侧凹陷'), parts: ['leaf_upper', 'flower_fruit'], category: 'environmental' },
  { id: 'bruised_petals_shedding_in_heavy_rain', detail: true, label: t('Cánh hoa dập ướt rụng hàng loạt trong đợt mưa lớn kéo dài', 'Waterlogged petals shatter heavily during multi-day monsoon rain', '连日暴雨导致花瓣水渍破损大量脱落'), parts: ['flower_fruit'], category: 'environmental' },
  { id: 'sour_anaerobic_swamp_soil_wilt', detail: true, label: t('Cả cây héo gục trong chậu sũng nước bốc mùi chua khắm', 'Whole plant wilts in heavy saturated soil smelling sour or swampy', '积水烂泥发酸发臭且全株严重萎蔫'), parts: ['root_soil', 'leaf_lower'], category: 'environmental' },
  { id: 'bitter_tasting_cucurbit_dry_soil', detail: true, label: t('Quả dưa leo trông bình thường nhưng ăn bị đắng gắt do khô hạn', 'Normal-looking cucumber tastes sharply bitter during drought stress', '干旱高温胁迫导致外观正常黄瓜味苦'), parts: ['flower_fruit'], category: 'environmental' },
  { id: 'thin_brown_zipper_line_tomato_fruit', detail: true, label: t('Đường sẹo nâu mảnh khô chạy dọc quả cà chua như khóa kéo', 'Thin dry tan scar running lengthwise down tomato like a zipper', '番茄果面沿纵向现细长干木栓拉链疤'), parts: ['flower_fruit'], category: 'environmental' },
  { id: 'tiny_golden_specks_tomato_shoulder', detail: true, label: t('Chấm vàng óng liti nằm chìm dưới vỏ nhẵn vùng vai cà chua chín', 'Pinpoint golden flecks sitting flat beneath smooth tomato shoulders', '熟番茄肩部光滑表皮下现细密金黄点'), parts: ['flower_fruit'], category: 'environmental' },
  { id: 'brown_stretch_lines_jalapeno_pepper', detail: true, label: t('Vạch rạn nâu xám khô cứng chạy dọc trên vỏ quả ớt lớn', 'Dry woody tan stretch striations on mature crisp pepper pods', '成熟硬挺辣椒果面现木栓纵向细裂纹'), parts: ['flower_fruit'], category: 'environmental' },
  { id: 'hard_green_tipped_button_strawberry', detail: true, label: t('Quả dâu tây méo nhỏ với chóp xanh cứng hoặc nâu đồng dày hạt', 'Misshapen strawberry with hard green or bronzed seed-packed tip', '草莓畸形小果且果尖发硬青褐密籽'), parts: ['flower_fruit'], category: 'environmental' },
  { id: 'shriveled_tan_blossom_panicles_dry_wind', detail: true, label: t('Chùm hoa xoài/bơ khô nâu rụng mạnh phía đón gió hanh nóng', 'Mango or avocado flower panicles shrivel tan on dry windward side', '干热风吹拂侧芒果酪梨花穗干枯落花'), parts: ['flower_fruit'], category: 'environmental' },
  { id: 'crispy_rust_brown_avocado_leaf_tips', detail: true, label: t('Chóp lá bơ già cháy nâu khô giòn sắc nét do tích muối', 'Older avocado leaf tips burn crisp rust-brown from salt buildup', '老鳄梨叶尖因盐分积累干焦呈锈褐色'), parts: ['leaf_upper', 'leaf_lower'], category: 'environmental' },
  { id: 'standing_water_puddle_inside_orchid_crown', detail: true, label: t('Nước đọng lóng lánh ngay giữa nõn lá non lan Hồ Điệp', 'Visible puddle of water trapped inside Phalaenopsis orchid crown', '蝴蝶兰中心嫩叶叶心有明显积水'), parts: ['new_shoot'], category: 'environmental' },
  { id: 'accordion_wrinkled_orchid_pseudobulbs', detail: true, label: t('Giả hành lan teo gầy và nổi nếp nhăn dọc sâu như đàn xếp', 'Shriveled orchid pseudobulbs furrowed with deep vertical wrinkles', '兰花假鳞茎干瘪现纵向深褶皱如风琴'), parts: ['stem_branch', 'leaf_upper'], category: 'environmental' },
  { id: 'dry_black_oval_orchid_sun_patch', detail: true, label: t('Đốm đen nâu bầu dục khô cứng chỗ lá lan hứng nắng trực tiếp', 'Dry black-brown oval sunburn patch on curved orchid leaf', '兰叶向阳弧面现干硬黑褐色椭圆形日灼斑'), parts: ['leaf_upper'], category: 'environmental' },
  { id: 'stretched_pale_gapped_succulent_rosette', detail: true, label: t('Sen đá vươn dài lêu nghêu, lá thưa nhạt màu do thiếu nắng', 'Succulent rosette stretches tall with pale wide-gapped leaves', '缺光导致多肉徒长拔高且叶片稀疏发淡'), parts: ['stem_branch', 'new_shoot'], category: 'environmental' },
  { id: 'translucent_mushy_yellow_succulent_leaves', detail: true, label: t('Lá dưới sen đá phồng vàng trong suốt như thạch và dễ rụng', 'Lower succulent leaves turn translucent yellow jelly and drop easily', '多肉下叶积水透明发黄软烂一碰即掉'), parts: ['leaf_lower', 'root_soil'], category: 'environmental' },
  { id: 'firm_tan_woody_cactus_base_crust', detail: true, label: t('Phần gốc xương rồng lâu năm hóa nâu xám cứng chắc như vỏ cây', 'Rock-firm tan woody bark crust aging upward from cactus base', '老仙人掌基部木质化呈坚硬灰褐树皮状'), parts: ['stem_branch'], category: 'environmental' },
  { id: 'reddish_brown_blushed_aloe_leaves', detail: true, label: t('Bẹ nha đam chuyển sắc nâu đồng đỏ khi phơi nắng gắt nhưng vẫn chắc', 'Firm aloe blades blush reddish-bronze in intense direct sunlight', '强光晒后坚挺芦荟叶片泛红褐古铜色'), parts: ['leaf_upper'], category: 'environmental' },
  { id: 'solid_heart_unsplit_monstera_leaf', detail: true, label: t('Lá mới Monstera nhỏ và nguyên hình trái tim không có khe xẻ', 'New Monstera leaves stay small and solid heart-shaped with no splits', '龟背竹新叶偏小呈全缘心形无裂孔'), parts: ['new_shoot', 'leaf_upper'], category: 'environmental' },
  { id: 'inward_cigar_rolled_calathea_midday', detail: true, label: t('Lá đuôi công cuộn tròn như điếu xì gà giữa trưa nắng nóng khô', 'Calathea blades roll tightly like cigars in bright midday heat', '午后干热强光下竹芋叶片卷成雪茄筒状'), parts: ['leaf_upper'], category: 'environmental' },
  { id: 'dramatically_collapsed_peace_lily_dry_pot', detail: true, label: t('Lan Ý gục sát mép chậu nhưng tươi đứng dậy vài giờ sau khi tưới', 'Peace lily collapses flat yet perks back upright hours after watering', '白掌干透时剧烈趴倒但浇水数小时即挺立'), parts: ['leaf_upper', 'root_soil'], category: 'environmental' },
  { id: 'healthy_foliage_zero_buds_near_night_lamp', detail: true, label: t('Cây ngày ngắn xanh tốt nhưng không nụ vì gần đèn bật ban đêm', 'Lush short-day plant fails to bud near evening porch or room lamps', '短日照花卉受夜间灯光干扰光长叶不开花'), parts: ['flower_fruit', 'new_shoot'], category: 'environmental' },
  { id: 'sparse_delayed_buds_after_warm_winter', detail: true, label: t('Cây ôn đới bật chồi thưa không nở hoa sau mùa đông quá ấm', 'Temperate plant produces sparse or zero blooms after mild winter', '暖冬缺乏低温春化导致温带植物开花稀少'), parts: ['flower_fruit'], category: 'environmental' },
  { id: 'tacky_greasy_dust_film_kitchen_plant', detail: true, label: t('Mặt lá gần bếp phủ lớp màng dầu bụi nhờn dính khó thổi sạch', 'Leaves near kitchen range hold a tacky greasy dust film', '靠近灶台植物叶面附着黏腻油烟灰膜'), parts: ['leaf_upper'], category: 'environmental' },
  { id: 'chalky_white_dust_near_humidifier', detail: true, label: t('Bụi khoáng trắng mịn phủ lá và đồ gỗ quanh máy tạo ẩm siêu âm', 'Chalky white mineral dust coats leaves and tables near humidifier', '超声波加湿器周围叶面与桌面落白色矿粉'), parts: ['leaf_upper'], category: 'environmental' },
  { id: 'brown_dead_spot_dark_green_ring_pet_urine', detail: true, label: t('Mảng lá thấp cháy nâu chết khô tại đúng góc thú cưng đánh dấu', 'Low dead straw-brown patches ringed green at recurring pet spots', '低矮植株于宠物排尿处现焦黄斑外围深绿'), parts: ['leaf_lower', 'root_soil'], category: 'environmental' },
  { id: 'shredded_bark_ring_at_ground_line', detail: true, label: t('Vỏ gốc cây sát mặt đất bị tước rách lộ gỗ do máy cắt cỏ', 'Torn bark ring right at mower or string-trimmer height on trunk', '近地树干树皮被割草机撕裂露出木质部'), parts: ['stem_branch'], category: 'environmental' },
  { id: 'swollen_knot_at_graft_union_decline', detail: true, label: t('Chỗ mối ghép phình to lệch hẳn kèm ngọn phía trên còi cọc dần', 'Pronounced swollen ridge at graft union with declining upper crown', '嫁接口明显异常膨大且上部枝叶渐衰弱'), parts: ['stem_branch'], category: 'environmental' },
  { id: 'bright_yellow_umbrella_pot_mushrooms', detail: true, label: t('Cây nấm nhỏ màu vàng chanh tươi mọc trên mặt chậu ẩm giàu mùn', 'Bright lemon-yellow umbrella mushrooms popping from moist potting mix', '湿润腐殖盆土表面冒出鲜柠檬黄色小伞菌'), parts: ['root_soil'], category: 'environmental' },
  { id: 'crusty_mint_green_lichen_patches_bark', detail: true, label: t('Mảng vảy mỏng màu xanh xám bám khô trên vỏ cành già (vô hại)', 'Dry crusty mint-green lichen patches sitting loosely on older bark', '老枝树皮表面附着干燥薄荷绿地衣斑块'), parts: ['stem_branch'], category: 'environmental' },
  { id: 'green_velvety_algae_film_on_soil', detail: true, label: t('Màng rêu tảo xanh mịn phủ trên mặt giá thể ẩm sáng', 'Thin green velvety algal film coating damp sunlit potting soil', '湿润见光盆土表层覆着细密绿色藻苔膜'), parts: ['root_soil'], category: 'environmental' },
  { id: 'brown_slimy_hydroponic_roots_stagnant', detail: true, label: t('Rễ thủy canh nâu nhớt trong thùng nước đứng yên không sục khí', 'Brown slimy roots inside stagnant un-aerated hydroponic reservoir', '静止无充氧水培槽中根系发褐发黏'), parts: ['root_soil', 'leaf_upper'], category: 'environmental' },
  { id: 'wilted_hydroponic_greens_warm_water', detail: true, label: t('Rau thủy canh héo rũ buổi chiều khi nước trong bồn ấm nóng > 28°C', 'Hydroponic greens wilt in afternoon with warm reservoir > 28°C', '午后水培营养液超28度高温引发植株萎蔫'), parts: ['root_soil', 'leaf_upper'], category: 'environmental' },
  { id: 'glossy_brown_oil_burn_after_spray', detail: true, label: t('Lá bóng nâu đen loang mảng 1 ngày sau khi phun dầu neem lúc nắng', 'Glossy dark brown scorch patches within 24h after sunny neem spray', '晴热喷印楝油次日叶面现发亮褐黑灼伤斑'), parts: ['leaf_upper', 'new_shoot'], category: 'environmental' },
  { id: 'white_curdy_scum_and_burnt_tips_soap_spray', detail: true, label: t('Cháy đầu lá kèm cặn váng trắng sau khi phun xà phòng pha nước cứng', 'Burnt tips with faint white scum after hard-water soap spraying', '硬水兑肥皂液喷洒后叶尖焦枯留白垢'), parts: ['leaf_upper', 'new_shoot'], category: 'environmental' },
  { id: 'purple_bronze_stipple_burn_after_copper_sulfur', detail: true, label: t('Lá chấm cháy tím nâu sau khi phun đồng/lưu huỳnh trong ngày nóng', 'Purplish-brown stipple burn after copper or sulfur spray in heat', '高温施用铜或硫制剂后叶面现紫褐灼点'), parts: ['leaf_upper', 'flower_fruit'], category: 'environmental' },
  { id: 'hard_baked_soil_crust_runoff_rim', detail: true, label: t('Mặt đất đóng váng cứng khiến nước chảy tràn viền không thấm xuống', 'Hard baked soil crust causing water runoff down container edges', '表土板结成硬壳导致浇水沿盆边流走'), parts: ['root_soil'], category: 'environmental' },
  { id: 'white_salt_ring_above_wet_saucer', detail: true, label: t('Đĩa lót ngập nước nâu kèm vệt cặn muối trắng đóng trên mép chậu', 'Standing brown saucer water with white salt crust on pot rims', '托盘常年积水且盆沿析出白色盐垢'), parts: ['root_soil', 'leaf_upper'], category: 'environmental' },
  { id: 'one_sided_scorch_facing_white_wall_glass', detail: true, label: t('Chỉ một bên tán quay sát tường trắng hoặc kính bị cháy nâu khô', 'One-sided scorch facing a bright white wall, glass, or metal rail', '仅紧靠白墙或玻璃门一侧枝叶干焦灼伤'), parts: ['leaf_upper'], category: 'environmental' },
];

export const BATCH3_ENVIRONMENTAL_SOURCES: Record<string, ClinicSource[]> = {
  extreme_heat_wave_scorch: [UMN_HEAT, RHS_SUN],
  acclimation_sunburn_shock: [RHS_SUN, CORNELL_LIGHT],
  ficus_moving_leaf_drop: [UC_HOUSE, CORNELL_LIGHT],
  frost_freeze_leaf_burn: [UC_ABIOTIC, UMD_ABIOTIC],
  hail_bruise_shredding: [UMD_ABIOTIC, UC_ABIOTIC],
  monsoon_rain_flower_shatter: [UF_TOM, UMD_ABIOTIC],
  waterlogging_soil_hypoxia: [RHS_WATER, UC_WATER],
  bitter_cucurbit_drought_stress: [UMN_HEAT, UC_WATER],
  tomato_zippering_scar: [UF_TOM],
  tomato_goldfleck_corking: [UF_TOM],
  pepper_corky_russet_striations: [UF_TOM, UMD_ABIOTIC],
  strawberry_bronzed_button_berry: [UMD_ABIOTIC, UC_ABIOTIC],
  mango_avocado_dry_wind_drop: [UF_AVO, UC_WATER],
  avocado_chloride_tip_burn: [UF_AVO, UC_WATER],
  orchid_crown_water_rot_risk: [RHS_ORCHID, UC_HOUSE],
  orchid_wrinkled_pseudobulb: [RHS_ORCHID, UC_WATER],
  orchid_sunburn_black_oval: [RHS_ORCHID, RHS_SUN],
  succulent_etiolation_stretching: [NCSU_SUCC, CORNELL_LIGHT],
  succulent_overwater_translucent: [NCSU_SUCC, UC_WATER],
  cactus_corking_aging: [NCSU_SUCC, UC_ABIOTIC],
  aloe_reddish_sun_stress: [NCSU_SUCC, RHS_SUN],
  monstera_juvenile_unfenestrated: [CORNELL_LIGHT, UC_HOUSE],
  calathea_daytime_prayer_curl: [UC_HOUSE, CORNELL_LIGHT],
  peace_lily_dramatic_wilt_cycle: [UC_HOUSE, UC_WATER],
  photoperiod_short_day_failure: [CORNELL_LIGHT, UMD_ABIOTIC],
  vernalization_chill_hour_failure: [UMD_ABIOTIC, UC_ABIOTIC],
  kitchen_grease_voc_stress: [UC_HOUSE, CORNELL_LIGHT],
  ultrasonic_humidifier_white_dust: [UC_HOUSE, UMD_ABIOTIC],
  pet_urine_nitrogen_burn: [UMD_ABIOTIC, UC_ABIOTIC],
  mower_trimmer_bark_girdle: [UC_ABIOTIC, UMD_ABIOTIC],
  graft_incompatibility_bulge: [UC_ABIOTIC, UMD_ABIOTIC],
  yellow_flowerpot_mushroom: [UMN_MUSH, UC_HOUSE],
  harmless_green_bark_lichen: [RHS_LICHEN],
  harmless_potting_soil_algae: [RHS_LICHEN, UC_HOUSE],
  hydroponic_low_oxygen_roots: [CLEMSON_HYDRO, UC_WATER],
  hydroponic_warm_tank_wilt: [CLEMSON_HYDRO, UMN_HEAT],
  neem_oil_midday_burn: [UC_OIL, RHS_SUN],
  insecticidal_soap_hard_water_burn: [UC_OIL, UC_HOUSE],
  copper_sulfur_heat_burn: [UC_OIL, UMD_ABIOTIC],
  potting_mix_compaction_crust: [UC_WATER, RHS_WATER],
  saucer_standing_water_salt_wick: [UC_WATER, UC_HOUSE],
  concrete_glare_reflected_heat: [RHS_SUN, UMN_HEAT],
};

export const BATCH3_ENVIRONMENTAL_OUTCOMES: Record<string, DiseaseOutcome> = {
  extreme_heat_wave_scorch: 'urgent',
  acclimation_sunburn_shock: 'care',
  ficus_moving_leaf_drop: 'care',
  frost_freeze_leaf_burn: 'urgent',
  hail_bruise_shredding: 'care',
  monsoon_rain_flower_shatter: 'care',
  waterlogging_soil_hypoxia: 'urgent',
  bitter_cucurbit_drought_stress: 'care',
  tomato_zippering_scar: 'minor',
  tomato_goldfleck_corking: 'minor',
  pepper_corky_russet_striations: 'minor',
  strawberry_bronzed_button_berry: 'care',
  mango_avocado_dry_wind_drop: 'care',
  avocado_chloride_tip_burn: 'care',
  orchid_crown_water_rot_risk: 'urgent',
  orchid_wrinkled_pseudobulb: 'care',
  orchid_sunburn_black_oval: 'care',
  succulent_etiolation_stretching: 'care',
  succulent_overwater_translucent: 'care',
  cactus_corking_aging: 'minor',
  aloe_reddish_sun_stress: 'minor',
  monstera_juvenile_unfenestrated: 'minor',
  calathea_daytime_prayer_curl: 'minor',
  peace_lily_dramatic_wilt_cycle: 'care',
  photoperiod_short_day_failure: 'care',
  vernalization_chill_hour_failure: 'care',
  kitchen_grease_voc_stress: 'care',
  ultrasonic_humidifier_white_dust: 'minor',
  pet_urine_nitrogen_burn: 'care',
  mower_trimmer_bark_girdle: 'care',
  graft_incompatibility_bulge: 'care',
  yellow_flowerpot_mushroom: 'minor',
  harmless_green_bark_lichen: 'minor',
  harmless_potting_soil_algae: 'minor',
  hydroponic_low_oxygen_roots: 'urgent',
  hydroponic_warm_tank_wilt: 'urgent',
  neem_oil_midday_burn: 'urgent',
  insecticidal_soap_hard_water_burn: 'care',
  copper_sulfur_heat_burn: 'urgent',
  potting_mix_compaction_crust: 'care',
  saucer_standing_water_salt_wick: 'care',
  concrete_glare_reflected_heat: 'care',
};
