/** Lãi lỗ khi thời tiết làm giảm sản lượng. Giả định chi phí đã bỏ ra không thu lại được */
import { profitAt } from './breakEven.ts';

/** Giá phải tăng bao nhiêu % để doanh thu bằng năm bình thường khi mất lossPct sản lượng. null: mất trắng, giá nào cũng không bù được */
export const priceRiseToCover = (lossPct: number): number | null => (lossPct >= 100 ? null : (100 / (100 - lossPct) - 1) * 100);

/** Lãi bình quân mỗi năm khi cứ 10 năm có badYears năm mất lossPct sản lượng, giá giữ nguyên */
export const averageProfit = (cost: number, kg: number, price: number, badYears: number, lossPct: number): number =>
  profitAt(cost, kg, price, (-lossPct * badYears) / 10, 0);

export const BAD_YEAR_STEPS = [1, 2, 3, 5] as const;
export const LOSS_STEPS = [10, 20, 30, 50, 80] as const;
