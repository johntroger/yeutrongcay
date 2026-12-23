/** Phép tính hòa vốn cho một vụ. Giả định chi phí không đổi khi sản lượng hoặc giá thay đổi */
import { summarize, type MarketDay, type PriceSummary } from '../market/priceEngine.ts';

export interface BreakEven {
  /** Đồng mỗi kg */
  price: number;
  profit: number;
  /** Lãi trên chi phí, % */
  returnPct: number;
  /** Giá hoặc sản lượng có thể giảm bao nhiêu % trước khi lỗ. Số âm: đang lỗ, giá phải tăng chừng đó so với hiện tại */
  cushionPct: number;
}

export function breakEven(cost: number, kg: number, price: number): BreakEven | null {
  if (!(cost > 0 && kg > 0 && price > 0)) return null;
  const be = cost / kg;
  const profit = kg * price - cost;
  return { price: be, profit, returnPct: (profit / cost) * 100, cushionPct: (1 - be / price) * 100 };
}

export const STEPS = [-40, -20, 0, 20, 40] as const;

/** Lãi lỗ khi sản lượng (hàng) và giá (cột) thay đổi theo % */
export const profitAt = (cost: number, kg: number, price: number, yieldPct: number, pricePct: number): number =>
  kg * (1 + yieldPct / 100) * price * (1 + pricePct / 100) - cost;

export type Tone = 'loss-strong' | 'loss' | 'even' | 'gain' | 'gain-strong';
export function toneOf(profit: number, cost: number): Tone {
  const r = profit / cost;
  if (r < -0.25) return 'loss-strong';
  if (r < -0.05) return 'loss';
  if (r <= 0.05) return 'even';
  return r <= 0.5 ? 'gain' : 'gain-strong';
}

/** Giá trung bình của nhiều dòng giá, chỉ lấy ngày có đủ mọi dòng */
export function averageSummary(days: MarketDay[], keys: string[]): PriceSummary | null {
  if (!keys.length) return null;
  const points = days
    .filter((d) => keys.every((k) => d.prices[k]))
    .map((d) => {
      const mids = keys.map((k) => (d.prices[k][0] + d.prices[k][1]) / 2);
      const mid = mids.reduce((a, b) => a + b, 0) / mids.length;
      return { date: d.date, path: d.path, lo: mid, hi: mid, mid };
    })
    .sort((a, b) => a.date.localeCompare(b.date));
  return summarize(points);
}
