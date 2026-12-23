/**
 * LỊCH GIEO TRỒNG THEO CÂY, THÁNG VÀ MIỀN
 * Mỗi miền là một chuỗi 12 ký tự ứng với tháng 1 đến 12:
 *   2 = thời điểm chính, 1 = gieo được nhưng cần che chắn hoặc năng suất kém hơn, 0 = nên tránh.
 * `src` ghi nguồn đã công bố khung gieo cho đúng miền đó. Miền không có `src` là ước lượng của ban biên tập
 * theo nhu cầu nhiệt của cây và chuẩn khí hậu trong REGION_CLIMATE.
 */
import type { RegionKey } from './seasonalCalendar.ts';

export interface L10n {
  vi: string;
  en: string;
  zh: string;
}

export type CropGroup = 'leaf' | 'herb' | 'fruit' | 'root' | 'flower';
export type CropSourceId = keyof typeof CROP_SOURCES;

export interface Crop {
  id: string;
  name: L10n;
  group: CropGroup;
  sow: Record<RegionKey, string>;
  /** Số ngày từ gieo (hoặc giâm, đặt củ) tới lứa thu đầu tiên */
  days: [number, number];
  /** Dung tích chậu tối thiểu cho một cây hoặc một khóm, tính bằng lít */
  pot: number;
  /** Số giờ nắng trực tiếp tối thiểu mỗi ngày */
  sun: number;
  /** Cách bắt đầu: gieo thẳng, ươm rồi cấy, giâm cành hoặc đặt củ */
  start: 'direct' | 'nursery' | 'cutting' | 'bulb';
  tip: L10n;
  plant?: { id: string; path: string };
  src?: Partial<Record<RegionKey, CropSourceId>>;
}

export const CROP_SOURCES = {
  'vaas-tomato': {
    title: 'Giống cà chua C155',
    source: 'Viện Khoa học Nông nghiệp Việt Nam (VAAS)',
    sourceEn: 'Vietnam Academy of Agricultural Sciences (VAAS)',
    titleEn: 'Tomato variety C155, sowing windows',
    url: 'https://vaas.vn/vi/giong/giong-ca-chua-c155',
  },
  'vaas-yardlong': {
    title: 'Giống đậu đũa VC2',
    source: 'Viện Khoa học Nông nghiệp Việt Nam (VAAS)',
    sourceEn: 'Vietnam Academy of Agricultural Sciences (VAAS)',
    titleEn: 'Yardlong bean variety VC2, sowing windows',
    url: 'https://vaas.vn/vi/giong/giong-dau-dua-vc2',
  },
  'vaas-waxgourd': {
    title: 'Giống bí xanh số 1',
    source: 'Viện Khoa học Nông nghiệp Việt Nam (VAAS)',
    sourceEn: 'Vietnam Academy of Agricultural Sciences (VAAS)',
    titleEn: 'Wax gourd variety No. 1, sowing windows',
    url: 'https://vaas.vn/vi/giong/giong-bi-xanh-so-1',
  },
  'vaas-potato': {
    title: 'Kỹ thuật trồng và chăm sóc cây khoai tây',
    source: 'Viện Khoa học Nông nghiệp Việt Nam (VAAS)',
    sourceEn: 'Vietnam Academy of Agricultural Sciences (VAAS)',
    titleEn: 'Potato growing and care guide',
    url: 'https://vaas.vn/sites/default/files/library/attachments/K%E1%BB%B9%20thu%E1%BA%ADt%20tr%E1%BB%93ng%20v%C3%A0%20ch%C4%83m%20s%C3%B3c%20c%C3%A2y%20khoai%20t%C3%A2y.pdf',
  },
  'extension-winter': {
    title: 'Một số giống rau, đậu trồng vụ đông ở phía Bắc',
    source: 'Trung tâm Khuyến nông Quốc gia',
    sourceEn: 'National Agricultural Extension Center',
    titleEn: 'Vegetable and bean varieties for the northern winter season',
    url: 'https://khuyennongvn.gov.vn/khoa-hoc-cong-nghe/khcn-trong-nuoc/mot-so-giong-rau-dau-trong-vu-dong-o-phia-bac-16253.html',
  },
  'nnmt-cucumber': {
    title: 'Quy trình trồng dưa chuột công nghệ cao',
    source: 'Báo Nông nghiệp và Môi trường',
    sourceEn: 'Agriculture and Environment Newspaper',
    titleEn: 'High-tech cucumber growing procedure',
    url: 'https://nongnghiepmoitruong.vn/quy-trinh-trong-dua-chuot-cong-nghe-cao-d284937.html',
  },
  'nnmt-winter': {
    title: 'Hải Phòng bàn giải pháp phủ xanh 28.500ha vụ đông',
    source: 'Báo Nông nghiệp và Môi trường',
    sourceEn: 'Agriculture and Environment Newspaper',
    titleEn: 'Hai Phong winter crop plan, planting deadlines',
    url: 'https://nongnghiepmoitruong.vn/hai-phong-ban-giai-phap-phu-xanh-28500ha-vu-dong-nang-cao-gia-tri-nong-san-d836541.html',
  },
  'ppd-organic': {
    title: 'Tài liệu mô hình sản xuất rau hữu cơ',
    source: 'Cục Bảo vệ thực vật, 2022',
    sourceEn: 'Plant Protection Department, 2022',
    titleEn: 'Organic vegetable production models',
    url: 'https://www.ppd.gov.vn/FileUpload/Documents/QL%20phan%20bon/2022/10.%20MH%20rau%20huu%20co.docx',
  },
} as const;

/** Nguồn chung: khí hậu và phần tuần trăng */
export const GENERAL_SOURCES = [
  {
    title: 'QCVN 02:2022/BXD, số liệu điều kiện tự nhiên dùng trong xây dựng',
    titleEn: 'QCVN 02:2022/BXD, national natural-condition data for construction',
    source: 'Bộ Xây dựng (nhiệt độ, lượng mưa trạm Láng và Đà Nẵng)',
    sourceEn: 'Ministry of Construction (temperature and rainfall, Lang and Da Nang stations)',
    url: 'https://datafiles.chinhphu.vn/cpp/files/vbpq/2022/10/02-bxd.pdf',
  },
  {
    title: 'Thành phố Hồ Chí Minh, bảng khí hậu',
    titleEn: 'Ho Chi Minh City, climate table',
    source: 'Wikipedia tiếng Việt, dẫn QCVN 02 và Tổ chức Khí tượng Thế giới',
    sourceEn: 'Vietnamese Wikipedia, citing QCVN 02 and the World Meteorological Organization',
    url: 'https://vi.wikipedia.org/wiki/Th%C3%A0nh_ph%E1%BB%91_H%E1%BB%93_Ch%C3%AD_Minh',
  },
  {
    title: 'What Has Been Thought and Taught on the Lunar Influence on Plants in Agriculture?',
    titleEn: 'What Has Been Thought and Taught on the Lunar Influence on Plants in Agriculture?',
    source: 'Mayoral và cộng sự, Agronomy, 2020',
    sourceEn: 'Mayoral et al., Agronomy, 2020',
    url: 'https://doi.org/10.3390/agronomy10070955',
  },
] as const;

/** Trung bình nhiều năm theo tháng: Hà Nội (Láng), Đà Nẵng, TP.HCM */
export const REGION_CLIMATE: Record<RegionKey, { station: L10n; mean: number[]; low: number[]; high: number[]; rain: number[] }> = {
  north: {
    station: { vi: 'Hà Nội', en: 'Hanoi', zh: '河内' },
    mean: [16.4, 17.2, 20, 23.9, 27.4, 28.9, 29.2, 28.6, 27.5, 24.9, 21.5, 18.2],
    low: [14.1, 15.3, 18.1, 21.7, 24.6, 26.1, 26.3, 26, 24.9, 22.3, 18.9, 15.6],
    high: [19.7, 20.1, 22.9, 27.2, 31.4, 32.9, 33.1, 32.3, 31.2, 28.8, 25.3, 22],
    rain: [19.8, 20.2, 35.8, 103.7, 165.3, 264.4, 253.9, 273.7, 228.3, 155.1, 60.7, 19.5],
  },
  central: {
    station: { vi: 'Đà Nẵng', en: 'Da Nang', zh: '岘港' },
    mean: [21.5, 22.4, 24.2, 26.5, 28.4, 29.4, 29.3, 29, 27.6, 26, 24.4, 22.2],
    low: [19.3, 20.2, 21.8, 23.8, 25.2, 26, 25.7, 25.6, 24.5, 23.5, 22.1, 20],
    high: [25, 26.2, 28.3, 31, 33.3, 34.5, 34.4, 33.9, 31.8, 29.5, 27.4, 25.1],
    rain: [81.9, 23.6, 25, 35.3, 81.1, 82.6, 92.5, 141.2, 350.7, 628, 448.2, 218.4],
  },
  south: {
    station: { vi: 'TP.HCM', en: 'Ho Chi Minh City', zh: '胡志明市' },
    mean: [26, 26.8, 28, 29.2, 28.8, 27.8, 27.5, 27.4, 27.2, 27, 26.7, 26],
    low: [21.1, 22.5, 24.4, 25.8, 25.2, 24.6, 24.3, 24.3, 24.4, 23.9, 22.8, 21.4],
    high: [31.6, 32.9, 33.9, 34.6, 34, 32.4, 32, 31.8, 31.3, 31.2, 31, 30.8],
    rain: [13.8, 4.1, 10.5, 50.4, 218.4, 311.7, 293.7, 269.8, 327.1, 266.7, 116.5, 48.3],
  },
};

const s = (north: string, central: string, south: string) => ({ north, central, south });
const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });

export const CROPS: Crop[] = [
  // Rau ăn lá
  { id: 'cai-ngot', name: t('Cải ngọt, cải xanh', 'Mustard greens', '芥菜与菜心'), group: 'leaf', sow: s('221111112222', '222111111012', '221111111122'), days: [30, 40], pot: 3, sun: 4, start: 'direct',
    tip: t('Gieo thưa, phủ lưới chắn côn trùng ngay từ đầu để tránh bọ nhảy và sâu tơ.', 'Sow thinly and cover with insect mesh from day one to keep out flea beetles and moths.', '稀播，并从第一天起覆盖防虫网，防跳甲和小菜蛾。') },
  { id: 'cai-thia', name: t('Cải thìa', 'Bok choy', '小白菜'), group: 'leaf', sow: s('221100011222', '221100000012', '221000000122'), days: [35, 45], pot: 3, sun: 4, start: 'direct',
    tip: t('Tỉa còn 15 cm mỗi cây để bẹ to và giòn.', 'Thin to 15 cm apart for thick, crisp stems.', '间苗至株距15厘米，叶柄才肥厚脆嫩。') },
  { id: 'xa-lach', name: t('Xà lách', 'Lettuce', '生菜'), group: 'leaf', sow: s('221000001222', '221000000012', '211000000122'), days: [35, 50], pot: 3, sun: 4, start: 'nursery',
    tip: t('Trời nóng cây dễ trổ ngồng và đắng. Đặt chậu nơi có nắng sáng, che nắng trưa.', 'Heat makes lettuce bolt and turn bitter. Give it morning sun and midday shade.', '高温易抽薹变苦。放在有晨光处，中午遮阴。') },
  { id: 'cai-cuc', name: t('Cải cúc (tần ô)', 'Garland chrysanthemum', '茼蒿'), group: 'leaf', sow: s('210000001222', '210000000012', '210000000122'), days: [35, 45], pot: 3, sun: 4, start: 'direct',
    tip: t('Hái ngọn lần đầu khi cây cao 15 cm, chừa lại 2 đến 3 lá để ra lứa sau.', 'Pick the tops at 15 cm and leave 2 to 3 leaves for a second flush.', '长到15厘米时采顶梢，留2至3片叶可再收一茬。') },
  { id: 'cai-kale', name: t('Cải kale', 'Kale', '羽衣甘蓝'), group: 'leaf', sow: s('100000012221', '200000000012', '100000000122'), days: [55, 75], pot: 10, sun: 5, start: 'nursery',
    tip: t('Hái lá già ở dưới trước, giữ lại ngọn để thu nhiều tháng.', 'Harvest the lower leaves first and keep the growing tip for months of picking.', '先采下部老叶，保留顶芽，可连续采收数月。') },
  { id: 'cai-bap', name: t('Cải bắp', 'Cabbage', '卷心菜'), group: 'leaf', sow: s('100000122221', '100000000122', '100000000221'), days: [90, 110], pot: 15, sun: 6, start: 'nursery', src: { north: 'nnmt-winter' },
    tip: t('Mỗi cây cần một chậu riêng từ 15 lít. Tưới đều khi cuộn bắp để không bị nứt.', 'One plant per 15-litre pot. Water evenly while heads form so they do not split.', '每株用15升以上的盆。结球期均匀浇水，防止裂球。') },
  { id: 'rau-muong', name: t('Rau muống', 'Water spinach', '空心菜'), group: 'leaf', sow: s('012222221000', '122222221001', '222222222222'), days: [25, 30], pot: 5, sun: 5, start: 'direct',
    tip: t('Ngâm hạt nước ấm một đêm. Cắt cách gốc 3 cm để cây đâm chồi lại.', 'Soak seed overnight in warm water. Cut 3 cm above soil so it regrows.', '种子温水浸泡一夜。离土3厘米处剪收，可再发。') },
  { id: 'mong-toi', name: t('Mồng tơi', 'Malabar spinach', '木耳菜'), group: 'leaf', sow: s('012221110000', '122222211001', '112222222221'), days: [35, 45], pot: 5, sun: 4, start: 'direct',
    tip: t('Cây ưa ấm, hạt nảy chậm khi dưới 20°C. Bấm ngọn thường xuyên để ra nhiều chồi.', 'Loves warmth; seed is slow below 20°C. Pinch tips often for more shoots.', '喜温，低于20°C发芽缓慢。常打顶可促发侧枝。') },
  { id: 'rau-den', name: t('Rau dền', 'Amaranth', '苋菜'), group: 'leaf', sow: s('022222222100', '122222221001', '222222222222'), days: [25, 30], pot: 3, sun: 5, start: 'direct', src: { north: 'ppd-organic', south: 'ppd-organic' },
    tip: t('Hạt rất nhỏ, trộn với cát khô rồi rắc cho đều, chỉ phủ lớp đất mỏng.', 'Seed is tiny: mix with dry sand, scatter, and cover very thinly.', '种子极小，拌干沙撒播，只覆薄土。') },
  { id: 'rau-day', name: t('Rau đay', 'Jute mallow', '黄麻叶'), group: 'leaf', sow: s('012222110000', '012222210000', '112222221111'), days: [30, 40], pot: 5, sun: 5, start: 'direct',
    tip: t('Thu ngọn khi cây cao 25 đến 30 cm, trước lúc ra hoa.', 'Cut tips at 25 to 30 cm, before flowering.', '株高25至30厘米、开花前采嫩梢。') },
  { id: 'rau-ngot', name: t('Rau ngót', 'Katuk', '守宫木'), group: 'leaf', sow: s('022211122100', '222111111001', '111122222211'), days: [50, 60], pot: 10, sun: 4, start: 'cutting', plant: { id: 'herb-88', path: '/thao-duoc/rau-ngot-ban-dia-bo-duong' },
    tip: t('Giâm hom bánh tẻ dài 15 đến 20 cm, che nắng tới khi bật chồi. Luôn nấu chín lá.', 'Root semi-hard cuttings of 15 to 20 cm in shade. Always cook the leaves.', '剪15至20厘米半木质化枝条遮阴扦插。叶片务必煮熟食用。') },
  { id: 'khoai-lang-la', name: t('Khoai lang lấy lá', 'Sweet potato leaves', '红薯叶'), group: 'leaf', sow: s('022221122100', '222211111001', '111122222221'), days: [30, 40], pot: 10, sun: 5, start: 'cutting',
    tip: t('Trồng bằng dây dài 20 đến 25 cm, vùi hai đến ba đốt xuống đất ẩm.', 'Plant 20 to 25 cm vine cuttings with two or three nodes buried in moist soil.', '取20至25厘米藤蔓，将两三节埋入湿土。') },
  // Rau thơm, gia vị
  { id: 'hanh-la', name: t('Hành lá', 'Spring onion', '小葱'), group: 'herb', sow: s('222111122222', '222211111012', '222111111122'), days: [45, 60], pot: 3, sun: 4, start: 'bulb',
    tip: t('Trồng lại gốc hành đi chợ thì khoảng 3 tuần là cắt được. Bảng tính theo trồng từ củ.', 'Regrown shop roots are ready in about 3 weeks. Days shown are for bulbs.', '用买来的葱根再种，约3周可剪收。表中天数按葱头计算。') },
  { id: 'rau-mui', name: t('Rau mùi (ngò rí)', 'Coriander', '香菜'), group: 'herb', sow: s('210000001222', '210000000012', '210000000122'), days: [35, 50], pot: 3, sun: 4, start: 'direct', plant: { id: 'herb-66', path: '/thao-duoc/rau-mui-ta-ngo-ri' },
    tip: t('Chà nhẹ cho hạt tách đôi rồi ngâm nước 12 giờ, hạt sẽ nảy đều hơn.', 'Gently crack the husks in two and soak 12 hours for even germination.', '轻搓使果实裂成两半，浸水12小时，出苗更整齐。') },
  { id: 'thi-la', name: t('Thì là', 'Dill', '莳萝'), group: 'herb', sow: s('210000001222', '210000000012', '210000000122'), days: [35, 50], pot: 3, sun: 5, start: 'direct', plant: { id: 'herb-65', path: '/thao-duoc/thi-la-loi-sua' },
    tip: t('Rễ cọc không thích bị cấy lại, nên gieo thẳng vào chậu sâu từ 20 cm.', 'The taproot dislikes transplanting, so sow directly in a pot at least 20 cm deep.', '直根不耐移栽，直接播在20厘米以上的深盆中。') },
  { id: 'tia-to', name: t('Tía tô', 'Perilla', '紫苏'), group: 'herb', sow: s('022211121000', '222111111001', '221122111122'), days: [45, 60], pot: 5, sun: 4, start: 'nursery', plant: { id: 'herb-02', path: '/thao-duoc/tia-to' },
    tip: t('Hạt cần ánh sáng để nảy, chỉ ấn nhẹ xuống mặt đất ẩm.', 'Seed needs light: just press it onto moist soil.', '种子需光发芽，轻压在湿润土面即可。') },
  { id: 'hung-que', name: t('Húng quế', 'Thai basil', '罗勒'), group: 'herb', sow: s('012222111000', '122221111001', '222221111122'), days: [40, 50], pot: 5, sun: 6, start: 'nursery', plant: { id: 'herb-63', path: '/thao-duoc/hung-que-ban-dia' },
    tip: t('Bấm ngọn khi có 4 đến 6 cặp lá và ngắt bông hoa để cây ra lá lâu hơn.', 'Pinch at 4 to 6 leaf pairs and remove flower spikes for longer leaf harvest.', '长到4至6对叶时打顶，并摘除花穗以延长采叶期。') },
  // Rau ăn quả
  { id: 'ca-chua-bi', name: t('Cà chua bi', 'Cherry tomato', '樱桃番茄'), group: 'fruit', sow: s('210000122211', '210000000122', '100110001221'), days: [75, 90], pot: 15, sun: 6, start: 'nursery', plant: { id: 'fruit-51', path: '/cay-an-trai/ca-chua-bi-sai-trai-ban-cong' }, src: { north: 'vaas-tomato' },
    tip: t('Đêm quá nóng làm hoa rụng nhiều, nên canh cho cây ra hoa vào mùa mát.', 'Hot nights cause flower drop, so time flowering for the cool season.', '夜温过高易落花，应让开花期落在凉爽季节。') },
  { id: 'ot', name: t('Ớt', 'Chili pepper', '辣椒'), group: 'fruit', sow: s('221000122100', '210000001122', '110121001222'), days: [85, 110], pot: 10, sun: 6, start: 'nursery', plant: { id: 'fruit-52', path: '/cay-an-trai/ot-xiem-rung-bonsai-chau' },
    tip: t('Ngắt chùm hoa đầu tiên để cây kịp ra tán trước khi nuôi quả.', 'Remove the first flowers so the plant builds a canopy before fruiting.', '摘除第一批花，让植株先长好冠层再结果。') },
  { id: 'ca-tim', name: t('Cà tím', 'Eggplant', '茄子'), group: 'fruit', sow: s('221001221001', '221100000012', '211121111222'), days: [75, 95], pot: 15, sun: 6, start: 'nursery', plant: { id: 'fruit-67', path: '/cay-an-trai/ca-tim-nhat-lun-trong-chau' },
    tip: t('Cắm cọc sớm và tỉa chồi dưới chùm hoa đầu.', 'Stake early and prune shoots below the first flowers.', '尽早立支架，并剪除首花以下的侧芽。') },
  { id: 'dua-leo', name: t('Dưa leo', 'Cucumber', '黄瓜'), group: 'fruit', sow: s('022100022100', '222211110001', '211221112222'), days: [40, 50], pot: 15, sun: 6, start: 'direct', plant: { id: 'fruit-60', path: '/cay-an-trai/dua-leo-baby-tu-thu-phan-ban-cong' }, src: { north: 'nnmt-cucumber' },
    tip: t('Ban công ít ong nên chọn giống tự đậu quả, đỡ phải thụ phấn bằng tay.', 'Balconies have few bees: choose parthenocarpic varieties to skip hand pollination.', '阳台蜜蜂少，选单性结实品种可免人工授粉。') },
  { id: 'kho-qua', name: t('Khổ qua (mướp đắng)', 'Bitter melon', '苦瓜'), group: 'fruit', sow: s('012210012200', '222111000001', '211122111122'), days: [50, 60], pot: 20, sun: 6, start: 'direct', plant: { id: 'fruit-59', path: '/cay-an-trai/kho-qua-muop-dang-leo-gian' }, src: { north: 'ppd-organic' },
    tip: t('Vỏ hạt cứng: khía nhẹ đầu hạt rồi ngâm nước ấm 6 đến 8 giờ. Bọc quả non chống ruồi vàng.', 'Nick the hard seed coat and soak 6 to 8 hours. Bag young fruit against fruit flies.', '种皮坚硬，轻刻后温水浸6至8小时。幼果套袋防果蝇。') },
  { id: 'muop', name: t('Mướp hương', 'Luffa', '丝瓜'), group: 'fruit', sow: s('022210000000', '222100000001', '111222111122'), days: [50, 65], pot: 30, sun: 6, start: 'direct', plant: { id: 'fruit-58', path: '/cay-an-trai/muop-huong-leo-gian-ban-cong' },
    tip: t('Cần thùng lớn và giàn chắc. Hái quả non để cây ra tiếp.', 'Needs a large tub and a sturdy trellis. Pick young to keep it fruiting.', '需要大箱和牢固棚架。趁嫩采收可持续结瓜。') },
  { id: 'bau', name: t('Bầu', 'Bottle gourd', '瓠瓜'), group: 'fruit', sow: s('122100011000', '222100000001', '211122111122'), days: [60, 75], pot: 30, sun: 6, start: 'direct', plant: { id: 'fruit-62', path: '/cay-an-trai/bau-sao-ho-lo-leo-gian' },
    tip: t('Hoa nở về chiều tối, thụ phấn bằng tay lúc 18 đến 20 giờ.', 'Flowers open at dusk; hand pollinate between 6 and 8 pm.', '傍晚开花，18至20时人工授粉。') },
  { id: 'bi-xanh', name: t('Bí xanh (bí đao)', 'Wax gourd', '冬瓜'), group: 'fruit', sow: s('220000022000', '221000000012', '211122111122'), days: [70, 90], pot: 30, sun: 6, start: 'direct', plant: { id: 'fruit-61', path: '/cay-an-trai/bi-dao-chanh-leo-gian-san-thuong' }, src: { north: 'vaas-waxgourd' },
    tip: t('Mỗi dây chỉ giữ một đến hai quả khi trồng thùng, đỡ quả bằng túi lưới.', 'Keep one or two fruit per vine in tubs and support them in mesh slings.', '箱栽每藤留一两个瓜，并用网袋托住。') },
  { id: 'bi-do', name: t('Bí đỏ', 'Pumpkin', '南瓜'), group: 'fruit', sow: s('122100012100', '221000000012', '111121111122'), days: [80, 100], pot: 40, sun: 6, start: 'direct',
    tip: t('Vườn chật có thể trồng để lấy ngọn và hoa, chỉ cần khoảng 35 đến 40 ngày.', 'In small spaces grow it for shoots and flowers, ready in 35 to 40 days.', '空间小可只采嫩梢和花，约35至40天可收。') },
  { id: 'dau-dua', name: t('Đậu đũa', 'Yardlong bean', '豇豆'), group: 'fruit', sow: s('002221121000', '122221100001', '211222111122'), days: [45, 55], pot: 10, sun: 6, start: 'direct', src: { north: 'vaas-yardlong' },
    tip: t('Hái hằng ngày khi quả còn thon, để già cây sẽ ngừng ra hoa.', 'Pick daily while pods are slim; old pods stop flowering.', '趁嫩每天采摘，豆荚老化会使植株停止开花。') },
  { id: 'dau-co-ve', name: t('Đậu cô ve', 'Green bean', '四季豆'), group: 'fruit', sow: s('221000022210', '221000000012', '210000000122'), days: [45, 55], pot: 5, sun: 6, start: 'direct', src: { north: 'extension-winter' },
    tip: t('Đừng bón nhiều đạm, cây sẽ tốt lá mà ít quả.', 'Go easy on nitrogen or you get leaves instead of pods.', '氮肥不宜多，否则只长叶少结荚。') },
  { id: 'dau-bap', name: t('Đậu bắp', 'Okra', '秋葵'), group: 'fruit', sow: s('022221220000', '222221100002', '222221111122'), days: [50, 60], pot: 15, sun: 6, start: 'direct', plant: { id: 'fruit-66', path: '/cay-an-trai/dau-bap-do-xanh-trong-chau' },
    tip: t('Chịu nóng tốt. Cắt quả dài 7 đến 10 cm, cách ngày một lần.', 'Handles heat well. Cut pods at 7 to 10 cm every other day.', '耐热。荚长7至10厘米时隔日采收。') },
  { id: 'dau-tay', name: t('Dâu tây (cây giống)', 'Strawberry (plants)', '草莓（种苗）'), group: 'fruit', sow: s('000000001220', '000000000011', '000000000000'), days: [60, 75], pot: 3, sun: 6, start: 'cutting', plant: { id: 'fruit-07', path: '/cay-an-trai/dau-tay-chiu-nhiet' },
    tip: t('Trồng từ cây ngó, để tim cây ngang mặt đất. Vùng nóng quanh năm rất khó ra quả.', 'Plant runners with the crown level with the soil. Fruiting is hard in year-round heat.', '用匍匐茎苗，苗心与土面齐平。常年炎热地区难以结果。') },
  // Củ
  { id: 'su-hao', name: t('Su hào', 'Kohlrabi', '苤蓝'), group: 'root', sow: s('100000122221', '100000000122', '100000000122'), days: [65, 90], pot: 5, sun: 5, start: 'nursery', src: { north: 'nnmt-winter' },
    tip: t('Thu khi củ to bằng nắm tay, để lâu dễ bị xơ.', 'Harvest at fist size; larger bulbs turn woody.', '长到拳头大即收，过大易木质化。') },
  { id: 'ca-rot', name: t('Cà rốt', 'Carrot', '胡萝卜'), group: 'root', sow: s('100000012221', '200000000012', '100000000012'), days: [90, 110], pot: 10, sun: 6, start: 'direct', src: { north: 'nnmt-winter' },
    tip: t('Chậu sâu từ 25 cm, giá thể tơi không sỏi. Không cấy lại cây con.', 'Use a pot at least 25 cm deep with loose, stone-free mix. Never transplant.', '盆深25厘米以上，基质疏松无石子。切勿移栽。') },
  { id: 'cu-cai', name: t('Củ cải trắng', 'Daikon radish', '白萝卜'), group: 'root', sow: s('110000022221', '210000000012', '210000000122'), days: [45, 60], pot: 10, sun: 5, start: 'direct',
    tip: t('Tỉa sớm còn một cây mỗi hốc để củ có chỗ phình.', 'Thin early to one plant per hole so roots can swell.', '尽早间苗，每穴留一株，根部才能膨大。') },
  { id: 'khoai-tay', name: t('Khoai tây', 'Potato', '马铃薯'), group: 'root', sow: s('000000000220', '000000000011', '000000000000'), days: [80, 90], pot: 20, sun: 6, start: 'bulb', src: { north: 'vaas-potato' },
    tip: t('Miền Bắc tốt nhất từ 25/10 đến 15/11. Vun thêm đất khi thân cao để củ không bị xanh.', 'In the North, 25 Oct to 15 Nov is best. Hill up soil so tubers do not turn green.', '北部最佳为10月25日至11月15日。随植株增高培土，防薯块变绿。') },
  { id: 'toi', name: t('Tỏi', 'Garlic', '大蒜'), group: 'root', sow: s('000000002210', '000000000121', '000000000121'), days: [120, 135], pot: 3, sun: 6, start: 'bulb', src: { north: 'nnmt-winter' },
    tip: t('Tách tép to, trồng đầu nhọn lên trên. Ngừng tưới 2 tuần trước khi thu.', 'Plant large cloves pointed end up. Stop watering 2 weeks before harvest.', '选大瓣，尖端朝上种植。采收前2周停止浇水。') },
  // Hoa
  { id: 'cuc-van-tho', name: t('Cúc vạn thọ', 'Marigold', '万寿菊'), group: 'flower', sow: s('122211122111', '222110000121', '211111111122'), days: [60, 70], pot: 5, sun: 6, start: 'nursery',
    tip: t('Bấm ngọn khi có 4 đến 5 cặp lá để cây ra nhiều bông.', 'Pinch at 4 to 5 leaf pairs for more blooms.', '长到4至5对叶时打顶，可多开花。') },
];
