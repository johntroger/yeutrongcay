/** Khuôn báo cáo và những phần lời dùng chung cho các trang Mô Phỏng và Thị Trường */
import { tx } from '../../../utils/localeUtils.ts';
import { money, num, outcome, signedPct } from '../../../features/simulation/format.ts';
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
  /** Được để 0, nghĩa là không nhập */
  optional?: boolean;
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
  /** Có chữ: chưa đủ số để tính, và cần nhập gì. Dạng hàm khi còn tùy các ô ở phần báo cáo */
  missing: string | null | ((settings: Setting[]) => string | null);
  /** Lời riêng của trang, bỏ trống thì dùng lời của trang mô phỏng */
  text?: { about: string; askTitle: string; askIntro: string; footer: string };
  /** Ô chọn loại cây hay loại phân cho báo cáo */
  picker?: { label: string; value: string; options: { value: string; label: string }[]; onPick: (value: string) => void };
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
    ? s.optional && !s.value
      ? T('Không nhập', 'Not entered', '未填写')
      : `${num(s.value)}${/^[%]?$/.test(s.unit) ? '' : ' '}${s.unit}`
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

export const missingOf = (spec: AlgoSpec, settings: Setting[]): string | null => (typeof spec.missing === 'function' ? spec.missing(settings) : spec.missing);

const METHOD = (): Source => ({
  name: T('Lien, Agricultural Systems, 2003: lập ngân sách trang trại có tính tới bất định', 'Lien, Agricultural Systems, 2003: whole-farm stochastic budgeting', 'Lien，Agricultural Systems，2003年：考虑不确定性的农场预算'),
  url: 'https://ideas.repec.org/a/eee/agisys/v76y2003i2p399-413.html',
});

export const methodPart = (how: string[], limits: string[], sources: Source[] = [], method: Source[] = [METHOD()]): Part => ({
  title: T('Cách tính và giới hạn', 'Method and limits', '计算方法与局限'),
  blocks: [
    { kind: 'list', items: how },
    { kind: 'text', text: T('Báo cáo này không biết:', 'What this report cannot tell you:', '本报告无法说明：') },
    { kind: 'list', items: limits },
    { kind: 'text', text: T('Nguồn tham khảo:', 'Sources:', '参考来源：') },
    { kind: 'sources', items: [...method, ...sources.filter((s, i) => sources.findIndex((x) => x.url === s.url) === i)] },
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

/** Phần dùng chung của bốn trang Thị Trường */
export const marketText = (about: string, askTitle: string): NonNullable<AlgoSpec['text']> => ({
  about: `${about} ${T('Miễn phí, không cần đăng nhập hay API Key.', 'Free, with no sign-in or API key.', '免费，无需登录或 API Key。')}`,
  askTitle,
  askIntro: T('Báo cáo dùng giá đang có trên trang này cùng các con số dưới đây. Sửa lại cho đúng với bạn.', 'The report uses the prices on this page along with the figures below. Change them to match your case.', '报告使用本页价格和以下数字，请按您的实际情况修改。'),
  footer: T(
    'Báo cáo thống kê giá đã công bố và thử theo giả định. Đây không phải dự báo giá hay lời khuyên đầu tư. Hãy hỏi giá thật ở nơi mua bán gần bạn trước khi quyết định.',
    'This report summarizes published prices and tests assumptions. It is not a price forecast or investment advice. Ask for real quotes near you before you decide.',
    '本报告统计已公布的价格并按假设测试，不是价格预测或投资建议。做决定前请向附近商家询问实际价格。',
  ),
});
export const HISTORY_METHOD = (): Source => ({
  name: T('Manfredo và Leuthold, Review of Agricultural Economics, 1999: đo rủi ro giá trong nông nghiệp', 'Manfredo and Leuthold, Review of Agricultural Economics, 1999: measuring price risk in agriculture', 'Manfredo 与 Leuthold，Review of Agricultural Economics，1999年：农业价格风险度量'),
  url: 'https://econpapers.repec.org/RePEc:oup:revage:v:21:y:1999:i:1:p:99-111.',
});
export const NO_CHANGE_METHOD = (): Source => ({
  name: T('Warr, Agricultural Economics, 1990: dự báo giá hàng hóa của Ngân hàng Thế giới chưa hơn cách coi giá giữ nguyên', 'Warr, Agricultural Economics, 1990: World Bank commodity price projections did no better than assuming no change', 'Warr，Agricultural Economics，1990年：世界银行大宗商品价格预测并不优于“价格不变”的假设'),
  url: 'https://ageconsearch.umn.edu/record/172567/files/agec1990v004i003-004a011.pdf',
});
export const LEVEL_RANK: Record<Level, number> = { good: 0, watch: 1, bad: 2 };
export const ownWhy = (): string => T('Trang tự đặt. Hãy sửa theo trường hợp của bạn.', 'Set by us. Change it to match your case.', '由本站设定，请按您的情况修改。');
export const optionalWhy = (): string => T('Không bắt buộc. Để 0 nếu chưa biết.', 'Optional. Leave at 0 if you do not know.', '选填，不清楚可填0。');
/** Tăng 12%, giảm 5%, gần như không đổi */
export const moved = (pct: number): string => {
  const n = Math.round(Math.abs(pct));
  if (n === 0) return T('gần như không đổi', 'almost unchanged', '几乎不变');
  return pct > 0 ? T(`tăng ${n}%`, `up ${n}%`, `上涨${n}%`) : T(`giảm ${n}%`, `down ${n}%`, `下跌${n}%`);
};
