/** Báo cáo cho trang Đa dạng hóa và rải vụ: chia đất thế nào thì năm xấu đỡ nặng nhất */
import { type CropPlan, staggerGain } from '../../simulation/diversify.ts';
import { money, num, outcome, perKg, signedMillions } from '../../../features/simulation/format.ts';
import { RUNS, type Summary, around, factor, histogram, levelOf, sharePct, simulate, summarizeRuns } from './core.ts';
import { allSources, priceSetting, yieldSetting } from './defaults.ts';
import { type AlgoSpec, type InputRow, type Source, T, barsOf, chance, inputParts, levelHeadline, levelText, longCycle, lowerFirst, methodPart, notForecast, numberOf, outcomeFigures, rangeLimit, runsText, said, sameResultText, spreadOf } from './kit.ts';

export interface DiversifyInput {
  a: { id: string; name: string; plan: CropPlan };
  b: { id: string; name: string; plan: CropPlan };
  /** Phần đất cho cây thứ hai, % */
  share: number;
  stagger: { kg: number; mainPrice: number; offPrice: number; sharePct: number; failPct: number };
  sources: Source[];
  inputs: InputRow[];
}

export const SHARES = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
/** Giá trái vụ và chính vụ trong phần rải vụ, dao động hai phía */
const STAGGER_PRICE = { down: 30, up: 30 };

export function diversifySpec(p: DiversifyInput): AlgoSpec {
  const [nameA, nameB] = [lowerFirst(p.a.name), lowerFirst(p.b.name)];
  const of = (what: string, name: string): string => T(`${what} ${name}`, `${upper(name)} ${what}`, `${name}${what}`);
  const [price, harvest] = [T('Giá', 'price', '价格'), T('Sản lượng', 'harvest', '产量')];
  return {
    resetKey: `${p.a.id}-${p.b.id}`,
    slug: 'da-dang-hoa',
    settings: [
      priceSetting(p.a.id, p.a.plan.price, of(price, nameA), 'priceA'),
      priceSetting(p.b.id, p.b.plan.price, of(price, nameB), 'priceB'),
      yieldSetting(p.a.id, of(harvest, nameA), 'yieldA'),
      yieldSetting(p.b.id, of(harvest, nameB), 'yieldB'),
      {
        kind: 'number',
        key: 'together',
        label: T('Mức giá hai cây lên xuống cùng nhau', 'How much the two prices move together', '两种作物价格同涨同跌的程度'),
        value: 30,
        min: 0,
        max: 100,
        unit: '%',
        why: T('Trang tự đặt. 0% là không liên quan, 100% là luôn cùng lên cùng xuống. Hai cây bán cho cùng một nước thì đặt cao hơn.', 'Set by us. 0% means unrelated, 100% means always together. Set it higher if both sell to the same country.', '由本站设定。0%表示无关，100%表示总是同步。若两种作物销往同一国家，请调高。'),
      },
      {
        kind: 'spread',
        key: 'fail',
        label: T('Phần trái vụ bị mất', 'Off-season share that fails', '反季节损失比例'),
        mode: 'points',
        down: Math.min(p.stagger.failPct, 20),
        up: Math.min(100 - p.stagger.failPct, 30),
        maxDown: 100,
        maxUp: 100,
        why: T('Quanh mức bạn chọn ở phần rải vụ. Độ rộng do trang tự đặt.', 'Around the level chosen in the harvest-spreading section. The width is set by us.', '围绕您在错峰上市部分选择的水平，宽度由本站设定。'),
      },
    ],
    missing: p.a.plan.price > 0 && p.b.plan.price > 0 ? null : T('Đang chờ giá bán của hai cây.', 'Waiting for the prices of both crops.', '正在等待两种作物的价格。'),
    inputs: p.inputs,
    build: (settings, inputs) => {
      const s = { priceA: spreadOf(settings, 'priceA'), priceB: spreadOf(settings, 'priceB'), yieldA: spreadOf(settings, 'yieldA'), yieldB: spreadOf(settings, 'yieldB'), fail: spreadOf(settings, 'fail') };
      const together = numberOf(settings, 'together') / 100;
      // Một phần số lần thử, giá cây thứ hai đi theo đúng giá cây chính. Phần đó chính là mức tương quan
      const model = (shareB: number) => (u: number[]): number => {
        const uB = u[4] < together ? u[0] : u[1];
        const a = p.a.plan.kg * factor(u[2], s.yieldA) * p.a.plan.price * factor(u[0], s.priceA) - p.a.plan.cost;
        const b = p.b.plan.kg * factor(u[3], s.yieldB) * p.b.plan.price * factor(uB, s.priceB) - p.b.plan.cost;
        return a * (1 - shareB / 100) + b * (shareB / 100);
      };
      const at = (shareB: number): Summary => summarizeRuns(simulate(RUNS, 5, model(shareB)));
      const scan = SHARES.map((share) => ({ share, r: at(share) }));
      const runs = simulate(RUNS, 5, model(p.share));
      const now = summarizeRuns(runs);
      const [onlyA, onlyB] = [scan[0].r, scan[scan.length - 1].r];
      const best = scan.reduce((x, y) => (y.r.p10 > x.r.p10 ? y : x));
      const mix = (share: number): string =>
        share === 0 ? T(`Chỉ ${nameA}`, `Only ${nameA}`, `只种${nameA}`) : share === 100 ? T(`Chỉ ${nameB}`, `Only ${nameB}`, `只种${nameB}`) : T(`${100 - share}% ${nameA}, ${share}% ${nameB}`, `${100 - share}% ${nameA}, ${share}% ${nameB}`, `${100 - share}%${nameA}，${share}%${nameB}`);
      const helps = best.share > 0 && best.share < 100;
      const sameTime = summarizeRuns(simulate(RUNS, 5, (u) => model(p.share)([u[0], u[0], u[2], u[3], 0])));

      const g = p.stagger;
      const hasStagger = g.kg > 0 && g.mainPrice > 0 && g.offPrice > 0 && g.sharePct > 0;
      const gains = hasStagger
        ? simulate(RUNS, 3, (u) => staggerGain(g.kg, g.mainPrice * factor(u[0], STAGGER_PRICE), g.offPrice * factor(u[1], STAGGER_PRICE), g.sharePct, around(u[2], g.failPct, s.fail, 0, 100)))
        : [];
      const spread = hasStagger ? summarizeRuns(gains) : null;
      const table = [...new Set([0, 20, 40, 60, 80, 100, p.share, best.share])].sort((x, y) => x - y);

      return {
        title: T(`Báo cáo chia đất: ${nameA} và ${nameB}`, `Land split report: ${nameA} and ${nameB}`, `土地分配报告：${nameA}与${nameB}`),
        level: levelOf(now.lossPct),
        headline: levelHeadline(now.lossPct),
        summary: T(
          `Với cách chia đang chọn (${mix(p.share)}), kết quả ở giữa là ${said(now.p50)} mỗi ha. ${helps ? `Cách chia đỡ nặng nhất khi gặp năm xấu là ${mix(best.share)}.` : `Với các số này, ${lower(mix(best.share))} lại đỡ nặng nhất khi gặp năm xấu, nên chia đất không giúp giảm rủi ro.`}`,
          `With the chosen split (${mix(p.share)}), the middle result is ${said(now.p50)} per hectare. ${helps ? `The split that holds up best in a bad year is ${mix(best.share)}.` : `With these figures, growing ${lower(mix(best.share))} holds up best in a bad year, so splitting the land does not lower the risk.`}`,
          `按所选分配（${mix(p.share)}），中间结果为每公顷${outcome(now.p50)}。${helps ? `差年表现最好的分配是${mix(best.share)}。` : `按这些数字，${mix(best.share)}在差年表现最好，因此分地并不能降低风险。`}`,
        ),
        figures: outcomeFigures(now, outcome),
        parts: [
          {
            title: T('Mỗi cách chia đất cho kết quả gì', 'What each split gives', '各种分配的结果'),
            blocks: [
              {
                kind: 'table',
                head: [T('Cách chia 1 ha', 'Split of 1 hectare', '每公顷分配'), T('Khả năng lỗ', 'Chance of a loss', '亏损可能性'), T('Kết quả ở giữa', 'Middle result', '中间结果'), T('1 trong 10 lần xấu hơn', '1 in 10 is worse than', '十次有一次更差')],
                rows: table.map((x) => {
                  const r = scan.find((y) => y.share === x)?.r ?? now;
                  const tag = x === p.share ? T(' (đang chọn)', ' (chosen)', '（当前）') : '';
                  return [mix(x) + tag, chance(r.lossPct), outcome(r.p50), outcome(r.p10)];
                }),
              },
            ],
          },
          {
            title: T('Kết quả có thể rơi vào đâu với cách chia đang chọn', 'Where the chosen split may land', '当前分配的结果可能落在哪里'),
            blocks: [
              {
                kind: 'bars',
                label: T('Lãi (+) hoặc lỗ (-) trên 1 ha, triệu đồng, và phần trăm số lần thử', 'Profit (+) or loss (-) per hectare, million VND, and share of trials', '每公顷盈利（+）或亏损（-），百万越南盾，及占试算次数的比例'),
                bars: barsOf(histogram(runs), signedMillions, (b) => b.to !== null && b.to <= 0),
              },
              {
                kind: 'text',
                text: T(`Nếu giá hai cây luôn lên xuống cùng lúc, 1 trong 10 lần thử xấu hơn mức ${said(sameTime.p10)}, so với ${said(now.p10)} ở giả định đang dùng. Vì vậy nên chọn hai cây bán cho người mua khác nhau.`, `If both prices always moved together, 1 in 10 trials would be worse than ${said(sameTime.p10)}, against ${said(now.p10)} under the current assumption. That is why it helps to choose crops with different buyers.`, `若两种价格总是同涨同跌，十次中有一次会差于${outcome(sameTime.p10)}，而当前假设下为${outcome(now.p10)}。因此宜选择买家不同的作物。`),
              },
            ],
          },
          ...(spread
            ? [
                {
                  title: T('Rải vụ có đáng thử không', 'Is spreading the harvest worth trying', '错峰上市是否值得'),
                  blocks: [
                    {
                      kind: 'text' as const,
                      text: T(
                        `Để ${g.sharePct}% sản lượng sang trái vụ, ${chance(sharePct(gains, (x) => x > 0))} số lần thử bán được nhiều tiền hơn so với bán hết chính vụ. Kết quả ở giữa là ${spread.p50 >= 0 ? 'thêm' : 'hụt'} ${money(spread.p50)}, và 1 trong 10 lần xấu hơn mức ${spread.p10 >= 0 ? 'thêm' : 'hụt'} ${money(spread.p10)}. Chưa trừ chi phí làm trái vụ.`,
                        `Moving ${g.sharePct}% of the harvest off-season brings in more money than selling everything in season in ${chance(sharePct(gains, (x) => x > 0))} of trials. The middle result is ${money(spread.p50)} ${spread.p50 >= 0 ? 'more' : 'less'}, and 1 in 10 trials is worse than ${money(spread.p10)} ${spread.p10 >= 0 ? 'more' : 'less'}. The extra cost of off-season growing is not deducted.`,
                        `将${g.sharePct}%的产量放到反季节，在${chance(sharePct(gains, (x) => x > 0))}的试算中收入高于全部主产季出售。中间结果为${spread.p50 >= 0 ? '多' : '少'}${money(spread.p50)}，十次中有一次差于${spread.p10 >= 0 ? '多' : '少'}${money(spread.p10)}。未扣除反季节种植的额外成本。`,
                      ),
                    },
                    {
                      kind: 'text' as const,
                      text: T(`Phần này dùng số ở mục rải vụ trên trang: ${num(g.kg)} kg, giá chính vụ ${num(g.mainPrice)} và trái vụ ${num(g.offPrice)} ${perKg()}, mỗi giá dao động 30% hai phía.`, `This uses the figures from the harvest-spreading section: ${num(g.kg)} kg, ${num(g.mainPrice)} in season and ${num(g.offPrice)} ${perKg()} off-season, each price moving 30% either way.`, `采用页面“错峰上市”部分的数字：${num(g.kg)}公斤、主产季${num(g.mainPrice)}、反季节${num(g.offPrice)}${perKg()}计算，两种价格各上下波动30%。`),
                    },
                  ],
                },
              ]
            : []),
          {
            title: T('Nên làm gì', 'What to do', '建议'),
            blocks: [
              {
                kind: 'list',
                ordered: true,
                items: [
                  helps
                    ? T(`Nếu muốn đỡ nặng trong năm xấu, thử nghiêng về cách chia ${mix(best.share)}. So với chỉ trồng ${nameA}, mức 1 trong 10 lần xấu đổi từ ${said(onlyA.p10)} thành ${said(best.r.p10)}.`, `To soften a bad year, lean towards ${mix(best.share)}. Against growing only ${nameA}, the 1-in-10 bad result moves from ${said(onlyA.p10)} to ${said(best.r.p10)}.`, `若想减轻差年损失，可倾向${mix(best.share)}。与只种${nameA}相比，十次一遇的差结果从${outcome(onlyA.p10)}变为${outcome(best.r.p10)}。`)
                    : T(`Theo số đang dùng, một cây hơn hẳn cây kia. Kiểm tra lại giá và chi phí của ${onlyA.p10 > onlyB.p10 ? nameA : nameB} trước khi tin kết quả này.`, `With these figures one crop clearly beats the other. Check the price and cost of ${onlyA.p10 > onlyB.p10 ? nameA : nameB} before trusting this result.`, `按现有数字，一种作物明显优于另一种。相信结果之前，请核实${onlyA.p10 > onlyB.p10 ? nameA : nameB}的价格和成本。`),
                  T('Bắt đầu với một phần nhỏ của đất, ghi lại chi phí thật rồi nhập vào trang để tính lại.', 'Start with a small part of the land, record real costs and enter them here to recalculate.', '先从小部分土地开始，记录真实成本，再填入本页重新计算。'),
                  T('Hỏi trước người mua của cây thứ hai: mua bao nhiêu, vào tháng nào, giá sàn thế nào.', 'Talk to buyers of the second crop first: how much they take, in which months and at what floor price.', '事先询问第二种作物的买家：收购量、月份和保底价。'),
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
              T('Hai cây trồng xen có thể hỗ trợ hoặc tranh nước, ánh sáng của nhau. Máy tính mỗi cây như trồng riêng trên phần đất của nó.', 'Intercropped plants can help each other or compete for water and light. Each crop is calculated as if grown alone on its share of land.', '间作作物可能互相促进，也可能争夺水分和光照。本计算按各自单独种植处理。'),
              T('Những năm đầu cây lâu năm chưa cho thu hoạch.', 'The early years when perennial crops give no harvest.', '多年生作物最初几年没有收成。'),
            ],
            [...allSources(p.a.id), ...allSources(p.b.id), ...p.sources],
          ),
        ],
      };
    },
  };
}
const upper = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const lower = (s: string): string => s.charAt(0).toLowerCase() + s.slice(1);
