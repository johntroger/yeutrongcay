import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import type { AffectedPart, DiseaseCategory } from './types.ts';
import { PLANT_DISEASES } from '../../data/plantDiseases.ts';
import { ORGANIC_RECIPES } from '../../data/organicRecipes.ts';
import { OUTCOME_TEXT, getDiseaseOutcome } from '../../data/clinicSources.ts';
import { normalizeVietnamese } from '../../utils/searchUtils.ts';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { BTN_SECONDARY, CARD, FOCUS, L, MUTED, Section, Segmented } from '../calendar/shared.tsx';
import { INPUT, LABEL } from '../garden/careUi.tsx';
import { CATEGORY_LABEL, PART_OPTIONS, SYMPTOM_BY_ID } from './symptomCatalog.ts';
import { RecipeMix, recipeName, viewDisease, type ClinicLang } from './TreatmentPlan.tsx';

export const DiseaseLibraryTab: React.FC = () => {
  const { language, zhContentRev } = useLanguage();
  const lang = language as ClinicLang;
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | DiseaseCategory>('all');
  const [part, setPart] = useState<'all' | AffectedPart>('all');
  const PAGE_SIZE = 24;
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const resetAndSetQuery = (val: string) => {
    setQuery(val);
    setVisibleCount(PAGE_SIZE);
  };
  const resetAndSetCategory = (val: 'all' | DiseaseCategory) => {
    setCategory(val);
    setVisibleCount(PAGE_SIZE);
  };
  const resetAndSetPart = (val: 'all' | AffectedPart) => {
    setPart(val);
    setVisibleCount(PAGE_SIZE);
  };

  const all = useMemo(
    () =>
      PLANT_DISEASES.map((d) => {
        const view = viewDisease(d, lang);
        const signs = d.symptomIds.map((id) => L(SYMPTOM_BY_ID[id].label));
        return { view, signs, text: normalizeVietnamese([d.nameVi, d.nameEn, view.name, d.scientificName, ...signs, ...view.signs, ...(lang === 'vi' ? d.commonHosts : [])].join(' ')) };
      }),
    [lang, zhContentRev]
  );
  const words = normalizeVietnamese(query).split(/\s+/).filter(Boolean);
  const list = all.filter(({ view, text }) => (category === 'all' || view.entry.category === category) && (part === 'all' || view.entry.affectedParts.includes(part)) && words.every((w) => text.includes(w)));
  const shown = list.slice(0, visibleCount);
  const remaining = Math.max(0, list.length - shown.length);

  const recipe = ORGANIC_RECIPES.find((r) => r.id === params.get('ct')) ?? ORGANIC_RECIPES[0];

  return (
    <div className="space-y-14">
      <div className="space-y-6">
        <div className={`${CARD} grid gap-5 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_240px]`}>
          <div>
            <label htmlFor="tim-benh" className={LABEL}>
              {tx({ vi: 'Tìm theo tên bệnh, dấu hiệu hoặc tên cây', en: 'Search by problem, sign or plant', zh: '按病名、症状或植物搜索' })}
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" aria-hidden />
              <input id="tim-benh" type="search" value={query} onChange={(e) => resetAndSetQuery(e.target.value)} className={`${INPUT} pl-11`} />
            </div>
          </div>
          <div>
            <label htmlFor="cho-benh" className={LABEL}>
              {tx({ vi: 'Chỗ bị bệnh', en: 'Affected part', zh: '受害部位' })}
            </label>
            <select id="cho-benh" value={part} onChange={(e) => resetAndSetPart(e.target.value as typeof part)} className={INPUT}>
              <option value="all">{tx({ vi: 'Tất cả', en: 'All', zh: '全部' })}</option>
              {PART_OPTIONS.map((p) => (
                <option key={p.id} value={p.id}>
                  {L(p.label)}
                </option>
              ))}
            </select>
          </div>
          <div className="lg:col-span-2">
            <Segmented
              label={tx({ vi: 'Nhóm', en: 'Group', zh: '类别' })}
              options={[{ value: 'all', label: tx({ vi: 'Tất cả', en: 'All', zh: '全部' }) }, ...(Object.keys(CATEGORY_LABEL) as DiseaseCategory[]).map((c) => ({ value: c, label: L(CATEGORY_LABEL[c]) }))]}
              value={category}
              onChange={resetAndSetCategory}
            />
          </div>
        </div>

        <p className={`text-base ${MUTED}`} aria-live="polite">
          {tx({ vi: `${list.length} kết quả`, en: `${list.length} ${list.length === 1 ? 'result' : 'results'}`, zh: `${list.length} 条结果` })}
        </p>
        {list.length === 0 ? (
          <div className={`${CARD} space-y-4 p-8 text-center`}>
            <p className="text-lg font-bold text-forest-950 dark:text-cream-50">{tx({ vi: 'Không có bệnh nào khớp', en: 'Nothing matches', zh: '没有匹配结果' })}</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
                setPart('all');
              }}
              className={BTN_SECONDARY}
            >
              {tx({ vi: 'Xóa bộ lọc', en: 'Clear filters', zh: '清除筛选' })}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map(({ view, signs }) => (
                <li key={view.id}>
                  <Link to={`/bac-si-cay-trong/${view.slug}`} className={`${CARD} group flex h-full flex-col overflow-hidden ${FOCUS}`}>
                    <img src={view.entry.imageUrl} alt={view.alt} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                    <span className="flex flex-1 flex-col gap-2 p-5">
                      <span className={`text-sm font-semibold ${MUTED}`}>{L(CATEGORY_LABEL[view.entry.category])}</span>
                      <span className="font-serif text-lg font-bold leading-snug text-forest-950 group-hover:underline dark:text-cream-50">{view.name}</span>
                      <span className="text-base leading-relaxed text-gray-700 dark:text-gray-300">{signs[0]}</span>
                      <span className="mt-auto pt-1 text-sm font-bold text-forest-900 dark:text-cream-100">{L(OUTCOME_TEXT[getDiseaseOutcome(view.id)].label)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {remaining > 0 && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className={BTN_SECONDARY}
                >
                  {tx({
                    vi: `Xem thêm ${Math.min(PAGE_SIZE, remaining)} bệnh (còn ${remaining})`,
                    en: `Show ${Math.min(PAGE_SIZE, remaining)} more (${remaining} left)`,
                    zh: `加载更多 ${Math.min(PAGE_SIZE, remaining)} 项（剩余 ${remaining} 项）`,
                  })}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <Section
        id="cong-thuc"
        title={tx({ vi: 'Tính lượng pha theo bình xịt', en: 'Work out the mix for your sprayer', zh: '按喷壶计算用量' })}
        intro={tx({
          vi: 'Pha vừa đủ dùng trong ngày và thử trên vài lá trước khi phun cả cây. Loại nào ít bằng chứng, trang ghi rõ để bạn cân nhắc.',
          en: 'Mix only what you need that day and test a few leaves first. Where the evidence is thin, we say so.',
          zh: '只配当天所需用量，先在几片叶上试用。证据不足的配方会明确注明。',
        })}
      >
        <div className={`${CARD} space-y-6 p-5 sm:p-7`}>
          <Segmented
            label={tx({ vi: 'Chọn loại', en: 'Choose a mix', zh: '选择配方' })}
            options={ORGANIC_RECIPES.map((r) => ({ value: r.id, label: recipeName(r, lang) }))}
            value={recipe.id}
            onChange={(ct) => setParams({ ct }, { replace: true, preventScrollReset: true })}
          />
          <RecipeMix key={recipe.id} recipe={recipe} steps />
          {recipe.targetDiseaseIds.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-base font-bold text-forest-950 dark:text-cream-100">{tx({ vi: 'Dùng cho', en: 'Used for', zh: '适用于' })}</h4>
              <ul className="flex flex-wrap gap-2">
                {all
                  .filter(({ view }) => recipe.targetDiseaseIds.includes(view.id))
                  .map(({ view }) => (
                    <li key={view.id}>
                      <Link to={`/bac-si-cay-trong/${view.slug}`} className={`inline-flex min-h-[44px] items-center rounded-xl border border-forest-900/20 px-3.5 text-base font-semibold text-forest-900 hover:bg-forest-50 dark:border-white/20 dark:text-cream-100 dark:hover:bg-white/5 ${FOCUS}`}>
                        {view.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </div>
      </Section>
    </div>
  );
};
