/** Báo cáo cho trang Giá phân bón: giá đang báo có đắt không, và nên mua hết ngay, mua dần hay chờ */
import type { PricePoint } from '../../market/priceEngine.ts';
import { TOO_LOW_PCT, compareQuote, monthsBack } from '../../market/worldEngine.ts';
import { num, signedPct } from '../../../features/simulation/format.ts';
import { histogram, quantile, sharePct } from './core.ts';
import { fertilizerPlans, positionPct } from './history.ts';
import { type AlgoSpec, type Source, HISTORY_METHOD, NO_CHANGE_METHOD, T, barsOf, chance, inputParts, lowerFirst, marketText, methodPart, moved, numberOf, ownWhy, sameResultText } from './kit.ts';

export interface FertilizerInput {
  id: string;
  name: string;
  ref: { lo: number; hi: number };
  refDate: string;
  /** Giá đại lý báo đã nhập ở đầu trang, quy về bao 50 kg. 0 nếu chưa nhập */
  quote: number;
  /** Phân đơn góp vào giá, tổng trọng số bằng 1 */
  mix: { name: string; points: PricePoint[]; weight: number }[];
  outlook: { name: string; pct: number; year: number } | null;
  month: (iso: string) => string;
  picker: NonNullable<AlgoSpec['picker']>;
  sources: Source[];
}

/** Từ mức này trở lên thì nghiêng về mua sớm, từ 100 trừ mức này trở xuống thì nghiêng về chờ */
export const LEAN = 60;
export type Advice = 'early' | 'split' | 'later';
export const adviceOf = (waitDearer: number): Advice => (waitDearer >= LEAN ? 'early' : waitDearer <= 100 - LEAN ? 'later' : 'split');

const dong = (n: number): string => T(`${num(Math.round(n / 1000) * 1000)} đồng`, `${num(Math.round(n / 1000) * 1000)} VND`, `${num(Math.round(n / 1000) * 1000)}越南盾`);

export function fertilizerSpec(p: FertilizerInput): AlgoSpec {
  const middle = (p.ref.lo + p.ref.hi) / 2;
  const latest = p.mix[0].points[p.mix[0].points.length - 1];
  return {
    resetKey: `${p.id}-${p.quote}`,
    slug: 'gia-phan-bon',
    text: marketText(
      T('Thuật toán so giá đại lý với giá tham khảo, rồi xét mọi giai đoạn trong 5 năm để xem mua hết ngay, mua dần hay chờ thì tốn ít hơn.', 'The calculation checks the dealer quote against reference prices, then goes through every stretch of five years to see whether buying now, in parts or later costs less.', '算法将经销商报价与参考价对比，再检查五年中的每个时段，看一次买齐、分批购买还是等待更省钱。'),
      T('Bạn cần mua bao nhiêu phân?', 'How much fertilizer do you need?', '您需要买多少化肥？'),
    ),
    picker: p.picker,
    settings: [
      { kind: 'number', key: 'quote', label: T('Giá đại lý báo, bao 50 kg', 'Dealer quote, 50 kg bag', '经销商报价，50公斤袋'), value: Math.round(p.quote || middle), min: 0, max: 9_999_999, unit: T('đồng', 'VND', '越南盾'), why: p.quote ? T('Lấy từ giá bạn nhập ở đầu trang.', 'Taken from the quote you entered at the top of the page.', '取自您在页面上方填写的报价。') : T('Đang dùng mức giữa của giá tham khảo. Thay bằng giá bạn được báo.', 'Now set to the middle of the reference range. Replace it with your quote.', '目前为参考价的中间值，请换成您得到的报价。') },
      { kind: 'number', key: 'bags', label: T('Số bao cần cho cả kỳ', 'Bags needed for the whole period', '整个时期所需袋数'), value: 20, min: 0, max: 99_999, unit: T('bao', 'bags', '袋'), why: T('Số ví dụ. Hãy sửa theo diện tích của bạn.', 'An example. Change it to match your land.', '示例数字，请按您的面积修改。') },
      { kind: 'number', key: 'months', label: T('Bón trong bao nhiêu tháng tới', 'Months over which you will use it', '在未来几个月内使用'), value: 3, min: 1, max: 12, unit: T('tháng', 'months', '个月'), why: ownWhy() },
      { kind: 'number', key: 'share', label: T('Giá trong nước đi theo giá thế giới', 'How closely local prices follow world prices', '国内价格跟随国际价格的程度'), value: 70, min: 0, max: 100, unit: '%', why: T('Trang tự đặt. 100% là thế giới tăng bao nhiêu, trong nước tăng bấy nhiêu.', 'Set by us. At 100%, local prices move exactly as much as world prices.', '由本站设定。100%表示国内涨跌与国际完全一致。') },
      { kind: 'number', key: 'hold', label: T('Chi phí trữ phân và lãi vay, mỗi tháng', 'Storage and interest, per month', '每月仓储和利息'), value: 1, min: 0, max: 20, unit: '%', why: ownWhy() },
    ],
    missing: (s) => (numberOf(s, 'quote') >= 1000 && numberOf(s, 'bags') > 0 ? null : T('Nhập giá đại lý báo và số bao cần mua.', 'Enter the dealer quote and the number of bags.', '请填写经销商报价和所需袋数。')),
    inputs: [
      { label: T('Loại phân', 'Fertilizer', '化肥种类'), value: p.name },
      { label: T('Giá tham khảo trong nước, bao 50 kg', 'Local reference price, 50 kg bag', '国内参考价，50公斤袋'), value: `${num(p.ref.lo)} - ${num(p.ref.hi)}, ${p.refDate}` },
      { label: T('Giá thế giới mới nhất', 'Latest world prices', '最新国际价格'), value: p.month(latest.date) },
    ],
    build: (settings, inputs) => {
      const [quote, bags, months, share, hold] = ['quote', 'bags', 'months', 'share', 'hold'].map((k) => numberOf(settings, k));
      const total = quote * bags;
      const plan = fertilizerPlans(p.mix, total, months, share / 100, hold);
      const n = plan.changes.length;
      const waitDearer = sharePct(plan.wait, (v) => v > plan.now);
      const splitDearer = sharePct(plan.split, (v) => v > plan.now);
      const advice = adviceOf(waitDearer);
      const c = chance(waitDearer);
      const q = compareQuote(quote, 50, p.ref);
      const gap = Math.round(Math.abs(q.pct));
      const verdict = {
        high: T(`cao hơn mức cao nhất của giá tham khảo ${gap}%`, `${gap}% above the top of the reference range`, `比参考价上限高${gap}%`),
        normal: T('nằm trong khoảng tham khảo', 'within the reference range', '在参考价范围内'),
        low: T(`thấp hơn mức thấp nhất của giá tham khảo ${gap}%`, `${gap}% below the bottom of the reference range`, `比参考价下限低${gap}%`),
        'too-low': T(`thấp bất thường, dưới mức thấp nhất ${gap}%`, `unusually low, ${gap}% below the bottom of the range`, `异常偏低，比下限低${gap}%`),
      }[q.verdict];
      const reserve = quantile(plan.split, 0.9);
      const name = T(lowerFirst(p.name), p.name, p.name);

      return {
        title: T(`Báo cáo mua phân bón: ${name}`, `Fertilizer buying report: ${name}`, `化肥采购报告：${name}`),
        headline: {
          early: T('Nghiêng về mua sớm phần lớn lượng cần dùng', 'Buying most of it early looks better', '倾向于尽早购买大部分'),
          split: T('Nên chia ra mua nhiều lần', 'Better to buy in several parts', '建议分多次购买'),
          later: T('Chưa cần mua hết ngay', 'No need to buy it all now', '不必现在全部买齐'),
        }[advice],
        summary: [
          T(`Giá báo ${dong(quote)} mỗi bao ${verdict}.`, `The quote of ${dong(quote)} per bag is ${verdict}.`, `每袋报价${dong(quote)}，${verdict}。`),
          T(`Trong ${n} khoảng ${months} tháng đã qua, có ${c} số lần chờ tới cuối kỳ mới mua thì tốn hơn mua hết ngay.`, `In ${c} of the ${n} past ${months}-month periods, waiting until the end cost more than buying everything at once.`, `在过去${n}个${months}个月时段中，有${c}的情形等到期末再买比立即买齐更贵。`),
        ].join(' '),
        figures: [
          { label: T('Tiền nếu mua hết hôm nay', 'Cost if you buy it all today', '今天买齐的费用'), value: dong(total) },
          { label: T('Giá báo so với tham khảo', 'Quote against the reference', '报价与参考价相比'), value: q.verdict === 'normal' ? T('trong khoảng', 'within range', '在范围内') : signedPct(q.pct) },
          { label: T('Khả năng chờ thì tốn hơn', 'Chance waiting costs more', '等待更贵的可能性'), value: c },
          { label: T('Nên chuẩn bị nếu mua dần', 'Set aside if buying in parts', '分批购买应准备'), value: dong(reserve) },
        ],
        parts: [
          {
            title: T('So ba cách mua', 'Three ways to buy', '三种购买方式对比'),
            blocks: [
              {
                kind: 'table',
                head: [T('Cách mua', 'Plan', '方式'), T('Thường tốn', 'Typical cost', '通常费用'), T('1 trong 10 lần tốn hơn', '1 in 10 cases costs over', '十次中有一次超过'), T('Tỷ lệ tốn hơn mua ngay', 'Share dearer than buying now', '比立即购买更贵的比例')],
                rows: [
                  [T('Mua hết hôm nay, cộng tiền trữ', 'All today, plus storage', '今天买齐，加仓储费'), dong(plan.now), dong(plan.now), '-'],
                  [T(`Chia đều ${months + 1} lần, mỗi tháng một lần từ hôm nay`, `${months + 1} equal parts, monthly from today`, `从今天起每月一次，平分${months + 1}次`), dong(quantile(plan.split, 0.5)), dong(reserve), chance(splitDearer)],
                  [T(`Chờ ${months} tháng rồi mua hết`, `Wait ${months} months, then buy all`, `等${months}个月后一次买齐`), dong(quantile(plan.wait, 0.5)), dong(quantile(plan.wait, 0.9)), c],
                ],
              },
              { kind: 'text', text: T('Mua dần không phải lúc nào cũng rẻ nhất, nhưng tránh được việc dồn hết tiền vào đúng lúc giá cao.', 'Buying in parts is not always the cheapest, but it avoids spending everything just when prices peak.', '分批购买未必最便宜，但可避免在高价时投入全部资金。') },
            ],
          },
          {
            title: T(`Giá phân từng thay đổi bao nhiêu sau ${months} tháng`, `How far prices moved in ${months} months`, `${months}个月内化肥价格曾变化多少`),
            blocks: [
              { kind: 'bars', label: T(`Mức thay đổi giá trong nước, tính bằng ${share}% mức thay đổi của giá thế giới. Cột màu cam là giá tăng.`, `Change in the local price, taken as ${share}% of the world price change. Orange bars are price rises.`, `国内价格变化，按国际价格变化的${share}%计算。橙色为涨价。`), bars: barsOf(histogram(plan.changes), signedPct, (b) => b.from !== null && b.from >= 0) },
              ...(share ? [{
                kind: 'table' as const,
                head: [T('Giá thế giới', 'World price', '国际价格'), T('So với một năm trước', 'Against a year earlier', '较上年同月'), T('Cao hơn bao nhiêu tháng đã ghi', 'Above how many recorded months', '高于多少已记录月份')],
                rows: p.mix.filter((m) => m.weight > 0).map((m) => {
                  const y = monthsBack(m.points, 12);
                  return [m.name, y ? moved(y.pct) : '-', `${Math.round(positionPct(m.points))}%`];
                }),
              }] : []),
              ...(p.outlook ? [{ kind: 'text' as const, text: T(`Dự báo tháng 10/2026 của Ngân hàng Thế giới: giá trung bình năm ${p.outlook.year} của ${lowerFirst(p.outlook.name)} ${moved(p.outlook.pct)} so với năm trước. Phép tính trên không dùng dự báo này.`, `The World Bank forecast of October 2026 has the ${p.outlook.year} average price (${p.outlook.name}) ${moved(p.outlook.pct)} on the year before. The calculation above does not use this forecast.`, `世界银行2026年10月预测：${p.outlook.year}年${p.outlook.name}均价较上年${moved(p.outlook.pct)}。以上计算未使用该预测。`) }] : []),
            ],
          },
          {
            title: T('Nên làm gì', 'What to do', '建议'),
            blocks: [
              {
                kind: 'list',
                ordered: true,
                items: [
                  {
                    high: T('Hỏi thêm ít nhất hai đại lý trước khi mua, và hỏi rõ giá đã gồm tiền chở hay mua chịu chưa.', 'Ask at least two other dealers first, and check whether delivery or credit is included.', '购买前至少再问两家经销商，并确认是否含运费或赊账费用。'),
                    normal: T('Giá báo hợp lý. Có thể mua phần cần dùng trước.', 'The quote is fair. You can buy what you need first.', '报价合理，可先购买近期所需部分。'),
                    low: T('Giá tốt. Kiểm tra khối lượng bao, hạn dùng và nhãn trước khi mua nhiều.', 'A good price. Check the bag weight, expiry date and label before buying in quantity.', '价格不错。大量购买前请核对袋重、有效期和标签。'),
                    'too-low': T('Coi chừng phân kém chất lượng. Đòi hóa đơn, xem nhãn và nơi sản xuất trước khi trả tiền.', 'Beware of substandard product. Ask for an invoice and check the label and maker before you pay.', '谨防劣质化肥。付款前请索取发票，并核对标签和生产商。'),
                  }[q.verdict],
                  {
                    early: T('Mua sớm phần lớn nếu có tiền sẵn và kho khô ráo. Đừng vay lãi cao để mua trữ.', 'Buy most of it early if you have cash and dry storage. Do not take costly loans to stock up.', '若有现金和干燥仓库，可尽早购买大部分。不要借高息贷款囤货。'),
                    split: T(`Chia làm ${months + 1} lần mua, mỗi tháng một lần, theo đúng lượng sắp bón.`, `Split it into ${months + 1} purchases, one a month, matching what you are about to apply.`, `分${months + 1}次购买，每月一次，按即将施用的量采购。`),
                    later: T('Mua đủ cho lần bón gần nhất, phần còn lại mua sau. Vẫn hỏi giá mỗi tháng.', 'Buy enough for the next application and the rest later. Keep checking prices monthly.', '先买够下次施用的量，其余以后再买，并每月询价。'),
                  }[advice],
                  T('Phân tích đất trước khi mua. Bón đúng lượng thường tiết kiệm hơn chờ giá xuống.', 'Test your soil before buying. Applying the right amount often saves more than waiting for a lower price.', '购买前先测土。合理用量往往比等降价更省钱。'),
                ],
              },
            ],
          },
          inputParts(inputs, settings),
          methodPart(
            [
              T(`Máy lấy từng tháng trong khoảng 5 năm giá thế giới làm ngày bắt đầu, được ${n} trường hợp có thật, rồi tính số tiền của ba cách mua trong mỗi trường hợp.`, `The calculation takes each month in about five years of world prices as a start date, giving ${n} real cases, and works out the cost of the three plans in each.`, `算法以约五年国际价格中的每个月为起点，得到${n}个真实情形，并计算三种购买方式在每个情形下的费用。`),
              ...(p.mix.length > 1 ? [T('NPK không có giá thế giới riêng, nên trang ghép từ giá urê, DAP và kali theo phần đóng góp của từng loại vào giá trị bao phân.', 'NPK has no world price of its own, so we combine urea, DAP and potash by their share of the value in the bag.', 'NPK没有单独的国际价格，因此按尿素、磷酸二铵和钾肥在袋中价值的占比合成。')] : []),
              T(`Chờ mua mà tốn hơn trong ít nhất ${LEAN}% trường hợp thì nghiêng về mua sớm, từ ${100 - LEAN}% trở xuống thì chưa cần vội, còn lại nên chia ra. Mức này do trang tự đặt.`, `If waiting costs more in at least ${LEAN}% of cases we lean to buying early, at ${100 - LEAN}% or less there is no rush, and otherwise we suggest splitting. We set these limits.`, `若等待在至少${LEAN}%的情形中更贵，则倾向于早买；${100 - LEAN}%及以下则不必着急；其余建议分批。该标准由本站设定。`),
              T(`Giá báo thấp hơn mức thấp nhất từ ${TOO_LOW_PCT}% thì coi là bất thường.`, `A quote ${TOO_LOW_PCT}% or more below the bottom of the range counts as unusual.`, `报价比下限低${TOO_LOW_PCT}%以上视为异常。`),
              sameResultText(),
            ],
            [
              T('Giá sắp tới. Giai đoạn 2021 đến 2022 có đợt tăng rồi giảm rất mạnh, có thể không lặp lại.', 'Future prices. The sharp rise and fall of 2021 and 2022 may not happen again.', '未来价格。2021至2022年的暴涨暴跌未必重演。'),
              T('Giá trong nước đi theo giá thế giới nhanh hay chậm. Thực tế thường có độ trễ, và mỗi vùng mỗi khác.', 'How quickly local prices follow world prices. In practice there is often a delay, and it varies by region.', '国内价格跟随国际价格的快慢。实际往往有滞后，且各地不同。'),
            ],
            p.sources,
            [HISTORY_METHOD(), NO_CHANGE_METHOD()],
          ),
        ],
      };
    },
  };
}
