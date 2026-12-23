import type { L10n } from '../../data/cropCalendar.ts';
import type { AffectedPart, DiseaseCategory, GrowingSpace, SunlightLevel, WateringHabit, ClinicRegion } from './types.ts';

const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });

export interface SymptomInfo {
  id: string;
  label: L10n;
  parts: AffectedPart[];
  category: DiseaseCategory;
  /** Dấu hiệu tinh, không hiện trong lưới chọn mà chỉ dùng để hỏi thêm */
  detail?: boolean;
  /** Cách kiểm tra, hiện dưới câu hỏi thêm */
  how?: L10n;
}

const LEAF: AffectedPart[] = ['leaf_upper', 'leaf_lower'];

export const SYMPTOMS: SymptomInfo[] = [
  { id: 'white_cotton', label: t('Bông sáp trắng ở nách lá, thân', 'White cottony tufts on stems', '叶腋和茎上有白色棉絮'), parts: ['leaf_lower', 'new_shoot', 'stem_branch'], category: 'pest' },
  { id: 'white_powder', label: t('Lớp bột trắng trên mặt lá', 'White powder on the leaf', '叶面有白色粉末'), parts: ['leaf_upper', 'new_shoot', 'flower_fruit'], category: 'fungal', how: t('Quệt ngón tay lên lá, bột dính ra tay.', 'Rub the leaf: the powder comes off on your finger.', '用手指擦叶面，粉末会沾在手上。') },
  { id: 'brown_spots_halo', label: t('Đốm nâu, đen có viền vàng', 'Brown or black spots with a yellow ring', '褐黑斑带黄色晕圈'), parts: LEAF, category: 'fungal' },
  { id: 'rust_pustules', label: t('Mụn bột màu cam dưới lá', 'Orange powdery dots under the leaf', '叶背有橙色粉状小疱'), parts: ['leaf_lower'], category: 'fungal', how: t('Quệt mặt dưới lá, tay dính bột cam.', 'Rub the underside: orange dust comes off.', '擦拭叶背，手上会沾橙色粉末。') },
  { id: 'stippled_yellow', label: t('Lấm tấm chấm vàng li ti', 'Fine yellow speckling', '细密黄色小点'), parts: LEAF, category: 'pest', how: t('Gõ lá trên tờ giấy trắng xem có chấm nhỏ bò ra không.', 'Tap the leaf over white paper and look for tiny moving dots.', '在白纸上轻敲叶片，看有无移动的小点。') },
  { id: 'fine_webbing', label: t('Tơ mỏng ở nách lá, mặt dưới lá', 'Fine webbing under leaves', '叶背或叶腋有细丝网'), parts: ['leaf_lower', 'new_shoot'], category: 'pest' },
  { id: 'curled_shoot', label: t('Đọt non xoăn, biến dạng', 'Curled, distorted new growth', '嫩梢卷曲变形'), parts: ['new_shoot'], category: 'pest' },
  { id: 'silvery_scars', label: t('Vệt sẹo màu bạc trên lá, cánh hoa', 'Silvery scars on leaves or petals', '叶片或花瓣有银色疤痕'), parts: ['new_shoot', 'leaf_upper', 'flower_fruit'], category: 'pest' },
  { id: 'sticky_ants', label: t('Lá dính nhớp, có kiến bò', 'Sticky leaves with ants', '叶片发黏且有蚂蚁'), parts: ['leaf_upper', 'leaf_lower', 'new_shoot', 'stem_branch'], category: 'pest' },
  { id: 'black_soot', label: t('Lớp đen như bồ hóng phủ lá', 'Black sooty film on leaves', '叶面覆盖黑色煤污'), parts: ['leaf_upper', 'stem_branch'], category: 'fungal', how: t('Lau bằng khăn ướt thì lớp đen trôi ra.', 'It wipes off with a damp cloth.', '用湿布可以擦掉。') },
  { id: 'small_bugs', label: t('Bọ trắng nhỏ bay ra khi rung lá', 'Tiny white flies when shaken', '摇动时飞出白色小虫'), parts: ['leaf_lower', 'new_shoot'], category: 'pest' },
  { id: 'crusty_bumps', label: t('Nốt vảy nâu bám trên thân, gân lá', 'Brown scaly bumps on stems or veins', '茎或叶脉上有褐色硬壳'), parts: ['stem_branch', 'leaf_lower'], category: 'pest' },
  { id: 'leaf_tunnels', label: t('Đường trắng ngoằn ngoèo trong lá', 'Winding white trails in the leaf', '叶内有弯曲白色隧道'), parts: ['leaf_upper', 'new_shoot'], category: 'pest' },
  { id: 'chewed_holes', label: t('Lá bị ăn thủng lỗ, khuyết mép', 'Chewed holes or missing edges', '叶片被啃出孔洞或缺口'), parts: ['leaf_upper', 'leaf_lower', 'new_shoot', 'flower_fruit'], category: 'pest' },
  { id: 'yellow_spots', label: t('Lá loang lổ xanh vàng', 'Mottled green and yellow leaves', '叶片黄绿斑驳'), parts: ['leaf_upper', 'new_shoot'], category: 'bacterial_viral' },
  { id: 'blotchy_asymmetric', label: t('Hai nửa lá loang vàng khác nhau', 'Leaf halves yellow differently', '左右两半黄化不同'), parts: ['leaf_upper'], category: 'bacterial_viral', how: t('Vẽ hai vòng tròn đối xứng qua gân chính rồi so sánh.', 'Draw matching circles on both sides of the midrib and compare.', '在主脉两侧对称位置画圈比较。') },
  { id: 'green_veins_yellow_leaf', label: t('Lá vàng nhưng gân vẫn xanh', 'Yellow leaf, green veins', '叶黄而叶脉仍绿'), parts: ['leaf_upper', 'new_shoot'], category: 'nutrient' },
  { id: 'yellow_lower_leaves', label: t('Lá già bên dưới vàng và rụng', 'Older lower leaves yellow and drop', '下部老叶发黄脱落'), parts: ['leaf_upper', 'leaf_lower'], category: 'nutrient' },
  { id: 'leaf_scorch_margin', label: t('Mép lá, đầu lá khô cháy', 'Dry, burnt leaf edges or tips', '叶缘叶尖焦枯'), parts: ['leaf_upper'], category: 'environmental' },
  { id: 'bleached_patches', label: t('Mảng bạc trắng phía hướng nắng', 'Bleached patches facing the sun', '向阳面有白色斑块'), parts: ['leaf_upper', 'flower_fruit'], category: 'environmental' },
  { id: 'wilted_wet', label: t('Cây héo dù đất còn ẩm', 'Wilting although the soil is moist', '土壤湿润但植株萎蔫'), parts: ['root_soil', 'stem_branch', 'leaf_upper'], category: 'fungal' },
  { id: 'dry_light_pot', label: t('Đất khô sâu, chậu nhẹ bẫng', 'Dry soil, very light pot', '土壤干透、花盆很轻'), parts: ['root_soil', 'leaf_upper'], category: 'environmental', how: t('Chọc ngón tay sâu 2 đến 3cm rồi nhấc thử chậu.', 'Push a finger 2 to 3cm deep, then lift the pot.', '手指探入 2 至 3 厘米，再端起花盆试重。') },
  { id: 'stem_black_rot', label: t('Gốc thân thâm đen, mềm nhũn', 'Black, mushy stem base', '茎基部发黑软烂'), parts: ['stem_branch', 'root_soil'], category: 'fungal' },
  { id: 'root_galls', label: t('Rễ nổi cục u, gỡ không ra', 'Lumps on roots that do not rub off', '根上有搓不掉的瘤'), parts: ['root_soil'], category: 'pest', how: t('Nhấc bầu, rửa nhẹ rễ rồi thử gỡ cục u.', 'Lift the plant, rinse the roots and try to rub a lump off.', '取出根团冲洗，试着搓掉瘤状物。') },
  { id: 'leggy_weak', label: t('Thân vươn dài, yếu, lá thưa', 'Long weak stems, sparse leaves', '茎徒长细弱、叶稀'), parts: ['stem_branch', 'new_shoot'], category: 'environmental' },
  { id: 'flower_drop', label: t('Rụng hoa, rụng nụ, quả non', 'Flowers, buds or young fruit drop', '落花、落蕾、落幼果'), parts: ['flower_fruit'], category: 'pest' },
  { id: 'blossom_end_rot', label: t('Đáy quả thâm đen, khô dai', 'Dark leathery patch at the fruit base', '果底有黑色革质斑'), parts: ['flower_fruit'], category: 'nutrient' },
  { id: 'fruit_rot_puncture', label: t('Quả có vết châm, bên trong thối hoặc có dòi', 'Punctured fruit, rotten or maggoty inside', '果实有刺孔，内部腐烂或有蛆'), parts: ['flower_fruit'], category: 'pest' },

  { id: 'soft_clusters', detail: true, label: t('Cụm rệp mềm màu xanh, đen hoặc vàng ở ngọn', 'Clusters of soft green, black or yellow insects on tips', '嫩梢有成群绿、黑或黄色软体小虫'), parts: ['new_shoot'], category: 'pest' },
  { id: 'soil_flies', detail: true, label: t('Ruồi đen nhỏ bay sát mặt đất chậu', 'Small black flies hovering over the soil', '盆土表面有黑色小飞虫'), parts: ['root_soil'], category: 'pest', how: t('Tưới nhẹ hoặc gõ thành chậu, ruồi sẽ bay lên.', 'Water lightly or tap the pot and they fly up.', '轻浇水或敲盆壁，小虫会飞起。') },
  { id: 'sour_roots', detail: true, label: t('Rễ nâu đen, tuột vỏ, mùi chua', 'Brown roots that slip their skin and smell sour', '根褐黑、脱皮、有酸臭味'), parts: ['root_soil'], category: 'fungal', how: t('Nghiêng chậu nhấc bầu đất ra xem. Rễ khỏe thì trắng và chắc.', 'Tip the plant out and look. Healthy roots are pale and firm.', '倒出根团查看，健康的根浅色且结实。') },
  { id: 'sunken_ring_spots', detail: true, label: t('Đốm tròn lõm xuống, có vòng đồng tâm', 'Sunken round spots with rings', '圆形凹陷斑，带同心环纹'), parts: ['leaf_upper', 'flower_fruit'], category: 'fungal' },
  { id: 'angular_grey_fuzz', detail: true, label: t('Mảng vàng góc cạnh theo gân, mặt dưới có mốc xám', 'Angular yellow patches with grey fuzz beneath', '沿叶脉的多角黄斑，叶背有灰霉'), parts: LEAF, category: 'fungal', how: t('Lật mặt dưới lá vào sáng sớm, lúc này mốc dễ thấy nhất.', 'Look under the leaf early in the morning, when it shows best.', '清晨翻看叶背，此时霉层最明显。') },
  { id: 'seedling_collapse', detail: true, label: t('Cây con ngã rạp, gốc thắt nhỏ lại', 'Seedlings topple with a pinched base', '幼苗倒伏，茎基缢缩'), parts: ['stem_branch', 'root_soil'], category: 'fungal' },
  { id: 'green_wilt', detail: true, label: t('Cả cây héo đột ngột khi lá còn xanh', 'Whole plant collapses while leaves are still green', '叶仍绿时整株突然萎蔫'), parts: ['stem_branch', 'root_soil'], category: 'bacterial_viral', how: t('Cắt một đoạn thân, treo trong ly nước 3 đến 5 phút. Có sợi trắng đục chảy ra là dấu hiệu nghi ngờ.', 'Hang a cut stem in a glass of water for 3 to 5 minutes. Milky threads streaming out are suspicious.', '剪一段茎悬于水杯中 3 至 5 分钟，流出乳白丝状物则可疑。') },
  { id: 'water_soaked_spots', detail: true, label: t('Đốm trong mờ như thấm dầu', 'Spots that look greasy or water-soaked', '斑点呈油渍或水渍状'), parts: LEAF, category: 'bacterial_viral', how: t('Đưa lá ra trước ánh sáng để nhìn viền đốm.', 'Hold the leaf up to the light and check the spot edges.', '对着光观察斑点边缘。') },
  { id: 'stunted_top', detail: true, label: t('Ngọn chùn thành búi, cây lùn hẳn', 'Bunched top, clearly stunted plant', '顶部簇生，植株明显矮化'), parts: ['new_shoot'], category: 'bacterial_viral' },
  { id: 'even_yellow_old', detail: true, label: t('Lá già vàng đều, cả gân cũng vàng', 'Old leaves evenly yellow, veins included', '老叶均匀变黄，叶脉也黄'), parts: ['leaf_upper'], category: 'nutrient' },
  { id: 'symmetric_yellow', detail: true, label: t('Hai nửa lá vàng đều nhau qua gân chính', 'Both halves of the leaf yellow alike', '主脉两侧黄化一致'), parts: ['leaf_upper'], category: 'nutrient' },
  { id: 'old_leaf_edge_burn', detail: true, label: t('Chỉ lá già cháy mép, lá non bình thường', 'Only old leaves have burnt edges', '仅老叶叶缘焦枯，新叶正常'), parts: ['leaf_upper'], category: 'nutrient' },
  { id: 'salt_crust', detail: true, label: t('Mặt đất có váng trắng hoặc vừa bón phân vài ngày trước', 'White crust on the soil, or fed within the last few days', '土表有白色盐霜，或几天内刚施肥'), parts: ['root_soil'], category: 'environmental' },
  { id: 'cupped_down', detail: true, label: t('Lá non cụp xuống, mặt dưới bóng màu đồng', 'Young leaves cup down, bronzed underneath', '嫩叶下卷，叶背呈古铜色光泽'), parts: ['new_shoot'], category: 'pest' },
  { id: 'slime_trail', detail: true, label: t('Vệt nhớt khô óng ánh trên lá, thành chậu', 'Dried silvery slime trails', '叶面或盆壁有银亮黏液痕迹'), parts: ['leaf_upper'], category: 'pest', how: t('Soi đèn lúc 20 đến 22 giờ hoặc xem đáy chậu buổi sáng.', 'Check by torchlight around 8 to 10 pm, or under the pot in the morning.', '晚上 8 至 10 点用手电查看，或早晨检查盆底。') },
  { id: 'droppings', detail: true, label: t('Hạt phân nhỏ xanh đen trên lá', 'Small dark green droppings on leaves', '叶上有墨绿色小粪粒'), parts: ['leaf_upper'], category: 'pest' },
  { id: 'feathery_spots', detail: true, label: t('Đốm đen tròn, viền tua như lông trên lá hồng', 'Round black spots with feathery edges on rose leaves', '玫瑰叶上有边缘羽状的圆黑斑'), parts: ['leaf_upper'], category: 'fungal' },
  { id: 'fast_soft_rot', detail: true, label: t('Vết nhũn lan lên thân chỉ trong vài ngày', 'Soft rot climbing the stem within days', '软腐在几天内沿茎上升'), parts: ['stem_branch'], category: 'fungal' },
  { id: 'corky_bumps', detail: true, label: t('Nốt sần dính liền vào lá, không cạy ra được', 'Bumps that are part of the leaf and will not scrape off', '疙瘩与叶片连为一体，刮不掉'), parts: ['leaf_lower'], category: 'environmental', how: t('Dùng móng tay cạy nhẹ. Rệp vảy thì bong ra, còn nốt sần thì không.', 'Scrape gently with a nail. Scale insects lift off, corky bumps do not.', '用指甲轻刮，介壳虫会脱落，木栓疙瘩不会。') },
];

export const SYMPTOM_BY_ID: Record<string, SymptomInfo> = Object.fromEntries(SYMPTOMS.map((s) => [s.id, s]));

export const PART_OPTIONS: { id: AffectedPart; label: L10n }[] = [
  { id: 'new_shoot', label: t('Đọt non', 'New shoots', '嫩梢') },
  { id: 'flower_fruit', label: t('Hoa, quả', 'Flowers, fruit', '花与果') },
  { id: 'leaf_upper', label: t('Mặt trên lá', 'Top of leaves', '叶面') },
  { id: 'leaf_lower', label: t('Mặt dưới lá', 'Underside of leaves', '叶背') },
  { id: 'stem_branch', label: t('Thân, cành', 'Stems, branches', '茎与枝') },
  { id: 'root_soil', label: t('Gốc rễ, đất', 'Roots, soil', '根与土') },
];

type Option<T> = { value: T; label: L10n };
const UNSURE = t('Chưa rõ', 'Not sure', '不确定');

export const WATERING: Option<WateringHabit>[] = [
  { value: 'daily_heavy', label: t('Đẫm mỗi ngày', 'Heavy, daily', '每天浇透') },
  { value: 'moderate', label: t('Khi đất khô mặt', 'When the top dries', '表土干时') },
  { value: 'dry', label: t('Hay quên tưới', 'Often forgotten', '常忘浇水') },
  { value: 'unknown', label: UNSURE },
];
export const SUNLIGHT: Option<SunlightLevel>[] = [
  { value: 'harsh_sun', label: t('Nắng gắt trưa chiều', 'Hot afternoon sun', '午后强光') },
  { value: 'moderate', label: t('Nắng sáng', 'Morning sun', '早晨阳光') },
  { value: 'low_light', label: t('Ít nắng', 'Little sun', '光照不足') },
  { value: 'unknown', label: UNSURE },
];
export const SPACE: Option<GrowingSpace>[] = [
  { value: 'balcony', label: t('Ban công', 'Balcony', '阳台') },
  { value: 'rooftop', label: t('Sân thượng', 'Rooftop', '屋顶') },
  { value: 'indoor', label: t('Trong nhà', 'Indoors', '室内') },
  { value: 'garden', label: t('Vườn đất', 'Ground garden', '地栽') },
];
export const REGION: Option<ClinicRegion>[] = [
  { value: 'north', label: t('Miền Bắc', 'North', '北部') },
  { value: 'central', label: t('Miền Trung', 'Central', '中部') },
  { value: 'south', label: t('Miền Nam', 'South', '南部') },
];
export const CATEGORY_LABEL: Record<DiseaseCategory, L10n> = {
  pest: t('Sâu, rệp, côn trùng', 'Pests', '害虫'),
  fungal: t('Nấm bệnh', 'Fungal diseases', '真菌病害'),
  bacterial_viral: t('Vi khuẩn, virus', 'Bacteria and viruses', '细菌与病毒'),
  nutrient: t('Thiếu chất', 'Nutrient problems', '营养问题'),
  environmental: t('Nước, nắng, chăm sóc', 'Water, sun and care', '水分、光照与养护'),
};
