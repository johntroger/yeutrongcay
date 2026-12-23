/** Phép tính bảo hiểm nông nghiệp. Tiền phí và tiền bồi thường tính cho cùng một diện tích */

/** Phí người trồng tự trả sau khi Nhà nước hỗ trợ */
export const netPremium = (premium: number, supportPct: number): number => premium * (1 - supportPct / 100);

/** Tiền nhận được khi hợp đồng trả sharePct của số tiền bảo hiểm */
export const payoutOf = (sumInsured: number, sharePct: number): number => (sumInsured * sharePct) / 100;

/** Lấy tiền bồi thường trừ tiền phí sau 10 năm, trong đó có badYears năm được bồi thường */
export const tenYearBalance = (net: number, payout: number, badYears: number): number => payout * badYears - net * 10;

/** Trong 10 năm cần ít nhất bao nhiêu năm được bồi thường để lấy lại đủ phí. null: không bao giờ */
export const paidYearsNeeded = (net: number, payout: number): number | null => {
  if (net <= 0) return 0;
  const years = payout > 0 ? Math.ceil((net * 10) / payout) : Infinity;
  return years <= 10 ? years : null;
};

/** Mức hỗ trợ phí tối đa theo Nghị định 346/2026/NĐ-CP */
export const SUPPORT_STEPS = [0, 30, 50, 95] as const;
