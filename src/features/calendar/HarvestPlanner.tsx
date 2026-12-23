import React, { useState } from 'react';
import { CalendarPlus, Download } from 'lucide-react';
import type { RegionKey } from '../../data/seasonalCalendar.ts';
import { CROPS, type Crop, type CropGroup } from '../../data/cropCalendar.ts';
import { GROUP_LABELS, REGION_LABELS, monthName } from '../../data/cropCalendarContent.ts';
import {
  buildIcs,
  cropSteps,
  daysBetween,
  googleCalendarUrl,
  nextBestMonth,
  planForTarget,
  sowLevel,
  sowWindowForTarget,
  type CropStepKey,
  type TargetPlan,
  type TargetStatus,
} from '../../engines/calendar/cropCalendarEngine.ts';
import { downloadIcsFile } from '../../utils/agriculturalCalendarUtils.ts';
import { nextTet } from '../../utils/lunarCalendar.ts';
import { tx } from '../../utils/localeUtils.ts';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, FOCUS, L, MUTED, Section, Segmented, formatDate, formatRange, fromInputDate, toInputDate } from './shared.tsx';

const stepLabel = (key: CropStepKey): string =>
  ({
    sow: tx({ vi: 'Gieo hoặc trồng', en: 'Sow or plant', zh: '播种或栽种' }),
    thin: tx({ vi: 'Tỉa bớt cây con', en: 'Thin seedlings', zh: '间苗' }),
    transplant: tx({ vi: 'Cấy ra chậu lớn', en: 'Transplant', zh: '移栽到大盆' }),
    rooted: tx({ vi: 'Cành bén rễ', en: 'Cuttings rooted', zh: '生根' }),
    sprout: tx({ vi: 'Nhú mầm', en: 'Sprouts appear', zh: '出芽' }),
    feed: tx({ vi: 'Bón thúc lần đầu', en: 'First feed', zh: '首次追肥' }),
    harvest: tx({ vi: 'Thu lứa đầu', en: 'First harvest', zh: '首次采收' }),
  })[key];

const STATUS_ORDER: TargetStatus[] = ['now', 'tight', 'later'];
const statusLabel = (s: TargetStatus): string =>
  ({
    now: tx({ vi: 'Gieo ngay', en: 'Sow now', zh: '现在就种' }),
    tight: tx({ vi: 'Sát nút, chỉ kịp nếu cây lớn nhanh', en: 'Tight, only if growth is fast', zh: '时间紧，长得快才赶得上' }),
    later: tx({ vi: 'Chưa tới lúc gieo', en: 'Sow later', zh: '稍后再种' }),
    late: tx({ vi: 'Đã trễ', en: 'Too late', zh: '已来不及' }),
  })[s];

const GROUPS: CropGroup[] = ['leaf', 'herb', 'fruit', 'root', 'flower'];

interface Props {
  region: RegionKey;
  today: Date;
  cropId: string;
  onCrop: (id: string) => void;
  onOpenCrop: (c: Crop) => void;
  onAdd: (c: Crop, sow: Date) => void;
}

export const HarvestPlanner: React.FC<Props> = ({ region, today, cropId, onCrop, onOpenCrop, onAdd }) => {
  const tet = nextTet(today);
  const [mode, setMode] = useState<'sow' | 'harvest'>('sow');
  const [sowInput, setSowInput] = useState(() => toInputDate(today));
  const [targetInput, setTargetInput] = useState(() => toInputDate(tet));
  const crop = CROPS.find((c) => c.id === cropId) ?? CROPS[0];
  const picked = fromInputDate(mode === 'sow' ? sowInput : targetInput);
  const sowWindow = picked && mode === 'harvest' ? sowWindowForTarget(crop, picked) : null;
  // Hạn chắc chắn đã qua nhưng giống nhanh còn kịp thì tính từ hôm nay. Trễ hẳn thì không hiện mốc
  const sowDate = !sowWindow
    ? picked
    : daysBetween(today, sowWindow.until) >= 0
      ? sowWindow.until
      : daysBetween(today, sowWindow.fastest) >= 0
        ? today
        : null;
  const steps = sowDate ? cropSteps(crop, sowDate) : [];
  const plans = planForTarget(region, tet, today);
  const inputClass = `mt-1.5 block min-h-[44px] w-full rounded-xl border border-forest-900/20 bg-white px-3 text-base text-forest-950 dark:border-white/20 dark:bg-charcoal-900 dark:text-cream-50 dark:[color-scheme:dark] ${FOCUS}`;

  const seasonNote = (d: Date): string => {
    const m = d.getMonth() + 1;
    const level = sowLevel(crop, region, m);
    const args = { month: L(monthName(m)), place: L(REGION_LABELS[region]) };
    if (level === 2) return tx({ vi: `${args.month.replace('t', 'T')} là thời điểm chính của cây này ở ${args.place.replace('M', 'm')}.`, en: `${args.month} is prime time for this crop in ${args.place}.`, zh: `${args.month}是该作物在${args.place}的最佳播种期。` });
    if (level === 1) return tx({ vi: `${args.month.replace('t', 'T')} vẫn gieo được ở ${args.place.replace('M', 'm')} nhưng cây có thể chậm hơn dự kiến.`, en: `${args.month} is possible in ${args.place}, but growth may run slower than planned.`, zh: `${args.month}在${args.place}可以种，但生长可能比预计慢。` });
    const next = nextBestMonth(crop, region, m);
    return (
      tx({ vi: `${args.month.replace('t', 'T')} không hợp để gieo cây này ở ${args.place.replace('M', 'm')}.`, en: `${args.month} is a poor time to sow this crop in ${args.place}.`, zh: `${args.month}在${args.place}不适合播种该作物。` }) +
      (next ? tx({ vi: ` Nên đợi ${L(monthName(next))}.`, en: ` Wait for ${L(monthName(next))}.`, zh: `建议等到${L(monthName(next))}。` }) : '')
    );
  };

  const headline = (): string => {
    if (!picked) return tx({ vi: 'Hãy chọn một ngày.', en: 'Pick a date.', zh: '请选择日期。' });
    if (!sowWindow) {
      const h = steps[steps.length - 1];
      return tx({ vi: `Thu lứa đầu khoảng ${formatRange(h.from, h.to)}.`, en: `First harvest around ${formatRange(h.from, h.to)}.`, zh: `首次采收约在${formatRange(h.from, h.to)}。` });
    }
    const left = daysBetween(today, sowWindow.until);
    if (left >= 0) return tx({ vi: `Gieo từ ${formatRange(sowWindow.from, sowWindow.until)}.`, en: `Sow between ${formatDate(sowWindow.from)} and ${formatDate(sowWindow.until)}.`, zh: `请在${formatRange(sowWindow.from, sowWindow.until)}播种。` });
    if (daysBetween(today, sowWindow.fastest) >= 0) return tx({ vi: `Sát ngày. Gieo ngay hôm nay, trễ nhất ${formatDate(sowWindow.fastest)}, và chọn giống ngắn ngày.`, en: `It is tight. Sow today, ${formatDate(sowWindow.fastest)} at the latest, and pick a fast variety.`, zh: `时间很紧。请今天就播种，最晚${formatDate(sowWindow.fastest)}，并选早熟品种。` });
    return tx({ vi: `Đã trễ. Đáng ra phải gieo trước ${formatDate(sowWindow.fastest)}. Hãy mua cây con hoặc chọn cây ngắn ngày hơn.`, en: `Too late. It needed sowing by ${formatDate(sowWindow.fastest)}. Buy young plants or choose a faster crop.`, zh: `已来不及，需要在${formatDate(sowWindow.fastest)}前播种。可以买苗，或选生长期更短的作物。` });
  };

  const events = steps.map((s) => ({
    uid: `${crop.id}-${s.key}-${toInputDate(s.from)}`,
    date: s.from,
    title: `${stepLabel(s.key)}: ${L(crop.name)}`,
    description: s.key === 'harvest' ? tx({ vi: `Dự kiến thu từ ${formatRange(s.from, s.to)}.`, en: `Expected harvest ${formatRange(s.from, s.to)}.`, zh: `预计采收期${formatRange(s.from, s.to)}。` }) : L(crop.tip),
  }));

  const late = CROPS.length - plans.filter((p) => p.status !== 'late').length;

  return (
    <Section
      id="kip-tet"
      title={tx({ vi: 'Tính ngày gieo và ngày thu', en: 'Plan sowing and harvest dates', zh: '计算播种与收获日期' })}
      intro={tx({
        vi: 'Chọn cây và ngày bạn định gieo, hoặc ngày bạn muốn có rau để hái.',
        en: 'Choose a crop and the day you will sow, or the day you want to harvest.',
        zh: '选择作物，再选打算播种的日期，或希望采收的日期。',
      })}
    >
      <div className={`${CARD} grid gap-6 p-5 sm:p-7 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10`}>
        <div className="space-y-4">
          <Segmented
            label={tx({ vi: 'Cách tính', en: 'Calculation', zh: '计算方式' })}
            options={[
              { value: 'sow', label: tx({ vi: 'Theo ngày gieo', en: 'From sowing', zh: '按播种日' }) },
              { value: 'harvest', label: tx({ vi: 'Theo ngày thu', en: 'From harvest', zh: '按收获日' }) },
            ]}
            value={mode}
            onChange={setMode}
          />
          <label className="block text-sm font-bold text-forest-950 dark:text-cream-50">
            {tx({ vi: 'Cây trồng', en: 'Crop', zh: '作物' })}
            <select value={crop.id} onChange={(e) => onCrop(e.target.value)} className={inputClass}>
              {GROUPS.map((g) => (
                <optgroup key={g} label={L(GROUP_LABELS[g])}>
                  {CROPS.filter((c) => c.group === g).map((c) => (
                    <option key={c.id} value={c.id}>
                      {L(c.name)}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <label className="block text-sm font-bold text-forest-950 dark:text-cream-50">
            {mode === 'sow' ? tx({ vi: 'Ngày gieo', en: 'Sowing date', zh: '播种日期' }) : tx({ vi: 'Ngày muốn thu', en: 'Target harvest date', zh: '目标采收日期' })}
            <input
              type="date"
              value={mode === 'sow' ? sowInput : targetInput}
              onChange={(e) => (mode === 'sow' ? setSowInput : setTargetInput)(e.target.value)}
              className={inputClass}
            />
          </label>
          {mode === 'harvest' && targetInput !== toInputDate(tet) && (
            <button type="button" onClick={() => setTargetInput(toInputDate(tet))} className={BTN_SECONDARY}>
              {tx({ vi: `Chọn mùng 1 Tết (${formatDate(tet)})`, en: `Use Tet (${formatDate(tet)})`, zh: `选大年初一（${formatDate(tet)}）` })}
            </button>
          )}
        </div>

        <div className="space-y-5" aria-live="polite">
          <div className="space-y-2">
            <p className="font-serif text-2xl font-bold text-forest-950 dark:text-cream-50 text-balance">{headline()}</p>
            {sowDate && <p className={`text-base leading-relaxed ${MUTED}`}>{seasonNote(sowDate)}</p>}
          </div>
          {sowDate && (
            <>
              <ol className="grid gap-x-3 gap-y-4 sm:grid-cols-4">
                {steps.map((s) => (
                  <li key={s.key} className={`border-l-4 pl-3 sm:border-l-0 sm:border-t-4 sm:pl-0 sm:pt-3 ${s.key === 'harvest' ? 'border-terracotta-500' : 'border-herbal-600'}`}>
                    <p className="text-sm font-bold text-forest-950 dark:text-cream-50">{stepLabel(s.key)}</p>
                    <p className="text-sm tabular-nums text-gray-700 dark:text-gray-300">{formatRange(s.from, s.to)}</p>
                  </li>
                ))}
              </ol>
              <div className="flex flex-wrap gap-3">
                <a href={googleCalendarUrl(events[events.length - 1])} target="_blank" rel="noopener noreferrer" className={BTN_PRIMARY}>
                  <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                  {tx({ vi: 'Nhắc ngày thu', en: 'Remind me to harvest', zh: '提醒我采收' })}
                </a>
                <button type="button" onClick={() => downloadIcsFile(`${crop.id}.ics`, buildIcs(events))} className={BTN_SECONDARY}>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {tx({ vi: 'Tải cả 4 mốc (.ics)', en: 'Download all 4 dates (.ics)', zh: '下载4个日期 (.ics)' })}
                </button>
                <button type="button" onClick={() => onAdd(crop, sowDate)} className={BTN_SECONDARY}>
                  {tx({ vi: 'Lưu vào vườn', en: 'Save to my garden', zh: '保存到我的花园' })}
                </button>
              </div>
              <p className={`text-sm ${MUTED}`}>
                {tx({
                  vi: 'Các mốc giữa vụ là ước lượng chung. Trời lạnh hoặc thiếu nắng thì cây chậm hơn.',
                  en: 'Mid-season dates are general estimates. Cold or low light slows growth.',
                  zh: '中间日期为一般估算。天冷或光照不足时生长会更慢。',
                })}
              </p>
            </>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-serif text-xl font-bold text-forest-950 dark:text-cream-50">
          {tx({
            vi: `Còn kịp Tết ${tet.getFullYear()} ở ${L(REGION_LABELS[region]).replace('M', 'm')}`,
            en: `Still in time for Tet ${tet.getFullYear()} in ${L(REGION_LABELS[region])}`,
            zh: `${L(REGION_LABELS[region])}还赶得上${tet.getFullYear()}年春节的作物`,
          })}
        </h3>
        <TetList plans={plans} onOpenCrop={onOpenCrop} />
        {late > 0 && (
          <p className={`text-sm ${MUTED}`}>
            {tx({
              vi: `${late} loại còn lại không kịp hoặc trái mùa nên không hiện ở đây.`,
              en: `The other ${late} crops are too late or out of season, so they are not listed.`,
              zh: `其余${late}种已来不及或不当季，未列出。`,
            })}
          </p>
        )}
      </div>
    </Section>
  );
};

const TetList: React.FC<{ plans: TargetPlan[]; onOpenCrop: (c: Crop) => void }> = ({ plans, onOpenCrop }) => {
  const columns = STATUS_ORDER.map((s) => ({ status: s, items: plans.filter((p) => p.status === s) })).filter((c) => c.items.length);
  if (!columns.length) {
    return (
      <p className={`${CARD} p-6 text-base ${MUTED}`}>
        {tx({
          vi: 'Không còn cây nào kịp Tết này nếu gieo từ hạt. Bạn có thể mua cây con hoặc chậu cây đã lớn.',
          en: 'No crop sown from seed can make this Tet. Consider young plants or established pots.',
          zh: '现在从种子开始已赶不上今年春节，可以购买种苗或成株盆栽。',
        })}
      </p>
    );
  }
  return (
    <div className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
      {columns.map(({ status, items }) => (
        <div key={status} className={`${CARD} p-5`}>
          <h4 className="text-base font-bold text-forest-950 dark:text-cream-50">{statusLabel(status)}</h4>
          <ul className="mt-2 divide-y divide-forest-100 dark:divide-white/10">
            {items.map((p) => (
              <li key={p.crop.id}>
                <button type="button" onClick={() => onOpenCrop(p.crop)} className={`flex min-h-[44px] w-full items-center justify-between gap-3 py-2 text-left text-sm ${FOCUS}`}>
                  <span className="font-bold text-forest-900 dark:text-cream-100">{L(p.crop.name)}</span>
                  <span className={`shrink-0 text-right tabular-nums ${MUTED}`}>
                    {status === 'later'
                      ? formatRange(p.sowFrom, p.sowUntil)
                      : status === 'now'
                        ? tx({ vi: `chậm nhất ${formatDate(p.sowUntil)}`, en: `by ${formatDate(p.sowUntil)}`, zh: `最晚${formatDate(p.sowUntil)}` })
                        : tx({ vi: `cần ${p.crop.days[0]} ngày trở lên`, en: `needs ${p.crop.days[0]}+ days`, zh: `至少需${p.crop.days[0]}天` })}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};
