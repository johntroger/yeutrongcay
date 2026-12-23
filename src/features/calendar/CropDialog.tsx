import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import type { RegionKey } from '../../data/seasonalCalendar.ts';
import { CROP_SOURCES, type Crop } from '../../data/cropCalendar.ts';
import { GROUP_LABELS, REGION_LABELS, REGION_SHORT, START_LABELS, monthName } from '../../data/cropCalendarContent.ts';
import { REGIONS, nextBestMonth, sowLevel } from '../../engines/calendar/cropCalendarEngine.ts';
import { tx } from '../../utils/localeUtils.ts';
import { BTN_PRIMARY, BTN_SECONDARY, FOCUS, L, MUTED } from './shared.tsx';
import { MonthStrip } from './CropMatrix.tsx';

interface Props {
  crop: Crop | null;
  month: number;
  region: RegionKey;
  onClose: () => void;
  onAdd: (c: Crop) => void;
  onPlan: (c: Crop) => void;
}

function verdict(crop: Crop, region: RegionKey, month: number): string {
  const level = sowLevel(crop, region, month);
  const place = tx({ vi: L(REGION_LABELS[region]).replace('M', 'm'), en: L(REGION_LABELS[region]), zh: L(REGION_LABELS[region]) });
  const m = L(monthName(month));
  if (level === 2) return tx({ vi: `Gieo trong ${m} ở ${place} là đúng thời điểm chính.`, en: `${m} is prime time in ${place}.`, zh: `${m}在${place}正是最佳播种期。` });
  const next = nextBestMonth(crop, region, month);
  const wait = next
    ? tx({ vi: ` Thời điểm chính gần nhất là ${L(monthName(next))}.`, en: ` The next prime month is ${L(monthName(next))}.`, zh: `最近的最佳月份是${L(monthName(next))}。` })
    : tx({ vi: ' Miền này không có thời điểm chính cho cây này.', en: ' This crop has no prime month in this region.', zh: '该地区没有适合这种作物的最佳月份。' });
  return (
    (level === 1
      ? tx({ vi: `Gieo trong ${m} ở ${place} vẫn được nhưng cần che chắn hoặc chăm kỹ hơn.`, en: `${m} is possible in ${place} with protection or extra care.`, zh: `${m}在${place}可以种，但需要防护或多照料。` })
      : tx({ vi: `Nên tránh gieo trong ${m} ở ${place}.`, en: `Avoid sowing in ${m} in ${place}.`, zh: `${m}在${place}不宜播种。` })) + wait
  );
}

export const CropDialog: React.FC<Props> = ({ crop, month, region, onClose, onAdd, onPlan }) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (crop && !el.open) el.showModal();
    if (!crop && el.open) el.close();
  }, [crop]);

  const sources = crop ? REGIONS.filter((r) => crop.src?.[r]).map((r) => ({ region: r, ...CROP_SOURCES[crop.src![r]!] })) : [];

  return (
    <dialog
      ref={ref}
      aria-labelledby="crop-dialog-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-[calc(100vw-2rem)] max-w-xl overflow-y-auto overscroll-contain rounded-3xl bg-white p-0 text-forest-950 shadow-2xl backdrop:bg-forest-950/60 dark:bg-charcoal-800 dark:text-cream-50"
      style={{ maxHeight: 'min(88dvh, 860px)' }}
    >
      {crop && (
        <div className="space-y-6 p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="crop-dialog-title" className="font-serif text-2xl font-bold">{L(crop.name)}</h2>
              <p className={`text-sm ${MUTED}`}>{L(GROUP_LABELS[crop.group])}</p>
            </div>
            <button type="button" onClick={onClose} aria-label={tx({ vi: 'Đóng', en: 'Close', zh: '关闭' })} className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl hover:bg-forest-50 dark:hover:bg-white/10 ${FOCUS}`}>
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <p className="text-base leading-relaxed">{verdict(crop, region, month)}</p>

          <div className="space-y-3">
            {REGIONS.map((r) => (
              <div key={r} className="grid grid-cols-[56px_minmax(0,1fr)] items-start gap-3">
                <span className={`pt-0.5 text-sm ${r === region ? 'font-bold' : MUTED}`}>{L(REGION_SHORT[r])}</span>
                <MonthStrip crop={crop} region={r} month={r === region ? month : undefined} />
              </div>
            ))}
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-forest-100 py-5 text-sm dark:border-white/10">
            {[
              [tx({ vi: 'Lứa thu đầu', en: 'First harvest', zh: '首次采收' }), tx({ vi: `${crop.days[0]} đến ${crop.days[1]} ngày`, en: `${crop.days[0]} to ${crop.days[1]} days`, zh: `${crop.days[0]}至${crop.days[1]}天` })],
              [tx({ vi: 'Chậu tối thiểu', en: 'Minimum pot', zh: '最小花盆' }), tx({ vi: `${crop.pot} lít mỗi cây hoặc khóm`, en: `${crop.pot} litres per plant or clump`, zh: `每株或每丛${crop.pot}升` })],
              [tx({ vi: 'Nắng trực tiếp', en: 'Direct sun', zh: '直射阳光' }), tx({ vi: `Từ ${crop.sun} giờ mỗi ngày`, en: `${crop.sun}+ hours a day`, zh: `每天${crop.sun}小时以上` })],
              [tx({ vi: 'Cách bắt đầu', en: 'How to start', zh: '起步方法' }), L(START_LABELS[crop.start])],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className={MUTED}>{k}</dt>
                <dd className="font-bold">{v}</dd>
              </div>
            ))}
          </dl>

          <p className="text-base leading-relaxed">{L(crop.tip)}</p>

          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => onPlan(crop)} className={BTN_PRIMARY}>
              {tx({ vi: 'Tính ngày thu hoạch', en: 'Plan the harvest', zh: '计算收获日期' })}
            </button>
            <button type="button" onClick={() => onAdd(crop)} className={BTN_SECONDARY}>
              {tx({ vi: 'Thêm vào vườn', en: 'Add to my garden', zh: '加入我的花园' })}
            </button>
            {crop.plant && (
              <Link to={crop.plant.path} className={BTN_SECONDARY}>
                {tx({ vi: 'Hồ sơ cây', en: 'Plant profile', zh: '植物档案' })}
              </Link>
            )}
          </div>

          <p className={`text-sm leading-relaxed ${MUTED}`}>
            {sources.map((s) => (
              <React.Fragment key={s.region}>
                {tx({ vi: `${L(REGION_LABELS[s.region])} theo `, en: `${L(REGION_LABELS[s.region])} window from `, zh: `${L(REGION_LABELS[s.region])}依据：` })}
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  {tx({ vi: s.source, en: s.sourceEn, zh: s.sourceEn })}
                </a>
                {tx({ vi: '. ', en: '. ', zh: '。' })}
              </React.Fragment>
            ))}
            {sources.length < 3 &&
              (sources.length
                ? tx({ vi: 'Miền còn lại do ban biên tập ước lượng theo khí hậu.', en: 'Other regions are editorial estimates based on climate.', zh: '其余地区为编辑部根据气候估算。' })
                : tx({ vi: 'Thời điểm do ban biên tập ước lượng theo nhu cầu nhiệt của cây và khí hậu từng miền.', en: 'Windows are editorial estimates based on the crop\'s heat needs and each region\'s climate.', zh: '时间为编辑部根据作物温度需求和各地气候估算。' }))}
          </p>
        </div>
      )}
    </dialog>
  );
};
