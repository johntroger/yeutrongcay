/** Đường dẫn và tên các trang Thị Trường. Để riêng vì menu tải ở mọi trang */
import type { L10n } from './cropCalendar.ts';

const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });

export const MARKET_PATHS = {
  prices: '/thi-truong',
  world: '/thi-truong/gia-the-gioi',
  fertilizer: '/thi-truong/gia-phan-bon',
  oversupply: '/thi-truong/canh-bao-du-cung',
} as const;
export const MARKET_TABS: Record<keyof typeof MARKET_PATHS, L10n> = {
  prices: t('Giá nông sản hôm nay', 'Farm prices today', '今日农产品价格'),
  world: t('Giá thế giới', 'World prices', '国际价格'),
  fertilizer: t('Giá phân bón', 'Fertilizer prices', '化肥价格'),
  oversupply: t('Cảnh báo dư cung', 'Oversupply warnings', '供过于求预警'),
};
