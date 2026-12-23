/** Phép tính trên giá nông sản đã công bố. Không dự báo, chỉ so sánh các bản tin với nhau */

export type PriceRange = [lo: number, hi: number];

export interface MarketDay {
  date: string;
  path: string;
  prices: Record<string, PriceRange>;
}

export interface MarketData {
  source: string;
  checkedAt?: string | null;
  days: MarketDay[];
}

export interface PricePoint {
  date: string;
  path: string;
  lo: number;
  hi: number;
  mid: number;
}

export interface PriceChange {
  from: PricePoint;
  diff: number;
  pct: number;
}

export interface PriceSummary {
  latest: PricePoint;
  /** So với bản tin liền trước có giá này */
  previous: PriceChange | null;
  /** So với bản tin gần nhất cách đây ít nhất 30 ngày, hoặc bản tin đầu tiên nếu chưa đủ 30 ngày */
  month: PriceChange | null;
  min: PricePoint;
  max: PricePoint;
  /** Bản tin đầu tiên của chuỗi ngày giá đứng yên tới nay */
  unchangedSince: PricePoint;
}

const DAY = 86_400_000;
export const daysApart = (a: string, b: string): number => Math.round((Date.parse(b) - Date.parse(a)) / DAY);

export function pointsOf(days: MarketDay[], key: string): PricePoint[] {
  return days
    .filter((d) => d.prices[key])
    .map((d) => {
      const [lo, hi] = d.prices[key];
      return { date: d.date, path: d.path, lo, hi, mid: (lo + hi) / 2 };
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}

const change = (from: PricePoint, to: PricePoint): PriceChange => ({ from, diff: to.mid - from.mid, pct: (to.mid / from.mid - 1) * 100 });

export function summarize(points: PricePoint[]): PriceSummary | null {
  const latest: PricePoint | undefined = points[points.length - 1];
  if (!latest) return null;
  const before = points.slice(0, -1);
  const old = before.filter((p) => daysApart(p.date, latest.date) >= 30);
  const monthAgo: PricePoint | undefined = old[old.length - 1] ?? before[0];
  let i = points.length - 1;
  while (i > 0 && points[i - 1].lo === latest.lo && points[i - 1].hi === latest.hi) i--;
  return {
    latest,
    previous: before.length ? change(before[before.length - 1], latest) : null,
    month: monthAgo ? change(monthAgo, latest) : null,
    min: points.reduce((m, p) => (p.mid < m.mid ? p : m)),
    max: points.reduce((m, p) => (p.mid > m.mid ? p : m)),
    unchangedSince: points[i],
  };
}

export type Trend = 'falling' | 'steady' | 'rising';
/** Ngưỡng do ban biên tập đặt: lệch từ 10% trong khoảng một tháng mới coi là đang giảm hoặc tăng */
export const TREND_PCT = 10;
export const trendOf = (s: PriceSummary): Trend => {
  const pct = s.month?.pct ?? 0;
  return pct <= -TREND_PCT ? 'falling' : pct >= TREND_PCT ? 'rising' : 'steady';
};

/** Các mốc tròn cho trục giá */
export function niceTicks(min: number, max: number, count = 4): number[] {
  const span = max - min || max * 0.1 || 1;
  const raw = span / count;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => s >= raw) ?? raw;
  const start = Math.floor(min / step) * step;
  const ticks: number[] = [];
  for (let v = start; ; v += step) {
    ticks.push(v);
    if (v >= max) return ticks;
  }
}

export type RiskLevel = 'low' | 'medium' | 'high';
export const riskLevel = (yes: number): RiskLevel => (yes >= 5 ? 'high' : yes >= 3 ? 'medium' : 'low');

export function isMarketData(v: unknown): v is MarketData {
  const days = (v as MarketData | null)?.days;
  return Array.isArray(days) && days.length > 0 && days.every((d) => typeof d?.date === 'string' && typeof d.path === 'string' && !!d.prices);
}
