import React, { useEffect, useMemo, useRef } from 'react';
import { useParams, useSearchParams, Link, Navigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { useSEO } from '../../utils/useSEO.ts';
import {
  MONETIZATION_CATEGORIES,
  getCategoryBySlug,
  getArticlesByCategory,
  getPillarArticle,
  ArticleFullContent,
  CategoryDefinition
} from '../../data/monetization/index.ts';
import {
  SubstrateMixerWidget,
  HerbalBrixWidget,
  BalconySolarStagerWidget,
  BioWasteCnBalancerWidget,
  FastCycleBatchWidget,
  SmartIrrigationSolarWidget
} from '../../components/monetization/index.ts';
import {
  Home,
  ChevronRight,
  Sparkles,
  BookOpen,
  ArrowRight,
  Clock,
  Layers,
  Sprout,
  FlaskConical,
  Hammer,
  Recycle,
  Wheat,
  Cpu,
  Search
} from 'lucide-react';
import { tx } from '../../utils/localeUtils.ts';
import { overlayZhMonetizationCategory, overlayZhMonetizationArticle } from '../../services/zhContentService.ts';

interface MonetizationCategoryPageProps {
  categorySlug?: string;
}

const getCategoryIcon = (iconName: string, className: string = 'w-6 h-6') => {
  switch (iconName) {
    case 'Sprout':
      return <Sprout className={className} />;
    case 'FlaskConical':
      return <FlaskConical className={className} />;
    case 'Hammer':
      return <Hammer className={className} />;
    case 'Recycle':
      return <Recycle className={className} />;
    case 'Wheat':
      return <Wheat className={className} />;
    case 'Cpu':
      return <Cpu className={className} />;
    default:
      return <Layers className={className} />;
  }
};

const renderInteractiveWidget = (engineId: string) => {
  switch (engineId) {
    case 'substrate-mixer':
      return <SubstrateMixerWidget />;
    case 'herbal-brix':
      return <HerbalBrixWidget />;
    case 'balcony-solar-stager':
      return <BalconySolarStagerWidget />;
    case 'biowaste-cn-balancer':
      return <BioWasteCnBalancerWidget />;
    case 'fast-cycle-batch':
      return <FastCycleBatchWidget />;
    case 'smart-irrigation-solar':
      return <SmartIrrigationSolarWidget />;
    default:
      return null;
  }
};

export const MonetizationCategoryPage: React.FC<MonetizationCategoryPageProps> = ({
  categorySlug: propSlug
}) => {
  const { categorySlug: paramSlug } = useParams<{ categorySlug: string }>();
  const activeSlug = propSlug || paramSlug;
  const { isEn, language, zhContentRev } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const topicButtonsRef = useRef<HTMLDivElement>(null);
  const guideHeadingRef = useRef<HTMLHeadingElement>(null);
  const isSmartAgri = activeSlug === 'nong-nghiep-thong-minh';
  const hasPagination = isSmartAgri || activeSlug === 'vuon-uom-nhan-giong' || activeSlug === 'che-bien-sau-duoc-lieu' || activeSlug === 'dich-vu-setup-ban-cong' || activeSlug === 'kinh-te-tuan-hoan' || activeSlug === 'canh-tac-sieu-toc';
  const searchQuery = isSmartAgri ? searchParams.get('q') || '' : '';
  const normalizeSearch = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();

  const category: CategoryDefinition | undefined = useMemo(() => {
    const raw = activeSlug ? getCategoryBySlug(activeSlug) : undefined; return raw ? overlayZhMonetizationCategory(raw, language) : undefined;
  }, [activeSlug, language, zhContentRev]);

  const allArticles: ArticleFullContent[] = useMemo(() => {
    return (activeSlug ? getArticlesByCategory(activeSlug) : []).map((a) => overlayZhMonetizationArticle(a, language));
  }, [activeSlug, language, zhContentRev]);

  const pillarArticle: ArticleFullContent | undefined = useMemo(() => {
    const raw = activeSlug ? getPillarArticle(activeSlug) : undefined; return raw ? overlayZhMonetizationArticle(raw, language) : undefined;
  }, [activeSlug, language, zhContentRev]);

  const subArticles: ArticleFullContent[] = useMemo(() => {
    return allArticles.filter((art) => !art.isPillar);
  }, [allArticles]);
  const selectedGroup = category?.subcategories?.find(group => group.slug === searchParams.get('topic'));
  useEffect(() => {
    if (!isSmartAgri) return;
    const list = topicButtonsRef.current;
    const selected = list?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (list && selected && list.scrollWidth > list.clientWidth) {
      list.scrollLeft += selected.getBoundingClientRect().left - list.getBoundingClientRect().left - (list.clientWidth - selected.offsetWidth) / 2;
    }
  }, [isSmartAgri, selectedGroup?.slug]);
  const topicArticles = selectedGroup
    ? subArticles.filter(article => article.subcategorySlug === selectedGroup.slug)
    : subArticles;
  const searchTerms = normalizeSearch(searchQuery.trim()).split(/\s+/).filter(Boolean);
  const visibleArticles = topicArticles.filter(article => {
    const searchable = normalizeSearch([article.titleVi, article.titleEn, article.subtitleVi, article.subtitleEn, article.excerptVi, article.excerptEn, ...article.tags].join(' '));
    return searchTerms.every(term => searchable.includes(term));
  });
  const pageSize = 9;
  const pageCount = Math.max(1, Math.ceil(visibleArticles.length / pageSize));
  const requestedPage = Number(searchParams.get('page') || '1');
  const currentPage = hasPagination && Number.isSafeInteger(requestedPage) && requestedPage > 0
    ? Math.min(requestedPage, pageCount)
    : 1;
  const pageStart = (currentPage - 1) * pageSize;
  const pageArticles = hasPagination ? visibleArticles.slice(pageStart, pageStart + pageSize) : visibleArticles;
  const pageNumbers = pageCount <= 7
    ? Array.from({ length: pageCount }, (_, index) => index + 1)
    : [...new Set([1, currentPage - 1, currentPage, currentPage + 1, pageCount])]
      .filter(page => page >= 1 && page <= pageCount).sort((a, b) => a - b);
  const selectPage = (page: number) => {
    const next = new URLSearchParams(searchParams);
    if (page > 1) next.set('page', String(page));
    else next.delete('page');
    setSearchParams(next, { preventScrollReset: true });
    guideHeadingRef.current?.focus({ preventScroll: true });
    guideHeadingRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
  };
  const setSearchQuery = (value: string) => {
    const next = new URLSearchParams(searchParams);
    next.delete('page');
    if (value) next.set('q', value);
    else next.delete('q');
    setSearchParams(next, { replace: true, preventScrollReset: true });
  };
  const selectGroup = (slug?: string) => {
    const next = new URLSearchParams(searchParams);
    if (hasPagination) next.delete('page');
    if (slug) next.set('topic', slug);
    else next.delete('topic');
    setSearchParams(next, { preventScrollReset: true });
  };

  // SEO configuration
  const canonicalUrl = typeof window !== 'undefined'
    ? `https://yeutrongcay.com/${category?.slug || ''}`
    : `https://yeutrongcay.com/${category?.slug || ''}`;

  useSEO({
    title: category
      ? `${isEn ? category.titleEn : category.titleVi} | Yêu Trồng Cây`
      : 'Chuyên Mục Kinh Tế Xanh | Yêu Trồng Cây',
    description: category
      ? (isEn ? category.descriptionEn : category.descriptionVi)
      : 'Chuyên mục nông nghiệp đô thị và kinh tế vườn',
    keywords: category
      ? (isEn ? category.seoKeywordsEn : category.seoKeywordsVi)
      : [],
    canonicalUrl,
    ogType: 'website',
    jsonLdSchemas: category
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: tx({ vi: "Trang chủ", en: "Home", zh: "首页" }),
                item: 'https://yeutrongcay.com/'
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: tx({ vi: "Kinh tế vườn", en: "Green Economy", zh: "绿色经济" }),
                item: 'https://yeutrongcay.com/kiem-tien-tu-vuon'
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: isEn ? category.titleEn : category.titleVi,
                item: canonicalUrl
              }
            ]
          },
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: isEn ? category.titleEn : category.titleVi,
            description: isEn ? category.descriptionEn : category.descriptionVi,
            url: canonicalUrl
          }
        ]
      : []
  });

  if (!category) {
    return <Navigate to="/kiem-tien-tu-vuon" replace />;
  }

  // Other categories for cross-navigation
  const otherCategories = MONETIZATION_CATEGORIES.filter((c) => c.slug !== category.slug);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors">
      {/* 1. BREADCRUMB */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center space-x-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 overflow-x-auto">
          <Link
            to="/"
            className="flex items-center hover:text-emerald-600 dark:hover:text-emerald-400 transition"
          >
            <Home className="w-3.5 h-3.5 mr-1" />
            <span>{tx({ vi: "Trang chủ", en: "Home", zh: "首页" })}</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link
            to="/kiem-tien-tu-vuon"
            className="hover:text-emerald-600 dark:hover:text-emerald-400 transition whitespace-nowrap"
          >
            {tx({ vi: "Kinh tế vườn", en: "Green Economy", zh: "绿色经济" })}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-emerald-700 dark:text-emerald-400 truncate">
            {isEn ? category.titleEn : category.titleVi}
          </span>
        </div>
      </div>

      {/* 2. HERO CATEGORY BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-emerald-50/20 to-slate-50 dark:from-slate-900 dark:via-slate-900/50 dark:to-slate-950 py-10 sm:py-14 border-b border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300/60 dark:border-emerald-700/60 mb-4 shadow-sm">
              {getCategoryIcon(category.icon, 'w-4 h-4 text-emerald-600 dark:text-emerald-400')}
              <span>{isEn ? category.badgeEn : category.badgeVi}</span>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight mb-3">
              {isEn ? category.titleEn : category.titleVi}
            </h1>

            {/* Tagline */}
            <p className="text-base sm:text-lg font-medium text-emerald-700 dark:text-emerald-400 mb-4 leading-relaxed">
              {isEn ? category.taglineEn : category.taglineVi}
            </p>

            {/* Description */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {isEn ? category.descriptionEn : category.descriptionVi}
            </p>

            {/* Stats strip */}
            <div className="mt-6 flex flex-wrap gap-4 pt-4 border-t border-slate-200/60 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>
                  <strong className="text-slate-900 dark:text-white">{allArticles.length}</strong>{' '}
                  {tx({ vi: "Bài viết cẩm nang", en: "Field Guides", zh: "实地指南" })}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>
                  <strong className="text-slate-900 dark:text-white">{category.subcategories ? (tx({ vi: "Có nguồn tham khảo", en: "Source-based", zh: "基于来源" })) : '100%'}</strong>{' '}
                  {category.subcategories ? (tx({ vi: "Hướng dẫn thực hành", en: "Practical guides", zh: "实用指南" })) : (tx({ vi: "Quy trình kiểm nghiệm thực địa", en: "Validated SOPs", zh: "验证过的 SOP" }))}
                </span>
              </div>
              {category.interactiveEngineId && <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                <Cpu className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>
                  <strong className="text-slate-900 dark:text-white">{tx({ vi: "Bộ tính toán", en: "Live Engine", zh: "实时引擎" })}</strong>{' '}
                  {tx({ vi: "Thuật toán tương tác trực quan", en: "Interactive Calculator", zh: "交互式计算器" })}
                </span>
              </div>}
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE ENGINE SECTION */}
      {category.interactiveEngineId && <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
              <Sparkles className="w-4 h-4" />
              <span>{tx({ vi: "Công Cụ Thuật Toán Mô Phỏng Tương Tác", en: "Interactive Simulation Engine", zh: "交互式模拟仿真引擎" })}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {tx({ vi: "Tính Toán & Kiểm Nghiệm Thông Số Trước Khi Làm", en: "Real-Time Quantitative Tool", zh: "实时定量工具" })}
            </h2>
          </div>
        </div>

        {/* Embedded Interactive Widget */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-2 sm:p-6 overflow-hidden">
          {renderInteractiveWidget(category.interactiveEngineId)}
        </div>
      </section>}

      {/* 4. PILLAR MASTERCLASS ARTICLE FEATURE */}
      {pillarArticle && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-2">
            <BookOpen className="w-4 h-4" />
            <span>{tx({ vi: "Cẩm Nang Cốt Lõi Masterclass", en: "Pillar Masterclass", zh: "核心大师课" })}</span>
          </div>

          <div className="bg-gradient-to-br from-emerald-900 via-emerald-950 to-slate-900 rounded-2xl text-white overflow-hidden shadow-lg border border-emerald-800/40 grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-2.5 py-1 rounded bg-amber-400 text-slate-950 text-xs font-extrabold tracking-wide uppercase">
                    {tx({ vi: "Bài viết trụ cột", en: "Core Masterclass", zh: "核心大师课文章" })}
                  </span>
                  <div className="flex items-center text-xs text-emerald-200">
                    <Clock className="w-3.5 h-3.5 mr-1" />
                    <span>{pillarArticle.readTimeMinutes} {tx({ vi: "phút đọc", en: "min read", zh: "分钟阅读" })}</span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-3xl font-extrabold text-white leading-tight mb-3">
                  {isEn ? pillarArticle.titleEn : pillarArticle.titleVi}
                </h3>

                <p className="text-sm sm:text-base text-emerald-100 font-medium mb-4">
                  {isEn ? pillarArticle.subtitleEn : pillarArticle.subtitleVi}
                </p>

                {/* Direct Answer snippet box */}
                <div className="bg-emerald-950/70 border-l-4 border-amber-400 p-3 sm:p-4 rounded-r-lg mb-6">
                  <div className="text-xs uppercase font-bold tracking-wider text-amber-300 mb-1 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{tx({ vi: "Tóm Tắt Trực Diện (AEO)", en: "Direct Answer / AEO Snapshot", zh: "直接解答 / AEO 快照" })}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {isEn ? pillarArticle.directAnswerSnippetEn : pillarArticle.directAnswerSnippetVi}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-emerald-800/60">
                <div className="text-xs text-emerald-300">
                  <span>{tx({ vi: "Tác giả: ", en: "Author: ", zh: "作者：" })}</span>
                  <strong className="text-white">{pillarArticle.authorName}</strong> —{' '}
                  <span>{isEn ? pillarArticle.authorRoleEn : pillarArticle.authorRoleVi}</span>
                </div>

                <Link
                  to={`/${category.slug}/${pillarArticle.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all shadow-md hover:shadow-emerald-500/20"
                >
                  <span>{tx({ vi: "Đọc Cẩm Nang Chi Tiết", en: "Read Masterclass", zh: "阅读大师课" })}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[220px] rounded-xl overflow-hidden group">
              <img
                src={pillarArticle.coverImage}
                alt={isEn ? pillarArticle.titleEn : pillarArticle.titleVi}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
                {pillarArticle.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-sm text-[11px] text-white border border-white/10"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. SUB-ARTICLES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            {!isSmartAgri && <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
              {tx({ vi: "Bộ Bài Viết Con Chuyên Sâu", en: "Specialized Guides", zh: "专业指南" })}
            </div>}
            <h2 ref={guideHeadingRef} tabIndex={-1} className="scroll-mt-32 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white focus:outline-none">
              {isSmartAgri ? (tx({ vi: "Kho bài thực hành Nông nghiệp thông minh", en: "Smart agriculture practical guides", zh: "智慧农业实用指南库" })) : (tx({ vi: "Cẩm Nang Thực Hành & Quy Trình SOP Chi Tiết", en: "Hands-on SOPs & Practical Execution", zh: "实操 SOP 与执行指南" }))}
            </h2>
            {isSmartAgri && <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{tx({ vi: "Chọn chủ đề về tưới, cảm biến, vi khí hậu, thủy canh và nhật ký vườn.", en: "Explore watering, sensors, microclimate, hydroponics and garden records.", zh: "探索灌溉、传感器、小气候、水培和花园记录。" })}</p>}
          </div>
          {isSmartAgri && <label className="relative block w-full lg:max-w-sm">
            <span className="sr-only">{tx({ vi: "Tìm bài thực hành", en: "Search practical guides", zh: "搜索实用指南" })}</span>
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-emerald-700 dark:text-emerald-400" />
            <input type="search" value={searchQuery} onChange={event => setSearchQuery(event.target.value)}
              aria-controls="guide-results" placeholder={tx({ vi: "Tìm bài: tưới, pH, cảm biến…", en: "Search watering, pH, sensors…", zh: "搜索灌溉、pH、传感器..." })}
              className="min-h-11 w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-500 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 dark:border-slate-600 dark:bg-slate-900 dark:text-white" />
          </label>}
        </div>

        {category.subcategories && (
          <div className="mb-7">
            <div ref={topicButtonsRef} role="group" aria-label={tx({ vi: "Chuyên mục nhỏ", en: "Guide topics", zh: "指南主题" })} className={isSmartAgri || category.slug === 'vuon-uom-nhan-giong' ? 'flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible' : 'flex flex-wrap gap-2'}>
              {[{ slug: '', titleVi: 'Tất cả', titleEn: 'All guides' }, ...category.subcategories].map(group => (
                <button key={group.slug} type="button" aria-pressed={group.slug === (selectedGroup?.slug || '')}
                  aria-controls="guide-results"
                  onClick={() => selectGroup(group.slug)}
                  className={`${isSmartAgri || category.slug === 'vuon-uom-nhan-giong' ? 'shrink-0 whitespace-nowrap ' : ''}px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${group.slug === (selectedGroup?.slug || '') ? 'bg-emerald-800 text-white border-emerald-800 dark:bg-emerald-600 dark:border-emerald-600' : 'bg-white text-slate-700 border-slate-300 hover:border-emerald-600 dark:bg-slate-900 dark:text-slate-200 dark:border-slate-600'}`}>
                  {isEn ? group.titleEn : group.titleVi}{' '}
                  <span className="opacity-80">({group.slug ? subArticles.filter(article => article.subcategorySlug === group.slug).length : subArticles.length})</span>
                </button>
              ))}
            </div>
            <p role="status" className="mt-4 text-sm text-slate-600 dark:text-slate-300">
              {selectedGroup ? (isEn ? selectedGroup.descriptionEn : selectedGroup.descriptionVi) : (isSmartAgri ? (tx({ vi: "Chọn nhóm bài hoặc tìm theo việc bạn muốn làm.", en: "Choose a topic or search by the task you want to do.", zh: "选择主题或按任务搜索。" })) : (tx({ vi: "Bắt đầu từ cẩm nang tổng quan phía trên, rồi chọn nhóm bài cho mẻ trồng tiếp theo.", en: "Start with the overview above, then choose a topic for your next growing batch.", zh: "从上方总览开始，然后为下一批种植选择主题。" })))}
              {' '}{hasPagination && visibleArticles.length > 0
                ? (isEn ? `Showing ${pageStart + 1}–${pageStart + pageArticles.length} of ${visibleArticles.length} guides.` : `Hiển thị ${pageStart + 1}–${pageStart + pageArticles.length} / ${visibleArticles.length} bài.`)
                : `${visibleArticles.length} ${tx({ vi: "bài đang hiển thị.", en: "guides shown.", zh: "个显示中的指南。" })}`}
            </p>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="guide-results">
          {isSmartAgri && visibleArticles.length === 0 && <div className="col-span-full rounded-xl border border-slate-200 p-6 text-slate-600 dark:border-slate-700 dark:text-slate-300">
            <p>{tx({ vi: "Chưa có bài khớp nhóm và từ khóa này. Thử từ khóa ngắn hơn hoặc chọn Tất cả.", en: "No guides match this topic and search. Try a shorter term or choose All guides.", zh: "没有找到匹配的指南。请尝试更短的关键词或选择全部指南。" })}</p>
            <button type="button" onClick={() => { const next = new URLSearchParams(searchParams); next.delete('q'); next.delete('topic'); next.delete('page'); setSearchParams(next, { preventScrollReset: true }); }} className="mt-3 rounded px-2 py-2 font-semibold text-emerald-800 underline focus-visible:outline focus-visible:outline-2 dark:text-emerald-300">{tx({ vi: "Xóa bộ lọc", en: "Clear filters", zh: "清除筛选" })}</button>
          </div>}
          {pageArticles.map((article) => (
            <article
              key={article.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md hover:border-emerald-300 dark:hover:border-emerald-700/60 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Cover Image */}
                <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={article.coverImage}
                    alt={isEn ? article.coverImageAltEn || article.titleEn : article.coverImageAltVi || article.titleVi}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-xs font-semibold bg-black/60 backdrop-blur-md text-white flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{article.readTimeMinutes} {tx({ vi: "phút", en: "min", zh: "分钟" })}</span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5">
                  <div className="flex flex-wrap gap-1.5 mb-2.5">
                    {(category.subcategories ? [isEn ? category.subcategories.find(g => g.slug === article.subcategorySlug)?.titleEn : category.subcategories.find(g => g.slug === article.subcategorySlug)?.titleVi].filter((tag): tag is string => Boolean(tag)) : article.tags.slice(0, 2)).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors mb-2">
                    <Link to={`/${category.slug}/${article.slug}`}>
                      {isEn ? article.titleEn : article.titleVi}
                    </Link>
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-3 mb-4 leading-relaxed">
                    {isEn ? article.excerptEn : article.excerptVi}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-850/60 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[150px]">
                  {article.authorName}
                </span>

                <Link
                  to={`/${category.slug}/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition"
                >
                  <span>{tx({ vi: "Xem quy trình", en: "Read SOP", zh: "阅读 SOP" })}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        {hasPagination && pageCount > 1 && (
          <nav aria-label={tx({ vi: "Phân trang bài viết", en: "Guide pagination", zh: "指南分页" })} className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <button type="button" disabled={currentPage === 1} onClick={() => selectPage(currentPage - 1)}
              className="min-h-11 rounded-lg border border-slate-300 px-3 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600 dark:border-slate-600 dark:text-slate-200">{tx({ vi: "Trước", en: "Previous", zh: "上一页" })}</button>
            {pageNumbers.map((page, index) => (
              <React.Fragment key={page}>
                {index > 0 && page - pageNumbers[index - 1] > 1 && <span aria-hidden="true" className="px-1 text-slate-500">…</span>}
                <button type="button" aria-label={isEn ? `Page ${page}` : `Trang ${page}`} aria-current={page === currentPage ? 'page' : undefined}
                  onClick={() => selectPage(page)}
                  className={`min-h-11 min-w-11 rounded-lg border px-3 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${page === currentPage ? 'border-emerald-800 bg-emerald-800 text-white dark:border-emerald-600 dark:bg-emerald-600' : 'border-slate-300 bg-white text-slate-700 hover:border-emerald-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'}`}>{page}</button>
              </React.Fragment>
            ))}
            <button type="button" disabled={currentPage === pageCount} onClick={() => selectPage(currentPage + 1)}
              className="min-h-11 rounded-lg border border-slate-300 px-3 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600 dark:border-slate-600 dark:text-slate-200">{tx({ vi: "Sau", en: "Next", zh: "下一个" })}</button>
          </nav>
        )}
      </section>

      {/* 6. CROSS-CATEGORY SILO NAVIGATION */}
      <section className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 text-center">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-1">
              {tx({ vi: "Khám Phá Các Chuyên Mục Kinh Tế Xanh Khác", en: "Explore Other Green Economy Silos", zh: "探索其他绿色经济栏目" })}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {tx({ vi: "Mô hình khép kín từ nhân giống, bào chế thảo mộc đến tuần hoàn rác và tự động hóa", en: "Comprehensive guides on zero-waste urban agriculture, artisanal herbs & smart automation", zh: "零废弃城市农业、手工草本及智能自动化综合指南" })}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {otherCategories.map((c) => (
              <Link
                key={c.id}
                to={`/${c.slug}`}
                className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-600 bg-slate-50 dark:bg-slate-850 hover:bg-emerald-50/30 dark:hover:bg-emerald-950/20 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="p-2 rounded-lg bg-emerald-100/60 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 w-fit mb-2">
                    {getCategoryIcon(c.icon, 'w-4 h-4')}
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                    {isEn ? c.titleEn : c.titleVi}
                  </h4>
                </div>
                <div className="mt-3 flex items-center text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <span>{tx({ vi: "Khám phá", en: "Explore", zh: "探索" })}</span>
                  <ChevronRight className="w-3 h-3 ml-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
