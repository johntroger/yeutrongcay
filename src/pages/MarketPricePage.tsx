import React, { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BULLETIN_BASE, MARKET_CROPS, MARKET_PATHS, PRICES_SEO, PRICE_SOURCE, PRICE_FAQS, type MarketCrop } from '../data/marketContent.ts';
import { daysApart, pointsOf, summarize, type MarketData, type PricePoint, type PriceSummary } from '../engines/market/priceEngine.ts';
import { PriceChart, Sparkline } from '../features/market/PriceChart.tsx';
import { Change, ExtLink, LoadState, MarketPage, SourceNote, day, latestDate, perKg, range } from '../features/market/shared.tsx';
import { pricesSpec } from '../engines/report/algo/pricesReport.ts';
import { worldPoints } from '../engines/market/worldEngine.ts';
import { WORLD_SOURCE } from '../data/marketInputs.ts';
import { useMarketPrices, useWorldPrices } from '../features/market/useMarketPrices.ts';
import { BTN_SECONDARY, CARD, FOCUS, L, MUTED, Section, toInputDate } from '../features/calendar/shared.tsx';
import { fact, pageFacts } from '../features/report/facts.ts';
import { tx } from '../utils/localeUtils.ts';

interface Row {
  key: string;
  label: string;
  points: PricePoint[];
  sum: PriceSummary;
}

const rowsOf = (data: MarketData, crop: MarketCrop): Row[] =>
  crop.series.flatMap(({ key, label }) => {
    const points = pointsOf(data.days, key);
    const sum = summarize(points);
    return sum ? [{ key, label: L(label), points, sum }] : [];
  });

const CropTile: React.FC<{ crop: MarketCrop; row?: Row; active: boolean; onPick: () => void }> = ({ crop, row, active, onPick }) => (
  <button
    type="button"
    aria-pressed={active}
    onClick={onPick}
    className={`flex flex-col items-start rounded-3xl border p-5 text-left transition-colors sm:p-6 ${FOCUS} ${
      active
        ? 'border-herbal-700 bg-white ring-1 ring-herbal-700 dark:border-herbal-500 dark:bg-charcoal-800 dark:ring-herbal-500'
        : 'border-forest-100 bg-white hover:border-forest-500 dark:border-white/10 dark:bg-charcoal-800 dark:hover:border-white/40'
    }`}
  >
    <span className="block text-lg font-bold text-forest-950 dark:text-cream-50">{L(crop.name)}</span>
    {row && (
      <>
        <span className={`block text-sm ${MUTED}`}>{row.label}</span>
        <span className="mt-3 block text-3xl font-bold tabular-nums text-forest-950 dark:text-cream-50">
          {range(row.sum.latest)} <span className={`text-sm font-normal ${MUTED}`}>{perKg()}</span>
        </span>
        <span className={`mt-2 flex flex-col gap-y-1 text-sm ${MUTED}`}>
          <span>
            <Change change={row.sum.previous} /> {tx({ vi: 'so với bản tin trước', en: 'since last bulletin', zh: '较上期' })}
          </span>
          {row.sum.month && (
            <span>
              <Change change={row.sum.month} mode="pct" /> {tx({ vi: `từ ${day(row.sum.month.from.date)}`, en: `since ${day(row.sum.month.from.date)}`, zh: `自${day(row.sum.month.from.date)}` })}
            </span>
          )}
        </span>
      </>
    )}
  </button>
);

const PriceView: React.FC<{ data: MarketData; onView: (line: string, key: string) => void }> = ({ data, onView }) => {
  const [params, setParams] = useSearchParams();
  const crop = MARKET_CROPS.find((c) => c.id === params.get('crop')) ?? MARKET_CROPS[0];
  const [seriesKey, setSeriesKey] = useState('');
  const all = new Map(MARKET_CROPS.map((c) => [c.id, rowsOf(data, c)]));
  const rows = all.get(crop.id) ?? [];
  const row = rows.find((r) => r.key === seriesKey) ?? rows[0];
  const name = L(crop.name);
  const pick = (id: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set('crop', id);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  // Vùng đang xem và các bản tin gần đây của vùng đó, cho báo cáo AI
  const line = row
    ? fact(
        tx({ vi: `Giá các bản tin gần nhất của ${name}, ${row.label} (${perKg()})`, en: `Recent bulletin prices for ${name}, ${row.label} (${perKg()})`, zh: `${name}，${row.label}近期公告价格（${perKg()}）` }),
        row.points.slice(-15).map((p) => `${day(p.date, true)} ${range(p)}`).join('; '),
      )
    : '';
  const shownKey = row?.key ?? '';
  useEffect(() => onView(line, shownKey), [line, shownKey, onView]);
  const latest = latestDate(data);
  const age = daysApart(latest, toInputDate(new Date()));

  return (
    <>
      <section aria-label={tx({ vi: 'Chọn cây', en: 'Choose a crop', zh: '选择作物' })} className="space-y-4">
        <p className="text-base text-forest-950 dark:text-cream-50">
          {tx({ vi: 'Bản tin mới nhất: ', en: 'Latest bulletin: ', zh: '最新公告：' })}
          <strong>{day(latest, true)}</strong>
          {age > 4 && (
            <span className="ml-2 text-terracotta-700 dark:text-orange-300">
              {tx({ vi: `Đã ${age} ngày chưa có bản tin mới, giá có thể đã khác.`, en: `No new bulletin for ${age} days, so prices may have moved.`, zh: `已有${age}天没有新公告，价格可能已变化。` })}
            </span>
          )}
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {MARKET_CROPS.map((c) => (
            <CropTile key={c.id} crop={c} row={all.get(c.id)?.[0]} active={c.id === crop.id} onPick={() => pick(c.id)} />
          ))}
        </div>
      </section>

      {row && (
        <Section
          id="dien-bien"
          title={tx({ vi: `Giá ${name.toLowerCase()} thay đổi ra sao?`, en: `How has the ${name.toLowerCase()} price moved?`, zh: `${name}价格走势` })}
          intro={tx({ vi: `Đơn vị: ${perKg()}, ${L(crop.unit)}.`, en: `In ${perKg()}, ${L(crop.unit)}.`, zh: `单位：${perKg()}，${L(crop.unit)}。` })}
          aside={
            <label className="flex flex-col gap-1 text-sm font-bold text-forest-950 dark:text-cream-50">
              {crop.id === 'durian' ? tx({ vi: 'Giống, loại và vùng', en: 'Variety, grade and region', zh: '品种、等级和产区' }) : tx({ vi: 'Vùng', en: 'Region', zh: '产区' })}
              <select
                value={row.key}
                onChange={(e) => setSeriesKey(e.target.value)}
                className={`min-h-[44px] w-full rounded-xl border border-forest-900/20 bg-white px-3 text-base font-normal text-forest-950 dark:border-white/20 dark:bg-charcoal-800 dark:text-cream-50 sm:min-w-[260px] ${FOCUS}`}
              >
                {rows.map((r) => (
                  <option key={r.key} value={r.key}>
                    {r.label}
                  </option>
                ))}
              </select>
            </label>
          }
        >
          <div className={`${CARD} space-y-5 p-4 sm:p-6`}>
            <PriceChart points={row.points} label={`${name}, ${row.label}`} />
            <dl className="grid grid-cols-2 gap-4 border-t border-forest-100 pt-5 dark:border-white/10 lg:grid-cols-4">
              {(
                [
                  [tx({ vi: 'Mới nhất', en: 'Latest', zh: '最新' }), row.sum.latest],
                  [tx({ vi: 'Cao nhất', en: 'Highest', zh: '最高' }), row.sum.max],
                  [tx({ vi: 'Thấp nhất', en: 'Lowest', zh: '最低' }), row.sum.min],
                  [tx({ vi: 'Đầu kỳ', en: 'Start of period', zh: '期初' }), row.points[0]],
                ] as [string, PricePoint][]
              ).map(([term, p]) => (
                <div key={term}>
                  <dt className={`text-sm ${MUTED}`}>{term}</dt>
                  <dd className="text-lg font-bold tabular-nums text-forest-950 dark:text-cream-50">{range(p)}</dd>
                  <dd className={`text-sm ${MUTED}`}>{day(p.date)}</dd>
                </div>
              ))}
            </dl>
            <SourceNote point={row.sum.latest} />
            <details>
              <summary className={`min-h-[44px] cursor-pointer py-2.5 text-sm font-bold text-forest-900 dark:text-cream-100 ${FOCUS}`}>
                {tx({ vi: 'Xem giá từng ngày', en: 'Show daily prices', zh: '查看每日价格' })}
              </summary>
              <div className="max-h-96 overflow-auto">
                <table className="w-full text-left text-sm tabular-nums">
                  <thead className={MUTED}>
                    <tr>
                      <th className="py-2 pr-4 font-bold">{tx({ vi: 'Bản tin', en: 'Bulletin', zh: '公告日期' })}</th>
                      <th className="py-2 text-right font-bold">{perKg()}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-forest-100 text-forest-950 dark:divide-white/10 dark:text-cream-50">
                    {[...row.points].reverse().map((p) => (
                      <tr key={p.date}>
                        <td className="py-2 pr-4">
                          <ExtLink href={BULLETIN_BASE + p.path}>{day(p.date, true)}</ExtLink>
                        </td>
                        <td className="py-2 text-right">{range(p)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </div>
        </Section>
      )}

      <Section
        id="theo-vung"
        title={
          crop.id === 'durian'
            ? tx({ vi: 'Giá sầu riêng theo giống và vùng', en: 'Durian prices by variety and region', zh: '榴莲按品种和产区的价格' })
            : tx({ vi: `Giá ${name.toLowerCase()} theo vùng`, en: `${name} prices by region`, zh: `${name}各产区价格` })
        }
      >
        <div className={`${CARD} overflow-x-auto`}>
          <table className="w-full text-left text-sm sm:text-base">
            <thead className={`border-b border-forest-100 text-sm dark:border-white/10 ${MUTED}`}>
              <tr>
                <th className="px-4 py-3 font-bold sm:px-6">{crop.id === 'durian' ? tx({ vi: 'Giống, loại, vùng', en: 'Variety, grade, region', zh: '品种、等级、产区' }) : tx({ vi: 'Vùng', en: 'Region', zh: '产区' })}</th>
                <th className="px-3 py-3 text-right font-bold">{perKg()}</th>
                <th className="px-3 py-3 text-right font-bold">{tx({ vi: 'Bản tin trước', en: 'Last bulletin', zh: '较上期' })}</th>
                <th className="hidden px-3 py-3 text-right font-bold sm:table-cell">{tx({ vi: 'Khoảng 1 tháng', en: 'About 1 month', zh: '约一个月' })}</th>
                <th className="hidden px-6 py-3 font-bold md:table-cell">{tx({ vi: 'Diễn biến', en: 'Movement', zh: '走势' })}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest-100 text-forest-950 dark:divide-white/10 dark:text-cream-50">
              {rows.map((r) => {
                const still = daysApart(r.sum.unchangedSince.date, r.sum.latest.date);
                return (
                  <tr key={r.key}>
                    <th scope="row" className="px-4 py-3 font-bold sm:px-6">
                      {r.label}
                      {still >= 7 && (
                        <span className={`block text-sm font-normal ${MUTED}`}>
                          {tx({
                            vi: `Không đổi từ ${day(r.sum.unchangedSince.date)}`,
                            en: `Unchanged since ${day(r.sum.unchangedSince.date)}`,
                            zh: `自${day(r.sum.unchangedSince.date)}起未变`,
                          })}
                        </span>
                      )}
                      {r.sum.latest.date !== latest && (
                        <span className={`block text-sm font-normal ${MUTED}`}>{tx({ vi: `Giá ngày ${day(r.sum.latest.date)}`, en: `Price on ${day(r.sum.latest.date)}`, zh: `${day(r.sum.latest.date)}价格` })}</span>
                      )}
                    </th>
                    <td className="whitespace-nowrap px-3 py-3 text-right font-bold tabular-nums">{range(r.sum.latest)}</td>
                    <td className="px-3 py-3 text-right tabular-nums">
                      <Change change={r.sum.previous} />
                    </td>
                    <td className="hidden px-3 py-3 text-right tabular-nums sm:table-cell">
                      <Change change={r.sum.month} mode="pct" />
                    </td>
                    <td className="hidden px-6 py-3 md:table-cell">
                      <Sparkline points={r.points} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {rows[0] && <SourceNote point={rows[0].sum.latest} />}
      </Section>
    </>
  );
};

export const MarketPricePage: React.FC = () => {
  const { data, failed, retry } = useMarketPrices();
  const world = useWorldPrices();
  const [params] = useSearchParams();
  const [view, setView] = useState({ line: '', key: '' });
  const onView = useCallback((line: string, key: string) => setView({ line, key }), []);
  const crop = MARKET_CROPS.find((c) => c.id === params.get('crop')) ?? MARKET_CROPS[0];
  const rows = data ? rowsOf(data, crop) : [];
  const algorithm = rows.length
    ? pricesSpec({
        cropId: crop.id,
        cropName: L(crop.name),
        rows,
        rowKey: view.key,
        world: crop.id === 'coffee' && world.data ? worldPoints(world.data, 'coffee-robusta') : undefined,
        day: (iso) => day(iso, true),
        sources: [{ name: L(PRICE_SOURCE), url: BULLETIN_BASE + rows[0].sum.latest.path }, ...(crop.id === 'coffee' ? [{ name: L(WORLD_SOURCE.name), url: WORLD_SOURCE.url }] : [])],
      })
    : null;
  return (
    <MarketPage
      page="prices"
      seo={PRICES_SEO}
      faqs={PRICE_FAQS}
      facts={pageFacts([view.line])}
      algorithm={algorithm}
      title={tx({ vi: 'Giá nông sản hôm nay', en: 'Farm prices today', zh: '今日农产品价格' })}
      intro={tx({
        vi: 'Giá cà phê, hồ tiêu và sầu riêng theo từng vùng, lấy từ bản tin của Sở Công Thương Đắk Lắk. Xem giá đang lên hay xuống trước khi bán hoặc tính chuyện trồng thêm.',
        en: 'Coffee, black pepper and durian prices by region, taken from official bulletins in Dak Lak. Check which way prices are moving before you sell or plant more.',
        zh: '按产区列出咖啡、胡椒和榴莲价格，数据来自多乐省工贸厅公告。出售或扩种之前，先看看价格走向。',
      })}
    >
      {data ? <PriceView data={data} onView={onView} /> : <LoadState failed={failed} retry={retry} />}

      <section className={`${CARD} flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between`}>
        <div className="max-w-2xl space-y-1">
          <h2 className="text-xl font-bold text-forest-950 dark:text-cream-50">{tx({ vi: 'Đang tính trồng thêm vì giá cao?', en: 'Planning to plant more because prices are high?', zh: '因为价格高而打算扩种？' })}</h2>
          <p className={MUTED}>
            {tx({
              vi: 'Tới lúc cây cho thu, giá có thể đã khác hẳn. Hãy tự kiểm tra rủi ro bằng 7 câu hỏi.',
              en: 'By the time your crop is ready the price may be very different. Check your risk with 7 questions.',
              zh: '等到收获时价格可能完全不同。用7个问题自查风险。',
            })}
          </p>
        </div>
        <Link to={`${MARKET_PATHS.oversupply}#tu-kiem-tra`} className={`${BTN_SECONDARY} shrink-0`}>
          {tx({ vi: 'Kiểm tra rủi ro', en: 'Check my risk', zh: '自查风险' })}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    </MarketPage>
  );
};
