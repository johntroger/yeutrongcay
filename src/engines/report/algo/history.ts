/** Phần tính trên giá đã công bố, dùng cho báo cáo của các trang Thị Trường. Không dự báo, chỉ hỏi "đã từng xảy ra thế nào" */
import { daysApart, type PricePoint } from '../../market/priceEngine.ts';
import { RUNS, rng } from './core.ts';

/** Bản tin gần nhất cách mốc cuối ít nhất n ngày. null nếu chuỗi chưa đủ dài */
export function pointDaysAgo(points: PricePoint[], n: number): PricePoint | null {
  const last = points[points.length - 1];
  const old = points.filter((p) => daysApart(p.date, last.date) >= n);
  return old[old.length - 1] ?? null;
}

export interface Drawdown {
  from: PricePoint;
  to: PricePoint;
  /** Số âm, hoặc 0 nếu giá chưa từng giảm */
  pct: number;
}
/** Đợt giảm sâu nhất từ một đỉnh tới đáy sau đó */
export function worstDrawdown(points: PricePoint[]): Drawdown {
  let peak = points[0];
  let worst: Drawdown = { from: peak, to: peak, pct: 0 };
  for (const p of points) {
    if (p.mid > peak.mid) peak = p;
    const pct = (p.mid / peak.mid - 1) * 100;
    if (pct < worst.pct) worst = { from: peak, to: p, pct };
  }
  return worst;
}

/** % số mốc có giá thấp hơn giá mới nhất: 0 là thấp nhất, gần 100 là cao nhất */
export const positionPct = (points: PricePoint[]): number => {
  const last = points[points.length - 1].mid;
  return (points.filter((p) => p.mid < last).length / Math.max(1, points.length - 1)) * 100;
};

const monthIndex = (date: string): number => Number(date.slice(0, 4)) * 12 + Number(date.slice(5, 7));
/** Thay đổi % sau đúng h tháng, tính từ mọi tháng có thể. Tháng thiếu giá thì bỏ qua */
export function monthWindows(points: PricePoint[], h: number): { from: PricePoint; pct: number }[] {
  const at = new Map(points.map((p) => [monthIndex(p.date), p.mid]));
  return points.flatMap((from) => {
    const later = at.get(monthIndex(from.date) + h);
    return later === undefined ? [] : [{ from, pct: (later / from.mid - 1) * 100 }];
  });
}

/** Đủ dày để lấy mẫu lại: ít nhất 20 bản tin, trong đó giá đổi ít nhất 8 lần */
export const MIN_BULLETINS = 20;
export const MIN_MOVES = 8;
const RECENT = 250;
const BLOCK = 5;
const steps = (points: PricePoint[]): number[] => points.slice(1).map((p, i) => Math.log(p.mid / points[i].mid));
export const canResample = (points: PricePoint[]): boolean => points.length >= MIN_BULLETINS && steps(points.slice(-RECENT)).filter((r) => r !== 0).length >= MIN_MOVES;

/** none: giá không có hướng. keep: đà gần đây còn tiếp. flip: đà gần đây đảo chiều */
export type Drift = 'none' | 'keep' | 'flip';
/**
 * Giá sau n ngày, thử bằng cách ghép lại các đoạn 5 bản tin liền nhau đã có thật (block bootstrap).
 * Hướng đi chung của giai đoạn vừa qua được tách ra, nên mặc định không nghiêng về tăng hay giảm.
 */
export function resamplePrices(all: PricePoint[], days: number, drift: Drift = 'none'): number[] {
  const points = all.slice(-RECENT);
  const r = steps(points);
  const avg = r.reduce((a, b) => a + b, 0) / r.length;
  const shift = drift === 'none' ? -avg : drift === 'flip' ? -2 * avg : 0;
  const span = Math.max(1, daysApart(points[0].date, points[points.length - 1].date));
  const n = Math.max(1, Math.round((days * r.length) / span));
  const next = rng(20261224);
  const last = points[points.length - 1].mid;
  return Array.from({ length: RUNS }, () => {
    let sum = 0;
    for (let i = 0; i < n; ) {
      const start = Math.floor(next() * r.length);
      for (let j = 0; j < BLOCK && i < n; j++, i++) sum += r[(start + j) % r.length] + shift;
    }
    return last * Math.exp(sum);
  });
}

export interface FertilizerPlans {
  /** % giá trong nước thay đổi sau n tháng, trong từng giai đoạn đã có thật */
  changes: number[];
  /** Tổng tiền của ba cách mua, cùng thứ tự giai đoạn */
  now: number;
  split: number[];
  wait: number[];
}
/**
 * So ba cách mua phân trên mọi giai đoạn n tháng đã có thật.
 * mix: các loại phân đơn góp vào giá, tổng trọng số bằng 1. share: phần thay đổi của giá thế giới đi vào giá trong nước.
 */
export function fertilizerPlans(mix: { points: PricePoint[]; weight: number }[], total: number, months: number, share: number, holdPct: number): FertilizerPlans {
  const at = mix.map((m) => new Map(m.points.map((p) => [monthIndex(p.date), p.mid])));
  const starts = [...(at[0]?.keys() ?? [])];
  const paths = starts.flatMap((s) => {
    const path: number[] = [];
    for (let k = 0; k <= months; k++) {
      let f = 0;
      for (let i = 0; i < mix.length; i++) {
        const a = at[i].get(s);
        const b = at[i].get(s + k);
        if (a === undefined || b === undefined) return [];
        f += mix[i].weight * (b / a);
      }
      path.push(1 + share * (f - 1));
    }
    return [path];
  });
  return {
    changes: paths.map((p) => (p[months] - 1) * 100),
    // Mua hết hôm nay thì phân nằm kho trung bình nửa thời gian
    now: total * (1 + (holdPct / 100) * (months / 2)),
    split: paths.map((p) => (total * p.reduce((a, b) => a + b, 0)) / p.length),
    wait: paths.map((p) => total * p[months]),
  };
}
