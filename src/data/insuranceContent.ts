/** Số mẫu và nội dung trang Bảo hiểm nông nghiệp */
import type { L10n } from './cropCalendar.ts';
import type { CropPreset, SimSource } from './breakEvenContent.ts';

const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });

export interface InsurancePreset {
  /** Trùng id với PRESETS để lấy chi phí, sản lượng và giá mẫu */
  id: CropPreset['id'];
  lossPct: number;
  /** Đồng mỗi ha. 0: chưa tìm thấy mức công bố, người dùng tự nhập */
  premium: number;
  sum: number;
  /** Phần số tiền bảo hiểm được trả trong năm xấu */
  sharePct: number;
  note: L10n;
  sources: SimSource[];
}

const RICE_CASE: SimSource = { name: t('Báo Nông nghiệp và Môi trường, 2025', 'Nong nghiep va Moi truong newspaper, 2025', '农业与环境报，2025年'), url: 'https://nongnghiepmoitruong.vn/du-phong-bao-hiem-thiet-hai-cay-lua-tu-abic-nong-dan-an-tam-san-xuat-d780759.html' };
const COFFEE_CASE: SimSource = { name: t('Báo Nhân Dân, 24/4/2026', 'Nhan Dan newspaper, 24 Apr 2026', '人民报，2026年4月24日'), url: 'https://nhandan.vn/chi-tra-bao-hiem-mua-trai-mua-cho-nong-dan-trong-ca-phe-post958129.html' };
const NO_QUOTE = t(
  'Chưa tìm thấy mức phí công bố cho cây này nên trang để trống. Hãy hỏi công ty bảo hiểm rồi nhập hai số họ báo.',
  'We found no published premium for this crop, so the fields are empty. Ask an insurer and enter the two figures they quote.',
  '未找到该作物公开的保费，因此留空。请向保险公司询价后填入两项数字。',
);

export const INSURANCE_PRESETS: InsurancePreset[] = [
  {
    id: 'rice',
    lossPct: 100,
    premium: 600_000,
    sum: 8_000_000,
    sharePct: 100,
    note: t(
      'Chương trình thí điểm của Bảo hiểm Agribank ở An Giang năm 2025: 11 hộ, 17,5 ha, phí khoảng 600.000 đồng/ha cho cả năm. Một hộ mất trắng 2 ha ngay sau khi sạ nhận 16 triệu đồng, tức 8 triệu đồng/ha. Lúa mất ở giai đoạn muộn hơn có thể được trả khác.',
      'A 2025 pilot by Agribank Insurance in An Giang: 11 households, 17.5 hectares, about 600,000 VND per hectare for the whole year. One grower who lost 2 hectares just after sowing received 16 million VND, or 8 million per hectare. Losses at a later growth stage may be paid differently.',
      '农业银行保险公司2025年在安江省的试点：11户、17.5公顷，全年保费约每公顷60万越南盾。一户播种后不久2公顷绝收，获赔1600万越南盾，即每公顷800万。较晚生长期受灾的赔付可能不同。',
    ),
    sources: [RICE_CASE],
  },
  {
    id: 'coffee',
    lossPct: 15,
    premium: 1_000_000,
    sum: 40_000_000,
    sharePct: 25,
    note: t(
      'Bảo hiểm theo lượng mưa của PVI và BSH công bố năm 2023: phí "chỉ từ" 1 triệu đồng/ha, bảo vệ "lên tới" 40 triệu đồng/ha. Đây là mức phí thấp nhất và mức bảo vệ cao nhất, có thể không cùng một gói, nên hãy hỏi giá hiện nay. Mức trả 25% là giả định để thử.',
      'Rainfall insurance announced by PVI and BSH in 2023: premiums from 1 million VND per hectare and cover up to 40 million. These are the lowest premium and the highest cover and may not belong to the same plan, so ask for a current quote. The 25% payout is only a test assumption.',
      'PVI与BSH于2023年公布的降雨指数保险：保费每公顷100万越南盾起，保额最高4000万。这是最低保费和最高保额，未必属于同一方案，请询问现价。25%的赔付比例仅为测试假设。',
    ),
    sources: [{ name: t('Tin nhanh chứng khoán, 29/3/2023', 'Tin nhanh chung khoan, 29 Mar 2023', '证券快讯，2023年3月29日'), url: 'https://www.tinnhanhchungkhoan.vn/pvi-bsh-mang-bao-hiem-chi-so-thoi-tiet-den-voi-nong-dan-trong-ca-phe-post317930.html' }],
  },
  { id: 'pepper', lossPct: 10, premium: 0, sum: 0, sharePct: 50, note: NO_QUOTE, sources: [] },
  { id: 'durian', lossPct: 50, premium: 0, sum: 0, sharePct: 50, note: NO_QUOTE, sources: [] },
];

export const CONTRACT_TYPES: { name: L10n; how: L10n; watch: L10n; example: L10n; source: SimSource }[] = [
  {
    name: t('Trả theo thiệt hại', 'Pays for actual damage', '按实际损失赔付'),
    how: t('Có người đến xem ruộng, vườn rồi tính tiền theo diện tích mất và giai đoạn của cây.', 'Someone inspects the field, then pays by the area lost and the growth stage.', '派人查勘田地，按损失面积和生长阶段计算赔款。'),
    watch: t('Phải báo sớm và giữ nguyên hiện trường. Mất ít có thể chưa đủ mức được trả.', 'Report early and leave the field as it is. Small losses may not qualify.', '须及时报案并保留现场。损失较小时可能达不到赔付标准。'),
    example: t('Ví dụ: lúa ở An Giang, 2 ha mất trắng được trả 16 triệu đồng.', 'Example: rice in An Giang, 16 million VND paid for 2 hectares lost.', '例：安江省水稻，2公顷绝收获赔1600万越南盾。'),
    source: RICE_CASE,
  },
  {
    name: t('Trả theo chỉ số thời tiết', 'Pays on a weather index', '按天气指数赔付'),
    how: t('Lượng mưa đo được vượt hoặc thấp hơn ngưỡng thì tự động trả tiền, không cần xem vườn.', 'Once measured rainfall passes a set level, payment is automatic with no inspection.', '实测降雨量超过或低于设定阈值即自动赔付，无需查勘。'),
    watch: t('Vườn mất mùa mà lượng mưa chưa chạm ngưỡng thì không được trả.', 'If your crop fails but rainfall does not reach the set level, you get nothing.', '即使歉收，只要降雨未触及阈值就没有赔款。'),
    example: t('Ví dụ: cà phê ở Gia Lai vụ 2025-2026, mỗi mm mưa vượt ngưỡng được trả 7.920 đồng/ha. Vượt 100 mm thì nhận 792.000 đồng/ha.', 'Example: coffee in Gia Lai, 2025-2026, 7,920 VND per hectare for each mm above the threshold. At 100 mm above, that is 792,000 VND per hectare.', '例：嘉莱省咖啡，2025-2026年产季，降雨每超出阈值1毫米每公顷赔7920越南盾。超出100毫米即每公顷79.2万越南盾。'),
    source: COFFEE_CASE,
  },
];

export const SUPPORT_LEVELS: { who: L10n; pct: number }[] = [
  { who: t('Hộ nghèo, hộ cận nghèo', 'Poor and near-poor households', '贫困户和近贫困户'), pct: 95 },
  { who: t('Cá nhân khác', 'Other individual growers', '其他个体农户'), pct: 50 },
  { who: t('Tổ chức, hợp tác xã', 'Organisations and cooperatives', '组织和合作社'), pct: 30 },
];
export const SUPPORT_SOURCES: SimSource[] = [
  { name: t('Báo Pháp luật Việt Nam, 2026', 'Phap luat Viet Nam newspaper, 2026', '越南法律报，2026年'), url: 'https://baophapluat.vn/nang-muc-ho-tro-phi-bao-hiem-nong-nghiep-len-toi-da-95.html' },
  { name: t('Tạp chí Luật sư Việt Nam, 2026', 'Vietnam Lawyer Magazine, 2026', '越南律师杂志，2026年'), url: 'https://lsvn.vn/ho-ngheo-can-ngheo-duoc-ho-tro-toi-da-95-phi-bao-hiem-nong-nghiep-a181330.html' },
];

export const ASK_BEFORE_BUYING: L10n[] = [
  t('Trả tiền cho rủi ro nào: hạn, mặn, mưa lớn, bão, sâu bệnh?', 'Which risks are covered: drought, salinity, heavy rain, storms, pests?', '承保哪些风险：干旱、咸潮、暴雨、台风、病虫害？'),
  t('Mất từ bao nhiêu, hoặc mưa tới mức nào thì bắt đầu trả?', 'How big must the loss be, or how much rain, before it pays?', '损失达到多少，或降雨达到什么程度才开始赔付？'),
  t('Số tiền bảo hiểm mỗi ha là bao nhiêu, mỗi giai đoạn trả mấy phần?', 'What is the sum insured per hectare, and what share is paid at each stage?', '每公顷保额多少，各生长阶段赔付几成？'),
  t('Hợp đồng có hiệu lực từ ngày nào đến ngày nào?', 'On which dates does the cover start and end?', '保险期限从哪天到哪天？'),
  t('Khi có thiệt hại phải báo ai, trong mấy ngày, cần giấy tờ gì?', 'Who do I notify after a loss, within how many days, with what papers?', '受灾后向谁报案，几天之内，需要哪些材料？'),
  t('Tỉnh mình đã có nghị quyết hỗ trợ phí cho cây này chưa?', 'Has my province approved premium support for this crop?', '本省是否已批准对该作物的保费补贴？'),
];

export const INSURANCE_SEO = {
  title: t('Có Nên Mua Bảo Hiểm Nông Nghiệp? Tính Thử | Yêu Trồng Cây', 'Is Crop Insurance Worth It in Vietnam? Simulator | Yeu Trong Cay', '越南农业保险值不值得买？模拟测算 | YeuTrongCay'),
  description: t(
    'Nhập phí, số tiền bảo hiểm và mức hỗ trợ để biết năm mất mùa nhận lại bao nhiêu và mấy năm thì đủ phí. Có mức hỗ trợ mới tới 95% từ 20/10/2026.',
    'Enter the premium, sum insured and state support to see what you get back in a bad year and when the premium pays off. Includes the new support of up to 95%.',
    '输入保费、保额和补贴比例，即可看出歉收年能拿回多少、几年能回本。含2026年10月20日起最高95%的保费补贴。',
  ),
};

export const INSURANCE_FAQS: { q: L10n; a: L10n }[] = [
  {
    q: t('Tính ra lỗ phí thì có nên bỏ bảo hiểm không?', 'If the premium does not pay off, should I skip it?', '算下来保费亏了，就不该买吗？'),
    a: t(
      'Chưa chắc. Bảo hiểm thường không lời về lâu dài, vì công ty cũng phải có chi phí. Cái được là năm xấu nhất vẫn có tiền trả nợ và làm vụ sau. Nếu một vụ mất trắng khiến nhà bạn phải vay nóng hoặc bán đất thì nên cân nhắc mua.',
      'Not necessarily. Insurance rarely makes money over the long run, because the insurer has costs too. What you gain is cash to repay loans and replant after the worst year. Consider it if one failed season would push you into costly debt or force you to sell land.',
      '不一定。长期来看保险通常不赚钱，因为保险公司也有成本。它的价值在于最差的年份仍有钱还债并继续生产。如果一季绝收就会让您借高利贷或卖地，就值得考虑。',
    ),
  },
  {
    q: t('Bảo hiểm có trả khi giá rớt không?', 'Does it pay when prices fall?', '价格下跌时会赔吗？'),
    a: t(
      'Phần lớn hợp đồng đang bán chỉ trả cho thiên tai, dịch bệnh hoặc thời tiết. Quy định có nhắc tới bảo hiểm giảm thu nhập, nhưng trang chưa tìm thấy gói nào bán rộng rãi cho nông hộ. Với rủi ro giá, nên xem trang Cung cầu và giá.',
      'Most contracts on sale pay only for natural disasters, disease or weather. The rules mention income insurance, but we found no such plan widely sold to farm households. For price risk, see the supply and price page.',
      '目前在售的合同大多只赔自然灾害、病害或天气。法规提到收入保险，但本页未找到广泛面向农户销售的产品。价格风险请参阅供需与价格页面。',
    ),
  },
  {
    q: t('Đã có mức hỗ trợ 95% thì tôi được giảm ngay chưa?', 'Do I get the 95% support right away?', '有了95%的补贴，我马上就能享受吗？'),
    a: t(
      'Chưa chắc. Con số 95% là mức tối đa và chỉ dành cho hộ nghèo, cận nghèo. Hội đồng nhân dân tỉnh quyết định cây nào, xã nào, hỗ trợ bao nhiêu và trong bao lâu. Hãy hỏi ủy ban nhân dân xã trước khi tính vào.',
      'Not automatically. The 95% is a maximum and only for poor and near-poor households. Each provincial council decides which crops, which areas, how much and for how long. Ask your commune office before counting on it.',
      '不一定。95%是上限，且仅限贫困户和近贫困户。具体作物、地区、比例和期限由省人民议会决定。请先向乡政府咨询。',
    ),
  },
  {
    q: t('Mua bảo hiểm nông nghiệp ở đâu?', 'Where can I buy crop insurance?', '在哪里可以买农业保险？'),
    a: t(
      'Bảo hiểm Agribank, Bảo Minh, PVI và BSH là những công ty từng triển khai cho lúa hoặc cà phê, thường theo từng vùng thí điểm. Hỏi chi nhánh gần nhất, hợp tác xã hoặc công ty thu mua xem vùng mình có bán không. Trang không bán bảo hiểm và không nhận tiền giới thiệu.',
      'Agribank Insurance, Bao Minh, PVI and BSH have offered cover for rice or coffee, usually in pilot areas. Ask the nearest branch, your cooperative or your buyer whether it is sold locally. This site does not sell insurance or earn referral fees.',
      '农业银行保险、保明、PVI和BSH曾推出水稻或咖啡保险，通常只在试点地区。请向就近分支机构、合作社或收购公司咨询本地是否有售。本站不销售保险，也不收取介绍费。',
    ),
  },
];
