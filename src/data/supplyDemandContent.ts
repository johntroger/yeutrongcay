/** Số mẫu và nội dung trang Cung cầu và giá */
import type { L10n } from './cropCalendar.ts';
import type { SimSource } from './breakEvenContent.ts';
import type { SensitivityId } from '../engines/simulation/supplyDemand.ts';

const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });

export interface SupplyPreset {
  /** Trùng id với PRESETS để lấy giá bán và giá hòa vốn mẫu */
  id: 'coffee' | 'pepper' | 'durian';
  supplyPct: number;
  note: L10n;
  sources: SimSource[];
}

export const SUPPLY_PRESETS: SupplyPreset[] = [
  {
    id: 'durian',
    supplyPct: 54,
    note: t(
      'Cả nước có 200.000 ha sầu riêng nhưng mới 129.500 ha cho thu hoạch, sản lượng năm 2026 khoảng 2,08 triệu tấn. Khi toàn bộ diện tích cho trái, sản lượng có thể lên hơn 3,2 triệu tấn, tức tăng khoảng 54%.',
      'Vietnam has 200,000 hectares of durian but only 129,500 are bearing, for about 2.08 million tonnes in 2026. Once every tree bears, output could pass 3.2 million tonnes, an increase of about 54%.',
      '全国榴莲种植20万公顷，仅12.95万公顷投产，2026年产量约208万吨。全部投产后，产量可能超过320万吨，即增加约54%。',
    ),
    sources: [{ name: t('Vietstock, 12/8/2026', 'Vietstock, 12 Aug 2026', 'Vietstock，2026年8月12日'), url: 'https://vietstock.vn/2026/08/sau-rieng-viet-nam-bung-no-dat-208-trieu-tan-bao-dong-du-thua-gia-giam-118-1479481.htm' }],
  },
  {
    id: 'coffee',
    supplyPct: 5,
    note: t(
      'Hiệp hội Cà phê Ca cao Việt Nam dự báo niên vụ 2026-2027 đạt 2,2 triệu tấn, tăng 5%. Giá cà phê còn phụ thuộc nhiều vào Brazil và giá thế giới, nên đừng chỉ nhìn sản lượng trong nước.',
      'The Vietnam Coffee and Cocoa Association expects 2.2 million tonnes in the 2026-2027 season, up 5%. Coffee prices also depend heavily on Brazil and the world market, so do not look at local output alone.',
      '越南咖啡可可协会预计2026-2027产季产量220万吨，增长5%。咖啡价格还很大程度取决于巴西和国际市场，不能只看国内产量。',
    ),
    sources: [{ name: t('Tạp chí Công Thương, 17/11/2026', 'Industry and Trade Magazine, 17 Nov 2026', '工贸杂志，2026年11月17日'), url: 'https://tapchicongthuong.vn/gia-ca-phe-hom-nay-17-11--san-luong-ca-phe-viet-nam-nien-vu-2026-2027-du-kien-dat-2-2-trieu-tan-566909.htm' }],
  },
  {
    id: 'pepper',
    supplyPct: 0,
    note: t(
      'Chưa có số tin cậy cho vài năm tới nên trang để 0%. Sản lượng niên vụ 2026-2027 dự báo khoảng 155.000 tấn, chưa bằng một nửa mức đỉnh 322.000 tấn, nhưng nông dân đang trồng lại.',
      'There is no reliable figure for the coming years, so the page starts at 0%. The 2026-2027 crop is forecast at about 155,000 tonnes, less than half the 322,000 tonne peak, but growers are replanting.',
      '未来几年尚无可靠数据，因此默认为0%。2026-2027产季预计约15.5万吨，不到32.2万吨峰值的一半，但农户正在重新种植。',
    ),
    sources: [{ name: t('Tạp chí Công Thương, 23/11/2026', 'Industry and Trade Magazine, 23 Nov 2026', '工贸杂志，2026年11月23日'), url: 'https://tapchicongthuong.vn/gia-tieu-hom-nay-23-11--san-luong-ho-tieu-viet-nam-nien-vu-2026-2027-du-bao-giam-hon-50--so-voi-muc-dinh-568610.htm' }],
  },
];

export const SENSITIVITY_LABELS: Record<SensitivityId, { name: L10n; note: L10n }> = {
  low: {
    name: t('Ít', 'Low', '低'),
    note: t('Cung tăng 10% thì giá giảm khoảng 5%. Hợp với hàng để được lâu, bán được nhiều nơi.', 'Supply up 10% lowers the price by about 5%. Fits crops that store well and sell in many markets.', '供应增加10%，价格下降约5%。适合耐储存、销路多的产品。'),
  },
  medium: {
    name: t('Vừa', 'Medium', '中'),
    note: t(
      'Cung tăng 10% thì giá giảm khoảng 9%. Gần với sầu riêng năm 2026: sản lượng tăng khoảng 16%, giá mua loại A của một doanh nghiệp xuất khẩu dự kiến giảm khoảng 13%.',
      'Supply up 10% lowers the price by about 9%. Close to durian in 2026: output rose about 16% while one exporter expected its grade A buying price to fall about 13%.',
      '供应增加10%，价格下降约9%。接近2026年榴莲的情况：产量增加约16%，一家出口企业预计A级收购价下降约13%。',
    ),
  },
  high: {
    name: t('Nhiều', 'High', '高'),
    note: t(
      'Cung tăng 10% thì giá giảm khoảng 15%. Hợp với rau, quả tươi mau hỏng. Tính theo một tổng hợp nghiên cứu: giá rau quả giảm 1% thì lượng bán chỉ tăng khoảng 0,6%.',
      'Supply up 10% lowers the price by about 15%. Fits fresh produce that spoils quickly. Based on a review of studies: when fruit and vegetable prices fall 1%, sales rise only about 0.6%.',
      '供应增加10%，价格下降约15%。适合易腐的新鲜蔬果。依据一项研究综述：蔬果价格每降1%，销量仅增约0.6%。',
    ),
  },
};

export const SENSITIVITY_SOURCES: Partial<Record<SensitivityId, SimSource>> = {
  medium: { name: t('MUC News, 25/11/2026', 'MUC News, 25 Nov 2026', 'MUC News，2026年11月25日'), url: 'https://mucnews.com/chuyen-doi-xanh-nganh-sau-rieng-249898.html' },
  high: { name: t('Andreyeva và cộng sự, JAMA Network Open, 2022', 'Andreyeva et al., JAMA Network Open, 2022', 'Andreyeva等，JAMA Network Open，2022年'), url: 'https://doi.org/10.1001/jamanetworkopen.2022.14371' },
};

/** Hồ tiêu: được giá, trồng ồ ạt, rớt giá, bỏ vườn, giá lên lại */
export const PEPPER_STORY: { when: L10n; what: L10n; area: number; price: L10n; source: SimSource }[] = (() => {
  const infonet: SimSource = { name: t('Infonet, VietNamNet', 'Infonet, VietNamNet', 'Infonet，VietNamNet'), url: 'https://infonet.vietnamnet.vn/rat-nhieu-thach-thuc-cho-cay-trieu-do-vang-danh-mot-thoi-5006522.html' };
  const nhandan: SimSource = { name: t('Báo Nhân Dân', 'Nhan Dan newspaper', '人民报'), url: 'https://nhandan.vn/con-sot-gia-ho-tieu-va-mat-bang-moi-nao-cho-nhung-thang-cuoi-nam-post917693.html' };
  return [
    { when: t('2014 - 2017', '2014 - 2017', '2014 - 2017'), what: t('Giá lên đỉnh, diện tích lên mức cao nhất', 'Prices peak and planted area hits its record', '价格见顶，种植面积创最高'), area: 152_000, price: t('gần 230.000', 'nearly 230,000', '近230,000'), source: infonet },
    { when: t('2020 - 2021', '2020 - 2021', '2020 - 2021'), what: t('Giá rớt, nhiều vườn bị bỏ', 'Prices collapse and many gardens are abandoned', '价格暴跌，许多果园被弃'), area: 130_000, price: t('có lúc 34.000', 'as low as 34,000', '一度34,000'), source: infonet },
    { when: t('2024', '2024', '2024'), what: t('Vườn còn ít, giá tăng vọt', 'Few gardens remain and prices surge', '种植减少，价格飙升'), area: 110_500, price: t('đỉnh 180.000', 'peak of 180,000', '最高180,000'), source: nhandan },
  ];
})();

export const SUPPLY_SEO = {
  title: t('Mô Phỏng Cung Cầu và Giá Nông Sản | Yêu Trồng Cây', 'Crop Supply, Demand and Price Simulator | Yeu Trong Cay', '农产品供需与价格模拟 | YeuTrongCay'),
  description: t(
    'Nếu nhiều người cùng trồng, đến lúc thu hoạch giá còn bao nhiêu? Thử với sầu riêng, cà phê, hồ tiêu hoặc cây của bạn, rồi so với giá hòa vốn.',
    'If many growers plant the same crop, what will the price be at harvest? Try durian, coffee, pepper or your own crop and compare it with your break-even price.',
    '如果大家都种同一种作物，收获时价格还剩多少？可用榴莲、咖啡、胡椒或自己的作物测试，并与保本价比较。',
  ),
};

export const SUPPLY_FAQS: { q: L10n; a: L10n }[] = [
  {
    q: t('Đây có phải dự báo giá không?', 'Is this a price forecast?', '这是价格预测吗？'),
    a: t(
      'Không. Trang chỉ trả lời câu hỏi "nếu cung và cầu thay đổi chừng này thì giá thay đổi chừng nào". Giá thật còn chịu ảnh hưởng của thời tiết, tỷ giá, chính sách nhập khẩu và tâm lý thị trường.',
      'No. It only answers "if supply and demand change by this much, how much might the price change". Real prices also depend on weather, exchange rates, import rules and market mood.',
      '不是。本页只回答“如果供需变化这么多，价格大约变化多少”。实际价格还受天气、汇率、进口政策和市场情绪影响。',
    ),
  },
  {
    q: t('Làm sao biết nguồn cung sẽ tăng bao nhiêu?', 'How do I know how much supply will grow?', '怎么知道供应会增加多少？'),
    a: t(
      'Xem diện tích đã trồng nhưng chưa cho thu, vì đó là sản lượng chắc chắn sẽ ra thị trường. Hỏi thêm khuyến nông, hợp tác xã và cơ sở bán cây giống trong vùng: cây giống cháy hàng thường là dấu hiệu vài năm nữa sẽ dư hàng.',
      'Look at the area planted but not yet bearing, since that output is on its way. Ask extension officers, cooperatives and nurseries nearby: when seedlings sell out, a surplus often follows a few years later.',
      '看已种植但尚未投产的面积，这部分产量迟早会上市。再问问当地农技站、合作社和苗圃：种苗脱销往往预示几年后供过于求。',
    ),
  },
  {
    q: t('Sức mua thay đổi vì điều gì?', 'What changes demand?', '需求为什么会变化？'),
    a: t(
      'Mở được thị trường mới, chế biến sâu hoặc xuất khẩu tăng thì sức mua tăng. Ngược lại, nước nhập khẩu siết kiểm tra hoặc dừng mua thì sức mua giảm rất nhanh, nhất là khi phần lớn hàng chỉ đi một nước.',
      'New markets, processing and growing exports raise demand. When an importing country tightens checks or stops buying, demand can fall fast, especially if most of the crop goes to one country.',
      '开拓新市场、深加工和出口增长会提高需求。反之，进口国收紧检查或停止采购时，需求会迅速下降，尤其是当大部分产品只销往一个国家时。',
    ),
  },
  {
    q: t('Giá đang cao thì có nên trồng không?', 'Prices are high now. Should I plant?', '现在价格高，该不该种？'),
    a: t(
      'Giá hôm nay không phải giá lúc bạn thu hoạch. Với cây lâu năm, hãy xem giá sau khi nguồn cung tăng có còn trên giá hòa vốn không. Nếu chỉ còn sát mức đó thì nên trồng ít, trồng xen hoặc tìm được nơi bao tiêu trước.',
      'Today\'s price is not the price when you harvest. For perennial crops, check whether the price after supply grows is still above your break-even. If it is close, plant less, intercrop, or secure a buyer first.',
      '今天的价格不是您收获时的价格。对于多年生作物，请看供应增加后的价格是否仍高于保本价。如果很接近，应少种、间作，或先找好收购方。',
    ),
  },
];
