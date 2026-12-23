import React from 'react';
import { Link } from 'react-router-dom';
import { Bug, Calendar, Check, CloudSun, Lightbulb, Plus } from 'lucide-react';
import type { MonthSeasonalData, RegionKey } from '../../data/seasonalCalendar.ts';
import { SEED_PLANTS } from '../../data/plants.ts';
import { BTN_SECONDARY, CARD, FOCUS, MUTED, Segmented } from '../../features/calendar/shared.tsx';
import { INPUT } from '../../features/garden/careUi.tsx';
import { localizePlant } from '../../i18n/plantTranslationsLazy.ts';
import { detectPathnameLanguage, tx } from '../../utils/localeUtils.ts';

export interface GardenTasksTabProps {
  region: RegionKey;
  onSelectRegion: (r: RegionKey) => void;
  month: number;
  currentMonth: number;
  onSelectMonth: (m: number) => void;
  /** Đã bản địa hóa theo ngôn ngữ trang */
  monthData: MonthSeasonalData;
  completed: Record<string, boolean>;
  claimed: Record<string, boolean>;
  onToggleTask: (index: number) => void;
  onAddSeedPlant: (seedId: string) => void;
}

const H2 = 'font-serif text-xl sm:text-2xl font-bold text-forest-950 dark:text-cream-50';

export const monthName = (m: number): string =>
  tx({ vi: `Tháng ${m}`, en: new Date(2000, m - 1, 1).toLocaleString('en-GB', { month: 'long' }), zh: `${m}月` });

export const regionName = (r: RegionKey): string =>
  ({
    north: tx({ vi: 'Miền Bắc', en: 'North', zh: '北部' }),
    central: tx({ vi: 'Miền Trung', en: 'Central', zh: '中部' }),
    south: tx({ vi: 'Miền Nam', en: 'South', zh: '南部' }),
  })[r];

export const GardenTasksTab: React.FC<GardenTasksTabProps> = ({ region, onSelectRegion, month, currentMonth, onSelectMonth, monthData, completed, claimed, onToggleTask, onAddSeedPlant }) => {
  const guide = monthData.regions[region];
  const keyOf = (i: number) => `${month}_${region}_${i}`;
  const done = guide.tasks.filter((_, i) => completed[keyOf(i)]).length;
  const lang = detectPathnameLanguage();
  const seeds = guide.recommended_plant_ids.flatMap((id) => SEED_PLANTS.filter((p) => p.id === id)).map((p) => localizePlant(p, lang));

  const facts = [
    { icon: CloudSun, title: tx({ vi: 'Thời tiết', en: 'Climate', zh: '气候' }), text: `${guide.climate_tag}. ${guide.climate_desc}` },
    { icon: Bug, title: tx({ vi: 'Sâu bệnh cần để ý', en: 'Pests to watch', zh: '注意病虫害' }), text: guide.pest_alert },
    { icon: Lightbulb, title: tx({ vi: 'Mẹo tháng này', en: 'Tip of the month', zh: '本月小贴士' }), text: guide.pro_tip },
  ];

  return (
    <div className="space-y-5">
      <section aria-labelledby="season-title" className={`${CARD} space-y-6 p-4 sm:p-6`}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <h2 id="season-title" className={H2}>
            {tx({ vi: `Việc nên làm: ${monthName(month).toLowerCase()}, ${regionName(region)}`, en: `What to do: ${monthName(month)}, ${regionName(region)}`, zh: `农事：${monthName(month)}，${regionName(region)}` })}
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <select value={month} onChange={(e) => onSelectMonth(Number(e.target.value))} aria-label={tx({ vi: 'Chọn tháng', en: 'Choose month', zh: '选择月份' })} className={`${INPUT} !w-auto font-bold`}>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                <option key={m} value={m}>{monthName(m)}{m === currentMonth ? tx({ vi: ' (tháng này)', en: ' (now)', zh: '（本月）' }) : ''}</option>
              ))}
            </select>
            <Segmented label={tx({ vi: 'Chọn vùng', en: 'Choose region', zh: '选择地区' })} options={(['north', 'central', 'south'] as RegionKey[]).map((r) => ({ value: r, label: regionName(r) }))} value={region} onChange={onSelectRegion} />
          </div>
        </div>

        <div>
          <p className={`mb-2 text-sm ${MUTED}`}>
            {tx({ vi: `Đã xong ${done}/${guide.tasks.length}. Mỗi việc tặng 5 Tim ở lần đánh dấu đầu tiên.`, en: `${done} of ${guide.tasks.length} done. Each task gives 5 Hearts the first time you tick it.`, zh: `已完成${done}/${guide.tasks.length}。每项首次勾选可得5颗爱心。` })}
          </p>
          <ul className="space-y-2">
            {guide.tasks.map((text, i) => {
              const on = Boolean(completed[keyOf(i)]);
              return (
                <li key={text}>
                  <label className={`flex min-h-[52px] cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-base leading-relaxed transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-herbal-600 ${on ? 'border-herbal-600/30 bg-herbal-50 dark:bg-herbal-500/10' : 'border-forest-900/15 hover:bg-forest-50 dark:border-white/15 dark:hover:bg-white/5'}`}>
                    <input type="checkbox" checked={on} onChange={() => onToggleTask(i)} className="sr-only" />
                    <span aria-hidden className={`grid h-6 w-6 shrink-0 place-items-center rounded-lg border-2 ${on ? 'border-herbal-700 bg-herbal-700 text-white' : 'border-forest-900/30 dark:border-white/40'}`}>{on && <Check className="h-4 w-4" strokeWidth={3} />}</span>
                    <span className="flex-1 text-forest-950 dark:text-cream-50">{text}</span>
                    {claimed[keyOf(i)] && <span className={`shrink-0 text-sm ${MUTED}`}>{tx({ vi: 'Đã nhận 5 Tim', en: '5 Hearts earned', zh: '已得5爱心' })}</span>}
                  </label>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="grid gap-5 border-t border-forest-100 pt-5 dark:border-white/10 md:grid-cols-3">
          {facts.map(({ icon: Icon, title, text }) => (
            <div key={title} className="space-y-1.5">
              <h3 className="flex items-center gap-2 text-base font-bold text-forest-950 dark:text-cream-50"><Icon className="h-5 w-5 text-herbal-700 dark:text-herbal-500" aria-hidden />{title}</h3>
              <p className={`text-base leading-relaxed ${MUTED}`}>{text}</p>
            </div>
          ))}
        </div>

        <Link to={`/lich-nong-vu?month=${month}&region=${region}`} className={BTN_SECONDARY}><Calendar className="h-4 w-4" aria-hidden />{tx({ vi: 'Xem Lịch Nông Vụ đầy đủ', en: 'Open the full seasonal calendar', zh: '查看完整农事历' })}</Link>
      </section>

      {seeds.length > 0 && (
        <section aria-labelledby="seed-title" className={`${CARD} space-y-4 p-4 sm:p-6`}>
          <h2 id="seed-title" className={H2}>{tx({ vi: `Cây hợp trồng ${monthName(month).toLowerCase()}`, en: `Good to plant in ${monthName(month)}`, zh: `${monthName(month)}适合种植` })}</h2>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {seeds.map((seed) => (
              <li key={seed.id} className="flex flex-col gap-2">
                <img src={seed.image_url} alt={seed.common_name} loading="lazy" className="aspect-square w-full rounded-2xl bg-forest-50 object-cover" />
                <p className="flex-1 text-base font-bold leading-snug text-forest-950 dark:text-cream-50">{seed.common_name}</p>
                <button type="button" onClick={() => onAddSeedPlant(seed.id)} aria-label={tx({ vi: `Thêm vào vườn: ${seed.common_name}`, en: `Add to garden: ${seed.common_name}`, zh: `加入花园：${seed.common_name}` })} className={`${BTN_SECONDARY} ${FOCUS}`}>
                  <Plus className="h-4 w-4" aria-hidden />
                  {tx({ vi: 'Thêm', en: 'Add', zh: '添加' })}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};
