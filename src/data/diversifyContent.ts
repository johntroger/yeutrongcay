/** Số mẫu và nội dung trang Đa dạng hóa và rải vụ */
import type { L10n } from './cropCalendar.ts';
import type { SimSource } from './breakEvenContent.ts';

const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });

const EA_TOH: SimSource = { name: t('VnEconomy, 5/6/2023', 'VnEconomy, 5 Jun 2023', 'VnEconomy，2023年6月5日'), url: 'https://vneconomy.vn/nong-dan-o-ea-toh-thoat-nan-duoc-mua-rot-gia.htm' };

/** Sầu riêng Ri6 miền Tây, 1 ha */
export const STAGGER_SAMPLE = {
  kg: 14_200,
  mainPrice: 22_000,
  offPrice: 65_000,
  sharePct: 30,
  failPct: 40,
  note: t(
    'Sầu riêng Ri6 miền Tây. Chính vụ tháng 5/2026 bán khoảng 22.000 đồng/kg, trái vụ tháng 11/2026 mua xô tại vườn khoảng 65.000 đồng/kg. Tỷ lệ mất 40% dựa vào ước tính ở xã Mỹ Quý, Đồng Tháp: vụ nghịch 2026 có khoảng 40% số vườn xử lý ra hoa thất bại.',
    'Ri6 durian in the Mekong Delta. The main crop in May 2026 sold at about 22,000 VND per kg, and off-season fruit in November 2026 at about 65,000 at the farm gate. The 40% loss follows an estimate for My Quy commune, Dong Thap, where flower forcing failed in about 40% of orchards in the 2026 off-season.',
    '湄公河三角洲Ri6榴莲。2026年5月主产季售价约每公斤2.2万越南盾，2026年11月反季节果园收购价约6.5万。40%的损失参考同塔省美贵乡的估计：2026年反季节约40%的果园催花失败。',
  ),
  sources: [
    { name: t('Vietnambiz, 10/5/2026', 'Vietnambiz, 10 May 2026', 'Vietnambiz，2026年5月10日'), url: 'https://vietnambiz.vn/nong-dan-mien-tay-dieu-dung-vi-gia-sau-rieng-lao-doc-2026510143436256.htm' },
    { name: t('Người Quan Sát, 9/11/2026', 'Nguoi Quan Sat, 9 Nov 2026', 'Nguoi Quan Sat，2026年11月9日'), url: 'https://nguoiquansat.vn/sau-rieng-nghich-vu-gia-cao-327031.html' },
    { name: t('VnExpress, 21/12/2026', 'VnExpress, 21 Dec 2026', 'VnExpress，2026年12月21日'), url: 'https://vnexpress.net/sau-rieng-mien-tay-va-canh-bac-tien-ty-5156252.html' },
  ] as SimSource[],
};

export const EVIDENCE: { title: L10n; text: L10n; source: SimSource }[] = [
  {
    title: t('Trồng xen chịu được giá rớt tốt hơn', 'Mixed farms cope better with price drops', '间作更能承受价格下跌'),
    text: t(
      'Khảo sát hơn 200 hộ ở Đắk Lắk, Đắk Nông, Gia Lai năm 2021: vườn trồng nhiều cây còn lại khoảng 219 triệu đồng/ha mỗi năm, vườn thuần cà phê 85 triệu, vườn thuần tiêu 166 triệu. Giá trái cây giảm 30% thì vườn trồng xen vẫn hơn. Các số này chưa trừ công lao động.',
      'A 2021 survey of more than 200 farms in Dak Lak, Dak Nong and Gia Lai: mixed farms kept about 219 million VND per hectare a year, against 85 million for coffee alone and 166 million for pepper alone. They stayed ahead even with fruit prices down 30%. Labour is not deducted.',
      '2021年对多乐、多农、嘉莱三省200多户的调查：多作物园每年每公顷剩余约2.19亿越南盾，纯咖啡园8500万，纯胡椒园1.66亿。水果价格下跌30%时，间作仍占优。以上未扣除人工。',
    ),
    source: { name: t('Rigal và cộng sự, bản thảo 2022', 'Rigal et al., 2022 preprint', 'Rigal等，2022年预印本'), url: 'https://doi.org/10.2139/ssrn.4150326' },
  },
  {
    title: t('Nhưng cây chính cho ít hơn', 'But the main crop yields less', '但主作物产量会下降'),
    text: t(
      'Theo dõi 83 vườn ở Gia Lai, Lâm Đồng trong bốn vụ từ 2021 đến 2025: vườn thuần cà phê cho nhiều cà phê nhất, còn vườn trồng xen ở mức vừa phải có tổng doanh thu cao nhất. Nghiên cứu chỉ tính doanh thu, chưa chứng minh lãi cao hơn.',
      'A study of 83 farms in Gia Lai and Lam Dong over four seasons, 2021 to 2025: coffee-only farms gave the most coffee, while moderately mixed farms had the highest total revenue. It measured revenue only and does not prove higher profit.',
      '对嘉莱、林同两省83个园子2021至2025年四季的跟踪：纯咖啡园咖啡产量最高，适度间作的园子总收入最高。该研究只计算收入，未证明利润更高。',
    ),
    source: { name: t('Byrareddy và cộng sự, Sustainable Futures, 2026', 'Byrareddy et al., Sustainable Futures, 2026', 'Byrareddy等，Sustainable Futures，2026年'), url: 'https://doi.org/10.1016/j.sftr.2026.102112' },
  },
];

export const HARVEST_CALENDAR: { when: L10n; crop: L10n }[] = [
  { when: t('Tháng 1', 'January', '1月'), crop: t('Hồ tiêu', 'Pepper', '胡椒') },
  { when: t('Tháng 6 đến 8', 'June to August', '6月至8月'), crop: t('Mắc ca', 'Macadamia', '夏威夷果') },
  { when: t('Tháng 9', 'September', '9月'), crop: t('Sầu riêng', 'Durian', '榴莲') },
  { when: t('Tháng 11', 'November', '11月'), crop: t('Cà phê', 'Coffee', '咖啡') },
];
export const CALENDAR_SOURCE = EA_TOH;

export const SECOND_CROP_TIPS: { title: L10n; text: L10n }[] = [
  {
    title: t('Bán cho người mua khác', 'Sells to different buyers', '卖给不同的买家'),
    text: t('Hai loại trái cây cùng bán sang một nước dễ rớt giá cùng lúc.', 'Two fruits sold to the same country can fall in price together.', '两种水果都销往同一国家，价格容易同时下跌。'),
  },
  {
    title: t('Thu hoạch khác tháng', 'Harvests in different months', '采收月份不同'),
    text: t('Đỡ thiếu công, có tiền vào nhiều lần trong năm.', 'Less competition for labour, and cash comes in more than once a year.', '缓解用工紧张，一年多次有收入。'),
  },
  {
    title: t('Hợp đất, đủ nước', 'Suits your soil and water', '适合土壤和水源'),
    text: t('Cộng nhu cầu nước của cả hai cây trong tháng khô nhất rồi mới quyết định.', 'Add up what both crops need in the driest month before deciding.', '先核算最干旱月份两种作物的总需水量再决定。'),
  },
  {
    title: t('Không trồng quá dày', 'Is not planted too densely', '不要种得过密'),
    text: t('Vườn rậm dễ ẩm và khó phun, khó thu. Giữ khoảng cách theo hướng dẫn cho từng cây.', 'Crowded plots stay damp and are hard to spray and pick. Keep the spacing advised for each crop.', '过密容易潮湿，喷药和采收都困难。请按各作物建议间距种植。'),
  },
];

export const DIVERSIFY_SEO = {
  title: t('Trồng Xen, Rải Vụ Có Lợi Hơn Không? Tính Thử | Yêu Trồng Cây', 'Crop Diversification and Off-Season Simulator | Yeu Trong Cay', '多种作物与错峰上市模拟 | YeuTrongCay'),
  description: t(
    'So sánh trồng một cây với chia đất cho hai cây khi giá rớt, và tính xem để một phần sang trái vụ được thêm bao nhiêu. Có số mẫu cà phê, hồ tiêu, sầu riêng, lúa.',
    'Compare one crop with two when prices fall, and see what you gain by moving part of the harvest off-season. Sample figures for coffee, pepper, durian and rice.',
    '比较价格下跌时种一种与两种作物的盈亏，并计算把部分产量放到反季节能多赚多少。附咖啡、胡椒、榴莲和水稻参考数据。',
  ),
};

export const DIVERSIFY_FAQS: { q: L10n; a: L10n }[] = [
  {
    q: t('Trồng nhiều cây thì lúc được giá có lãi ít hơn không?', 'Do I earn less in good years if I grow several crops?', '种多种作物，价格好的年份会少赚吗？'),
    a: t(
      'Có thể. Nếu cây chính đang có giá nhất thì mỗi phần đất dành cho cây khác làm bạn bớt lãi. Đổi lại, năm cây chính rớt giá bạn vẫn còn khoản thu khác. Hãy so hai dòng "Giá bình thường" và "rớt giá" trong bảng để thấy cái giá phải trả.',
      'You can. When your main crop has the best price, every plot given to another crop lowers your profit. In return you still have income when the main crop falls. Compare the normal row with the price-drop rows in the table.',
      '有可能。当主作物价格最好时，分给其他作物的土地会减少利润。但主作物跌价时，您仍有其他收入。请比较表中“正常价格”与“跌价”各行。',
    ),
  },
  {
    q: t('Có nên chặt bớt cây đang có để trồng cây mới không?', 'Should I cut down existing trees to plant a new crop?', '该砍掉现有的树改种新作物吗？'),
    a: t(
      'Trang chưa tính tiền trồng mới và những năm chưa có trái, nên đừng chặt chỉ vì thấy bảng có lãi. Cây lâu năm trồng lúc giá cao thường cho trái lúc giá đã xuống. Cách ít rủi ro hơn là trồng xen dần hoặc thay cây già cỗi trước.',
      'This page leaves out planting costs and the years without a harvest, so do not cut trees because the table shows a profit. Perennials planted at high prices often bear fruit after prices have fallen. It is safer to interplant gradually or replace old trees first.',
      '本页未计入新种费用和未挂果的年份，请勿仅因表中盈利就砍树。高价时种下的多年生作物，往往在价格回落后才结果。逐步间作或先替换老树更稳妥。',
    ),
  },
  {
    q: t('Rải vụ có rủi ro gì?', 'What are the risks of off-season production?', '错峰生产有什么风险？'),
    a: t(
      'Tốn thêm tiền và công, dễ gặp mưa lúc ra hoa. Ép hoa khi cây chưa phục hồi có thể làm cây suy kiệt, thậm chí chết. Nên làm thử trên một phần vườn, chọn cây khỏe, và đừng ép cả vườn cùng lúc.',
      'It costs more money and work, and rain can ruin the flowers. Forcing trees that have not recovered can weaken or even kill them. Try it on part of the orchard with healthy trees, not on all of it at once.',
      '需要更多资金和人工，开花期遇雨容易失败。树势未恢复就强行催花，可能使树衰弱甚至死亡。宜先在部分园地选健壮的树试行，不要全园同时催花。',
    ),
  },
  {
    q: t('Nhiều người cùng làm trái vụ thì sao?', 'What if many growers go off-season too?', '如果很多人都做反季节怎么办？'),
    a: t(
      'Khi đó trái vụ cũng đông hàng và giá sẽ xuống. Hãy thử lại với giá trái vụ thấp hơn, chẳng hạn giảm một phần ba, để xem còn lợi không.',
      'Then the off-season fills up as well and its price falls. Test again with a lower off-season price, for example one third less, and see whether it still pays.',
      '那么反季节也会供应充足，价格随之下降。请把反季节价格调低再测一次，例如降低三分之一，看是否仍然划算。',
    ),
  },
];
