import React from 'react';
import { FOCUS, MUTED } from '../calendar/shared.tsx';
import { num } from './shared.tsx';

export const INPUT = `min-h-[48px] w-full rounded-xl border border-forest-900/20 bg-white px-3 text-base font-normal text-forest-950 dark:border-white/20 dark:bg-charcoal-900 dark:text-cream-50 ${FOCUS}`;
export const LABEL = 'flex flex-col gap-1.5 text-sm font-bold text-forest-950 dark:text-cream-50';

/** Chỉ giữ chữ số, hiện dấu ngăn hàng nghìn để dễ đọc */
export const NumberInput: React.FC<{ label: string; value: number; onChange: (n: number) => void; hint?: string; placeholder?: string; digits?: number }> = ({
  label,
  value,
  onChange,
  hint,
  placeholder,
  digits = 8,
}) => (
  <label className={LABEL}>
    <span>
      {label}
      {hint && <span className={`font-normal ${MUTED}`}> ({hint})</span>}
    </span>
    <input inputMode="numeric" autoComplete="off" placeholder={placeholder} value={value ? num(value) : ''} onChange={(e) => onChange(Number(e.target.value.replace(/\D/g, '').slice(0, digits)))} className={INPUT} />
  </label>
);
