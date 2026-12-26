import React, { useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type { AffectedPart, DiseaseCategory } from './types.ts';
import { PLANT_DISEASES } from '../../data/plantDiseases.ts';
import { ORGANIC_RECIPES } from '../../data/organicRecipes.ts';
import { OUTCOME_TEXT, getDiseaseOutcome, type DiseaseOutcome } from '../../data/clinicSources.ts';
import { normalizeVietnamese } from '../../utils/searchUtils.ts';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { BTN_SECONDARY, CARD, FOCUS, L, MUTED, Section, Segmented } from '../calendar/shared.tsx';
import { INPUT, LABEL } from '../garden/careUi.tsx';
import { CATEGORY_LABEL, PART_OPTIONS, SYMPTOM_BY_ID } from './symptomCatalog.ts';
import { RecipeMix, recipeName, viewDisease, type ClinicLang } from './TreatmentPlan.tsx';

const PAGE_SIZE = 9;

type SeverityFilter = 'all' | 'high' | 'medium' | 'low';
type SortMode = 'default' | 'name_asc' | 'severity_desc';

const SEVERITY_RANK: Record<'high' | 'medium' | 'low', number> = {
  high: 3,
  medium: 2,
  low: 1,
};

const OUTCOME_ORDER: DiseaseOutcome[] = ['urgent', 'treat', 'care', 'minor', 'remove'];

function buildPageRange(current: number, total: number): Array<number | 'ellipsis'> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: Array<number | 'ellipsis'> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push('ellipsis');
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export const DiseaseLibraryTab: React.FC = () => {
  const { language, zhContentRev } = useLanguage();
  const lang = language as ClinicLang;
  const [params, setParams] = useSearchParams();
  const gridTopRef = useRef<HTMLDivElement | null>(null);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | DiseaseCategory>('all');
  const [part, setPart] = useState<'all' | AffectedPart>('all');
  const [outcome, setOutcome] = useState<'all' | DiseaseOutcome>('all');
  const [severity, setSeverity] = useState<SeverityFilter>('all');
  const [sortBy, setSortBy] = useState<SortMode>('default');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [jumpInput, setJumpInput] = useState('');

  const rawPage = Number(params.get('page') || '1');
  const requestedPage = Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;

  const setPageParam = (nextPage: number, shouldScroll = false) => {
    const next = new URLSearchParams(params);
    if (nextPage <= 1) {
      next.delete('page');
    } else {
      next.set('page', String(nextPage));
    }
    setParams(next, { replace: false, preventScrollReset: true });
    if (shouldScroll && gridTopRef.current) {
      gridTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const resetPage = () => {
    if (params.has('page')) {
      const next = new URLSearchParams(params);
      next.delete('page');
      setParams(next, { replace: true, preventScrollReset: true });
    }
  };

  const all = useMemo(
    () =>
      PLANT_DISEASES.map((d) => {
        const view = viewDisease(d, lang);
        const signs = d.symptomIds.map((id) => L(SYMPTOM_BY_ID[id].label));
        const itemOutcome = getDiseaseOutcome(d.id);
        return {
          view,
          signs,
          outcome: itemOutcome,
          text: normalizeVietnamese(
            [
              d.nameVi,
              d.nameEn,
              view.name,
              d.scientificName,
              ...signs,
              ...view.signs,
              ...(lang === 'vi' ? d.commonHosts : []),
            ].join(' ')
          ),
        };
      }),
    [lang, zhContentRev]
  );

  const words = useMemo(() => normalizeVietnamese(query).split(/\s+/).filter(Boolean), [query]);

  const queryMatched = useMemo(
    () => (words.length === 0 ? all : all.filter(({ text }) => words.every((w) => text.includes(w)))),
    [all, words]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: 0 };
    for (const item of queryMatched) {
      if (part !== 'all' && !item.view.entry.affectedParts.includes(part)) continue;
      if (outcome !== 'all' && item.outcome !== outcome) continue;
      if (severity !== 'all' && item.view.entry.severity !== severity) continue;
      counts.all++;
      const cat = item.view.entry.category;
      counts[cat] = (counts[cat] || 0) + 1;
    }
    return counts;
  }, [queryMatched, part, outcome, severity]);

  const partCounts = useMemo(() => {
    const counts: Record<string, number> = { all: 0 };
    for (const item of queryMatched) {
      if (category !== 'all' && item.view.entry.category !== category) continue;
      if (outcome !== 'all' && item.outcome !== outcome) continue;
      if (severity !== 'all' && item.view.entry.severity !== severity) continue;
      counts.all++;
      for (const p of item.view.entry.affectedParts) {
        counts[p] = (counts[p] || 0) + 1;
      }
    }
    return counts;
  }, [queryMatched, category, outcome, severity]);

  const outcomeCounts = useMemo(() => {
    const counts: Record<string, number> = { all: 0 };
    for (const item of queryMatched) {
      if (category !== 'all' && item.view.entry.category !== category) continue;
      if (part !== 'all' && !item.view.entry.affectedParts.includes(part)) continue;
      if (severity !== 'all' && item.view.entry.severity !== severity) continue;
      counts.all++;
      counts[item.outcome] = (counts[item.outcome] || 0) + 1;
    }
    return counts;
  }, [queryMatched, category, part, severity]);

  const list = useMemo(() => {
    const filtered = queryMatched.filter(
      ({ view, outcome: itemOutcome }) =>
        (category === 'all' || view.entry.category === category) &&
        (part === 'all' || view.entry.affectedParts.includes(part)) &&
        (outcome === 'all' || itemOutcome === outcome) &&
        (severity === 'all' || view.entry.severity === severity)
    );

    if (sortBy === 'name_asc') {
      return [...filtered].sort((a, b) => a.view.name.localeCompare(b.view.name, lang === 'vi' ? 'vi' : lang === 'zh' ? 'zh-CN' : 'en'));
    }
    if (sortBy === 'severity_desc') {
      return [...filtered].sort(
        (a, b) => SEVERITY_RANK[b.view.entry.severity] - SEVERITY_RANK[a.view.entry.severity]
      );
    }
    return filtered;
  }, [queryMatched, category, part, outcome, severity, sortBy, lang]);

  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const currentPage = Math.min(requestedPage, totalPages);
  const startIdx = (currentPage - 1) * PAGE_SIZE;
  const shown = list.slice(startIdx, startIdx + PAGE_SIZE);
  const rangeStart = list.length === 0 ? 0 : startIdx + 1;
  const rangeEnd = Math.min(list.length, startIdx + PAGE_SIZE);

  const activeFilterCount =
    (query.trim() ? 1 : 0) +
    (category !== 'all' ? 1 : 0) +
    (part !== 'all' ? 1 : 0) +
    (outcome !== 'all' ? 1 : 0) +
    (severity !== 'all' ? 1 : 0);

  const clearAllFilters = () => {
    setQuery('');
    setCategory('all');
    setPart('all');
    setOutcome('all');
    setSeverity('all');
    setSortBy('default');
    resetPage();
  };

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(jumpInput);
    if (!Number.isFinite(parsed)) return;
    const clamped = Math.max(1, Math.min(totalPages, Math.floor(parsed)));
    setJumpInput('');
    setPageParam(clamped, true);
  };

  const recipe = ORGANIC_RECIPES.find((r) => r.id === params.get('ct')) ?? ORGANIC_RECIPES[0];

  const filterItemClass = (active: boolean) =>
    `flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm font-semibold transition ${FOCUS} ${
      active
        ? 'bg-forest-900 text-cream-50 shadow-sm dark:bg-cream-100 dark:text-forest-950'
        : 'text-forest-950 hover:bg-forest-900/5 dark:text-cream-100 dark:hover:bg-white/10'
    }`;

  const countPillClass = (active: boolean) =>
    `shrink-0 rounded-full px-2 py-0.5 text-xs font-bold tabular-nums ${
      active
        ? 'bg-white/20 text-cream-50 dark:bg-forest-900/15 dark:text-forest-950'
        : 'bg-forest-900/10 text-forest-900 dark:bg-white/10 dark:text-cream-200'
    }`;

  const severityLabel = (val: SeverityFilter) => {
    if (val === 'all') return tx({ vi: 'Tất cả', en: 'All', zh: '全部' });
    if (val === 'high') return tx({ vi: 'Nặng', en: 'High', zh: '严重' });
    if (val === 'medium') return tx({ vi: 'Vừa', en: 'Medium', zh: '中等' });
    return tx({ vi: 'Nhẹ', en: 'Low', zh: '轻微' });
  };

  const pageRange = buildPageRange(currentPage, totalPages);

  return (
    <div className="space-y-16">
      <div className="grid items-start gap-6 lg:grid-cols-[290px_minmax(0,1fr)] xl:grid-cols-[310px_minmax(0,1fr)]">
        {/* Mobile filter toggle */}
        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className={`${BTN_SECONDARY} w-full justify-between`}
            aria-expanded={mobileFiltersOpen}
          >
            <span className="inline-flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4" aria-hidden />
              {tx({ vi: 'Bộ lọc kho bệnh', en: 'Filter disease library', zh: '病害库筛选' })}
              {activeFilterCount > 0 && (
                <span className="rounded-full bg-forest-900 px-2 py-0.5 text-xs font-bold text-cream-50 dark:bg-cream-100 dark:text-forest-950">
                  {activeFilterCount}
                </span>
              )}
            </span>
            <span className="text-sm font-semibold">
              {mobileFiltersOpen
                ? tx({ vi: 'Thu gọn', en: 'Hide', zh: '收起' })
                : tx({ vi: 'Mở bộ lọc', en: 'Show filters', zh: '展开筛选' })}
            </span>
          </button>
        </div>

        {/* Left Sidebar Filters */}
        <aside
          aria-label={tx({ vi: 'Bộ lọc kho bệnh', en: 'Disease library filters', zh: '病害筛选栏' })}
          className={`${mobileFiltersOpen ? 'block' : 'hidden'} lg:sticky lg:top-24 lg:block`}
        >
          <div className={`${CARD} space-y-6 p-5`}>
            <div className="flex items-center justify-between gap-2 border-b border-forest-900/10 pb-3.5 dark:border-white/10">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-forest-800 dark:text-cream-200" aria-hidden />
                <h2 className="text-base font-bold text-forest-950 dark:text-cream-50">
                  {tx({ vi: 'Bộ lọc kho bệnh', en: 'Filter library', zh: '病害筛选' })}
                </h2>
                {activeFilterCount > 0 && (
                  <span className="rounded-full bg-forest-900 px-2 py-0.5 text-xs font-bold text-cream-50 dark:bg-cream-100 dark:text-forest-950">
                    {activeFilterCount}
                  </span>
                )}
              </div>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-forest-800 hover:bg-forest-900/10 dark:text-cream-200 dark:hover:bg-white/10 ${FOCUS}`}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                  {tx({ vi: 'Xóa lọc', en: 'Reset', zh: '重置' })}
                </button>
              )}
            </div>

            {/* Search */}
            <div>
              <label htmlFor="tim-benh" className={LABEL}>
                {tx({ vi: 'Tìm kiếm nhanh', en: 'Quick search', zh: '快速搜索' })}
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" aria-hidden />
                <input
                  id="tim-benh"
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    resetPage();
                  }}
                  placeholder={tx({ vi: 'Tên bệnh, cây, dấu hiệu...', en: 'Disease, plant, sign...', zh: '病名、植物、症状...' })}
                  className={`${INPUT} pl-9 pr-9 text-sm`}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      resetPage();
                    }}
                    aria-label={tx({ vi: 'Xóa từ khóa', en: 'Clear search', zh: '清除搜索' })}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-gray-500 hover:text-forest-950 dark:hover:text-cream-50"
                  >
                    <X className="h-4 w-4" aria-hidden />
                  </button>
                )}
              </div>
            </div>

            {/* Group / Category */}
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                {tx({ vi: 'Nhóm bệnh', en: 'Category', zh: '病害类别' })}
              </p>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setCategory('all');
                    resetPage();
                  }}
                  className={filterItemClass(category === 'all')}
                >
                  <span className="truncate">{tx({ vi: 'Tất cả nhóm', en: 'All categories', zh: '全部类别' })}</span>
                  <span className={countPillClass(category === 'all')}>{categoryCounts.all || 0}</span>
                </button>
                {(Object.keys(CATEGORY_LABEL) as DiseaseCategory[]).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      setCategory(c);
                      resetPage();
                    }}
                    className={filterItemClass(category === c)}
                  >
                    <span className="truncate">{L(CATEGORY_LABEL[c])}</span>
                    <span className={countPillClass(category === c)}>{categoryCounts[c] || 0}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Affected Part */}
            <div className="space-y-1.5 border-t border-forest-900/10 pt-4 dark:border-white/10">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                {tx({ vi: 'Chỗ bị bệnh', en: 'Affected part', zh: '受害部位' })}
              </p>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setPart('all');
                    resetPage();
                  }}
                  className={filterItemClass(part === 'all')}
                >
                  <span className="truncate">{tx({ vi: 'Tất cả bộ phận', en: 'All plant parts', zh: '全部部位' })}</span>
                  <span className={countPillClass(part === 'all')}>{partCounts.all || 0}</span>
                </button>
                {PART_OPTIONS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setPart(p.id);
                      resetPage();
                    }}
                    className={filterItemClass(part === p.id)}
                  >
                    <span className="truncate">{L(p.label)}</span>
                    <span className={countPillClass(part === p.id)}>{partCounts[p.id] || 0}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Outcome */}
            <div className="space-y-1.5 border-t border-forest-900/10 pt-4 dark:border-white/10">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                {tx({ vi: 'Hướng xử lý', en: 'Recommended action', zh: '处理建议' })}
              </p>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setOutcome('all');
                    resetPage();
                  }}
                  className={filterItemClass(outcome === 'all')}
                >
                  <span className="truncate">{tx({ vi: 'Tất cả mức độ', en: 'All actions', zh: '全部建议' })}</span>
                  <span className={countPillClass(outcome === 'all')}>{outcomeCounts.all || 0}</span>
                </button>
                {OUTCOME_ORDER.map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => {
                      setOutcome(o);
                      resetPage();
                    }}
                    className={filterItemClass(outcome === o)}
                  >
                    <span className="truncate">{L(OUTCOME_TEXT[o].label)}</span>
                    <span className={countPillClass(outcome === o)}>{outcomeCounts[o] || 0}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Severity */}
            <div className="space-y-2 border-t border-forest-900/10 pt-4 dark:border-white/10">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                {tx({ vi: 'Mức độ nguy hại', en: 'Severity', zh: '危害程度' })}
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {(['all', 'high', 'medium', 'low'] as SeverityFilter[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setSeverity(s);
                      resetPage();
                    }}
                    className={`rounded-xl px-3 py-2 text-center text-xs font-bold transition ${FOCUS} ${
                      severity === s
                        ? 'bg-forest-900 text-cream-50 dark:bg-cream-100 dark:text-forest-950'
                        : 'border border-forest-900/15 text-forest-900 hover:bg-forest-900/5 dark:border-white/15 dark:text-cream-100 dark:hover:bg-white/10'
                    }`}
                  >
                    {severityLabel(s)}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick jump to spray mix calculator */}
            <div className="border-t border-forest-900/10 pt-4 dark:border-white/10">
              <a
                href="#cong-thuc"
                className={`flex w-full items-center justify-center gap-2 rounded-xl border border-forest-900/20 bg-forest-50/70 px-3 py-2.5 text-sm font-bold text-forest-950 transition hover:bg-forest-100 dark:border-white/15 dark:bg-white/5 dark:text-cream-100 dark:hover:bg-white/10 ${FOCUS}`}
              >
                <FlaskConical className="h-4 w-4" aria-hidden />
                {tx({ vi: 'Máy tính pha thuốc sinh học', en: 'Spray mix calculator', zh: '生物制剂配比计算器' })}
              </a>
            </div>
          </div>
        </aside>

        {/* Main Content: Results Bar + 3x3 Grid (9 items/page) + Pagination */}
        <div ref={gridTopRef} className="min-w-0 space-y-6 scroll-mt-24">
          {/* Top toolbar */}
          <div className={`${CARD} flex flex-wrap items-center justify-between gap-4 px-5 py-4`}>
            <p className={`text-sm font-semibold sm:text-base ${MUTED}`} aria-live="polite">
              {list.length > 0
                ? tx({
                    vi: `Hiển thị ${rangeStart}–${rangeEnd} / ${list.length} bệnh · Trang ${currentPage} / ${totalPages}`,
                    en: `Showing ${rangeStart}–${rangeEnd} of ${list.length} · Page ${currentPage} of ${totalPages}`,
                    zh: `显示第 ${rangeStart}–${rangeEnd} / ${list.length} 项 · 第 ${currentPage} / ${totalPages} 页`,
                  })
                : tx({ vi: '0 kết quả', en: '0 results', zh: '0 条结果' })}
            </p>
            <div className="flex items-center gap-2">
              <label htmlFor="sap-xep-benh" className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                {tx({ vi: 'Sắp xếp:', en: 'Sort:', zh: '排序：' })}
              </label>
              <select
                id="sap-xep-benh"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortMode);
                  resetPage();
                }}
                className="min-h-[40px] rounded-xl border border-forest-900/20 bg-white px-3 text-sm font-semibold text-forest-950 dark:border-white/20 dark:bg-charcoal-800 dark:text-cream-100"
              >
                <option value="default">{tx({ vi: 'Mặc định', en: 'Default', zh: '默认' })}</option>
                <option value="name_asc">{tx({ vi: 'Tên A–Z', en: 'Name A–Z', zh: '按名称排序' })}</option>
                <option value="severity_desc">{tx({ vi: 'Mức độ nặng trước', en: 'Highest severity first', zh: '按严重程度优先' })}</option>
              </select>
            </div>
          </div>

          {list.length === 0 ? (
            <div className={`${CARD} space-y-4 p-10 text-center`}>
              <p className="text-lg font-bold text-forest-950 dark:text-cream-50">
                {tx({ vi: 'Không có bệnh nào khớp bộ lọc', en: 'No matching plant problems', zh: '没有符合筛选条件的病害' })}
              </p>
              <button type="button" onClick={clearAllFilters} className={BTN_SECONDARY}>
                {tx({ vi: 'Xóa toàn bộ bộ lọc', en: 'Clear all filters', zh: '清除全部筛选' })}
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {/* 3x3 Grid: 9 diseases per page */}
              <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {shown.map(({ view, signs, outcome: itemOutcome }) => (
                  <li key={view.id}>
                    <Link
                      to={`/bac-si-cay-trong/${view.slug}`}
                      className={`${CARD} group flex h-full flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md ${FOCUS}`}
                    >
                      <div className="relative overflow-hidden bg-forest-950/5 dark:bg-white/5">
                        <img
                          src={view.entry.imageUrl}
                          alt={view.alt}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-forest-950/80 px-2.5 py-1 text-xs font-bold text-cream-50 backdrop-blur-sm">
                          {L(CATEGORY_LABEL[view.entry.category])}
                        </span>
                      </div>
                      <span className="flex flex-1 flex-col gap-2 p-5">
                        <span className="font-serif text-lg font-bold leading-snug text-forest-950 group-hover:underline dark:text-cream-50">
                          {view.name}
                        </span>
                        <span className="line-clamp-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                          {signs[0]}
                        </span>
                        <span className="mt-auto flex items-center justify-between gap-2 pt-2 text-xs font-bold text-forest-900 dark:text-cream-100">
                          <span>{L(OUTCOME_TEXT[itemOutcome].label)}</span>
                          <span className="text-forest-700 group-hover:translate-x-0.5 dark:text-cream-300">→</span>
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Multi-page numbered pagination */}
              {totalPages > 1 && (
                <nav
                  aria-label={tx({ vi: 'Phân trang kho bệnh', en: 'Disease library pagination', zh: '病害库分页' })}
                  className={`${CARD} flex flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6`}
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      disabled={currentPage <= 1}
                      onClick={() => setPageParam(currentPage - 1, true)}
                      className={`inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-forest-900/20 px-3 text-sm font-bold text-forest-950 transition hover:bg-forest-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/20 dark:text-cream-100 dark:hover:bg-white/10 ${FOCUS}`}
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden />
                      {tx({ vi: 'Trước', en: 'Prev', zh: '上一页' })}
                    </button>

                    {pageRange.map((item, idx) =>
                      item === 'ellipsis' ? (
                        <span key={`e-${idx}`} className="px-2 text-sm font-bold text-gray-500" aria-hidden>
                          …
                        </span>
                      ) : (
                        <button
                          key={item}
                          type="button"
                          aria-current={item === currentPage ? 'page' : undefined}
                          onClick={() => setPageParam(item, true)}
                          className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl px-2.5 text-sm font-bold tabular-nums transition ${FOCUS} ${
                            item === currentPage
                              ? 'bg-forest-900 text-cream-50 shadow-sm dark:bg-cream-100 dark:text-forest-950'
                              : 'border border-forest-900/15 text-forest-950 hover:bg-forest-50 dark:border-white/15 dark:text-cream-100 dark:hover:bg-white/10'
                          }`}
                        >
                          {item}
                        </button>
                      )
                    )}

                    <button
                      type="button"
                      disabled={currentPage >= totalPages}
                      onClick={() => setPageParam(currentPage + 1, true)}
                      className={`inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-forest-900/20 px-3 text-sm font-bold text-forest-950 transition hover:bg-forest-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/20 dark:text-cream-100 dark:hover:bg-white/10 ${FOCUS}`}
                    >
                      {tx({ vi: 'Sau', en: 'Next', zh: '下一页' })}
                      <ChevronRight className="h-4 w-4" aria-hidden />
                    </button>
                  </div>

                  <form onSubmit={handleJumpSubmit} className="flex items-center gap-2">
                    <label htmlFor="nhay-trang-benh" className="text-xs font-semibold text-gray-600 dark:text-gray-300">
                      {tx({ vi: 'Tới trang:', en: 'Go to:', zh: '跳转至：' })}
                    </label>
                    <input
                      id="nhay-trang-benh"
                      type="number"
                      min={1}
                      max={totalPages}
                      value={jumpInput}
                      onChange={(e) => setJumpInput(e.target.value)}
                      placeholder={String(currentPage)}
                      className="h-10 w-16 rounded-xl border border-forest-900/20 bg-white px-2.5 text-center text-sm font-bold tabular-nums text-forest-950 dark:border-white/20 dark:bg-charcoal-800 dark:text-cream-100"
                    />
                    <button
                      type="submit"
                      className={`h-10 rounded-xl border border-forest-900/20 px-3 text-xs font-bold text-forest-950 hover:bg-forest-50 dark:border-white/20 dark:text-cream-100 dark:hover:bg-white/10 ${FOCUS}`}
                    >
                      {tx({ vi: 'Đi', en: 'Go', zh: '前往' })}
                    </button>
                  </form>
                </nav>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Organic spray mix calculator */}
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
            onChange={(ct) => {
              const next = new URLSearchParams(params);
              next.set('ct', ct);
              setParams(next, { replace: true, preventScrollReset: true });
            }}
          />
          <RecipeMix key={recipe.id} recipe={recipe} steps />
          {recipe.targetDiseaseIds.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-base font-bold text-forest-950 dark:text-cream-100">
                {tx({ vi: 'Dùng cho', en: 'Used for', zh: '适用于' })}
              </h4>
              <ul className="flex flex-wrap gap-2">
                {all
                  .filter(({ view }) => recipe.targetDiseaseIds.includes(view.id))
                  .map(({ view }) => (
                    <li key={view.id}>
                      <Link
                        to={`/bac-si-cay-trong/${view.slug}`}
                        className={`inline-flex min-h-[44px] items-center rounded-xl border border-forest-900/20 px-3.5 text-base font-semibold text-forest-900 hover:bg-forest-50 dark:border-white/20 dark:text-cream-100 dark:hover:bg-white/5 ${FOCUS}`}
                      >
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
