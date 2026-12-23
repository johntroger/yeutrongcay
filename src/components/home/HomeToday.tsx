import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MARKET_CROPS, MARKET_PATHS } from '../../data/marketContent.ts';
import { REGION_LABELS, monthName } from '../../data/cropCalendarContent.ts';
import type { RegionKey } from '../../data/seasonalCalendar.ts';
import { REGIONS, monthPlan } from '../../engines/calendar/cropCalendarEngine.ts';
import { daysApart, pointsOf, summarize } from '../../engines/market/priceEngine.ts';
import { CARD, FOCUS, L, MUTED, Segmented, toInputDate } from '../../features/calendar/shared.tsx';
import { Change, LoadState, SourceNote, day, latestDate, perKg, range } from '../../features/market/shared.tsx';
import { useMarketPrices } from '../../features/market/useMarketPrices.ts';
import { tx } from '../../utils/localeUtils.ts';

const MORE = `inline-flex min-h-[44px] items-center gap-1.5 text-base font-bold text-forest-900 underline-offset-4 hover:underline dark:text-herbal-500 ${FOCUS}`;
const H3 = 'font-serif text-xl font-bold text-forest-950 dark:text-cream-50 sm:text-2xl';
const MAX_CROPS = 14;

const Prices: React.FC = () => {
  const { data, failed, retry } = useMarketPrices();
  if (!data) return <LoadState failed={failed} retry={retry} />;
  const latest = latestDate(data);
  const age = daysApart(latest, toInputDate(new Date()));
  const rows = MARKET_CROPS.flatMap((crop) => {
    const [first] = crop.series;
    const sum = summarize(pointsOf(data.days, first.key));
    return sum ? [{ crop, label: first.label, sum }] : [];
  });
  return (
    <>
      <p className={`text-base ${MUTED}`}>
        {tx({ vi: `Bản tin ngày ${day(latest, true)}`, en: `Bulletin of ${day(latest, true)}`, zh: `${day(latest, true)}公告` })}
        {age > 4 && tx({ vi: `, đã ${age} ngày chưa có bản mới`, en: `, no new one for ${age} days`, zh: `，已有${age}天未更新` })}
      </p>
      <ul className="divide-y divide-forest-100 dark:divide-white/10">
        {rows.map(({ crop, label, sum }) => (
          <li key={crop.id}>
            <Link to={`${MARKET_PATHS.prices}?crop=${crop.id}`} className={`group flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3.5 ${FOCUS}`}>
              <span>
                <span className="block text-lg font-bold text-forest-950 group-hover:underline group-hover:underline-offset-4 dark:text-cream-50">{L(crop.name)}</span>
                <span className={`block text-sm ${MUTED}`}>{L(label)}</span>
              </span>
              <span className="text-right">
                <span className="block text-xl font-bold tabular-nums text-forest-950 dark:text-cream-50">
                  {range(sum.latest)} <span className={`text-sm font-normal ${MUTED}`}>{perKg()}</span>
                </span>
                {sum.month && (
                  <span className={`block text-sm ${MUTED}`}>
                    <Change change={sum.month} mode="pct" /> {tx({ vi: `từ ${day(sum.month.from.date)}`, en: `since ${day(sum.month.from.date)}`, zh: `自${day(sum.month.from.date)}` })}
                  </span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {rows[0] && <SourceNote point={rows[0].sum.latest} />}
    </>
  );
};

/** Hai khối thay đổi theo ngày: giá nông sản mới nhất và cây nên gieo trong tháng */
export const HomeToday: React.FC = () => {
  const [region, setRegion] = useState<RegionKey>('south');
  const month = new Date().getMonth() + 1;
  const { best } = monthPlan(region, month);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section aria-labelledby="home-prices-title" className={`${CARD} flex flex-col gap-2 p-5 sm:p-7`}>
        <h3 id="home-prices-title" className={H3}>
          {tx({ vi: 'Giá nông sản mới nhất', en: 'Latest farm prices', zh: '最新农产品价格' })}
        </h3>
        <Prices />
        <Link to={MARKET_PATHS.prices} className={`mt-auto ${MORE}`}>
          {tx({ vi: 'Xem giá theo từng vùng', en: 'See prices by region', zh: '查看各产区价格' })}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>

      <section aria-labelledby="home-sow-title" className={`${CARD} flex flex-col gap-4 p-5 sm:p-7`}>
        <h3 id="home-sow-title" className={H3}>
          {tx({ vi: `Nên gieo gì trong ${L(monthName(month))}?`, en: `What to sow in ${L(monthName(month))}`, zh: `${L(monthName(month))}适合种什么？` })}
        </h3>
        <Segmented
          label={tx({ vi: 'Chọn miền', en: 'Choose a region', zh: '选择地区' })}
          options={REGIONS.map((r) => ({ value: r, label: L(REGION_LABELS[r]) }))}
          value={region}
          onChange={setRegion}
        />
        {best.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {best.slice(0, MAX_CROPS).map((c) => (
              <li key={c.id} className="rounded-xl bg-forest-50 px-3.5 py-2 text-base font-bold text-forest-950 dark:bg-white/10 dark:text-cream-50">
                {L(c.name)}
              </li>
            ))}
            {best.length > MAX_CROPS && (
              <li className={`px-1 py-2 text-base ${MUTED}`}>
                {tx({ vi: `và ${best.length - MAX_CROPS} cây khác`, en: `and ${best.length - MAX_CROPS} more`, zh: `另有${best.length - MAX_CROPS}种` })}
              </li>
            )}
          </ul>
        ) : (
          <p className={`text-base ${MUTED}`}>
            {tx({ vi: 'Tháng này không phải thời điểm chính của cây nào ở miền này.', en: 'No crop has its prime sowing time in this region this month.', zh: '本月该地区没有处于最佳播种期的作物。' })}
          </p>
        )}
        <Link to="/lich-nong-vu" className={`mt-auto ${MORE}`}>
          {tx({ vi: 'Xem cách gieo và ngày thu hoạch', en: 'See how to sow and when to harvest', zh: '查看播种方法与收获日期' })}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
};
