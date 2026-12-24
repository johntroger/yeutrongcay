/** Báo cáo cho trang Thời tiết và năng suất: mười năm liền, có năm thường và năm mất mùa */
import { breakEven, profitAt } from '../../simulation/breakEven.ts';
import { money, num, outcome, signedMillions, signedPct } from '../../../features/simulation/format.ts';
import { YEARS, YEAR_RUNS, type Spread, around, factor, histogram, levelOf, mean, reserveFor, sharePct, simulateYears, summarizeRuns } from './core.ts';
import { allSources, badYearsSetting, lossSetting, priceSetting } from './defaults.ts';
import { type AlgoSpec, type InputRow, T, barsOf, chance, inputParts, levelText, longCycle, lowerFirst, methodPart, notForecast, numberOf, rangeLimit, reserveText, runsText, said, sameResultText, spreadOf } from './kit.ts';

export interface WeatherInput {
  cropId: string;
  cropName: string;
  cost: number;
  kg: number;
  price: number;
  loss: number;
  /** Giá trong năm mất mùa so với năm thường, % */
  rise: number;
  inputs: InputRow[];
}

export interface YearModel {
  cost: number;
  kg: number;
  price: number;
  loss: number;
  rise: number;
  badYears: number;
  lossSpread: Spread;
  priceSpread: Spread;
}
/** Một năm: u[0] quyết định có mất mùa không, u[1] mất bao nhiêu, u[2] giá */
export const yearProfit = (m: YearModel, u: number[]): { profit: number; bad: boolean } => {
  const bad = u[0] < m.badYears / YEARS;
  const lost = bad ? around(u[1], m.loss, m.lossSpread, 0, 100) : 0;
  return { bad, profit: m.kg * (1 - lost / 100) * m.price * (bad ? 1 + m.rise / 100 : 1) * factor(u[2], m.priceSpread) - m.cost };
};
export const decade = (m: YearModel) => simulateYears(3, (u) => yearProfit(m, u).profit);

export function weatherSpec(p: WeatherInput): AlgoSpec {
  return {
    resetKey: p.cropId,
    slug: 'thoi-tiet',
    settings: [badYearsSetting(3), lossSetting(p.loss), priceSetting(p.cropId, p.price)],
    missing: p.cost > 0 && p.kg > 0 && p.price > 0 ? null : T('Nhập sản lượng, giá bán và chi phí ở đầu trang trước.', 'First enter harvest, price and cost at the top of the page.', '请先在页面上方填写产量、售价和成本。'),
    inputs: p.inputs,
    build: (settings, inputs) => {
      const m: YearModel = { ...p, badYears: numberOf(settings, 'badYears'), lossSpread: spreadOf(settings, 'loss'), priceSpread: spreadOf(settings, 'price') };
      const base = decade(m);
      const total = summarizeRuns(base.totals);
      const lossYears = mean(base.lossYears);
      const yearLossPct = lossYears * 10;
      const reserve = reserveFor(base.lowest);
      const normal = breakEven(p.cost, p.kg, p.price)!;
      const badYear = profitAt(p.cost, p.kg, p.price, -p.loss, p.rise);
      // Giữ lại được một nửa phần mất thì mỗi năm thêm bao nhiêu
      const halved = decade({ ...m, loss: p.loss / 2, lossSpread: { down: m.lossSpread.down / 2, up: m.lossSpread.up / 2 } });
      const saved = (mean(halved.totals) - mean(base.totals)) / YEARS;
      const crop = lowerFirst(p.cropName);
      const level = levelOf(yearLossPct);
      const perYear = total.mean / YEARS;
      const howMany =
        lossYears < 0.05
          ? T('gần như không năm nào bị lỗ', 'almost no year loses money', '几乎没有年份亏损')
          : T(`khoảng ${lossYears.toFixed(1).replace('.', ',')} năm trong 10 năm bị lỗ`, `about ${lossYears.toFixed(1)} years in 10 lose money`, `十年中约有${lossYears.toFixed(1)}年亏损`);

      return {
        title: T(`Báo cáo rủi ro thời tiết: ${crop}, 10 năm`, `Weather risk report: ${p.cropName}, 10 years`, `${p.cropName}十年天气风险报告`),
        level,
        headline: {
          good: T(`Rủi ro thấp trong các khoảng đang đặt: mỗi năm có ${chance(yearLossPct)} khả năng lỗ`, `Low risk within these ranges: ${chance(yearLossPct)} chance of a loss in any year`, `在当前范围内风险低：每年亏损可能性${chance(yearLossPct)}`),
          watch: T(`Rủi ro vừa: mỗi năm có ${chance(yearLossPct)} khả năng lỗ`, `Medium risk: ${chance(yearLossPct)} chance of a loss in any year`, `风险中等：每年亏损可能性${chance(yearLossPct)}`),
          bad: T(`Rủi ro cao: mỗi năm có ${chance(yearLossPct)} khả năng lỗ`, `High risk: ${chance(yearLossPct)} chance of a loss in any year`, `风险高：每年亏损可能性${chance(yearLossPct)}`),
        }[level],
        summary: T(
          `Năm thường ${said(normal.profit)}, năm mất ${p.loss}% sản lượng thì ${said(badYear)}. Nếu 10 năm có ${m.badYears} năm mất mùa và giá lên xuống, bình quân mỗi năm ${said(perYear)}, và ${howMany}.`,
          `A normal year makes ${said(normal.profit)}. A year that loses ${p.loss}% of the harvest makes ${said(badYear)}. With ${m.badYears} poor harvests in 10 years and moving prices, the yearly average is ${said(perYear)}, and ${howMany}.`,
          `正常年份${outcome(normal.profit)}，减产${p.loss}%的年份${outcome(badYear)}。若十年中有${m.badYears}年歉收且价格波动，年均${outcome(perYear)}，${howMany}。`,
        ),
        figures: [
          { label: T('Khả năng lỗ trong một năm', 'Chance of a loss in a year', '单年亏损可能性'), value: chance(yearLossPct) },
          { label: T('Khả năng lỗ tính cả 10 năm', 'Chance of a loss over 10 years', '十年合计亏损可能性'), value: chance(total.lossPct) },
          { label: T('Bình quân mỗi năm', 'Yearly average', '年均结果'), value: outcome(perYear) },
          { label: T('Quỹ dự phòng nên có', 'Reserve to keep', '建议储备金'), value: reserveText(reserve) },
        ],
        parts: [
          {
            title: T('Tổng lãi lỗ sau 10 năm', 'Total after 10 years', '十年总盈亏'),
            blocks: [
              {
                kind: 'bars',
                label: T('Lãi (+) hoặc lỗ (-) cộng dồn 10 năm, triệu đồng, và phần trăm số lần thử', 'Ten-year profit (+) or loss (-), million VND, and share of trials', '十年累计盈利（+）或亏损（-），百万越南盾，及占试算次数的比例'),
                bars: barsOf(histogram(base.totals), signedMillions, (b) => b.to !== null && b.to <= 0),
              },
            ],
          },
          {
            title: T('Cần để dành bao nhiêu', 'How much to set aside', '需要储备多少'),
            blocks: [
              {
                kind: 'text',
                text:
                  reserve > 0
                    ? T(`Với ${money(reserve)} để sẵn từ đầu, 9 trên 10 lần thử không bị âm tiền ở bất kỳ năm nào trong 10 năm. Con số này chưa tính tiền sinh hoạt của gia đình.`, `With ${money(reserve)} set aside from the start, 9 in 10 trials never run out of money in any of the 10 years. Household living costs are not included.`, `若一开始储备${money(reserve)}，十次试算中有九次在十年内不会出现资金为负。未计家庭生活开支。`)
                    : T('Ở 9 trên 10 lần thử, tiền cộng dồn không âm ở năm nào. Con số này chưa tính tiền sinh hoạt của gia đình.', 'In 9 of 10 trials the running balance never goes negative. Household living costs are not included.', '十次试算中有九次累计余额从未为负。未计家庭生活开支。'),
              },
              {
                kind: 'table',
                head: [T('Số năm lỗ trong 10 năm', 'Loss years in 10', '十年中的亏损年数'), T('Phần trăm số lần thử', 'Share of trials', '占试算次数')],
                rows: [
                  ['0', chance(sharePct(base.lossYears, (n) => n === 0))],
                  [T('1 đến 2', '1 to 2', '1至2'), chance(sharePct(base.lossYears, (n) => n >= 1 && n <= 2))],
                  [T('3 đến 4', '3 to 4', '3至4'), chance(sharePct(base.lossYears, (n) => n >= 3 && n <= 4))],
                  [T('5 trở lên', '5 or more', '5及以上'), chance(sharePct(base.lossYears, (n) => n >= 5))],
                ],
              },
            ],
          },
          {
            title: T('Nếu mất mùa nhiều hơn thì sao', 'If poor harvests become more common', '如果歉收更频繁'),
            blocks: [
              {
                kind: 'table',
                head: [T('Năm mất mùa trong 10 năm', 'Poor harvests in 10 years', '十年中的歉收年数'), T('Bình quân mỗi năm', 'Yearly average', '年均结果'), T('Khả năng lỗ một năm', 'Chance of a loss in a year', '单年亏损可能性'), T('Quỹ dự phòng', 'Reserve', '储备金')],
                rows: [1, 3, 5, 7].map((n) => {
                  const d = decade({ ...m, badYears: n });
                  return [String(n), outcome(mean(d.totals) / YEARS), chance(mean(d.lossYears) * 10), reserveText(reserveFor(d.lowest))];
                }),
              },
            ],
          },
          {
            title: T('Chống hạn, chống úng đáng chi bao nhiêu', 'What protection is worth paying for', '防灾投入多少才值得'),
            blocks: [
              {
                kind: 'text',
                text:
                  saved > 0
                    ? T(`Nếu trữ nước, tưới tiết kiệm, che phủ đất hay thoát nước giữ lại được một nửa phần mất, bình quân mỗi năm thêm ${money(saved)}. Chi nhiều hơn mức này mỗi năm thì không lấy lại được từ sản lượng.`, `If water storage, careful irrigation, mulch or drainage saved half of what is lost, you would gain ${money(saved)} a year on average. Spending more than that each year does not pay back through the harvest.`, `若蓄水、节水灌溉、覆盖或排水能挽回一半损失，年均可多得${money(saved)}。每年投入超过此数就无法从产量中收回。`)
                    : T('Với giả định này, giữ lại một nửa phần mất không làm bình quân tăng thêm.', 'Under these assumptions, saving half the loss does not raise the average.', '在此假设下，挽回一半损失并不会提高平均结果。'),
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
                  reserve > 0
                    ? T(`Để dành dần cho tới khi có khoảng ${money(reserve)}, ưu tiên trích từ những năm được mùa.`, `Build up a reserve of about ${money(reserve)}, mostly from good years.`, `逐步积累约${money(reserve)}的储备金，优先从丰年中提取。`)
                    : T('Giữ một khoản dự phòng bằng chi phí của một vụ, vì báo cáo chưa tính tiền sinh hoạt.', 'Keep a reserve equal to one season of costs, since living costs are not counted.', '由于未计生活开支，建议保留相当于一季成本的储备。'),
                  normal.cushionPct > 0
                    ? T(`Với giá năm thường, mất quá ${Math.round(normal.cushionPct)}% sản lượng là bắt đầu lỗ. Khi thấy vườn sắp mất tới mức đó, xem lại các khoản chi còn lại của vụ.`, `At the normal price you start losing money once more than ${Math.round(normal.cushionPct)}% of the harvest is gone. If the crop is heading there, review what is left to spend this season.`, `按正常售价，减产超过${Math.round(normal.cushionPct)}%就开始亏损。若接近该水平，请重新审视本季剩余开支。`)
                    : T('Năm thường đã lỗ, nên cần xem lại chi phí hoặc cây trồng trước khi lo chuyện thời tiết.', 'A normal year already loses money, so review costs or the crop itself before weather protection.', '正常年份已亏损，应先审视成本或作物选择，再考虑天气防护。'),
                  T('Hỏi giá bảo hiểm rồi so với quỹ dự phòng ở trên bằng trang Bảo hiểm nông nghiệp.', 'Get an insurance quote and compare it with the reserve above on the Crop insurance page.', '询问保险报价，并在“农业保险”页面与上述储备金比较。'),
                ],
              },
            ],
          },
          inputParts(inputs, settings),
          methodPart(
            [
              runsText(YEAR_RUNS),
              T(`Mỗi lần thử gồm 10 năm liền. Năm nào cũng có thể mất mùa với xác suất ${m.badYears * 10}%, và giá năm đó ${p.rise ? `so với năm thường là ${signedPct(p.rise)}` : 'giữ như năm thường'}.`, `Each trial covers 10 years in a row. Every year has a ${m.badYears * 10}% chance of a poor harvest, and the price in such a year ${p.rise ? `is ${signedPct(p.rise)} against normal` : 'stays at the normal level'}.`, `每次试算包含连续十年。每年歉收概率为${m.badYears * 10}%，歉收年售价${p.rise ? `与正常年份相比为${signedPct(p.rise)}` : '与正常年份相同'}。`),
              levelText(T('khả năng lỗ trong một năm', 'the chance of a loss in a year', '单年亏损可能性')),
              sameResultText(),
            ],
            [
              notForecast(),
              rangeLimit(),
              longCycle(),
              T('Cây lâu năm bị hạn nặng có thể mất sức nhiều năm sau. Máy tính mỗi năm riêng rẽ.', 'Perennial crops can stay weak for years after a severe drought. Each year is calculated on its own.', '多年生作物遭遇严重干旱后可能多年难以恢复，而本计算逐年独立。'),
              T(`Trượt giá. Chi phí ${num(p.cost)} đồng được giữ nguyên trong 10 năm.`, `Inflation. The cost of ${num(p.cost)} VND stays the same for 10 years.`, `通货膨胀。十年内成本均按${num(p.cost)}越南盾计算。`),
            ],
            allSources(p.cropId),
          ),
        ],
      };
    },
  };
}
