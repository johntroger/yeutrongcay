import React, { useEffect, useMemo, useReducer, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEED_PLANTS } from '../../data/plants.ts';
import { SEASONAL_CALENDAR_DATA, type RegionKey } from '../../data/seasonalCalendar.ts';
import { monthName } from '../../data/cropCalendarContent.ts';
import { getPlantDetailPath } from '../../config/ecosystemRegistry.ts';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { loadPlantTranslations, localizePlant } from '../../i18n/plantTranslationsLazy.ts';
import type { Plant } from '../../types/index.ts';
import { matchGardenPlantToSeedPlant } from '../../utils/gardenSeasonalIntegration.ts';
import { tx } from '../../utils/localeUtils.ts';
import { readGardenPlants, savePlantToGarden } from './gardenActions.ts';
import { BTN_SECONDARY, CARD, FOCUS, L, MUTED, Section, toInputDate } from './shared.tsx';

interface Props {
  month: number;
  region: RegionKey;
  /** Tăng lên mỗi khi trang vừa thêm cây, để đọc lại vườn */
  revision: number;
  onAdded: (name: string, ok: boolean) => void;
}

/** Tách riêng và nạp khi cuộn tới, vì cần toàn bộ dữ liệu cây */
const GardenThisMonth: React.FC<Props> = ({ month, region, revision, onAdded }) => {
  const { language } = useLanguage();
  const [, refresh] = useReducer((n: number) => n + 1, 0);
  const [failed, setFailed] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (language !== 'vi') loadPlantTranslations().then(refresh).catch(() => {});
  }, [language]);

  const garden = useMemo(
    () => readGardenPlants().map((g) => ({ garden: g, seed: matchGardenPlantToSeedPlant(g, SEED_PLANTS) })),
    [revision],
  );
  const recommended = SEASONAL_CALENDAR_DATA[month].regions[region].recommended_plant_ids
    .map((id) => SEED_PLANTS.find((p) => p.id === id))
    .filter((p): p is Plant => Boolean(p));

  const add = async (plant: Plant) => {
    const name = localizePlant(plant, language).common_name;
    const ok = await savePlantToGarden({
      plant_id: plant.id,
      custom_name: name,
      species_name: plant.scientific_name,
      planted_date: toInputDate(new Date()),
      cover_image_url: plant.image_url || '/logo.jpg',
      watering_interval_days: plant.category === 'herb' ? 1 : 2,
    });
    onAdded(name, ok);
  };

  return (
    <Section
      id="vuon-va-cay-lau-nam"
      title={tx({ vi: 'Cây lâu năm và vườn của bạn', en: 'Perennials and your garden', zh: '多年生植物与您的花园' })}
      intro={tx({
        vi: `Cây thuốc, cây ăn quả và cây cảnh hợp trồng hoặc chăm trong ${L(monthName(month))}.`,
        en: `Herbs, fruit trees and ornamentals to plant or tend in ${L(monthName(month))}.`,
        zh: `${L(monthName(month))}适合栽种或养护的草药、果树和观赏植物。`,
      })}
    >
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {recommended.map((p) => {
          const plant = localizePlant(p, language);
          return (
            <li key={p.id} className={`${CARD} flex flex-col overflow-hidden`}>
              <Link to={getPlantDetailPath(p)} className={`block flex-1 ${FOCUS}`}>
                {failed.has(p.id) ? (
                  <span className="block aspect-[4/3] bg-forest-100 dark:bg-white/5" />
                ) : (
                  <img
                    src={p.image_url}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={() => setFailed((s) => new Set(s).add(p.id))}
                    className="aspect-[4/3] w-full bg-forest-100 object-cover dark:bg-white/5"
                  />
                )}
                <span className="block p-3">
                  <span className="block text-sm font-bold leading-snug text-forest-950 dark:text-cream-50">{plant.common_name}</span>
                  <span className={`block text-xs italic ${MUTED}`}>{p.scientific_name}</span>
                </span>
              </Link>
              <button type="button" onClick={() => add(p)} className={`min-h-[44px] border-t border-forest-100 text-sm font-bold text-herbal-700 hover:bg-forest-50 dark:border-white/10 dark:text-herbal-500 dark:hover:bg-white/5 ${FOCUS}`}>
                {tx({ vi: 'Thêm vào vườn', en: 'Add to garden', zh: '加入花园' })}
              </button>
            </li>
          );
        })}
      </ul>

      <div className={`${CARD} p-5 sm:p-6`}>
        <h3 className="font-serif text-xl font-bold text-forest-950 dark:text-cream-50">{tx({ vi: 'Cây bạn đang trồng', en: 'Plants you are growing', zh: '您正在种的植物' })}</h3>
        {garden.length ? (
          <ul className="mt-3 divide-y divide-forest-100 dark:divide-white/10">
            {garden.slice(0, 8).map(({ garden: g, seed }) => {
              const best = seed?.seasonality?.best_months ?? [];
              return (
                <li key={g.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
                  <span className="text-base font-bold text-forest-950 dark:text-cream-50">{g.custom_name}</span>
                  <span className={`text-sm ${MUTED}`}>
                    {!best.length
                      ? tx({ vi: 'Chưa có dữ liệu mùa vụ', en: 'No season data yet', zh: '暂无季节数据' })
                      : best.includes(month)
                        ? tx({ vi: 'Đang mùa lớn mạnh, có thể bón và nhân giống', en: 'Peak season, good for feeding and propagating', zh: '正值旺季，可施肥和繁殖' })
                        : tx({ vi: 'Ngoài mùa chính, giữ ẩm vừa phải và bón nhẹ', en: 'Off season, water moderately and feed lightly', zh: '非旺季，适度浇水、少施肥' })}
                  </span>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className={`mt-2 text-base ${MUTED}`}>
            {tx({
              vi: 'Vườn chưa có cây nào. Thêm một cây để biết tháng này nên thúc hay nên giữ sức.',
              en: 'Your garden is empty. Add a plant to see whether to push growth or hold back this month.',
              zh: '花园里还没有植物。添加后可查看本月该促长还是养护。',
            })}
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/vuon-cua-toi" className={BTN_SECONDARY}>{tx({ vi: 'Mở vườn của tôi', en: 'Open my garden', zh: '打开我的花园' })}</Link>
          <Link to="/bac-si-cay-trong" className={BTN_SECONDARY}>{tx({ vi: 'Hỏi bác sĩ cây', en: 'Ask the plant doctor', zh: '咨询植物医生' })}</Link>
        </div>
      </div>
    </Section>
  );
};

export default GardenThisMonth;
