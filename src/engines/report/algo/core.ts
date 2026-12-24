/** Phần tính của báo cáo bằng thuật toán: thử hàng nghìn vụ giả định (Monte Carlo), không gọi mạng, không lưu gì */

export const RUNS = 10_000;
export const YEAR_RUNS = 4_000;
export const YEARS = 10;

/** Thấp hơn và cao hơn nhiều nhất so với con số đang nhập. Cả hai đều không âm */
export interface Spread {
  down: number;
  up: number;
}

/** Dãy số ngẫu nhiên cố định (mulberry32): cùng số liệu thì báo cáo luôn ra cùng kết quả */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Phân bố tam giác: hay gặp nhất ở giữa, hiếm dần về hai đầu */
export function triangular(u: number, low: number, mode: number, high: number): number {
  if (high <= low) return mode;
  const cut = (mode - low) / (high - low);
  return u < cut ? low + Math.sqrt(u * (high - low) * (mode - low)) : high - Math.sqrt((1 - u) * (high - low) * (high - mode));
}

/** Hệ số nhân: 1 là đúng con số đang nhập */
export const factor = (u: number, s: Spread): number => Math.max(0, 1 + triangular(u, -s.down, 0, s.up) / 100);
/** Cộng trừ điểm phần trăm quanh mức đang chọn, giữ trong khoảng cho phép */
export const around = (u: number, base: number, s: Spread, min: number, max: number): number => Math.min(max, Math.max(min, base + triangular(u, -s.down, 0, s.up)));

/** Chạy model n lần, mỗi lần nhận k số ngẫu nhiên. Mọi lần gọi dùng cùng dãy số nên so sánh hai phương án là công bằng */
export function simulate(n: number, k: number, model: (u: number[]) => number): number[] {
  const next = rng(20261224);
  const u = new Array<number>(k);
  const out = new Array<number>(n);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < k; j++) u[j] = next();
    out[i] = model(u);
  }
  return out;
}

export interface Summary {
  /** % số lần thử có kết quả âm */
  lossPct: number;
  p10: number;
  p50: number;
  p90: number;
  mean: number;
}

const quantileOf = (sorted: number[], q: number): number => {
  const at = (sorted.length - 1) * q;
  const i = Math.floor(at);
  return sorted[i] + ((sorted[i + 1] ?? sorted[i]) - sorted[i]) * (at - i);
};
const sort = (x: number[]): number[] => [...x].sort((a, b) => a - b);
export const quantile = (x: number[], q: number): number => quantileOf(sort(x), q);
export const mean = (x: number[]): number => x.reduce((a, b) => a + b, 0) / x.length;
export const sharePct = (x: number[], test: (v: number) => boolean): number => (x.filter(test).length / x.length) * 100;

export function summarizeRuns(x: number[]): Summary {
  const s = sort(x);
  return { lossPct: sharePct(x, (v) => v < 0), p10: quantileOf(s, 0.1), p50: quantileOf(s, 0.5), p90: quantileOf(s, 0.9), mean: mean(x) };
}

export interface Bin {
  /** null: không có mép dưới (ô đầu) */
  from: number | null;
  to: number | null;
  pct: number;
}

/** Chia kết quả thành khoảng 8 ô tròn số. anchor luôn là mép của một ô, để không ô nào nửa lãi nửa lỗ */
export function histogram(x: number[], anchor = 0): Bin[] {
  const s = sort(x);
  const [lo, hi] = [quantileOf(s, 0.02), quantileOf(s, 0.98)];
  if (!(hi - lo > Math.abs(hi) * 1e-9)) return [{ from: null, to: null, pct: 100 }];
  const raw = (hi - lo) / 7;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = ([1, 2, 2.5, 5, 10].find((m) => m * pow >= raw) ?? 10) * pow;
  const first = Math.floor((lo - anchor) / step) + 1;
  const last = Math.max(first, Math.ceil((hi - anchor) / step) - 1);
  const edges: number[] = [];
  for (let i = first; i <= last; i++) edges.push(anchor + i * step);
  const bins: Bin[] = [];
  for (let i = 0; i <= edges.length; i++) {
    const from = i ? edges[i - 1] : null;
    const to = i < edges.length ? edges[i] : null;
    bins.push({ from, to, pct: sharePct(x, (v) => (from === null || v >= from) && (to === null || v < to)) });
  }
  return bins;
}

export interface Swing {
  key: string;
  atLow: number;
  atHigh: number;
}
/** Đổi từng yếu tố tới hai đầu, các yếu tố khác giữ nguyên. Yếu tố làm kết quả đổi nhiều nhất đứng trước */
export const swings = (items: Swing[]): Swing[] => [...items].sort((a, b) => Math.abs(b.atHigh - b.atLow) - Math.abs(a.atHigh - a.atLow));

/** Quỹ cần có từ đầu để 9 trên 10 lần thử không bị âm tiền ở bất kỳ năm nào */
export const reserveFor = (lowestBalances: number[]): number => Math.max(0, -quantile(lowestBalances, 0.1));

/** Mười năm liền. year(u) trả lãi lỗ một năm từ k số ngẫu nhiên */
export function simulateYears(k: number, year: (u: number[]) => number): { totals: number[]; lowest: number[]; lossYears: number[] } {
  const lowest: number[] = [];
  const lossYears: number[] = [];
  const totals = simulate(YEAR_RUNS, k * YEARS, (u) => {
    let sum = 0;
    let low = 0;
    let losses = 0;
    for (let y = 0; y < YEARS; y++) {
      const p = year(u.slice(y * k, (y + 1) * k));
      sum += p;
      if (p < 0) losses++;
      if (sum < low) low = sum;
    }
    lowest.push(low);
    lossYears.push(losses);
    return sum;
  });
  return { totals, lowest, lossYears };
}

export const LOW_RISK = 10;
export const HIGH_RISK = 30;
export type Level = 'good' | 'watch' | 'bad';
/** Ngưỡng do trang đặt ra để dễ đọc, có ghi rõ trong báo cáo */
export function levelOf(lossPct: number): Level {
  // Xếp theo số đã làm tròn, đúng với con số người đọc thấy
  const p = Math.round(lossPct);
  return p < LOW_RISK ? 'good' : p <= HIGH_RISK ? 'watch' : 'bad';
}
