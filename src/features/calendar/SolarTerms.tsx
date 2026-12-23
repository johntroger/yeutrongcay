import React from 'react';
import { MONTHS, yearForMonth } from '../../engines/calendar/cropCalendarEngine.ts';
import { SOLAR_TERMS_ZH, monthName } from '../../data/cropCalendarContent.ts';
import { solarTermsInMonth } from '../../utils/lunarCalendar.ts';
import { solarTermInfo } from '../../utils/agriculturalCalendarUtils.ts';
import { tx } from '../../utils/localeUtils.ts';
import { CARD, FOCUS, L, MUTED, Section, formatDate } from './shared.tsx';
import { termName } from './CalendarHero.tsx';

const advice = (i: number): string => {
  const info = solarTermInfo(i);
  return tx({ vi: info.garden_advice_vi, en: info.garden_advice_en, zh: SOLAR_TERMS_ZH[i].advice });
};

export const SolarTerms: React.FC<{ month: number; today: Date }> = ({ month, today }) => {
  const year = yearForMonth(month, today);
  return (
    <Section
      id="tiet-khi"
      title={tx({ vi: `Tiết khí trong ${L(monthName(month))}`, en: `Solar terms in ${L(monthName(month))}`, zh: `${L(monthName(month))}的节气` })}
      intro={tx({
        vi: 'Tiết khí hình thành ở vùng ôn đới nên sát với miền Bắc hơn. Ở miền Trung và miền Nam, hãy theo mùa mưa và mùa khô.',
        en: 'Solar terms come from a temperate climate, so they fit the North best. In Central and Southern Vietnam, follow the rainy and dry seasons instead.',
        zh: '节气源于温带地区，更贴合越南北部。中部和南部请以雨季和旱季为准。',
      })}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {solarTermsInMonth(year, month).map((term) => (
          <div key={term.index} className={`${CARD} p-5 sm:p-6`}>
            <p className={`text-sm tabular-nums ${MUTED}`}>{formatDate(term.date, true)}</p>
            <h3 className="font-serif text-xl font-bold text-forest-950 dark:text-cream-50">{termName(term.index)}</h3>
            <p className="mt-2 text-base leading-relaxed text-gray-700 dark:text-gray-300">{advice(term.index)}</p>
          </div>
        ))}
      </div>
      <details className={`${CARD} group p-5 sm:p-6`}>
        <summary className={`cursor-pointer text-base font-bold text-forest-950 dark:text-cream-50 ${FOCUS}`}>
          {tx({ vi: `Ngày của 24 tiết khí năm ${year}`, en: `All 24 solar term dates in ${year}`, zh: `${year}年二十四节气日期` })}
        </summary>
        <ol className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-3 lg:grid-cols-4">
          {MONTHS.flatMap((m) => solarTermsInMonth(year, m)).map((term) => (
            <li key={term.index} className="flex justify-between gap-2 border-b border-forest-100 py-1.5 dark:border-white/10">
              <span className="text-forest-900 dark:text-cream-100">{termName(term.index)}</span>
              <span className={`shrink-0 tabular-nums ${MUTED}`}>{formatDate(term.date)}</span>
            </li>
          ))}
        </ol>
      </details>
    </Section>
  );
};
