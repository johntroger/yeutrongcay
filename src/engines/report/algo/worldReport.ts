/** Báo cáo cho trang Giá thế giới: giá đang ở đâu so với 5 năm, và từng giảm sâu tới mức nào */
import { type PricePoint } from '../../market/priceEngine.ts';
import { monthsBack } from '../../market/worldEngine.ts';
import { signedPct } from '../../../features/simulation/format.ts';
import { histogram, levelOf, quantile, sharePct } from './core.ts';
import { monthWindows, positionPct, worstDrawdown } from './history.ts';
import { type AlgoSpec, type InputRow, type Part, type Source, HISTORY_METHOD, NO_CHANGE_METHOD, T, barsOf, chance, inputParts, levelText, lowerFirst, marketText, methodPart, moved, numberOf, ownWhy, sameResultText } from './kit.ts';

export interface WorldRow {
  key: string;
  name: string;
  points: PricePoint[];
}
export interface WorldInput {
  rows: WorldRow[];
  key: string;
  spec: string;
  /** Giá kèm đơn vị */
  show: (n: number) => string;
  month: (iso: string) => string;
  source: Source;
}
/** Dưới mức này thì quá ít trường hợp để nói gì */
const MIN_CASES = 6;

export function worldSpec(p: WorldInput): AlgoSpec {
  const row = p.rows.find((r) => r.key === p.key) ?? p.rows[0];
  const { points } = row;
  const last = points[points.length - 1];
  const name = T(lowerFirst(row.name), row.name, row.name);
  const inputs: InputRow[] = [
    { label: T('Mặt hàng', 'Commodity', '商品'), value: `${row.name}, ${p.spec}` },
    { label: T('Giá mới nhất', 'Latest price', '最新价格'), value: `${p.show(last.mid)}, ${p.month(last.date)}` },
    { label: T('Số tháng có giá', 'Months with a price', '有价格的月份数'), value: `${points.length}, ${p.month(points[0].date)} - ${p.month(last.date)}` },
  ];
  return {
    resetKey: 'world',
    slug: 'gia-the-gioi',
    text: marketText(
      T('Thuật toán xét mọi giai đoạn trong 5 năm giá thế giới để cho biết giá đang cao hay thấp, và từng giảm sâu tới mức nào.', 'The calculation checks every stretch of five years of world prices to show whether the price is high or low now and how far it has fallen before.', '算法检查五年国际价格中的每个时段，说明当前价格是高是低，以及曾经跌到什么程度。'),
      T('Bạn muốn nhìn xa bao lâu?', 'How far ahead do you want to look?', '您想看多长时间？'),
    ),
    settings: [
      { kind: 'number', key: 'months', label: T('Khoảng thời gian cần xét', 'Period to look at', '考察时长'), value: 6, min: 1, max: 24, unit: T('tháng', 'months', '个月'), why: T('Ví dụ số tháng từ nay tới lúc bạn bán. Tối đa 24 tháng vì chỉ có 5 năm số liệu.', 'For example, the months until you sell. At most 24, since there are only five years of data.', '例如距离出售的月数。因只有五年数据，最多24个月。') },
      { kind: 'number', key: 'limit', label: T('Mức giảm giá bạn lo ngại', 'Price fall that worries you', '您担心的跌幅'), value: 20, min: 1, max: 95, unit: '%', why: ownWhy() },
    ],
    missing: null,
    inputs,
    build: (settings, rows) => {
      const h = numberOf(settings, 'months');
      const limit = numberOf(settings, 'limit');
      const windows = monthWindows(points, h);
      const pct = windows.map((w) => w.pct);
      const fell = sharePct(pct, (v) => v <= -limit);
      const c = chance(fell);
      const level = levelOf(fell);
      const pos = Math.round(positionPct(points));
      const median = quantile(points.map((x) => x.mid), 0.5);
      const worst = windows.reduce((a, b) => (b.pct < a.pct ? b : a));
      const drop = worstDrawdown(points);
      const year = monthsBack(points, 12);
      const vsMedian = (last.mid / median - 1) * 100;

      // Xếp giá ba vùng thấp, giữa, cao rồi xem những lần giá ở cùng vùng với hôm nay
      const cuts = [quantile(points.map((x) => x.mid), 1 / 3), quantile(points.map((x) => x.mid), 2 / 3)];
      const zone = (v: number): number => (v < cuts[0] ? 0 : v < cuts[1] ? 1 : 2);
      const zoneName = (z: number): string => [T('vùng thấp', 'the low third', '低位区间'), T('vùng giữa', 'the middle third', '中位区间'), T('vùng cao', 'the high third', '高位区间')][z];
      const same = windows.filter((w) => zone(w.from.mid) === zone(last.mid)).map((w) => w.pct);
      const zoneRows = [0, 1, 2].map((z) => {
        const x = windows.filter((w) => zone(w.from.mid) === z).map((w) => w.pct);
        const few = x.length < MIN_CASES;
        return [
          `${zoneName(z).charAt(0).toUpperCase()}${zoneName(z).slice(1)}${z === zone(last.mid) ? T(' (hiện nay)', ' (now)', '（目前）') : ''}`,
          String(x.length),
          few ? T('quá ít để nói', 'too few to tell', '样本太少') : moved(quantile(x, 0.5)),
          few ? '-' : chance(sharePct(x, (v) => v < 0)),
        ];
      });

      const all = p.rows.flatMap((r) => {
        const w = monthWindows(r.points, h).map((x) => x.pct);
        if (w.length < MIN_CASES) return [];
        return [{ name: r.name, position: positionPct(r.points), fell: sharePct(w, (v) => v <= -limit), worst: Math.min(...w) }];
      }).sort((a, b) => b.fell - a.fell);

      const table: Part = {
        title: T('So với các mặt hàng khác', 'Compared with other commodities', '与其他商品相比'),
        blocks: [
          { kind: 'text', text: T('Mặt hàng hay rớt giá mạnh nhất đứng trên.', 'The commodity most prone to steep falls comes first.', '最容易大跌的商品排在最前。') },
          {
            kind: 'table',
            head: [T('Mặt hàng', 'Commodity', '商品'), T(`Giảm từ ${limit}% sau ${h} tháng`, `Fell ${limit}% or more in ${h} months`, `${h}个月内跌${limit}%以上`), T('Lần giảm nặng nhất', 'Worst fall', '最大跌幅'), T('Giá nay cao hơn', 'Price now is above', '现价高于')],
            rows: all.map((x) => [x.name, chance(x.fell), x.worst < 0 ? signedPct(x.worst) : '0%', T(`${Math.round(x.position)}% số tháng`, `${Math.round(x.position)}% of months`, `${Math.round(x.position)}%的月份`)]),
          },
        ],
      };

      return {
        title: T(`Báo cáo giá thế giới: ${name}`, `World price report: ${name}`, `国际价格报告：${name}`),
        level,
        headline: {
          good: T(`Ít khi rớt mạnh: ${c} số lần giảm từ ${limit}% sau ${h} tháng`, `Steep falls are rare: ${c} of cases fell ${limit}% or more in ${h} months`, `很少大跌：${h}个月内跌${limit}%以上的情形占${c}`),
          watch: T(`Có rủi ro rớt giá: ${c} số lần giảm từ ${limit}% sau ${h} tháng`, `Some risk of a steep fall: ${c} of cases fell ${limit}% or more in ${h} months`, `存在下跌风险：${h}个月内跌${limit}%以上的情形占${c}`),
          bad: T(`Hay rớt giá mạnh: ${c} số lần giảm từ ${limit}% sau ${h} tháng`, `Steep falls are common: ${c} of cases fell ${limit}% or more in ${h} months`, `经常大跌：${h}个月内跌${limit}%以上的情形占${c}`),
        }[level],
        summary: T(
          `Giá tháng ${p.month(last.date)} là ${p.show(last.mid)}, cao hơn ${pos}% số tháng đã ghi và ${vsMedian >= 0 ? 'cao' : 'thấp'} hơn mức giữa ${Math.round(Math.abs(vsMedian))}%. Trong ${windows.length} khoảng ${h} tháng đã qua, 8 trên 10 khoảng có giá thay đổi từ ${signedPct(quantile(pct, 0.1))} đến ${signedPct(quantile(pct, 0.9))}.`,
          `The ${p.month(last.date)} price is ${p.show(last.mid)}, above ${pos}% of recorded months and ${Math.round(Math.abs(vsMedian))}% ${vsMedian >= 0 ? 'above' : 'below'} the middle level. Of the ${windows.length} past ${h}-month periods, 8 in 10 saw a change between ${signedPct(quantile(pct, 0.1))} and ${signedPct(quantile(pct, 0.9))}.`,
          `${p.month(last.date)}价格为${p.show(last.mid)}，高于${pos}%的已记录月份，比中间水平${vsMedian >= 0 ? '高' : '低'}${Math.round(Math.abs(vsMedian))}%。在过去${windows.length}个${h}个月时段中，八成的价格变化在${signedPct(quantile(pct, 0.1))}至${signedPct(quantile(pct, 0.9))}之间。`,
        ),
        figures: [
          { label: T('Giá mới nhất', 'Latest price', '最新价格'), value: p.show(last.mid) },
          { label: T('So với một năm trước', 'Against a year earlier', '较上年同月'), value: year ? signedPct(year.pct) : '-' },
          { label: T('Mức giá giữa của cả giai đoạn', 'Middle price of the whole period', '整个时期的中间价'), value: p.show(median) },
          { label: T(`Lần giảm nặng nhất sau ${h} tháng`, `Worst fall over ${h} months`, `${h}个月内最大跌幅`), value: worst.pct < 0 ? signedPct(worst.pct) : '0%' },
        ],
        parts: [
          {
            title: T(`Giá từng thay đổi bao nhiêu sau ${h} tháng`, `How far prices moved in ${h} months`, `${h}个月内价格曾变化多少`),
            blocks: [
              {
                kind: 'bars',
                label: T(`Mức thay đổi giá, và phần trăm trong ${windows.length} khoảng thời gian đã qua.`, `Price change, and share of the ${windows.length} past periods.`, `价格变化幅度，及占过去${windows.length}个时段的比例。`),
                bars: barsOf(histogram(pct), signedPct, (b) => b.to !== null && b.to <= 0),
              },
              ...(worst.pct < 0 ? [{ kind: 'text' as const, text: T(`Khoảng xấu nhất bắt đầu từ ${p.month(worst.from.date)}: sau ${h} tháng giá giảm ${Math.round(-worst.pct)}%.`, `The worst period started in ${p.month(worst.from.date)}: ${h} months later the price was down ${Math.round(-worst.pct)}%.`, `最差时段始于${p.month(worst.from.date)}：${h}个月后价格下跌${Math.round(-worst.pct)}%。`) }] : []),
              ...(drop.pct < 0 ? [{ kind: 'text' as const, text: T(`Đợt giảm sâu nhất tính từ đỉnh tới đáy là ${Math.round(-drop.pct)}%, từ ${p.month(drop.from.date)} đến ${p.month(drop.to.date)}.`, `The deepest fall from peak to bottom was ${Math.round(-drop.pct)}%, from ${p.month(drop.from.date)} to ${p.month(drop.to.date)}.`, `从高点到低点的最大跌幅为${Math.round(-drop.pct)}%，从${p.month(drop.from.date)}到${p.month(drop.to.date)}。`) }] : []),
            ],
          },
          {
            title: T('Sau lúc giá cao hoặc thấp thì ra sao', 'What followed high and low prices', '高价和低价之后的走势'),
            blocks: [
              { kind: 'text', text: T(`Các tháng được chia đều thành ba vùng giá. Hiện nay giá ở ${zoneName(zone(last.mid))}.`, `Months are split evenly into three price zones. The price is now in ${zoneName(zone(last.mid))}.`, `所有月份按价格均分为三个区间，目前价格处于${zoneName(zone(last.mid))}。`) },
              {
                kind: 'table',
                head: [T('Giá lúc bắt đầu', 'Starting price', '起始价格'), T('Số trường hợp', 'Cases', '情形数'), T(`Thường thấy sau ${h} tháng`, `Typical change in ${h} months`, `${h}个月后通常变化`), T('Tỷ lệ giá giảm', 'Share that fell', '下跌比例')],
                rows: zoneRows,
              },
              { kind: 'text', text: T('Các khoảng thời gian chồng lên nhau và chỉ nằm trong 5 năm, nên bảng này cho thấy điều đã xảy ra, chưa đủ để coi là quy luật.', 'The periods overlap and all fall within five years, so this shows what happened and is not enough to call a rule.', '各时段相互重叠且都在五年之内，因此只能说明曾发生的情况，不足以视为规律。') },
            ],
          },
          table,
          {
            title: T('Nên làm gì', 'What to do', '建议'),
            blocks: [
              {
                kind: 'list',
                ordered: true,
                items: [
                  T(`Khi tính lãi cho cây lâu năm, dùng mức giá giữa ${p.show(median)}, rồi thử lại với giá thấp hơn ${Math.round(Math.max(0, -worst.pct))}%.`, `For perennial crops, plan with the middle price of ${p.show(median)}, then test again with a price ${Math.round(Math.max(0, -worst.pct))}% lower.`, `核算多年生作物时，请用中间价${p.show(median)}，再以低${Math.round(Math.max(0, -worst.pct))}%的价格复核。`),
                  zone(last.mid) === 2
                    ? T('Giá đang ở vùng cao. Đây là lúc nên bán hàng sẵn có và trả bớt nợ, chưa phải lý do để trồng thêm.', 'The price is in its high third. It is a time to sell stock and pay down debt, not a reason to plant more.', '价格处于高位。宜出售存货、偿还债务，而不应作为扩种的理由。')
                    : zone(last.mid) === 0
                      ? T('Giá đang ở vùng thấp. Giữ chi phí gọn, tránh vay thêm để chờ giá lên.', 'The price is in its low third. Keep costs lean and avoid borrowing to wait for a rise.', '价格处于低位。控制成本，避免借钱等待涨价。')
                      : T('Giá đang ở vùng giữa, chưa nghiêng rõ về bên nào. Bán hoặc mua làm nhiều đợt.', 'The price is in the middle third with no clear lean. Buy or sell in batches.', '价格处于中位，没有明显倾向。宜分批买卖。'),
                  T('Xem thêm giá trong nước trước khi bán. Giá thế giới cho thấy hướng, không phải giá bạn nhận được.', 'Check local prices before you sell. World prices show direction, not what you will be paid.', '出售前请查看国内价格。国际价格反映方向，而非您的实际售价。'),
                ],
              },
            ],
          },
          inputParts(rows, settings),
          methodPart(
            [
              T(`Máy lấy từng tháng đã có giá, so với giá đúng ${h} tháng sau đó, được ${windows.length} trường hợp có thật. Không thêm số giả định nào.`, `The calculation takes each month on record and compares it with the price exactly ${h} months later, giving ${windows.length} real cases. No assumed prices are added.`, `算法将每个有记录的月份与其后整${h}个月的价格比较，得到${windows.length}个真实情形，不加入任何假设价格。`),
              levelText(T(`tỷ lệ khoảng thời gian giá giảm từ ${limit}%`, `the share of periods with a fall of ${limit}% or more`, `跌幅达${limit}%以上的时段比例`)),
              ...(same.length < MIN_CASES ? [T(`Nhóm có dưới ${MIN_CASES} trường hợp thì không đưa ra tỷ lệ.`, `Groups with fewer than ${MIN_CASES} cases are left without a rate.`, `少于${MIN_CASES}个情形的组不给出比例。`)] : []),
              sameResultText(),
            ],
            [
              T('Giá sắp tới. Những gì đã xảy ra có thể không lặp lại.', 'Future prices. What happened before may not happen again.', '未来价格。过去发生的情况未必重演。'),
              T('Giá ở vườn, tỷ giá, tiền chở và chế biến.', 'Farm prices, exchange rates, transport and processing.', '地头价、汇率、运输和加工费用。'),
            ],
            [p.source],
            [HISTORY_METHOD(), NO_CHANGE_METHOD()],
          ),
        ],
      };
    },
  };
}
