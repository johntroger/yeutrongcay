import React from 'react';
import { Bug, CalendarPlus, Check, Download, Lightbulb } from 'lucide-react';
import { SEASONAL_CALENDAR_DATA, type RegionKey } from '../../data/seasonalCalendar.ts';
import { localizeMonthData } from '../../data/seasonalCalendarEn.ts';
import { REGION_LABELS, monthName } from '../../data/cropCalendarContent.ts';
import { MONTHS, buildIcs, googleCalendarUrl, monthPlan, yearForMonth, type CalendarEvent } from '../../engines/calendar/cropCalendarEngine.ts';
import { downloadIcsFile } from '../../utils/agriculturalCalendarUtils.ts';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { tx, withLocalePrefix } from '../../utils/localeUtils.ts';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, L, Section } from './shared.tsx';

interface Props {
  month: number;
  region: RegionKey;
  today: Date;
  done: Record<string, boolean>;
  onToggle: (key: string) => void;
}

/** Tháng này thì nhắc từ hôm nay, tháng khác thì nhắc ngày đầu tháng */
function monthEvent(month: number, region: RegionKey, today: Date, lang: 'vi' | 'en' | 'zh'): CalendarEvent {
  const year = yearForMonth(month, today);
  const isNow = month === today.getMonth() + 1;
  const guide = localizeMonthData(SEASONAL_CALENDAR_DATA[month], lang).regions[region];
  const crops = monthPlan(region, month).best.map((c) => L(c.name)).join(', ');
  return {
    uid: `month-${year}-${month}-${region}`,
    date: isNow ? today : new Date(year, month - 1, 1),
    title: tx({
      vi: `Việc vườn ${L(monthName(month))} (${L(REGION_LABELS[region]).replace('M', 'm')})`,
      en: `Garden tasks for ${L(monthName(month))} (${L(REGION_LABELS[region])})`,
      zh: `${L(monthName(month))}农事（${L(REGION_LABELS[region])}）`,
    }),
    description: [
      ...guide.tasks.map((task) => `- ${task}`),
      crops && tx({ vi: `Nên gieo: ${crops}`, en: `Best to sow: ${crops}`, zh: `适合播种：${crops}` }),
      `https://yeutrongcay.com${withLocalePrefix('/lich-nong-vu', lang)}?month=${month}&region=${region}`,
    ]
      .filter(Boolean)
      .join('\n'),
  };
}

export const MonthTasks: React.FC<Props> = ({ month, region, today, done, onToggle }) => {
  const { language } = useLanguage();
  const guide = localizeMonthData(SEASONAL_CALENDAR_DATA[month], language).regions[region];
  const event = monthEvent(month, region, today, language);
  const count = guide.tasks.filter((_, i) => done[`${month}_${region}_${i}`]).length;

  return (
    <Section
      id="viec-thang-nay"
      title={tx({
        vi: `Việc cần làm trong ${L(monthName(month))}`,
        en: `Tasks for ${L(monthName(month))}`,
        zh: `${L(monthName(month))}要做的事`,
      })}
      intro={guide.climate_desc}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className={`${CARD} p-5 sm:p-6`}>
          <p className="mb-3 text-sm font-bold text-forest-950 dark:text-cream-50" aria-live="polite">
            {tx({ vi: `Đã xong ${count}/${guide.tasks.length} việc`, en: `${count} of ${guide.tasks.length} done`, zh: `已完成 ${count}/${guide.tasks.length}` })}
          </p>
          <ul className="divide-y divide-forest-100 dark:divide-white/10">
            {guide.tasks.map((task, i) => {
              const key = `${month}_${region}_${i}`;
              const checked = Boolean(done[key]);
              return (
                <li key={key}>
                  <label className="flex min-h-[52px] cursor-pointer items-center gap-3 py-3">
                    <input type="checkbox" checked={checked} onChange={() => onToggle(key)} className="peer sr-only" />
                    <span
                      aria-hidden="true"
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-lg border-2 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-herbal-600 ${
                        checked ? 'border-herbal-700 bg-herbal-700 text-white' : 'border-gray-400 dark:border-gray-500'
                      }`}
                    >
                      {checked && <Check className="h-4 w-4" />}
                    </span>
                    <span className={`text-base leading-snug ${checked ? 'text-gray-500 line-through dark:text-gray-400' : 'text-forest-950 dark:text-cream-50'}`}>{task}</span>
                  </label>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={googleCalendarUrl(event)} target="_blank" rel="noopener noreferrer" className={BTN_PRIMARY}>
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              {tx({ vi: 'Thêm vào Google Calendar', en: 'Add to Google Calendar', zh: '添加到 Google 日历' })}
            </a>
            <button
              type="button"
              className={BTN_SECONDARY}
              onClick={() => downloadIcsFile(`yeutrongcay-${region}-12.ics`, buildIcs(MONTHS.map((m) => monthEvent(m, region, today, language))))}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {tx({ vi: 'Tải lịch 12 tháng (.ics)', en: 'Download 12 months (.ics)', zh: '下载12个月日历 (.ics)' })}
            </button>
          </div>
        </div>
        <div className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div className={`${CARD} p-5`}>
            <h3 className="flex items-center gap-2 text-base font-bold text-forest-950 dark:text-cream-50">
              <Bug className="h-5 w-5 text-terracotta-600 dark:text-terracotta-500" aria-hidden="true" />
              {tx({ vi: 'Sâu bệnh cần để ý', en: 'Pests to watch', zh: '注意病虫害' })}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-gray-700 dark:text-gray-300">{guide.pest_alert}</p>
          </div>
          <div className={`${CARD} p-5`}>
            <h3 className="flex items-center gap-2 text-base font-bold text-forest-950 dark:text-cream-50">
              <Lightbulb className="h-5 w-5 text-herbal-700 dark:text-herbal-500" aria-hidden="true" />
              {tx({ vi: 'Mẹo tháng này', en: 'Tip of the month', zh: '本月小贴士' })}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-gray-700 dark:text-gray-300">{guide.pro_tip}</p>
          </div>
        </div>
      </div>
    </Section>
  );
};
