/** Báo cáo cho trang Giá nông sản hôm nay: giá đang đi đâu, bán ngay hay chờ, và so giá giữa các vùng */
import { TREND_PCT, daysApart, summarize, trendOf, type PricePoint } from '../../market/priceEngine.ts';
import { money, num, perKg, signedPct } from '../../../features/simulation/format.ts';
import { histogram, sharePct, summarizeRuns } from './core.ts';
import { MIN_BULLETINS, MIN_MOVES, canResample, pointDaysAgo, positionPct, resamplePrices, worstDrawdown, type Drift } from './history.ts';
import { type AlgoSpec, type Block, type InputRow, type Part, type Setting, type Source, HISTORY_METHOD, NO_CHANGE_METHOD, T, barsOf, chance, inputParts, marketText, methodPart, moved, numberOf, optionalWhy, ownWhy, sameResultText } from './kit.ts';

export interface PriceRow {
  key: string;
  label: string;
  points: PricePoint[];
}
export interface PricesInput {
  cropId: string;
  cropName: string;
  /** Các vùng hoặc loại của cây này, và dòng đang xem */
  rows: PriceRow[];
  rowKey: string;
  /** Giá Robusta thế giới theo tháng, chỉ dùng cho cà phê */
  world?: PricePoint[];
  day: (iso: string) => string;
  sources: Source[];
}

/** Sầu riêng chín là phải bán, nên chỉ xét vài ngày tới hai tuần */
const waitSettings = (fresh: boolean): Setting[] => [
  {
    kind: 'number',
    key: 'days',
    label: T('Định chờ thêm bao nhiêu ngày', 'Days you might wait', '打算再等多少天'),
    value: fresh ? 7 : 30,
    min: 1,
    max: fresh ? 14 : 60,
    unit: T('ngày', 'days', '天'),
    why: fresh
      ? T('Tối đa 14 ngày vì trái chín không giữ được lâu.', 'At most 14 days, since ripe fruit does not keep.', '最多14天，因为成熟果实不耐放。')
      : T('Tối đa 60 ngày, vì số liệu giá trong nước của trang còn ngắn.', 'At most 60 days, because our local price history is still short.', '最多60天，因为本站国内价格数据仍较短。'),
  },
  {
    kind: 'number',
    key: 'hold',
    label: fresh ? T('Hao hụt khi chờ, mỗi tuần', 'Losses while waiting, per week', '等待期间每周损耗') : T('Kho, hao hụt và lãi vay, mỗi tháng', 'Storage, losses and interest, per month', '每月仓储、损耗和利息'),
    value: fresh ? 5 : 2,
    min: 0,
    max: 50,
    unit: '%',
    why: ownWhy(),
  },
  { kind: 'number', key: 'kg', label: T('Lượng hàng định bán', 'Amount to sell', '计划出售数量'), value: 0, min: 0, max: 999_999, unit: 'kg', optional: true, why: optionalWhy() },
  { kind: 'number', key: 'cost', label: T('Giá thành của bạn', 'Your cost of production', '您的生产成本'), value: 0, min: 0, max: 999_999, unit: perKg(), optional: true, why: optionalWhy() },
];

export function pricesSpec(p: PricesInput): AlgoSpec {
  const fresh = p.cropId === 'durian';
  const row = p.rows.find((r) => r.key === p.rowKey) ?? p.rows[0];
  const sum = summarize(row.points)!;
  const now = sum.latest.mid;
  const show = (n: number): string => `${num(n)} ${perKg()}`;
  /** Kết quả thử chỉ chính xác tới hàng trăm đồng */
  const about = (n: number): number => Math.round(n / 100) * 100;
  const crop = p.cropName;
  const inputs: InputRow[] = [
    { label: T('Cây và nơi bán', 'Crop and place', '作物与地点'), value: `${crop}, ${row.label}` },
    { label: T('Giá mới nhất', 'Latest price', '最新价格'), value: `${show(now)}, ${p.day(sum.latest.date)}` },
    { label: T('Số bản tin có giá', 'Bulletins with a price', '有价格的公告数'), value: `${row.points.length}, ${p.day(row.points[0].date)} - ${p.day(sum.latest.date)}` },
  ];
  return {
    resetKey: p.cropId,
    slug: 'gia-nong-san',
    text: marketText(
      T('Thuật toán đọc mọi bản tin giá của nơi đang xem, cho biết giá đang đi đâu, bán ngay hay chờ thêm thì hơn, và vùng nào đang trả cao.', 'The calculation reads every bulletin for the place you are viewing, then shows where the price is heading, whether to sell now or wait, and which region pays more.', '算法读取当前产区的全部价格公告，说明价格走向、现在卖还是再等，以及哪个产区出价更高。'),
      T('Bạn đang tính bán thế nào?', 'How are you planning to sell?', '您打算怎样出售？'),
    ),
    settings: waitSettings(fresh),
    missing: null,
    inputs,
    build: (settings, rows) => {
      const [days, hold, kg, cost] = ['days', 'hold', 'kg', 'cost'].map((k) => numberOf(settings, k));
      const trend = trendOf(sum);
      const monthPct = sum.month?.pct ?? 0;
      const span = sum.month ? daysApart(sum.month.from.date, sum.latest.date) : 0;
      const drop = worstDrawdown(row.points);
      const position = positionPct(row.points);
      const still = daysApart(sum.unchangedSince.date, sum.latest.date);
      const able = canResample(row.points);
      const keep = 1 - (hold / 100) * (days / (fresh ? 7 : 30));
      const later = (drift: Drift): number[] => resamplePrices(row.points, days, drift).map((v) => Math.max(0, v * keep));
      const net = able ? later('none') : [];
      const runs = able ? summarizeRuns(net) : null;
      const better = able ? sharePct(net, (v) => v > now) : 0;
      const c = chance(better);
      const cash = (value: number, perKilo = value === now ? now : about(value)): string => (kg ? `${show(perKilo)} (${money(perKilo * kg)})` : show(perKilo));

      const waitBlocks = (): Block[] => {
        if (!runs)
          return [
            {
              kind: 'text',
              text: T(
                `Chưa tính được phần này cho nơi đang xem. Cần ít nhất ${MIN_BULLETINS} bản tin và ${MIN_MOVES} lần đổi giá, trong khi ở đây giá đứng yên quá nhiều hoặc có quá ít bản tin. Hãy chọn vùng khác ở đầu trang.`,
                `This part cannot be worked out here. It needs at least ${MIN_BULLETINS} bulletins and ${MIN_MOVES} price changes, but the price here barely moved or has too few bulletins. Pick another region at the top of the page.`,
                `当前产区无法计算此部分。至少需要${MIN_BULLETINS}期公告和${MIN_MOVES}次价格变动，而这里价格几乎未变或公告太少。请在页面上方选择其他产区。`,
              ),
            },
          ];
        const half = summarizeRuns(net.map((v) => (v + now) / 2));
        const drifts: [string, number[]][] = [
          [T('Đà gần đây còn tiếp', 'Recent trend continues', '近期走势延续'), later('keep')],
          [T('Giá không có hướng rõ', 'No clear direction', '没有明确方向'), net],
          [T('Đà gần đây đảo chiều', 'Recent trend reverses', '近期走势反转'), later('flip')],
        ];
        return [
          {
            kind: 'bars',
            label: T(
              `Số tiền thu về mỗi kg nếu bán sau ${days} ngày, đã trừ chi phí chờ (${perKg()}), và phần trăm số lần thử. Bán hôm nay được ${num(now)}.`,
              `What you keep per kg if you sell after ${days} days, net of waiting costs (${perKg()}), and share of trials. Selling today brings ${num(now)}.`,
              `等${days}天后出售、扣除等待成本后的每公斤所得（${perKg()}），及占试算次数的比例。今天出售为${num(now)}。`,
            ),
            bars: barsOf(histogram(net, now), num, (b) => b.to !== null && b.to <= now),
          },
          {
            kind: 'table',
            head: [T('Cách bán', 'Plan', '方案'), T('Thường thu về', 'Typical result', '通常所得'), T('1 trong 10 lần chỉ còn dưới', '1 in 10 trials is below', '十次中有一次低于')],
            rows: [
              [T('Bán hết hôm nay', 'Sell all today', '今天全部卖出'), cash(now), cash(now)],
              [T('Bán một nửa, chờ một nửa', 'Sell half, hold half', '卖一半，留一半'), cash(half.p50), cash(half.p10)],
              [T('Chờ rồi bán hết', 'Wait, then sell all', '等待后全部卖出'), cash(runs.p50), cash(runs.p10)],
            ],
          },
          {
            kind: 'text',
            text: T('Kết quả đổi nhiều theo việc đà giá gần đây có còn hay không, mà không ai biết trước điều đó:', 'The result depends heavily on whether the recent trend lasts, which nobody can know in advance:', '结果很大程度上取决于近期走势能否延续，而这无人能预知：'),
          },
          {
            kind: 'table',
            head: [T('Trường hợp', 'Case', '情形'), T('Thường thu về sau khi chờ', 'Typical result after waiting', '等待后通常所得'), T('Khả năng chờ có lợi hơn', 'Chance waiting pays', '等待更划算的可能性')],
            rows: drifts.map(([name, v]) => [name, show(about(summarizeRuns(v).p50)), chance(sharePct(v, (x) => x > now))]),
          },
        ];
      };

      const moves = ([
        [T('Khoảng 1 tuần', 'About 1 week', '约一周'), pointDaysAgo(row.points, 7)],
        [T('Khoảng 2 tuần', 'About 2 weeks', '约两周'), pointDaysAgo(row.points, 14)],
        [T('Khoảng 1 tháng', 'About 1 month', '约一个月'), pointDaysAgo(row.points, 30)],
        [T('Từ bản tin đầu tiên', 'Since the first bulletin', '自首期公告以来'), row.points[0]],
      ] as [string, PricePoint | null][]).flatMap(([label, from]) => (from && from !== sum.latest ? [[label, `${show(from.mid)}, ${p.day(from.date)}`, moved((now / from.mid - 1) * 100)]] : []));

      const others = p.rows.flatMap((r) => {
        const s = summarize(r.points);
        return s ? [{ label: r.label, mid: s.latest.mid, date: s.latest.date, month: s.month }] : [];
      }).sort((a, b) => b.mid - a.mid);
      const regions: Part[] = others.length < 2 ? [] : [
        {
          title: fresh ? T('So giữa các giống, loại và vùng', 'Varieties, grades and regions compared', '品种、等级与产区对比') : T('So giá giữa các vùng', 'Regions compared', '各产区对比'),
          blocks: [
            {
              kind: 'table',
              head: [fresh ? T('Giống, loại, vùng', 'Variety, grade, region', '品种、等级、产区') : T('Vùng', 'Region', '产区'), T('Giá', 'Price', '价格'), T('Khoảng 1 tháng', 'About 1 month', '约一个月')],
              rows: others.map((o) => [o.label, `${show(o.mid)}${o.date === sum.latest.date ? '' : `, ${p.day(o.date)}`}`, o.month ? moved(o.month.pct) : '-']),
            },
            ...(fresh ? [] : [{
              kind: 'text' as const,
              text: T(
                `Nơi trả cao nhất hơn nơi thấp nhất ${show(others[0].mid - others[others.length - 1].mid)}. Chỉ nên chở đi xa khi tiền chở mỗi kg thấp hơn mức chênh này.`,
                `The best region pays ${show(others[0].mid - others[others.length - 1].mid)} more than the lowest. Hauling further only makes sense if transport per kg costs less than the gap.`,
                `最高产区比最低产区高${show(others[0].mid - others[others.length - 1].mid)}。只有每公斤运费低于该差价时才值得远运。`,
              ),
            }]),
          ],
        },
      ];

      const world: Part[] = !p.world?.length ? [] : (() => {
        const w = summarize(p.world)!;
        const pos = Math.round(positionPct(p.world));
        return [{
          title: T('Nhìn ra giá Robusta thế giới', 'World Robusta prices', '国际罗布斯塔价格'),
          blocks: [{
            kind: 'text' as const,
            text: T(
              `Giá trung bình tháng ${w.latest.date.slice(5, 7)}/${w.latest.date.slice(0, 4)} cao hơn ${pos}% số tháng trong khoảng 5 năm qua. Giá trong nước mới có từ ${p.day(row.points[0].date)}, nên hãy xem thêm trang Giá thế giới để thấy chu kỳ dài hơn.`,
              `The average for ${w.latest.date.slice(0, 7)} is higher than ${pos}% of the months in the past five years or so. Our local prices only start on ${p.day(row.points[0].date)}, so see the World prices page for the longer cycle.`,
              `${w.latest.date.slice(0, 7)}的平均价高于近五年中${pos}%的月份。本站国内价格仅从${p.day(row.points[0].date)}开始，更长周期请见“国际价格”页面。`,
            ),
          }],
        }];
      })();

      const margin = cost ? (now / cost - 1) * 100 : 0;
      const costPart: Part[] = !cost ? [] : [{
        title: T('So với giá thành của bạn', 'Against your cost', '与您的成本相比'),
        blocks: [{
          kind: 'text',
          text: [
            now >= cost
              ? T(`Bán hôm nay lãi ${show(now - cost)}, tức ${Math.round(margin)}% giá thành.`, `Selling today earns ${show(now - cost)} over cost, or ${Math.round(margin)}%.`, `今天出售每公斤盈利${show(now - cost)}，为成本的${Math.round(margin)}%。`)
              : T(`Bán hôm nay lỗ ${show(cost - now)}.`, `Selling today loses ${show(cost - now)}.`, `今天出售每公斤亏损${show(cost - now)}。`),
            ...(runs ? [T(`Nếu chờ ${days} ngày, khả năng thu về dưới giá thành là ${chance(sharePct(net, (v) => v < cost))}.`, `If you wait ${days} days, the chance of ending below cost is ${chance(sharePct(net, (v) => v < cost))}.`, `若等待${days}天，所得低于成本的可能性为${chance(sharePct(net, (v) => v < cost))}。`)] : []),
          ].join(' '),
        }],
      }];

      const advice = [
        {
          falling: T('Giá đang giảm. Nếu cần tiền hoặc không có kho tốt, nên bán bớt sớm và chia làm nhiều đợt.', 'The price is falling. If you need cash or lack good storage, sell part of it early and spread the rest.', '价格正在下跌。如需资金或缺乏良好仓储，宜尽早卖出一部分，其余分批出售。'),
          rising: T('Giá đang tăng. Bán làm nhiều đợt để vừa có tiền vừa còn hàng nếu giá lên tiếp, đừng chờ đúng đỉnh.', 'The price is rising. Sell in batches so you earn now and still hold stock if it climbs. Do not try to hit the peak.', '价格正在上涨。分批出售，既有收入又保留部分货源，不要试图卖在最高点。'),
          steady: T('Giá ít thay đổi. Quyết định theo nhu cầu tiền và chi phí giữ hàng hơn là theo giá.', 'The price is steady. Let cash needs and holding costs decide rather than the price.', '价格平稳。应根据资金需求和持有成本来决定，而非价格。'),
        }[trend],
        ...(runs
          ? [fresh
              ? T('Với sầu riêng, độ chín quyết định ngày cắt. Chỉ dời ngày cắt khi trái chưa đủ tuổi.', 'With durian, ripeness sets the cutting date. Only delay if the fruit is not mature yet.', '榴莲的采收期由成熟度决定，只有果实未成熟时才推迟采收。')
              : T(`Nếu chờ, hãy đặt sẵn mức giá sẽ bán. Trong 10 lần thử có 1 lần thu về dưới ${show(about(runs.p10))}.`, `If you wait, set a price at which you will sell. In 1 of 10 trials you keep less than ${show(about(runs.p10))}.`, `如果等待，请先定好出售价位。十次试算中有一次所得低于${show(about(runs.p10))}。`)]
          : []),
        T('Hỏi giá ít nhất hai nơi thu mua gần bạn. Giá bản tin chỉ để tham khảo.', 'Ask at least two buyers near you. Bulletin prices are for reference only.', '至少向附近两家收购商询价，公告价格仅供参考。'),
      ];

      return {
        title: T(`Báo cáo giá ${crop.toLowerCase()}: ${row.label}`, `${crop} price report: ${row.label}`, `${crop}价格报告：${row.label}`),
        level: trend === 'falling' ? 'bad' : trend === 'rising' ? 'good' : undefined,
        headline: {
          falling: T(`Giá đang giảm: ${Math.round(-monthPct)}% trong ${span} ngày`, `The price is falling: ${Math.round(-monthPct)}% in ${span} days`, `价格下跌：${span}天内下跌${Math.round(-monthPct)}%`),
          rising: T(`Giá đang tăng: ${Math.round(monthPct)}% trong ${span} ngày`, `The price is rising: ${Math.round(monthPct)}% in ${span} days`, `价格上涨：${span}天内上涨${Math.round(monthPct)}%`),
          steady: T(`Giá ít biến động trong ${span} ngày qua`, `The price has been steady over the past ${span} days`, `近${span}天价格平稳`),
        }[trend],
        summary: [
          T(`Giá mới nhất là ${show(now)}, ngày ${p.day(sum.latest.date)}.`, `The latest price is ${show(now)}, on ${p.day(sum.latest.date)}.`, `最新价格为${show(now)}（${p.day(sum.latest.date)}）。`),
          runs
            ? T(
                `Nếu chờ thêm ${days} ngày và trừ chi phí chờ, khả năng thu về nhiều hơn bán hôm nay là ${c} khi giá không có hướng rõ. Trong 10 lần thử, 8 lần thu về từ ${num(about(runs.p10))} đến ${show(about(runs.p90))}.`,
                `If you wait ${days} days and pay the waiting costs, the chance of doing better than today is ${c} when the price has no clear direction. In 8 of 10 trials you keep ${num(about(runs.p10))} to ${show(about(runs.p90))}.`,
                `若再等${days}天并扣除等待成本，在价格没有明确方向时，所得高于今天的可能性为${c}。十次试算中有八次所得在${num(about(runs.p10))}至${show(about(runs.p90))}之间。`,
              )
            : T('Số liệu ở đây chưa đủ để thử việc chờ thêm.', 'There is not enough data here to test waiting.', '此处数据不足，无法测试等待的结果。'),
        ].join(' '),
        figures: [
          { label: T('Giá mới nhất', 'Latest price', '最新价格'), value: show(now) },
          { label: T(`Thay đổi trong ${span} ngày`, `Change over ${span} days`, `${span}天变化`), value: signedPct(monthPct) },
          { label: T('Khả năng chờ có lợi hơn bán ngay', 'Chance waiting beats selling now', '等待优于立即出售的可能性'), value: runs ? c : T('chưa đủ số liệu', 'not enough data', '数据不足') },
          { label: T('Đợt giảm sâu nhất đã ghi', 'Deepest fall on record', '有记录的最大跌幅'), value: drop.pct ? signedPct(drop.pct) : T('chưa có', 'none', '无') },
        ],
        parts: [
          {
            title: T('Giá đã đi thế nào', 'How the price has moved', '价格走势'),
            blocks: [
              { kind: 'table', head: [T('So với', 'Compared with', '对比'), T('Giá lúc đó', 'Price then', '当时价格'), T('Đến nay', 'Since then', '至今')], rows: moves },
              {
                kind: 'list',
                items: [
                  T(`Giá hiện cao hơn ${Math.round(position)}% số bản tin đã ghi. Thấp nhất là ${show(sum.min.mid)} (${p.day(sum.min.date)}), cao nhất là ${show(sum.max.mid)} (${p.day(sum.max.date)}).`, `The price is above ${Math.round(position)}% of recorded bulletins. The low was ${show(sum.min.mid)} (${p.day(sum.min.date)}) and the high ${show(sum.max.mid)} (${p.day(sum.max.date)}).`, `目前价格高于${Math.round(position)}%的已记录公告。最低为${show(sum.min.mid)}（${p.day(sum.min.date)}），最高为${show(sum.max.mid)}（${p.day(sum.max.date)}）。`),
                  ...(drop.pct ? [T(`Đợt giảm sâu nhất là ${Math.round(-drop.pct)}%, từ ${p.day(drop.from.date)} đến ${p.day(drop.to.date)}.`, `The deepest fall was ${Math.round(-drop.pct)}%, from ${p.day(drop.from.date)} to ${p.day(drop.to.date)}.`, `最大跌幅为${Math.round(-drop.pct)}%，从${p.day(drop.from.date)}到${p.day(drop.to.date)}。`)] : []),
                  ...(still >= 7 ? [T(`Giá đứng yên từ ${p.day(sum.unchangedSince.date)}. Có thể đã hết vụ hoặc nguồn chưa khảo sát lại.`, `The price has not changed since ${p.day(sum.unchangedSince.date)}. The region may be out of season, or not surveyed again.`, `价格自${p.day(sum.unchangedSince.date)}起未变，可能已过产季或尚未重新调查。`)] : []),
                ],
              },
            ],
          },
          { title: T('Bán ngay hay chờ thêm', 'Sell now or wait', '现在卖还是再等'), blocks: waitBlocks() },
          ...regions,
          ...costPart,
          ...world,
          { title: T('Nên làm gì', 'What to do', '建议'), blocks: [{ kind: 'list', ordered: true, items: advice }] },
          inputParts(rows, settings),
          methodPart(
            [
              T(`Giá được coi là đang tăng hoặc giảm khi lệch từ ${TREND_PCT}% trong khoảng một tháng. Mức này do trang tự đặt.`, `The price counts as rising or falling after a move of ${TREND_PCT}% or more in about a month. We set this limit.`, `约一个月内变动达${TREND_PCT}%才视为上涨或下跌，该标准由本站设定。`),
              T('Để thử việc chờ, máy ghép ngẫu nhiên các đoạn 5 bản tin liền nhau đã có thật, 10.000 lần. Hướng tăng hay giảm chung của giai đoạn vừa qua được bỏ ra, rồi mới xét riêng trường hợp đà còn tiếp hoặc đảo chiều.', 'To test waiting, the calculation joins random runs of 5 real consecutive bulletins, 10,000 times. The overall direction of the recent period is removed first, then tested separately as continuing or reversing.', '为测试等待的结果，算法随机拼接真实的连续5期公告，共10,000次。先去除近期整体涨跌方向，再分别测试走势延续或反转的情形。'),
              T('Trang không đoán hướng giá, vì nghiên cứu cho thấy dự báo giá hàng hóa thường không hơn cách coi giá giữ nguyên.', 'We do not guess the direction, because research finds commodity price forecasts often do no better than assuming no change.', '本站不猜测方向，因为研究表明大宗商品价格预测往往并不优于“价格不变”的假设。'),
              sameResultText(),
            ],
            [
              T(`Những biến động lớn hơn các đợt đã ghi. Trang mới có giá từ ${p.day(row.points[0].date)}.`, `Swings larger than those on record. Our prices start on ${p.day(row.points[0].date)}.`, `超出已有记录的波动。本站价格从${p.day(row.points[0].date)}开始。`),
              T('Giá thật ở vườn bạn, vốn còn tùy độ ẩm, tạp chất, kích cỡ và người mua.', 'The real price at your farm, which depends on moisture, impurities, size and the buyer.', '您果园的实际成交价，它还取决于水分、杂质、大小和买家。'),
            ],
            p.sources,
            [HISTORY_METHOD(), NO_CHANGE_METHOD()],
          ),
        ],
      };
    },
  };
}
