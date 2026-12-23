/** Phép tính trên giá thế giới theo tháng và trên giá phân bón tham khảo */
import type { PriceChange, PricePoint } from './priceEngine.ts';

export interface WorldData {
  /** Ngày Ngân hàng Thế giới ghi trên bảng giá */
  updated: string;
  /** yyyy-mm, từ cũ tới mới, không thiếu tháng nào */
  months: string[];
  series: Record<string, (number | null)[]>;
}

export function isWorldData(v: unknown): v is WorldData {
  const d = v as WorldData | null;
  return !!d && typeof d.updated === 'string' && Array.isArray(d.months) && d.months.length > 12 && !!d.series && Object.values(d.series).every((s) => Array.isArray(s) && s.length === d.months.length);
}

export const worldPoints = (data: WorldData, key: string): PricePoint[] =>
  (data.series[key] ?? []).flatMap((v, i) => (v === null ? [] : [{ date: `${data.months[i]}-01`, path: '', lo: v, hi: v, mid: v }]));

/** So tháng mới nhất với đúng n tháng trước đó. null nếu tháng ấy không có giá */
export function monthsBack(points: PricePoint[], n: number): PriceChange | null {
  const latest: PricePoint | undefined = points[points.length - 1];
  if (!latest) return null;
  const [y, m] = latest.date.split('-').map(Number);
  const at = new Date(Date.UTC(y, m - 1 - n, 1)).toISOString().slice(0, 10);
  const from = points.find((p) => p.date === at);
  return from ? { from, diff: latest.mid - from.mid, pct: (latest.mid / from.mid - 1) * 100 } : null;
}

export type DealerVerdict = 'too-low' | 'low' | 'normal' | 'high';
/** Ngưỡng do ban biên tập đặt: thấp hơn mức thấp nhất từ 15% là đáng ngờ */
export const TOO_LOW_PCT = 15;

/** So giá đại lý báo với khoảng giá tham khảo, sau khi quy về cùng khối lượng bao. pct và diff tính từ đầu khoảng gần nhất, bằng 0 khi nằm trong khoảng */
export function compareQuote(quote: number, bagKg: number, ref: { lo: number; hi: number }, refKg = 50): { pct: number; diff: number; verdict: DealerVerdict } {
  const lo = (ref.lo / refKg) * bagKg;
  const hi = (ref.hi / refKg) * bagKg;
  if (quote >= lo && quote <= hi) return { pct: 0, diff: 0, verdict: 'normal' };
  const edge = quote > hi ? hi : lo;
  const pct = (quote / edge - 1) * 100;
  return { pct, diff: quote - edge, verdict: pct > 0 ? 'high' : pct > -TOO_LOW_PCT ? 'low' : 'too-low' };
}

export interface SinglePrices {
  /** đồng mỗi kg phân */
  urea: number;
  dap: number;
  kcl: number;
}

/** Tiền mua urê, DAP và kali để có cùng lượng đạm, lân, kali với một bao NPK */
export function blendCost([n, p, k]: [number, number, number], bagKg: number, price: SinglePrices): { urea: number; dap: number; kcl: number; cost: number } {
  const dap = ((p / 100) * bagKg) / 0.46;
  const urea = Math.max(0, (n / 100) * bagKg - dap * 0.18) / 0.46;
  const kcl = ((k / 100) * bagKg) / 0.6;
  return { urea, dap, kcl, cost: urea * price.urea + dap * price.dap + kcl * price.kcl };
}
