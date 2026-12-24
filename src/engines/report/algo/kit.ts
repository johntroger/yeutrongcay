/** Khuôn báo cáo và những phần lời dùng chung cho năm trang mô phỏng */
import { tx } from '../../../utils/localeUtils.ts';
import { money, outcome, signedPct } from '../../../features/simulation/format.ts';
import { HIGH_RISK, LOW_RISK, RUNS, type Bin, type Level, type Spread, type Summary, type Swing, levelOf, swings } from './core.ts';

export const T = (vi: string, en: string, zh: string): string => tx({ vi, en, zh });

export interface Bar {
  label: string;
  /** Phần trăm số lần thử */
  pct: number;
  loss: boolean;
}
export interface Source {
  name: string;
  url: string;
}
export type Block =
  | { kind: 'text'; text: string }
  | { kind: 'list'; items: string[]; ordered?: boolean }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'bars'; label: string; bars: Bar[] }
  | { kind: 'sources'; items: Source[] };
export interface Part {
  title: string;
  blocks: Block[];
}
/** Một báo cáo đã viết xong, dùng để hiện trên trang, in và xuất Word */
export interface ReportDoc {
  title: string;
  meta: string;
  /** Kết luận, đứng đầu báo cáo */
  headline?: string;
  level?: Level;
  summary: string;
  figures: { label: string; value: string }[];
  parts: Part[];
  footer: string;
}

/** Khoảng dao động người dùng chỉnh được */
export interface SpreadSetting extends Spread {
  kind: 'spread';
  key: string;
  label: string;
  /** relative: % của con số đang nhập. points: cộng trừ điểm phần trăm */
  mode: 'relative' | 'points';
  maxDown: number;
  maxUp: number;
  why: string;
}
export interface NumberSetting {
  kind: 'number';
  key: string;
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  why: string;
}
export type Setting = SpreadSetting | NumberSetting;

/** Lấy lại khoảng dao động theo tên. Tên sai là lỗi lập trình nên báo ngay */
export function spreadOf(settings: Setting[], key: string): Spread {
  const s = settings.find((x) => x.key === key);
  if (s?.kind !== 'spread') throw new Error(`Missing spread: ${key}`);
  return { down: s.down, up: s.up };
}
export function numberOf(settings: Setting[], key: string): number {
  const s = settings.find((x) => x.key === key);
  if (s?.kind !== 'number') throw new Error(`Missing number: ${key}`);
  return s.value;
}

export interface InputRow {
  label: string;
  value: string;
  /** true: người dùng nhập. false: số mẫu. Bỏ trống: giá từ bản tin */
  edited?: boolean;
}
/** Một trang mô phỏng đưa gì cho phần báo cáo bằng thuật toán */
export interface AlgoSpec {
  /** Đổi thì các khoảng dao động trở lại mặc định, ví dụ khi đổi cây */
  resetKey: string;
  slug: string;
  settings: Setting[];
  /** Có chữ: chưa đủ số để tính, và cần nhập gì */
  missing: string | null;
  /** Các con số trên trang, để biết báo cáo có còn khớp không */
  inputs: InputRow[];
  build: (settings: Setting[], inputs: InputRow[]) => Omit<ReportDoc, 'meta' | 'footer'>;
}

export const chance = (p: number): string => (p <= 0 ? '0%' : p < 1 ? T('dưới 1%', 'under 1%', '不到1%') : p >= 100 ? '100%' : p > 99 ? T('trên 99%', 'over 99%', '超过99%') : `${Math.round(p)}%`);
export const lowerFirst = (s: string): string => (/^(Ri6|[A-Z]{2})/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));

export const levelHeadline = (lossPct: number): string => {
  const c = chance(lossPct);
  return {
    good: T(`Rủi ro thấp trong các khoảng đang đặt: khả năng lỗ ${c}`, `Low risk within these ranges: ${c} chance of a loss`, `在当前范围内风险低：亏损可能性${c}`),
    watch: T(`Rủi ro vừa: khả năng lỗ ${c}`, `Medium risk: ${c} chance of a loss`, `风险中等：亏损可能性${c}`),
    bad: T(`Rủi ro cao: khả năng lỗ ${c}`, `High risk: ${c} chance of a loss`, `风险高：亏损可能性${c}`),
  }[levelOf(lossPct)];
};

export const barsOf = (bins: Bin[], format: (n: number) => string, isLoss: (b: Bin) => boolean): Bar[] =>
  bins
    .filter((b) => b.pct > 0)
    .map((b) => ({
      label:
        b.from === null && b.to === null
          ? T('Mọi lần thử như nhau', 'Every run the same', '每次结果相同')
          : b.from === null
            ? T(`Dưới ${format(b.to!)}`, `Below ${format(b.to!)}`, `低于${format(b.to!)}`)
            : b.to === null
              ? T(`Từ ${format(b.from)} trở lên`, `${format(b.from)} or more`, `${format(b.from)}及以上`)
              : T(`${format(b.from)} đến ${format(b.to)}`, `${format(b.from)} to ${format(b.to)}`, `${format(b.from)}至${format(b.to)}`),
      pct: b.pct,
      loss: isLoss(b),
    }));

export const swingTable = (items: Swing[], labels: Record<string, [name: string, low: string, high: string]>, format: (n: number) => string): Block => ({
  kind: 'table',
  head: [T('Yếu tố', 'Factor', '因素'), T('Khi ở mức thấp nhất', 'At its lowest', '处于最低时'), T('Khi ở mức cao nhất', 'At its highest', '处于最高时')],
  rows: swings(items).map((s) => {
    const [name, low, high] = labels[s.key];
    return [name, `${format(s.atLow)} (${low})`, `${format(s.atHigh)} (${high})`];
  }),
});

export const ends = (s: Spread): [string, string] => [signedPct(-s.down), signedPct(s.up)];

const originOf = (r: InputRow): string =>
  r.edited === undefined ? T('Theo trang này', 'From this page', '来自本页') : r.edited ? T('Bạn nhập', 'Entered by you', '您输入') : T('Số mẫu', 'Sample figure', '参考数据');
const settingText = (s: Setting): string =>
  s.kind === 'number'
    ? `${s.value}${s.unit}`
    : s.mode === 'relative'
      ? T(`thấp hơn tới ${s.down}%, cao hơn tới ${s.up}%`, `up to ${s.down}% lower, up to ${s.up}% higher`, `最多低${s.down}%，最多高${s.up}%`)
      : T(`thấp hơn tới ${s.down} điểm %, cao hơn tới ${s.up} điểm %`, `up to ${s.down} points lower, up to ${s.up} points higher`, `最多低${s.down}个百分点，最多高${s.up}个百分点`);

export const inputParts = (inputs: InputRow[], settings: Setting[]): Part => ({
  title: T('Số liệu và giả định đã dùng', 'Figures and assumptions used', '所用数据与假设'),
  blocks: [
    { kind: 'table', head: [T('Số liệu', 'Figure', '数据'), T('Giá trị', 'Value', '数值'), T('Lấy từ đâu', 'Origin', '来源')], rows: inputs.map((r) => [r.label, r.value, originOf(r)]) },
    { kind: 'table', head: [T('Giả định', 'Assumption', '假设'), T('Mức dùng', 'Setting', '取值'), T('Vì sao', 'Why', '依据')], rows: settings.map((s) => [s.label, settingText(s), s.why]) },
    ...(inputs.some((r) => r.edited === false)
      ? [{ kind: 'text' as const, text: T('Báo cáo có dùng số mẫu của trang. Thay bằng số của vườn mình thì kết quả mới sát với bạn.', 'This report uses some sample figures. Replace them with your own for a result that fits your farm.', '本报告使用了部分参考数据。换成您自己的数字，结果才更贴合实际。') }]
      : []),
  ],
});

const METHOD = (): Source => ({
  name: T('Lien, Agricultural Systems, 2003: lập ngân sách trang trại có tính tới bất định', 'Lien, Agricultural Systems, 2003: whole-farm stochastic budgeting', 'Lien，Agricultural Systems，2003年：考虑不确定性的农场预算'),
  url: 'https://ideas.repec.org/a/eee/agisys/v76y2003i2p399-413.html',
});

export const methodPart = (how: string[], limits: string[], sources: Source[] = []): Part => ({
  title: T('Cách tính và giới hạn', 'Method and limits', '计算方法与局限'),
  blocks: [
    { kind: 'list', items: how },
    { kind: 'text', text: T('Báo cáo này không biết:', 'What this report cannot tell you:', '本报告无法说明：') },
    { kind: 'list', items: limits },
    { kind: 'text', text: T('Nguồn tham khảo:', 'Sources:', '参考来源：') },
    { kind: 'sources', items: [METHOD(), ...sources.filter((s, i) => sources.findIndex((x) => x.url === s.url) === i)] },
  ],
});

export const runsText = (n = RUNS): string => {
  const c = n.toLocaleString(tx({ vi: 'vi-VN', en: 'en-US', zh: 'en-US' }));
  return T(
    `Máy thử ${c} lần. Mỗi lần chọn ngẫu nhiên một mức cho từng yếu tố trong khoảng đã ghi ở trên, mức gần con số đang nhập hay gặp hơn mức ở hai đầu.`,
    `The calculation runs ${c} trials. Each one draws a random level for every factor within the ranges above, with levels near the entered figure more likely than the extremes.`,
    `共试算${c}次。每次在上述范围内为各因素随机取值，越接近所填数字越常见，两端较少见。`,
  );
};
export const sameResultText = (): string =>
  T('Cùng số liệu thì luôn ra cùng kết quả. Không dùng AI.', 'The same figures always give the same result. No AI is used.', '相同数据总得到相同结果。未使用 AI。');
export const levelText = (what = T('khả năng lỗ', 'the chance of a loss', '亏损可能性')): string =>
  T(
    `Trang xếp rủi ro theo ${what}: chưa tới ${LOW_RISK}% là thấp, từ ${LOW_RISK} đến ${HIGH_RISK}% là vừa, hơn ${HIGH_RISK}% là cao. Đây là mức trang tự đặt cho dễ đọc.`,
    `We call the risk low when ${what} is under ${LOW_RISK}%, medium from ${LOW_RISK} to ${HIGH_RISK}% and high above ${HIGH_RISK}%. These limits are our own, set for easy reading.`,
    `${what}低于${LOW_RISK}%称为风险低，${LOW_RISK}%至${HIGH_RISK}%为中等，高于${HIGH_RISK}%为高。该标准由本站设定，便于阅读。`,
  );
export const rangeLimit = (): string =>
  T('Kết quả đúng tới đâu tùy vào các khoảng dao động. Khoảng đặt hẹp quá thì rủi ro trông thấp hơn thật.', 'The result is only as good as the ranges. Ranges set too narrow make the risk look smaller than it is.', '结果的可靠程度取决于波动范围。范围过窄会低估风险。');
export const longCycle = (): string =>
  T('Chu kỳ giá nhiều năm. Giá đi xuống vài năm liền có thể thấp hơn hẳn mức thay đổi trong một năm.', 'Price cycles that last for years. A slump of several years can go far below a one-year change.', '持续多年的价格周期。连续几年下跌可能远低于一年内的变化幅度。');
/** Lãi lỗ nằm giữa câu: "lãi 5 triệu đồng", "a profit of 5 million VND" */
export const said = (n: number): string => T(lowerFirst(outcome(n)), `${n >= 0 ? 'a profit' : 'a loss'} of ${money(n)}`, outcome(n));
export const reserveText = (n: number): string => (n < 50_000 ? T('0 đồng', '0 VND', '0越南盾') : money(n));
/** "cứ 100 lần thử thì khoảng 23 lần lỗ", không viết "0 lần" khi chỉ là rất ít */
export const lossCount = (p: number): string => {
  const n = Math.round(p);
  if (n < 1) return T('gần như không lần thử nào bị lỗ', 'almost no trial loses money', '几乎没有试算出现亏损');
  if (n > 99) return T('gần như lần thử nào cũng lỗ', 'almost every trial loses money', '几乎每次试算都亏损');
  return T(`cứ 100 lần thử thì khoảng ${n} lần lỗ`, `about ${n} in 100 trials lose money`, `每100次试算约有${n}次亏损`);
};
export const notForecast = (): string =>
  T('Giá và thời tiết thật của vụ tới. Đây là phép thử theo giả định, không phải dự báo.', 'The real price and weather next season. This tests assumptions and is not a forecast.', '下一季的真实价格和天气。这是基于假设的测试，并非预测。');

export const outcomeFigures = (s: Summary, format: (n: number) => string): { label: string; value: string }[] => [
  { label: T('Khả năng lỗ', 'Chance of a loss', '亏损可能性'), value: chance(s.lossPct) },
  { label: T('Kết quả ở giữa', 'Middle result', '中间结果'), value: format(s.p50) },
  { label: T('1 trong 10 lần xấu hơn mức này', '1 in 10 trials is worse than', '十次中有一次比这更差'), value: format(s.p10) },
  { label: T('1 trong 10 lần tốt hơn mức này', '1 in 10 trials is better than', '十次中有一次比这更好'), value: format(s.p90) },
];
