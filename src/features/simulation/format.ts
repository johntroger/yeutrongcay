/** Cách ghi số tiền và phần trăm, dùng chung cho trang mô phỏng và báo cáo */
import { tx } from '../../utils/localeUtils.ts';

const locale = (): string => tx({ vi: 'vi-VN', en: 'en-US', zh: 'en-US' });

/** 72.600 trong tiếng Việt, 72,600 trong tiếng Anh và tiếng Trung */
export const num = (n: number): string => Math.round(n).toLocaleString(locale());
export const perKg = (): string => tx({ vi: 'đ/kg', en: 'VND/kg', zh: '越南盾/公斤' });
export const signedPct = (n: number): string => `${n > 0 ? '+' : ''}${Math.round(n)}%`;

export const inMillions = (n: number): string => {
  const m = n / 1e6;
  return Math.abs(m).toLocaleString(locale(), { maximumFractionDigits: Math.abs(m) < 10 ? 1 : 0 });
};
export const money = (n: number): string => tx({ vi: `${inMillions(n)} triệu đồng`, en: `${inMillions(n)} million VND`, zh: `${inMillions(n)}百万越南盾` });
/** Luôn ghi chữ lãi hoặc lỗ, không chỉ dựa vào màu */
export const outcome = (n: number): string => (n >= 0 ? tx({ vi: `Lãi ${money(n)}`, en: `Profit ${money(n)}`, zh: `盈利${money(n)}` }) : tx({ vi: `Lỗ ${money(n)}`, en: `Loss ${money(n)}`, zh: `亏损${money(n)}` }));
export const signedMillions = (n: number): string => (inMillions(n) === '0' ? '0' : `${n > 0 ? '+' : '-'}${inMillions(n)}`);
