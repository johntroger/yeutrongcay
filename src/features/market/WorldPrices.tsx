import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { WORLD_SOURCE, WORLD_UNITS, type WorldItem } from '../../data/marketInputs.ts';
import { monthsBack, worldPoints, type WorldData } from '../../engines/market/worldEngine.ts';
import { daysApart, type PriceChange, type PricePoint } from '../../engines/market/priceEngine.ts';
import { tx } from '../../utils/localeUtils.ts';
import { CARD, FOCUS, L, MUTED, Section, Segmented, toInputDate } from '../calendar/shared.tsx';
import { PriceChart, Sparkline } from './PriceChart.tsx';
import { Change, ExtLink, day, type PriceFormat } from './shared.tsx';

interface Row extends WorldItem {
  points: PricePoint[];
  latest: PricePoint;
  month: PriceChange | null;
  year: PriceChange | null;
}

const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const month = (iso: string): string => {
  const [y, m] = iso.split('-').map(Number);
  return tx({ vi: `${m}/${y}`, en: `${EN_MONTHS[m - 1]} ${y}`, zh: `${y}年${m}月` });
};
const usd = (n: number): string => n.toLocaleString(tx({ vi: 'vi-VN', en: 'en-US', zh: 'en-US' }), n < 50 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 0 });
export const formatOf = (item: WorldItem): PriceFormat => ({ day: month, num: usd, range: (p) => usd(p.lo), unit: () => L(WORLD_UNITS[item.unit]) });

const lower = (s: string) => tx({ vi: s.charAt(0).toLowerCase() + s.slice(1), en: s, zh: s });
const vsMonth = () => tx({ vi: 'so với tháng trước', en: 'from the month before', zh: '较上月' });
const vsYear = () => tx({ vi: 'so với một năm trước', en: 'from a year earlier', zh: '较上年同月' });

export const WorldSourceNote: React.FC<{ data: WorldData }> = ({ data }) => (
  <p className={`text-sm ${MUTED}`}>
    {tx({ vi: 'Nguồn: ', en: 'Source: ', zh: '来源：' })}
    <ExtLink href={WORLD_SOURCE.url}>{L(WORLD_SOURCE.name)}</ExtLink>
    {tx({ vi: `, bản ngày ${day(data.updated, true)}, giấy phép `, en: `, edition of ${day(data.updated, true)}, licensed `, zh: `，${day(data.updated, true)}版，许可协议 ` })}
    <ExtLink href={WORLD_SOURCE.licenseUrl}>CC BY 4.0</ExtLink>.
  </p>
);

/** Ô chọn, biểu đồ và bảng cho một nhóm mặt hàng thế giới. Bốn mặt hàng đầu hiện thành ô lớn */
export const WorldPrices: React.FC<{ data: WorldData; items: WorldItem[]; tableTitle: string }> = ({ data, items, tableTitle }) => {
  const [params, setParams] = useSearchParams();
  const [years, setYears] = useState<'1' | '3' | '5'>('5');
  const rows: Row[] = items.flatMap((item) => {
    const points = worldPoints(data, item.key);
    return points.length ? [{ ...item, points, latest: points[points.length - 1], month: monthsBack(points, 1), year: monthsBack(points, 12) }] : [];
  });
  const row = rows.find((r) => r.key === params.get('hang')) ?? rows[0];
  if (!row) return null;
  const pick = (key: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set('hang', key);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  const newest = `${data.months[data.months.length - 1]}-01`;
  const stale = daysApart(newest, toInputDate(new Date())) > 75;
  const shown = row.points.slice(-(Number(years) * 12 + (years === '5' ? 0 : 1)));
  const max = shown.reduce((m, p) => (p.mid > m.mid ? p : m));
  const min = shown.reduce((m, p) => (p.mid < m.mid ? p : m));
  const format = formatOf(row);

  return (
    <>
      <section aria-label={tx({ vi: 'Giá mới nhất', en: 'Latest prices', zh: '最新价格' })} className="space-y-4">
        <p className="text-base text-forest-950 dark:text-cream-50">
          {tx({ vi: 'Giá trung bình tháng ', en: 'Average price for ', zh: '月平均价：' })}
          <strong>{month(newest)}</strong>
          {stale && (
            <span className="ml-2 text-terracotta-700 dark:text-orange-300">
              {tx({ vi: 'Chưa có số của các tháng sau, giá có thể đã khác.', en: 'Later months are not in yet, so prices may have moved.', zh: '尚无之后月份的数据，价格可能已变化。' })}
            </span>
          )}
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rows.slice(0, 4).map((r) => (
            <button
              key={r.key}
              type="button"
              aria-pressed={r.key === row.key}
              onClick={() => pick(r.key)}
              className={`flex flex-col items-start rounded-3xl border bg-white p-5 text-left transition-colors dark:bg-charcoal-800 ${FOCUS} ${
                r.key === row.key
                  ? 'border-herbal-700 ring-1 ring-herbal-700 dark:border-herbal-500 dark:ring-herbal-500'
                  : 'border-forest-100 hover:border-forest-500 dark:border-white/10 dark:hover:border-white/40'
              }`}
            >
              <span className="text-lg font-bold text-forest-950 dark:text-cream-50">{L(r.name)}</span>
              <span className="mt-3 text-3xl font-bold tabular-nums text-forest-950 dark:text-cream-50">
                {usd(r.latest.mid)} <span className={`text-sm font-normal ${MUTED}`}>{L(WORLD_UNITS[r.unit])}</span>
              </span>
              <span className={`mt-2 flex flex-col gap-y-1 text-sm ${MUTED}`}>
                <span>
                  <Change change={r.month} mode="pct" /> {vsMonth()}
                </span>
                <span>
                  <Change change={r.year} mode="pct" /> {vsYear()}
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <Section
        id="dien-bien"
        title={tx({ vi: `Giá ${lower(L(row.name))} thay đổi ra sao?`, en: `World price: ${L(row.name)}`, zh: `${L(row.name)}国际价格走势` })}
        intro={tx({ vi: `Đơn vị: ${format.unit()}, ${L(row.spec)}.`, en: `In ${format.unit()}, ${L(row.spec)}.`, zh: `单位：${format.unit()}，${L(row.spec)}。` })}
        aside={
          <div className="flex flex-wrap items-end gap-3">
            <label className="flex w-full flex-col gap-1 text-sm font-bold text-forest-950 dark:text-cream-50 sm:w-auto">
              {tx({ vi: 'Mặt hàng', en: 'Commodity', zh: '商品' })}
              <select
                value={row.key}
                onChange={(e) => pick(e.target.value)}
                className={`min-h-[44px] w-full rounded-xl border border-forest-900/20 bg-white px-3 text-base font-normal text-forest-950 dark:border-white/20 dark:bg-charcoal-800 dark:text-cream-50 sm:min-w-[240px] ${FOCUS}`}
              >
                {rows.map((r) => (
                  <option key={r.key} value={r.key}>
                    {L(r.name)}
                  </option>
                ))}
              </select>
            </label>
            <Segmented
              label={tx({ vi: 'Khoảng thời gian', en: 'Period', zh: '时间范围' })}
              value={years}
              onChange={setYears}
              options={(['1', '3', '5'] as const).map((n) => ({ value: n, label: tx({ vi: `${n} năm`, en: n === '1' ? '1 year' : `${n} years`, zh: `${n}年` }) }))}
            />
          </div>
        }
      >
        <div className={`${CARD} space-y-5 p-4 sm:p-6`}>
          <PriceChart points={shown} label={L(row.name)} format={format} />
          <dl className="grid grid-cols-2 gap-4 border-t border-forest-100 pt-5 dark:border-white/10 lg:grid-cols-4">
            {(
              [
                [tx({ vi: 'Mới nhất', en: 'Latest', zh: '最新' }), row.latest],
                [tx({ vi: 'Cao nhất', en: 'Highest', zh: '最高' }), max],
                [tx({ vi: 'Thấp nhất', en: 'Lowest', zh: '最低' }), min],
                [tx({ vi: 'Đầu kỳ', en: 'Start of period', zh: '期初' }), shown[0]],
              ] as [string, PricePoint][]
            ).map(([term, p]) => (
              <div key={term}>
                <dt className={`text-sm ${MUTED}`}>{term}</dt>
                <dd className="text-lg font-bold tabular-nums text-forest-950 dark:text-cream-50">{usd(p.mid)}</dd>
                <dd className={`text-sm ${MUTED}`}>{month(p.date)}</dd>
              </div>
            ))}
          </dl>
          <WorldSourceNote data={data} />
          <details>
            <summary className={`min-h-[44px] cursor-pointer py-2.5 text-sm font-bold text-forest-900 dark:text-cream-100 ${FOCUS}`}>
              {tx({ vi: 'Xem giá từng tháng', en: 'Show monthly prices', zh: '查看每月价格' })}
            </summary>
            <div className="max-h-96 overflow-auto">
              <table className="w-full text-left text-sm tabular-nums">
                <thead className={MUTED}>
                  <tr>
                    <th className="py-2 pr-4 font-bold">{tx({ vi: 'Tháng', en: 'Month', zh: '月份' })}</th>
                    <th className="py-2 text-right font-bold">{format.unit()}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest-100 text-forest-950 dark:divide-white/10 dark:text-cream-50">
                  {[...shown].reverse().map((p) => (
                    <tr key={p.date}>
                      <td className="py-2 pr-4">{month(p.date)}</td>
                      <td className="py-2 text-right">{usd(p.mid)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </Section>

      <Section id="bang-gia" title={tableTitle}>
        <div className={`${CARD} overflow-x-auto`}>
          <table className="w-full text-left text-sm sm:text-base">
            <thead className={`border-b border-forest-100 text-sm dark:border-white/10 ${MUTED}`}>
              <tr>
                <th className="px-4 py-3 font-bold sm:px-6">{tx({ vi: 'Mặt hàng', en: 'Commodity', zh: '商品' })}</th>
                <th className="px-3 py-3 text-right font-bold">{month(newest)}</th>
                <th className="px-3 py-3 text-right font-bold">{tx({ vi: 'So với tháng trước', en: 'Month before', zh: '较上月' })}</th>
                <th className="hidden px-3 py-3 text-right font-bold sm:table-cell">{tx({ vi: 'So với năm trước', en: 'Year earlier', zh: '较上年' })}</th>
                <th className="hidden px-6 py-3 font-bold md:table-cell">{tx({ vi: '5 năm qua', en: 'Past 5 years', zh: '近5年' })}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest-100 text-forest-950 dark:divide-white/10 dark:text-cream-50">
              {rows.map((r) => (
                <tr key={r.key}>
                  <th scope="row" className="px-4 py-3 font-bold sm:px-6">
                    {L(r.name)}
                    <span className={`block text-sm font-normal ${MUTED}`}>
                      {L(r.spec)}
                      {r.latest.date !== newest && tx({ vi: `, giá tháng ${month(r.latest.date)}`, en: `, price for ${month(r.latest.date)}`, zh: `，${month(r.latest.date)}价格` })}
                    </span>
                  </th>
                  <td className="whitespace-nowrap px-3 py-3 text-right font-bold tabular-nums">
                    {usd(r.latest.mid)}
                    <span className={`block text-sm font-normal ${MUTED}`}>{L(WORLD_UNITS[r.unit])}</span>
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums">
                    <Change change={r.month} mode="pct" />
                  </td>
                  <td className="hidden px-3 py-3 text-right tabular-nums sm:table-cell">
                    <Change change={r.year} mode="pct" />
                  </td>
                  <td className="hidden px-6 py-3 md:table-cell">
                    <Sparkline points={r.points} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <WorldSourceNote data={data} />
      </Section>
    </>
  );
};
