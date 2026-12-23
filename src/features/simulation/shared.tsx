import React from 'react';
import type { Tone } from '../../engines/simulation/breakEven.ts';
import type { SimSource } from '../../data/breakEvenContent.ts';
import { ExtLink } from '../market/shared.tsx';
import { CARD, L, MUTED } from '../calendar/shared.tsx';
import { tx } from '../../utils/localeUtils.ts';

export const INK = 'text-forest-950 dark:text-cream-50';
export const signedPct = (n: number): string => `${n > 0 ? '+' : ''}${Math.round(n)}%`;

export const inMillions = (n: number): string => {
  const m = n / 1e6;
  return Math.abs(m).toLocaleString(tx({ vi: 'vi-VN', en: 'en-US', zh: 'en-US' }), { maximumFractionDigits: Math.abs(m) < 10 ? 1 : 0 });
};
export const money = (n: number): string => tx({ vi: `${inMillions(n)} triệu đồng`, en: `${inMillions(n)} million VND`, zh: `${inMillions(n)}百万越南盾` });
/** Luôn ghi chữ lãi hoặc lỗ, không chỉ dựa vào màu */
export const outcome = (n: number): string => (n >= 0 ? tx({ vi: `Lãi ${money(n)}`, en: `Profit ${money(n)}`, zh: `盈利${money(n)}` }) : tx({ vi: `Lỗ ${money(n)}`, en: `Loss ${money(n)}`, zh: `亏损${money(n)}` }));
export const signedMillions = (n: number): string => (inMillions(n) === '0' ? '0' : `${n > 0 ? '+' : '-'}${inMillions(n)}`);

const TONE: Record<Tone, string> = {
  'loss-strong': 'bg-terracotta-500/50 dark:bg-terracotta-600/70',
  loss: 'bg-terracotta-500/20 dark:bg-terracotta-600/30',
  even: 'bg-cream-300 dark:bg-white/10',
  gain: 'bg-herbal-600/20 dark:bg-herbal-600/30',
  'gain-strong': 'bg-herbal-600/45 dark:bg-herbal-700/80',
};

interface Head {
  key: number;
  label: string;
  sub?: string;
}

/** Bảng hai chiều có màu. Con số luôn hiện trong ô, màu chỉ hỗ trợ */
export const HeatTable: React.FC<{
  caption: string;
  corner: string;
  cols: Head[];
  rows: Head[];
  cell: (row: number, col: number) => { text: string; tone: Tone; current?: boolean };
}> = ({ caption, corner, cols, rows, cell }) => (
  <figure className={`${CARD} space-y-4 p-3 sm:p-6`}>
    <figcaption className={`text-sm ${MUTED}`}>{caption}</figcaption>
    <table className="w-full table-fixed border-separate border-spacing-0.5 text-center text-sm tabular-nums sm:text-base">
      <thead>
        <tr>
          <th scope="col" className={`text-left text-xs font-normal sm:text-sm ${MUTED}`}>
            {corner}
          </th>
          {cols.map((c) => (
            <th key={c.key} scope="col" className={`py-2 font-bold ${INK}`}>
              {c.label}
              {c.sub && <span className={`block text-xs font-normal ${MUTED}`}>{c.sub}</span>}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.key}>
            <th scope="row" className={`pr-1 text-left font-bold ${INK}`}>
              {r.label}
              {r.sub && <span className={`block text-xs font-normal ${MUTED}`}>{r.sub}</span>}
            </th>
            {cols.map((c) => {
              const v = cell(r.key, c.key);
              return (
                <td key={c.key} className={`h-12 rounded-md font-bold ${INK} ${TONE[v.tone]} ${v.current ? 'outline outline-2 outline-forest-900 dark:outline-cream-50' : ''}`}>
                  {v.text}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  </figure>
);

export const SourceLinks: React.FC<{ sources: SimSource[] }> = ({ sources }) => (
  <>
    {sources.map((s, i) => (
      <React.Fragment key={s.url}>
        {i > 0 && '; '}
        <ExtLink href={s.url}>{L(s.name)}</ExtLink>
      </React.Fragment>
    ))}
  </>
);

/** Thanh kéo có ghi rõ giá trị đang chọn */
export const PctSlider: React.FC<{ label: string; value: number; min: number; max: number; onChange: (n: number) => void; format?: (n: number) => string }> = ({ label, value, min, max, onChange, format = signedPct }) => (
  <label className={`block text-sm font-bold ${INK}`}>
    <span className="flex items-baseline justify-between gap-3">
      {label}
      <span className="text-xl tabular-nums">{format(value)}</span>
    </span>
    <input type="range" min={min} max={max} step={1} value={value} aria-valuetext={format(value)} onChange={(e) => onChange(Number(e.target.value))} className="mt-2 h-11 w-full cursor-pointer accent-herbal-700 dark:accent-herbal-500" />
  </label>
);
