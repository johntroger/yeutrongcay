/** Phép tính trồng nhiều cây và rải vụ */
import { profitAt } from './breakEven.ts';

/** Số của một cây, tính cho 1 ha */
export interface CropPlan {
  cost: number;
  kg: number;
  price: number;
}

/** Lãi trên 1 ha khi dành shareB phần trăm đất cho cây thứ hai */
export const mixProfit = (a: CropPlan, b: CropPlan, shareB: number, dropA: number, dropB: number): number =>
  profitAt(a.cost, a.kg, a.price, 0, -dropA) * (1 - shareB / 100) + profitAt(b.cost, b.kg, b.price, 0, -dropB) * (shareB / 100);

/** Doanh thu tăng thêm (+) hoặc hụt đi (-) khi để sharePct sản lượng sang trái vụ và mất failPct phần đó, so với bán hết chính vụ */
export const staggerGain = (kg: number, mainPrice: number, offPrice: number, sharePct: number, failPct: number): number =>
  ((kg * sharePct) / 100) * (offPrice * (1 - failPct / 100) - mainPrice);

/** Phần trái vụ mất tới bao nhiêu % thì hết lợi thế về giá, chưa kể chi phí thêm. 0: giá trái vụ không cao hơn */
export const failLimit = (mainPrice: number, offPrice: number): number => (offPrice > mainPrice ? (1 - mainPrice / offPrice) * 100 : 0);

export const STAGGER_SHARES = [20, 30, 50, 100] as const;
export const FAIL_STEPS = [0, 20, 40, 60, 80] as const;
