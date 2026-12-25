import type { SymptomInfo } from '../../features/clinic/symptomCatalog.ts';
import type { ClinicSource, DiseaseOutcome } from '../clinicSources.ts';

const t = (vi: string, en: string, zh: string) => ({ vi, en, zh });
const s = (publisher: string, title: string, url: string): ClinicSource => ({ publisher, title, url });

const UC_SCALES = s('UC IPM', 'Scales', 'https://ipm.ucanr.edu/home-and-landscape/scales/');
const UC_MEALYBUGS = s('UC IPM', 'Mealybugs', 'https://ipm.ucanr.edu/home-and-landscape/mealybugs/');
const UC_THRIPS = s('UC IPM', 'Thrips', 'https://ipm.ucanr.edu/home-and-landscape/thrips/');
const UC_MITES = s('UC IPM', 'Spider Mites', 'https://ipm.ucanr.edu/home-and-landscape/spider-mites/');
const UC_STINK = s('UC IPM', 'Stink Bugs', 'https://ipm.ucanr.edu/home-and-landscape/stink-bugs/');
const UC_SNAILS = s('UC IPM', 'Snails and Slugs', 'https://ipm.ucanr.edu/home-and-landscape/snails-and-slugs/');
const UC_NEMATODES = s('UC IPM', 'Nematodes', 'https://ipm.ucanr.edu/home-and-landscape/nematodes/');
const UC_WEEVILS = s('UC IPM', 'Weevils', 'https://ipm.ucanr.edu/home-and-landscape/pest-notes-library/');
const UC_BORERS = s('UC IPM', 'Wood-Boring Beetles', 'https://ipm.ucanr.edu/home-and-landscape/pest-notes-library/');
const UC_CATERPILLARS = s('UC IPM', 'Leaf-Feeding Caterpillars', 'https://ipm.ucanr.edu/home-and-landscape/leaf-feeding-caterpillars/');
const UF_MANGO = s('UF/IFAS Extension', 'Mango Insect Pests', 'https://edis.ifas.ufl.edu/topic_mango_insects');
const UF_CITRUS = s('UF/IFAS Extension', 'Citrus Insect and Mite Pests', 'https://edis.ifas.ufl.edu/topic_citrus_pests');
const UF_TROPICAL = s('UF/IFAS Extension', 'Tropical Fruit Pests', 'https://edis.ifas.ufl.edu/topic_tropical_fruit_pests');
const UF_MEALY = s('UF/IFAS Extension', 'Mealybugs in Florida', 'https://edis.ifas.ufl.edu/topic_mealybugs');
const UF_SCALES = s('UF/IFAS Extension', 'Scale Insects of Ornamentals', 'https://edis.ifas.ufl.edu/topic_scale_insects');
const UF_MITES = s('UF/IFAS Extension', 'Eriophyid Mites', 'https://edis.ifas.ufl.edu/topic_eriophyid_mites');
const UF_SNAIL = s('UF/IFAS Extension', 'Giant African Land Snail', 'https://edis.ifas.ufl.edu/publication/IN904');
const UF_PALM = s('UF/IFAS Extension', 'Red Palm Weevil', 'https://edis.ifas.ufl.edu/publication/IN710');
const UF_NEMA = s('UF/IFAS Extension', 'Plant-Parasitic Nematodes', 'https://edis.ifas.ufl.edu/topic_nematodes');
const UF_LEAFFOOTED = s('UF/IFAS Extension', 'Leaffooted Bugs', 'https://edis.ifas.ufl.edu/publication/IN264');
const UF_HARLEQUIN = s('UF/IFAS Extension', 'Harlequin Bug', 'https://edis.ifas.ufl.edu/publication/IN235');
const UF_PICKLE = s('UF/IFAS Extension', 'Pickleworm', 'https://edis.ifas.ufl.edu/publication/IN332');
const UF_MELONWORM = s('UF/IFAS Extension', 'Melonworm', 'https://edis.ifas.ufl.edu/publication/IN331');
const UF_SWEETPOTATO = s('UF/IFAS Extension', 'Sweetpotato Weevil', 'https://edis.ifas.ufl.edu/publication/IN154');
const UF_FALL_ARMY = s('UF/IFAS Extension', 'Fall Armyworm', 'https://edis.ifas.ufl.edu/publication/IN255');
const UF_BEET_ARMY = s('UF/IFAS Extension', 'Beet Armyworm', 'https://edis.ifas.ufl.edu/publication/IN262');
const UF_THRIPS_PALMI = s('UF/IFAS Extension', 'Melon Thrips', 'https://edis.ifas.ufl.edu/publication/IN292');
const UF_PINK_MEALY = s('UF/IFAS Extension', 'Pink Hibiscus Mealybug', 'https://edis.ifas.ufl.edu/publication/IN316');
const UF_PAPAYA_FLY = s('UF/IFAS Extension', 'Papaya Fruit Fly', 'https://edis.ifas.ufl.edu/publication/IN279');
const UF_PAPAYA_MEALY = s('UF/IFAS Extension', 'Papaya Mealybug', 'https://edis.ifas.ufl.edu/publication/IN281');
const UF_AMBR = s('UF/IFAS Extension', 'Granulate Ambrosia Beetle', 'https://edis.ifas.ufl.edu/publication/IN821');
const UF_LONGHORN = s('UF/IFAS Extension', 'Citrus Longhorned Beetle', 'https://edis.ifas.ufl.edu/topic_invasive_beetles');
const UF_MOLE = s('UF/IFAS Extension', 'Mole Crickets', 'https://edis.ifas.ufl.edu/topic_mole_crickets');
const UMN_ONION_MAGGOT = s('University of Minnesota Extension', 'Onion maggot', 'https://extension.umn.edu/yard-and-garden-insects/onion-maggot');
const UMN_CABBAGE_MAGGOT = s('University of Minnesota Extension', 'Cabbage maggot', 'https://extension.umn.edu/yard-and-garden-insects/cabbage-maggot');
const UMN_CARROT_FLY = s('University of Minnesota Extension', 'Carrot rust fly', 'https://extension.umn.edu/yard-and-garden-insects/carrot-rust-fly');
const UMN_COLORADO = s('University of Minnesota Extension', 'Colorado potato beetle', 'https://extension.umn.edu/yard-and-garden-insects/colorado-potato-beetles');
const UMN_ASPARAGUS = s('University of Minnesota Extension', 'Asparagus beetles', 'https://extension.umn.edu/yard-and-garden-insects/asparagus-beetles');
const UMN_FOURLINED = s('University of Minnesota Extension', 'Fourlined plant bug', 'https://extension.umn.edu/yard-and-garden-insects/fourlined-plant-bug');
const UMN_BMSB = s('University of Minnesota Extension', 'Brown marmorated stink bug', 'https://extension.umn.edu/yard-and-garden-insects/brown-marmorated-stink-bug');
const UMN_ROSE_CHAFER = s('University of Minnesota Extension', 'Rose chafer', 'https://extension.umn.edu/yard-and-garden-insects/rose-chafer');
const UMN_BLISTER = s('University of Minnesota Extension', 'Blister beetles', 'https://extension.umn.edu/yard-and-garden-insects/blister-beetles');
const UMN_SLUGS = s('University of Minnesota Extension', 'Slugs in home gardens', 'https://extension.umn.edu/yard-and-garden-insects/slugs');
const NCSU_MEXICAN = s('NC State Extension', 'Mexican Bean Beetle', 'https://content.ces.ncsu.edu/mexican-bean-beetle');
const NCSU_CABBAGE_LOOPER = s('NC State Extension', 'Cabbage Looper', 'https://content.ces.ncsu.edu/cabbage-looper');
const NCSU_SOYBEAN_LOOPER = s('NC State Extension', 'Soybean Looper', 'https://content.ces.ncsu.edu/soybean-looper');
const NCSU_BUDWORM = s('NC State Extension', 'Tobacco Budworm', 'https://content.ces.ncsu.edu/tobacco-budworm');
const NCSU_FOLIAR_NEMA = s('NC State Extension', 'Foliar Nematodes', 'https://content.ces.ncsu.edu/foliar-nematodes');
const NCSU_TEA_SCALE = s('NC State Extension', 'Tea Scale', 'https://content.ces.ncsu.edu/tea-scale');
const NCSU_EUONYMUS = s('NC State Extension', 'Euonymus Scale', 'https://content.ces.ncsu.edu/euonymus-scale');
const NCSU_MAGNOLIA = s('NC State Extension', 'Magnolia Scale', 'https://content.ces.ncsu.edu/magnolia-scale');
const NCSU_SAN_JOSE = s('NC State Extension', 'San Jose Scale', 'https://content.ces.ncsu.edu/san-jose-scale');
const NCSU_SYMPHYLAN = s('NC State Extension', 'Garden Symphylan', 'https://content.ces.ncsu.edu/garden-symphylan');
const NCSU_CYST = s('NC State Extension', 'Soybean Cyst Nematode', 'https://content.ces.ncsu.edu/soybean-cyst-nematode');
const NCSU_LESION = s('NC State Extension', 'Lesion Nematodes', 'https://content.ces.ncsu.edu/lesion-nematodes');
const CLEMSON_SCALE = s('Clemson HGIC', 'Scale Insects', 'https://hgic.clemson.edu/factsheet/scale-insects/');
const CLEMSON_THRIPS = s('Clemson HGIC', 'Thrips', 'https://hgic.clemson.edu/factsheet/thrips/');
const CLEMSON_HOPPER = s('Clemson HGIC', 'Leafhoppers & Treehoppers', 'https://hgic.clemson.edu/factsheet/leafhoppers/');
const CORNELL_LEEK = s('Cornell University Extension', 'Leek Moth', 'https://nysipm.cornell.edu/agriculture/vegetables/vegetables-factsheets/leek-moth/');
const CORNELL_CRANE = s('Cornell University Extension', 'European Crane Fly', 'https://nysipm.cornell.edu/agriculture/turfgrass/turfgrass-pests/european-crane-fly/');
const CORNELL_NEMA = s('Cornell University Extension', 'Plant-Parasitic Nematodes', 'https://blogs.cornell.edu/cornellsoilhealth/soil-biology/nematodes/');
const UMD_BEAN = s('University of Maryland Extension', 'Pod Borers and Bean Pests', 'https://extension.umd.edu/resource/common-bean-pests/');
const UMD_ROOT_APHID = s('University of Maryland Extension', 'Aphids in Home Gardens', 'https://extension.umd.edu/resource/aphids-vegetables/');
const UMD_GLASS_SNAIL = s('University of Maryland Extension', 'Snails and Slugs', 'https://extension.umd.edu/resource/snails-and-slugs/');
const RHS_CELERY_FLY = s('RHS', 'Celery fly', 'https://www.rhs.org.uk/biodiversity/celery-fly');
const RHS_GLADIOLUS = s('RHS', 'Gladiolus thrips', 'https://www.rhs.org.uk/biodiversity/gladiolus-thrips');
const RHS_GLASS_SNAIL = s('RHS', 'Snails', 'https://www.rhs.org.uk/biodiversity/snails');
const RHS_LEAFHOPPER = s('RHS', 'Glasshouse leafhopper', 'https://www.rhs.org.uk/biodiversity/glasshouse-leafhopper');

export const BATCH3_PEST_SYMPTOMS: SymptomInfo[] = [
  // Group 1: Tropical Fruit Borers & Midges (10)
  { id: 'mango_tip_pinhole_sap', detail: true, label: t('Lỗ châm nhỏ đầu quả xoài chảy nhựa đỏ nâu', 'Pinhole near mango apex leaking reddish-brown sap', '芒果果顶细孔渗出红褐色汁液'), parts: ['flower_fruit'], category: 'pest' },
  { id: 'mango_seed_exit_tunnel', detail: true, label: t('Đường đục đen bên trong hạt xoài khi bổ quả', 'Blackened tunneling inside the mango stone when cut open', '切开芒果可见果核内部黑色蛀道'), parts: ['flower_fruit'], category: 'pest' },
  { id: 'mango_leaf_wart_galls', detail: true, label: t('Nốt mụn tròn cứng rải rác trên phiến lá xoài non', 'Raised circular wart galls scattered on young mango leaves', '芒果嫩叶表面散生圆形硬疣状虫瘿'), parts: ['leaf_upper', 'leaf_lower'], category: 'pest' },
  { id: 'litchi_stalk_frass_hole', detail: true, label: t('Cuống quả vải nhãn có lỗ nhỏ đùn phân nâu mịn', 'Tiny entry hole near litchi or longan fruit stalk with fine brown frass', '荔枝龙眼果蒂处有细孔及褐色虫粪'), parts: ['flower_fruit'], category: 'pest' },
  { id: 'durian_spine_web_frass', detail: true, label: t('Khe gai sầu riêng có tơ mỏng và phân nâu ẩm vón cục', 'Fine silk and damp brown frass packed between durian spines', '榴莲果刺缝隙有细丝和湿润褐色虫粪团'), parts: ['flower_fruit'], category: 'pest' },
  { id: 'jackfruit_rind_gum_hole', detail: true, label: t('Vỏ mít non có lỗ đục rỉ nhựa trắng và phân nâu', 'Bored hole in young jackfruit rind oozing milky sap and brown frass', '菠萝蜜幼果表皮蛀孔渗出白浆和褐粪'), parts: ['flower_fruit'], category: 'pest' },
  { id: 'guava_rot_exit_hole', detail: true, label: t('Quả ổi chín sớm có lỗ tròn lớn và ruột thối nâu', 'Prematurely yellowing guava with a round exit hole and rotten pulp', '早熟番石榴果面有圆羽化孔且果肉腐烂'), parts: ['flower_fruit'], category: 'pest' },
  { id: 'citrus_rind_corky_bump', detail: true, label: t('Vỏ quả có múi nổi cục sần nhỏ chứa rãnh đục dưới vỏ', 'Raised corky bumps on citrus rind hiding shallow borer tunnels', '柑橘果皮隆起木栓小包内藏浅层蛀道'), parts: ['flower_fruit'], category: 'pest' },
  { id: 'mango_shoot_hollow_wilt', detail: true, label: t('Đọt xoài non héo đen rỗng ruột có lỗ nhỏ gần nách lá', 'Young mango shoot wilts black and hollow with a small hole near the node', '芒果嫩梢萎蔫发黑空心，叶腋附近有小孔'), parts: ['new_shoot'], category: 'pest' },
  { id: 'papaya_latex_sting_ring', detail: true, label: t('Vỏ quả đu đủ non rỉ giọt nhựa trong chảy dài tại vết châm', 'Green papaya fruit oozes trails of milky latex from oviposition stings', '青木瓜果皮产卵刺孔处渗出乳白胶液泪痕'), parts: ['flower_fruit'], category: 'pest' },

  // Group 2: Vegetable Caterpillars, Leafminers & Flies (14)
  { id: 'bean_pod_web_frass', detail: true, label: t('Quả đậu bị dính tơ với hoa héo và có lỗ đục đùn phân ướt', 'Bean pods webbed to withered flowers with wet frass at bore holes', '豆荚被丝黏附枯花，蛀孔排出湿润虫粪'), parts: ['flower_fruit'], category: 'pest' },
  { id: 'eggplant_droop_frass_hole', detail: true, label: t('Ngọn cà tím gục héo đột ngột và quả có lỗ đục bít phân', 'Eggplant shoot tips droop suddenly and fruit shows frass-plugged holes', '茄子嫩梢突然垂萎，果实有虫粪堵塞蛀孔'), parts: ['new_shoot', 'flower_fruit'], category: 'pest' },
  { id: 'leek_leaf_window_streaks', detail: true, label: t('Lá tỏi tây, hành lá xuất hiện vệt trắng sọc dọc xuyên sáng', 'Pale vertical windowpane streaks mined inside leek and onion leaves', '韭葱大葱叶片出现纵向半透明潜道条纹'), parts: ['leaf_upper', 'stem_branch'], category: 'pest' },
  { id: 'onion_bulb_base_maggot', detail: true, label: t('Gốc củ hành mềm nhũn vàng lá, bên trong có giòi trắng nhỏ', 'Yellowing onion seedlings with soft rotted bases containing white maggots', '葱苗发黄茎基软腐，内部可见白色小蛆'), parts: ['root_soil', 'stem_branch'], category: 'pest' },
  { id: 'carrot_rust_tunnel_root', detail: true, label: t('Rễ cà rốt có đường rãnh ngoằn ngoèo màu nâu gỉ sắt', 'Winding rusty-brown tunnels scarring the outer carrot root', '胡萝卜肉质根表层布满铁锈色弯曲蛀道'), parts: ['root_soil'], category: 'pest' },
  { id: 'cabbage_root_sheared_maggot', detail: true, label: t('Cây cải héo trưa, nhổ lên thấy rễ tơ bị gặm cụt và có giòi trắng', 'Brassicas wilt midday with sheared feeder roots and tiny white maggots', '十字花科苗午间萎蔫，细根被咬断且有白蛆'), parts: ['root_soil'], category: 'pest' },
  { id: 'celery_blister_leaf_mine', detail: true, label: t('Lá cần tây phồng rộp mảng lớn nâu mỏng như giấy', 'Large papery brown blister mines puffing across celery leaflets', '芹菜叶片出现大块纸质褐色泡状潜叶斑'), parts: ['leaf_upper'], category: 'pest' },
  { id: 'beet_skeleton_cluster_eggs', detail: true, label: t('Ổ trứng phủ lông trắng và sâu xanh nhạt cạo xơ mặt lá non', 'Fuzzy white egg masses and pale green larvae skeletonizing young leaves', '嫩叶上有白毛卵块及啃剩叶脉的浅绿幼虫'), parts: ['leaf_lower', 'leaf_upper'], category: 'pest' },
  { id: 'cabbage_looper_arch_walk', detail: true, label: t('Sâu xanh có sọc trắng hông bò uốn lưng hình vòng cung', 'Green caterpillar with pale side stripes arching its back as it walks', '具浅色侧线的绿虫爬行时拱起背部'), parts: ['leaf_lower', 'leaf_upper'], category: 'pest' },
  { id: 'soybean_looper_silver_leaf', detail: true, label: t('Lá đậu bị gặm chừa màng mỏng lấp lánh do sâu đo xanh', 'Bean leaves stripped to silvery membranes by looping green caterpillars', '豆叶被尺蠖啃成仅剩银亮薄膜的缺口'), parts: ['leaf_lower', 'leaf_upper'], category: 'pest' },
  { id: 'budworm_clipped_petals_hole', detail: true, label: t('Nụ hoa và quả cà chua bị khoét lỗ tròn sắc nét từ bên ngoài', 'Flower buds and tomato fruits bored with clean round holes from outside', '花蕾和番茄果实被从外部蛀出整齐圆孔'), parts: ['flower_fruit'], category: 'pest' },
  { id: 'pickleworm_white_spotted_hole', detail: true, label: t('Quả dưa chuột non có lỗ nhỏ đùn phân xanh ẩm từ lõi quả', 'Young cucumber fruit bears small holes oozing moist green frass', '幼黄瓜果面有小孔并排出湿润绿色虫粪'), parts: ['flower_fruit'], category: 'pest' },
  { id: 'melonworm_striped_web_leaf', detail: true, label: t('Sâu xanh có hai sọc trắng chạy dọc lưng nhả tơ gặm mặt dưới lá dưa', 'Green larva with two white dorsal stripes webbing cucurbit leaf undersides', '背具两条白线的绿虫在瓜叶背面吐丝啃食'), parts: ['leaf_lower', 'leaf_upper'], category: 'pest' },
  { id: 'fall_armyworm_inverted_y', detail: true, label: t('Lõi đọt bắp rách nát kèm phân mùn dày, sâu có chữ Y ngược trên đầu', 'Shredded corn whorl filled with sawdust frass and larvae bearing an inverted Y head mark', '玉米心叶破烂堆满虫粪，幼虫头部有倒Y字纹'), parts: ['new_shoot', 'leaf_upper'], category: 'pest' },

  // Group 3: Soft, Armored & Wax Scales (10)
  { id: 'hemispherical_brown_dome', detail: true, label: t('Vảy nâu bóng hình vòm tròn nhẵn bám dày dọc cành dương xỉ, hoa', 'Glossy brown helmet-shaped dome scales clustered on fern and ornamental stems', '蕨类与花卉茎干密布褐色光亮半球形硬壳'), parts: ['stem_branch', 'leaf_lower'], category: 'pest' },
  { id: 'florida_wax_star_bumps', detail: true, label: t('Nốt sáp trắng hồng hình ngôi sao bám dọc gân lá và cành non', 'Pinkish-white star-shaped waxy bumps lined along twigs and midribs', '嫩枝与主脉上排布粉白色星形蜡质凸起'), parts: ['stem_branch', 'leaf_upper'], category: 'pest' },
  { id: 'red_wax_crimson_shell', detail: true, label: t('Lớp sáp đỏ sậm bóng như nến phủ trên thân và gân lá cam chanh', 'Glossy crimson-red waxy shells dotting stems and citrus leaf veins', '柑橘枝干与叶脉上附着暗红色蜡质壳'), parts: ['stem_branch', 'leaf_upper'], category: 'pest' },
  { id: 'purple_scale_mussel_shape', detail: true, label: t('Vảy nâu tím thuôn dài giống vỏ hến bám sát trên lá và quả có múi', 'Purplish-brown mussel-shaped scales encrusted tightly on citrus leaves and fruit', '柑橘叶果紧密附着紫褐色贻贝形扁壳'), parts: ['leaf_upper', 'flower_fruit'], category: 'pest' },
  { id: 'san_jose_gray_ash_crust', detail: true, label: t('Lớp vảy tròn xám như tro bám dày thành mảng quanh vỏ cành gỗ', 'Ash-gray circular scales crusting woody twigs with faint red halos underneath', '木质枝条结满灰白色圆形介壳，下方皮层微红'), parts: ['stem_branch'], category: 'pest' },
  { id: 'fern_white_speck_frond', detail: true, label: t('Mặt dưới lá dương xỉ rắc nhiều vảy trắng mảnh giống vụn dừa', 'Tiny slender white male scales dusting the undersides of fern fronds', '蕨叶背面散布形似椰蓉的细白雄性介壳'), parts: ['leaf_lower'], category: 'pest' },
  { id: 'magnolia_giant_tan_bump', detail: true, label: t('Cục vảy nâu nhạt rất lớn phủ phấn trắng bám dày trên cành mộc lan', 'Extra-large tan frosted scale bumps crowding woody magnolia branches', '木兰枝干密布覆有白粉的大型浅褐介壳'), parts: ['stem_branch'], category: 'pest' },
  { id: 'tea_scale_cottony_underside', detail: true, label: t('Mặt trên lá trà, hoa trà vàng lốm đốm, mặt dưới phủ sáp trắng rối', 'Yellow mottled camellia upper leaves with tangled white wax and brown scales below', '山茶叶面黄斑，叶背布满杂乱白蜡与褐壳'), parts: ['leaf_lower', 'leaf_upper'], category: 'pest' },
  { id: 'euonymus_yellow_speck_white', detail: true, label: t('Cành xanh phủ vảy trắng dày như tuyết kèm đốm vàng trên mặt lá', 'Snowy white male scales encrusting stems while leaves show yellow mottling', '茎干覆满雪白雄介壳且叶面出现黄色斑点'), parts: ['stem_branch', 'leaf_upper'], category: 'pest' },
  { id: 'mango_shield_flat_yellow', detail: true, label: t('Vảy dẹt hình khiên màu vàng xanh gần như trong suốt dọc gân lá xoài', 'Flat greenish-yellow shield-shaped scales hugging mango leaf midribs', '芒果叶脉旁贴生扁平黄绿色半透明盾形介壳'), parts: ['leaf_lower'], category: 'pest' },

  // Group 4: Mealybug Species (5)
  { id: 'longtailed_wax_filaments', detail: true, label: t('Rệp sáp trắng có hai sợi đuôi rất dài ở cuối thân bám nách lá', 'White mealybugs sporting two extra-long rear wax tails in leaf axils', '叶腋处白色粉蚧尾部拖着两条极长蜡丝'), parts: ['leaf_lower', 'new_shoot'], category: 'pest' },
  { id: 'pink_hibiscus_rosette_bunch', detail: true, label: t('Đọt dâm bụt xoăn cứng thành búi đặc, bóp thấy dịch hồng đỏ', 'Severely bunched hibiscus shoot tips harboring mealybugs that bleed pink when crushed', '木槿嫩梢紧缩成簇，压碎粉蚧渗出粉红汁液'), parts: ['new_shoot', 'stem_branch'], category: 'pest' },
  { id: 'pineapple_crown_base_wax', detail: true, label: t('Cụm sáp trắng bám kín gốc bẹ lá dứa làm lá héo rũ đỏ cam', 'White waxy clusters packed at pineapple leaf bases causing reddish leaf wilt', '凤梨叶鞘基部密布白蜡粉蚧，致叶片发红萎蔫'), parts: ['stem_branch', 'root_soil'], category: 'pest' },
  { id: 'papaya_dense_cotton_fruit', detail: true, label: t('Mảng sáp trắng dày như tuyết phủ kín mặt dưới lá và cuống quả đu đủ', 'Thick snow-like cottony masses covering papaya leaf undersides and fruit stems', '木瓜叶背与果柄被厚如积雪的白棉粉蚧覆盖'), parts: ['leaf_lower', 'flower_fruit'], category: 'pest' },
  { id: 'striped_glassy_wax_threads', detail: true, label: t('Rệp sáp có hai sọc đen trên lưng và nhiều sợi tơ mảnh như thủy tinh', 'Mealybugs with paired dark dorsal stripes trailing delicate glassy wax threads', '背具两条暗纹并拖出玻璃丝状蜡线的粉蚧'), parts: ['stem_branch', 'leaf_lower'], category: 'pest' },

  // Group 5: Thrips Species (6)
  { id: 'wft_petal_brown_flecks', detail: true, label: t('Cánh hoa hồng, hoa cúc sạm viền nâu và biến dạng khi nở', 'Distorted flower buds with brownish streaks along petal margins', '花蕾绽放畸形，花瓣边缘出现褐色条斑'), parts: ['flower_fruit', 'new_shoot'], category: 'pest' },
  { id: 'onion_thrips_silvery_blotch', detail: true, label: t('Lá hành có mảng bạc xám lốm đốm phân đen li ti dọc theo bẹ', 'Silvery-gray scraped streaks dotted with tiny black specks on onion blades', '葱叶出现银灰色刮痕并散布黑色小粪点'), parts: ['leaf_upper', 'stem_branch'], category: 'pest' },
  { id: 'melon_thrips_bronze_curl', detail: true, label: t('Lá non dưa bầu cong lên, mặt dưới ánh đồng và sẹo dọc gân', 'Cupped young cucurbit leaves with bronzed scarred veins underneath', '瓜类嫩叶上卷，叶背脉络呈古铜色疤痕'), parts: ['new_shoot', 'leaf_lower'], category: 'pest' },
  { id: 'banded_thrips_red_ring_leaf', detail: true, label: t('Lá cây cảnh có mảng bạc loang chấm phân đen bóng kèm bọ sọc ngang', 'Silvery indoor leaf patches speckled with glossy black dots and banded insects', '室内观叶出现银白斑与亮黑点，可见横带蓟马'), parts: ['leaf_upper', 'leaf_lower'], category: 'pest' },
  { id: 'orchid_thrips_rust_flower', detail: true, label: t('Cánh hoa lan bị viền nâu rỉ sắt và nụ lan xoăn rụng sớm', 'Orchid petals showing rusty-brown scarred edges and premature bud distortion', '兰花花瓣边缘现铁锈色疤痕，花苞畸形早落'), parts: ['flower_fruit', 'new_shoot'], category: 'pest' },
  { id: 'gladiolus_thrips_silver_spike', detail: true, label: t('Lá và nụ lay ơn vằn bạc trắng, hoa không nở được bị khô mép', 'Bleached silvery streaks on gladiolus blades with tight unopened brown-edged buds', '唐菖蒲叶片银白条纹，花苞干边无法正常绽放'), parts: ['leaf_upper', 'flower_fruit'], category: 'pest' },

  // Group 6: Plant-Feeding Mites (8)
  { id: 'carmine_red_dot_webbing', detail: true, label: t('Nhện đỏ sẫm li ti kết tơ dày trên mặt dưới lá đậu, cà tím nắng nóng', 'Tiny deep-red mites spinning dense webbing under heat-stressed leaves', '高温下叶背密布细丝网及暗红色微小红蜘蛛'), parts: ['leaf_lower', 'new_shoot'], category: 'pest' },
  { id: 'bamboo_mite_pale_window', detail: true, label: t('Mặt trên lá tre cảnh có ô chữ nhật vàng nhạt do tổ tơ trắng mặt dưới', 'Rectangular pale yellow windows on bamboo leaves above woven white silk nests', '观赏竹叶面现淡黄方格斑，叶背有白丝虫巢'), parts: ['leaf_lower', 'leaf_upper'], category: 'pest' },
  { id: 'spruce_mite_needle_bronze', detail: true, label: t('Lá kim tùng, thông lốm đốm xám đồng rồi rụng sớm từ phía trong tán', 'Conifer needles stipple bronze-gray and drop early from the inner canopy', '针叶树叶片呈古铜灰色细点并从内膛早落'), parts: ['leaf_upper', 'leaf_lower'], category: 'pest' },
  { id: 'coconut_mite_triangular_scar', detail: true, label: t('Quả dừa non nứt sẹo nâu tam giác lan rộng từ sát đài hoa', 'Expanding triangular brown russeted scars radiating from under young coconut calyx', '幼椰子果萼下方扩散出三角形褐色龟裂疤'), parts: ['flower_fruit'], category: 'pest' },
  { id: 'mango_bud_witch_broom', detail: true, label: t('Chồi non và hoa xoài chùn ngắn kết thành chùm dị dạng dày đặc', 'Shortened mango vegetative shoots and flower panicles bunched into malformed clusters', '芒果嫩梢与花序短缩簇生呈畸形丛枝'), parts: ['new_shoot', 'flower_fruit'], category: 'pest' },
  { id: 'citrus_red_mite_pale_leaf', detail: true, label: t('Lá cam chanh nhợt bạc xám mặt trên kèm nhện đỏ tía không giăng tơ', 'Dull pale stippling on upper citrus leaves with purplish-red mites and minimal webbing', '柑橘叶面褪色灰白斑点，可见紫红色无网红螨'), parts: ['leaf_upper'], category: 'pest' },
  { id: 'fig_bud_mosaic_rust', detail: true, label: t('Lá sung non xoăn nhỏ có mảng vàng nhạt do nhện chồi siêu nhỏ', 'Stunted warped young fig leaves with pale mottled patches from microscopic bud mites', '无花果嫩叶畸形缩小伴浅黄斑驳'), parts: ['new_shoot', 'leaf_upper'], category: 'pest' },
  { id: 'hibiscus_erinose_velvet_bump', detail: true, label: t('Lá dâm bụt nổi u nhăn phồng phủ lớp lông nhung dày mặt dưới', 'Puckered blistered hibiscus leaf galls lined with dense velvety felt beneath', '木槿叶片鼓起褶皱虫瘿，叶背覆厚绒毛毡'), parts: ['leaf_upper', 'leaf_lower'], category: 'pest' },

  // Group 7: True Bugs, Leafhoppers & Treehoppers (8)
  { id: 'leaffooted_hindleg_flap', detail: true, label: t('Bọ xít nâu dài có ống chân sau dẹt hình lá bám chích quả cà chua', 'Long brown bugs with flat leaf-like hind legs piercing ripening fruit', '体长褐色蝽象后腿扁宽如叶，群聚刺吸果实'), parts: ['flower_fruit'], category: 'pest' },
  { id: 'harlequin_orange_black_shield', detail: true, label: t('Bọ xít hình khiên họa tiết đen cam sặc sỡ chích héo lá cải', 'Striking black-and-orange patterned shield bugs leaving bleached blotches on brassicas', '黑橙花纹鲜艳的盾形蝽象刺吸致菜叶褪色'), parts: ['leaf_upper', 'leaf_lower'], category: 'pest' },
  { id: 'bmsb_banded_antennae_bug', detail: true, label: t('Bọ xít nâu xám có sọc trắng đen trên râu và viền bụng xen kẽ', 'Gray-brown mottled stink bugs with alternating white bands on antennae and rim', '灰褐色斑驳臭蝽，触角与腹缘具黑白相间环纹'), parts: ['flower_fruit', 'leaf_upper'], category: 'pest' },
  { id: 'citrus_coreid_green_spine', detail: true, label: t('Bọ xít xanh lớn vai nhọn chích làm quả cam rụng và chai sượng', 'Large green spined bugs causing premature drop and dry pockets inside citrus fruit', '双肩具尖刺的大型绿蝽致柑橘落果干瓣'), parts: ['flower_fruit'], category: 'pest' },
  { id: 'litchi_stink_bronze_egg', detail: true, label: t('Ổ trứng xanh xếp gọn trên lá và bọ xít nâu lớn hút nhựa cuống vải nhãn', 'Neat green egg clusters on leaves and large bronze stink bugs on litchi flower stalks', '荔枝龙眼叶背整齐绿卵块及果穗大褐色臭蝽'), parts: ['flower_fruit', 'leaf_lower'], category: 'pest' },
  { id: 'greenhouse_hopper_white_dots', detail: true, label: t('Mặt trên lá bạc hà, cà chua lấm tấm trắng nhạt do rầy xanh nhỏ nhảy', 'Fine pale stippling on herb and tomato leaves with tiny pale jumping leafhoppers', '香草与番茄叶面细白点，惊动时跳出浅色小叶蝉'), parts: ['leaf_upper', 'leaf_lower'], category: 'pest' },
  { id: 'alfalfa_hopper_stem_girdle', detail: true, label: t('Vòng thắt cứng quanh thân đậu non phía trên ngọn chuyển vàng đỏ', 'Calloused girdling ring around young legume stems with yellowing foliage above', '豆类嫩茎出现环状缢缩结痂，上部叶片黄红'), parts: ['stem_branch'], category: 'pest' },
  { id: 'fourlined_dark_round_spots', detail: true, label: t('Lá bạc hà, húng có nhiều đốm tròn sẫm màu giống giọt nước khô', 'Clusters of sunken dark round feeding spots on mint and basil leaves', '薄荷与罗勒叶面密布似干水滴的暗色圆形小斑'), parts: ['leaf_upper'], category: 'pest' },

  // Group 8: Beetles, Weevils & Borers (11)
  { id: 'colorado_striped_yellow_beetle', detail: true, label: t('Bọ cánh cứng vàng cam 10 sọc đen và ấu trùng hồng mập trên lá cà, khoai', 'Yellow-orange beetles with 10 black stripes and plump reddish larvae stripping foliage', '黄橙底十条黑线甲虫与肥硕粉红幼虫啃光茄薯叶'), parts: ['leaf_upper', 'leaf_lower'], category: 'pest' },
  { id: 'mexican_copper_spotted_lace', detail: true, label: t('Bọ rùa đồng 16 chấm đen và ấu trùng gai vàng gặm lá đậu thành lưới', 'Copper-colored 16-spotted lady beetles and spiny yellow larvae lacing bean leaves', '铜色16点瓢甲与黄色刺毛幼虫将豆叶啃成网状'), parts: ['leaf_lower', 'leaf_upper'], category: 'pest' },
  { id: 'asparagus_glossy_scarred_spear', detail: true, label: t('Bọ mảnh bóng xanh đỏ gặm sẹo nâu và đẻ trứng đen đứng trên ngọn măng tây', 'Slender metallic beetles scarring asparagus spears lined with dark upright eggs', '纤细金属色甲虫啃伤芦笋嫩茎并竖排黑色卵粒'), parts: ['new_shoot', 'stem_branch'], category: 'pest' },
  { id: 'rose_chafer_tan_skeleton', detail: true, label: t('Bọ hung nhỏ màu nâu vàng chân dài gặm nát cánh hoa hồng và lá nho', 'Slender tan long-legged beetles skeletonizing rose petals and grape leaves', '细长浅褐色长腿金龟啃食月季花瓣与葡萄叶'), parts: ['flower_fruit', 'leaf_upper'], category: 'pest' },
  { id: 'blister_beetle_elongated_strip', detail: true, label: t('Bọ thân mềm thon dài vạch đen vàng tụ tập ăn trụi lá cà chua ban ngày', 'Narrow soft-bodied striped beetles stripping tomato foliage in sudden clusters', '狭长软体条纹甲虫成群突袭啃光番茄叶片'), parts: ['leaf_upper', 'flower_fruit'], category: 'pest' },
  { id: 'sweet_potato_weevil_bore', detail: true, label: t('Củ khoai lang có lỗ tròn nhỏ đục ngoằn ngoèo và mùi đắng nồng', 'Sweet potato tubers riddled with dark crooked tunnels and a bitter smell', '红薯块根布满暗色弯曲蛀道并散发苦味'), parts: ['root_soil'], category: 'pest' },
  { id: 'mango_stem_borer_gum_ooze', detail: true, label: t('Vỏ thân cây xoài nứt chảy nhựa đen kèm mạt gỗ vụn thô dưới gốc', 'Cracked mango bark oozing dark gum with coarse woody shavings piling below', '芒果树干裂皮渗出暗色树胶，树基堆积粗木屑'), parts: ['stem_branch'], category: 'pest' },
  { id: 'citrus_longhorn_round_exit', detail: true, label: t('Thân gốc cây có múi có lỗ tròn lớn như đồng xu và mùn gỗ xoắn', 'Large coin-round exit holes and curled wood fibers at the lower citrus trunk', '柑橘树干基部有硬币大圆羽化孔及卷曲木屑'), parts: ['stem_branch'], category: 'pest' },
  { id: 'fig_borer_branch_frass', detail: true, label: t('Cành sung si gãy ngang, ruột rỗng đầy phân mùn gỗ nén chặt', 'Weakened fig branches snapping off to reveal tunnels packed with compressed wood frass', '无花果枝条易折断，内部蛀道塞满压实木屑'), parts: ['stem_branch'], category: 'pest' },
  { id: 'palm_weevil_crown_collapse', detail: true, label: t('Tàu lá dừa non vàng sụp nghiêng và phát ra tiếng nhai rào rào ở đỉnh', 'Collapsing yellowed palm crown fronds with oozing fermented sap and chewing sounds', '棕榈树冠嫩叶发黄塌陷，渗出发酵汁液并有啃咬声'), parts: ['new_shoot', 'stem_branch'], category: 'pest' },
  { id: 'ambrosia_toothpick_frass', detail: true, label: t('Lỗ ghim nhỏ trên thân cành đùn ra sợi mùn gỗ nén dài như tăm', 'Pinhead trunk holes extruding tight toothpick-like noodles of sawdust', '树干针孔挤出如牙签般紧实的木屑长条'), parts: ['stem_branch'], category: 'pest' },

  // Group 9: Snails & Slugs (3)
  { id: 'giant_snail_conical_shell', detail: true, label: t('Ốc sên vỏ xoắn nón nâu sọc rất lớn ăn trụi lá và mầm đêm mưa', 'Large conical brown-striped land snails stripping foliage on rainy nights', '雨夜出没的大型褐色条纹圆锥壳陆生蜗牛'), parts: ['leaf_upper', 'new_shoot'], category: 'pest' },
  { id: 'amber_snail_thin_shell', detail: true, label: t('Ốc nhỏ vỏ mỏng trong màu hổ phách bám mặt dưới lá ẩm ướt', 'Small translucent amber-shelled snails resting on damp leaf undersides', '潮湿叶背停栖的薄壳半透明琥珀色小蜗牛'), parts: ['leaf_lower', 'stem_branch'], category: 'pest' },
  { id: 'gray_slug_shred_ragged', detail: true, label: t('Sên trần xám đốm nâu để lại vệt nhớt bạc quanh rau mầm và dâu tây', 'Mottled gray shell-less slugs leaving silvery trails across seedlings and berries', '无壳灰斑蛞蝓在幼苗与草莓周围留下银亮黏液'), parts: ['leaf_upper', 'flower_fruit'], category: 'pest' },

  // Group 10: Soil Pests (4)
  { id: 'symphylan_root_hair_bare', detail: true, label: t('Rễ tơ bị gặm trơ trụi, xới đất ẩm thấy con trắng nhỏ chạy rất nhanh', 'Stripped feeder roots with tiny fast-scuttling white centipede-like pests in damp soil', '细根被啃光，潮湿土中可见疾跑的白色多足小虫'), parts: ['root_soil'], category: 'pest' },
  { id: 'mole_cricket_soil_tunnel', detail: true, label: t('Đất mặt luống nổi gờ rãnh ngoằn ngoèo và cây con bị cắt ngang gốc', 'Raised surface soil tunnels with young seedlings severed right at the soil line', '土表隆起弯曲隧道，幼苗在近土面处被咬断'), parts: ['root_soil', 'stem_branch'], category: 'pest' },
  { id: 'root_aphid_ant_mound', detail: true, label: t('Cây rau héo dù đất ẩm, nhổ lên thấy rệp xám trắng bọc sáp quanh rễ', 'Stunted plants with gray-white waxy aphids clustered on roots tended by ants', '植株萎蔫，拔起可见根部附着蚂蚁照看的灰白蜡蚜'), parts: ['root_soil'], category: 'pest' },
  { id: 'leatherjacket_gray_tub', detail: true, label: t('Ấu trùng da dai xám nâu không chân cuộn tròn dưới cổ rễ làm héo cỏ rau', 'Tough legless gray-brown grubs curled beneath crowns severing stems at dusk', '根颈下蜷缩无足灰褐色革质幼虫，黄昏啃断幼茎'), parts: ['root_soil', 'stem_branch'], category: 'pest' },

  // Group 11: Plant-Parasitic Nematodes (7)
  { id: 'foliar_nema_vein_wedge', detail: true, label: t('Mảng nâu tam giác sắc nét bị giới hạn bởi gân lá khi trời ẩm ướt', 'Sharp angular brown leaf wedges strictly bounded by major veins in damp conditions', '潮湿时叶片出现严格受叶脉界定的三角形褐斑'), parts: ['leaf_upper', 'leaf_lower'], category: 'pest' },
  { id: 'burrowing_nema_black_cortex', detail: true, label: t('Vỏ rễ chuối, hồ tiêu thâm đen lở loét sâu làm cây dễ bật gốc', 'Deep reddish-black sunken lesions rotting banana and pepper roots until plants topple', '香蕉胡椒根部现深黑红凹陷烂斑，植株极易倒伏'), parts: ['root_soil'], category: 'pest' },
  { id: 'lesion_nema_red_streaks', detail: true, label: t('Các vệt sẹo nâu đỏ ngắn dọc theo rễ con không tạo cục u tròn', 'Short reddish-brown necrotic streaks along feeder roots without rounded galls', '须根表面散布短条红褐色坏死斑而无圆形根瘤'), parts: ['root_soil'], category: 'pest' },
  { id: 'cyst_nema_lemon_pearls', detail: true, label: t('Hạt trắng hoặc vàng chanh li ti như đầu ghim bám chặt trên rễ đậu', 'Tiny white or lemon-shaped golden cysts firmly attached along legume roots', '豆类根系紧附针头大小的白色或柠檬形金黄胞囊'), parts: ['root_soil'], category: 'pest' },
  { id: 'dagger_nema_stubby_tip', detail: true, label: t('Đầu rễ non sưng nhẹ uốn cong màu nâu sẫm làm cây còi cọc kéo dài', 'Slightly swollen darkened curved root tips causing chronic slow stunting', '嫩根尖轻微膨大变褐弯曲，致植株长期矮化'), parts: ['root_soil'], category: 'pest' },
  { id: 'ring_nema_poor_vigor', detail: true, label: t('Rễ tơ ngắn ít nhánh và cây rụng lá sớm không rõ ổ nấm mốc', 'Sparse shortened feeder roots with early leaf drop and no visible fungal rot', '须根短少分枝稀，叶片早落且无明显霉烂'), parts: ['root_soil'], category: 'pest' },
  { id: 'stubby_root_short_brush', detail: true, label: t('Hệ rễ chùn ngắn cụt ngủn thành chùm rễ chổi, đầu rễ sậm màu', 'Blunt abbreviated brush-like root system with darkened stubby growing tips', '根系短秃簇生呈扫帚状，根尖颜色暗沉'), parts: ['root_soil'], category: 'pest' },
];

export const BATCH3_PEST_SOURCES: Record<string, ClinicSource[]> = {
  // Group 1
  mango_fruit_borer: [UF_MANGO, UF_TROPICAL],
  mango_seed_weevil: [UF_MANGO, UF_TROPICAL],
  mango_leaf_gall_midge: [UF_MANGO, UF_TROPICAL],
  litchi_fruit_borer: [UF_TROPICAL, UC_CATERPILLARS],
  durian_fruit_borer: [UF_TROPICAL, UC_CATERPILLARS],
  jackfruit_fruit_borer: [UF_TROPICAL, UC_CATERPILLARS],
  guava_fruit_borer: [UF_TROPICAL, UC_CATERPILLARS],
  citrus_rind_borer: [UF_CITRUS, UC_CATERPILLARS],
  mango_shoot_borer: [UF_MANGO, UF_TROPICAL],
  papaya_fruit_fly: [UF_PAPAYA_FLY, UF_TROPICAL],
  // Group 2
  bean_pod_borer: [UMD_BEAN, UC_CATERPILLARS],
  eggplant_shoot_fruit_borer: [UF_TROPICAL, UC_CATERPILLARS],
  leek_moth: [CORNELL_LEEK],
  onion_maggot: [UMN_ONION_MAGGOT],
  carrot_rust_fly: [UMN_CARROT_FLY],
  cabbage_maggot: [UMN_CABBAGE_MAGGOT],
  celery_leafminer: [RHS_CELERY_FLY],
  beet_armyworm: [UF_BEET_ARMY, UC_CATERPILLARS],
  cabbage_looper: [NCSU_CABBAGE_LOOPER],
  soybean_looper: [NCSU_SOYBEAN_LOOPER],
  tobacco_budworm: [NCSU_BUDWORM],
  pickleworm: [UF_PICKLE],
  melonworm: [UF_MELONWORM],
  fall_armyworm: [UF_FALL_ARMY],
  // Group 3
  hemispherical_scale: [UC_SCALES, UF_SCALES],
  florida_wax_scale: [UF_SCALES, CLEMSON_SCALE],
  red_wax_scale: [UF_SCALES, UF_CITRUS],
  purple_scale: [UF_CITRUS, UC_SCALES],
  san_jose_scale: [NCSU_SAN_JOSE, UC_SCALES],
  fern_scale: [UF_SCALES, CLEMSON_SCALE],
  magnolia_scale: [NCSU_MAGNOLIA, CLEMSON_SCALE],
  tea_scale: [NCSU_TEA_SCALE, CLEMSON_SCALE],
  euonymus_scale: [NCSU_EUONYMUS, CLEMSON_SCALE],
  mango_shield_scale: [UF_MANGO, UF_SCALES],
  // Group 4
  longtailed_mealybug: [UC_MEALYBUGS, UF_MEALY],
  pink_hibiscus_mealybug: [UF_PINK_MEALY, UC_MEALYBUGS],
  pineapple_mealybug: [UF_MEALY, UC_MEALYBUGS],
  papaya_mealybug: [UF_PAPAYA_MEALY, UF_MEALY],
  striped_mealybug: [UF_MEALY, UC_MEALYBUGS],
  // Group 5
  western_flower_thrips: [UC_THRIPS, CLEMSON_THRIPS],
  onion_thrips: [UC_THRIPS, CLEMSON_THRIPS],
  melon_thrips: [UF_THRIPS_PALMI, UC_THRIPS],
  banded_greenhouse_thrips: [UC_THRIPS, CLEMSON_THRIPS],
  orchid_thrips: [UC_THRIPS, CLEMSON_THRIPS],
  gladiolus_thrips: [RHS_GLADIOLUS, UC_THRIPS],
  // Group 6
  carmine_spider_mite: [UC_MITES],
  bamboo_spider_mite: [UC_MITES],
  spruce_spider_mite: [UC_MITES],
  coconut_eriophyid_mite: [UF_MITES, UF_TROPICAL],
  mango_bud_mite: [UF_MANGO, UF_MITES],
  citrus_red_mite: [UF_CITRUS, UC_MITES],
  fig_bud_mite: [UF_MITES, UC_MITES],
  hibiscus_erinose_mite: [UF_MITES, UC_MITES],
  // Group 7
  leaffooted_bug: [UF_LEAFFOOTED, UC_STINK],
  harlequin_bug: [UF_HARLEQUIN, UC_STINK],
  brown_marmorated_stink_bug: [UMN_BMSB, UC_STINK],
  citrus_coreid_bug: [UF_CITRUS, UC_STINK],
  litchi_stink_bug: [UF_TROPICAL, UC_STINK],
  greenhouse_leafhopper: [RHS_LEAFHOPPER, CLEMSON_HOPPER],
  three_cornered_alfalfa_hopper: [CLEMSON_HOPPER, UC_STINK],
  fourlined_plant_bug: [UMN_FOURLINED],
  // Group 8
  colorado_potato_beetle: [UMN_COLORADO],
  mexican_bean_beetle: [NCSU_MEXICAN],
  asparagus_beetle: [UMN_ASPARAGUS],
  rose_chafer: [UMN_ROSE_CHAFER],
  blister_beetle: [UMN_BLISTER],
  sweet_potato_weevil: [UF_SWEETPOTATO, UC_WEEVILS],
  mango_stem_borer: [UF_MANGO, UC_BORERS],
  citrus_longhorn_beetle: [UF_LONGHORN, UC_BORERS],
  fig_borer_beetle: [UC_BORERS, UF_LONGHORN],
  red_palm_weevil: [UF_PALM, UC_WEEVILS],
  granulate_ambrosia_beetle: [UF_AMBR, UC_BORERS],
  // Group 9
  giant_african_snail: [UF_SNAIL, UC_SNAILS],
  amber_glass_snail: [RHS_GLASS_SNAIL, UMD_GLASS_SNAIL],
  gray_garden_slug: [UMN_SLUGS, UC_SNAILS],
  // Group 10
  garden_symphylan: [NCSU_SYMPHYLAN],
  mole_cricket: [UF_MOLE],
  root_aphid: [UMD_ROOT_APHID],
  crane_fly_leatherjacket: [CORNELL_CRANE],
  // Group 11
  foliar_nematode: [NCSU_FOLIAR_NEMA, UF_NEMA],
  burrowing_nematode: [UF_NEMA, UC_NEMATODES],
  lesion_nematode: [NCSU_LESION, CORNELL_NEMA],
  cyst_nematode: [NCSU_CYST, UF_NEMA],
  dagger_nematode: [CORNELL_NEMA, UC_NEMATODES],
  ring_nematode: [UF_NEMA, UC_NEMATODES],
  stubby_root_nematode: [UF_NEMA, UC_NEMATODES],
};

export const BATCH3_PEST_OUTCOMES: Record<string, DiseaseOutcome> = {
  // Minor pests
  mango_leaf_gall_midge: 'minor',
  amber_glass_snail: 'minor',
  fourlined_plant_bug: 'minor',
  celery_leafminer: 'minor',
  // Urgent pests (fast trunk/crown/bulb damage)
  red_palm_weevil: 'urgent',
  citrus_longhorn_beetle: 'urgent',
  mango_stem_borer: 'urgent',
  granulate_ambrosia_beetle: 'urgent',
  fall_armyworm: 'urgent',
  giant_african_snail: 'urgent',
  sweet_potato_weevil: 'urgent',
  pink_hibiscus_mealybug: 'urgent',
  // Remove (plant-parasitic nematodes rarely cured in containers)
  foliar_nematode: 'remove',
  burrowing_nematode: 'remove',
  lesion_nematode: 'remove',
  cyst_nematode: 'remove',
  dagger_nematode: 'remove',
  ring_nematode: 'remove',
  stubby_root_nematode: 'remove',
};
