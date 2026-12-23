/** Đường dẫn và tên các trang Mô Phỏng. Để riêng vì menu tải ở mọi trang */
import type { L10n } from './cropCalendar.ts';

const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });

export const SIM_ROOT = t('Mô Phỏng', 'Simulator', '模拟');
export const SIM_PATHS = {
  breakeven: '/mo-phong',
  supply: '/mo-phong/cung-cau-gia',
  weather: '/mo-phong/thoi-tiet-nang-suat',
  insurance: '/mo-phong/bao-hiem-nong-nghiep',
  diversify: '/mo-phong/da-dang-hoa-rai-vu',
} as const;
export const SIM_TABS: Record<keyof typeof SIM_PATHS, L10n> = {
  breakeven: t('Chi phí và hòa vốn', 'Costs and break-even', '成本与保本'),
  supply: t('Cung cầu và giá', 'Supply, demand and price', '供需与价格'),
  weather: t('Thời tiết và năng suất', 'Weather and yield', '天气与产量'),
  insurance: t('Bảo hiểm nông nghiệp', 'Crop insurance', '农业保险'),
  diversify: t('Đa dạng hóa và rải vụ', 'Diversify and spread', '多样种植与错峰'),
};
