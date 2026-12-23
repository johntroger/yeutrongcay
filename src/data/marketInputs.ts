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

export const FERTILIZER_REF_DATE = '2026-12-14';
export const FERTILIZER_REF_SOURCE = {
  name: t('Báo Dân trí, 14/12/2026', 'Dan Tri newspaper, 14 Dec 2026', 'Dan Tri报，2026年12月14日'),
  url: 'https://dantri.com.vn/kinh-doanh/ure-the-gioi-lao-doc-hon-50-vi-sao-chi-phi-phan-bon-trong-nuoc-van-cao-20261214111621487.htm',
};

export type SingleFertilizerId = 'urea-camau' | 'dap-korea' | 'dap-russia' | 'kali-camau' | 'kali-phumy' | 'lan-lamthao' | 'lan-vandien';
/** Đồng mỗi bao, tính theo bao 50 kg. lo khác hi khi báo ghi khoảng giá */
export const FERTILIZER_REFS: { id: SingleFertilizerId; name: L10n; nutrient: L10n; lo: number; hi: number }[] = [
  { id: 'urea-camau', name: t('Urê Cà Mau', 'Ca Mau urea', '金瓯尿素'), nutrient: t('đạm', 'nitrogen', '氮'), lo: 660_000, hi: 690_000 },
  { id: 'dap-korea', name: t('DAP Hàn Quốc', 'Korean DAP', '韩国磷酸二铵'), nutrient: t('đạm và lân', 'nitrogen and phosphate', '氮和磷'), lo: 1_100_000, hi: 1_100_000 },
  { id: 'dap-russia', name: t('DAP Nga', 'Russian DAP', '俄罗斯磷酸二铵'), nutrient: t('đạm và lân', 'nitrogen and phosphate', '氮和磷'), lo: 1_220_000, hi: 1_270_000 },
  { id: 'kali-camau', name: t('Kali bột Cà Mau', 'Ca Mau potash powder', '金瓯粉状钾肥'), nutrient: t('kali', 'potash', '钾'), lo: 560_000, hi: 560_000 },
  { id: 'kali-phumy', name: t('Kali bột Phú Mỹ', 'Phu My potash powder', '富美粉状钾肥'), nutrient: t('kali', 'potash', '钾'), lo: 545_000, hi: 545_000 },
  { id: 'lan-lamthao', name: t('Lân Lâm Thao', 'Lam Thao superphosphate', '临洮磷肥'), nutrient: t('lân', 'phosphate', '磷'), lo: 305_000, hi: 305_000 },
  { id: 'lan-vandien', name: t('Lân Văn Điển', 'Van Dien fused phosphate', '文典磷肥'), nutrient: t('lân', 'phosphate', '磷'), lo: 315_000, hi: 315_000 },
];
/** Ba loại dùng để tính giá trị một bao NPK */
export const BLEND_BASE = { urea: 'urea-camau', dap: 'dap-korea', kcl: 'kali-camau' } as const;

/** Dự báo tháng 10/2026 của Ngân hàng Thế giới, theo bài báo ở trên */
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
    q: t('Urê thế giới giảm mạnh, sao trong nước vẫn cao?', 'World urea fell sharply, so why is it still dear in Vietnam?', '国际尿素大跌，为何国内仍贵？'),
    a: t(
      'Theo bài báo dẫn ở trên, urê trong nước cơ bản đủ dùng nên ít chạy theo giá thế giới. Kali gần như phải nhập hoàn toàn, còn DAP thì nguồn cung nhập khẩu đang hẹp vì Trung Quốc hạn chế xuất khẩu.',
      'According to the report cited above, Vietnam makes roughly enough urea for itself, so local prices follow the world market less. Potash is almost entirely imported, and DAP imports are tight because China is restricting exports.',
      '据上文引用的报道，越南尿素基本自给，因此受国际价格影响较小。钾肥几乎全部依赖进口，而磷酸二铵因中国限制出口，进口供应偏紧。',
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
