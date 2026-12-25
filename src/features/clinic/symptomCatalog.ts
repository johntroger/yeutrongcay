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

  // --- 65 dấu hiệu tinh cho bộ hồ sơ mở rộng (100 bệnh) ---
  { id: 'russeted_citrus_skin', detail: true, label: t('Vỏ quả có múi sạm nâu sần như da lư', 'Citrus rind russeted bronze like sharkskin', '柑橘果皮呈古铜色粗糙锈斑'), parts: ['flower_fruit'], category: 'pest' },
  { id: 'bird_droppings_larva', detail: true, label: t('Sâu non giống phân chim trên lá non họ cam chanh', 'Bird-dropping-like larvae on young citrus leaves', '柑橘嫩叶上有酷似鸟粪的幼虫'), parts: ['new_shoot'], category: 'pest' },
  { id: 'hopperburn_wedge_tip', detail: true, label: t('Chóp lá cháy nâu hình chữ V ngược, có rầy xanh bật nhảy', 'V-shaped brown tip burn with tiny green hopping bugs', '叶尖呈倒V形焦枯，可见跳动绿小叶蝉'), parts: ['leaf_lower', 'new_shoot'], category: 'pest' },
  { id: 'stink_bug_dimples', detail: true, label: t('Quả có vết lõm cứng, mô xốp trắng dưới vỏ kèm bọ hình khiên', 'Cloudy corky dimples on fruit with shield-shaped bugs', '果实有木栓化凹斑，可见盾形蝽象'), parts: ['flower_fruit'], category: 'pest' },
  { id: 'sawdust_frass_hole', detail: true, label: t('Lỗ đục gần gốc dây bầu bí đùn mùn vàng ẩm giống mùn cưa', 'Base vine hole pushing out moist yellow sawdust-like frass', '瓜藤基部蛀孔排出湿润黄锯末状虫粪'), parts: ['stem_branch'], category: 'pest' },
  { id: 'striped_yellow_beetle', detail: true, label: t('Bọ cánh cứng nhỏ màu vàng sọc hoặc chấm đen trong hoa, lá dưa', 'Small yellow beetles with black stripes or spots on cucurbits', '瓜类花叶上有黄底黑条或黑点小甲虫'), parts: ['leaf_upper', 'flower_fruit'], category: 'pest' },
  { id: 'root_soil_white_wax', detail: true, label: t('Cụm sáp trắng bám dọc rễ và thành trong chậu kèm bọ li ti', 'White waxy clusters on roots and pot wall with tiny moving bugs', '根部及盆内壁有白色蜡絮和缓慢移动小虫'), parts: ['root_soil'], category: 'pest' },
  { id: 'leaf_horn_galls', detail: true, label: t('Nốt u sừng nhọn mọc liền trên lá non, không cạy ra được', 'Raised horn-like galls fused into young leaves', '嫩叶上长出刮不掉的尖锥状虫瘿'), parts: ['leaf_upper'], category: 'pest' },
  { id: 'wood_dust_branch_hole', detail: true, label: t('Lỗ tròn trên cành gỗ kèm mạt gỗ vụn rơi dưới gốc', 'Round twig hole with fine woody shavings underneath', '木质枝干上有圆蛀孔，下方散落木屑'), parts: ['stem_branch'], category: 'pest' },
  { id: 'pincer_tail_nocturnal', detail: true, label: t('Cánh hoa bị gặm đêm không có nhớt, thấy bọ đuôi kìm nâu bóng', 'Night-chewed petals without slime, glossy brown earwigs present', '花瓣夜间被啃无黏液，可见褐色蠼螋'), parts: ['flower_fruit'], category: 'pest' },
  { id: 'armored_curl_crustacean', detail: true, label: t('Bọ nhỏ xám nhiều đốt giáp cuộn tròn như viên bi dưới đáy ẩm', 'Small gray armored bugs rolling into balls in damp soil', '潮湿盆土下有受惊蜷缩成球的灰色小虫'), parts: ['root_soil'], category: 'pest' },
  { id: 'rolled_leaf_silk_tube', detail: true, label: t('Lá non bị gấp cuộn chặt thành ống nhờ sợi tơ trắng', 'Young leaves folded into tight silk-bound tubes', '嫩叶被白色丝线卷裹成紧实筒状'), parts: ['new_shoot'], category: 'pest' },
  { id: 'severed_seedling_stem', detail: true, label: t('Cây con bị cắn đứt ngang thân khi lá còn xanh tươi', 'Seedling snipped cleanly at soil line while still green', '幼苗茎基部叶片尚绿即被齐根咬断'), parts: ['stem_branch', 'root_soil'], category: 'pest' },
  { id: 'c_shaped_white_grub', detail: true, label: t('Ấu trùng trắng béo cong chữ C ăn cụt rễ dưới bầu đất', 'Plump white C-shaped grubs chewing roots in the soil', '土中有啃食根系的乳白色C形胖蛴螬'), parts: ['root_soil'], category: 'pest' },
  { id: 'angled_psyllid_waxy_tubules', detail: true, label: t('Bọ nâu nhỏ đậu nghiêng 45 độ trên đọt cam chanh kèm sáp sợi mảnh', 'Tiny brown bugs tilted 45 degrees with curly waxy tubules on citrus', '柑橘嫩梢有翘尾45度小虫及卷曲白蜡丝'), parts: ['new_shoot'], category: 'pest' },
  { id: 'striped_cluster_armyworm', detail: true, label: t('Ổ trứng phủ lông mịn dưới lá và sâu sọc dọc tụ đàn ăn cào', 'Fuzzy egg masses and striped larvae feeding in clusters', '叶背有绒毛卵块及成群啃食的条纹幼虫'), parts: ['leaf_upper'], category: 'pest' },
  { id: 'shothole_flea_damage', detail: true, label: t('Lá rau cải rỗ lỗ tròn li ti kèm bọ đen nhỏ bật nhảy nhanh', 'Tiny round shotholes on brassicas with jumping black beetles', '十字花科叶片布满针孔小洞并有跳甲'), parts: ['leaf_upper'], category: 'pest' },
  { id: 'windowpane_skeleton_rose', detail: true, label: t('Lá hoa hồng bị cạo mỏng trong mờ như cửa sổ, còn nguyên gân', 'Translucent windowpane scraping on rose leaves with veins intact', '玫瑰叶肉被刮成半透明窗格仅剩叶脉'), parts: ['leaf_lower', 'leaf_upper'], category: 'pest' },
  { id: 'bullseye_target_spots', detail: true, label: t('Đốm nâu sẫm trên lá già có vòng đồng tâm giống bia bắn', 'Dark brown spots on lower leaves with bullseye rings', '下部老叶褐斑呈同心圆靶心环纹'), parts: ['leaf_upper'], category: 'fungal' },
  { id: 'greasy_black_white_ring', detail: true, label: t('Mảng xám xanh sũng nước lan nhanh, sáng sớm có viền mốc trắng', 'Fast greasy blotches bordered by white fuzz in the morning', '水渍状灰绿大斑迅速扩展，晨间边缘有白霉'), parts: LEAF, category: 'fungal' },
  { id: 'fuzzy_gray_mold_bud', detail: true, label: t('Nụ hoa hoặc quả phủ lớp lông mốc xám nâu dày như nhung', 'Buds or berries blanketed in velvety gray-brown mold fuzz', '花蕾或果实覆盖厚重灰褐色绒毛霉层'), parts: ['flower_fruit'], category: 'fungal' },
  { id: 'one_sided_yellow_wilt', detail: true, label: t('Cây vàng héo lệch một bên, chẻ gốc thấy dải mạch nâu sẫm', 'One-sided yellowing wilt with dark brown vascular streaks', '单侧黄化萎蔫，纵剖茎基见深褐维管束'), parts: ['stem_branch', 'leaf_lower'], category: 'fungal' },
  { id: 'v_yellow_lower_vascular', detail: true, label: t('Mép lá già vàng chữ V rộng, trưa héo nhẹ sáng tỉnh lại', 'Broad V-shaped yellow margins on lower leaves with midday wilt', '老叶边缘呈宽V形黄斑，午间微蔫'), parts: ['leaf_lower'], category: 'fungal' },
  { id: 'frogeye_gray_center_spot', detail: true, label: t('Đốm tròn tâm xám sáng viền nâu tím sẫm giống mắt cua', 'Circular spots with pale gray centers and dark borders', '圆形灰心深褐边斑点形似蛙眼'), parts: ['leaf_upper'], category: 'fungal' },
  { id: 'tiny_pepper_dots_spot', detail: true, label: t('Đốm xám nhỏ trên lá dưới có chấm đen li ti như hạt tiêu ở giữa', 'Small gray leaf spots speckled with black pepper-like dots', '下部叶小灰斑中心带针尖黑点'), parts: ['leaf_upper'], category: 'fungal' },
  { id: 'mustard_seed_sclerotia', detail: true, label: t('Sợi nấm trắng sát gốc kèm hạt tròn nâu vàng giống hạt cải', 'White basal fungal mat dotted with tan mustard-seed beads', '茎基白菌丝垫上生有芥菜籽状黄褐菌核'), parts: ['stem_branch', 'root_soil'], category: 'fungal' },
  { id: 'amber_gum_ooze_stem', detail: true, label: t('Đốt thân bầu bí nứt rỉ giọt nhựa màu vàng hổ phách', 'Cracked cucurbit vine nodes oozing amber gummy sap', '瓜藤茎节开裂并渗出琥珀色胶滴'), parts: ['stem_branch'], category: 'fungal' },
  { id: 'clubbed_swollen_brassica_root', detail: true, label: t('Rễ chính rau họ cải phình to dài vặn xoắn như ngón tay', 'Brassica main roots swollen into distorted elongated clubs', '十字花科主根严重膨大畸形如棒状'), parts: ['root_soil'], category: 'fungal' },
  { id: 'translucent_black_orchid_rot', detail: true, label: t('Lá hoặc giả hành lan đen bóng sũng nước lan nhanh vào nõn', 'Glossy water-soaked black rot racing into orchid crowns', '兰花叶片或假鳞茎发黑水渍并迅速侵染心叶'), parts: ['leaf_upper', 'stem_branch'], category: 'fungal' },
  { id: 'warty_cork_scab_citrus', detail: true, label: t('Mụn ghẻ sần vàng nâu lồi lên trên lá non và vỏ quả cam chanh', 'Raised rough tan warty scabs on young citrus leaves and rind', '柑橘嫩叶与果皮凸起粗糙黄褐疮痂'), parts: ['leaf_upper', 'flower_fruit'], category: 'fungal' },
  { id: 'blistered_red_puckered_leaf', detail: true, label: t('Lá non dày cộm, phồng rộp màu hồng đỏ mà không có rệp', 'Thickened reddish puckered blisters on young leaves without pests', '嫩叶增厚起泡泛红紫，无虫害痕迹'), parts: ['new_shoot'], category: 'fungal' },
  { id: 'yellow_sponge_mulch_blob', detail: true, label: t('Mảng bọt xốp vàng tươi nằm rời trên mặt mùn ẩm, không hại thân', 'Bright yellow frothy blob resting harmlessly on damp mulch', '潮湿覆盖物表面出现鲜黄色海绵状黏菌'), parts: ['root_soil'], category: 'fungal' },
  { id: 'fluffy_white_black_pellets', detail: true, label: t('Bông trắng dày trên thân kèm hạt cứng màu đen bên trong lõi', 'Fluffy white mold on stems with hard black pellets inside pith', '茎部生洁白厚霉层，髓部藏黑色硬菌核'), parts: ['stem_branch'], category: 'fungal' },
  { id: 'tip_to_base_dark_dieback', detail: true, label: t('Cành teo đen khô lùi dần từ đầu vết cắt tỉa xuống gốc', 'Twigs blacken and shrivel downward from pruning cuts or tips', '枝条自修剪口或顶端向基部干枯发黑'), parts: ['stem_branch'], category: 'fungal' },
  { id: 'velvet_olive_fruit_spot', detail: true, label: t('Vết lõm trên quả chín phủ lớp mốc nhung xanh ô-liu đậm hoặc đen', 'Sunken fruit lesions coated with velvety olive-black mold', '成熟果凹陷病斑覆盖橄榄黑绒毛霉层'), parts: ['flower_fruit'], category: 'fungal' },
  { id: 'chocolate_crown_canker', detail: true, label: t('Cổ gốc sát đất chuyển màu nâu socola khô cứng và hơi lõm', 'Sunken dry chocolate-brown canker encircling stem collar', '土表茎基部呈凹陷干硬巧克力褐色病斑'), parts: ['root_soil', 'stem_branch'], category: 'fungal' },
  { id: 'shoestring_fern_leaf_mosaic', detail: true, label: t('Lá khảm xanh vàng kèm phiến lá non thu hẹp như sợi dây giày', 'Yellow-green mosaic with young leaves narrowed into shoestrings', '叶片黄绿花叶且嫩叶变窄如鞋带'), parts: ['new_shoot', 'leaf_upper'], category: 'bacterial_viral' },
  { id: 'blistered_dark_light_mosaic', detail: true, label: t('Mảng xanh đậm hơi gồ phồng xen kẽ vùng vàng xanh nhạt trên lá', 'Raised dark-green blistered patches alternating with pale yellow zones', '深绿微凸泡斑与浅黄绿区域交替花叶'), parts: ['leaf_upper'], category: 'bacterial_viral' },
  { id: 'woody_cauliflower_collar_gall', detail: true, label: t('Khối u sần sùi giống súp lơ hóa gỗ cứng ngay cổ gốc', 'Rough cauliflower-like woody tumor at the stem collar', '根颈处长出粗糙菜花状木质肿瘤'), parts: ['root_soil', 'stem_branch'], category: 'bacterial_viral' },
  { id: 'foul_fishy_slimy_collapse', detail: true, label: t('Mô cây mềm nhũn thành nước và bốc mùi hôi tanh đặc trưng', 'Tissue melts into slimy mush with a strong foul odor', '组织水渍软腐化水并散发强烈恶臭'), parts: ['stem_branch', 'leaf_upper'], category: 'bacterial_viral' },
  { id: 'oily_angular_blight_ooze', detail: true, label: t('Vết cháy nâu viền trong mờ thấm dầu, sáng có giọt dịch vàng đục', 'Brown blight with oil-soaked edges and cloudy yellow ooze', '褐斑边缘呈油渍状，晨间可见浑黄菌脓'), parts: ['leaf_upper'], category: 'bacterial_viral' },
  { id: 'angular_drop_out_cucurbit', detail: true, label: t('Đốm góc cạnh trên lá dưa khô rách thành lỗ, không có mốc xám dưới lá', 'Angular vein-bounded holes on cucurbits without underside fuzz', '瓜叶沿脉多角斑干裂穿孔，叶背无灰霉'), parts: ['leaf_upper'], category: 'bacterial_viral' },
  { id: 'v_black_veins_brassica', detail: true, label: t('Mép lá cải vàng chữ V kèm các đường gân nhỏ đen nhánh bên trong', 'V-shaped yellow brassica margins containing sharply blackened veins', '十字花科叶缘V形黄斑内叶脉明显变黑'), parts: ['leaf_upper'], category: 'bacterial_viral' },
  { id: 'oily_ring_spots_papaya_fruit', detail: true, label: t('Vòng tròn dầu xanh sẫm trên quả đu đủ xanh kèm sọc đậm trên cuống', 'Dark oily concentric rings on green papaya and streaked petioles', '青木瓜果面现油渍圆环且叶柄有深绿条纹'), parts: ['flower_fruit', 'stem_branch'], category: 'bacterial_viral' },
  { id: 'brooms_clustered_tiny_shoots', detail: true, label: t('Đầu cành mọc túm dày hàng chục nhánh nhỏ vàng như chổi rễ', 'Dense broom-like tufts of miniature pale shoots at twig tips', '枝端丛生密集细小黄化枝形成扫帚状'), parts: ['new_shoot'], category: 'bacterial_viral' },
  { id: 'purplish_older_leaf_cast', detail: true, label: t('Mặt dưới và gân lá già ánh tím đỏ xỉn, cây chậm ra hoa', 'Dull purplish tint on older leaf undersides with delayed blooming', '老叶背面与叶脉呈暗紫色，开花推迟'), parts: ['leaf_lower'], category: 'nutrient' },
  { id: 'old_leaf_interveinal_yellow', detail: true, label: t('Chỉ lá GIÀ bên dưới vàng giữa các gân còn xanh rõ', 'Interveinal yellowing starting on OLDER lower leaves first', '下部老叶脉间率先失绿发黄而叶脉保持绿色'), parts: ['leaf_lower'], category: 'nutrient' },
  { id: 'uniform_pale_new_leaves', detail: true, label: t('Toàn bộ lá non trên ngọn vàng nhạt đều cả phiến lẫn gân', 'Young top leaves uniformly pale yellow, veins included', '顶部嫩叶连同叶脉均匀褪绿变浅黄'), parts: ['new_shoot'], category: 'nutrient' },
  { id: 'hollow_stem_cracked_petiole', detail: true, label: t('Lõi thân rỗng nâu hoặc cuống lá nứt ngang kèm chết đỉnh ngọn', 'Hollow browned stem pith or cross-cracked petioles with tip dieback', '茎髓空心褐变或叶柄横裂伴随顶梢枯死'), parts: ['stem_branch', 'new_shoot'], category: 'nutrient' },
  { id: 'little_leaf_rosette_tips', detail: true, label: t('Lá non nhỏ hẹp hẳn lại và chụm sát nhau như bông hoa thị ở ngọn', 'Miniature narrow young leaves bunched into tight tip rosettes', '嫩叶明显变小变窄并在顶端簇生呈莲座状'), parts: ['new_shoot'], category: 'nutrient' },
  { id: 'netted_green_veins_tan_specks', detail: true, label: t('Lá non vàng có vân gân xanh dạng lưới mịn kèm chấm nâu xám nhỏ', 'Finely netted green veins on pale young leaves with tan flecks', '淡黄嫩叶现细网状绿脉并伴褐色小斑点'), parts: ['new_shoot'], category: 'nutrient' },
  { id: 'limp_bluegreen_curled_tips', detail: true, label: t('Lá non xanh ánh lam mềm rũ, xoắn vặn dù đất đủ ẩm', 'Limp twisted blue-green young leaves despite moist potting mix', '土壤湿润但嫩叶呈蓝绿色软蔫扭曲'), parts: ['new_shoot'], category: 'nutrient' },
  { id: 'whiptail_strap_brassica_leaf', detail: true, label: t('Phiến lá non rau cải teo hẹp như sợi roi quanh gân chính', 'Young brassica leaves pinched into narrow strap-like whiptails', '十字花科嫩叶狭缩畸形呈鞭状'), parts: ['leaf_upper'], category: 'nutrient' },
  { id: 'inner_heart_tip_scorch', detail: true, label: t('Chỉ chóp các lá NON trong lõi búp cháy nâu, lá ngoài vẫn xanh', 'Only inner emerging heart leaf tips brown while outer leaves stay green', '仅内层心叶叶尖焦褐，外层老叶仍翠绿'), parts: ['new_shoot'], category: 'nutrient' },
  { id: 'clawed_dark_lush_no_bloom', detail: true, label: t('Lá xanh đen bóng dày, chóp cụp xuống nhưng mãi không ra hoa', 'Lush glossy dark-green leaves with clawing tips and no blooms', '叶片浓绿肥厚叶尖下勾却迟迟不开花'), parts: ['new_shoot', 'flower_fruit'], category: 'nutrient' },
  { id: 'circling_packed_roots_bottom', detail: true, label: t('Rễ quấn dày kín vòng đáy chậu và nước vừa tưới chảy tuột ra ngay', 'Thick circling roots fill the pot bottom and mix drains instantly', '根系紧绕盆底成团且浇水后立即漏出'), parts: ['root_soil'], category: 'environmental' },
  { id: 'wilted_right_after_repot', detail: true, label: t('Cây rũ lá ngay 1 đến 4 ngày sau khi mới sang chậu hoặc trồng lại', 'Sudden drooping 1 to 4 days right after repotting or planting out', '换盆或移栽后 1 至 4 天内立即萎蔫'), parts: ['root_soil', 'leaf_upper'], category: 'environmental' },
  { id: 'blackened_cold_snap_leaves', detail: true, label: t('Lá cây nhiệt đới thâm đen mềm ngay sau đêm gió mùa lạnh đột ngột', 'Tropical leaves blacken and soften right after a sudden cold snap', '热带植物在寒潮降温后叶片迅速发黑变软'), parts: ['leaf_upper'], category: 'environmental' },
  { id: 'tattered_dry_wind_side', detail: true, label: t('Mặt tán phía đón gió mạnh khô giòn và rách mép, mặt khuất gió khỏe', 'Wind-facing side turns crispy and tattered while leeward side stays green', '迎风面叶片焦脆撕裂，背风面完好'), parts: ['leaf_upper'], category: 'environmental' },
  { id: 'yellow_shrivel_unpollinated_fruit', detail: true, label: t('Quả non bầu bí vàng mềm và rụng ngay vài ngày sau khi hoa nở', 'Tiny cucurbit fruitlets yellow and shrivel just days after blooming', '瓜类幼果开花数日后即发黄萎缩脱落'), parts: ['flower_fruit'], category: 'environmental' },
  { id: 'radial_split_ripening_fruit', detail: true, label: t('Vỏ quả sắp chín nứt dọc hoặc nứt vòng sau mưa lớn hay tưới dồn', 'Ripening fruit splits cleanly after heavy rain or sudden soaking', '将熟果实于大雨或猛浇水后整齐裂口'), parts: ['flower_fruit'], category: 'environmental' },
  { id: 'tall_flower_stalk_bitter_greens', detail: true, label: t('Rau ăn lá đột ngột vươn ngồng hoa cao vọt và vị trở nên đắng', 'Leafy greens shoot up a tall central flower stalk and turn bitter', '叶菜突然抽高花苔且叶片发苦'), parts: ['stem_branch', 'flower_fruit'], category: 'environmental' },
  { id: 'clean_brown_tip_indoor_foliage', detail: true, label: t('Đầu nhọn lá cây nội thất khô nâu gọn gàng, thân lá xanh bóng', 'Neat dry brown tips on indoor strap leaves with healthy green blades', '室内长叶植物仅叶尖整齐干褐，叶身油绿'), parts: ['leaf_upper'], category: 'environmental' },
  { id: 'water_beads_dry_core_soil', detail: true, label: t('Bầu đất co hở khỏi thành chậu, nước chảy tuột qua khe ra đáy ngay', 'Dry soil shrinks away from pot walls so water rushes out the gap', '干土收缩脱离盆壁，浇水顺缝直漏'), parts: ['root_soil'], category: 'environmental' },
  { id: 'one_sided_exhaust_blast_burn', detail: true, label: t('Đúng phía tán cây đối diện quạt gió cục nóng điều hòa cháy giòn đột ngột', 'Exact canopy side facing an AC condenser fan scorches suddenly', '正对空调外机热风吹向一侧突然焦枯'), parts: ['leaf_upper'], category: 'environmental' },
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
