import React, { useEffect, useRef } from 'react';
import { Bug, Droplets, Receipt, Scissors, ShoppingBasket, Sprout, X, Package, type LucideIcon } from 'lucide-react';
import type { GardenCareLog, GardenCareLogType, HarvestUnit } from '../../types/index.ts';
import type { UserGarden } from '../../types/index.ts';
import { cityLabel } from '../../engines/garden/gardenWeatherEngine.ts';
import { FOCUS, formatDate } from '../calendar/shared.tsx';
import { addDays, dayKey, daysBetween, keyToDate } from '../../utils/dayKey.ts';
import { tx } from '../../utils/localeUtils.ts';

export const CARE_UI: Record<GardenCareLogType, { icon: LucideIcon; tone: string; label: () => string; done: () => string }> = {
  water: {
    icon: Droplets,
    tone: 'text-sky-700 dark:text-sky-300',
    label: () => tx({ vi: 'Tưới nước', en: 'Water', zh: '浇水' }),
    done: () => tx({ vi: 'Đã tưới', en: 'Watered', zh: '已浇水' }),
  },
  fertilize: {
    icon: Package,
    tone: 'text-amber-700 dark:text-amber-300',
    label: () => tx({ vi: 'Bón phân', en: 'Feed', zh: '施肥' }),
    done: () => tx({ vi: 'Đã bón', en: 'Fed', zh: '已施肥' }),
  },
  prune: {
    icon: Scissors,
    tone: 'text-herbal-700 dark:text-herbal-500',
    label: () => tx({ vi: 'Tỉa cành, bấm ngọn', en: 'Prune', zh: '修剪摘心' }),
    done: () => tx({ vi: 'Đã tỉa', en: 'Pruned', zh: '已修剪' }),
  },
  pest: {
    icon: Bug,
    tone: 'text-terracotta-600 dark:text-terracotta-500',
    label: () => tx({ vi: 'Xử lý sâu bệnh', en: 'Pest or disease care', zh: '防治病虫' }),
    done: () => tx({ vi: 'Đã xử lý sâu bệnh', en: 'Treated', zh: '已防治' }),
  },
  repot: {
    icon: Sprout,
    tone: 'text-herbal-700 dark:text-herbal-500',
    label: () => tx({ vi: 'Thay chậu, thêm đất', en: 'Repot', zh: '换盆加土' }),
    done: () => tx({ vi: 'Đã thay chậu', en: 'Repotted', zh: '已换盆' }),
  },
  harvest: {
    icon: ShoppingBasket,
    tone: 'text-forest-700 dark:text-herbal-500',
    label: () => tx({ vi: 'Thu hoạch', en: 'Harvest', zh: '收获' }),
    done: () => tx({ vi: 'Đã thu hoạch', en: 'Harvested', zh: '已收获' }),
  },
  expense: {
    icon: Receipt,
    tone: 'text-terracotta-700 dark:text-terracotta-500',
    label: () => tx({ vi: 'Chi phí', en: 'Expense', zh: '支出' }),
    done: () => tx({ vi: 'Đã ghi chi phí', en: 'Expense saved', zh: '已记支出' }),
  },
};

export const unitLabel = (u: HarvestUnit | null | undefined): string =>
  u === 'piece'
    ? tx({ vi: 'quả', en: 'pcs', zh: '个' })
    : u === 'bunch'
    ? tx({ vi: 'bó', en: 'bunches', zh: '把' })
    : u || '';

export const formatNumber = (n: number): string => n.toLocaleString(tx({ vi: 'vi-VN', en: 'en-US', zh: 'zh-CN' }), { maximumFractionDigits: 3 });
export const formatVnd = (n: number): string => tx({ vi: `${formatNumber(n)} đ`, en: `${formatNumber(n)} VND`, zh: `${formatNumber(n)} 越南盾` });

/** "Hôm nay", "Hôm qua", "Ngày mai", còn lại là ngày tháng */
export function formatDay(key: string, withYear = false): string {
  const diff = daysBetween(dayKey(), key);
  if (diff === 0) return tx({ vi: 'Hôm nay', en: 'Today', zh: '今天' });
  if (diff === -1) return tx({ vi: 'Hôm qua', en: 'Yesterday', zh: '昨天' });
  if (diff === 1) return tx({ vi: 'Ngày mai', en: 'Tomorrow', zh: '明天' });
  return formatDate(keyToDate(key), withYear || key.slice(0, 4) !== dayKey().slice(0, 4));
}

export const weekday = (key: string): string =>
  tx({
    vi: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][keyToDate(key).getDay()],
    en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][keyToDate(key).getDay()],
    zh: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][keyToDate(key).getDay()],
  });

export function logSummary(log: GardenCareLog): string {
  const parts = [CARE_UI[log.care_type].done()];
  if (log.care_type === 'expense') parts[0] = CARE_UI.expense.label();
  if (log.amount) parts.push(`${formatNumber(log.amount)} ${unitLabel(log.unit)}`);
  if (log.value_vnd) parts.push(formatVnd(log.value_vnd));
  return parts.join(' · ');
}

export const GENERAL_NAME = (): string => tx({ vi: 'Cả vườn', en: 'Whole garden', zh: '整个花园' });

// Tên và mô tả máy chủ tự đặt khi tạo vườn, không phải chữ của người dùng
const DEFAULT_NAMES = ['Vườn Ban Công Ban Mai', 'Vườn Của Tôi'];
export const gardenTitle = (g: UserGarden | null): string =>
  !g?.garden_name || DEFAULT_NAMES.includes(g.garden_name) ? tx({ vi: 'Vườn Của Tôi', en: 'My Garden', zh: '我的花园' }) : g.garden_name;
export const gardenCity = (g: UserGarden | null): string => cityLabel(g?.city || 'TP. Hồ Chí Minh');

export const INPUT = `w-full min-h-[44px] rounded-xl border border-forest-900/20 dark:border-white/20 bg-white dark:bg-charcoal-900 px-3.5 text-base text-forest-950 dark:text-cream-50 ${FOCUS}`;
export const LABEL = 'block text-sm font-bold text-forest-950 dark:text-cream-50 mb-1.5';

/** Khung hộp thoại: Esc để đóng, giữ tiêu điểm bên trong, khóa cuộn trang nền */
export const ModalShell: React.FC<{ title: React.ReactNode; label: string; onClose: () => void; wide?: boolean; children: React.ReactNode }> = ({ title, label, onClose, wide, children }) => {
  const box = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    box.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      // Hai hộp thoại chồng nhau thì chỉ hộp trên cùng nhận phím
      if ([...document.querySelectorAll('[role="dialog"]')].pop() !== box.current) return;
      if (e.key === 'Escape') close.current();
      if (e.key !== 'Tab' || !box.current) return;
      const items = [...box.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select,textarea')].filter((el) => el.offsetParent);
      if (!items.length) return;
      const [first, last] = [items[0], items[items.length - 1]];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === box.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      before?.focus?.();
    };
  }, []);
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-forest-950/60 sm:p-4" onClick={onClose}>
      <div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${wide ? 'sm:max-w-3xl' : 'sm:max-w-lg'} max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white dark:bg-charcoal-800 border border-forest-100 dark:border-white/10 outline-none`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-forest-100 dark:border-white/10 bg-white dark:bg-charcoal-800 px-5 py-3">
          <h2 className="min-w-0 font-serif text-xl font-bold text-forest-950 dark:text-cream-50 truncate">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={tx({ vi: 'Đóng', en: 'Close', zh: '关闭' })}
            className={`shrink-0 grid h-11 w-11 place-items-center rounded-xl text-forest-900 hover:bg-forest-50 dark:text-cream-100 dark:hover:bg-white/10 ${FOCUS}`}
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
};

export const tomorrowKey = (): string => addDays(dayKey(), 1);
