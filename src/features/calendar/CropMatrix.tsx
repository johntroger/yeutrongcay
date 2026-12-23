import React from 'react';
import type { RegionKey } from '../../data/seasonalCalendar.ts';
import { CROPS, type Crop, type CropGroup } from '../../data/cropCalendar.ts';
import { GROUP_LABELS, LEVEL_LABELS, REGION_LABELS, monthName, monthShort } from '../../data/cropCalendarContent.ts';
import { MONTHS, harvestMonths, sowLevel } from '../../engines/calendar/cropCalendarEngine.ts';
import { tx } from '../../utils/localeUtils.ts';
import { CARD, FOCUS, L, MUTED, Section } from './shared.tsx';

const LEVEL_CLASS = ['bg-gray-100 dark:bg-white/5', 'bg-herbal-500/30 dark:bg-herbal-500/25', 'bg-herbal-700 dark:bg-herbal-600'];

export const MonthStrip: React.FC<{ crop: Crop; region: RegionKey; month?: number }> = ({ crop, region, month }) => (
  <div className="grid grid-cols-12 gap-0.5" role="img" aria-label={stripText(crop, region)}>
    {MONTHS.map((m) => (
      <span key={m} className="space-y-1 text-center">
        <span className={`block h-6 rounded-[4px] ${LEVEL_CLASS[sowLevel(crop, region, m)]} ${m === month ? 'ring-2 ring-terracotta-500' : ''}`} />
        <span className={`block text-xs tabular-nums ${MUTED}`}>{m}</span>
      </span>
    ))}
  </div>
);

function stripText(crop: Crop, region: RegionKey): string {
  const months = (level: number) => MONTHS.filter((m) => sowLevel(crop, region, m) === level).join(', ') || tx({ vi: 'không có', en: 'none', zh: '无' });
  return tx({
    vi: `${L(REGION_LABELS[region])}: tháng chính ${months(2)}. Gieo được ${months(1)}.`,
    en: `${L(REGION_LABELS[region])}: prime months ${months(2)}. Possible ${months(1)}.`,
    zh: `${L(REGION_LABELS[region])}：最佳月份 ${months(2)}。可种 ${months(1)}。`,
  });
}

interface Props {
  month: number;
  region: RegionKey;
  onOpenCrop: (c: Crop) => void;
}

const GROUPS: CropGroup[] = ['leaf', 'herb', 'fruit', 'root', 'flower'];

export const CropMatrix: React.FC<Props> = ({ month, region, onOpenCrop }) => (
  <Section
    id="lich-ca-nam"
    title={tx({
      vi: `Lịch cả năm ở ${L(REGION_LABELS[region]).replace('M', 'm')}`,
      en: `The full year in ${L(REGION_LABELS[region])}`,
      zh: `${L(REGION_LABELS[region])}全年日历`,
    })}
    intro={tx({
      vi: `${CROPS.length} loại cây trồng chậu, xếp theo nhóm.`,
      en: `${CROPS.length} container crops, listed by group.`,
      zh: `${CROPS.length}种盆栽作物，按类别排列。`,
    })}
  >
    <div className={`${CARD} p-3 sm:p-6`}>
      <ul className="mb-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-700 dark:text-gray-300">
        {[2, 1, 0].map((l) => (
          <li key={l} className="flex items-center gap-2">
            <span className={`h-4 w-4 rounded-[4px] ${LEVEL_CLASS[l]}`} aria-hidden="true" />
            {L(LEVEL_LABELS[l])}
          </li>
        ))}
        <li className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-terracotta-500 ring-2 ring-white dark:ring-charcoal-800" aria-hidden="true" />
          {tx({ vi: 'Tháng thu lứa đầu của đợt chính', en: 'First harvest from prime sowings', zh: '最佳期播种后的首次采收月份' })}
        </li>
      </ul>
      <table className="w-full table-fixed border-separate border-spacing-x-0.5 border-spacing-y-1 text-sm">
        <colgroup>
          <col className="w-[104px] sm:w-[190px]" />
          {MONTHS.map((m) => (
            <col key={m} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <th scope="col" className="text-left">
              <span className="sr-only">{tx({ vi: 'Cây', en: 'Crop', zh: '作物' })}</span>
            </th>
            {MONTHS.map((m) => (
              <th
                key={m}
                scope="col"
                className={`rounded-lg py-1 text-center text-xs font-bold tabular-nums sm:text-sm ${m === month ? 'bg-forest-900 text-white dark:bg-herbal-700' : MUTED}`}
              >
                <span aria-hidden="true" className="sm:hidden">{m}</span>
                <span aria-hidden="true" className="hidden sm:inline">{L(monthShort(m))}</span>
                <span className="sr-only">{L(monthName(m))}</span>
              </th>
            ))}
          </tr>
        </thead>
        {GROUPS.map((g) => (
          <tbody key={g}>
            <tr>
              <th scope="rowgroup" colSpan={13} className="pb-1 pt-4 text-left font-serif text-base font-bold text-forest-950 dark:text-cream-50">
                {L(GROUP_LABELS[g])}
              </th>
            </tr>
            {CROPS.filter((c) => c.group === g).map((crop) => {
              const harvest = harvestMonths(crop, region);
              return (
                <tr key={crop.id}>
                  <th scope="row" className="pr-1 text-left font-normal">
                    <button
                      type="button"
                      onClick={() => onOpenCrop(crop)}
                      className={`w-full rounded py-1 text-left text-sm leading-tight text-forest-900 underline-offset-4 hover:underline dark:text-cream-100 ${FOCUS}`}
                    >
                      {L(crop.name).replace(/\s*[(（].*$/, '')}
                    </button>
                  </th>
                  {MONTHS.map((m) => {
                    const level = sowLevel(crop, region, m);
                    return (
                      <td key={m} className={`relative h-8 rounded-[4px] p-0 ${LEVEL_CLASS[level]}`}>
                        {harvest.has(m) && (
                          <span aria-hidden="true" className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-terracotta-500 ring-2 ring-white dark:ring-charcoal-800" />
                        )}
                        <span className="sr-only">
                          {L(LEVEL_LABELS[level])}
                          {harvest.has(m) && tx({ vi: ', có thu hoạch', en: ', harvest', zh: '，可采收' })}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        ))}
      </table>
    </div>
  </Section>
);
