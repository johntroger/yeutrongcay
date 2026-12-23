/** Số mẫu và nội dung trang Thời tiết và năng suất */
import type { L10n } from './cropCalendar.ts';
import type { CropPreset, SimSource } from './breakEvenContent.ts';

const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });

export interface WeatherPreset {
  /** Trùng id với PRESETS để lấy chi phí, sản lượng và giá mẫu */
  id: CropPreset['id'];
  lossPct: number;
  note: L10n;
  sources: SimSource[];
}

export const WEATHER_PRESETS: WeatherPreset[] = [
  {
    id: 'coffee',
    lossPct: 15,
    note: t(
      'Đợt hạn năm 2015 làm sản lượng cà phê Tây Nguyên giảm 10 đến 20%, trang lấy mức giữa. Một nghiên cứu trên 798 vườn cà phê vối ở Đông Nam Á cũng cho thấy trong mùa sinh trưởng, nhiệt độ cứ cao thêm 1 độ C so với mức tối ưu thì năng suất giảm khoảng 14%.',
      'The 2015 drought cut coffee output in the Central Highlands by 10 to 20%, and we use the middle. A study of 798 robusta farms in Southeast Asia also found that each extra 1°C above the optimum in the growing season lowers yield by about 14%.',
      '2015年干旱使西原地区咖啡减产10%至20%，本页取中间值。一项针对东南亚798个罗布斯塔咖啡园的研究也发现，生长季气温每比最适温度高1°C，单产约下降14%。',
    ),
    sources: [
      { name: t('VnExpress, 2016', 'VnExpress, 2016', 'VnExpress，2016年'), url: 'https://vnexpress.net/han-han-de-doa-mat-mua-ca-phe-3356523.html' },
      { name: t('Kath và cộng sự, Global Change Biology, 2020', 'Kath et al., Global Change Biology, 2020', 'Kath等，Global Change Biology，2020年'), url: 'https://doi.org/10.1111/gcb.15097' },
    ],
  },
  {
    id: 'pepper',
    lossPct: 10,
    note: t(
      'Đầu năm 2026, ngành hồ tiêu dự kiến sản lượng cả nước giảm khoảng 10% vì khô hạn đầu năm, mưa lớn và dịch bệnh trong mùa mưa. Đây là số bình quân, vườn bị nặng có thể mất nhiều hơn hẳn.',
      'In early 2026 the pepper industry expected national output to fall about 10% because of early drought, then heavy rain and disease. That is an average, and a badly hit garden can lose far more.',
      '2026年初，胡椒行业预计全国产量下降约10%，原因是年初干旱以及雨季暴雨和病害。这是平均数，受灾严重的园子损失可能大得多。',
    ),
    sources: [{ name: t('VCCI, 15/1/2026', 'VCCI, 15 Jan 2026', 'VCCI，2026年1月15日'), url: 'https://vcci.com.vn/tin-tuc/xuat-khau-ho-tieu-on-dinh-nguon-cung-nang-chuan-de-giu-thi-phan' }],
  },
  {
    id: 'durian',
    lossPct: 50,
    note: t(
      'Tháng 5/2025, nắng nóng kéo dài xen mưa giông, gió mạnh làm nhiều cây sầu riêng ở Gia Lai rụng gần nửa số trái non. Đây là mức của những cây bị nặng, không phải bình quân cả vùng.',
      'In May 2025, long heat broken by thunderstorms and strong wind made many durian trees in Gia Lai drop nearly half of their young fruit. This is the figure for badly hit trees, not a regional average.',
      '2025年5月，持续高温夹杂雷雨大风，使嘉莱省许多榴莲树落掉近一半幼果。这是受灾严重的树的情况，并非全区平均。',
    ),
    sources: [{ name: t('Kinh tế Sài Gòn Online, 23/5/2025', 'The Saigon Times, 23 May 2025', '西贡经济在线，2025年5月23日'), url: 'https://tuoitre.vn/saigontimes/sau-rieng-non-o-gia-lai-rung-hang-loat-1061088634.htm' }],
  },
  {
    id: 'rice',
    lossPct: 36,
    note: t(
      'Ví dụ ruộng nhiễm mặn. Theo hướng dẫn thường dùng, độ mặn trong đất vượt 3 dS/m thì cứ thêm 1 dS/m lúa mất khoảng 12% năng suất, nên ở 6 dS/m mất khoảng 36%. Thí nghiệm ở California cho thấy lúa có thể bị ảnh hưởng sớm hơn, từ khoảng 1,9 dS/m trong nước ruộng.',
      'An example of a salty field. Under the usual guideline, once soil salinity passes 3 dS/m, each extra 1 dS/m costs about 12% of the rice yield, so 6 dS/m costs about 36%. Field trials in California found harm can start earlier, at about 1.9 dS/m in the field water.',
      '以盐渍稻田为例。按常用准则，土壤盐度超过3 dS/m后，每增加1 dS/m水稻约减产12%，因此6 dS/m时约减产36%。加州田间试验显示，田水盐度约1.9 dS/m时就可能开始受害。',
    ),
    sources: [{ name: t('Grattan và cộng sự, California Agriculture, 2002', 'Grattan et al., California Agriculture, 2002', 'Grattan等，California Agriculture，2002年'), url: 'https://doi.org/10.3733/ca.v056n06p189' }],
  },
];

/** Mùa khô 2026-2027, theo bản tin đầu tháng 12/2026 */
export const SEASON_OUTLOOK: { where: L10n; forecast: L10n; prepare: L10n }[] = [
  {
    where: t('Tây Nguyên', 'Central Highlands', '西原地区'),
    forecast: t('Nắng nóng tăng từ tháng 3/2027, ít mưa trái mùa. Nguy cơ khô hạn, thiếu nước rất cao.', 'Heat builds from March 2027 with little off-season rain. Very high risk of drought and water shortage.', '2027年3月起高温加剧，旱季少雨。干旱缺水风险很高。'),
    prepare: t('Trữ nước cho các đợt tưới sau, ưu tiên tưới tiết kiệm.', 'Store water for later irrigation rounds and use water-saving irrigation.', '为后续灌溉储水，优先采用节水灌溉。'),
  },
  {
    where: t('Đông Nam Bộ', 'Southeast', '东南部'),
    forecast: t('Nắng nóng có thể đến từ tháng 2/2027, sớm hơn mọi năm. Nguy cơ khô hạn, thiếu nước rất cao.', 'Heat may arrive in February 2027, earlier than usual. Very high risk of drought and water shortage.', '高温可能于2027年2月提前到来。干旱缺水风险很高。'),
    prepare: t('Tính lại lượng nước trước khi xử lý ra hoa.', 'Check your water supply before forcing flowers.', '催花前先核算水源。'),
  },
  {
    where: t('Đồng bằng sông Cửu Long', 'Mekong Delta', '湄公河三角洲'),
    forecast: t('Nước sông Mê Công về ít hơn 20 đến 35%. Hạn mặn có thể ngang mùa khô 2015-2016 và 2019-2020.', 'Mekong flow is expected to be 20 to 35% lower. Drought and salinity could match the 2015-2016 and 2019-2020 dry seasons.', '湄公河来水预计减少20%至35%。旱情和咸潮可能与2015-2016年、2019-2020年旱季相当。'),
    prepare: t('Đo độ mặn trước mỗi lần lấy nước vào vườn, vào ruộng.', 'Measure salinity every time before letting water in.', '每次引水入园、入田前先测盐度。'),
  },
];
export const OUTLOOK_SOURCES: SimSource[] = [
  { name: t('Báo Nhân Dân, 1/12/2026', 'Nhan Dan newspaper, 1 Dec 2026', '人民报，2026年12月1日'), url: 'https://nhandan.vn/post-1006786.html' },
  { name: t('Sài Gòn Giải Phóng, 6/4/2026', 'Sai Gon Giai Phong newspaper, 6 Apr 2026', '西贡解放报，2026年4月6日'), url: 'https://www.sggp.org.vn/tay-nguyen-tay-nam-bo-nha-vuon-lo-mat-mua-do-nang-nong-han-man-post846494.html' },
  { name: t('Báo Đại Đoàn Kết, 22/2/2024', 'Dai Doan Ket newspaper, 22 Feb 2024', '大团结报，2024年2月22日'), url: 'https://daidoanket.vn/khan-truong-ung-pho-han-man-gay-gat-10273676.html' },
];

export const WEATHER_SEO = {
  title: t('Mô Phỏng Thời Tiết và Năng Suất Cây Trồng | Yêu Trồng Cây', 'Weather and Crop Yield Simulator for Vietnam | Yeu Trong Cay', '天气与作物产量模拟 | YeuTrongCay'),
  description: t(
    'Hạn, mặn, nắng nóng làm mất bao nhiêu sản lượng thì vụ này lỗ? Thử với cà phê, hồ tiêu, sầu riêng, lúa, kèm nhận định mùa khô 2026-2027.',
    'How much harvest can you lose to drought, salinity or heat before the season makes a loss? Try coffee, pepper, durian or rice, with the 2026-2027 dry season outlook.',
    '干旱、咸潮、高温造成多少减产，这一季就会亏损？可用咖啡、胡椒、榴莲和水稻测试，并附2026-2027年旱季展望。',
  ),
};

export const WEATHER_FAQS: { q: L10n; a: L10n }[] = [
  {
    q: t('Trang này có dự báo năng suất vườn tôi không?', 'Does this forecast the yield of my farm?', '本页能预测我家园子的产量吗？'),
    a: t(
      'Không. Trang chỉ cho biết nếu mất chừng này sản lượng thì tiền còn lại bao nhiêu. Mức mất thật tùy vào nguồn nước, đất, giống và cách chăm sóc. Hãy kéo thanh theo năm tệ nhất mà vườn bạn từng gặp.',
      'No. It only shows how much money is left if you lose this much harvest. The real loss depends on water, soil, variety and care. Set the slider to the worst year your farm has had.',
      '不能。本页只显示减产这么多时还剩多少钱。实际损失取决于水源、土壤、品种和管护。请按您家园子最差的一年来设置。',
    ),
  },
  {
    q: t('Mất mùa thì giá có tăng để bù lại không?', 'Will prices rise to make up for a poor harvest?', '歉收时价格会上涨来弥补吗？'),
    a: t(
      'Chỉ khi nhiều vùng cùng mất mùa. Nếu chỉ vườn bạn hoặc vùng bạn bị, giá gần như không đổi và bạn chịu hết phần thiệt. Kéo thanh giá bán để thử cả hai trường hợp.',
      'Only when many regions lose their crop together. If only your farm or district is hit, the price barely moves and you carry the whole loss. Use the price slider to test both cases.',
      '只有多个产区同时歉收时才会。如果只有您家或本地受灾，价格几乎不变，损失全由自己承担。可拖动价格滑块测试两种情况。',
    ),
  },
  {
    q: t('Làm sao biết 10 năm có mấy năm xấu?', 'How do I know how many bad years to expect in ten?', '怎么知道十年里有几年不好？'),
    a: t(
      'Nhớ lại hoặc hỏi người trồng lâu năm quanh vùng: mười năm qua mấy năm thất thu vì thời tiết. Ở miền Tây, ba mùa khô 2015-2016, 2019-2020 và 2023-2024 đều bị hạn mặn, tức khoảng ba năm trong mười năm.',
      'Think back, or ask long-time growers nearby how many of the last ten years failed because of weather. In the Mekong Delta, the 2015-2016, 2019-2020 and 2023-2024 dry seasons all brought drought and salinity, about three years in ten.',
      '回想一下，或问问当地的老农户：过去十年有几年因天气歉收。在湄公河三角洲，2015-2016、2019-2020和2023-2024三个旱季都遭遇干旱和咸潮，约为十年三次。',
    ),
  },
  {
    q: t('Cây lâu năm bị chết thì tính sao?', 'What if perennial trees die?', '多年生树木死亡怎么算？'),
    a: t(
      'Trang chỉ tính một vụ. Nếu cây chết, bạn còn mất tiền trồng lại và nhiều năm chưa có trái. Vì vậy khi thiếu nước, nên giữ cây sống trước, giữ trái sau.',
      'This page covers one season only. If trees die you also lose the cost of replanting and several years without fruit. When water is short, keep the trees alive first and the fruit second.',
      '本页只计算一季。如果树死亡，还要承担补种费用和数年无收成的损失。因此缺水时应先保树，再保果。',
    ),
  },
];
