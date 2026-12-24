/** Báo cáo cho trang Cảnh báo dư cung: gộp phần tự kiểm tra, tín hiệu giá và phép thử giá lúc thu hoạch */
import type { Trend } from '../../market/priceEngine.ts';
import { riskLevel } from '../../market/priceEngine.ts';
import { SENSITIVITY, futurePrice } from '../../simulation/supplyDemand.ts';
import { num, perKg, signedPct } from '../../../features/simulation/format.ts';
import { RUNS, around, histogram, levelOf, sharePct, simulate, summarizeRuns, triangular } from './core.ts';
import { WORST_YEAR_FALL } from './defaults.ts';
import { SENSITIVITY_RANGE } from './supplyReport.ts';
import { type AlgoSpec, type Setting, type Source, LEVEL_RANK, T, barsOf, chance, inputParts, levelText, lowerFirst, marketText, methodPart, moved, notForecast, numberOf, rangeLimit, runsText, sameResultText, spreadOf, swingTable } from './kit.ts';

/** Các đợt rớt giá có cả giá trước và sau trên báo, xem OVERSUPPLY_CASES. Lấy giữa khoảng */
export const REAL_FALLS = {
  jackfruit: { before: [45_000, 60_000], after: [5_000, 5_000] },
  chili: { before: [50_000, 50_000], after: [5_000, 7_000] },
} as const;
const middle = ([a, b]: readonly [number, number]): number => (a + b) / 2;
export const fallPct = (k: keyof typeof REAL_FALLS): number => Math.round((middle(REAL_FALLS[k].after) / middle(REAL_FALLS[k].before) - 1) * 100);
/** Diện tích mít cả nước, 2021 và 2026, theo VnBusiness */
export const JACKFRUIT_AREA_RISE = Math.round((84_000 / 40_000 - 1) * 100);

export interface OversupplyInput {
  cropId: string;
  /** Tên cây, hoặc "cây bạn định trồng" khi không có trong danh sách */
  cropName: string;
  /** Giá bản tin mới nhất và giá thành mẫu, 0 nếu trang không có */
  price: number;
  priceNote: string;
  cost: number;
  signal: { trend: Trend; pct: number } | null;
  questions: { id: string; q: string; tip: string }[];
  answers: Record<string, 'yes' | 'no'>;
  picker: NonNullable<AlgoSpec['picker']>;
  sources: Source[];
}

/** Khoảng dao động theo câu trả lời. Mỗi câu Có làm khoảng rộng thêm về phía xấu */
export function rushRanges(answers: Record<string, 'yes' | 'no'>): { supplyUp: number; demandDown: number } {
  const yes = (id: string): boolean => answers[id] === 'yes';
  const rush = yes('neighbours') ? (yes('long') ? JACKFRUIT_AREA_RISE : 50) : 20;
  return { supplyUp: rush + (yes('peak') ? 20 : 0), demandDown: yes('market') ? 40 : 15 };
}

function settingsOf(p: OversupplyInput): Setting[] {
  const { supplyUp, demandDown } = rushRanges(p.answers);
  const rush = p.answers.neighbours === 'yes' && p.answers.long === 'yes';
  const money = { kind: 'number' as const, min: 0, max: 9_999_999, unit: perKg() };
  return [
    { ...money, key: 'price', label: T('Giá bán hiện nay', 'Selling price now', '目前售价'), value: Math.round(p.price), why: p.price ? p.priceNote : T('Hỏi giá người thu mua gần bạn.', 'Ask a buyer near you.', '请向附近收购商询价。') },
    { ...money, key: 'cost', label: T('Giá thành mỗi kg', 'Cost per kg', '每公斤成本'), value: Math.round(p.cost), why: p.cost ? T('Số mẫu từ trang Chi phí và hòa vốn. Hãy thay bằng số của bạn.', 'Sample figure from the Cost and break-even page. Replace it with your own.', '来自“成本与保本”页面的参考数据，请换成您自己的数字。') : T('Tổng chi phí một vụ chia cho số kg bán được.', 'Total cost for a season divided by the kg you sell.', '一季总成本除以可售公斤数。') },
    {
      kind: 'spread', key: 'supply', label: T('Nguồn cung lúc bạn thu hoạch', 'Supply when you harvest', '收获时的供应量'), mode: 'points', down: 10, up: supplyUp, maxDown: 95, maxUp: 500,
      why: rush
        ? T(`Đặt theo câu trả lời của bạn. Mốc tham khảo: diện tích mít cả nước tăng ${JACKFRUIT_AREA_RISE}% từ 2021 đến 2026.`, `Set from your answers. For reference, Vietnam's jackfruit area grew ${JACKFRUIT_AREA_RISE}% from 2021 to 2026.`, `根据您的回答设定。参考：2021至2026年越南菠萝蜜面积增长${JACKFRUIT_AREA_RISE}%。`)
        : T('Đặt theo câu trả lời về vườn xung quanh và mùa thu hoạch. Độ rộng do trang tự đặt.', 'Set from your answers on nearby farms and harvest time. The width is our own.', '根据您对周边果园和收获期的回答设定，宽度由本站设定。'),
    },
    {
      kind: 'spread', key: 'demand', label: T('Sức mua lúc bạn thu hoạch', 'Demand when you harvest', '收获时的需求量'), mode: 'points', down: demandDown, up: 15, maxDown: 95, maxUp: 200,
      why: T('Giảm sâu hơn khi bạn chỉ bán cho một nước hoặc một người mua. Độ rộng do trang tự đặt.', 'Falls further if you rely on one country or one buyer. The width is our own.', '若只依赖一个国家或一个买家，跌幅更大。宽度由本站设定。'),
    },
  ];
}

export function oversupplySpec(p: OversupplyInput): AlgoSpec {
  const left = p.questions.filter((q) => !p.answers[q.id]).length;
  const say = (v?: 'yes' | 'no'): string => (v === 'yes' ? T('Có', 'Yes', '是') : v === 'no' ? T('Không', 'No', '否') : '-');
  return {
    resetKey: `${p.cropId}-${JSON.stringify(rushRanges(p.answers))}`,
    slug: 'canh-bao-du-cung',
    text: marketText(
      T('Thuật toán gộp 7 câu trả lời của bạn với giá hiện nay, rồi thử hàng nghìn trường hợp dư hàng để xem giá lúc thu hoạch có còn trên giá thành không.', 'The calculation combines your 7 answers with the current price, then tests thousands of glut cases to see whether the harvest price stays above your cost.', '算法将您的7个回答与当前价格结合，测试数千种过剩情形，看收获时价格是否仍高于成本。'),
      T('Bạn định trồng cây gì?', 'What do you plan to grow?', '您打算种什么？'),
    ),
    picker: p.picker,
    settings: settingsOf(p),
    missing: (s) =>
      left
        ? T(`Trả lời thêm ${left} câu ở phần "Tự kiểm tra trước khi trồng" phía trên.`, `Answer ${left} more under "Check yourself before planting" above.`, `请先在上方“种植前自查”中再回答${left}题。`)
        : numberOf(s, 'price') > 0 && numberOf(s, 'cost') > 0
          ? null
          : T('Nhập giá bán hiện nay và giá thành mỗi kg.', 'Enter the selling price now and your cost per kg.', '请填写目前售价和每公斤成本。'),
    inputs: [
      { label: T('Cây', 'Crop', '作物'), value: p.cropName },
      ...(p.signal ? [{ label: T('Giá trong khoảng một tháng qua', 'Price over about a month', '近一个月价格'), value: moved(p.signal.pct) }] : []),
      ...p.questions.map((q) => ({ label: q.q, value: say(p.answers[q.id]), edited: true })),
    ],
    build: (settings, inputs) => {
      const price = numberOf(settings, 'price');
      const cost = numberOf(settings, 'cost');
      const s = { supply: spreadOf(settings, 'supply'), demand: spreadOf(settings, 'demand') };
      const k = SENSITIVITY.medium;
      const at = (supply: number, demand: number, sens: number = k): number => futurePrice(price, supply, demand, sens);
      const [least, most] = SENSITIVITY_RANGE.map((x) => x * k);
      const prices = simulate(RUNS, 3, (u) => at(around(u[0], 0, s.supply, -95, 500), around(u[1], 0, s.demand, -95, 500), triangular(u[2], least, k, most)));
      const sum = summarizeRuns(prices);
      const below = sharePct(prices, (v) => v < cost);
      const c = chance(below);
      const yes = p.questions.filter((q) => p.answers[q.id] === 'yes');
      const total = p.questions.length;
      const fromCheck = ({ low: 'good', medium: 'watch', high: 'bad' } as const)[riskLevel(yes.length)];
      const fromPrice = levelOf(below);
      // Hai cách xét lệch nhau thì theo cách xấu hơn
      const level = LEVEL_RANK[fromCheck] > LEVEL_RANK[fromPrice] ? fromCheck : fromPrice;
      const show = (n: number): string => `${num(n)} ${perKg()}`;
      const about = (n: number): number => Math.round(n / 100) * 100;
      const crop = T(lowerFirst(p.cropName), lowerFirst(p.cropName), p.cropName);
      const bear = (1 - cost / price) * 100;
      const against = (v: number): string => {
        const gap = Math.round((v / cost - 1) * 100);
        return gap >= 0 ? T(`trên giá thành ${gap}%`, `${gap}% above cost`, `高于成本${gap}%`) : T(`dưới giá thành ${-gap}%`, `${-gap}% below cost`, `低于成本${-gap}%`);
      };
      const real: [string, number][] = [
        [T('Mít, từ lúc cao nhất tới tháng 6/2026', 'Jackfruit, from its peak to June 2026', '菠萝蜜，从最高点到2026年6月'), fallPct('jackfruit')],
        [T('Ớt ở Quảng Ngãi, tháng 4/2026 so với năm trước', 'Chili in Quang Ngai, April 2026 on a year earlier', '广义省辣椒，2026年4月同比'), fallPct('chili')],
        [T('Gạo Việt Nam xuất khẩu, 12 tháng xấu nhất trong 5 năm', 'Vietnamese export rice, worst 12 months in five years', '越南出口大米，五年中最差的12个月'), -WORST_YEAR_FALL.rice.pct],
        [T('Cà phê Robusta thế giới, 12 tháng xấu nhất trong 5 năm', 'World Robusta coffee, worst 12 months in five years', '国际罗布斯塔咖啡，五年中最差的12个月'), -WORST_YEAR_FALL.coffee.pct],
      ];
      const [supplyLow, demandLow] = [Math.max(-95, -s.supply.down), Math.max(-95, -s.demand.down)];
      const n = yes.length;

      return {
        title: T(`Báo cáo nguy cơ dư cung: ${crop}`, `Oversupply risk report: ${crop}`, `供过于求风险报告：${crop}`),
        level,
        headline: {
          good: T(`Rủi ro thấp: ${n} trên ${total} dấu hiệu, khả năng giá dưới giá thành ${c}`, `Lower risk: ${n} of ${total} signs, ${c} chance of a price below cost`, `风险较低：${total}项迹象中有${n}项，价格低于成本的可能性${c}`),
          watch: T(`Nên cân nhắc: ${n} trên ${total} dấu hiệu, khả năng giá dưới giá thành ${c}`, `Think twice: ${n} of ${total} signs, ${c} chance of a price below cost`, `需谨慎：${total}项迹象中有${n}项，价格低于成本的可能性${c}`),
          bad: T(`Rủi ro cao: ${n} trên ${total} dấu hiệu, khả năng giá dưới giá thành ${c}`, `High risk: ${n} of ${total} signs, ${c} chance of a price below cost`, `风险高：${total}项迹象中有${n}项，价格低于成本的可能性${c}`),
        }[level],
        summary: [
          bear > 0
            ? T(`Giá hiện nay ${show(price)} còn có thể giảm ${Math.round(bear)}% trước khi chạm giá thành ${show(cost)}.`, `The current price of ${show(price)} can fall ${Math.round(bear)}% before it reaches your cost of ${show(cost)}.`, `目前价格${show(price)}还可下跌${Math.round(bear)}%才触及成本${show(cost)}。`)
            : T(`Giá hiện nay ${show(price)} đã không cao hơn giá thành ${show(cost)}.`, `The current price of ${show(price)} is already no higher than your cost of ${show(cost)}.`, `目前价格${show(price)}已不高于成本${show(cost)}。`),
          T(`Khi nguồn cung và sức mua thay đổi trong các khoảng đang đặt, 8 trên 10 lần thử giá lúc thu hoạch nằm giữa ${num(about(sum.p10))} và ${show(about(sum.p90))}.`, `With supply and demand moving within the ranges set, 8 in 10 trials put the harvest price between ${num(about(sum.p10))} and ${show(about(sum.p90))}.`, `供应和需求在设定范围内变化时，十次试算中有八次收获价在${num(about(sum.p10))}至${show(about(sum.p90))}之间。`),
        ].join(' '),
        figures: [
          { label: T('Dấu hiệu dư cung', 'Signs of oversupply', '过剩迹象'), value: T(`${n} trên ${total}`, `${n} of ${total}`, `${n}/${total}`) },
          { label: T('Khả năng giá dưới giá thành', 'Chance of a price below cost', '低于成本的可能性'), value: c },
          { label: T('Giá ở giữa lúc thu hoạch', 'Middle price at harvest', '收获时中间价'), value: show(about(sum.p50)) },
          { label: T('Giá còn giảm được trước khi lỗ', 'Fall you can take before a loss', '亏损前可承受的跌幅'), value: bear > 0 ? `${Math.round(bear)}%` : '0%' },
        ],
        parts: [
          {
            title: T('Dấu hiệu bạn đang có', 'Signs you have now', '您目前的迹象'),
            blocks: [
              ...(yes.length
                ? [{ kind: 'text' as const, text: T('Bạn trả lời Có cho các câu:', 'You answered Yes to:', '您对以下问题回答了“是”：') }, { kind: 'list' as const, items: yes.map((q) => q.q) }]
                : [{ kind: 'text' as const, text: T('Không có dấu hiệu nào trong 7 câu.', 'None of the 7 signs apply.', '7项迹象均不符合。') }]),
              ...(p.signal
                ? [{ kind: 'text' as const, text: {
                    falling: T(`Giá đã ${moved(p.signal.pct)} trong khoảng một tháng qua, nên hãy tính lại theo mức giá thấp.`, `The price is ${moved(p.signal.pct)} over about a month, so redo your numbers at a low price.`, `近一个月价格${moved(p.signal.pct)}，请按低价重新核算。`),
                    rising: T(`Giá đã ${moved(p.signal.pct)} trong khoảng một tháng qua. Đây cũng là lúc nhiều người cùng trồng mới.`, `The price is ${moved(p.signal.pct)} over about a month. This is also when many others start planting.`, `近一个月价格${moved(p.signal.pct)}，此时也是许多人开始新种的时候。`),
                    steady: T('Giá chưa thay đổi nhiều trong khoảng một tháng qua.', 'The price has not moved much in about a month.', '近一个月价格变化不大。'),
                  }[p.signal.trend] }]
                : []),
            ],
          },
          {
            title: T('Giá lúc thu hoạch có thể ra sao', 'Where the harvest price may land', '收获时价格可能如何'),
            blocks: [
              { kind: 'bars', label: T(`Giá lúc thu hoạch, ${perKg()}, và phần trăm số lần thử. Giá thành là ${num(cost)}.`, `Harvest price, ${perKg()}, and share of trials. Your cost is ${num(cost)}.`, `收获时价格，${perKg()}，及占试算次数的比例。成本为${num(cost)}。`), bars: barsOf(histogram(prices, cost), num, (b) => b.to !== null && b.to <= cost) },
              { kind: 'text', text: T('Mỗi dòng dưới đây chỉ đổi một yếu tố, các yếu tố khác giữ nguyên.', 'Each row below changes one factor and keeps the rest.', '下表每行只改变一个因素，其他保持不变。') },
              swingTable(
                [
                  { key: 'supply', atLow: at(supplyLow, 0), atHigh: at(s.supply.up, 0) },
                  { key: 'demand', atLow: at(0, demandLow), atHigh: at(0, s.demand.up) },
                ],
                { supply: [T('Nguồn cung', 'Supply', '供应'), signedPct(supplyLow), signedPct(s.supply.up)], demand: [T('Sức mua', 'Demand', '需求'), signedPct(demandLow), signedPct(s.demand.up)] },
                (v) => show(about(v)),
              ),
            ],
          },
          {
            title: T('Nếu gặp cú rớt giá đã từng xảy ra', 'If a past price crash happened to you', '若遇到曾发生过的暴跌'),
            blocks: [
              {
                kind: 'table',
                head: [T('Đợt rớt giá có thật', 'Real price fall', '真实跌价'), T('Mức giảm', 'Fall', '跌幅'), T('Giá của bạn sẽ còn', 'Your price would be', '您的价格将为'), T('So với giá thành', 'Against cost', '与成本相比')],
                rows: real.map(([name, f]) => [name, signedPct(f), show(about(price * (1 + f / 100))), against(price * (1 + f / 100))]),
              },
              { kind: 'text', text: T('Đây là các mặt hàng khác nhau, dùng để hình dung mức độ, không có nghĩa là cây của bạn sẽ giảm như vậy.', 'These are different products, shown to give a sense of scale. It does not mean your crop will fall as far.', '这些是不同产品，仅用于说明程度，并不意味着您的作物也会如此下跌。') },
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
                    good: T('Có thể trồng theo kế hoạch, nhưng vẫn theo dõi diện tích trồng mới quanh vùng.', 'You can go ahead as planned, but keep an eye on new plantings nearby.', '可按计划种植，但仍需关注周边新增面积。'),
                    watch: T('Trồng thử một phần đất trước. Xử lý các việc dưới đây rồi mới mở rộng.', 'Plant part of your land first. Deal with the points below before expanding.', '先在部分土地试种，处理好以下事项后再扩大。'),
                    bad: T('Nên hoãn hoặc giảm diện tích cho tới khi có người mua cam kết.', 'Postpone or plant less until a buyer commits.', '在有买家承诺之前，建议推迟或减少种植。'),
                  }[level],
                  ...yes.map((q) => q.tip),
                  T(`Khi ký bao tiêu, giá sàn nên cao hơn ${show(cost)}.`, `In a purchase contract, ask for a floor price above ${show(cost)}.`, `签订收购合同时，保底价应高于${show(cost)}。`),
                ],
              },
            ],
          },
          inputParts(inputs, settings),
          methodPart(
            [
              T('Mỗi câu Có là một dấu hiệu: từ 3 dấu hiệu là nên cân nhắc, từ 5 là rủi ro cao. Kết luận lấy theo phần xấu hơn giữa số dấu hiệu và phép thử giá.', 'Each Yes is one sign: 3 or more means think twice, 5 or more means high risk. The verdict takes the worse of the sign count and the price test.', '每个“是”为一项迹象：3项以上需谨慎，5项以上为高风险。结论取迹象数与价格测试中较差者。'),
              runsText(),
              T(`Khi nguồn cung tăng 1%, giá giảm khoảng ${SENSITIVITY_RANGE.map((x) => String(x).replace('.', ',')).join(' đến ')}%. Mức này do trang tự đặt.`, `When supply grows by 1%, the price falls by about ${SENSITIVITY_RANGE[0]} to ${SENSITIVITY_RANGE[1]}%. We set this level.`, `供应每增加1%，价格下跌约${SENSITIVITY_RANGE[0]}%至${SENSITIVITY_RANGE[1]}%，该水平由本站设定。`),
              levelText(T('khả năng giá dưới giá thành', 'the chance of a price below cost', '价格低于成本的可能性')),
              sameResultText(),
            ],
            [notForecast(), rangeLimit(), T('Diện tích trồng mới thật quanh bạn. Hãy hỏi xã hoặc hợp tác xã.', 'The real area being planted around you. Ask the commune or cooperative.', '您周边的实际新增面积，请向乡镇或合作社了解。')],
            p.sources,
          ),
        ],
      };
    },
  };
}
