import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Home,
  ChevronRight,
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
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useSEO } from '../utils/useSEO.ts';
import { tx } from '../utils/localeUtils.ts';
import { getPlantDetailPath } from '../config/ecosystemRegistry.ts';
import { localizePlant } from '../i18n/plantTranslationsLazy.ts';
import { MedicalDisclaimer } from '../components/MedicalDisclaimer.tsx';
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

function getLocalizedEntryName(item: PriorityMedicinalPlant, lang: 'vi' | 'en' | 'zh'): string {
  if (lang === 'zh') return item.nameZh;
  if (lang === 'en') return item.nameEn;
  return item.nameVi;
}

export const PriorityMedicinalPlantsPage: React.FC = () => {
  const { language, isZh, isEn } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [plantById, setPlantById] = useState<Map<string, Plant>>(() => new Map());
  const [expandedStt, setExpandedStt] = useState<number | null>(null);

  const query = searchParams.get('q') || '';
  const family = searchParams.get('family') || 'all';
  const rawMode = searchParams.get('mode') || 'all';
  const mode: PriorityMedicinalFilterMode =
    rawMode === 'profiled' || rawMode === 'genus' || rawMode === 'pending' ? rawMode : 'all';

  // Lazy-load SEED_PLANTS để không kéo bundle thực vật học nặng vào lần tải đầu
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

  const filteredItems = useMemo(
    () => filterPriorityMedicinalPlants(PRIORITY_MEDICINAL_PLANTS, { query, family, mode }),
    [query, family, mode]
  );

  const updateParams = (patch: { q?: string; family?: string; mode?: PriorityMedicinalFilterMode }) => {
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
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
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

  const hasActiveFilter = query.trim().length > 0 || family !== 'all' || mode !== 'all';

  return (
    <main className="min-h-screen bg-cream-100 dark:bg-charcoal-950 pb-16">
      {/* Breadcrumb */}
      <div className="bg-white/80 dark:bg-charcoal-900/80 border-b border-forest-100 dark:border-forest-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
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

      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-forest-950 via-forest-900 to-emerald-950 text-white border-b border-forest-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-herbal-500/20 text-herbal-300 border border-herbal-400/35">
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>
                {tx({
                  vi: `Quyết định ${PRIORITY_MEDICINAL_POLICY.decisionNumber} · Ngày 23/12/2026`,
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

          <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white max-w-4xl leading-tight">
            {tx({
              vi: 'Danh Mục Cây Dược Liệu Có Giá Trị Y Tế Và Kinh Tế Cao Để Tập Trung Phát Triển Giai Đoạn 2026–2030',
              en: 'National Priority List of 100 High-Value Medicinal & Economic Plants (2026–2030)',
              zh: '越南2026–2030年重点发展的100种高医疗与经济价值药用植物名录',
            })}
          </h1>

          <p className="mt-3 text-sm sm:text-base text-emerald-100/85 max-w-3xl leading-relaxed">
            {tx({
              vi: 'Tổng hợp nguyên văn 100 cây dược liệu trọng điểm kèm tên khoa học, danh pháp đồng danh và họ thực vật theo Phụ lục Quyết định 4009/QĐ-BYT của Bộ Y tế — tích hợp tra cứu nhanh và liên kết trực tiếp tới hồ sơ trồng trọt trên Yêu Trồng Cây.',
              en: 'Complete verbatim directory of 100 priority medicinal species with accepted scientific names, taxonomic synonyms, and botanical families from Ministry of Health Decision 4009/QD-BYT, cross-linked to cultivation profiles on Yeu Trong Cay.',
              zh: '完整收录越南卫生部第4009/QD-BYT号决定附录中的100种重点药用植物，含拉丁学名、同物异名及所属科名，支持快速检索并直达 YeuTrongCay 栽培档案。',
            })}
          </p>

          {/* Key Stats Grid */}
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-2xl bg-white/8 border border-white/15 px-4 py-3 backdrop-blur-xs">
              <p className="text-2xl font-bold text-herbal-300 tabular-nums">{stats.total}</p>
              <p className="text-xs text-emerald-100/80 mt-0.5">
                {tx({
                  vi: 'Cây dược liệu trọng điểm',
                  en: 'Priority medicinal entries',
                  zh: '重点药用植物条目',
                })}
              </p>
            </div>
            <div className="rounded-2xl bg-white/8 border border-white/15 px-4 py-3 backdrop-blur-xs">
              <p className="text-2xl font-bold text-amber-300 tabular-nums">{stats.familyCount}</p>
              <p className="text-xs text-emerald-100/80 mt-0.5">
                {tx({
                  vi: 'Họ thực vật & nấm dược liệu',
                  en: 'Botanical & fungal families',
                  zh: '植物与药用真菌科属',
                })}
              </p>
            </div>
            <div className="rounded-2xl bg-white/8 border border-white/15 px-4 py-3 backdrop-blur-xs">
              <p className="text-2xl font-bold text-emerald-300 tabular-nums">
                {stats.profiled}
                <span className="text-sm font-normal text-emerald-200/80 ml-1">
                  ({stats.totalLinkedProfiles} {tx({ vi: 'hồ sơ', en: 'profiles', zh: '份档案' })})
                </span>
              </p>
              <p className="text-xs text-emerald-100/80 mt-0.5">
                {tx({
                  vi: 'Mục đã liên kết hồ sơ chi tiết',
                  en: 'Entries linked to full profiles',
                  zh: '已关联详细栽培档案条目',
                })}
              </p>
            </div>
            <div className="rounded-2xl bg-white/8 border border-white/15 px-4 py-3 backdrop-blur-xs">
              <p className="text-2xl font-bold text-sky-300 tabular-nums">{stats.genusCount}</p>
              <p className="text-xs text-emerald-100/80 mt-0.5">
                {tx({
                  vi: 'Mục định hướng cấp chi (spp.)',
                  en: 'Genus-level entries (spp.)',
                  zh: '属级重点条目 (spp.)',
                })}
              </p>
            </div>
          </div>

          {/* Action Links */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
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
                  en: 'View Official Government Policy',
                  zh: '查看越南政府官网原文',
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
                  en: 'Medicinal Herb Value-Add Guides',
                  zh: '药材深加工指南',
                })}
              </span>
            </Link>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs sm:text-sm font-semibold transition"
            >
              <Download className="w-4 h-4 text-amber-300" />
              <span>
                {tx({
                  vi: `Tải danh sách CSV (${filteredItems.length})`,
                  en: `Export CSV (${filteredItems.length})`,
                  zh: `导出 CSV (${filteredItems.length})`,
                })}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Search & Filter Panel */}
        <section
          aria-label={tx({ vi: 'Bộ lọc danh mục', en: 'Directory filters', zh: '名录筛选' })}
          className="bg-white dark:bg-charcoal-900 rounded-2xl border border-forest-100 dark:border-forest-800 p-4 sm:p-5 shadow-xs space-y-4"
        >
          <div className="flex flex-col lg:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-forest-600 dark:text-forest-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => updateParams({ q: e.target.value })}
                placeholder={tx({
                  vi: 'Tìm theo tên cây (VD: Sâm Ngọc Linh, Ba kích), tên khoa học (Panax, Morinda), họ thực vật hoặc STT (1-100)...',
                  en: 'Search by common name, scientific name (Panax, Morinda), botanical family, or number (1-100)...',
                  zh: '按中文名、越南名、拉丁学名 (Panax, Morinda)、科名或序号 (1-100) 搜索...',
                })}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-forest-50/70 dark:bg-charcoal-800 border border-forest-200/70 dark:border-forest-700 text-sm text-forest-950 dark:text-cream-50 placeholder:text-forest-600/60 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-herbal-500"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => updateParams({ q: '' })}
                  aria-label={tx({ vi: 'Xóa từ khóa', en: 'Clear search', zh: '清除搜索' })}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-forest-600 dark:text-gray-400 hover:bg-forest-100 dark:hover:bg-charcoal-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Family Filter */}
            <div className="flex items-center gap-2 shrink-0">
              <Filter className="w-4 h-4 text-forest-600 dark:text-forest-400 shrink-0" />
              <select
                aria-label={tx({ vi: 'Lọc theo họ thực vật', en: 'Filter by botanical family', zh: '按植物科筛选' })}
                value={family}
                onChange={(e) => updateParams({ family: e.target.value })}
                className="py-2.5 px-3 rounded-xl bg-forest-50/70 dark:bg-charcoal-800 border border-forest-200/70 dark:border-forest-700 text-sm text-forest-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-herbal-500 max-w-full sm:w-64"
              >
                <option value="all">
                  {tx({
                    vi: `Tất cả họ thực vật (${families.length})`,
                    en: `All botanical families (${families.length})`,
                    zh: `全部植物科属 (${families.length})`,
                  })}
                </option>
                {families.map((f) => (
                  <option key={f.family} value={f.family}>
                    {f.family} ({f.count})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mode Pills & Result Count */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  {
                    id: 'all',
                    label: tx({
                      vi: `Tất cả (${stats.total})`,
                      en: `All (${stats.total})`,
                      zh: `全部 (${stats.total})`,
                    }),
                  },
                  {
                    id: 'profiled',
                    label: tx({
                      vi: `Đã có hồ sơ chi tiết (${stats.profiled})`,
                      en: `With detailed profile (${stats.profiled})`,
                      zh: `已有详细档案 (${stats.profiled})`,
                    }),
                  },
                  {
                    id: 'genus',
                    label: tx({
                      vi: `Cấp chi spp. (${stats.genusCount})`,
                      en: `Genus-level spp. (${stats.genusCount})`,
                      zh: `属级 spp. (${stats.genusCount})`,
                    }),
                  },
                  {
                    id: 'pending',
                    label: tx({
                      vi: `Đang cập nhật hồ sơ (${stats.pending})`,
                      en: `Profile upcoming (${stats.pending})`,
                      zh: `档案待补充 (${stats.pending})`,
                    }),
                  },
                ] as { id: PriorityMedicinalFilterMode; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => updateParams({ mode: tab.id })}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                    mode === tab.id
                      ? 'bg-forest-900 dark:bg-emerald-600 text-white shadow-2xs'
                      : 'bg-forest-50 dark:bg-charcoal-800 text-forest-800 dark:text-cream-100 hover:bg-forest-100 dark:hover:bg-charcoal-700 border border-forest-200/60 dark:border-forest-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 text-xs text-forest-700 dark:text-forest-300">
              <span>
                {tx({
                  vi: `Hiển thị ${filteredItems.length} / ${stats.total} cây dược liệu`,
                  en: `Showing ${filteredItems.length} / ${stats.total} entries`,
                  zh: `显示 ${filteredItems.length} / ${stats.total} 项`,
                })}
              </span>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-terracotta-600 dark:text-terracotta-400 hover:underline font-semibold"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{tx({ vi: 'Đặt lại', en: 'Reset', zh: '重置' })}</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Directory Table (Desktop) & Cards (Mobile) */}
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
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block bg-white dark:bg-charcoal-900 rounded-2xl border border-forest-100 dark:border-forest-800 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-forest-900 dark:bg-forest-950 text-white text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-bold w-16 text-center">
                        {tx({ vi: 'STT', en: 'No.', zh: '序号' })}
                      </th>
                      <th className="py-3.5 px-4 font-bold w-64">
                        {tx({ vi: 'Tên cây dược liệu', en: 'Medicinal Plant Name', zh: '药用植物名称' })}
                      </th>
                      <th className="py-3.5 px-4 font-bold">
                        {tx({
                          vi: 'Tên khoa học & đồng danh (Phụ lục QĐ 4009)',
                          en: 'Scientific Name & Synonyms (Annex 4009)',
                          zh: '拉丁学名与同物异名（4009号决定附录）',
                        })}
                      </th>
                      <th className="py-3.5 px-4 font-bold w-40">
                        {tx({ vi: 'Họ thực vật', en: 'Family', zh: '科名' })}
                      </th>
                      <th className="py-3.5 px-4 font-bold w-60">
                        {tx({ vi: 'Hồ sơ Yêu Trồng Cây', en: 'Yeu Trong Cay Profile', zh: 'YeuTrongCay 档案' })}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-forest-100 dark:divide-forest-800/80 text-sm">
                    {filteredItems.map((item) => {
                      const primaryName = getLocalizedEntryName(item, language);
                      const matchedPlants = (item.matchedPlantIds || [])
                        .map((id) => plantById.get(id))
                        .filter((p): p is Plant => Boolean(p));
                      const hasProfiles = (item.matchedPlantIds?.length || 0) > 0;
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
                            <div className="font-bold text-forest-950 dark:text-cream-50 flex items-center gap-1.5 flex-wrap">
                              <span>{primaryName}</span>
                              {item.isGenusLevel && (
                                <span
                                  title={tx({
                                    vi: 'Định hướng cấp chi thực vật',
                                    en: 'Genus-level designation',
                                    zh: '属级重点名录',
                                  })}
                                  className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800"
                                >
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
                          </td>
                          <td className="py-3.5 px-4 text-xs sm:text-[13px] text-forest-800 dark:text-cream-200 leading-relaxed italic">
                            {item.scientificName}
                          </td>
                          <td className="py-3.5 px-4">
                            <button
                              type="button"
                              onClick={() => updateParams({ family: item.family })}
                              title={tx({
                                vi: `Lọc các cây thuộc họ ${item.family}`,
                                en: `Filter plants in family ${item.family}`,
                                zh: `筛选 ${item.family} 科植物`,
                              })}
                              className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-forest-50 dark:bg-charcoal-800 text-forest-800 dark:text-forest-200 border border-forest-200/80 dark:border-forest-700 hover:border-herbal-500 transition"
                            >
                              {item.family}
                            </button>
                          </td>
                          <td className="py-3.5 px-4">
                            {hasProfiles ? (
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
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cream-100 dark:bg-charcoal-800 text-forest-600/80 dark:text-gray-400 border border-forest-100 dark:border-forest-800 text-xs">
                                <BookOpen className="w-3.5 h-3.5 opacity-60" />
                                <span>
                                  {tx({
                                    vi: 'Đang cập nhật hồ sơ',
                                    en: 'Profile upcoming',
                                    zh: '档案待补充',
                                  })}
                                </span>
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              {filteredItems.map((item) => {
                const primaryName = getLocalizedEntryName(item, language);
                const matchedPlants = (item.matchedPlantIds || [])
                  .map((id) => plantById.get(id))
                  .filter((p): p is Plant => Boolean(p));
                const hasProfiles = (item.matchedPlantIds?.length || 0) > 0;
                const isExpanded = expandedStt === item.stt;
                const visiblePlants = isExpanded ? matchedPlants : matchedPlants.slice(0, 2);

                return (
                  <article
                    key={item.stt}
                    className="bg-white dark:bg-charcoal-900 rounded-2xl border border-forest-100 dark:border-forest-800 p-4 shadow-2xs space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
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
                      <button
                        type="button"
                        onClick={() => updateParams({ family: item.family })}
                        className="shrink-0 px-2.5 py-1 rounded-full text-[11px] font-medium bg-forest-50 dark:bg-charcoal-800 text-forest-800 dark:text-forest-200 border border-forest-200/80 dark:border-forest-700"
                      >
                        {item.family}
                      </button>
                    </div>

                    <p className="text-xs italic text-forest-800 dark:text-cream-200 leading-relaxed bg-forest-50/50 dark:bg-charcoal-800/60 rounded-xl px-3 py-2">
                      {item.scientificName}
                    </p>

                    {hasProfiles ? (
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
                    ) : (
                      <p className="text-[11px] text-forest-600/80 dark:text-gray-400 flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5 opacity-60" />
                        <span>
                          {tx({
                            vi: 'Đang cập nhật hồ sơ canh tác chi tiết trên Yêu Trồng Cây',
                            en: 'Detailed cultivation profile upcoming on Yeu Trong Cay',
                            zh: '详细栽培档案正在补充中',
                          })}
                        </span>
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </>
        )}

        {/* Medical Disclaimer */}
        <MedicalDisclaimer />

        {/* FAQ & Official Citation */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 bg-white dark:bg-charcoal-900 rounded-2xl border border-forest-100 dark:border-forest-800 p-5 sm:p-6 space-y-4">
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
    </main>
  );
};
