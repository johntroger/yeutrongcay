import type { SymptomInfo } from '../../features/clinic/symptomCatalog.ts';
import type { ClinicSource, DiseaseOutcome } from '../clinicSources.ts';

const t = (vi: string, en: string, zh: string) => ({ vi, en, zh });
const s = (publisher: string, title: string, url: string): ClinicSource => ({ publisher, title, url });

const ARIZONA_NUTRIENTS = s(
  'University of Arizona Extension',
  'Guide to Symptoms of Plant Nutrient Deficiencies',
  'https://www.extension.arizona.edu/publication/guide-symptoms-plant-nutrient-deficiencies'
);
const RHS_NUTRIENTS = s('RHS', 'Nutrient deficiencies', 'https://www.rhs.org.uk/advice/profile?PID=456');
const UC_CITRUS = s(
  'UC IPM',
  'Citrus: Nutrient Deficiencies and Abiotic Disorders',
  'https://ipm.ucanr.edu/PMG/selectnewpest.citrus.html'
);
const UF_CITRUS_MG = s(
  'UF/IFAS Extension',
  'Nutrition of Florida Citrus Trees',
  'https://edis.ifas.ufl.edu/publication/SS478'
);
const UF_PALMS = s(
  'UF/IFAS Extension',
  'Nutrient Deficiencies of Landscape and Field-Grown Palms',
  'https://edis.ifas.ufl.edu/publication/EP273'
);
const CLEMSON_ORCHID = s(
  'Clemson HGIC',
  'Orchid Care and Fertilization',
  'https://hgic.clemson.edu/factsheet/orchids/'
);
const UMD_TOMATO = s(
  'University of Maryland Extension',
  'Tomato Fruit Ripening Disorders',
  'https://extension.umd.edu/resource/yellow-shoulder-tomatoes/'
);
const CORNELL_BRASSICA = s(
  'Cornell Cooperative Extension',
  'Physiological Disorders of Brassicas',
  'https://www.vegetables.cornell.edu/pest-management/disease-factsheets/'
);
const UMN_VEG = s(
  'University of Minnesota Extension',
  'Nutrient Management and Disorders in Home Gardens',
  'https://extension.umn.edu/garden-and-home/yard-and-garden'
);
const NC_STRAWBERRY = s(
  'NC State Extension',
  'Strawberry Nutrient Disorders and Boron',
  'https://content.ces.ncsu.edu/strawberry-growers-guide'
);
const UC_ROSES = s(
  'UC IPM',
  'Roses: Diseases and Abiotic Disorders',
  'https://ipm.ucanr.edu/home-and-landscape/roses-diseases-and-abiotic-disorders/'
);
const CLEMSON_HYDRANGEA = s(
  'Clemson HGIC',
  'Hydrangea Color and Soil pH',
  'https://hgic.clemson.edu/factsheet/changing-the-color-of-hydrangeas/'
);
const UF_GARDENIA = s(
  'UF/IFAS Extension',
  'Gardenia Iron Chlorosis',
  'https://edis.ifas.ufl.edu/publication/EP318'
);
const UMD_HYDRO = s(
  'University of Maryland Extension',
  'Hydroponics and Container Substrate Chemistry',
  'https://extension.umd.edu/resource/hydroponics/'
);
const UC_HOUSEPLANT = s(
  'UC IPM',
  'Houseplant Problems and Soluble Salts',
  'https://ipm.ucanr.edu/home-and-landscape/houseplant-problems/'
);
const UF_EPSOM = s(
  'UF/IFAS Extension',
  'The Myth of Epsom Salt for Blossom-End Rot',
  'https://gardeningsolutions.ifas.ufl.edu/care/fertilizer/epsom-salt/'
);

export const BATCH3_NUTRIENT_SYMPTOMS: SymptomInfo[] = [
  { id: 'citrus_inverted_v_yellow_leaf', detail: true, label: t('Lá già cam chanh vàng hai bên mép, chừa hình chữ V ngược xanh ở gốc', 'Older citrus leaves yellow with a green inverted-V wedge at base', '柑橘老叶边缘发黄，叶基保留绿色倒V形'), parts: ['leaf_lower'], category: 'nutrient' },
  { id: 'citrus_bleached_new_green_net', detail: true, label: t('Lá non cam chanh vàng chanh đến trắng, mạng gân nhỏ xanh nét', 'Young citrus leaves pale yellow with razor-sharp green vein net', '柑橘嫩叶黄白，细脉保持清晰绿色网纹'), parts: ['new_shoot'], category: 'nutrient' },
  { id: 'citrus_narrow_pointed_mottled_leaf', detail: true, label: t('Lá non cam chanh nhỏ nhọn mọc chụm kèm dải vàng giữa gân', 'Small narrow pointed citrus leaves bunched with yellow interveinal bands', '柑橘新叶狭小尖锐簇生，脉间带黄斑'), parts: ['new_shoot'], category: 'nutrient' },
  { id: 'citrus_gummy_hard_lopsided_fruit', detail: true, label: t('Quả cam chanh cứng méo, bên trong cùi có túi nhựa nâu', 'Hard lopsided citrus fruit with internal brown gum pockets', '柑橘果实发硬畸形，果肉内有褐色胶囊'), parts: ['flower_fruit'], category: 'nutrient' },
  { id: 'palm_frizzled_yellow_new_frond', detail: true, label: t('Tàu lá non cau cảnh nhỏ ngắn vàng xoăn cháy như hơ lửa', 'New palm frond stunted, yellow, and scorched like frizzled hair', '棕榈新叶矮小黄化、卷曲焦枯'), parts: ['new_shoot'], category: 'nutrient' },
  { id: 'palm_translucent_orange_necrotic_speck', detail: true, label: t('Tàu lá già cau cảnh lấm tấm đốm cam trong mờ rồi cháy chóp', 'Older palm fronds with translucent orange flecks and burnt tips', '棕榈老叶出现半透明橙斑并叶尖焦枯'), parts: ['leaf_lower'], category: 'nutrient' },
  { id: 'palm_broad_yellow_band_old_frond', detail: true, label: t('Mép ngoài tàu lá già cau cảnh tạo dải vàng rộng, sống lá xanh', 'Broad yellow margin band on older palm fronds with green center', '棕榈老叶外缘出现宽黄带，中脉仍绿'), parts: ['leaf_lower'], category: 'nutrient' },
  { id: 'orchid_black_burnt_velamen_root_tip', detail: true, label: t('Đầu rễ gió hoa lan thâm đen teo khô kèm vệt muối trên vỏ thông', 'Black shriveled orchid root tips with salt crust on bark', '兰花气根尖端发黑干枯，树皮上有盐垢'), parts: ['root_soil'], category: 'nutrient' },
  { id: 'orchid_sunken_black_young_leaf_tip', detail: true, label: t('Chóp lá non hoa lan đang mở bị thâm đen khô lõm', 'Sunken dry black tip on an emerging young orchid leaf', '兰花新叶尖端出现干黑凹陷斑'), parts: ['new_shoot'], category: 'nutrient' },
  { id: 'tomato_hard_yellow_green_fruit_shoulder', detail: true, label: t('Vai quả cà chua quanh cuống cứng vàng xanh dù đáy đã đỏ', 'Hard yellow-green tomato fruit shoulders while bottom ripens red', '番茄果肩发硬呈黄绿色而果底已变红'), parts: ['flower_fruit'], category: 'nutrient' },
  { id: 'tomato_pale_fibrous_internal_core', detail: true, label: t('Cà chua đỏ ngoài nhưng bổ ra lõi trắng dày xơ cứng', 'Red tomato exterior hiding thick pale fibrous white core inside', '番茄外观红熟但切开内部有粗硬白芯'), parts: ['flower_fruit'], category: 'nutrient' },
  { id: 'cabbage_brown_black_inner_wrapper_leaf', detail: true, label: t('Mép lá cuộn bên trong bắp cải cháy nâu đen khô giòn', 'Brown-black dry scorched margins on inner cabbage head leaves', '卷心菜内部包叶边缘干焦黑褐'), parts: ['leaf_upper'], category: 'nutrient' },
  { id: 'cauliflower_hollow_brown_stem_pith', detail: true, label: t('Lõi thân chính súp lơ rỗng nứt dọc và ngả nâu nhạt', 'Hollow split main stem core with light-brown walls in cauliflower', '花椰菜主茎髓心纵向空洞并褐变'), parts: ['stem_branch'], category: 'nutrient' },
  { id: 'celery_blackened_wet_center_heart', detail: true, label: t('Lá non giữa tâm bụi cần tây cháy đen nhũn lại rồi ngừng lớn', 'Blackened dying center heart leaves inside celery crown', '芹菜心部嫩叶发黑萎缩停止生长'), parts: ['new_shoot'], category: 'nutrient' },
  { id: 'carrot_forked_hairy_stubby_taproot', detail: true, label: t('Củ cà rốt chia nhánh ngoằn ngoèo hoặc mọc dày rễ tơ', 'Forked twisted carrot taproots covered with dense hairy roots', '胡萝卜主根分叉扭曲或密生须根'), parts: ['root_soil'], category: 'nutrient' },
  { id: 'beet_black_corky_crown_and_ring', detail: true, label: t('Tâm lá củ dền chết đen và ruột củ có đốm bần khô nâu đen', 'Blackened beet crown with dry dark corky internal root spots', '甜菜心叶发黑，块根内部有干枯木栓黑斑'), parts: ['root_soil'], category: 'nutrient' },
  { id: 'strawberry_flattened_nubbin_hollow_fruit', detail: true, label: t('Quả dâu tây dẹt bè méo lệch, hạt phân bố không đều', 'Flattened nubbin strawberry fruit with uneven seeds', '草莓果实扁平畸形，籽粒分布不均'), parts: ['flower_fruit'], category: 'nutrient' },
  { id: 'rose_yellow_new_shoot_dark_veins', detail: true, label: t('Đọt non hoa hồng vàng chanh sáng nhưng hệ gân xanh đậm', 'Bright yellow new rose leaflets with sharp dark-green veins', '月季新梢叶片鲜黄而叶脉保持深绿'), parts: ['new_shoot'], category: 'nutrient' },
  { id: 'hydrangea_pink_blue_sepal_ph_shift', detail: true, label: t('Hoa cẩm tú cầu đổi dần giữa xanh dương, tím và hồng theo đất', 'Hydrangea sepals shifting between blue, purple, and pink with pH', '绣球花萼片随土壤酸碱度在蓝紫粉间变化'), parts: ['flower_fruit'], category: 'nutrient' },
  { id: 'gardenia_yellow_flush_cool_wet_soil', detail: true, label: t('Lá non dành dành vàng gân xanh sau đợt trời lạnh ẩm lâu khô', 'Yellow gardenia new flush after cool prolonged wet soil', '栀子花在阴冷潮湿盆土后嫩叶黄化'), parts: ['new_shoot'], category: 'nutrient' },
  { id: 'biuret_bleached_yellow_leaf_tip_band', detail: true, label: t('Đầu lá bạc vàng thành dải rõ sau khi phun/tưới phân urê', 'Bleached yellow-orange leaf-tip band after urea spray', '施用尿素后叶尖出现褪色黄橙带'), parts: ['leaf_upper'], category: 'nutrient' },
  { id: 'ammonium_dark_cupped_leaf_brown_root', detail: true, label: t('Lá xanh sẫm úp xuống, rễ nâu sậm trong đất chua mát', 'Dark downward-cupped leaves and brown roots in cool acidic mix', '凉酸基质中叶片深绿下卷、根系发褐'), parts: ['leaf_upper'], category: 'nutrient' },
  { id: 'nitrate_uniform_pale_stunted_canopy', detail: true, label: t('Toàn bộ tán cây xanh nhạt vàng đều và vươn đọt rất chậm', 'Whole canopy uniformly pale green-yellow and slow growing', '整株叶色均匀淡黄且生长明显迟缓'), parts: ['leaf_lower'], category: 'nutrient' },
  { id: 'iron_toxic_bronze_red_speckled_old_leaf', detail: true, label: t('Lá già nổi đốm đồng đỏ li ti trong chậu đất úng chua', 'Tiny bronze-red specks on old leaves in sour waterlogged soil', '酸涝盆土中老叶出现细密古铜红斑点'), parts: ['leaf_lower'], category: 'nutrient' },
  { id: 'zinc_toxic_fe_chlorosis_brown_roots', detail: true, label: t('Trắng vàng lá non không hết dù bón sắt, rễ ngắn nâu', 'Persistent iron-like chlorosis with stubby brown roots', '补铁无效的嫩叶失绿，伴随短褐根系'), parts: ['new_shoot'], category: 'nutrient' },
  { id: 'copper_toxic_stubby_dark_roots_chlorosis', detail: true, label: t('Rễ tơ teo ngắn sẫm màu và lá non vàng sau phun đồng nhiều lần', 'Stubby dark roots and pale tips after repeated copper sprays', '多次使用铜剂后须根短黑、新叶失绿'), parts: ['root_soil'], category: 'nutrient' },
  { id: 'calcium_excess_chalk_crust_multi_lockout', detail: true, label: t('Đất đóng phấn vôi trắng kèm vàng lá non và cháy mép lá già', 'Chalky lime crust on soil with pale tips and old-leaf scorch', '土表白色石灰结壳，伴随嫩叶黄化及老叶焦边'), parts: ['root_soil'], category: 'nutrient' },
  { id: 'magnesium_excess_white_crust_ca_lock', detail: true, label: t('Mặt đất đóng váng muối trắng sau nhiều đợt tưới muối Epsom', 'Fluffy white crust after repeated Epsom salt dosing', '频繁浇泻盐后土表出现白色盐霜'), parts: ['root_soil'], category: 'nutrient' },
  { id: 'sulfur_excess_acid_stunt_yellow_margin', detail: true, label: t('Cây còi cọc, mép lá vàng khô và pH đất tụt dưới 5,0', 'Stunted growth with yellow-brown margins and soil pH below 5.0', '植株矮化、叶缘枯黄且基质 pH 低于 5.0'), parts: ['root_soil'], category: 'nutrient' },
  { id: 'chlorine_toxic_bronze_scorch_early_drop', detail: true, label: t('Lá cháy đồng đỏ từ mép và rụng sớm hàng loạt', 'Bronze marginal leaf scorch followed by early drop', '叶缘古铜色焦枯并提前大量落叶'), parts: ['leaf_lower'], category: 'nutrient' },
  { id: 'fluoride_toxic_yellow_halo_tan_tip_burn', detail: true, label: t('Chóp lá cháy nâu nhạt có viền vàng mảnh trên thiết mộc lan', 'Tan-brown burnt tips with crisp yellow halo on Dracaena', '龙血树等叶尖淡褐焦枯并带清晰黄晕'), parts: ['leaf_upper'], category: 'nutrient' },
  { id: 'unbuffered_coir_rust_spots_pale_new_leaf', detail: true, label: t('Đốm gỉ nâu nhỏ và lá non nhăn nhạt khi trồng mụn dừa chưa đệm', 'Small rust flecks and crinkled new leaves in unbuffered coir', '未缓冲椰糠中出现锈褐小点及嫩叶皱黄'), parts: ['leaf_upper'], category: 'nutrient' },
  { id: 'unwashed_coir_tip_burn_sudden_wilt', detail: true, label: t('Cây mới thay mụn dừa héo nhanh, nước xả nâu đậm như chè', 'Sudden wilt and dark tea-brown runoff from fresh raw coir', '新换生椰糠后骤蔫且渗出浓茶色水'), parts: ['root_soil'], category: 'nutrient' },
  { id: 'crf_heat_dump_rapid_salt_scorch_wilt', detail: true, label: t('Cháy mép hàng loạt đợt nắng nóng ở chậu rắc phân tan chậm', 'Sudden heat-wave leaf scorch in pots with slow-release prills', '高温期施缓释肥的盆栽突发大片焦边'), parts: ['root_soil'], category: 'nutrient' },
  { id: 'hydro_high_ec_dark_slimy_roots_claw', detail: true, label: t('Thủy canh EC cao, lá xanh sẫm cong quắp và rễ ngả nâu', 'High hydroponic EC with dark clawing leaves and brown roots', '水培 EC 过高、叶片深绿下卷且根系发褐'), parts: ['root_soil'], category: 'nutrient' },
  { id: 'hydro_low_ec_overall_pale_thin_stems', detail: true, label: t('Thủy canh EC thấp, rễ trắng sạch nhưng toàn cây nhạt mảnh', 'Low hydroponic EC with clean white roots and pale thin stems', '水培 EC 过低、根白但整株淡黄纤弱'), parts: ['leaf_lower'], category: 'nutrient' },
  { id: 'hydro_ph_up_pale_new_leaf_slimy_tank', detail: true, label: t('Thủy canh pH trôi trên 6,5 làm lá non vàng gân xanh', 'Hydroponic pH above 6.5 causing young-leaf chlorosis', '水培 pH 升至 6.5 以上导致嫩叶脉间发黄'), parts: ['new_shoot'], category: 'nutrient' },
  { id: 'hydro_ph_down_sour_root_ca_mg_spots', detail: true, label: t('Thủy canh pH tụt dưới 5,2 kèm đốm gỉ nâu thiếu Ca/Mg', 'Hydroponic pH below 5.2 with Ca/Mg rust leaf flecks', '水培 pH 降至 5.2 以下并出现钙镁锈斑'), parts: ['leaf_lower'], category: 'nutrient' },
  { id: 'hydro_cloudy_chalk_precipitate_tank', detail: true, label: t('Nước pha thủy canh trắng đục và lắng cặn phấn dưới đáy', 'Milky cloudy nutrient solution dropping chalky sediment', '水培营养液变浑白并沉淀白色粉末'), parts: ['root_soil'], category: 'nutrient' },
  { id: 'foliar_burn_irregular_dry_tan_blotches', detail: true, label: t('Mảng cháy khô nâu đúng chỗ đọng giọt sau khi phun phân trưa nắng', 'Irregular dry tan blotches from midday foliar spray droplets', '正午叶面喷肥后在液滴处形成不规则干褐斑'), parts: ['leaf_upper'], category: 'nutrient' },
  { id: 'hard_water_white_scale_crust_alkaline_lock', detail: true, label: t('Cặn đá vôi trắng cứng bám vành chậu kèm lá non vàng dần', 'Hard white limescale crust on pot rims with creeping chlorosis', '花盆边缘结硬白水垢并伴随嫩叶渐黄'), parts: ['root_soil'], category: 'nutrient' },
  { id: 'epsom_overuse_blossom_rot_k_burn', detail: true, label: t('Thối đáy quả và cháy mép nặng hơn sau khi tưới muối Epsom', 'Worse blossom-end rot and edge burn after Epsom salt dosing', '浇泻盐后脐腐病和叶缘焦枯反而加重'), parts: ['flower_fruit'], category: 'nutrient' },
];

export const BATCH3_NUTRIENT_SOURCES: Record<string, ClinicSource[]> = {
  citrus_magnesium_inverted_v: [UF_CITRUS_MG, UC_CITRUS],
  citrus_iron_chlorosis: [UC_CITRUS, UF_CITRUS_MG],
  citrus_zinc_frenching: [UC_CITRUS, UF_CITRUS_MG],
  citrus_boron_gumming: [UF_CITRUS_MG, UC_CITRUS],
  palm_frizzle_top_mn: [UF_PALMS, ARIZONA_NUTRIENTS],
  palm_potassium_speckling: [UF_PALMS, RHS_NUTRIENTS],
  palm_magnesium_yellow_border: [UF_PALMS, RHS_NUTRIENTS],
  orchid_nutrient_salt_burn: [CLEMSON_ORCHID, UC_HOUSEPLANT],
  orchid_calcium_black_tip: [CLEMSON_ORCHID, ARIZONA_NUTRIENTS],
  tomato_yellow_shoulder_k: [UMD_TOMATO, UMN_VEG],
  tomato_internal_white_core: [UMD_TOMATO, RHS_NUTRIENTS],
  cabbage_black_heart_ca: [CORNELL_BRASSICA, UMN_VEG],
  cauliflower_hollow_stem_b: [CORNELL_BRASSICA, UMN_VEG],
  celery_blackheart_ca: [UMN_VEG, ARIZONA_NUTRIENTS],
  carrot_forked_root_nutrient: [UMN_VEG, RHS_NUTRIENTS],
  beet_boron_heart_rot: [UMN_VEG, ARIZONA_NUTRIENTS],
  strawberry_boron_fasciated_fruit: [NC_STRAWBERRY, ARIZONA_NUTRIENTS],
  rose_iron_chlorosis: [UC_ROSES, RHS_NUTRIENTS],
  hydrangea_ph_color_shift: [CLEMSON_HYDRANGEA, RHS_NUTRIENTS],
  gardenia_cold_iron_lockout: [UF_GARDENIA, RHS_NUTRIENTS],
  biuret_urea_toxicity: [UC_CITRUS, ARIZONA_NUTRIENTS],
  ammonium_toxicity: [UMD_HYDRO, ARIZONA_NUTRIENTS],
  nitrate_deficiency_pale_flush: [ARIZONA_NUTRIENTS, RHS_NUTRIENTS],
  excess_iron_toxicity: [ARIZONA_NUTRIENTS, UMN_VEG],
  excess_zinc_toxicity: [ARIZONA_NUTRIENTS, RHS_NUTRIENTS],
  excess_copper_toxicity: [ARIZONA_NUTRIENTS, UMN_VEG],
  excess_calcium_lockout: [RHS_NUTRIENTS, UMN_VEG],
  excess_magnesium_crust: [UF_EPSOM, ARIZONA_NUTRIENTS],
  sulfur_excess_acidification: [UMN_VEG, ARIZONA_NUTRIENTS],
  chlorine_toxicity_leaf_drop: [UC_HOUSEPLANT, UC_CITRUS],
  fluoride_toxicity_dracaena: [UC_HOUSEPLANT, CLEMSON_ORCHID],
  unbuffered_coco_coir_camg_lock: [UMD_HYDRO, ARIZONA_NUTRIENTS],
  unwashed_coco_coir_k_salt_spike: [UMD_HYDRO, UC_HOUSEPLANT],
  slow_release_fertilizer_heat_dump: [UC_HOUSEPLANT, UMN_VEG],
  hydroponic_high_ec_root_burn: [UMD_HYDRO, UMN_VEG],
  hydroponic_low_ec_starvation: [UMD_HYDRO, ARIZONA_NUTRIENTS],
  hydroponic_ph_drift_upward: [UMD_HYDRO, ARIZONA_NUTRIENTS],
  hydroponic_ph_drift_downward: [UMD_HYDRO, ARIZONA_NUTRIENTS],
  nutrient_precipitation_cloudiness: [UMD_HYDRO, RHS_NUTRIENTS],
  foliar_spray_midday_burn: [UC_HOUSEPLANT, UMN_VEG],
  hard_water_carbonate_crust: [UC_HOUSEPLANT, CLEMSON_HYDRANGEA],
  epsom_salt_overuse_imbalance: [UF_EPSOM, UMN_VEG],
};

export const BATCH3_NUTRIENT_OUTCOMES: Record<string, DiseaseOutcome> = {
  citrus_magnesium_inverted_v: 'care',
  citrus_iron_chlorosis: 'care',
  citrus_zinc_frenching: 'care',
  citrus_boron_gumming: 'care',
  palm_frizzle_top_mn: 'care',
  palm_potassium_speckling: 'care',
  palm_magnesium_yellow_border: 'care',
  orchid_nutrient_salt_burn: 'urgent',
  orchid_calcium_black_tip: 'care',
  tomato_yellow_shoulder_k: 'care',
  tomato_internal_white_core: 'care',
  cabbage_black_heart_ca: 'care',
  cauliflower_hollow_stem_b: 'care',
  celery_blackheart_ca: 'care',
  carrot_forked_root_nutrient: 'care',
  beet_boron_heart_rot: 'care',
  strawberry_boron_fasciated_fruit: 'care',
  rose_iron_chlorosis: 'care',
  hydrangea_ph_color_shift: 'care',
  gardenia_cold_iron_lockout: 'care',
  biuret_urea_toxicity: 'urgent',
  ammonium_toxicity: 'urgent',
  nitrate_deficiency_pale_flush: 'care',
  excess_iron_toxicity: 'care',
  excess_zinc_toxicity: 'care',
  excess_copper_toxicity: 'urgent',
  excess_calcium_lockout: 'care',
  excess_magnesium_crust: 'care',
  sulfur_excess_acidification: 'care',
  chlorine_toxicity_leaf_drop: 'urgent',
  fluoride_toxicity_dracaena: 'care',
  unbuffered_coco_coir_camg_lock: 'care',
  unwashed_coco_coir_k_salt_spike: 'urgent',
  slow_release_fertilizer_heat_dump: 'urgent',
  hydroponic_high_ec_root_burn: 'urgent',
  hydroponic_low_ec_starvation: 'care',
  hydroponic_ph_drift_upward: 'care',
  hydroponic_ph_drift_downward: 'care',
  nutrient_precipitation_cloudiness: 'care',
  foliar_spray_midday_burn: 'urgent',
  hard_water_carbonate_crust: 'care',
  epsom_salt_overuse_imbalance: 'care',
};
