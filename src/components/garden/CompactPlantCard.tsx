import React from 'react';
import { Check, Droplets } from 'lucide-react';
import type { GardenPlant } from '../../types/index.ts';
import { estimateHarvest, nextDueKey } from '../../engines/garden/gardenCareEngine.ts';
import { BTN_PRIMARY, CARD, FOCUS, MUTED } from '../../features/calendar/shared.tsx';
import { formatDay } from '../../features/garden/careUi.tsx';
import { dayKey, daysBetween, toDayKey } from '../../utils/dayKey.ts';
import { tx } from '../../utils/localeUtils.ts';

export interface CompactPlantCardProps {
  plant: GardenPlant;
  zoneLabel: string;
  onOpen: (plant: GardenPlant) => void;
  onWatered: (plant: GardenPlant) => void;
}

export const plantAge = (plant: GardenPlant): string => {
  const planted = toDayKey(plant.planted_date);
  if (!planted) return tx({ vi: 'Chưa ghi ngày trồng', en: 'No planting date', zh: '未记录种植日期' });
  const days = daysBetween(planted, dayKey());
  return days < 0
    ? tx({ vi: `Trồng ngày ${formatDay(planted)}`, en: `Planting ${formatDay(planted)}`, zh: `${formatDay(planted)}种植` })
    : tx({ vi: `Đã trồng ${days} ngày`, en: `Planted ${days} ${days === 1 ? 'day' : 'days'} ago`, zh: `已种植${days}天` });
};

export const CompactPlantCard: React.FC<CompactPlantCardProps> = ({ plant, zoneLabel, onOpen, onWatered }) => {
  const today = dayKey();
  const due = nextDueKey(plant, 'water', today);
  const isDue = due <= today;
  const wateredToday = toDayKey(plant.last_watered_at) === today;
  const harvest = estimateHarvest(plant, today);

  return (
    <article className={`${CARD} flex h-full flex-col overflow-hidden`}>
      <button type="button" onClick={() => onOpen(plant)} className={`flex flex-1 flex-col text-left ${FOCUS}`}>
        <span className="relative block aspect-[4/3] w-full bg-forest-50 dark:bg-charcoal-900">
          <img src={plant.cover_image_url || '/logo.jpg'} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </span>
        <span className="block w-full flex-1 space-y-1 p-3.5 sm:p-4">
          <span className="block font-serif text-lg font-bold leading-snug text-forest-950 dark:text-cream-50 line-clamp-2">{plant.custom_name}</span>
          <span className={`block text-sm ${MUTED}`}>{plantAge(plant)}</span>
          <span className={`block text-sm ${MUTED}`}>{zoneLabel}</span>
          {harvest && (
            <span className="block pt-2">
              <span className="block h-1.5 overflow-hidden rounded-full bg-forest-100 dark:bg-white/10">
                <span className="block h-full rounded-full bg-herbal-600" style={{ width: `${harvest.progress}%` }} />
              </span>
              <span className="mt-1 block text-sm font-bold text-forest-800 dark:text-herbal-500">
                {harvest.daysLeft > 0
                  ? tx({ vi: `Hái sau ${harvest.daysLeft} ngày`, en: `Harvest in ${harvest.daysLeft} ${harvest.daysLeft === 1 ? 'day' : 'days'}`, zh: `${harvest.daysLeft}天后可采收` })
                  : tx({ vi: 'Có thể hái được rồi', en: 'May be ready to pick', zh: '可以采收了' })}
              </span>
            </span>
          )}
        </span>
      </button>
      <div className="px-3.5 pb-3.5 sm:px-4 sm:pb-4">
        {isDue ? (
          <button type="button" onClick={() => onWatered(plant)} aria-label={tx({ vi: `Đã tưới: ${plant.custom_name}`, en: `Watered: ${plant.custom_name}`, zh: `已浇水：${plant.custom_name}` })} className={`${BTN_PRIMARY} w-full`}>
            <Droplets className="h-4 w-4" aria-hidden />
            {tx({ vi: 'Đã tưới', en: 'Watered', zh: '已浇水' })}
          </button>
        ) : (
          <p className={`flex min-h-[44px] items-center gap-2 text-sm ${MUTED}`}>
            {wateredToday ? <Check className="h-4 w-4 shrink-0 text-herbal-600" aria-hidden /> : <Droplets className="h-4 w-4 shrink-0 text-sky-700 dark:text-sky-300" aria-hidden />}
            {tx({ vi: `Tưới tiếp: ${formatDay(due).toLowerCase()}`, en: `Next water: ${formatDay(due)}`, zh: `下次浇水：${formatDay(due)}` })}
          </p>
        )}
      </div>
    </article>
  );
};
