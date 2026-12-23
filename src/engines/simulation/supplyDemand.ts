/** Giá thay đổi theo cung và cầu với độ co giãn không đổi: P = P0 x (cung / cầu) ^ -mức nhạy */

/** Mức nhạy = % giá giảm khi cung tăng nhẹ 1%, nghịch đảo của độ co giãn cầu theo giá */
export const SENSITIVITY = { low: 0.5, medium: 1, high: 1.7 } as const;
export type SensitivityId = keyof typeof SENSITIVITY;

export function futurePrice(price: number, supplyPct: number, demandPct: number, sensitivity: number): number {
  const supply = Math.max(0.01, 1 + supplyPct / 100);
  const demand = Math.max(0.01, 1 + demandPct / 100);
  return price * (supply / demand) ** -sensitivity;
}

/** Nguồn cung tăng tối đa bao nhiêu % thì giá về đúng mức hòa vốn, khi sức mua thay đổi demandPct */
export const supplyLimitPct = (price: number, breakEven: number, demandPct: number, sensitivity: number): number =>
  ((price / breakEven) ** (1 / sensitivity) * (1 + demandPct / 100) - 1) * 100;

export const SUPPLY_STEPS = [-20, 0, 20, 50, 100] as const;
export const DEMAND_STEPS = [-30, 0, 30, 60] as const;
