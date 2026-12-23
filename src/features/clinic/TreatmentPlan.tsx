import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Check, ExternalLink, ShieldCheck } from 'lucide-react';
import type { Plant } from '../../types/index.ts';
import type { ClinicHistoryRecord, OrganicRecipe, PlantDiseaseEntry } from './types.ts';
import { PLANT_DISEASES } from '../../data/plantDiseases.ts';
import { ORGANIC_RECIPES } from '../../data/organicRecipes.ts';
import { SEED_PLANTS } from '../../data/plants.ts';
import { DISEASE_SOURCES, EVIDENCE_LABEL, OUTCOME_TEXT, RECIPE_EVIDENCE, getDiseaseOutcome, type ClinicSource, type DiseaseOutcome } from '../../data/clinicSources.ts';
import { calculateOrganicDosage } from '../../engines/clinic/diagnosticEngine.ts';
import { buildIcs } from '../../engines/calendar/cropCalendarEngine.ts';
import { localizePlant } from '../../i18n/plantTranslationsLazy.ts';
import { overlayZhDisease, overlayZhRecipe } from '../../services/zhContentService.ts';
import { getPlantDetailPath } from '../../config/ecosystemRegistry.ts';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { CARD, FOCUS, L, MUTED, Segmented, formatDate } from '../calendar/shared.tsx';

export type ClinicLang = 'vi' | 'en' | 'zh';
export const clinicLang = (): ClinicLang => tx({ vi: 'vi', en: 'en', zh: 'zh' });

export const HEADING = 'font-serif text-xl font-bold text-forest-950 dark:text-cream-50 text-balance';
export const BODY = 'text-base leading-relaxed text-gray-700 dark:text-gray-300';
export const LINK = `font-bold text-herbal-700 underline underline-offset-4 hover:text-forest-900 dark:text-herbal-500 dark:hover:text-cream-100 rounded ${FOCUS}`;

/** Hồ sơ bệnh đọc theo ngôn ngữ đang xem, các trường đã chọn sẵn vi hoặc en/zh */
export interface DiseaseView {
  id: string;
  slug: string;
  entry: PlantDiseaseEntry;
  name: string;
  alt: string;
  signs: string[];
  cause: string;
  steps: string[];
  milestones: { day: number; label: string; action: string }[];
  prevention: string;
  safety: string;
  checks: string[];
}

export function viewDisease(raw: PlantDiseaseEntry, lang: ClinicLang): DiseaseView {
  const e = overlayZhDisease(raw, lang);
  const vi = lang === 'vi';
  return {
    id: e.id,
    slug: e.slug,
    entry: raw,
    name: vi ? e.nameVi : e.nameEn,
    alt: vi ? e.imageAltVi : e.imageAltEn,
    signs: vi ? e.visualSignsVi : e.visualSignsEn,
    cause: vi ? e.causeVi : e.causeEn,
    steps: vi ? e.organicProtocolVi : e.organicProtocolEn,
    milestones: e.recoveryTimeline.map((m) => ({
      day: Number(/\d+/.exec(m.dayLabelVi)?.[0] ?? 1),
      label: vi ? m.dayLabelVi : m.dayLabelEn,
      action: vi ? m.actionVi : m.actionEn,
    })),
    prevention: vi ? e.preventionVi : e.preventionEn,
    safety: vi ? e.safetyNoteVi : e.safetyNoteEn,
    checks: vi ? e.clarifyingQuestionsVi : e.clarifyingQuestionsEn,
  };
}

export const findDisease = (id: string | undefined, lang: ClinicLang): DiseaseView | undefined => {
  const raw = id ? PLANT_DISEASES.find((d) => d.id === id) : undefined;
  return raw && viewDisease(raw, lang);
};

export const recipeName = (recipe: OrganicRecipe, lang: ClinicLang): string => {
  const r = overlayZhRecipe(recipe, lang);
  return lang === 'vi' ? r.nameVi : r.nameEn;
};

/** Ngày thật của một mốc, tính Ngày 1 là ngày bắt đầu */
export const milestoneDate = (start: Date, day: number): Date => new Date(start.getFullYear(), start.getMonth(), start.getDate() + day - 1);

export function downloadReminders(view: DiseaseView, plantName: string, start: Date): void {
  const label = plantName.trim() || view.name;
  const ics = buildIcs(
    view.milestones.map((m) => ({
      uid: `clinic-${view.id}-${start.getTime()}-${m.day}`,
      title: `${label}: ${view.name}, ${m.label}`,
      description: m.action,
      date: milestoneDate(start, m.day),
    }))
  );
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `yeutrongcay-${view.slug}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Bản chữ để sao chép hoặc chia sẻ */
export function planToText(view: DiseaseView, plantName?: string): string {
  return [
    plantName ? `${plantName}: ${view.name}` : view.name,
    '',
    view.cause,
    '',
    tx({ vi: 'Cách xử lý:', en: 'What to do:', zh: '处理方法：' }),
    ...view.steps.map((s, i) => `${i + 1}. ${s}`),
    '',
    tx({ vi: 'Theo dõi:', en: 'Follow up:', zh: '跟进：' }),
    ...view.milestones.map((m) => `${m.label}: ${m.action}`),
    '',
    view.safety,
    `https://yeutrongcay.com/bac-si-cay-trong/${view.slug}`,
  ].join('\n');
}

const OUTCOME_STYLE: Record<DiseaseOutcome, string> = {
  treat: 'bg-forest-50 text-forest-950 dark:bg-white/5 dark:text-cream-100',
  care: 'bg-forest-50 text-forest-950 dark:bg-white/5 dark:text-cream-100',
  minor: 'bg-forest-50 text-forest-950 dark:bg-white/5 dark:text-cream-100',
  urgent: 'bg-amber-100 text-amber-950 dark:bg-amber-900/30 dark:text-amber-100',
  remove: 'bg-red-50 text-red-950 dark:bg-red-900/25 dark:text-red-100',
};

export const OutcomeBanner: React.FC<{ id: string }> = ({ id }) => {
  const outcome = getDiseaseOutcome(id);
  const Icon = outcome === 'urgent' || outcome === 'remove' ? AlertTriangle : ShieldCheck;
  return (
    <div className={`flex gap-3 rounded-2xl p-4 ${OUTCOME_STYLE[outcome]}`}>
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
      <div className="space-y-1">
        <p className="text-base font-bold">{L(OUTCOME_TEXT[outcome].label)}</p>
        <p className="text-base leading-relaxed">{L(OUTCOME_TEXT[outcome].detail)}</p>
      </div>
    </div>
  );
};

export const SourceList: React.FC<{ sources: ClinicSource[] }> = ({ sources }) => (
  <ul className="space-y-1.5">
    {sources.map((s) => (
      <li key={s.url}>
        <a href={s.url} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-[32px] items-baseline gap-1.5 text-base ${LINK}`}>
          <span>
            {s.publisher}: <span lang="en">{s.title}</span>
          </span>
          <ExternalLink className="h-4 w-4 shrink-0 translate-y-0.5" aria-hidden />
        </a>
      </li>
    ))}
  </ul>
);

const VOLUMES = ['0.5', '1', '2', '5', '10'];

/** Một công thức pha kèm ô chọn dung tích bình */
export const RecipeMix: React.FC<{ recipe: OrganicRecipe; steps?: boolean }> = ({ recipe, steps = false }) => {
  const { language } = useLanguage();
  const lang = language as ClinicLang;
  const [volume, setVolume] = useState('1');
  const r = overlayZhRecipe(recipe, lang);
  const vi = lang === 'vi';
  const mix = calculateOrganicDosage(recipe.id, Number(volume));
  const evidence = RECIPE_EVIDENCE[recipe.id];
  const number = new Intl.NumberFormat(vi ? 'vi-VN' : 'en-US', { maximumFractionDigits: 2 });

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <h4 className="text-lg font-bold text-forest-950 dark:text-cream-50">{vi ? r.nameVi : r.nameEn}</h4>
        <p className={BODY}>{vi ? r.summaryVi : r.summaryEn}</p>
        <p className={`text-base ${MUTED}`}>
          <span className="font-bold text-forest-950 dark:text-cream-100">{L(EVIDENCE_LABEL[evidence.level])}</span>
          {tx({ vi: ', theo ', en: ', per ', zh: '，依据 ' })}
          {evidence.sources.map((s, i) => (
            <React.Fragment key={s.url}>
              {i > 0 && ', '}
              <a href={s.url} target="_blank" rel="noopener noreferrer" className={LINK}>
                {s.publisher}
              </a>
            </React.Fragment>
          ))}
          .
        </p>
      </div>
      <div className="space-y-2">
        <p className="text-sm font-bold text-forest-950 dark:text-cream-100">{tx({ vi: 'Dung tích bình xịt', en: 'Sprayer size', zh: '喷壶容量' })}</p>
        <Segmented
          label={tx({ vi: 'Dung tích bình xịt', en: 'Sprayer size', zh: '喷壶容量' })}
          options={VOLUMES.map((v) => ({ value: v, label: `${number.format(Number(v))} L` }))}
          value={volume}
          onChange={setVolume}
        />
      </div>
      <table className="w-full max-w-xl text-left text-base">
        <caption className="sr-only">{tx({ vi: 'Lượng cần pha', en: 'Amounts to mix', zh: '配制用量' })}</caption>
        <tbody className="divide-y divide-forest-100 dark:divide-white/10">
          {mix?.ingredients.map((ing, i) => {
            const label = r.ingredients[i];
            return (
              <tr key={ing.nameEn}>
                <th scope="row" className="py-2.5 pr-4 font-normal text-gray-700 dark:text-gray-300">
                  {vi ? label.nameVi : label.nameEn}
                </th>
                <td className="whitespace-nowrap py-2.5 text-right font-bold tabular-nums text-forest-950 dark:text-cream-50">
                  {number.format(ing.totalAmount)} {vi ? label.unitVi : label.unitEn}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {steps && (
        <ol className={`list-decimal space-y-2 pl-5 ${BODY}`}>
          {(vi ? r.prepStepsVi : r.prepStepsEn).map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      )}
      <dl className="grid gap-4 text-base sm:grid-cols-2">
        <div>
          <dt className="font-bold text-forest-950 dark:text-cream-100">{tx({ vi: 'Phun lúc nào', en: 'When to apply', zh: '何时使用' })}</dt>
          <dd className={BODY}>{vi ? r.applicationTimingVi : r.applicationTimingEn}</dd>
        </div>
        <div>
          <dt className="font-bold text-forest-950 dark:text-cream-100">{tx({ vi: 'Bao lâu lặp lại', en: 'How often', zh: '多久一次' })}</dt>
          <dd className={BODY}>{vi ? r.frequencyVi : r.frequencyEn}</dd>
        </div>
      </dl>
      <p className={BODY}>
        <span className="font-bold text-forest-950 dark:text-cream-100">{tx({ vi: 'Lưu ý: ', en: 'Take care: ', zh: '注意：' })}</span>
        {vi ? r.warningsVi : r.warningsEn}
      </p>
    </div>
  );
};

/** Chỉ nhận cây có tên bắt đầu đúng bằng tên ký chủ (tính cả dấu), để không nối nhầm sang cây khác */
export function findHostPlant(host: string): Plant | undefined {
  // "Lan" là họ lan nói chung, còn Từ điển chỉ có Lan Ý, một cây khác họ
  if (host === 'Lan') return undefined;
  const want = `${host.toLowerCase()} `;
  return SEED_PLANTS.find((p) => {
    const name = `${p.common_name.toLowerCase()} `;
    return name.startsWith(want) || name.replace(/^hoa /, '').startsWith(want);
  });
}

/** Cây dễ gặp bệnh này, nối sang trang cây nếu Từ điển có */
export const HostPlants: React.FC<{ entry: PlantDiseaseEntry }> = ({ entry }) => {
  const { language, zhContentRev } = useLanguage();
  const lang = language as ClinicLang;
  const plants = useMemo(() => {
    const seen = new Map<string, Plant>();
    for (const host of entry.commonHosts) {
      const p = findHostPlant(host);
      if (p && !seen.has(p.id)) seen.set(p.id, localizePlant(p, lang));
    }
    return [...seen.values()].slice(0, 8);
  }, [entry, lang, zhContentRev]);
  if (plants.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {plants.map((p) => (
        <li key={p.id}>
          <Link to={getPlantDetailPath(p)} className={`inline-flex min-h-[44px] items-center rounded-xl border border-forest-900/20 px-3.5 text-base font-semibold text-forest-900 hover:bg-forest-50 dark:border-white/20 dark:text-cream-100 dark:hover:bg-white/5 ${FOCUS}`}>
            {p.common_name}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export const Milestones: React.FC<{ items: DiseaseView['milestones']; start?: Date; done?: number[]; onToggle?: (i: number) => void }> = ({ items, start, done = [], onToggle }) => (
  <ol className="space-y-3">
    {items.map((m, i) => {
      const checked = done.includes(i);
      const text = (
        <span className="min-w-0">
          <span className="block text-base font-bold text-forest-950 dark:text-cream-50">
            {m.label}
            {start && <span className={`font-normal ${MUTED}`}> ({formatDate(milestoneDate(start, m.day))})</span>}
          </span>
          <span className={`block ${BODY} ${checked ? 'line-through opacity-70' : ''}`}>{m.action}</span>
        </span>
      );
      return (
        <li key={`${m.day}-${i}`}>
          {onToggle ? (
            <label className="flex cursor-pointer gap-3 rounded-xl py-1">
              <input type="checkbox" checked={checked} onChange={() => onToggle(i)} className={`mt-0.5 h-6 w-6 shrink-0 accent-forest-900 dark:accent-herbal-600 ${FOCUS}`} />
              {text}
            </label>
          ) : (
            <div className="flex gap-3">
              <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-herbal-600" aria-hidden />
              {text}
            </div>
          )}
        </li>
      );
    })}
  </ol>
);

/** Toàn bộ hướng dẫn xử lý của một bệnh, dùng chung cho kết quả khám và trang chi tiết bệnh */
export const TreatmentPlan: React.FC<{ view: DiseaseView; start?: Date; headingLevel?: 'h2' | 'h3' }> = ({ view, start, headingLevel: H = 'h3' }) => {
  const recipes = ORGANIC_RECIPES.filter((r) => view.entry.recommendedRecipeIds.includes(r.id));
  const { language } = useLanguage();
  const [open, setOpen] = useState(recipes[0]?.id);
  useEffect(() => setOpen(recipes[0]?.id), [view.id]);
  const recipe = recipes.find((r) => r.id === open);

  return (
    <div className="space-y-6">
      <OutcomeBanner id={view.id} />
      <div className="grid gap-6 lg:grid-cols-2">
        <section className={`${CARD} space-y-4 p-5 sm:p-7`}>
          <H className={HEADING}>{tx({ vi: 'Việc cần làm', en: 'What to do', zh: '处理步骤' })}</H>
          <ol className="space-y-4">
            {view.steps.map((s, i) => (
              <li key={s} className="flex gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-forest-900 text-sm font-bold text-white dark:bg-herbal-700">{i + 1}</span>
                <span className={`pt-0.5 ${BODY}`}>{s}</span>
              </li>
            ))}
          </ol>
        </section>
        <section className={`${CARD} space-y-4 p-5 sm:p-7`}>
          <H className={HEADING}>{tx({ vi: 'Theo dõi những ngày sau', en: 'Follow up over the next days', zh: '后续观察' })}</H>
          <Milestones items={view.milestones} start={start} />
        </section>
      </div>

      {recipes.length > 0 && (
        <section className={`${CARD} space-y-5 p-5 sm:p-7`}>
          <div className="space-y-2">
            <H className={HEADING}>{tx({ vi: 'Cách pha', en: 'How to mix it', zh: '配制方法' })}</H>
            {recipes.length > 1 && (
              <p className={`text-base ${MUTED}`}>{tx({ vi: 'Chỉ chọn một loại cho mỗi lần phun, không trộn chung.', en: 'Pick one for each round. Do not mix them together.', zh: '每次只用一种，不要混合。' })}</p>
            )}
          </div>
          {recipes.length > 1 && (
            <Segmented
              label={tx({ vi: 'Chọn loại', en: 'Choose a mix', zh: '选择配方' })}
              options={recipes.map((r) => ({ value: r.id, label: recipeName(r, language as ClinicLang) }))}
              value={open ?? recipes[0].id}
              onChange={setOpen}
            />
          )}
          {recipe && <RecipeMix key={recipe.id} recipe={recipe} steps />}
        </section>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <section className={`${CARD} space-y-3 p-5 sm:p-7`}>
          <H className={HEADING}>{tx({ vi: 'An toàn khi dùng và thu hoạch', en: 'Safety and harvest', zh: '使用与采收安全' })}</H>
          <p className={BODY}>{view.safety}</p>
        </section>
        <section className={`${CARD} space-y-3 p-5 sm:p-7`}>
          <H className={HEADING}>{tx({ vi: 'Để không bị lại', en: 'Keep it from coming back', zh: '防止复发' })}</H>
          <p className={BODY}>{view.prevention}</p>
        </section>
      </div>

      <section className="space-y-2 print:hidden">
        <H className="text-base font-bold text-forest-950 dark:text-cream-50">{tx({ vi: 'Nguồn đối chiếu (tiếng Anh)', en: 'Checked against', zh: '参考来源（英文）' })}</H>
        <SourceList sources={DISEASE_SOURCES[view.id]} />
      </section>
    </div>
  );
};

/** Nút sao chép có báo đã chép */
export const CopyButton: React.FC<{ text: () => string; className: string; children: React.ReactNode }> = ({ text, className, children }) => {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={className}
      onClick={() =>
        navigator.clipboard?.writeText(text()).then(
          () => {
            setDone(true);
            setTimeout(() => setDone(false), 2500);
          },
          () => {}
        )
      }
    >
      {done ? <Check className="h-4 w-4" aria-hidden /> : null}
      <span aria-live="polite">{done ? tx({ vi: 'Đã chép', en: 'Copied', zh: '已复制' }) : children}</span>
    </button>
  );
};

/** Hồ sơ bệnh của một lần khám đã lưu. Lần khám bằng AI giữ nguyên chữ AI đã viết */
export const recordView = (rec: ClinicHistoryRecord, lang: ClinicLang): DiseaseView | undefined => findDisease(rec.diagnosis.disease_id, lang);
