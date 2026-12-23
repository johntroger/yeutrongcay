/** Nhãn và nội dung ba ngôn ngữ của hai trang Thị Trường, dùng chung cho giao diện và trang cho bot */
import type { L10n } from './cropCalendar.ts';

export { MARKET_PATHS, MARKET_TABS } from './marketMenu.ts';

const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });

export type MarketCropId = 'coffee' | 'pepper' | 'durian';

export const BULLETIN_BASE = 'https://socongthuong.daklak.gov.vn/vi/news/thong-tin-gia-ca-thi-truong/';
export const PRICE_SOURCE = t('Sở Công Thương tỉnh Đắk Lắk', 'Dak Lak Department of Industry and Trade', '多乐省工贸厅');

const DAKLAK = t('Đắk Lắk', 'Dak Lak', '多乐省');
const GIALAI = t('Gia Lai', 'Gia Lai', '嘉莱省');
const DAKNONG = t('Đắk Nông cũ (nay thuộc Lâm Đồng)', 'Former Dak Nong (now in Lam Dong)', '原多农省（现属林同省）');

export interface MarketCrop {
  id: MarketCropId;
  name: L10n;
  unit: L10n;
  /** Dòng đầu tiên là giá đại diện trên ô chọn cây */
  series: { key: string; label: L10n }[];
}

export const MARKET_CROPS: MarketCrop[] = [
  {
    id: 'coffee',
    name: t('Cà phê', 'Coffee', '咖啡'),
    unit: t('cà phê nhân xô, giá trung bình', 'unsorted green beans, average price', '混级生豆，平均价'),
    series: [
      { key: 'coffee-daklak', label: DAKLAK },
      { key: 'coffee-gialai', label: GIALAI },
      { key: 'coffee-daknong', label: DAKNONG },
    ],
  },
  {
    id: 'pepper',
    name: t('Hồ tiêu', 'Black pepper', '胡椒'),
    unit: t('giá thu mua', 'buying price', '收购价'),
    series: [
      { key: 'pepper-daklak', label: DAKLAK },
      { key: 'pepper-gialai', label: GIALAI },
      { key: 'pepper-daknong', label: DAKNONG },
      { key: 'pepper-baria', label: t('Bà Rịa - Vũng Tàu', 'Ba Ria - Vung Tau', '巴地头顿') },
      { key: 'pepper-binhphuoc', label: t('Bình Phước', 'Binh Phuoc', '平福') },
    ],
  },
  {
    id: 'durian',
    name: t('Sầu riêng', 'Durian', '榴莲'),
    unit: t('giá tham khảo theo giống và loại', 'reference price by variety and grade', '按品种和等级的参考价'),
    series: [
      { key: 'durian-thai-a-mekong', label: t('Thái loại A, ĐBSCL', 'Monthong grade A, Mekong Delta', '金枕A级，湄公河三角洲') },
      { key: 'durian-thai-b-mekong', label: t('Thái loại B, ĐBSCL', 'Monthong grade B, Mekong Delta', '金枕B级，湄公河三角洲') },
      { key: 'durian-ri6-a-mekong', label: t('Ri6 loại A, ĐBSCL', 'Ri6 grade A, Mekong Delta', 'Ri6 A级，湄公河三角洲') },
      { key: 'durian-ri6-b-mekong', label: t('Ri6 loại B, ĐBSCL', 'Ri6 grade B, Mekong Delta', 'Ri6 B级，湄公河三角洲') },
      { key: 'durian-thai-a-daklak', label: t('Thái loại A, Đắk Lắk', 'Monthong grade A, Dak Lak', '金枕A级，多乐省') },
      { key: 'durian-thai-a-gialai', label: t('Thái loại A, Gia Lai', 'Monthong grade A, Gia Lai', '金枕A级，嘉莱省') },
      { key: 'durian-thai-a-lamdong', label: t('Thái loại A, Lâm Đồng', 'Monthong grade A, Lam Dong', '金枕A级，林同省') },
    ],
  },
];

/** api/og_render.php giữ bản sao của các chuỗi này */
export const PRICES_SEO = {
  title: t(
    'Giá Nông Sản Hôm Nay: Cà Phê, Hồ Tiêu, Sầu Riêng | Yêu Trồng Cây',
    'Vietnam Farm Prices Today: Coffee, Pepper, Durian | Yeu Trong Cay',
    '越南今日农产品价格：咖啡、胡椒、榴莲 | YeuTrongCay',
  ),
  description: t(
    'Xem giá cà phê, hồ tiêu, sầu riêng theo từng vùng, mức tăng giảm so với bản tin trước và một tháng trước, kèm nguồn Sở Công Thương Đắk Lắk cho từng ngày.',
    'Coffee, black pepper and durian prices by region in Vietnam, with changes since the last bulletin and the last month, each linked to its official source.',
    '按产区查看越南咖啡、胡椒和榴莲价格，以及与上期公告和一个月前相比的涨跌，每个日期均附官方来源链接。',
  ),
};

export const OVERSUPPLY_SEO = {
  title: t(
    'Cảnh Báo Dư Cung Nông Sản: Cây Nào Dễ Mất Giá? | Yêu Trồng Cây',
    'Crop Oversupply Warnings in Vietnam: What May Lose Value | Yeu Trong Cay',
    '越南农产品供过于求预警：哪些作物易跌价？ | YeuTrongCay',
  ),
  description: t(
    'Sầu riêng, mít, cam sành, dưa hấu, ớt, dứa từng rớt giá trong năm 2026 vì sao. Trả lời 7 câu hỏi để tự kiểm tra rủi ro trước khi xuống giống.',
    'Why durian, jackfruit, oranges, watermelon, chili and pineapple prices fell in 2026, plus 7 questions to check your own risk before planting.',
    '2026年榴莲、菠萝蜜、橙子、西瓜、辣椒和菠萝为何跌价，并用7个问题在种植前自查风险。',
  ),
};

export const PRICE_FAQS: { q: L10n; a: L10n }[] = [
  {
    q: t('Giá này lấy từ đâu?', 'Where do these prices come from?', '这些价格来自哪里？'),
    a: t(
      'Từ bảng giá nông sản do Sở Công Thương tỉnh Đắk Lắk đăng vào các ngày làm việc. Mỗi ngày trong bảng đều có liên kết tới bản tin gốc.',
      'From the farm price bulletins that the Dak Lak Department of Industry and Trade posts on working days. Every date in the table links to its original bulletin.',
      '来自多乐省工贸厅在工作日发布的农产品价格公告。表中每个日期都链接到原始公告。',
    ),
  },
  {
    q: t('Tôi có bán được đúng giá này không?', 'Will I get exactly this price?', '我能按这个价格卖出吗？'),
    a: t(
      'Chưa chắc. Nguồn ghi đây là giá tham khảo. Giá thật ở vườn còn tùy độ ẩm, tạp chất, kích cỡ, quãng đường và người mua. Hãy hỏi thêm ít nhất hai nơi thu mua gần mình trước khi bán.',
      'Not necessarily. The source marks these as reference prices. What you are paid depends on moisture, impurities, size, distance and the buyer. Ask at least two local buyers before you sell.',
      '不一定。来源注明这些是参考价。实际成交价还取决于水分、杂质、大小、运输距离和买家。出售前请至少询问两家本地收购商。',
    ),
  },
  {
    q: t('Vì sao có ngày không có giá?', 'Why are some days missing?', '为什么有些日期没有价格？'),
    a: t(
      'Nguồn không đăng vào cuối tuần, ngày nghỉ và đôi khi bỏ một ngày. Nếu bản tin gõ sai một con số thì ô đó cũng được để trống, không tự đoán.',
      'The source does not post on weekends or holidays and sometimes skips a day. If a bulletin contains a mistyped number, that entry is left blank rather than guessed.',
      '来源在周末和节假日不发布，有时也会漏一天。如果公告中的数字有录入错误，该项会留空，不作猜测。',
    ),
  },
  {
    q: t('Vì sao vài dòng sầu riêng không đổi giá?', 'Why do some durian rows never change?', '为什么有些榴莲价格一直不变？'),
    a: t(
      'Nguồn ghi cùng một con số trong nhiều bản tin liên tiếp. Có thể lúc đó địa phương đã hết vụ hoặc giá chưa được khảo sát lại. Bảng ghi rõ giá đứng yên từ ngày nào để bạn cân nhắc.',
      'The source repeats the same number across many bulletins. The region may be out of season, or the price may not have been surveyed again. The table shows the date since which the price has not moved.',
      '来源在多期公告中重复同一数字。可能是当地已过产季，也可能是价格尚未重新调查。表中会注明价格从哪天起未变。',
    ),
  },
];

export const NEWS_SOURCES = {
  baocantho: {
    url: 'https://baocantho.com.vn/khong-mo-rong-dien-tich-trong-sau-rieng-menh-lenh-tai-thiet-nganh-hang-ti-do-a212960.html',
    name: t('Báo Cần Thơ, 19/8/2026', 'Can Tho Newspaper, 19 Aug 2026', '芹苴报，2026年8月19日'),
  },
  vnbusiness: {
    url: 'https://vnbusiness.vn/san-xuat-doc-canh-canh-bac-rui-ro-cua-nong-dan-va-htx.html',
    name: t('VnBusiness, 23/6/2026', 'VnBusiness, 23 Jun 2026', 'VnBusiness，2026年6月23日'),
  },
  laodong: {
    url: 'https://news.laodong.vn/kinh-doanh/gia-ot-giam-hon-chuc-lan-so-voi-nam-ngoai-nong-dan-quang-ngai-thua-lo-nang-1683066.ldo',
    name: t('Báo Lao Động, 11/4/2026', 'Lao Dong Newspaper, 11 Apr 2026', '劳动报，2026年4月11日'),
  },
  vnexpress: {
    url: 'https://vnexpress.net/gia-nhieu-trai-cay-lao-doc-5069330.html',
    name: t('VnExpress, số liệu quý I/2026', 'VnExpress, first-quarter 2026 data', 'VnExpress，2026年第一季度数据'),
  },
} as const;

export interface OversupplyCase {
  id: string;
  name: L10n;
  when: L10n;
  price: L10n;
  why: L10n;
  sources: (keyof typeof NEWS_SOURCES)[];
}

export const OVERSUPPLY_CASES: OversupplyCase[] = [
  {
    id: 'durian',
    name: t('Sầu riêng', 'Durian', '榴莲'),
    when: t('Tháng 8/2026', 'August 2026', '2026年8月'),
    price: t(
      'Ri6 có lúc còn 20.000 đến 25.000 đ/kg, trong khi chi phí khoảng 30.000 đến 40.000 đ/kg.',
      'Ri6 fell to VND 20,000 to 25,000 per kg at times, against costs of about VND 30,000 to 40,000.',
      'Ri6一度跌至每公斤2万至2.5万越南盾，而成本约为3万至4万越南盾。',
    ),
    why: t(
      'Cả nước có 200.000 ha, gấp đôi quy hoạch, và mới gần 130.000 ha cho thu. Khoảng 90% giá trị xuất khẩu đi Trung Quốc. Chính phủ yêu cầu không mở rộng thêm diện tích.',
      'Vietnam has 200,000 ha, twice the plan, and only about 130,000 ha are bearing so far. Around 90% of export value goes to China. The government has asked growers not to expand further.',
      '全国种植20万公顷，是规划的两倍，目前仅约13万公顷投产。约90%的出口额依赖中国市场。政府要求不再扩大面积。',
    ),
    sources: ['baocantho'],
  },
  {
    id: 'jackfruit',
    name: t('Mít', 'Jackfruit', '菠萝蜜'),
    when: t('Tháng 6/2026', 'June 2026', '2026年6月'),
    price: t(
      'Từ mức 45.000 đến 60.000 đ/kg lúc cao nhất xuống còn 5.000 đ/kg.',
      'Down from a peak of VND 45,000 to 60,000 per kg to VND 5,000.',
      '从最高时每公斤4.5万至6万越南盾跌至5000越南盾。',
    ),
    why: t(
      'Diện tích tăng từ 40.000 ha năm 2021 lên hơn 84.000 ha năm 2026, nguồn cung vượt sức mua.',
      'Planted area grew from 40,000 ha in 2021 to more than 84,000 ha in 2026, and supply outran demand.',
      '种植面积从2021年的4万公顷增至2026年的8.4万公顷以上，供应超过需求。',
    ),
    sources: ['vnbusiness'],
  },
  {
    id: 'orange',
    name: t('Cam sành', 'King orange', '青皮橙'),
    when: t('Nửa đầu năm 2026', 'First half of 2026', '2026年上半年'),
    price: t('Còn 1.000 đến 4.000 đ/kg tại vườn.', 'Down to VND 1,000 to 4,000 per kg at the farm.', '果园价跌至每公斤1000至4000越南盾。'),
    why: t(
      'Tiêu thụ khó khăn, hàng dồn về thị trường trong nước.',
      'Sales were slow and fruit piled up on the domestic market.',
      '销售困难，货源积压在国内市场。',
    ),
    sources: ['vnbusiness', 'vnexpress'],
  },
  {
    id: 'watermelon',
    name: t('Dưa hấu', 'Watermelon', '西瓜'),
    when: t('Quý I/2026', 'First quarter of 2026', '2026年第一季度'),
    price: t('Có lúc còn 1.000 đến 5.000 đ/kg ở một số vùng trồng.', 'As low as VND 1,000 to 5,000 per kg in some growing areas.', '部分产区一度跌至每公斤1000至5000越南盾。'),
    why: t(
      'Kim ngạch xuất khẩu giảm khoảng 12% so với cùng kỳ, phụ thuộc nhiều vào thị trường quen.',
      'Export value fell about 12% from a year earlier, and the crop relies heavily on traditional markets.',
      '出口额同比下降约12%，且高度依赖传统市场。',
    ),
    sources: ['vnexpress'],
  },
  {
    id: 'chili',
    name: t('Ớt', 'Chili', '辣椒'),
    when: t('Tháng 4/2026, Quảng Ngãi', 'April 2026, Quang Ngai', '2026年4月，广义省'),
    price: t(
      'Từ khoảng 50.000 đ/kg cùng kỳ năm trước xuống 5.000 đến 7.000 đ/kg.',
      'Down from about VND 50,000 per kg a year earlier to VND 5,000 to 7,000.',
      '从上年同期每公斤约5万越南盾跌至5000至7000越南盾。',
    ),
    why: t(
      'Đầu ra phụ thuộc Trung Quốc, sức mua giảm trong khi cước vận chuyển tăng.',
      'Sales depend on China, where demand fell while transport costs rose.',
      '销路依赖中国，需求下降而运输成本上升。',
    ),
    sources: ['laodong'],
  },
  {
    id: 'pineapple',
    name: t('Dứa', 'Pineapple', '菠萝'),
    when: t('Tháng 6/2026, Thanh Hóa', 'June 2026, Thanh Hoa', '2026年6月，清化省'),
    price: t('Dứa Queen còn 3.000 đến 5.000 đ/kg.', 'Queen pineapple fell to VND 3,000 to 5,000 per kg.', '皇后菠萝跌至每公斤3000至5000越南盾。'),
    why: t(
      'Nhiều tỉnh như Nghệ An, Ninh Bình cùng mở rộng diện tích một lúc.',
      'Several provinces, including Nghe An and Ninh Binh, expanded planting at the same time.',
      '义安、宁平等多个省份同时扩大了种植面积。',
    ),
    sources: ['vnbusiness'],
  },
];

export interface RiskQuestion {
  id: string;
  q: L10n;
  /** Việc nên làm khi trả lời Có */
  tip: L10n;
}

export const RISK_QUESTIONS: RiskQuestion[] = [
  {
    id: 'high',
    q: t('Bạn chọn cây này chủ yếu vì giá đang cao?', 'Are you choosing this crop mainly because its price is high now?', '您选择这种作物主要是因为现在价格高吗？'),
    tip: t('Tính lãi lỗ theo giá thấp nhất vài năm gần đây, đừng theo giá hôm nay.', 'Work out your profit at the lowest price of recent years, not at today\'s price.', '按近几年的最低价计算盈亏，不要按今天的价格。'),
  },
  {
    id: 'neighbours',
    q: t('Nhiều vườn quanh bạn cũng đang trồng mới cây này?', 'Are many farms around you planting the same crop?', '周围很多果园也在新种这种作物吗？'),
    tip: t('Hỏi xã hoặc hợp tác xã xem diện tích trồng mới là bao nhiêu trước khi mua giống.', 'Ask the commune or cooperative how much new area is planted before buying seedlings.', '买苗前先向乡镇或合作社了解新种面积。'),
  },
  {
    id: 'long',
    q: t('Phải chờ hơn một năm mới có thu?', 'Will it take more than a year to harvest?', '需要一年以上才能收获吗？'),
    tip: t('Trồng làm nhiều đợt và xen cây ngắn ngày để có tiền trong lúc chờ.', 'Plant in stages and intercrop short-season plants to earn while you wait.', '分批种植，并套种短期作物，在等待期间保持收入。'),
  },
  {
    id: 'market',
    q: t('Phần lớn sản phẩm bán sang một nước hoặc cho một người mua?', 'Does most of it go to one country or one buyer?', '产品大多卖给一个国家或一个买家吗？'),
    tip: t('Tìm thêm một đầu ra khác như chế biến, chợ trong nước hoặc bán trực tiếp.', 'Find a second outlet, such as processing, local markets or direct sales.', '再找一个销路，例如加工、国内市场或直销。'),
  },
  {
    id: 'contract',
    q: t('Bạn chưa có ai hứa mua trước?', 'Do you have no buyer lined up yet?', '目前还没有预定的买家吗？'),
    tip: t('Hỏi giá và điều kiện của ít nhất hai nơi thu mua, ưu tiên nơi chịu ký hợp đồng.', 'Get prices and terms from at least two buyers, and prefer one that will sign a contract.', '至少向两家收购商了解价格和条件，优先选择愿意签合同的。'),
  },
  {
    id: 'peak',
    q: t('Bạn sẽ thu đúng lúc cả vùng cùng thu?', 'Will you harvest when the whole region harvests?', '您的收获期与整个产区重合吗？'),
    tip: t('Dời ngày xuống giống để tránh chính vụ nếu cây và nguồn nước cho phép.', 'Shift planting away from the main season if the crop and water supply allow it.', '在作物和水源允许的情况下，调整播种期以避开旺季。'),
  },
  {
    id: 'loss',
    q: t('Nếu giá giảm một nửa, bạn sẽ lỗ?', 'Would you lose money if the price halved?', '如果价格跌一半，您会亏本吗？'),
    tip: t('Giảm diện tích thử vụ đầu, và chỉ vay phần trả được khi giá thấp.', 'Start with a smaller area and borrow only what you could repay at a low price.', '第一季先缩小面积试种，只借低价时也能还得起的钱。'),
  },
];
