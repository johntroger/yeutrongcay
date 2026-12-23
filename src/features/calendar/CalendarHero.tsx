import React from 'react';
import { CalendarDays, Link2 } from 'lucide-react';
import type { RegionKey } from '../../data/seasonalCalendar.ts';
import { REGION_CLIMATE } from '../../data/cropCalendar.ts';
import { REGION_LABELS, SOLAR_TERMS_ZH, monthName, monthShort } from '../../data/cropCalendarContent.ts';
import { MONTHS, REGIONS, daysBetween, monthPlan } from '../../engines/calendar/cropCalendarEngine.ts';
import { currentSolarTerm, nextTet, solarToLunar } from '../../utils/lunarCalendar.ts';
import { solarTermInfo } from '../../utils/agriculturalCalendarUtils.ts';
import { tx } from '../../utils/localeUtils.ts';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, FOCUS, L, MUTED, Segmented, formatDate } from './shared.tsx';

interface Props {
  month: number;
  region: RegionKey;
  today: Date;
  onMonth: (m: number) => void;
  onRegion: (r: RegionKey) => void;
  onShare: () => void;
}

export const termName = (index: number): string => {
  const info = solarTermInfo(index);
  return tx({ vi: info.name_vi.replace(/\s*\(.*\)$/, ''), en: info.name_en.replace(/\s*\(.*\)$/, ''), zh: SOLAR_TERMS_ZH[index].name });
};

const joinNames = (names: string[]) => names.join(tx({ vi: ', ', en: ', ', zh: '、' }));

function answer(region: RegionKey, month: number): string {
  const { best, possible } = monthPlan(region, month);
  const list = best.length ? best : possible;
  const names = joinNames(list.slice(0, 4).map((c, i) => (i === 0 ? L(c.name) : tx({ vi: L(c.name).toLowerCase(), en: L(c.name).toLowerCase(), zh: L(c.name) }))));
  const rest = list.length - Math.min(4, list.length);
  if (!best.length) {
    return tx({
      vi: `Tháng này không cây nào vào thời điểm chính. Vẫn gieo được ${names} nếu bạn che chắn kỹ.`,
      en: `No crop is in prime time this month. With good protection you can still sow ${names}.`,
      zh: `本月没有作物处于最佳时期。做好防护仍可播种${names}。`,
    });
  }
  return tx({
    vi: `${names}${rest ? ` và ${rest} loại khác` : ''} đang vào thời điểm chính để gieo.`,
    en: `${names}${rest ? ` and ${rest} more` : ''} ${list.length === 1 ? 'is' : 'are'} in prime sowing time.`,
    zh: `${names}${rest ? `等${list.length}种作物` : ''}正处于最佳播种期。`,
  });
}

export const CalendarHero: React.FC<Props> = ({ month, region, today, onMonth, onRegion, onShare }) => {
  const climate = REGION_CLIMATE[region];
  const maxRain = Math.max(...climate.rain);
  const thisMonth = today.getMonth() + 1;
  const lunar = solarToLunar(today);
  const term = currentSolarTerm(today);
  const tet = nextTet(today);
  const daysToTet = daysBetween(today, tet);

  return (
    <header className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10">
        <div className="space-y-5">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-forest-950 dark:text-cream-50 text-balance">
            {tx({
              vi: `${L(monthName(month)).replace('t', 'T')} ở ${L(REGION_LABELS[region]).replace('M', 'm')} gieo gì?`,
              en: `What to sow in ${L(REGION_LABELS[region])} in ${L(monthName(month))}`,
              zh: `${L(REGION_LABELS[region])}${L(monthName(month))}种什么？`,
            })}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-gray-700 dark:text-gray-300" aria-live="polite">
            {answer(region, month)}
          </p>
          <Segmented
            label={tx({ vi: 'Chọn miền', en: 'Choose a region', zh: '选择地区' })}
            options={REGIONS.map((r) => ({ value: r, label: tx({ vi: L(REGION_LABELS[r]), en: L(REGION_LABELS[r]).replace(' Vietnam', ''), zh: L(REGION_LABELS[r]) }) }))}
            value={region}
            onChange={onRegion}
          />
          <div className="flex flex-wrap gap-3">
            <a href="#gieo-thang-nay" className={BTN_PRIMARY}>
              {tx({ vi: 'Xem cây nên gieo', en: 'See what to sow', zh: '查看适种作物' })}
            </a>
            <a href="#kip-tet" className={BTN_SECONDARY}>
              {tx({ vi: 'Tính ngày thu hoạch', en: 'Plan a harvest date', zh: '计算收获日期' })}
            </a>
            <button type="button" onClick={onShare} className={BTN_SECONDARY}>
              <Link2 className="h-4 w-4" aria-hidden="true" />
              {tx({ vi: 'Chép liên kết', en: 'Copy link', zh: '复制链接' })}
            </button>
          </div>
        </div>

        <div className="rounded-3xl bg-forest-900 p-6 text-white dark:border dark:border-white/10">
          <p className="flex items-center gap-2 text-sm text-cream-300">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            {tx({ vi: 'Hôm nay', en: 'Today', zh: '今天' })}
          </p>
          <p className="mt-1 font-serif text-3xl font-bold tabular-nums">{formatDate(today, true)}</p>
          <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-white/15 pt-5 text-sm lg:grid-cols-1">
            <div>
              <dt className="text-cream-300">{tx({ vi: 'Âm lịch', en: 'Lunar date', zh: '农历' })}</dt>
              <dd className="font-bold">
                {tx({
                  vi: `${lunar.day}/${lunar.month}${lunar.leap ? ' nhuận' : ''}`,
                  en: `Day ${lunar.day}, month ${lunar.month}${lunar.leap ? ' (leap)' : ''}`,
                  zh: `${lunar.leap ? '闰' : ''}${lunar.month}月${lunar.day}日`,
                })}
              </dd>
            </div>
            <div>
              <dt className="text-cream-300">{tx({ vi: 'Tiết khí', en: 'Solar term', zh: '节气' })}</dt>
              <dd className="font-bold">
                {termName(term.index)}
                <span className="block font-normal text-cream-300">
                  {tx({
                    vi: `${term.daysToNext} ngày nữa tới ${termName(term.next.index)}`,
                    en: `${termName(term.next.index)} in ${term.daysToNext} days`,
                    zh: `${term.daysToNext}天后${termName(term.next.index)}`,
                  })}
                </span>
              </dd>
            </div>
            <div className="col-span-2 lg:col-span-1">
              <dt className="text-cream-300">{tx({ vi: 'Tết Nguyên đán', en: 'Lunar New Year (Tet)', zh: '春节' })}</dt>
              <dd className="font-bold">
                {daysToTet === 0
                  ? tx({ vi: 'Hôm nay là mùng 1 Tết', en: 'Tet is today', zh: '今天是大年初一' })
                  : tx({ vi: `Còn ${daysToTet} ngày (${formatDate(tet)})`, en: `${daysToTet} days away (${formatDate(tet)})`, zh: `还有${daysToTet}天（${formatDate(tet)}）` })}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className={`${CARD} p-3 sm:p-5`}>
        <div role="group" aria-label={tx({ vi: 'Chọn tháng', en: 'Choose a month', zh: '选择月份' })} className="grid grid-cols-6 gap-1 sm:grid-cols-12 sm:gap-1.5">
          {MONTHS.map((m) => {
            const active = m === month;
            const rain = climate.rain[m - 1];
            const mean = climate.mean[m - 1];
            return (
              <button
                key={m}
                type="button"
                aria-pressed={active}
                aria-label={tx({
                  vi: `Tháng ${m}, trung bình ${mean}°C, mưa ${Math.round(rain)} mm${m === thisMonth ? ', tháng hiện tại' : ''}`,
                  en: `${L(monthName(m))}, average ${mean}°C, rain ${Math.round(rain)} mm${m === thisMonth ? ', current month' : ''}`,
                  zh: `${m}月，平均${mean}°C，降雨${Math.round(rain)}毫米${m === thisMonth ? '，本月' : ''}`,
                })}
                onClick={() => onMonth(m)}
                className={`flex flex-col items-center rounded-2xl px-1 pb-2 pt-2 transition-colors ${FOCUS} ${
                  active ? 'bg-forest-900 text-white dark:bg-herbal-700' : 'text-forest-950 hover:bg-forest-50 dark:text-cream-100 dark:hover:bg-white/5'
                }`}
              >
                <span className="flex h-14 w-full items-end justify-center sm:h-20" aria-hidden="true">
                  <span
                    className={`w-3 rounded-t-[4px] sm:w-4 ${active ? 'bg-sky-300' : 'bg-sky-500/70 dark:bg-sky-400/70'}`}
                    style={{ height: `${Math.max(3, (rain / maxRain) * 100)}%` }}
                  />
                </span>
                <span className="mt-1.5 text-sm font-bold">{L(monthShort(m))}</span>
                <span className={`text-xs tabular-nums ${active ? 'text-white/90' : MUTED}`}>{Math.round(mean)}°C</span>
                <span className={`mt-1 h-1 w-4 rounded-full ${m === thisMonth ? (active ? 'bg-white' : 'bg-terracotta-500') : 'bg-transparent'}`} aria-hidden="true" />
              </button>
            );
          })}
        </div>
        <p className={`mt-3 px-2 text-sm leading-relaxed ${MUTED}`}>
          {tx({
            vi: `Cột xanh là lượng mưa, cao nhất ${Math.round(maxRain)} mm. Số là nhiệt độ trung bình. Gạch cam đánh dấu tháng này. Số liệu nhiều năm ở ${L(climate.station)}.`,
            en: `Blue bars show rainfall, peaking at ${Math.round(maxRain)} mm. Numbers are average temperature. The orange mark is the current month. Long-term data for ${L(climate.station)}.`,
            zh: `蓝柱表示降雨量，最高${Math.round(maxRain)}毫米。数字为平均气温，橙色短线标记本月。数据为${L(climate.station)}多年平均值。`,
          })}
        </p>
      </div>
    </header>
  );
};
