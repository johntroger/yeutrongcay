import React, { useState } from 'react';
import type { RegionKey } from '../../data/seasonalCalendar.ts';
import type { Crop, CropGroup } from '../../data/cropCalendar.ts';
import { GROUP_LABELS, REGION_LABELS, monthName } from '../../data/cropCalendarContent.ts';
import { monthPlan } from '../../engines/calendar/cropCalendarEngine.ts';
import { tx } from '../../utils/localeUtils.ts';
import { CARD, FOCUS, GROUP_ICONS, L, MUTED, Section, Segmented } from './shared.tsx';

interface Props {
  month: number;
  region: RegionKey;
  onOpenCrop: (c: Crop) => void;
}

const GROUPS: (CropGroup | 'all')[] = ['all', 'leaf', 'herb', 'fruit', 'root', 'flower'];

export const SowThisMonth: React.FC<Props> = ({ month, region, onOpenCrop }) => {
  const [group, setGroup] = useState<CropGroup | 'all'>('all');
  const { best, possible, lastCall } = monthPlan(region, month, group);
  // Cây sắp hết thời điểm chính lên trước
  const sorted = [...best].sort((a, b) => Number(lastCall.has(b.id)) - Number(lastCall.has(a.id)));

  return (
    <Section
      id="gieo-thang-nay"
      title={tx({ vi: 'Nên gieo tháng này', en: 'Best to sow this month', zh: '本月适合播种' })}
      intro={tx({
        vi: 'Bấm vào một cây để xem thời điểm ở cả ba miền, cỡ chậu và cách bắt đầu.',
        en: 'Open a crop for its windows in all three regions, pot size and how to start.',
        zh: '点击作物，查看三个地区的种植时间、花盆大小和起步方法。',
      })}
      aside={
        <Segmented
          label={tx({ vi: 'Lọc theo nhóm cây', en: 'Filter by crop group', zh: '按类别筛选' })}
          options={GROUPS.map((g) => ({ value: g, label: g === 'all' ? tx({ vi: 'Tất cả', en: 'All', zh: '全部' }) : L(GROUP_LABELS[g]) }))}
          value={group}
          onChange={setGroup}
        />
      }
    >
      {sorted.length > 0 ? (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sorted.map((crop) => {
            const Icon = GROUP_ICONS[crop.group];
            return (
              <li key={crop.id}>
                <button type="button" onClick={() => onOpenCrop(crop)} className={`${CARD} flex h-full w-full items-start gap-3 p-4 text-left transition-colors hover:border-herbal-600 dark:hover:border-herbal-500 ${FOCUS}`}>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-herbal-50 text-herbal-700 dark:bg-herbal-500/15 dark:text-herbal-500">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 space-y-1">
                    <span className="block text-base font-bold leading-snug text-forest-950 dark:text-cream-50">{L(crop.name)}</span>
                    <span className={`block text-sm ${MUTED}`}>
                      {tx({
                        vi: `Thu sau ${crop.days[0]} đến ${crop.days[1]} ngày`,
                        en: `Harvest in ${crop.days[0]} to ${crop.days[1]} days`,
                        zh: `${crop.days[0]}至${crop.days[1]}天后采收`,
                      })}
                    </span>
                    {lastCall.has(crop.id) && (
                      <span className="block text-sm font-bold text-terracotta-700 dark:text-terracotta-500">
                        {tx({ vi: 'Tháng cuối của đợt chính', en: 'Last month of prime time', zh: '最佳期的最后一个月' })}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className={`${CARD} p-6 text-base ${MUTED}`}>
          {tx({
            vi: `Nhóm này không có cây nào vào thời điểm chính trong ${L(monthName(month))} ở ${L(REGION_LABELS[region]).replace('M', 'm')}. Thử nhóm khác, hoặc xem các cây gieo được bên dưới.`,
            en: `Nothing in this group is in prime time in ${L(REGION_LABELS[region])} in ${L(monthName(month))}. Try another group, or check the possible crops below.`,
            zh: `${L(REGION_LABELS[region])}${L(monthName(month))}该类别没有处于最佳期的作物。请换一个类别，或查看下方可种作物。`,
          })}
        </p>
      )}

      {possible.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-base font-bold text-forest-950 dark:text-cream-50">
            {tx({ vi: 'Gieo được, nhưng cần chăm kỹ hơn', en: 'Possible with extra care', zh: '可以种，但需多照料' })}
          </h3>
          <ul className="flex flex-wrap gap-2">
            {possible.map((crop) => (
              <li key={crop.id}>
                <button type="button" onClick={() => onOpenCrop(crop)} className={`min-h-[40px] rounded-xl border border-forest-900/15 px-3 text-sm text-forest-900 transition-colors hover:border-herbal-600 dark:border-white/15 dark:text-cream-100 dark:hover:border-herbal-500 ${FOCUS}`}>
                  {L(crop.name)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
};
