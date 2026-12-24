import React from 'react';
import type { Tone } from '../../engines/simulation/breakEven.ts';
import type { SimSource } from '../../data/breakEvenContent.ts';
import { ExtLink } from '../market/shared.tsx';
import { CARD, L, MUTED } from '../calendar/shared.tsx';
import { signedPct } from './format.ts';

export const INK = 'text-forest-950 dark:text-cream-50';
export { inMillions, money, outcome, signedMillions, signedPct } from './format.ts';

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
