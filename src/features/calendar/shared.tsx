import React from 'react';
import { Carrot, Cherry, Flower2, Leaf, Sprout, type LucideIcon } from 'lucide-react';
import type { CropGroup, L10n } from '../../data/cropCalendar.ts';
import { tx } from '../../utils/localeUtils.ts';

export const L = (v: L10n): string => tx(v);

export const GROUP_ICONS: Record<CropGroup, LucideIcon> = {
  leaf: Leaf,
  herb: Sprout,
  fruit: Cherry,
  root: Carrot,
  flower: Flower2,
};

export const CARD = 'rounded-3xl bg-white dark:bg-charcoal-800 border border-forest-100 dark:border-white/10';
export const FOCUS =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-herbal-600 dark:focus-visible:outline-herbal-500';
export const BTN_PRIMARY = `inline-flex items-center justify-center gap-2 rounded-xl px-4 min-h-[44px] text-sm font-bold bg-forest-900 text-white hover:bg-forest-800 dark:bg-herbal-700 dark:hover:bg-herbal-600 transition-colors ${FOCUS}`;
export const BTN_SECONDARY = `inline-flex items-center justify-center gap-2 rounded-xl px-4 min-h-[44px] text-sm font-bold border border-forest-900/20 text-forest-900 hover:bg-forest-50 dark:border-white/20 dark:text-cream-100 dark:hover:bg-white/5 transition-colors ${FOCUS}`;
export const MUTED = 'text-gray-600 dark:text-gray-400';

/** 24/12 hoặc 24/12/2026. Tiếng Anh viết tên tháng để không nhầm ngày với tháng */
export function formatDate(d: Date, withYear = false): string {
  const day = d.getDate();
  const month = d.getMonth() + 1;
  const year = d.getFullYear();
  const en = `${day} ${d.toLocaleString('en-GB', { month: 'short' })}`;
  return tx({
    vi: withYear ? `${day}/${month}/${year}` : `${day}/${month}`,
    en: withYear ? `${en} ${year}` : en,
    zh: withYear ? `${year}年${month}月${day}日` : `${month}月${day}日`,
  });
}

export const formatRange = (a: Date, b: Date): string =>
  a.getTime() === b.getTime() ? formatDate(a) : tx({ vi: `${formatDate(a)} đến ${formatDate(b)}`, en: `${formatDate(a)} to ${formatDate(b)}`, zh: `${formatDate(a)}至${formatDate(b)}` });

export const toInputDate = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Đọc yyyy-mm-dd theo giờ địa phương. null nếu ô ngày đang trống hoặc gõ dở */
export function fromInputDate(v: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  if (!m || Number(m[1]) < 1900) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

export const Section: React.FC<{ id: string; title: string; intro?: React.ReactNode; aside?: React.ReactNode; children: React.ReactNode }> = ({
  id,
  title,
  intro,
  aside,
  children,
}) => (
  <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-40 space-y-5">
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl space-y-2">
        <h2 id={`${id}-title`} className="font-serif text-2xl sm:text-3xl font-bold text-forest-950 dark:text-cream-50 text-balance">
          {title}
        </h2>
        {intro && <p className={`text-base leading-relaxed ${MUTED}`}>{intro}</p>}
      </div>
      {aside}
    </div>
    {children}
  </section>
);

export function Segmented<T extends string>({ label, options, value, onChange }: { label: string; options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1 rounded-2xl bg-forest-50 dark:bg-charcoal-900 p-1 w-fit max-w-full">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
          className={`rounded-xl px-3.5 min-h-[40px] text-sm font-bold transition-colors ${FOCUS} ${
            o.value === value
              ? 'bg-forest-900 text-white dark:bg-herbal-700'
              : 'text-forest-900 hover:bg-white dark:text-cream-100 dark:hover:bg-white/10'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
