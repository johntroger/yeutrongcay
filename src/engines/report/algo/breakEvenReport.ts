/** Báo cáo cho trang Chi phí và hòa vốn: một vụ, ba yếu tố không chắc chắn là giá, sản lượng, chi phí */
import { breakEven, profitAt } from '../../simulation/breakEven.ts';
import { inMillions, num, outcome, perKg, signedMillions } from '../../../features/simulation/format.ts';
import { RUNS, type Spread, factor, histogram, levelOf, quantile, simulate, summarizeRuns } from './core.ts';
import { allSources, costSetting, priceSetting, yieldSetting } from './defaults.ts';
import { type AlgoSpec, type InputRow, T, barsOf, chance, ends, inputParts, levelHeadline, longCycle, lossCount, levelText, lowerFirst, methodPart, notForecast, outcomeFigures, rangeLimit, runsText, said, sameResultText, spreadOf, swingTable } from './kit.ts';

export interface SeasonInput {
  cropId: string;
  cropName: string;
  cost: number;
  kg: number;
  price: number;
  /** Các mức giá đã từng có, để thử lại */
  tests: { label: string; price: number }[];
  inputs: InputRow[];
}

/** Lãi lỗ của một vụ với ba số ngẫu nhiên. Dùng lại cho các phép thử giảm rủi ro */
export const seasonModel =
  (cost: number, kg: number, price: number, s: { price: Spread; yield: Spread; cost: Spread }, sold = 0) =>
  (u: number[]): number =>
    kg * factor(u[1], s.yield) * price * (sold + (1 - sold) * factor(u[0], s.price)) - cost * factor(u[2], s.cost);

export function breakEvenSpec(p: SeasonInput): AlgoSpec {
  return {
    resetKey: p.cropId,
    slug: 'hoa-von',
    settings: [priceSetting(p.cropId, p.price), yieldSetting(p.cropId), costSetting()],
    missing: p.cost > 0 && p.kg > 0 && p.price > 0 ? null : T('Nhập chi phí, sản lượng và giá bán ở đầu trang trước.', 'First enter cost, harvest and price at the top of the page.', '请先在页面上方填写成本、产量和售价。'),
    inputs: p.inputs,
    build: (settings, inputs) => {
      const { cost, kg, price } = p;
      const s = { price: spreadOf(settings, 'price'), yield: spreadOf(settings, 'yield'), cost: spreadOf(settings, 'cost') };
      const run = (c: number, spreads = s, sold = 0) => summarizeRuns(simulate(RUNS, 3, seasonModel(c, kg, price, spreads, sold)));
      const profits = simulate(RUNS, 3, seasonModel(cost, kg, price, s));
      const base = summarizeRuns(profits);
      const be = breakEven(cost, kg, price)!;
      // Giá cần có để 9 trên 10 lần thử không lỗ
      const safePrice = quantile(simulate(RUNS, 3, (u) => (cost * factor(u[2], s.cost)) / Math.max(1e-6, kg * factor(u[1], s.yield) * factor(u[0], s.price))), 0.9);

      const swing = [
        { key: 'price', atLow: profitAt(cost, kg, price, 0, -s.price.down), atHigh: profitAt(cost, kg, price, 0, s.price.up) },
        { key: 'yield', atLow: profitAt(cost, kg, price, -s.yield.down, 0), atHigh: profitAt(cost, kg, price, s.yield.up, 0) },
        { key: 'cost', atLow: kg * price - cost * (1 - s.cost.down / 100), atHigh: kg * price - cost * (1 + s.cost.up / 100) },
      ];
      const names: Record<string, [string, string, string]> = {
        price: [T('Giá bán', 'Selling price', '售价'), ...ends(s.price)],
        yield: [T('Sản lượng', 'Harvest', '产量'), ...ends(s.yield)],
        cost: [T('Chi phí', 'Cost', '成本'), ...ends(s.cost)],
      };
      const worst = [...swing].sort((a, b) => Math.min(a.atLow, a.atHigh) - Math.min(b.atLow, b.atHigh))[0].key;

      const tries = [
        { key: 'price', name: T('Chốt giá trước cho một nửa sản lượng, đúng giá đang nhập', 'Fix the price in advance for half the harvest, at the entered price', '按所填价格提前锁定一半产量'), r: run(cost, s, 0.5) },
        { key: 'cost', name: T('Giảm chi phí 10%', 'Cut costs by 10%', '成本降低10%'), r: run(cost * 0.9) },
        { key: 'yield', name: T('Tưới, giữ nước để phần mất mùa chỉ còn một nửa', 'Irrigate and store water so the worst harvest loss is halved', '灌溉蓄水，使最大减产幅度减半'), r: run(cost, { ...s, yield: { ...s.yield, down: s.yield.down / 2 } }) },
      ];
      const best = [...tries].sort((a, b) => b.r.p10 - a.r.p10)[0];

      const stress = [
        [T('Đúng như số đang nhập', 'Exactly as entered', '与所填数字一致'), 0, 0],
        [T('Được mùa, mất giá', 'Good harvest, low price', '丰收跌价'), s.yield.up, -s.price.down],
        [T('Mất mùa, được giá', 'Poor harvest, high price', '歉收涨价'), -s.yield.down, s.price.up],
        [T('Mất mùa, mất giá', 'Poor harvest, low price', '歉收跌价'), -s.yield.down, -s.price.down],
      ] as const;
      const worstCase = profitAt(cost, kg, price, -s.yield.down, -s.price.down);
      const crop = lowerFirst(p.cropName);
      const factorName = lowerFirst(names[worst][0]);

      return {
        title: T(`Báo cáo rủi ro vụ ${crop}`, `Season risk report: ${p.cropName}`, `${p.cropName}本季风险报告`),
        level: levelOf(base.lossPct),
        headline: levelHeadline(base.lossPct),
        summary: T(
          `Với số đang nhập, vụ này ${said(be.profit)}. Nhưng khi giá, sản lượng và chi phí cùng dao động, ${lossCount(base.lossPct)}. Yếu tố có thể kéo kết quả xuống sâu nhất là ${factorName}.`,
          `With the figures entered, this season makes ${said(be.profit)}. Once price, harvest and cost all vary, ${lossCount(base.lossPct)}. The factor that can pull the result down furthest is ${factorName}.`,
          `按所填数字，本季${outcome(be.profit)}。当价格、产量和成本同时波动时，${lossCount(base.lossPct)}。最能拉低结果的因素是${factorName}。`,
        ),
        figures: outcomeFigures(base, outcome),
        parts: [
          {
            title: T('Kết quả có thể rơi vào đâu', 'Where the result may land', '结果可能落在哪里'),
            blocks: [
              {
                kind: 'bars',
                label: T('Lãi (+) hoặc lỗ (-) cả vụ, triệu đồng, và phần trăm số lần thử', 'Season profit (+) or loss (-), million VND, and share of trials', '本季盈利（+）或亏损（-），百万越南盾，及占试算次数的比例'),
                bars: barsOf(histogram(profits), signedMillions, (b) => b.to !== null && b.to <= 0),
              },
            ],
          },
          {
            title: T('Điều gì làm kết quả thay đổi nhiều nhất', 'What moves the result most', '哪些因素影响最大'),
            blocks: [
              { kind: 'text', text: T('Mỗi dòng chỉ đổi một yếu tố, các yếu tố khác giữ nguyên. Dòng trên cùng là yếu tố làm kết quả đổi nhiều nhất.', 'Each row changes one factor and keeps the rest. The top row moves the result most.', '每行只改变一个因素，其他保持不变。最上面一行影响最大。') },
              swingTable(swing, names, outcome),
            ],
          },
          {
            title: T('Thử các cảnh cụ thể', 'Specific cases', '具体情形'),
            blocks: [
              {
                kind: 'table',
                head: [T('Cảnh', 'Case', '情形'), T('Giá bán', 'Price', '售价'), T('Kết quả', 'Result', '结果')],
                rows: [
                  ...stress.map(([name, y, q]) => [name, `${num(price * (1 + q / 100))} ${perKg()}`, outcome(profitAt(cost, kg, price, y, q))]),
                  ...p.tests.map((x) => [x.label, `${num(x.price)} ${perKg()}`, outcome(kg * x.price - cost)]),
                ],
              },
            ],
          },
          {
            title: T('Các ngưỡng nên nhớ', 'Thresholds to remember', '需要记住的界限'),
            blocks: [
              {
                kind: 'table',
                head: [T('Ngưỡng', 'Threshold', '界限'), T('Mức', 'Level', '数值')],
                rows: [
                  [T('Giá hòa vốn, nếu đủ sản lượng', 'Break-even price with a full harvest', '产量正常时的保本价'), `${num(be.price)} ${perKg()}`],
                  [T('Sản lượng ít nhất để không lỗ, với giá đang nhập', 'Smallest harvest that avoids a loss at the entered price', '按所填价格不亏损的最低产量'), `${num(cost / price)} kg`],
                  [T('Giá cần có lúc này để 9 trên 10 lần thử không lỗ', 'Price needed now for 9 in 10 trials to avoid a loss', '使十次试算中九次不亏所需的当前价格'), `${num(safePrice)} ${perKg()}`],
                ],
              },
            ],
          },
          {
            title: T('Thử cách giảm rủi ro', 'Ways to lower the risk', '降低风险的办法'),
            blocks: [
              {
                kind: 'table',
                head: [T('Cách làm', 'Action', '做法'), T('Khả năng lỗ', 'Chance of a loss', '亏损可能性'), T('1 trong 10 lần xấu hơn mức này', '1 in 10 trials is worse than', '十次中有一次比这更差')],
                rows: [[T('Không làm gì thêm', 'No change', '不采取措施'), chance(base.lossPct), outcome(base.p10)], ...tries.map((x) => [x.name, chance(x.r.lossPct), outcome(x.r.p10)])],
              },
              { kind: 'text', text: T('Bảng chưa trừ chi phí để làm các việc này.', 'The cost of taking these steps is not deducted.', '表中未扣除实施这些措施的费用。') },
            ],
          },
          {
            title: T('Nên làm gì', 'What to do', '建议'),
            blocks: [
              {
                kind: 'list',
                ordered: true,
                items: [
                  best.r.p10 > base.p10
                    ? T(`Trong ba cách đã thử, "${lowerFirst(best.name)}" giúp nhiều nhất khi gặp vụ xấu. Tìm hiểu cách này trước.`, `Of the three steps tested, "${lowerFirst(best.name)}" helps most in a bad season. Look into it first.`, `在三种做法中，“${best.name}”在歉收季帮助最大，建议优先了解。`)
                    : T('Ba cách đã thử không giúp thêm nhiều với các khoảng dao động này.', 'None of the three steps helps much with these ranges.', '在这些范围内，三种做法帮助都不大。'),
                  be.cushionPct >= 0
                    ? T(`Khi thương lái trả dưới ${num(be.price)} ${perKg()}, bạn đang bán lỗ. Ghi con số này lại trước khi mặc cả.`, `Below ${num(be.price)} ${perKg()} you are selling at a loss. Write this figure down before you negotiate.`, `低于${num(be.price)}${perKg()}就是亏本出售。议价前请记下这个数字。`)
                    : T(`Giá đang nhập còn thấp hơn giá hòa vốn ${num(be.price)} ${perKg()}. Xem lại chi phí trước khi xuống tiền cho vụ này.`, `The entered price is already below your break-even price of ${num(be.price)} ${perKg()}. Review costs before spending on this season.`, `所填售价已低于保本价${num(be.price)}${perKg()}。投入本季前请先核查成本。`),
                  worstCase < 0
                    ? T(`Nếu mất mùa và mất giá cùng lúc, bạn lỗ khoảng ${inMillions(worstCase)} triệu đồng. Đừng vay quá mức mình trả nổi khi gặp cảnh đó.`, `If harvest and price both fail you lose about ${inMillions(worstCase)} million VND. Do not borrow more than you could repay in that case.`, `若歉收又跌价，约亏损${inMillions(worstCase)}百万越南盾。借款不要超过在这种情况下能偿还的数额。`)
                    : T('Cả khi mất mùa và mất giá cùng lúc, vụ này vẫn chưa lỗ với các khoảng đang đặt. Thử nới rộng khoảng dao động để chắc hơn.', 'Even with a poor harvest and a low price together, the season does not lose money within these ranges. Try wider ranges to be sure.', '即使歉收又跌价，在当前范围内本季仍不亏损。可放宽范围再验证。'),
                ],
              },
            ],
          },
          inputParts(inputs, settings),
          methodPart(
            [runsText(), levelText(), sameResultText()],
            [
              notForecast(),
              rangeLimit(),
              longCycle(),
              T('Mối liên hệ giữa giá và sản lượng. Máy coi hai yếu tố này độc lập, trong khi cả vùng mất mùa thì giá thường tăng.', 'How price and harvest move together. They are treated as independent, though prices often rise when a whole region has a poor harvest.', '价格与产量的联动。计算时视为相互独立，而整个地区歉收时价格往往上涨。'),
            ],
            allSources(p.cropId),
          ),
        ],
      };
    },
  };
}
