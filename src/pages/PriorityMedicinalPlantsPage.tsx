import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  ChevronLeft,
  Search,
  X,
  ExternalLink,
  Download,
  FileCheck2,
  Sprout,
  BookOpen,
  Filter,
  RotateCcw,
  CheckCircle2,
  Layers,
  ChevronDown,
  ChevronUp,
  LayoutGrid,
  Table2,
  Sun,
  Droplets,
  Gauge,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useSEO } from '../utils/useSEO.ts';
import { tx } from '../utils/localeUtils.ts';
import { getPlantDetailPath } from '../config/ecosystemRegistry.ts';
import { localizePlant } from '../i18n/plantTranslationsLazy.ts';
import { MedicalDisclaimer } from '../components/MedicalDisclaimer.tsx';
import { PlantCard } from '../components/PlantCard.tsx';
import type { Plant } from '../types/index.ts';
import {
  PRIORITY_MEDICINAL_FAQS,
  PRIORITY_MEDICINAL_PATH,
  PRIORITY_MEDICINAL_PLANTS,
  PRIORITY_MEDICINAL_POLICY,
  PRIORITY_MEDICINAL_SEO,
  filterPriorityMedicinalPlants,
  getPriorityMedicinalFamilies,
  type PriorityMedicinalFilterMode,
  type PriorityMedicinalPlant,
} from '../data/priorityMedicinalPlants.ts';

const ITEMS_PER_PAGE = 9;

type SunlightFilter = 'all' | 'full_sun' | 'partial_shade' | 'indoor';
type WateringFilter = 'all' | 'daily' | 'moderate' | 'drought_tolerant';
type DifficultyFilter = 'all' | 'easy' | 'medium' | 'hard';

function getLocalizedEntryName(item: PriorityMedicinalPlant, lang: 'vi' | 'en' | 'zh'): string {
  if (lang === 'zh') return item.nameZh;
  if (lang === 'en') return item.nameEn;
  return item.nameVi;
}

function buildPaginationWindow(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push('ellipsis');
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export const PriorityMedicinalPlantsPage: React.FC = () => {
  const { language, isZh, isEn } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [plantById, setPlantById] = useState<Map<string, Plant>>(() => new Map());
  const [expandedStt, setExpandedStt] = useState<number | null>(null);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const resultsTopRef = useRef<HTMLDivElement>(null);

  const query = searchParams.get('q') || '';
  const family = searchParams.get('family') || 'all';
  const rawMode = searchParams.get('mode') || 'all';
  const mode: PriorityMedicinalFilterMode =
    rawMode === 'profiled' || rawMode === 'genus' || rawMode === 'pending' ? rawMode : 'all';
  const viewMode: 'cards' | 'table' = searchParams.get('view') === 'table' ? 'table' : 'cards';

  const rawSun = searchParams.get('sun') || 'all';
  const sunlightFilter: SunlightFilter =
    rawSun === 'full_sun' || rawSun === 'partial_shade' || rawSun === 'indoor' ? rawSun : 'all';
  const rawWater = searchParams.get('water') || 'all';
  const wateringFilter: WateringFilter =
    rawWater === 'daily' || rawWater === 'moderate' || rawWater === 'drought_tolerant' ? rawWater : 'all';
  const rawDiff = searchParams.get('diff') || 'all';
  const difficultyFilter: DifficultyFilter =
    rawDiff === 'easy' || rawDiff === 'medium' || rawDiff === 'hard' ? rawDiff : 'all';

  const rawPage = Number.parseInt(searchParams.get('page') || '1', 10);
  const requestedPage = Number.isFinite(rawPage) && rawPage >= 1 ? rawPage : 1;

  // Lazy-load SEED_PLANTS để giữ bundle khởi tạo nhẹ nhưng vẫn hiển thị đầy đủ PlantCard
  useEffect(() => {
    let active = true;
    import('../data/plants.ts')
      .then((mod) => {
        if (!active) return;
        const map = new Map<string, Plant>();
        for (const p of mod.SEED_PLANTS) {
          map.set(p.id, p);
        }
        setPlantById(map);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const families = useMemo(() => getPriorityMedicinalFamilies(), []);

  const stats = useMemo(() => {
    const total = PRIORITY_MEDICINAL_PLANTS.length;
    const profiled = PRIORITY_MEDICINAL_PLANTS.filter(
      (i) => i.matchedPlantIds && i.matchedPlantIds.length > 0
    ).length;
    const genusCount = PRIORITY_MEDICINAL_PLANTS.filter((i) => i.isGenusLevel).length;
    const totalLinkedProfiles = PRIORITY_MEDICINAL_PLANTS.reduce(
      (sum, i) => sum + (i.matchedPlantIds?.length || 0),
      0
    );
    return {
      total,
      profiled,
      pending: total - profiled,
      genusCount,
      familyCount: families.length,
      totalLinkedProfiles,
    };
  }, [families.length]);

  const filteredItems = useMemo(() => {
    const base = filterPriorityMedicinalPlants(PRIORITY_MEDICINAL_PLANTS, { query, family, mode });
    if (sunlightFilter === 'all' && wateringFilter === 'all' && difficultyFilter === 'all') {
      return base;
    }
    return base.filter((item) => {
      const primaryId = item.matchedPlantIds?.[0];
      const plant = primaryId ? plantById.get(primaryId) : undefined;
      if (!plant) return true;
      if (sunlightFilter !== 'all' && plant.sunlight !== sunlightFilter) return false;
      if (wateringFilter !== 'all' && plant.watering !== wateringFilter) return false;
      if (difficultyFilter === 'easy' && plant.propagation_difficulty > 2) return false;
      if (difficultyFilter === 'medium' && plant.propagation_difficulty !== 3) return false;
      if (difficultyFilter === 'hard' && plant.propagation_difficulty < 4) return false;
      return true;
    });
  }, [query, family, mode, sunlightFilter, wateringFilter, difficultyFilter, plantById]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(requestedPage, totalPages);
  const pageStartIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const pagedItems = useMemo(
    () => filteredItems.slice(pageStartIndex, pageStartIndex + ITEMS_PER_PAGE),
    [filteredItems, pageStartIndex]
  );

  const updateParams = (
    patch: {
      q?: string;
      family?: string;
      mode?: PriorityMedicinalFilterMode;
      view?: 'cards' | 'table';
      sun?: SunlightFilter;
      water?: WateringFilter;
      diff?: DifficultyFilter;
      page?: number;
    },
    resetPage = true
  ) => {
    const next = new URLSearchParams(searchParams);
    if (patch.q !== undefined) {
      if (patch.q.trim()) next.set('q', patch.q);
      else next.delete('q');
    }
    if (patch.family !== undefined) {
      if (patch.family && patch.family !== 'all') next.set('family', patch.family);
      else next.delete('family');
    }
    if (patch.mode !== undefined) {
      if (patch.mode !== 'all') next.set('mode', patch.mode);
      else next.delete('mode');
    }
    if (patch.view !== undefined) {
      if (patch.view === 'table') next.set('view', 'table');
      else next.delete('view');
    }
    if (patch.sun !== undefined) {
      if (patch.sun !== 'all') next.set('sun', patch.sun);
      else next.delete('sun');
    }
    if (patch.water !== undefined) {
      if (patch.water !== 'all') next.set('water', patch.water);
      else next.delete('water');
    }
    if (patch.diff !== undefined) {
      if (patch.diff !== 'all') next.set('diff', patch.diff);
      else next.delete('diff');
    }
    if (patch.page !== undefined) {
      if (patch.page > 1) next.set('page', String(patch.page));
      else next.delete('page');
    } else if (resetPage) {
      next.delete('page');
    }
    setSearchParams(next, { replace: true });
  };

  const goToPage = (page: number) => {
    const safe = Math.max(1, Math.min(page, totalPages));
    updateParams({ page: safe }, false);
    if (resultsTopRef.current) {
      resultsTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const resetFilters = () => {
    const next = new URLSearchParams();
    if (viewMode === 'table') next.set('view', 'table');
    setSearchParams(next, { replace: true });
  };

  const handleExportCsv = () => {
    const headers = isZh
      ? ['序号', '中文名', '英文名', '拉丁学名', '科名']
      : isEn
        ? ['No.', 'English Name', 'Scientific Name', 'Botanical Family']
        : ['STT', 'Tên cây dược liệu', 'Tên tiếng Anh', 'Tên khoa học', 'Họ thực vật'];

    const escapeCsv = (val: string | number) => `"${String(val).replace(/"/g, '""')}"`;
    const rows = filteredItems.map((item) =>
      isZh
        ? [item.stt, item.nameZh, item.nameEn, item.scientificName, item.family]
        : isEn
          ? [item.stt, item.nameEn, item.scientificName, item.family]
          : [item.stt, item.nameVi, item.nameEn, item.scientificName, item.family]
    );
    const csv = '\uFEFF' + [headers, ...rows].map((r) => r.map(escapeCsv).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `danh-muc-100-cay-duoc-lieu-4009-QD-BYT-2026-2030.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const seoTitle = PRIORITY_MEDICINAL_SEO.title[language];
  const seoDesc = PRIORITY_MEDICINAL_SEO.description[language];
  const localePrefix = language === 'vi' ? '' : `/${language}`;
  const canonicalUrl = `https://yeutrongcay.com${localePrefix}${PRIORITY_MEDICINAL_PATH}`;

  const jsonLdSchemas = useMemo(() => {
    const breadcrumb = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: language === 'zh' ? '首页' : language === 'en' ? 'Home' : 'Trang chủ',
          item: `https://yeutrongcay.com${localePrefix || '/'}`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name:
            language === 'zh'
              ? '2026-2030年重点药用植物名录'
              : language === 'en'
                ? 'Priority Medicinal Plants 2026-2030'
                : 'Dược liệu trọng điểm 2026-2030',
          item: canonicalUrl,
        },
      ],
    };

    const collectionSchema = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: seoTitle,
      description: seoDesc,
      url: canonicalUrl,
      datePublished: PRIORITY_MEDICINAL_POLICY.issuedDate,
      dateModified: PRIORITY_MEDICINAL_POLICY.publishedDate,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: PRIORITY_MEDICINAL_PLANTS.length,
        itemListElement: PRIORITY_MEDICINAL_PLANTS.map((item) => ({
          '@type': 'ListItem',
          position: item.stt,
          name: `${getLocalizedEntryName(item, language)} (${item.scientificName})`,
        })),
      },
    };

    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: PRIORITY_MEDICINAL_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q[language],
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a[language],
        },
      })),
    };

    return [breadcrumb, collectionSchema, faqSchema];
  }, [canonicalUrl, language, localePrefix, seoDesc, seoTitle]);

  useSEO({
    title: seoTitle,
    description: seoDesc,
    canonicalUrl,
    ogImage: 'https://yeutrongcay.com/yeutrongcay-nong-nghiep-so.jpg',
    publishedTime: PRIORITY_MEDICINAL_POLICY.issuedDate,
    modifiedTime: PRIORITY_MEDICINAL_POLICY.publishedDate,
    jsonLdSchemas,
  });

  const hasActiveFilter =
    query.trim().length > 0 ||
    family !== 'all' ||
    mode !== 'all' ||
    sunlightFilter !== 'all' ||
    wateringFilter !== 'all' ||
    difficultyFilter !== 'all';

  const paginationWindow = useMemo(
    () => buildPaginationWindow(currentPage, totalPages),
    [currentPage, totalPages]
  );

  // Reusable Sidebar Filter Content (used for both Desktop Left Sidebar & Mobile Drawer)
  const renderSidebarFilters = () => (
    <div className="bg-white dark:bg-charcoal-900 rounded-2xl border border-forest-100 dark:border-forest-800 p-4 sm:p-5 shadow-xs space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-forest-100 dark:border-forest-800">
        <h2 className="font-bold text-sm text-forest-950 dark:text-cream-50 flex items-center gap-2">
          <Filter className="w-4 h-4 text-herbal-600 dark:text-herbal-400" />
          <span>{tx({ vi: 'Bộ Lọc Danh Mục', en: 'Directory Filters', zh: '名录筛选' })}</span>
        </h2>
        {hasActiveFilter && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta-600 dark:text-terracotta-400 hover:underline"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{tx({ vi: 'Đặt lại', en: 'Reset', zh: '重置' })}</span>
          </button>
        )}
      </div>

      {/* 1. Search Input */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-forest-800 dark:text-cream-100 block">
          {tx({ vi: 'Tìm kiếm nhanh', en: 'Quick search', zh: '快速搜索' })}
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-forest-600 dark:text-forest-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => updateParams({ q: e.target.value })}
            placeholder={tx({
              vi: 'Tên cây, tên khoa học, STT...',
              en: 'Name, Latin name, No...',
              zh: '名称、学名、序号...',
            })}
            className="w-full pl-9 pr-8 py-2 rounded-xl bg-forest-50/70 dark:bg-charcoal-800 border border-forest-200/70 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-50 placeholder:text-forest-600/60 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-herbal-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => updateParams({ q: '' })}
              aria-label={tx({ vi: 'Xóa từ khóa', en: 'Clear search', zh: '清除搜索' })}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-forest-600 dark:text-gray-400 hover:bg-forest-100 dark:hover:bg-charcoal-700"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Policy Classification Mode */}
      <div className="space-y-2">
        <p className="text-xs font-bold text-forest-800 dark:text-cream-100">
          {tx({ vi: 'Phân loại theo QĐ 4009', en: 'Decision 4009 scope', zh: '按4009号决定分类' })}
        </p>
        <div className="space-y-1.5">
          {(
            [
              {
                id: 'all',
                label: tx({ vi: `Tất cả dược liệu`, en: `All medicinal plants`, zh: `全部药用植物` }),
                count: stats.total,
              },
              {
                id: 'profiled',
                label: tx({ vi: `Có hồ sơ chi tiết`, en: `Full botanical profiles`, zh: `完整图文档案` }),
                count: stats.profiled,
              },
              {
                id: 'genus',
                label: tx({ vi: `Định hướng cấp chi (spp.)`, en: `Genus-level (spp.)`, zh: `属级重点 (spp.)` }),
                count: stats.genusCount,
              },
            ] as { id: PriorityMedicinalFilterMode; label: string; count: number }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => updateParams({ mode: tab.id })}
              className={`w-full px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition ${
                mode === tab.id
                  ? 'bg-forest-900 dark:bg-emerald-600 text-white shadow-2xs'
                  : 'bg-forest-50/70 dark:bg-charcoal-800 text-forest-800 dark:text-cream-100 hover:bg-forest-100 dark:hover:bg-charcoal-700 border border-forest-100 dark:border-forest-700/70'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${
                  mode === tab.id ? 'bg-white/20 text-white' : 'bg-white dark:bg-charcoal-900 text-forest-700 dark:text-forest-300'
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Botanical Family Select */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-forest-800 dark:text-cream-100 block">
          {tx({
            vi: `Họ thực vật & nấm (${families.length})`,
            en: `Botanical & fungal family (${families.length})`,
            zh: `植物与真菌科属 (${families.length})`,
          })}
        </label>
        <select
          aria-label={tx({ vi: 'Lọc theo họ thực vật', en: 'Filter by botanical family', zh: '按植物科筛选' })}
          value={family}
          onChange={(e) => updateParams({ family: e.target.value })}
          className="w-full py-2 px-3 rounded-xl bg-forest-50/70 dark:bg-charcoal-800 border border-forest-200/70 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-herbal-500"
        >
          <option value="all">
            {tx({
              vi: `Tất cả họ (${families.length})`,
              en: `All families (${families.length})`,
              zh: `全部科属 (${families.length})`,
            })}
          </option>
          {families.map((f) => (
            <option key={f.family} value={f.family}>
              {f.family} ({f.count})
            </option>
          ))}
        </select>
      </div>

      {/* 4. Sunlight Filter */}
      <div className="space-y-1.5">
        <p className="text-xs font-bold text-forest-800 dark:text-cream-100 flex items-center gap-1.5">
          <Sun className="w-3.5 h-3.5 text-amber-500" />
          <span>{tx({ vi: 'Nhu cầu ánh sáng', en: 'Sunlight needs', zh: '光照需求' })}</span>
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {(
            [
              { id: 'all', label: tx({ vi: 'Tất cả', en: 'All', zh: '全部' }) },
              { id: 'full_sun', label: tx({ vi: 'Nắng nhiều', en: 'Full sun', zh: '全日照' }) },
              { id: 'partial_shade', label: tx({ vi: 'Bán râm', en: 'Partial shade', zh: '半阴' }) },
              { id: 'indoor', label: tx({ vi: 'Trong nhà', en: 'Indoor', zh: '室内' }) },
            ] as { id: SunlightFilter; label: string }[]
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => updateParams({ sun: opt.id })}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold transition ${
                sunlightFilter === opt.id
                  ? 'bg-amber-600 text-white'
                  : 'bg-forest-50/70 dark:bg-charcoal-800 text-forest-800 dark:text-cream-100 hover:bg-forest-100 dark:hover:bg-charcoal-700 border border-forest-100 dark:border-forest-700/70'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 5. Watering Filter */}
      <div className="space-y-1.5">
        <p className="text-xs font-bold text-forest-800 dark:text-cream-100 flex items-center gap-1.5">
          <Droplets className="w-3.5 h-3.5 text-sky-500" />
          <span>{tx({ vi: 'Chế độ tưới nước', en: 'Watering level', zh: '浇水需求' })}</span>
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {(
            [
              { id: 'all', label: tx({ vi: 'Tất cả', en: 'All', zh: '全部' }) },
              { id: 'daily', label: tx({ vi: 'Ưa ẩm', en: 'Daily/Moist', zh: '喜湿' }) },
              { id: 'moderate', label: tx({ vi: 'Vừa phải', en: 'Moderate', zh: '适中' }) },
              { id: 'drought_tolerant', label: tx({ vi: 'Chịu hạn', en: 'Drought hardy', zh: '耐旱' }) },
            ] as { id: WateringFilter; label: string }[]
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => updateParams({ water: opt.id })}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold transition ${
                wateringFilter === opt.id
                  ? 'bg-sky-600 text-white'
                  : 'bg-forest-50/70 dark:bg-charcoal-800 text-forest-800 dark:text-cream-100 hover:bg-forest-100 dark:hover:bg-charcoal-700 border border-forest-100 dark:border-forest-700/70'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 6. Difficulty Filter */}
      <div className="space-y-1.5">
        <p className="text-xs font-bold text-forest-800 dark:text-cream-100 flex items-center gap-1.5">
          <Gauge className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>{tx({ vi: 'Độ khó nhân giống', en: 'Growing difficulty', zh: '栽培难度' })}</span>
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {(
            [
              { id: 'all', label: tx({ vi: 'Tất cả', en: 'All', zh: '全部' }) },
              { id: 'easy', label: tx({ vi: 'Dễ (1–2)', en: 'Easy (1–2)', zh: '容易 (1–2)' }) },
              { id: 'medium', label: tx({ vi: 'Trung bình (3)', en: 'Medium (3)', zh: '中等 (3)' }) },
              { id: 'hard', label: tx({ vi: 'Chuyên sâu (4–5)', en: 'Advanced (4–5)', zh: '进阶 (4–5)' }) },
            ] as { id: DifficultyFilter; label: string }[]
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => updateParams({ diff: opt.id })}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold transition ${
                difficultyFilter === opt.id
                  ? 'bg-emerald-700 text-white'
                  : 'bg-forest-50/70 dark:bg-charcoal-800 text-forest-800 dark:text-cream-100 hover:bg-forest-100 dark:hover:bg-charcoal-700 border border-forest-100 dark:border-forest-700/70'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 7. Export CSV Action */}
      <div className="pt-3 border-t border-forest-100 dark:border-forest-800">
        <button
          type="button"
          onClick={handleExportCsv}
          className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-forest-50 hover:bg-forest-100 dark:bg-charcoal-800 dark:hover:bg-charcoal-700 text-forest-900 dark:text-cream-100 border border-forest-200/80 dark:border-forest-700 text-xs font-bold transition"
        >
          <Download className="w-3.5 h-3.5 text-herbal-600 dark:text-herbal-400" />
          <span>
            {tx({
              vi: `Xuất CSV (${filteredItems.length} loài)`,
              en: `Export CSV (${filteredItems.length})`,
              zh: `导出 CSV (${filteredItems.length} 项)`,
            })}
          </span>
        </button>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-cream-100 dark:bg-charcoal-950 pb-16 w-full">
      {/* Breadcrumb (Full Screen Width) */}
      <div className="bg-white/80 dark:bg-charcoal-900/80 border-b border-forest-100 dark:border-forest-900/60 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-3">
          <nav
            aria-label={tx({ vi: 'Đường dẫn', en: 'Breadcrumb', zh: '面包屑导航' })}
            className="flex items-center gap-2 text-xs text-forest-700 dark:text-forest-300 flex-wrap"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-1 hover:text-herbal-600 dark:hover:text-herbal-400 transition"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' })}</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            <Link
              to="/thao-duoc"
              className="hover:text-herbal-600 dark:hover:text-herbal-400 transition"
            >
              {tx({ vi: 'Thảo Dược Bản Địa', en: 'Native Medicinal Herbs', zh: '本土药用草药' })}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            <span className="font-semibold text-forest-950 dark:text-cream-50">
              {tx({
                vi: 'Dược Liệu Trọng Điểm 2026–2030 (QĐ 4009/QĐ-BYT)',
                en: 'Priority Medicinal Plants 2026–2030 (Decision 4009/QD-BYT)',
                zh: '2026–2030年重点药用植物名录（4009/QD-BYT）',
              })}
            </span>
          </nav>
        </div>
      </div>

      {/* Compact Full-Width Hero Banner */}
      <section className="relative bg-gradient-to-br from-forest-950 via-forest-900 to-emerald-950 text-white border-b border-forest-800/70 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
            <div className="max-w-4xl">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-herbal-500/20 text-herbal-300 border border-herbal-400/35">
                  <FileCheck2 className="w-3.5 h-3.5" />
                  <span>
                    {tx({
                      vi: `Quyết định ${PRIORITY_MEDICINAL_POLICY.decisionNumber} · 23/12/2026`,
                      en: `Decision ${PRIORITY_MEDICINAL_POLICY.decisionNumberEn} · Dec 23, 2026`,
                      zh: `第 ${PRIORITY_MEDICINAL_POLICY.decisionNumberEn} 号决定 · 2026年12月23日`,
                    })}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-white/10 text-emerald-100 border border-white/15">
                  {tx({
                    vi: 'Thay thế QĐ 3657/QĐ-BYT (2019)',
                    en: 'Replaces Decision 3657/QD-BYT (2019)',
                    zh: '替代 3657/QD-BYT（2019）',
                  })}
                </span>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
                {tx({
                  vi: 'Danh Mục Cây Dược Liệu Có Giá Trị Y Tế Và Kinh Tế Cao Giai Đoạn 2026–2030',
                  en: 'National Priority List of 100 High-Value Medicinal & Economic Plants (2026–2030)',
                  zh: '越南2026–2030年重点发展的100种高医疗与经济价值药用植物名录',
                })}
              </h1>

              <p className="mt-2.5 text-sm sm:text-base text-emerald-100/85 leading-relaxed">
                {tx({
                  vi: 'Bách khoa tra cứu đầy đủ 100/100 cây dược liệu trọng điểm theo Phụ lục QĐ 4009/QĐ-BYT của Bộ Y tế — gồm ảnh thực tế, mô tả dược tính, hoạt chất sinh học, quy trình trồng và cảnh báo an toàn.',
                  en: 'Complete illustrated encyclopedia of all 100 priority medicinal species under MoH Decision 4009/QD-BYT — featuring real photographs, medicinal properties, bioactive compounds, cultivation guides, and safety notes.',
                  zh: '完整图文百科：收录越南卫生部第4009/QD-BYT号决定全部100种重点药用植物，含实拍图、药性说明、活性成分、栽培指南与安全提示。',
                })}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a
                  href={PRIORITY_MEDICINAL_POLICY.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-herbal-500 hover:bg-herbal-400 text-forest-950 text-xs sm:text-sm font-bold transition"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>
                    {tx({
                      vi: 'Xem văn bản trên Cổng Chính phủ',
                      en: 'View Official Policy',
                      zh: '查看政府官网原文',
                    })}
                  </span>
                </a>
                <Link
                  to="/che-bien-sau-duoc-lieu"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs sm:text-sm font-semibold transition"
                >
                  <Sprout className="w-4 h-4 text-herbal-300" />
                  <span>
                    {tx({
                      vi: 'Chế biến sâu dược liệu',
                      en: 'Herbal Value-Add Guides',
                      zh: '药材深加工指南',
                    })}
                  </span>
                </Link>
              </div>
            </div>

            {/* Compact 4-Stat Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-2 gap-2.5 shrink-0 xl:w-80">
              <div className="rounded-xl bg-white/8 border border-white/15 px-3.5 py-2.5">
                <p className="text-xl font-bold text-herbal-300 tabular-nums">{stats.total}</p>
                <p className="text-[11px] text-emerald-100/80">
                  {tx({ vi: 'Cây trọng điểm', en: 'Priority entries', zh: '重点药材' })}
                </p>
              </div>
              <div className="rounded-xl bg-white/8 border border-white/15 px-3.5 py-2.5">
                <p className="text-xl font-bold text-amber-300 tabular-nums">{stats.familyCount}</p>
                <p className="text-[11px] text-emerald-100/80">
                  {tx({ vi: 'Họ thực vật', en: 'Families', zh: '植物科属' })}
                </p>
              </div>
              <div className="rounded-xl bg-white/8 border border-white/15 px-3.5 py-2.5">
                <p className="text-xl font-bold text-emerald-300 tabular-nums">
                  {stats.profiled}/{stats.total}
                </p>
                <p className="text-[11px] text-emerald-100/80">
                  {tx({ vi: 'Đủ ảnh & hồ sơ', en: 'Full profiles', zh: '完整图文' })}
                </p>
              </div>
              <div className="rounded-xl bg-white/8 border border-white/15 px-3.5 py-2.5">
                <p className="text-xl font-bold text-sky-300 tabular-nums">{stats.genusCount}</p>
                <p className="text-[11px] text-emerald-100/80">
                  {tx({ vi: 'Cấp chi spp.', en: 'Genus spp.', zh: '属级 spp.' })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Full-Screen 2-Column Layout: Left Sidebar Filters + Right Results */}
      <div className="w-full px-4 sm:px-6 lg:px-8 pt-6 space-y-8">
        {/* Mobile Filter Trigger (< lg) */}
        <div className="lg:hidden flex items-center justify-between gap-3 p-3 bg-white dark:bg-charcoal-900 rounded-2xl border border-forest-100 dark:border-forest-800 shadow-2xs">
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-forest-900 text-white dark:bg-emerald-600 text-xs font-bold shadow-xs hover:opacity-95 transition"
          >
            <Filter className="w-4 h-4" />
            <span>{tx({ vi: 'Mở Bộ Lọc Bên Trái', en: 'Open Filter Sidebar', zh: '打开筛选侧边栏' })}</span>
            <span className="px-2 py-0.5 rounded-full bg-white/20 text-[11px]">
              {filteredItems.length}
            </span>
          </button>
        </div>

        {/* Mobile Slide-Over Filter Drawer */}
        {isMobileFilterOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
              onClick={() => setIsMobileFilterOpen(false)}
            />
            <div className="relative z-10 w-[86vw] max-w-sm bg-cream-100 dark:bg-charcoal-950 h-full overflow-y-auto p-4 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-forest-950 dark:text-cream-50">
                  {tx({ vi: 'Bộ Lọc Dược Liệu', en: 'Medicinal Filters', zh: '药材筛选' })}
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  aria-label={tx({ vi: 'Đóng bộ lọc', en: 'Close filters', zh: '关闭筛选' })}
                  className="p-2 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-200 dark:border-forest-800 text-forest-800 dark:text-cream-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {renderSidebarFilters()}
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-full py-3 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-bold"
              >
                {tx({
                  vi: `Xem ${filteredItems.length} cây phù hợp`,
                  en: `View ${filteredItems.length} matching plants`,
                  zh: `查看 ${filteredItems.length} 项匹配植物`,
                })}
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-6 xl:gap-8 items-start w-full">
          {/* LEFT SIDEBAR (Desktop Sticky) */}
          <aside
            aria-label={tx({ vi: 'Thanh lọc bên trái', en: 'Left filter sidebar', zh: '左侧筛选栏' })}
            className="hidden lg:block w-72 xl:w-80 shrink-0 sticky top-32 self-start max-h-[calc(100vh-9rem)] overflow-y-auto overscroll-contain pr-1"
          >
            {renderSidebarFilters()}
          </aside>

          {/* RIGHT MAIN CONTENT (Full remaining width, 9 items/page) */}
          <div ref={resultsTopRef} className="flex-1 min-w-0 w-full space-y-6 scroll-mt-32">
            {/* Toolbar: Count, Page Info & View Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-forest-200/70 dark:border-forest-800">
              <div>
                <h2 className="font-serif text-lg sm:text-xl font-bold text-forest-950 dark:text-cream-50">
                  {filteredItems.length > 0
                    ? tx({
                        vi: `Hiển thị ${pageStartIndex + 1}–${Math.min(pageStartIndex + ITEMS_PER_PAGE, filteredItems.length)} trong ${filteredItems.length} cây dược liệu`,
                        en: `Showing ${pageStartIndex + 1}–${Math.min(pageStartIndex + ITEMS_PER_PAGE, filteredItems.length)} of ${filteredItems.length} medicinal plants`,
                        zh: `显示第 ${pageStartIndex + 1}–${Math.min(pageStartIndex + ITEMS_PER_PAGE, filteredItems.length)} 项，共 ${filteredItems.length} 种药用植物`,
                      })
                    : tx({
                        vi: 'Không có cây phù hợp bộ lọc',
                        en: 'No matching plants',
                        zh: '暂无匹配植物',
                      })}
                </h2>
                <p className="text-xs text-forest-600 dark:text-forest-300 mt-0.5">
                  {tx({
                    vi: `Trang ${currentPage} / ${totalPages} · Tối đa ${ITEMS_PER_PAGE} cây mỗi trang`,
                    en: `Page ${currentPage} of ${totalPages} · Up to ${ITEMS_PER_PAGE} plants per page`,
                    zh: `第 ${currentPage} / ${totalPages} 页 · 每页最多 ${ITEMS_PER_PAGE} 种`,
                  })}
                </p>
              </div>

              {/* View Switcher */}
              <div
                role="group"
                aria-label={tx({ vi: 'Chế độ hiển thị', en: 'Display mode', zh: '显示模式' })}
                className="inline-flex items-center p-1 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-200/70 dark:border-forest-700 shrink-0 self-start sm:self-auto shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => updateParams({ view: 'cards' }, false)}
                  aria-pressed={viewMode === 'cards'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    viewMode === 'cards'
                      ? 'bg-forest-900 dark:bg-emerald-600 text-white shadow-2xs'
                      : 'text-forest-700 dark:text-gray-300 hover:text-forest-950 dark:hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>{tx({ vi: 'Thẻ ảnh', en: 'Cards', zh: '图文卡片' })}</span>
                </button>
                <button
                  type="button"
                  onClick={() => updateParams({ view: 'table' }, false)}
                  aria-pressed={viewMode === 'table'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    viewMode === 'table'
                      ? 'bg-forest-900 dark:bg-emerald-600 text-white shadow-2xs'
                      : 'text-forest-700 dark:text-gray-300 hover:text-forest-950 dark:hover:text-white'
                  }`}
                >
                  <Table2 className="w-3.5 h-3.5" />
                  <span>{tx({ vi: 'Bảng QĐ 4009', en: 'Annex Table', zh: '官方名录表' })}</span>
                </button>
              </div>
            </div>

            {/* Empty State */}
            {filteredItems.length === 0 ? (
              <div className="bg-white dark:bg-charcoal-900 rounded-2xl border border-forest-100 dark:border-forest-800 p-10 text-center space-y-3">
                <p className="text-base font-bold text-forest-950 dark:text-cream-50">
                  {tx({
                    vi: 'Không tìm thấy cây dược liệu nào khớp bộ lọc hiện tại.',
                    en: 'No medicinal plants match your current filters.',
                    zh: '未找到符合当前筛选条件的药用植物。',
                  })}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-bold hover:opacity-90 transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{tx({ vi: 'Xem đủ 100 cây dược liệu', en: 'Show all 100 plants', zh: '显示全部100种植物' })}</span>
                </button>
              </div>
            ) : viewMode === 'cards' ? (
              /* 3x3 PLANT CARD GRID (Max 9 plants per page) */
              <section
                aria-label={tx({ vi: 'Lưới thẻ cây dược liệu', en: 'Medicinal plant cards grid', zh: '药用植物图文卡片网格' })}
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {pagedItems.map((item) => {
                  const matchedPlants = (item.matchedPlantIds || [])
                    .map((id) => plantById.get(id))
                    .filter((p): p is Plant => Boolean(p));
                  const primaryPlant = matchedPlants[0];
                  const isExpanded = expandedStt === item.stt;

                  if (primaryPlant) {
                    return (
                      <div key={item.stt} className="flex flex-col gap-2">
                        {/* Policy STT Header Bar */}
                        <div className="flex items-center justify-between gap-2 px-1">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-forest-900 dark:bg-emerald-700 text-white font-mono text-[11px] font-bold shrink-0">
                              #{String(item.stt).padStart(2, '0')}
                            </span>
                            <span className="text-xs font-semibold text-forest-800 dark:text-cream-100 truncate">
                              {getLocalizedEntryName(item, language)}
                            </span>
                            {item.isGenusLevel && (
                              <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800 shrink-0">
                                spp.
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => updateParams({ family: item.family })}
                            className="text-[11px] font-medium text-forest-600 dark:text-forest-300 hover:text-herbal-700 dark:hover:text-herbal-400 shrink-0"
                          >
                            {item.family}
                          </button>
                        </div>

                        <div className="flex-1">
                          <PlantCard plant={primaryPlant} />
                        </div>

                        {matchedPlants.length > 1 && (
                          <div className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 text-xs">
                            <button
                              type="button"
                              onClick={() => setExpandedStt(isExpanded ? null : item.stt)}
                              className="w-full flex items-center justify-between font-semibold text-herbal-700 dark:text-herbal-400"
                            >
                              <span>
                                {tx({
                                  vi: `Còn ${matchedPlants.length - 1} hồ sơ cùng nhóm/chi`,
                                  en: `${matchedPlants.length - 1} more related profiles`,
                                  zh: `另有 ${matchedPlants.length - 1} 份同属/相关档案`,
                                })}
                              </span>
                              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                            </button>
                            {isExpanded && (
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {matchedPlants.slice(1).map((p) => {
                                  const loc = localizePlant(p, language);
                                  return (
                                    <Link
                                      key={p.id}
                                      to={getPlantDetailPath(p)}
                                      className="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-medium"
                                    >
                                      {loc.common_name}
                                    </Link>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <article
                      key={item.stt}
                      className="bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-forest-800 p-5 flex flex-col justify-between gap-3 shadow-xs"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-forest-900 dark:bg-forest-800 text-white font-mono text-[11px] font-bold">
                            #{String(item.stt).padStart(2, '0')}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-forest-50 dark:bg-charcoal-800 text-forest-700 dark:text-forest-300 border border-forest-200/70 dark:border-forest-700">
                            {item.family}
                          </span>
                        </div>
                        <h2 className="font-serif font-bold text-lg text-forest-950 dark:text-cream-50">
                          {getLocalizedEntryName(item, language)}
                        </h2>
                        <p className="text-xs italic text-forest-700 dark:text-forest-300">
                          {item.scientificName}
                        </p>
                      </div>
                      <p className="text-xs text-forest-600/80 dark:text-gray-400 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 opacity-60" />
                        <span>
                          {tx({
                            vi: 'Đang tải hồ sơ chi tiết...',
                            en: 'Loading full profile...',
                            zh: '正在加载详细档案...',
                          })}
                        </span>
                      </p>
                    </article>
                  );
                })}
              </section>
            ) : (
              /* OFFICIAL ANNEX TABLE VIEW (Also paginated to 9 items per page) */
              <>
                <div className="hidden md:block bg-white dark:bg-charcoal-900 rounded-2xl border border-forest-100 dark:border-forest-800 overflow-hidden shadow-xs">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-forest-900 dark:bg-forest-950 text-white text-xs uppercase tracking-wider">
                          <th className="py-3.5 px-4 font-bold w-16 text-center">
                            {tx({ vi: 'STT', en: 'No.', zh: '序号' })}
                          </th>
                          <th className="py-3.5 px-4 font-bold w-72">
                            {tx({ vi: 'Cây dược liệu & mô tả', en: 'Medicinal Plant & Overview', zh: '药用植物与简介' })}
                          </th>
                          <th className="py-3.5 px-4 font-bold">
                            {tx({
                              vi: 'Tên khoa học & đồng danh (Phụ lục QĐ 4009)',
                              en: 'Scientific Name & Synonyms (Annex 4009)',
                              zh: '拉丁学名与同物异名（4009号决定附录）',
                            })}
                          </th>
                          <th className="py-3.5 px-4 font-bold w-36">
                            {tx({ vi: 'Họ thực vật', en: 'Family', zh: '科名' })}
                          </th>
                          <th className="py-3.5 px-4 font-bold w-56">
                            {tx({ vi: 'Hồ sơ Yêu Trồng Cây', en: 'Yeu Trong Cay Profile', zh: 'YeuTrongCay 档案' })}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-forest-100 dark:divide-forest-800/80 text-sm">
                        {pagedItems.map((item) => {
                          const primaryName = getLocalizedEntryName(item, language);
                          const matchedPlants = (item.matchedPlantIds || [])
                            .map((id) => plantById.get(id))
                            .filter((p): p is Plant => Boolean(p));
                          const primaryPlant = matchedPlants[0];
                          const primaryLoc = primaryPlant ? localizePlant(primaryPlant, language) : null;
                          const isExpanded = expandedStt === item.stt;
                          const visiblePlants = isExpanded ? matchedPlants : matchedPlants.slice(0, 2);

                          return (
                            <tr
                              key={item.stt}
                              className="hover:bg-forest-50/70 dark:hover:bg-charcoal-800/70 transition-colors align-top"
                            >
                              <td className="py-3.5 px-4 text-center font-mono text-xs font-bold text-forest-700 dark:text-forest-300 tabular-nums">
                                {String(item.stt).padStart(2, '0')}
                              </td>
                              <td className="py-3.5 px-4">
                                <div className="flex items-start gap-3">
                                  {primaryPlant && (
                                    <Link to={getPlantDetailPath(primaryPlant)} className="shrink-0">
                                      <img
                                        src={primaryPlant.image_url}
                                        alt={primaryName}
                                        loading="lazy"
                                        className="w-12 h-12 rounded-xl object-cover border border-forest-200/70 dark:border-forest-700 bg-forest-50 dark:bg-charcoal-800"
                                      />
                                    </Link>
                                  )}
                                  <div className="min-w-0">
                                    <div className="font-bold text-forest-950 dark:text-cream-50 flex items-center gap-1.5 flex-wrap">
                                      <span>{primaryName}</span>
                                      {item.isGenusLevel && (
                                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
                                          <Layers className="w-2.5 h-2.5" />
                                          spp.
                                        </span>
                                      )}
                                    </div>
                                    {language !== 'en' && (
                                      <p className="text-xs text-forest-600 dark:text-gray-400 mt-0.5">
                                        {item.nameEn}
                                      </p>
                                    )}
                                    {primaryLoc?.description && (
                                      <p className="text-xs text-forest-700/85 dark:text-cream-200/80 mt-1 line-clamp-2 leading-relaxed">
                                        {primaryLoc.description}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </td>
                              <td className="py-3.5 px-4 text-xs sm:text-[13px] text-forest-800 dark:text-cream-200 leading-relaxed italic">
                                {item.scientificName}
                              </td>
                              <td className="py-3.5 px-4">
                                <button
                                  type="button"
                                  onClick={() => updateParams({ family: item.family })}
                                  className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-forest-50 dark:bg-charcoal-800 text-forest-800 dark:text-forest-200 border border-forest-200/80 dark:border-forest-700 hover:border-herbal-500 transition"
                                >
                                  {item.family}
                                </button>
                              </td>
                              <td className="py-3.5 px-4">
                                <div className="space-y-1.5">
                                  {visiblePlants.map((plant) => {
                                    const loc = localizePlant(plant, language);
                                    return (
                                      <Link
                                        key={plant.id}
                                        to={getPlantDetailPath(plant)}
                                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold transition max-w-full"
                                      >
                                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                        <span className="truncate">{loc.common_name}</span>
                                      </Link>
                                    );
                                  })}
                                  {matchedPlants.length > 2 && (
                                    <button
                                      type="button"
                                      onClick={() => setExpandedStt(isExpanded ? null : item.stt)}
                                      className="inline-flex items-center gap-1 text-[11px] font-bold text-herbal-700 dark:text-herbal-400 hover:underline"
                                    >
                                      {isExpanded ? (
                                        <>
                                          <ChevronUp className="w-3.5 h-3.5" />
                                          <span>{tx({ vi: 'Thu gọn', en: 'Show fewer', zh: '收起' })}</span>
                                        </>
                                      ) : (
                                        <>
                                          <ChevronDown className="w-3.5 h-3.5" />
                                          <span>
                                            {tx({
                                              vi: `+${matchedPlants.length - 2} hồ sơ cùng chi`,
                                              en: `+${matchedPlants.length - 2} more in genus`,
                                              zh: `+${matchedPlants.length - 2} 份同属档案`,
                                            })}
                                          </span>
                                        </>
                                      )}
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Mobile Table Cards */}
                <div className="md:hidden space-y-3">
                  {pagedItems.map((item) => {
                    const primaryName = getLocalizedEntryName(item, language);
                    const matchedPlants = (item.matchedPlantIds || [])
                      .map((id) => plantById.get(id))
                      .filter((p): p is Plant => Boolean(p));
                    const primaryPlant = matchedPlants[0];
                    const primaryLoc = primaryPlant ? localizePlant(primaryPlant, language) : null;
                    const isExpanded = expandedStt === item.stt;
                    const visiblePlants = isExpanded ? matchedPlants : matchedPlants.slice(0, 2);

                    return (
                      <article
                        key={item.stt}
                        className="bg-white dark:bg-charcoal-900 rounded-2xl border border-forest-100 dark:border-forest-800 p-4 shadow-2xs space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2.5">
                          <div className="flex items-start gap-3 min-w-0">
                            {primaryPlant && (
                              <Link to={getPlantDetailPath(primaryPlant)} className="shrink-0">
                                <img
                                  src={primaryPlant.image_url}
                                  alt={primaryName}
                                  loading="lazy"
                                  className="w-14 h-14 rounded-xl object-cover border border-forest-200/70 dark:border-forest-700"
                                />
                              </Link>
                            )}
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-forest-900 dark:bg-forest-800 text-white font-mono text-[11px] font-bold">
                                  #{String(item.stt).padStart(2, '0')}
                                </span>
                                <h2 className="font-bold text-base text-forest-950 dark:text-cream-50">
                                  {primaryName}
                                </h2>
                                {item.isGenusLevel && (
                                  <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
                                    spp.
                                  </span>
                                )}
                              </div>
                              {language !== 'en' && (
                                <p className="text-xs text-forest-600 dark:text-gray-400 mt-0.5">
                                  {item.nameEn}
                                </p>
                              )}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => updateParams({ family: item.family })}
                            className="shrink-0 px-2.5 py-1 rounded-full text-[11px] font-medium bg-forest-50 dark:bg-charcoal-800 text-forest-800 dark:text-forest-200 border border-forest-200/80 dark:border-forest-700"
                          >
                            {item.family}
                          </button>
                        </div>

                        {primaryLoc?.description && (
                          <p className="text-xs text-forest-700 dark:text-cream-200 leading-relaxed line-clamp-2">
                            {primaryLoc.description}
                          </p>
                        )}

                        <p className="text-xs italic text-forest-800 dark:text-cream-200 leading-relaxed bg-forest-50/50 dark:bg-charcoal-800/60 rounded-xl px-3 py-2">
                          {item.scientificName}
                        </p>

                        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                          {visiblePlants.map((plant) => {
                            const loc = localizePlant(plant, language);
                            return (
                              <Link
                                key={plant.id}
                                to={getPlantDetailPath(plant)}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                <span>{loc.common_name}</span>
                              </Link>
                            );
                          })}
                          {matchedPlants.length > 2 && (
                            <button
                              type="button"
                              onClick={() => setExpandedStt(isExpanded ? null : item.stt)}
                              className="text-xs font-bold text-herbal-700 dark:text-herbal-400 px-2 py-1"
                            >
                              {isExpanded
                                ? tx({ vi: 'Thu gọn', en: 'Show fewer', zh: '收起' })
                                : tx({
                                    vi: `+${matchedPlants.length - 2} hồ sơ`,
                                    en: `+${matchedPlants.length - 2} more`,
                                    zh: `+${matchedPlants.length - 2} 份档案`,
                                  })}
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </>
            )}

            {/* NUMBERED PAGINATION BAR (Max 9 plants per page) */}
            {totalPages > 1 && (
              <nav
                aria-label={tx({ vi: 'Phân trang danh mục', en: 'Directory pagination', zh: '名录分页' })}
                className="flex flex-wrap items-center justify-center gap-1.5 pt-4"
              >
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => goToPage(currentPage - 1)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-200 dark:border-forest-800 text-xs font-bold text-forest-800 dark:text-cream-100 hover:bg-forest-50 dark:hover:bg-charcoal-800 disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">{tx({ vi: 'Trang trước', en: 'Previous', zh: '上一页' })}</span>
                </button>

                {paginationWindow.map((entry, idx) =>
                  entry === 'ellipsis' ? (
                    <span
                      key={`el-${idx}`}
                      className="px-2 py-2 text-xs font-bold text-forest-500 dark:text-gray-400 select-none"
                    >
                      …
                    </span>
                  ) : (
                    <button
                      key={entry}
                      type="button"
                      aria-current={entry === currentPage ? 'page' : undefined}
                      onClick={() => goToPage(entry)}
                      className={`min-w-[36px] h-9 px-2.5 rounded-xl text-xs font-bold transition ${
                        entry === currentPage
                          ? 'bg-forest-900 dark:bg-emerald-600 text-white shadow-xs'
                          : 'bg-white dark:bg-charcoal-900 border border-forest-200 dark:border-forest-800 text-forest-800 dark:text-cream-100 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                      }`}
                    >
                      {entry}
                    </button>
                  )
                )}

                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => goToPage(currentPage + 1)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-200 dark:border-forest-800 text-xs font-bold text-forest-800 dark:text-cream-100 hover:bg-forest-50 dark:hover:bg-charcoal-800 disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  <span className="hidden sm:inline">{tx({ vi: 'Trang sau', en: 'Next', zh: '下一页' })}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </nav>
            )}

            {/* Medical Disclaimer */}
            <MedicalDisclaimer />

            {/* FAQ & Official Citation */}
            <section className="grid grid-cols-1 xl:grid-cols-3 gap-5">
              <div className="xl:col-span-2 bg-white dark:bg-charcoal-900 rounded-2xl border border-forest-100 dark:border-forest-800 p-5 sm:p-6 space-y-4">
                <h2 className="font-serif text-lg sm:text-xl font-bold text-forest-950 dark:text-cream-50">
                  {tx({
                    vi: 'Câu hỏi thường gặp về Danh mục QĐ 4009/QĐ-BYT',
                    en: 'Frequently Asked Questions about Decision 4009/QD-BYT',
                    zh: '关于第4009/QD-BYT号决定名录的常见问题',
                  })}
                </h2>
                <div className="divide-y divide-forest-100 dark:divide-forest-800">
                  {PRIORITY_MEDICINAL_FAQS.map((faq, idx) => (
                    <div key={idx} className="py-3.5 first:pt-0 last:pb-0">
                      <h3 className="font-bold text-sm text-forest-950 dark:text-cream-50">
                        {faq.q[language]}
                      </h3>
                      <p className="mt-1.5 text-sm text-forest-700 dark:text-cream-200 leading-relaxed">
                        {faq.a[language]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="bg-white dark:bg-charcoal-900 rounded-2xl border border-forest-100 dark:border-forest-800 p-5 sm:p-6 space-y-3 h-fit">
                <h2 className="font-serif text-lg font-bold text-forest-950 dark:text-cream-50">
                  {tx({
                    vi: 'Nguồn pháp lý & trích dẫn',
                    en: 'Legal Source & Citation',
                    zh: '政策依据与来源引用',
                  })}
                </h2>
                <dl className="text-xs space-y-2 text-forest-700 dark:text-cream-200">
                  <div>
                    <dt className="font-bold text-forest-900 dark:text-cream-50">
                      {tx({ vi: 'Văn bản', en: 'Document', zh: '文件编号' })}
                    </dt>
                    <dd>
                      {tx({
                        vi: `Quyết định số ${PRIORITY_MEDICINAL_POLICY.decisionNumber} của Bộ trưởng Bộ Y tế`,
                        en: `Decision No. ${PRIORITY_MEDICINAL_POLICY.decisionNumberEn} of the Minister of Health`,
                        zh: `越南卫生部部长第 ${PRIORITY_MEDICINAL_POLICY.decisionNumberEn} 号决定`,
                      })}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-forest-900 dark:text-cream-50">
                      {tx({ vi: 'Ngày ban hành', en: 'Date Issued', zh: '签发日期' })}
                    </dt>
                    <dd>2026-12-23</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-forest-900 dark:text-cream-50">
                      {tx({ vi: 'Thay thế', en: 'Replaces', zh: '替代文件' })}
                    </dt>
                    <dd>
                      {tx({
                        vi: `Quyết định số ${PRIORITY_MEDICINAL_POLICY.replacesDecision} ngày 20/8/2019`,
                        en: 'Decision No. 3657/QD-BYT dated 2019-08-20',
                        zh: '2019年8月20日第 3657/QD-BYT 号决定',
                      })}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-forest-900 dark:text-cream-50">
                      {tx({ vi: 'Nguồn công bố', en: 'Published Source', zh: '官方发布渠道' })}
                    </dt>
                    <dd>
                      <a
                        href={PRIORITY_MEDICINAL_POLICY.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-herbal-700 dark:text-herbal-400 hover:underline inline-flex items-center gap-1 break-all"
                      >
                        <span>{PRIORITY_MEDICINAL_POLICY.sourceName[language]}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    </dd>
                  </div>
                </dl>
              </aside>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
};
