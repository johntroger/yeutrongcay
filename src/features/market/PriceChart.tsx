import React, { useEffect, useRef, useState } from 'react';
import { niceTicks, type PricePoint } from '../../engines/market/priceEngine.ts';
import { tx } from '../../utils/localeUtils.ts';
import { FOCUS } from '../calendar/shared.tsx';
import { DAILY_VND, type PriceFormat } from './shared.tsx';

const H = 300;
const M = { top: 16, right: 16, bottom: 32, left: 64 };

/** Một đường giá theo thời gian. Bản tin ghi khoảng giá thì có thêm dải thấp nhất đến cao nhất */
export const PriceChart: React.FC<{ points: PricePoint[]; label: string; format?: PriceFormat }> = ({ points, label, format = DAILY_VND }) => {
  const { day, num, range, unit } = format;
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(720);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (!box.current) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(280, e.contentRect.width)));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);
  useEffect(() => setActive(null), [points]);

  const time = points.map((p) => Date.parse(p.date));
  const t0 = time[0];
  const t1 = time[time.length - 1];
  const ticks = niceTicks(Math.min(...points.map((p) => p.lo)), Math.max(...points.map((p) => p.hi)));
  const [y0, y1] = [ticks[0], ticks[ticks.length - 1]];
  const x = (t: number) => M.left + (t1 === t0 ? 0.5 : (t - t0) / (t1 - t0)) * (w - M.left - M.right);
  const y = (v: number) => H - M.bottom - ((v - y0) / (y1 - y0 || 1)) * (H - M.top - M.bottom);
  const line = points.map((p, i) => `${i ? 'L' : 'M'}${x(time[i]).toFixed(1)},${y(p.mid).toFixed(1)}`).join('');
  const hasBand = points.some((p) => p.lo !== p.hi);
  const band = hasBand
    ? `${points.map((p, i) => `${i ? 'L' : 'M'}${x(time[i]).toFixed(1)},${y(p.hi).toFixed(1)}`).join('')}${points
        .map((p, i) => `L${x(time[i]).toFixed(1)},${y(p.lo).toFixed(1)}`)
        .reverse()
        .join('')}Z`
    : '';
  const dateTicks = [...new Set([0, 1, 2, 3].map((k) => Math.round((k * (points.length - 1)) / 3)))].filter((_, k, a) => w > 480 || k === 0 || k === a.length - 1);

  const nearest = (clientX: number) => {
    const px = clientX - (box.current?.getBoundingClientRect().left ?? 0);
    return time.reduce((best, t, i) => (Math.abs(x(t) - px) < Math.abs(x(time[best]) - px) ? i : best), 0);
  };
  const onKey = (e: React.KeyboardEvent) => {
    const move = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!move) return;
    e.preventDefault();
    setActive((a) => Math.min(points.length - 1, Math.max(0, (a ?? points.length) + move)));
  };

  const last = points.length - 1;
  const shown = active ?? last;
  const p = points[shown];
  const px = x(time[shown]);

  return (
    <div ref={box} className="relative">
      <svg
        width={w}
        height={H}
        role="img"
        tabIndex={0}
        aria-label={tx({
          vi: `Biểu đồ giá ${label}, từ ${num(points[0].mid)} ngày ${day(points[0].date)} đến ${num(points[last].mid)} ngày ${day(points[last].date)}`,
          en: `Price chart, ${label}: ${num(points[0].mid)} on ${day(points[0].date)} to ${num(points[last].mid)} on ${day(points[last].date)}`,
          zh: `${label}价格图，${day(points[0].date)}为${num(points[0].mid)}，${day(points[last].date)}为${num(points[last].mid)}`,
        })}
        className={`block max-w-full touch-pan-y rounded-lg text-herbal-700 dark:text-herbal-500 ${FOCUS}`}
        onPointerMove={(e) => setActive(nearest(e.clientX))}
        onPointerDown={(e) => setActive(nearest(e.clientX))}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setActive(null)}
        onKeyDown={onKey}
        onBlur={() => setActive(null)}
      >
        {ticks.map((v) => (
          <g key={v}>
            <line x1={M.left} x2={w - M.right} y1={y(v)} y2={y(v)} className="stroke-forest-900/10 dark:stroke-white/10" />
            <text x={M.left - 10} y={y(v)} dy="0.32em" textAnchor="end" className="fill-gray-600 text-xs tabular-nums dark:fill-gray-400">
              {num(v)}
            </text>
          </g>
        ))}
        {dateTicks.map((i, k) => (
          <text key={i} x={x(time[i])} y={H - 8} textAnchor={k === 0 ? 'start' : i === last ? 'end' : 'middle'} className="fill-gray-600 text-xs dark:fill-gray-400">
            {day(points[i].date)}
          </text>
        ))}
        {hasBand && <path d={band} fill="currentColor" opacity={0.14} />}
        <path d={line} fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        {active !== null && <line x1={px} x2={px} y1={M.top} y2={H - M.bottom} className="stroke-forest-900/40 dark:stroke-white/40" />}
        <circle cx={px} cy={y(p.mid)} r={5} fill="currentColor" className="stroke-white dark:stroke-charcoal-800" strokeWidth={2} />
      </svg>
      {active !== null && (
        <div
          className="pointer-events-none absolute top-0 z-10 whitespace-nowrap rounded-xl bg-forest-950 px-3 py-2 text-white shadow-lg dark:border dark:border-white/20"
          style={px < w / 2 ? { left: px + 12 } : { right: w - px + 12 }}
        >
          <div className="text-base font-bold tabular-nums">
            {range(p)} <span className="text-xs font-normal">{unit()}</span>
          </div>
          <div className="text-xs">{day(p.date, true)}</div>
        </div>
      )}
    </div>
  );
};

export const Sparkline: React.FC<{ points: PricePoint[] }> = ({ points }) => {
  const W = 104;
  const S = 28;
  const lo = Math.min(...points.map((p) => p.mid));
  const hi = Math.max(...points.map((p) => p.mid));
  const at = (p: PricePoint, i: number) => [3 + (i / Math.max(1, points.length - 1)) * (W - 6), hi === lo ? S / 2 : S - 4 - ((p.mid - lo) / (hi - lo)) * (S - 8)];
  const [cx, cy] = at(points[points.length - 1], points.length - 1);
  return (
    <svg width={W} height={S} aria-hidden="true" className="text-herbal-700 dark:text-herbal-500">
      <polyline points={points.map((p, i) => at(p, i).map((n) => n.toFixed(1)).join(',')).join(' ')} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r={2.5} fill="currentColor" />
    </svg>
  );
};
