/** Nội dung ba ngôn ngữ của trang Giá thế giới và Giá phân bón, dùng chung cho giao diện và trang cho bot */
import type { L10n } from './cropCalendar.ts';

const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });

export interface WorldItem {
  key: string;
  name: L10n;
  /** Loại hàng và nơi giao trong định nghĩa của Ngân hàng Thế giới */
  spec: L10n;
  unit: 'kg' | 't';
}

export const WORLD_UNITS: Record<WorldItem['unit'], L10n> = {
  kg: t('USD/kg', 'USD/kg', '美元/公斤'),
  t: t('USD/tấn', 'USD/tonne', '美元/吨'),
};

export const WORLD_SOURCE = {
  name: t('Ngân hàng Thế giới, bảng giá hàng hóa hàng tháng', 'World Bank, monthly commodity prices', '世界银行月度大宗商品价格'),
  url: 'https://www.worldbank.org/en/research/commodity-markets',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
};

/** Bốn mục đầu hiện thành ô lớn */
export const WORLD_CROPS: WorldItem[] = [
  { key: 'coffee-robusta', name: t('Cà phê Robusta', 'Robusta coffee', '罗布斯塔咖啡'), spec: t('chỉ số của Tổ chức Cà phê Quốc tế', 'International Coffee Organization indicator', '国际咖啡组织指标价'), unit: 'kg' },
  { key: 'rice-vn5', name: t('Gạo Việt Nam 5% tấm', 'Vietnamese rice, 5% broken', '越南5%碎米'), spec: t('giá xuất khẩu giao tại cảng', 'export price, free on board', '出口离岸价'), unit: 't' },
  { key: 'rubber-tsr20', name: t('Cao su TSR20', 'Rubber, TSR20', '橡胶TSR20'), spec: t('sàn Singapore, kỳ hạn gần nhất', 'Singapore exchange, nearest contract', '新加坡交易所近月合约'), unit: 'kg' },
  { key: 'cocoa', name: t('Ca cao', 'Cocoa', '可可'), spec: t('giá của Tổ chức Ca cao Quốc tế', 'International Cocoa Organization price', '国际可可组织价格'), unit: 'kg' },
  { key: 'coffee-arabica', name: t('Cà phê Arabica', 'Arabica coffee', '阿拉比卡咖啡'), spec: t('chỉ số của Tổ chức Cà phê Quốc tế', 'International Coffee Organization indicator', '国际咖啡组织指标价'), unit: 'kg' },
  { key: 'rice-thai5', name: t('Gạo Thái Lan 5% tấm', 'Thai rice, 5% broken', '泰国5%碎米'), spec: t('giao tại cảng Bangkok', 'free on board, Bangkok', '曼谷离岸价'), unit: 't' },
  { key: 'rubber-rss3', name: t('Cao su RSS3', 'Rubber, RSS3', '橡胶RSS3'), spec: t('sàn Singapore, kỳ hạn gần nhất', 'Singapore exchange, nearest contract', '新加坡交易所近月合约'), unit: 'kg' },
  { key: 'maize', name: t('Ngô', 'Maize', '玉米'), spec: t('ngô vàng Mỹ, giao tại vịnh Mexico', 'US yellow no. 2, free on board US Gulf', '美国2号黄玉米，美湾离岸价'), unit: 't' },
  { key: 'soybeans', name: t('Đậu tương', 'Soybeans', '大豆'), spec: t('đậu tương Mỹ, giao tại vịnh Mexico', 'US origin, free on board US Gulf', '美国大豆，美湾离岸价'), unit: 't' },
  { key: 'sugar', name: t('Đường thô', 'Raw sugar', '原糖'), spec: t('giá theo Hiệp định Đường Quốc tế', 'International Sugar Agreement price', '国际糖协定价格'), unit: 'kg' },
];

export const WORLD_FERTILIZERS: WorldItem[] = [
  { key: 'urea', name: t('Urê', 'Urea', '尿素'), spec: t('giao tại Trung Đông', 'free on board, Middle East', '中东离岸价'), unit: 't' },
  { key: 'dap', name: t('DAP', 'DAP', '磷酸二铵'), spec: t('giao tại vịnh Mexico, Mỹ', 'free on board, US Gulf', '美湾离岸价'), unit: 't' },
  { key: 'kcl', name: t('Kali clorua', 'Potassium chloride', '氯化钾'), spec: t('giao tới Brazil', 'delivered to Brazil', '巴西到岸价'), unit: 't' },
  { key: 'tsp', name: t('Supe lân kép (TSP)', 'Triple superphosphate (TSP)', '重过磷酸钙（TSP）'), spec: t('nhập khẩu vào vịnh Mexico, Mỹ', 'imported at the US Gulf', '美湾进口价'), unit: 't' },
];

/** api/og_render.php giữ bản sao của các chuỗi này */
export const WORLD_SEO = {
  title: t(
    'Giá Nông Sản Thế Giới: Cà Phê, Gạo, Cao Su, Ca Cao | Yêu Trồng Cây',
    'World Crop Prices: Coffee, Rice, Rubber, Cocoa | Yeu Trong Cay',
    '国际农产品价格：咖啡、大米、橡胶、可可 | YeuTrongCay',
  ),
  description: t(
    'Giá thế giới theo tháng của cà phê, gạo, cao su, ca cao, ngô, đậu tương và đường trong 5 năm, lấy từ Ngân hàng Thế giới, kèm cách đọc cho nhà vườn.',
    'Five years of monthly world prices for coffee, rice, rubber, cocoa, maize, soybeans and sugar from the World Bank, with notes on how growers can use them.',
    '世界银行发布的咖啡、大米、橡胶、可可、玉米、大豆和食糖近五年月度国际价格，并说明种植者如何参考。',
  ),
};

export const FERTILIZER_SEO = {
  title: t(
    'Giá Phân Bón: Urê, DAP, Kali và Cách So Giá Đại Lý | Yêu Trồng Cây',
    'Fertilizer Prices in Vietnam: Urea, DAP, Potash | Yeu Trong Cay',
    '越南化肥价格：尿素、磷酸二铵、钾肥 | YeuTrongCay',
  ),
  description: t(
    'Nhập giá đại lý báo để biết đắt hay rẻ so với mức tham khảo, tính một bao NPK đáng giá bao nhiêu và xem giá urê, DAP, kali thế giới 5 năm qua.',
    'Check a dealer quote against dated reference prices in Vietnam, work out what a bag of NPK is worth, and follow five years of world urea, DAP and potash prices.',
    '将经销商报价与注明日期的参考价对比，估算一袋NPK的价值，并查看近五年尿素、磷酸二铵和钾肥的国际价格。',
  ),
};

export const WORLD_FAQS: { q: L10n; a: L10n }[] = [
  {
    q: t('Vì sao giá thế giới khác giá bán ở vườn?', 'Why is the world price different from the farm price?', '为什么国际价格与地头价不同？'),
    a: t(
      'Giá thế giới là giá của hàng đã chế biến, phân loại và giao tại cảng hoặc trên sàn. Giá ở vườn phải trừ tiền vận chuyển, chế biến, hao hụt và lãi của các khâu trung gian. Hãy dùng trang này để xem xu hướng, không dùng để trả giá.',
      'World prices are for processed, graded goods at a port or on an exchange. Transport, processing, losses and traders\' margins come out before the farm price. Use this page to follow the trend, not to settle a sale.',
      '国际价格针对已加工、分级并在港口或交易所交割的货物。地头价还需扣除运输、加工、损耗和中间环节利润。本页用于看趋势，不宜直接用来议价。',
    ),
  },
  {
    q: t('Bao lâu có số mới?', 'How often is it updated?', '多久更新一次？'),
    a: t(
      'Mỗi tháng một lần. Ngân hàng Thế giới thường công bố giá trung bình của tháng trước vào đầu tháng sau, nên đây không phải giá trong ngày.',
      'Once a month. The World Bank usually posts the average for the previous month early in the next one, so these are not daily prices.',
      '每月一次。世界银行通常在月初公布上个月的平均价，因此这不是当日价格。',
    ),
  },
  {
    q: t('Sao không có hồ tiêu và sầu riêng?', 'Why are pepper and durian missing?', '为什么没有胡椒和榴莲？'),
    a: t(
      'Bảng giá của Ngân hàng Thế giới không theo dõi hai mặt hàng này, và mình chưa tìm được nguồn quốc tế công khai nào đủ tin cậy. Giá trong nước của cả hai có ở trang Giá nông sản hôm nay.',
      'The World Bank does not track them, and we have not found another open international source that is reliable enough. Prices inside Vietnam for both are on the Farm prices today page.',
      '世界银行的价格表不包含这两种产品，我们也尚未找到足够可靠的公开国际来源。两者的越南国内价格见“今日农产品价格”页面。',
    ),
  },
];

/** Khảo sát cửa hàng vật tư ở TP Cần Thơ và ĐBSCL. Cập nhật bằng tay: sửa ngày, nguồn và giá cùng lúc */
export const FERTILIZER_REF_DATE = '2026-12-17';
export const FERTILIZER_REF_SOURCE = {
  name: t('Báo Cần Thơ, 17/12/2026', 'Can Tho Newspaper, 17 Dec 2026', '芹苴报，2026年12月17日'),
  url: 'https://www.vietnam.vn/phan-bon-ha-nhiet-nhung-van-con-o-muc-cao',
};

export type FertilizerId = 'urea' | 'dap' | 'kali' | 'npk-20-20-15' | 'npk-16-16-8';
/** Đồng mỗi bao 50 kg, khoảng giá bán lẻ */
export const FERTILIZER_REFS: { id: FertilizerId; name: L10n; brands: L10n; lo: number; hi: number }[] = [
  { id: 'urea', name: t('Urê', 'Urea', '尿素'), brands: t('Cà Mau, Phú Mỹ, hàng Trung Quốc', 'Ca Mau, Phu My, Chinese brands', '金瓯、富美、中国产'), lo: 620_000, hi: 700_000 },
  { id: 'dap', name: t('DAP', 'DAP', '磷酸二铵'), brands: t('Cà Mau, Tường Phong, Hồng Hà, Hàn Quốc', 'Ca Mau, Tuong Phong, Hong Ha, Korean', '金瓯、祥丰、红河、韩国产'), lo: 1_440_000, hi: 1_650_000 },
  { id: 'kali', name: t('Kali', 'Potash', '钾肥'), brands: t('nhiều loại phổ biến', 'common brands', '多种常见品牌'), lo: 580_000, hi: 650_000 },
  { id: 'npk-20-20-15', name: t('NPK 20-20-15', 'NPK 20-20-15', 'NPK 20-20-15'), brands: t('Đầu Trâu, Con Cò', 'Dau Trau, Con Co', '牛头牌、鹳牌'), lo: 1_050_000, hi: 1_090_000 },
  { id: 'npk-16-16-8', name: t('NPK 16-16-8', 'NPK 16-16-8', 'NPK 16-16-8'), brands: t('Con Cò, Việt Nhật', 'Con Co, Viet Nhat', '鹳牌、越日'), lo: 855_000, hi: 875_000 },
];

/** Dự báo tháng 10/2026 của Ngân hàng Thế giới, theo báo Dân trí */
export const FERTILIZER_OUTLOOK_SOURCE = {
  name: t('Báo Dân trí, 14/12/2026', 'Dan Tri newspaper, 14 Dec 2026', 'Dan Tri报，2026年12月14日'),
  url: 'https://dantri.com.vn/kinh-doanh/ure-the-gioi-lao-doc-hon-50-vi-sao-chi-phi-phan-bon-trong-nuoc-van-cao-20261214111621487.htm',
};
export const FERTILIZER_OUTLOOK: { name: L10n; y2026: number; y2027: number }[] = [
  { name: t('Urê', 'Urea', '尿素'), y2026: 21, y2027: -16 },
  { name: t('DAP', 'DAP', '磷酸二铵'), y2026: 7, y2027: -18 },
  { name: t('Chung các loại phân bón', 'All fertilizers', '化肥总体'), y2026: 14, y2027: -12 },
];

export const FERTILIZER_FAQS: { q: L10n; a: L10n }[] = [
  {
    q: t('Đây có phải giá hôm nay không?', 'Are these today\'s prices?', '这是今天的价格吗？'),
    a: t(
      'Không. Giá trong nước ghi theo ngày của bài báo làm nguồn, giá thế giới là trung bình tháng. Nhiều bảng "giá phân bón hôm nay" trên mạng lặp lại cùng một con số suốt nhiều tháng, nên trang này ghi rõ ngày và nguồn để bạn tự cân nhắc.',
      'No. Prices in Vietnam carry the date of the news report they come from, and world prices are monthly averages. Many "fertilizer price today" tables online repeat the same numbers for months, so this page states the date and source instead.',
      '不是。国内价格标注的是来源报道的日期，国际价格为月平均价。网上许多“今日化肥价格”表数月重复同一数字，因此本页写明日期和来源，供您自行判断。',
    ),
  },
  {
    q: t('Urê đã giảm, sao DAP vẫn đắt?', 'Urea has come down, so why is DAP still dear?', '尿素已降价，为何磷酸二铵仍贵？'),
    a: t(
      'Theo Báo Cần Thơ, nhà máy trong nước làm đủ urê và còn dư để xuất khẩu, nên giá đã giảm 300.000 đến 350.000 đồng mỗi bao so với tháng 4 và tháng 5. DAP nhập khẩu thì khan hàng, nguyên liệu đắt và Trung Quốc siết xuất khẩu.',
      'According to Can Tho Newspaper, local plants make enough urea and export the surplus, so it has dropped by 300,000 to 350,000 VND per bag since April and May. Imported DAP is scarce, its raw materials are expensive and China has tightened exports.',
      '据芹苴报报道，国内工厂的尿素产量充足且有余量出口，价格较4月和5月每袋下降30万至35万越南盾。进口磷酸二铵则货源紧缺、原料昂贵，且中国收紧出口。',
    ),
  },
  {
    q: t('Giá rẻ hơn hẳn thì có nên mua không?', 'Should I buy if it is much cheaper?', '价格明显偏低时该买吗？'),
    a: t(
      'Hãy cẩn thận. Kiểm tra bao còn nguyên, nhãn ghi rõ hàm lượng, nơi sản xuất, hạn dùng và khối lượng thật. Lấy hóa đơn và giữ lại vỏ bao, để có căn cứ nếu phân kém chất lượng.',
      'Be careful. Check that the bag is sealed and that the label shows the nutrient content, maker, expiry date and true weight. Get an invoice and keep the empty bag as evidence in case the product is poor.',
      '请谨慎。检查包装是否完好，标签是否写明养分含量、生产商、有效期和实际重量。索取发票并保留空袋，以便出现质量问题时有据可查。',
    ),
  },
  {
    q: t('Sao chưa có thuốc bảo vệ thực vật và hạt giống?', 'Why are pesticides and seeds not listed?', '为什么没有农药和种子价格？'),
    a: t(
      'Giá hai nhóm này khác nhau nhiều theo hãng và quy cách, và chưa có nguồn công khai nào đăng đều. Khi tìm được nguồn đáng tin, trang sẽ bổ sung.',
      'Their prices vary widely by brand and pack size, and no open source publishes them regularly. They will be added once a reliable source is found.',
      '这两类产品的价格因品牌和规格差异很大，且没有定期公布的公开来源。找到可靠来源后会补充。',
    ),
  },
];
