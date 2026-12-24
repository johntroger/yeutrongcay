/** Báo cáo cho trang Cung cầu và giá: giá lúc thu hoạch khi nguồn cung, sức mua và độ nhạy đều chưa chắc */
import { futurePrice, supplyLimitPct } from '../../simulation/supplyDemand.ts';
import { num, perKg, signedPct } from '../../../features/simulation/format.ts';
import { RUNS, around, histogram, levelOf, sharePct, simulate, summarizeRuns, triangular } from './core.ts';
import { type AlgoSpec, type InputRow, type Source, type SpreadSetting, T, barsOf, chance, inputParts, levelText, lowerFirst, methodPart, notForecast, rangeLimit, runsText, sameResultText, spreadOf, swingTable } from './kit.ts';

export interface SupplyInput {
  cropId: string;
  cropName: string;
  price: number;
  /** Giá hòa vốn, 0 nếu chưa biết */
  cost: number;
  supply: number;
  demand: number;
  sensitivity: number;
  sources: Source[];
  inputs: InputRow[];
}

/** Độ nhạy có thể thấp hơn hoặc cao hơn mức đang chọn */
export const SENSITIVITY_RANGE = [0.6, 1.5] as const;

export function supplySpec(p: SupplyInput): AlgoSpec {
  const points = (key: string, label: string, down: number, up: number): SpreadSetting => ({
    kind: 'spread',
    key,
    label,
    mode: 'points',
    down,
    up,
    maxDown: 100,
    maxUp: 200,
    why: T('Quanh mức bạn chọn trên trang. Độ rộng do trang tự đặt.', 'Around the level chosen on the page. The width is set by us.', '围绕您在页面选择的水平，宽度由本站设定。'),
  });
  return {
    resetKey: p.cropId,
    slug: 'cung-cau-gia',
    settings: [points('supply', T('Nguồn cung lúc thu hoạch', 'Supply at harvest', '收获时的供应量'), 20, 20), points('demand', T('Sức mua lúc thu hoạch', 'Demand at harvest', '收获时的需求量'), 15, 15)],
    missing: p.price > 0 && p.cost > 0 ? null : T('Nhập giá hôm nay và giá hòa vốn ở đầu trang trước.', 'First enter the price today and your break-even price at the top of the page.', '请先在页面上方填写今日价格和保本价。'),
    inputs: p.inputs,
    build: (settings, inputs) => {
      const s = { supply: spreadOf(settings, 'supply'), demand: spreadOf(settings, 'demand') };
      const [least, most] = SENSITIVITY_RANGE.map((k) => k * p.sensitivity);
      const at = (supply: number, demand: number, k = p.sensitivity): number => futurePrice(p.price, supply, demand, k);
      const prices = simulate(RUNS, 3, (u) => at(around(u[0], p.supply, s.supply, -95, 500), around(u[1], p.demand, s.demand, -95, 500), triangular(u[2], least, p.sensitivity, most)));
      const sum = summarizeRuns(prices);
      const below = sharePct(prices, (v) => v < p.cost);
      const half = sharePct(prices, (v) => v < p.price / 2);
      const centre = at(p.supply, p.demand);
      const limit = supplyLimitPct(p.price, p.cost, p.demand, p.sensitivity);
      const level = levelOf(below);
      const crop = lowerFirst(p.cropName);
      const show = (n: number): string => `${num(n)} ${perKg()}`;
      const c = chance(below);
      const lowDemand = Math.max(-95, p.demand - s.demand.down);
      const [supplyLow, supplyHigh] = [Math.max(-95, p.supply - s.supply.down), p.supply + s.supply.up];

      return {
        title: T(`Báo cáo rủi ro giá: ${crop} lúc thu hoạch`, `Price risk report: ${p.cropName} at harvest`, `${p.cropName}收获时价格风险报告`),
        level,
        headline: {
          good: T(`Rủi ro thấp trong các khoảng đang đặt: khả năng giá dưới hòa vốn ${c}`, `Low risk within these ranges: ${c} chance of a price below break-even`, `在当前范围内风险低：价格低于保本价的可能性${c}`),
          watch: T(`Rủi ro vừa: khả năng giá dưới hòa vốn ${c}`, `Medium risk: ${c} chance of a price below break-even`, `风险中等：价格低于保本价的可能性${c}`),
          bad: T(`Rủi ro cao: khả năng giá dưới hòa vốn ${c}`, `High risk: ${c} chance of a price below break-even`, `风险高：价格低于保本价的可能性${c}`),
        }[level],
        summary: T(
          `Giá hôm nay là ${show(p.price)}. Nếu nguồn cung thay đổi ${signedPct(p.supply)} và sức mua ${signedPct(p.demand)}, giá còn khoảng ${show(centre)}. Khi các yếu tố dao động quanh mức đó, 8 trên 10 lần thử giá nằm giữa ${num(sum.p10)} và ${show(sum.p90)}.`,
          `The price today is ${show(p.price)}. If supply changes by ${signedPct(p.supply)} and demand by ${signedPct(p.demand)}, it would be about ${show(centre)}. When the factors vary around those levels, 8 in 10 trials land between ${num(sum.p10)} and ${show(sum.p90)}.`,
          `今日价格为${show(p.price)}。若供应变化${signedPct(p.supply)}、需求变化${signedPct(p.demand)}，价格约为${show(centre)}。各因素围绕该水平波动时，十次试算中有八次价格在${num(sum.p10)}至${show(sum.p90)}之间。`,
        ),
        figures: [
          { label: T('Khả năng giá dưới hòa vốn', 'Chance of a price below break-even', '低于保本价的可能性'), value: c },
          { label: T('Giá ở giữa', 'Middle price', '中间价格'), value: show(sum.p50) },
          { label: T('1 trong 10 lần giá thấp hơn', '1 in 10 trials is below', '十次中有一次低于'), value: show(sum.p10) },
          { label: T('Khả năng giá mất quá nửa', 'Chance the price more than halves', '价格跌去一半以上的可能性'), value: chance(half) },
        ],
        parts: [
          {
            title: T('Giá có thể rơi vào đâu', 'Where the price may land', '价格可能落在哪里'),
            blocks: [
              {
                kind: 'bars',
                label: T(`Giá lúc thu hoạch, ${perKg()}, và phần trăm số lần thử. Giá hòa vốn là ${num(p.cost)}.`, `Price at harvest, ${perKg()}, and share of trials. Break-even is ${num(p.cost)}.`, `收获时价格，${perKg()}，及占试算次数的比例。保本价为${num(p.cost)}。`),
                bars: barsOf(histogram(prices, p.cost), num, (b) => b.to !== null && b.to <= p.cost),
              },
            ],
          },
          {
            title: T('Điều gì làm giá thay đổi nhiều nhất', 'What moves the price most', '哪些因素对价格影响最大'),
            blocks: [
              { kind: 'text', text: T('Mỗi dòng chỉ đổi một yếu tố, các yếu tố khác giữ nguyên.', 'Each row changes one factor and keeps the rest.', '每行只改变一个因素，其他保持不变。') },
              swingTable(
                [
                  { key: 'supply', atLow: at(supplyLow, p.demand), atHigh: at(supplyHigh, p.demand) },
                  { key: 'demand', atLow: at(p.supply, lowDemand), atHigh: at(p.supply, p.demand + s.demand.up) },
                  { key: 'sensitivity', atLow: at(p.supply, p.demand, least), atHigh: at(p.supply, p.demand, most) },
                ],
                {
                  supply: [T('Nguồn cung', 'Supply', '供应'), signedPct(supplyLow), signedPct(supplyHigh)],
                  demand: [T('Sức mua', 'Demand', '需求'), signedPct(lowDemand), signedPct(p.demand + s.demand.up)],
                  sensitivity: [T('Độ nhạy của giá', 'Price sensitivity', '价格敏感度'), T('ít nhạy hơn', 'less sensitive', '较不敏感'), T('nhạy hơn', 'more sensitive', '更敏感')],
                },
                show,
              ),
            ],
          },
          {
            title: T('Nguồn cung tăng thêm thì giá còn bao nhiêu', 'Price as supply grows', '供应增加时的价格'),
            blocks: [
              {
                kind: 'table',
                head: [T('Nguồn cung', 'Supply', '供应'), T('Giá', 'Price', '价格'), T('So với hòa vốn', 'Against break-even', '与保本价相比')],
                rows: [0, 20, 40, 60, 100].map((x) => {
                  const v = at(x, p.demand);
                  const gap = (v / p.cost - 1) * 100;
                  return [signedPct(x), show(v), gap >= 0 ? T(`cao hơn ${Math.round(gap)}%`, `${Math.round(gap)}% above`, `高${Math.round(gap)}%`) : T(`thấp hơn ${Math.round(-gap)}%`, `${Math.round(-gap)}% below`, `低${Math.round(-gap)}%`)];
                }),
              },
              {
                kind: 'text',
                text:
                  limit > 0
                    ? T(`Với sức mua và độ nhạy đang chọn, nguồn cung tăng quá ${Math.round(limit)}% thì giá xuống dưới hòa vốn.`, `At the chosen demand and sensitivity, the price falls below break-even once supply grows by more than ${Math.round(limit)}%.`, `按所选需求和敏感度，供应增幅超过${Math.round(limit)}%时价格低于保本价。`)
                    : T(`Với sức mua và độ nhạy đang chọn, nguồn cung phải giảm ít nhất ${Math.round(-limit)}% thì giá mới lên tới hòa vốn.`, `At the chosen demand and sensitivity, supply would have to shrink by at least ${Math.round(-limit)}% for the price to reach break-even.`, `按所选需求和敏感度，供应至少减少${Math.round(-limit)}%价格才能达到保本价。`),
              },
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
                    good: T('Giá còn xa hòa vốn trong phần lớn các lần thử. Vẫn nên theo dõi diện tích trồng mới trong vùng mỗi năm.', 'The price stays clear of break-even in most trials. Still, check new plantings in your area every year.', '多数试算中价格远高于保本价。仍应每年关注当地新增种植面积。'),
                    watch: T('Đừng mở rộng hết đất vào cây này. Trồng một phần, rồi xem giá và diện tích trồng mới thêm một vụ.', 'Do not commit all your land to this crop. Plant part of it, then watch prices and new plantings for another season.', '不要把所有土地都投入该作物。先种一部分，再观察一季价格和新增面积。'),
                    bad: T('Chưa nên trồng thêm khi chưa có người mua cam kết giá. Thử hạ giá hòa vốn hoặc chọn cây khác.', 'Hold off on planting more until a buyer commits to a price. Try to lower your break-even price or look at another crop.', '在没有买家承诺价格之前，不宜扩种。可设法降低保本价或考虑其他作物。'),
                  }[level],
                  T(`Khi ký hợp đồng bao tiêu, giá sàn nên cao hơn ${show(p.cost)}.`, `In a purchase contract, ask for a floor price above ${show(p.cost)}.`, `签订收购合同时，保底价应高于${show(p.cost)}。`),
                  T('Xem trang Cảnh báo dư cung để biết dấu hiệu trồng ồ ạt.', 'See the oversupply warning page for signs of a planting rush.', '查看“供过于求预警”页面，了解一窝蜂种植的迹象。'),
                ],
              },
            ],
          },
          inputParts(inputs, settings),
          methodPart(
            [
              runsText(),
              T(`Độ nhạy của giá được thử từ ${SENSITIVITY_RANGE[0] * 100}% đến ${SENSITIVITY_RANGE[1] * 100}% mức đang chọn. Khoảng này do trang tự đặt.`, `Price sensitivity is tested from ${SENSITIVITY_RANGE[0] * 100}% to ${SENSITIVITY_RANGE[1] * 100}% of the chosen level. We set this range.`, `价格敏感度在所选水平的${SENSITIVITY_RANGE[0] * 100}%至${SENSITIVITY_RANGE[1] * 100}%之间测试，该范围由本站设定。`),
              levelText(T('khả năng giá dưới hòa vốn', 'the chance of a price below break-even', '价格低于保本价的可能性')),
              sameResultText(),
            ],
            [notForecast(), rangeLimit(), T('Lệnh cấm nhập, dịch bệnh, tỷ giá, kho dự trữ. Những việc này có thể đẩy giá đi xa hơn các khoảng trên.', 'Import bans, disease, exchange rates and stockpiles. These can push prices beyond the ranges above.', '进口禁令、疫病、汇率和库存。这些可能使价格超出上述范围。')],
            p.sources,
          ),
        ],
      };
    },
  };
}
