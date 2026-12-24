/** Báo cáo cho trang Bảo hiểm nông nghiệp: cùng mười năm đó, có mua và không mua khác nhau thế nào */
import { netPremium, paidYearsNeeded, payoutOf } from '../../simulation/insurance.ts';
import { money, outcome, signedMillions } from '../../../features/simulation/format.ts';
import { type Level, YEARS, YEAR_RUNS, mean, reserveFor, sharePct, simulate, simulateYears, summarizeRuns } from './core.ts';
import { allSources, badYearsSetting, lossSetting, priceSetting } from './defaults.ts';
import { type AlgoSpec, type Bar, type InputRow, type Source, T, chance, inputParts, lowerFirst, methodPart, notForecast, numberOf, rangeLimit, reserveText, runsText, sameResultText, spreadOf } from './kit.ts';
import { type YearModel, yearProfit } from './weatherReport.ts';

export interface InsuranceInput {
  cropId: string;
  cropName: string;
  cost: number;
  kg: number;
  price: number;
  loss: number;
  premium: number;
  sum: number;
  sharePct: number;
  supportPct: number;
  sources: Source[];
  inputs: InputRow[];
}

export function insuranceSpec(p: InsuranceInput): AlgoSpec {
  return {
    resetKey: p.cropId,
    slug: 'bao-hiem',
    settings: [
      badYearsSetting(2),
      {
        kind: 'number',
        key: 'paid',
        label: T('Khả năng được trả tiền khi mất mùa', 'Chance of being paid after a poor harvest', '歉收时获得赔付的可能性'),
        value: 70,
        min: 0,
        max: 100,
        unit: '%',
        why: T('Trang tự đặt. Bảo hiểm theo lượng mưa có thể không trả dù vườn mất mùa.', 'Set by us. Rainfall insurance may pay nothing even when your crop fails.', '由本站设定。降雨指数保险即使歉收也可能不赔。'),
      },
      lossSetting(p.loss),
      priceSetting(p.cropId, p.price),
    ],
    missing:
      p.premium > 0 && p.sum > 0 && p.cost > 0 && p.kg > 0 && p.price > 0
        ? null
        : p.premium > 0 && p.sum > 0
          ? T('Nhập chi phí, sản lượng và giá bán ở đầu trang trước.', 'First enter cost, harvest and price at the top of the page.', '请先在页面上方填写成本、产量和售价。')
          : T('Nhập phí bảo hiểm và số tiền bảo hiểm ở đầu trang trước. Hai số này có trong báo giá của công ty bảo hiểm.', 'First enter the premium and the sum insured at the top of the page. Both are on the insurer\'s quote.', '请先在页面上方填写保费和保额，两项均见于保险公司的报价。'),
    inputs: p.inputs,
    build: (settings, inputs) => {
      const badYears = numberOf(settings, 'badYears');
      const paid = numberOf(settings, 'paid') / 100;
      const m: YearModel = { ...p, rise: 0, badYears, lossSpread: spreadOf(settings, 'loss'), priceSpread: spreadOf(settings, 'price') };
      const net = netPremium(p.premium, p.supportPct);
      const payout = payoutOf(p.sum, p.sharePct);
      const insured = (u: number[]): number => {
        const y = yearProfit(m, u);
        return y.profit - net + (y.bad && u[3] < paid ? payout : 0);
      };
      const without = simulateYears(4, (u) => yearProfit(m, u).profit);
      const withIt = simulateYears(4, insured);
      const gains = withIt.totals.map((t, i) => t - without.totals[i]);
      const [a, b] = [summarizeRuns(without.totals), summarizeRuns(withIt.totals)];
      const ahead = sharePct(gains, (g) => g > 0);
      const balance = (bad: number, pay: number): number => (payout * bad * pay) / YEARS - net;
      const yearly = balance(badYears, paid);
      const fair = (payout * badYears * paid) / YEARS;
      const needed = paidYearsNeeded(net, payout);
      // Số năm được trả tiền trong mỗi lần thử, suy ra từ chênh lệch giữa có mua và không mua
      const paidYears = gains.map((g) => (payout > 0 ? Math.round((g + net * YEARS) / payout) : 0));
      const MOST = 4;
      const paidBars: Bar[] = Array.from({ length: MOST + 1 }, (_, n) => {
        const amount = signedMillions(payout * n - net * YEARS);
        return {
          label: n === MOST ? T(`${n} năm trở lên: từ ${amount}`, `${n} years or more: from ${amount}`, `${n}年及以上：${amount}起`) : T(`${n} năm: ${amount}`, `${n} ${n === 1 ? 'year' : 'years'}: ${amount}`, `${n}年：${amount}`),
          pct: sharePct(paidYears, (y) => (n === MOST ? y >= n : y === n)),
          loss: payout * n - net * YEARS < 0,
        };
      }).filter((x) => x.pct > 0);
      // Riêng những năm mất mùa: tiền bảo hiểm bù được bao nhiêu phần thiệt hại
      const badLoss = (p.kg * p.price * p.loss) / 100;
      const covered = badLoss > 0 ? (payout / badLoss) * 100 : 0;
      const [reserveA, reserveB] = [reserveFor(without.lowest), reserveFor(withIt.lowest)];
      const crop = lowerFirst(p.cropName);
      const level: Level = yearly >= 0 ? 'good' : b.p10 > a.p10 || reserveB < reserveA ? 'watch' : 'bad';
      const worstYear = (f: (u: number[]) => number) => summarizeRuns(simulate(YEAR_RUNS, 4, f)).p10;

      return {
        title: T(`Báo cáo so sánh bảo hiểm: ${crop}, 10 năm`, `Insurance comparison report: ${p.cropName}, 10 years`, `${p.cropName}十年保险对比报告`),
        level,
        headline: {
          good: T('Đáng mua với giả định này: tiền nhận về bằng hoặc hơn tiền phí', 'Worth buying under these assumptions: payouts match or beat the premiums', '按此假设值得购买：赔付不低于保费'),
          watch: T('Tốn thêm tiền, nhưng những năm xấu đỡ nặng hơn', 'It costs money, but softens the bad years', '需多花钱，但能减轻歉收年的损失'),
          bad: T('Chưa đáng mua với giả định này', 'Not worth buying under these assumptions', '按此假设暂不值得购买'),
        }[level],
        summary: T(
          `Mỗi năm bạn trả ${money(net)}, khi được bồi thường nhận ${money(payout)}. Với ${badYears} năm mất mùa trong 10 năm và ${Math.round(paid * 100)}% khả năng được trả, bảo hiểm ${yearly >= 0 ? 'thêm cho bạn' : 'lấy của bạn'} bình quân ${money(yearly)} mỗi năm. Sau 10 năm, ${chance(ahead)} số lần thử nhận về nhiều hơn tiền phí.`,
          `You pay ${money(net)} a year and receive ${money(payout)} when a claim is paid. With ${badYears} poor harvests in 10 years and a ${Math.round(paid * 100)}% chance of being paid, insurance ${yearly >= 0 ? 'adds' : 'costs'} ${money(yearly)} a year on average. After 10 years, ${chance(ahead)} of trials get back more than the premiums.`,
          `您每年支付${money(net)}，获赔时得到${money(payout)}。若十年中${badYears}年歉收、获赔可能性${Math.round(paid * 100)}%，保险平均每年${yearly >= 0 ? '为您增加' : '花费您'}${money(yearly)}。十年后，${chance(ahead)}的试算中赔付超过保费。`,
        ),
        figures: [
          { label: T('Bình quân mỗi năm nhờ bảo hiểm', 'Yearly average from insurance', '保险带来的年均结果'), value: outcome(yearly) },
          { label: T('Khả năng nhận về hơn tiền phí', 'Chance of getting back more than you pay', '赔付超过保费的可能性'), value: chance(ahead) },
          { label: T('Bù được trong năm mất mùa', 'Share of a bad year covered', '歉收年弥补比例'), value: `${Math.round(Math.min(covered, 999))}%` },
          { label: T('Phí ngang với tiền nhận về', 'Premium that equals the payouts', '与赔付相当的保费'), value: money(fair) },
        ],
        parts: [
          {
            title: T('Có mua và không mua', 'With and without insurance', '买与不买'),
            blocks: [
              {
                kind: 'table',
                head: [T('Sau 10 năm', 'After 10 years', '十年后'), T('Không mua', 'Without', '不买'), T('Có mua', 'With', '购买')],
                rows: [
                  [T('Kết quả ở giữa', 'Middle result', '中间结果'), outcome(a.p50), outcome(b.p50)],
                  [T('1 trong 10 lần xấu hơn mức này', '1 in 10 trials is worse than', '十次中有一次比这更差'), outcome(a.p10), outcome(b.p10)],
                  [T('Khả năng lỗ cả 10 năm', 'Chance of a loss over 10 years', '十年合计亏损可能性'), chance(a.lossPct), chance(b.lossPct)],
                  [T('Khả năng lỗ trong một năm', 'Chance of a loss in a year', '单年亏损可能性'), chance(mean(without.lossYears) * 10), chance(mean(withIt.lossYears) * 10)],
                  [T('Năm xấu, 10 năm gặp một lần', 'A 1-in-10 bad year', '十年一遇的差年'), outcome(worstYear((u) => yearProfit(m, u).profit)), outcome(worstYear(insured))],
                  [T('Quỹ dự phòng nên có', 'Reserve to keep', '建议储备金'), reserveText(reserveA), reserveText(reserveB)],
                ],
              },
            ],
          },
          {
            title: T('Tiền bảo hiểm sau 10 năm', 'Insurance balance after 10 years', '十年保险收支'),
            blocks: [
              {
                kind: 'bars',
                label: T('Số năm được trả tiền trong 10 năm, tiền nhận về trừ tiền phí (triệu đồng), và phần trăm số lần thử', 'Paid years in 10, payouts minus premiums (million VND), and share of trials', '十年中获赔年数、赔付减保费（百万越南盾）及占试算次数的比例'),
                bars: paidBars,
              },
              {
                kind: 'text',
                text:
                  needed === null
                    ? T('Dù năm nào cũng được trả, tiền nhận về vẫn không đủ bù phí.', 'Even if you were paid every year, payouts would not cover the premiums.', '即使年年获赔，也不足以抵回保费。')
                    : T(`Cần ít nhất ${needed} năm được trả tiền trong 10 năm để lấy lại đủ phí.`, `You need at least ${needed} paid year(s) in 10 to recover the premiums.`, `十年中至少需获赔${needed}年才能抵回保费。`),
              },
            ],
          },
          {
            title: T('Khi nào thì đáng mua', 'When it pays off', '何时值得购买'),
            blocks: [
              { kind: 'text', text: T('Lãi (+) hoặc lỗ (-) bình quân mỗi năm từ bảo hiểm, triệu đồng, theo số năm mất mùa và khả năng được trả tiền.', 'Average yearly gain (+) or loss (-) from insurance, million VND, by number of poor harvests and chance of being paid.', '按歉收年数和获赔可能性计算的保险年均盈（+）亏（-），百万越南盾。') },
              {
                kind: 'table',
                head: [T('Năm mất mùa trong 10 năm', 'Poor harvests in 10 years', '十年中的歉收年数'), ...[50, 70, 100].map((x) => T(`Được trả ${x}%`, `Paid ${x}%`, `获赔${x}%`))],
                rows: [1, 2, 3, 5].map((n) => [String(n), ...[0.5, 0.7, 1].map((x) => signedMillions(balance(n, x)))]),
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
                  yearly >= 0
                    ? T(`Hỏi công ty bảo hiểm bằng văn bản: điều kiện nào thì trả ${money(payout)}, và 10 năm qua ở vùng này có mấy năm đạt điều kiện đó.`, `Ask the insurer in writing which conditions trigger the ${money(payout)} payout, and how many of the last 10 years in your area met them.`, `请保险公司书面说明何种条件下赔付${money(payout)}，以及当地过去十年中有几年达到该条件。`)
                    : T(`Mức phí ngang với tiền nhận về là ${money(fair)} mỗi năm. Hỏi xem có được Nhà nước hỗ trợ phí để xuống gần mức đó không.`, `The premium that equals the payouts is ${money(fair)} a year. Ask whether state support can bring yours close to it.`, `与赔付相当的保费为每年${money(fair)}。请询问国家保费补贴能否使保费接近该水平。`),
                  covered < 50
                    ? T(`Tiền bồi thường chỉ bù khoảng ${Math.round(covered)}% phần mất. Phần còn lại vẫn phải tự lo${reserveB >= 50_000 ? `, nên có quỹ dự phòng khoảng ${money(reserveB)}` : ''}.`, `A payout covers only about ${Math.round(covered)}% of the loss. You still carry the rest yourself${reserveB >= 50_000 ? `, so keep a reserve of about ${money(reserveB)}` : ''}.`, `赔付只能弥补约${Math.round(covered)}%的损失，其余仍需自行承担${reserveB >= 50_000 ? `，建议储备约${money(reserveB)}` : ''}。`)
                    : T(`Tiền bồi thường bù khoảng ${Math.round(Math.min(covered, 999))}% phần mất. Kiểm tra lại mức này trong hợp đồng.`, `A payout covers about ${Math.round(Math.min(covered, 999))}% of the loss. Check this level in the contract.`, `赔付可弥补约${Math.round(Math.min(covered, 999))}%的损失，请在合同中核实。`),
                  T('Nếu vay vốn cho vụ này, một năm mất mùa có thể nặng hơn con số bình quân. Khi đó bảo hiểm có thể vẫn đáng dù bình quân hơi lỗ.', 'If you borrowed for this season, one bad year can hurt more than the average suggests. Insurance may then be worth a small average cost.', '若本季有贷款，一个歉收年的影响可能超过平均数所示。此时即使平均略亏，保险也可能值得。'),
                ],
              },
            ],
          },
          inputParts(inputs, settings),
          methodPart(
            [
              runsText(YEAR_RUNS),
              T('Mỗi lần thử gồm 10 năm liền. Hai phương án có mua và không mua gặp đúng cùng thời tiết và cùng giá.', 'Each trial covers 10 years in a row. Both options face exactly the same weather and prices.', '每次试算包含连续十年。两种方案面对完全相同的天气和价格。'),
              T('Trang gọi là đáng mua khi bình quân tiền nhận về không thấp hơn tiền phí. Đây là mức trang tự đặt cho dễ đọc.', 'We call it worth buying when average payouts are at least equal to the premiums. This rule is our own, set for easy reading.', '平均赔付不低于保费时，本站称为值得购买。该标准由本站设定，便于阅读。'),
              sameResultText(),
            ],
            [notForecast(), rangeLimit(), T('Điều khoản thật của hợp đồng. Mức trả trong báo cáo là một con số cố định, còn hợp đồng thường trả theo từng mức thiệt hại.', 'The real contract terms. The payout here is one fixed figure, while contracts usually pay by level of damage.', '真实的合同条款。本报告的赔付为固定数额，而合同通常按损失程度赔付。')],
            [...p.sources, ...allSources(p.cropId)],
          ),
        ],
      };
    },
  };
}
