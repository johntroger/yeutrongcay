/** Nhãn và nội dung ba ngôn ngữ của trang Lịch Nông Vụ, dùng chung cho giao diện và trang cho bot */
import type { L10n, CropGroup, Crop } from './cropCalendar.ts';
import type { RegionKey } from './seasonalCalendar.ts';

const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });

export const REGION_LABELS: Record<RegionKey, L10n> = {
  north: t('Miền Bắc', 'Northern Vietnam', '越南北部'),
  central: t('Miền Trung', 'Central Vietnam', '越南中部'),
  south: t('Miền Nam', 'Southern Vietnam', '越南南部'),
};

export const REGION_SHORT: Record<RegionKey, L10n> = {
  north: t('Bắc', 'North', '北部'),
  central: t('Trung', 'Central', '中部'),
  south: t('Nam', 'South', '南部'),
};

const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const monthName = (m: number): L10n => t(`tháng ${m}`, EN_MONTHS[m - 1], `${m}月`);
export const monthShort = (m: number): L10n => t(`T${m}`, EN_MONTHS[m - 1].slice(0, 3), `${m}月`);

export const GROUP_LABELS: Record<CropGroup, L10n> = {
  leaf: t('Rau ăn lá', 'Leafy greens', '叶菜'),
  herb: t('Rau thơm', 'Herbs', '香草'),
  fruit: t('Cây lấy quả', 'Fruiting crops', '果菜'),
  root: t('Củ và rễ', 'Roots and bulbs', '根茎类'),
  flower: t('Hoa', 'Flowers', '花卉'),
};

export const START_LABELS: Record<Crop['start'], L10n> = {
  direct: t('Gieo thẳng vào chậu', 'Sow straight into the pot', '直接播种到盆中'),
  nursery: t('Ươm khay rồi cấy', 'Raise in trays, then transplant', '先育苗后移栽'),
  cutting: t('Giâm cành hoặc trồng cây giống', 'Root cuttings or plant young plants', '扦插或栽种苗'),
  bulb: t('Trồng bằng củ hoặc gốc', 'Plant bulbs, tubers or bases', '用鳞茎、块茎或根部种植'),
};

export const LEVEL_LABELS: L10n[] = [
  t('Nên tránh', 'Avoid', '不宜'),
  t('Gieo được, cần chăm kỹ hơn', 'Possible with extra care', '可种，需多照料'),
  t('Thời điểm chính', 'Prime time', '最佳时期'),
];

/** Theo thứ tự hoàng kinh, 0 = Xuân phân, giống solarTermIndex() */
export const SOLAR_TERMS_ZH: { name: string; advice: string }[] = [
  { name: '春分', advice: '栽种阳台果树（矮番石榴、四季青柠），并施蚯蚓粪。' },
  { name: '清明', advice: '采收第一批香草并晾干，疏剪冠内细枝。' },
  { name: '谷雨', advice: '收集干净雨水浇花，午后雷雨前检查棚架。' },
  { name: '立夏', advice: '中午挂30%遮阳网，清晨浇透水。' },
  { name: '小满', advice: '给幼果套袋，防果蝇叮咬。' },
  { name: '芒种', advice: '引导瓜类藤蔓上架，盆面覆盖木屑保湿。' },
  { name: '夏至', advice: '傍晚日落后补水，盆底放卵石水盘降温。' },
  { name: '小暑', advice: '用砖或架子垫高花盆，避免水泥地烫伤根系。' },
  { name: '大暑', advice: '中午遮阳，每次大雨后检查排水。' },
  { name: '立秋', advice: '整理基质，准备播种迷你卷心菜、羽衣甘蓝和生菜。' },
  { name: '处暑', advice: '追施海藻肥或蚯蚓粪水，促发新叶。' },
  { name: '白露', advice: '天气转凉，播种第一批喜凉蔬菜，并摘除老叶通风。' },
  { name: '秋分', advice: '压条繁殖月季，扦插南洋参和守宫木。' },
  { name: '寒露', advice: '减少浇水，盆面干了再浇。' },
  { name: '霜降', advice: '根部覆盖腐熟有机肥保温，为怕冷植物准备挡风棚。' },
  { name: '立冬', advice: '改在上午9至10点有阳光时浇水，避免晚间浇水冻根。' },
  { name: '小雪', advice: '追施钾肥，促进菊花、月季和杜鹃在春节前孕蕾。' },
  { name: '大雪', advice: '气温低于13°C的寒潮天少浇水。' },
  { name: '冬至', advice: '从当年春节日期倒推，安排桃花和黄梅的摘叶时间。' },
  { name: '小寒', advice: '上午10点有阳光时少量浇水，为花盆挡住北风。' },
  { name: '大寒', advice: '用稻草或炭化稻壳覆盖根部保温，剪去老枝迎新芽。' },
  { name: '立春', advice: '适合扦插香草，也适合给植物换大盆。' },
  { name: '雨水', advice: '空气潮湿时少浇水，垫高盆底，防止嫩根积水。' },
  { name: '惊蛰', advice: '挂黄色粘虫板，并提前喷印楝油防蚜虫。' },
];

export const CALENDAR_SEO = {
  title: t(
    'Lịch Nông Vụ 12 Tháng 3 Miền: Tháng Này Trồng Cây Gì? | Yêu Trồng Cây',
    'Vietnam Planting Calendar: What to Sow Each Month by Region | Yeu Trong Cay',
    '越南三地12个月种植日历：本月种什么？ | YeuTrongCay',
  ),
  description: t(
    'Tra tháng này nên gieo cây gì ở miền Bắc, Trung, Nam: 36 loại rau, củ, quả, hoa trồng chậu, ngày thu hoạch, việc cần làm, tiết khí và cách tính ngược cho kịp Tết.',
    'See what to sow this month in Northern, Central and Southern Vietnam: 36 container crops, harvest dates, monthly tasks, solar terms and a countdown planner for Tet.',
    '查询越南北部、中部、南部本月适合播种的作物：36种盆栽蔬果花卉、收获日期、每月农事、节气，以及春节倒推计划。',
  ),
};

export const CALENDAR_FAQS: { q: L10n; a: L10n }[] = [
  {
    q: t('Mùa đông miền Bắc trồng rau gì trong chậu?', 'What vegetables grow in pots during the northern winter?', '越南北部冬季盆栽种什么菜？'),
    a: t(
      'Từ tháng 10 đến tháng 12, các loại cải, xà lách, cải cúc, rau mùi, thì là và hành lá đều vào thời điểm chính. Su hào, cải bắp nên trồng xong trong tháng 11, khoai tây nên đặt củ từ 25/10 đến 15/11. Rau muống, mồng tơi và rau đay gần như ngừng lớn khi trời lạnh, hãy đợi tháng 3 hoặc tháng 4.',
      'From October to December, mustard greens, lettuce, garland chrysanthemum, coriander, dill and spring onion are all in prime time. Finish planting kohlrabi and cabbage in November, and plant potatoes between 25 October and 15 November. Water spinach, Malabar spinach and jute mallow nearly stop growing in the cold, so wait for March or April.',
      '10月至12月是芥菜、生菜、茼蒿、香菜、莳萝和小葱的最佳时期。苤蓝和卷心菜宜在11月种完，马铃薯宜在10月25日至11月15日下种。空心菜、木耳菜和黄麻叶遇冷几乎停止生长，请等到3月或4月。',
    ),
  },
  {
    q: t('Miền Trung mùa mưa bão có nên gieo hạt không?', 'Should I sow during the Central Vietnam storm season?', '越南中部雨季和台风季适合播种吗？'),
    a: t(
      'Tháng 10 và tháng 11 là hai tháng mưa nhiều nhất ở Đà Nẵng, trung bình khoảng 630 mm và 450 mm, nên hạt gieo ngoài trời rất dễ úng và trôi. Hãy ươm cây con dưới mái che rồi trồng ra khi mưa giảm. Vụ đông xuân thuận nhất là từ tháng 12 đến tháng 2.',
      'October and November are the wettest months in Da Nang, averaging about 630 mm and 450 mm, so seeds sown outdoors rot or wash away. Raise seedlings under cover and plant out when the rain eases. The winter-spring season from December to February is the most reliable.',
      '10月和11月是岘港雨量最多的两个月，平均约630毫米和450毫米，露天播种容易烂种或被冲走。建议在棚下育苗，等雨势减弱再定植。12月至2月的冬春季最稳妥。',
    ),
  },
  {
    q: t('Ở miền Nam có trồng được xà lách, cải bắp không?', 'Can lettuce and cabbage grow in Southern Vietnam?', '越南南部能种生菜和卷心菜吗？'),
    a: t(
      'Được, nếu gieo vào đầu mùa khô, khoảng tháng 11 đến tháng 1, khi đêm mát hơn. Chọn giống chịu nhiệt, cho cây nắng sáng và che nắng trưa. Gieo vào tháng 3 đến tháng 9 thì xà lách dễ trổ ngồng, còn cải bắp khó cuốn.',
      'Yes, if you sow early in the dry season, around November to January, when nights are cooler. Pick heat-tolerant varieties, give morning sun and shade at midday. From March to September lettuce tends to bolt and cabbage rarely forms a head.',
      '可以，但要在旱季初期播种，大约11月至次年1月，那时夜间较凉。选耐热品种，保证晨光，中午遮阴。3月至9月播种，生菜易抽薹，卷心菜难以结球。',
    ),
  },
  {
    q: t('Trồng rau gì để kịp ăn Tết?', 'Which vegetables will be ready for Tet?', '种什么菜能赶上春节？'),
    a: t(
      'Tính ngược từ mùng 1 Tết: rau cải, rau muống cần khoảng 30 đến 40 ngày, xà lách và rau mùi 35 đến 50 ngày, cúc vạn thọ 60 đến 70 ngày, cà chua bi 75 đến 90 ngày. Phần tính ngày trên trang tự lấy ngày Tết sắp tới và cho biết cây nào còn kịp ở miền của bạn.',
      'Count back from the first day of Tet: mustard greens need about 30 to 40 days, lettuce and coriander 35 to 50, marigold 60 to 70, cherry tomato 75 to 90. The planner on this page uses the next Tet date and shows which crops still fit in your region.',
      '从大年初一倒推：芥菜约需30至40天，生菜和香菜35至50天，万寿菊60至70天，樱桃番茄75至90天。本页的日期计算器会自动采用下一个春节的日期，并显示您所在地区还来得及种的作物。',
    ),
  },
  {
    q: t('Có cần gieo hạt theo tuần trăng không?', 'Do I need to sow by the moon?', '需要按月相播种吗？'),
    a: t(
      'Không bắt buộc. Một bài tổng quan năm 2020 trên tạp chí Agronomy không tìm thấy bằng chứng khoa học đáng tin cậy cho việc gieo trồng theo pha trăng. Trang vẫn ghi ngày âm lịch để bạn tiện xem Tết và rằm, còn thời điểm gieo dựa vào nhiệt độ và lượng mưa.',
      'No. A 2020 review in the journal Agronomy found no reliable scientific evidence for planting by moon phase. This page still shows lunar dates so you can follow Tet and the full moon, but sowing times are based on temperature and rainfall.',
      '不需要。2020年《Agronomy》期刊的一篇综述没有找到按月相种植的可靠科学证据。本页仍标注农历日期，方便查看春节和十五，但播种时间以气温和降雨为准。',
    ),
  },
  {
    q: t('Lịch này có dùng cho Đà Lạt, Sa Pa hay Tây Nguyên không?', 'Does this calendar work for Da Lat, Sa Pa or the Central Highlands?', '这份日历适用于大叻、沙坝或西原地区吗？'),
    a: t(
      'Không dùng trực tiếp được. Lịch dựa trên khí hậu Hà Nội, Đà Nẵng và TP.HCM. Vùng cao mát hơn nhiều nên rau ưa lạnh trồng được dài hơn trong năm, còn cây ưa nóng chậm lớn. Ngay ở đồng bằng, thời điểm thật có thể lệch 2 đến 3 tuần tùy năm.',
      'Not directly. It is based on the climates of Hanoi, Da Nang and Ho Chi Minh City. Highlands are much cooler, so cool-season greens have a longer season there and heat lovers grow slowly. Even in the lowlands, real timing can shift by 2 to 3 weeks from year to year.',
      '不能直接套用。日历以河内、岘港和胡志明市的气候为基础。高地凉爽得多，喜凉蔬菜的种植期更长，喜热作物生长较慢。即使在平原，每年的实际时间也可能相差2至3周。',
    ),
  },
];
