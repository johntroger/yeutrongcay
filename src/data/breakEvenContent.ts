/** Số mẫu và nội dung trang Chi phí và hòa vốn. Mỗi số mẫu đều có nguồn, tính cho 1 ha một vụ hoặc một năm */
import type { L10n } from './cropCalendar.ts';

export { SIM_PATHS, SIM_ROOT, SIM_TABS } from './simulationMenu.ts';

const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });

export interface SimSource {
  name: L10n;
  url: string;
}

export interface CropPreset {
  id: 'coffee' | 'pepper' | 'durian' | 'rice';
  name: L10n;
  /** Bán dưới dạng gì */
  sold: L10n;
  /** Đồng mỗi ha */
  cost: number;
  /** Kg bán được mỗi ha */
  kg: number;
  /** Dòng giá trên trang Giá nông sản. Trống thì dùng price */
  priceKeys: string[];
  priceNote: L10n;
  price?: number;
  /** Mức giá báo chí đã ghi nhận, để thử lại */
  pastPrices: { label: L10n; price: number }[];
  note: L10n;
  sources: SimSource[];
}

export const PRESETS: CropPreset[] = [
  {
    id: 'coffee',
    name: t('Cà phê', 'Coffee', '咖啡'),
    sold: t('cà phê nhân', 'green beans', '生豆'),
    cost: 125_000_000,
    kg: 3_070,
    priceKeys: ['coffee-daklak'],
    priceNote: t('giá cà phê nhân xô ở Đắk Lắk', 'unsorted green beans, Dak Lak', '多乐省混级生豆价'),
    pastPrices: [],
    note: t(
      'Chi phí là mức giữa của khoảng 110 đến 140 triệu đồng/ha/năm mà nông dân Gia Lai tính. Bài báo không nói rõ đã gồm công hái hay chưa, nếu thuê hái thì nên tự cộng thêm. Sản lượng là năng suất bình quân cả nước, 30,7 tạ nhân/ha.',
      'The cost is the middle of the 110 to 140 million VND per hectare per year that growers in Gia Lai report. The article does not say whether picking is included, so add it if you hire pickers. The harvest is the national average yield, 3.07 tonnes of green beans per hectare.',
      '成本取嘉莱省农户估算的每年每公顷1.1亿至1.4亿越南盾的中间值。报道未说明是否包含采摘费，如需雇人采摘请自行加上。产量为全国平均水平，每公顷3.07吨生豆。',
    ),
    sources: [
      { name: t('Báo Thanh Niên, 27/11/2026', 'Thanh Nien newspaper, 27 Nov 2026', '青年报，2026年11月27日'), url: 'https://thanhnien.vn/mua-thu-hoach-ca-phe-nong-dan-lo-don-lo-kep-185261126161548359.htm' },
      { name: t('Báo Nhân Dân, 5/12/2026', 'Nhan Dan newspaper, 5 Dec 2026', '人民报，2026年12月5日'), url: 'https://nhandan.vn/tai-canh-ghep-cai-tao-cay-ca-phe-post1007801.html' },
    ],
  },
  {
    id: 'pepper',
    name: t('Hồ tiêu', 'Black pepper', '胡椒'),
    sold: t('tiêu khô', 'dried pepper', '干胡椒'),
    cost: 157_500_000,
    kg: 2_100,
    priceKeys: ['pepper-daklak'],
    priceNote: t('giá thu mua ở Đắk Lắk', 'buying price, Dak Lak', '多乐省收购价'),
    pastPrices: [],
    note: t(
      'Chi phí tính từ giá thành 70.000 đến 80.000 đồng/kg do ông Hoàng Phước Bính nêu trên Báo Công Thương, lấy mức giữa nhân với năng suất bình quân cả nước 2,1 tấn/ha.',
      'The cost comes from the 70,000 to 80,000 VND per kg quoted by an industry source in Cong Thuong newspaper; we took the middle and multiplied it by the national average yield of 2.1 tonnes per hectare.',
      '成本依据工贸报报道中业内人士给出的每公斤7万至8万越南盾，取中间值乘以全国平均单产每公顷2.1吨。',
    ),
    sources: [
      { name: t('Báo Công Thương, 25/2/2026', 'Cong Thuong newspaper, 25 Feb 2026', '工贸报，2026年2月25日'), url: 'https://congthuong.vn/ho-tieu-truoc-chu-ky-tang-gia-moi-10-nam-toi-co-the-lap-dinh-lich-su-444235.html' },
      { name: t('Tạp chí Công Thương, 23/11/2026', 'Industry and Trade Magazine, 23 Nov 2026', '工贸杂志，2026年11月23日'), url: 'https://tapchicongthuong.vn/gia-tieu-hom-nay-23-11--san-luong-ho-tieu-viet-nam-nien-vu-2026-2027-du-bao-giam-hon-50--so-voi-muc-dinh-568610.htm' },
    ],
  },
  {
    id: 'durian',
    name: t('Sầu riêng Ri6', 'Ri6 durian', 'Ri6榴莲'),
    sold: t('trái tươi', 'fresh fruit', '鲜果'),
    cost: 467_500_000,
    kg: 14_200,
    priceKeys: ['durian-ri6-a-mekong', 'durian-ri6-b-mekong'],
    priceNote: t('trung bình loại A và B ở miền Tây', 'average of grades A and B, Mekong Delta', '湄公河三角洲A级和B级平均价'),
    pastPrices: [{ label: t('Chính vụ tháng 5/2026, Đồng Tháp', 'Main season, May 2026, Dong Thap', '2026年5月主产季，同塔省'), price: 22_000 }],
    note: t(
      'Số của một vườn 1,2 ha ở Đồng Tháp vụ tháng 5/2026: bán 17 tấn, giá thành khoảng 33.000 đồng/kg. Làm trái vụ thường tốn hơn, và mỗi vườn mỗi khác. Chi phí này chưa rõ có gồm tiền lập vườn hay không.',
      'Figures from one 1.2 hectare orchard in Dong Thap in May 2026: 17 tonnes sold at a cost of about 33,000 VND per kg. Off-season fruit usually costs more and every orchard differs. The article does not say whether the cost of planting the orchard is included.',
      '数据来自同塔省一个1.2公顷果园2026年5月的一季：售出17吨，成本约每公斤3.3万越南盾。反季节生产通常成本更高，各果园情况不同。报道未说明是否包含建园费用。',
    ),
    sources: [{ name: t('Vietnambiz dẫn VnExpress, 10/5/2026', 'Vietnambiz citing VnExpress, 10 May 2026', 'Vietnambiz转引VnExpress，2026年5月10日'), url: 'https://vietnambiz.vn/nong-dan-mien-tay-dieu-dung-vi-gia-sau-rieng-lao-doc-2026510143436256.htm' }],
  },
  {
    id: 'rice',
    name: t('Lúa', 'Rice', '水稻'),
    sold: t('lúa tươi', 'fresh paddy', '湿稻谷'),
    cost: 28_500_000,
    kg: 6_000,
    priceKeys: [],
    price: 7_750,
    priceNote: t('mức giữa vụ Thu Đông 2026 ở Tây Ninh', 'mid-range, autumn 2026 crop, Tay Ninh', '西宁省2026年秋冬稻中间价'),
    pastPrices: [{ label: t('Hè Thu 2026, An Giang', 'Summer 2026 crop, An Giang', '2026年夏秋稻，安江省'), price: 6_000 }],
    note: t(
      'Báo chỉ nêu năng suất, giá bán và tiền lãi vụ Thu Đông 2026 ở xã Hưng Điền, Tây Ninh. Từ đó suy ra chi phí khoảng 26 đến 31 triệu đồng/ha, trang lấy mức giữa. Có hộ ở An Giang tính vụ Hè Thu tốn tới 45 triệu đồng/ha, nên hãy thay bằng số của mình.',
      'The report gives yield, price and profit for the autumn 2026 crop in Hung Dien commune, Tay Ninh. That implies a cost of about 26 to 31 million VND per hectare, and we use the middle. One grower in An Giang put his summer crop at 45 million VND per hectare, so enter your own figure.',
      '报道仅给出西宁省兴田乡2026年秋冬稻的单产、售价和利润，由此推算成本约为每公顷2600万至3100万越南盾，本页取中间值。安江省有农户称夏秋稻成本高达每公顷4500万越南盾，请填入自己的数字。',
    ),
    sources: [
      { name: t('Báo Tây Ninh, 29/11/2026', 'Tay Ninh newspaper, 29 Nov 2026', '西宁报，2026年11月29日'), url: 'https://www.vietnam.vn/gia-lua-o-muc-cao-nong-dan-thu-hoach-lua-thu-dong-co-loi-nhuan' },
      { name: t('Báo Dân trí, 11/9/2026', 'Dan Tri newspaper, 11 Sep 2026', 'Dan Tri报，2026年9月11日'), url: 'https://dantri.com.vn/kinh-doanh/gia-lua-giam-phan-bon-dat-ba-thang-gieo-trong-ca-nghin-m2-lai-chua-toi-2-trieu-dong-20260907103036027.htm' },
    ],
  },
];

export const COST_ITEMS: { id: string; name: L10n; hint?: L10n }[] = [
  { id: 'seed', name: t('Giống', 'Seed or seedlings', '种子或种苗') },
  { id: 'fertilizer', name: t('Phân bón', 'Fertilizer', '化肥') },
  { id: 'pesticide', name: t('Thuốc bảo vệ thực vật', 'Crop protection', '农药') },
  { id: 'water', name: t('Nước, điện, xăng dầu', 'Water, power, fuel', '水电与燃油') },
  { id: 'labour', name: t('Công chăm sóc', 'Labour for care', '管护人工'), hint: t('tính cả công nhà', 'include your own work', '包括自家人工') },
  { id: 'harvest', name: t('Thu hoạch, vận chuyển', 'Harvest and transport', '采收与运输') },
  { id: 'land', name: t('Thuê đất', 'Land rent', '地租') },
  { id: 'setup', name: t('Tiền lập vườn chia theo năm', 'Yearly share of planting costs', '建园费用按年分摊'), hint: t('cây lâu năm', 'perennial crops', '多年生作物') },
  { id: 'other', name: t('Lãi vay và khoản khác', 'Loan interest and other', '贷款利息及其他') },
];

export const BREAKEVEN_SEO = {
  title: t('Tính Chi Phí và Giá Hòa Vốn Cho Vụ Mùa | Yêu Trồng Cây', 'Farm Break-Even Calculator for Vietnam Crops | Yeu Trong Cay', '越南农作物成本与保本价计算 | YeuTrongCay'),
  description: t(
    'Nhập chi phí, sản lượng và giá để biết bán bao nhiêu thì hòa vốn, và lãi lỗ ra sao khi được mùa mất giá hoặc được giá mất mùa. Có số mẫu cà phê, hồ tiêu, sầu riêng, lúa.',
    'Enter costs, harvest and price to see your break-even price and what happens to profit when yields or prices move. Sample figures for coffee, pepper, durian and rice.',
    '输入成本、产量和价格，即可得出保本价，并查看产量或价格变动时的盈亏。附咖啡、胡椒、榴莲和水稻参考数据。',
  ),
};

export const BREAKEVEN_FAQS: { q: L10n; a: L10n }[] = [
  {
    q: t('Giá hòa vốn là gì?', 'What is the break-even price?', '什么是保本价？'),
    a: t(
      'Là giá bán mỗi kg vừa đủ bù hết chi phí. Lấy tổng chi phí chia cho số kg bán được. Bán cao hơn mức này thì có lãi, thấp hơn thì lỗ.',
      'It is the price per kg that just covers your costs: total cost divided by the kilograms you sell. Above it you make money, below it you lose.',
      '即刚好覆盖全部成本的每公斤售价：总成本除以售出的公斤数。高于此价盈利，低于此价亏损。',
    ),
  },
  {
    q: t('Có nên tính công của nhà mình không?', 'Should I count my own labour?', '自家人工要算进去吗？'),
    a: t(
      'Nên tính. Nếu bỏ qua, vườn có thể trông như có lãi trong khi tiền lãi đó thật ra là tiền công của mình. Lấy giá thuê người ở địa phương nhân với số ngày đã làm.',
      'Yes. If you leave it out, the garden may look profitable when that profit is really your own unpaid wage. Multiply the days you worked by the local day rate.',
      '应该算。如果不算，看似盈利的部分其实只是自己的工钱。用当地雇工日薪乘以自己投入的天数即可。',
    ),
  },
  {
    q: t('Vườn mới trồng, chưa có trái thì tính sao?', 'What about an orchard that is not bearing yet?', '新建果园尚未挂果怎么算？'),
    a: t(
      'Cộng hết tiền giống, làm đất, tưới và chăm sóc trong những năm chưa thu, rồi chia cho số năm dự kiến khai thác. Nhập phần của một năm vào dòng "Tiền lập vườn chia theo năm".',
      'Add up planting, land preparation, irrigation and care during the years without harvest, then divide by the years you expect to harvest. Enter one year\'s share under "Yearly share of planting costs".',
      '把未收获年份的种苗、整地、灌溉和管护费用相加，再除以预计收获年数，将一年的份额填入“建园费用按年分摊”。',
    ),
  },
  {
    q: t('Vì sao kết quả có thể khác thực tế?', 'Why might the result differ from reality?', '为什么结果可能与实际不同？'),
    a: t(
      'Trang giữ nguyên chi phí khi sản lượng thay đổi, trong khi được mùa thì thường tốn thêm công hái. Trang cũng chưa tính hao hụt, hàng dạt và tiền chở, trừ khi bạn đã trừ vào sản lượng hoặc cộng vào chi phí.',
      'The page keeps costs fixed when the harvest changes, although a bigger harvest usually needs more picking. Losses, low grades and transport are not included unless you take them out of the harvest or add them to the costs.',
      '本页假设产量变化时成本不变，而丰收时采摘费通常会增加。损耗、次品和运费也未计入，除非您已从产量中扣除或加进成本。',
    ),
  },
];
