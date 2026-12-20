import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Calendar,
  ChevronRight,
  Clock,
  Newspaper,
  Search,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useSEO } from '../utils/useSEO.ts';
import type {
  AgritechNewsFocusTag,
  LocalizedAgritechNewsItem,
  NewsCadence,
} from '../types/agritechNews.ts';
import {
  AGRITECH_FOCUS_TAGS,
  CADENCE_META,
  FOCUS_TAG_ORDER,
  getAgritechNewsList,
  getCadenceLabel,
  searchAgritechNews,
} from '../services/agritechNewsService.ts';
import {
  AgritechNewsSidebarShell,
  type SidebarNavGroup,
} from '../components/agritechNews/AgritechNewsSidebarShell.tsx';
import { tx } from '../utils/localeUtils.ts';

export const AgritechNewsPage: React.FC<{ cadenceFilter?: NewsCadence }> = ({ cadenceFilter }) => {
  const { language: lang, isEn, zhContentRev } = useLanguage();
  const [query, setQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<AgritechNewsFocusTag | 'all'>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');

  const allNewsPosts = useMemo(() => getAgritechNewsList(lang), [lang, zhContentRev]);

  const latestByCadence = useMemo(() => {
    const map: Partial<Record<NewsCadence, LocalizedAgritechNewsItem>> = {};
    for (const p of allNewsPosts) {
      if (p.cadence && !map[p.cadence]) map[p.cadence] = p;
    }
    return map;
  }, [allNewsPosts]);

  const availableYears = useMemo(() => {
    const set = new Set<string>();
    for (const p of allNewsPosts) {
      const y = p.period_key?.slice(0, 4) || p.published_at.slice(0, 4);
      if (y) set.add(y);
    }
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, [allNewsPosts]);

  const filteredPosts = useMemo(() => {
    const base = allNewsPosts.filter((p) => {
      if (cadenceFilter && p.cadence !== cadenceFilter) return false;
      if (selectedTag !== 'all' && !(p.focus_tags || []).includes(selectedTag)) return false;
      if (selectedYear !== 'all') {
        const y = p.period_key?.slice(0, 4) || p.published_at.slice(0, 4);
        if (y !== selectedYear) return false;
      }
      return true;
    });
    const trimmed = query.trim();
    if (!trimmed) return base;
    return searchAgritechNews(base, trimmed, base.length || 1);
  }, [allNewsPosts, cadenceFilter, selectedTag, selectedYear, query]);

  const pageTitle = cadenceFilter
    ? `${getCadenceLabel(cadenceFilter, lang)} — ${
        tx({ vi: "Tin Nông nghiệp Công nghệ cao", en: "High-Tech Agriculture News", zh: "高科技农业新闻" })
      }`
    : tx({ vi: "Tin tức Nông nghiệp Công nghệ cao — Ngày, Tuần, Tháng, Năm", en: "High-Tech Agriculture News — Daily, Weekly, Monthly & Annual", zh: "高科技农业新闻 — 日报、周报、月报与年报" });

  const canonicalPath = cadenceFilter ? CADENCE_META[cadenceFilter].path : '/tin-nong-nghiep-cnc';

  const jsonLdSchemas = useMemo(() => {
    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: tx({ vi: "Trang chủ", en: "Home", zh: "首页" }),
        item: 'https://yeutrongcay.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: tx({ vi: "Tin Nông nghiệp CNC", en: "High-Tech Agriculture News", zh: "高科技农业新闻" }),
        item: 'https://yeutrongcay.com/tin-nong-nghiep-cnc',
      },
    ];
    if (cadenceFilter) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 3,
        name: getCadenceLabel(cadenceFilter, lang),
        item: `https://yeutrongcay.com${canonicalPath}`,
      });
    }

    return [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: pageTitle,
        url: `https://yeutrongcay.com${canonicalPath}`,
        publisher: {
          '@type': 'Organization',
          name: 'Yêu Trồng Cây',
          url: 'https://yeutrongcay.com',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems,
      },
    ];
  }, [cadenceFilter, canonicalPath, isEn, lang, pageTitle]);

  useSEO({
    title: `${pageTitle} | Yêu Trồng Cây`,
    description: tx({ vi: "Tổng hợp và phân tích Tin tức Nông nghiệp Công nghệ cao & Agritech theo chu kỳ Ngày, Tuần, Tháng, Năm: IoT, nhà màng thủy canh, AI, drone, sinh học và chuỗi lạnh kèm biểu đồ tương tác.", en: "Structured synthesis of Vietnam and global High-Tech Agriculture and Agritech news across Daily, Weekly, Monthly, and Annual cadences with interactive charts and verified sources.", zh: "结构化综合越南及全球高科技农业与 Agritech 新闻，涵盖日报、周报、月报、年报，配有互动图表和已验证的数据来源。" }),
    canonicalUrl: `https://yeutrongcay.com${canonicalPath}`,
    ogImage: 'https://yeutrongcay.com/yeutrongcay-nong-nghiep-so.jpg',
    keywords: [
      'tin nông nghiệp công nghệ cao',
      'tin tức agritech',
      'high-tech agriculture news vietnam',
      'nông nghiệp thông minh',
      'iot nông nghiệp',
      'yêu trồng cây',
    ],
    jsonLdSchemas,
  });

  const heroLead = latestByCadence.daily || allNewsPosts[0];
  const pinnedCadences: NewsCadence[] = ['weekly', 'monthly', 'yearly'];

  const cadenceCounts = useMemo(() => {
    const counts: Record<NewsCadence, number> = { daily: 0, weekly: 0, monthly: 0, yearly: 0 };
    for (const p of allNewsPosts) {
      if (p.cadence in counts) counts[p.cadence] += 1;
    }
    return counts;
  }, [allNewsPosts]);

  const tagCounts = useMemo(() => {
    const counts: Partial<Record<AgritechNewsFocusTag, number>> = {};
    for (const p of allNewsPosts) {
      if (cadenceFilter && p.cadence !== cadenceFilter) continue;
      for (const t of p.focus_tags || []) {
        if (t in AGRITECH_FOCUS_TAGS) {
          counts[t] = (counts[t] || 0) + 1;
        }
      }
    }
    return counts;
  }, [allNewsPosts, cadenceFilter]);

  const sidebarGroups: SidebarNavGroup[] = [
    {
      label: tx({ vi: "Chu kỳ tổng hợp", en: "Reporting Cadence", zh: "发布周期" }),
      items: [
        {
          id: 'all-cadences',
          to: '/tin-nong-nghiep-cnc',
          title: tx({ vi: "Tất cả chu kỳ", en: "All Cadences", zh: "所有周期" }),
          accentColor: '#15803D',
          active: !cadenceFilter,
          count: allNewsPosts.length,
        },
        ...(['daily', 'weekly', 'monthly', 'yearly'] as NewsCadence[]).map((cad) => ({
          id: cad,
          to: CADENCE_META[cad].path,
          title: getCadenceLabel(cad, lang),
          accentColor: CADENCE_META[cad].accentColor,
          active: cadenceFilter === cad,
          count: cadenceCounts[cad],
        })),
      ],
    },
    {
      label: tx({ vi: "Chủ đề Nông nghiệp CNC", en: "Agritech Focus Topics", zh: "Agritech 核心主题" }),
      items: [
        {
          id: 'tag-all',
          onClick: () => setSelectedTag('all'),
          title: tx({ vi: "Mọi chủ đề CNC", en: "All Agritech Topics", zh: "所有 Agritech 主题" }),
          accentColor: '#64748B',
          active: selectedTag === 'all',
        },
        ...FOCUS_TAG_ORDER.map((tag) => ({
          id: `tag-${tag}`,
          onClick: () => setSelectedTag(tag),
          title: isEn ? AGRITECH_FOCUS_TAGS[tag].en : AGRITECH_FOCUS_TAGS[tag].vi,
          accentColor: AGRITECH_FOCUS_TAGS[tag].color,
          active: selectedTag === tag,
          count: tagCounts[tag] || 0,
        })),
      ],
    },
  ];

  const heroBanner = (
    <section className="rounded-3xl bg-gradient-to-r from-forest-950 via-forest-900 to-teal-900 text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-sm">
      <div className="space-y-2.5 max-w-3xl">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-emerald-100/90">
          <Link to="/" className="hover:underline">
            {tx({ vi: "Trang chủ", en: "Home", zh: "首页" })}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/tin-nong-nghiep-cnc" className="hover:underline">
            {tx({ vi: "Tin Nông nghiệp CNC", en: "High-Tech Agriculture News", zh: "高科技农业新闻" })}
          </Link>
          {cadenceFilter && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="font-semibold text-white">{getCadenceLabel(cadenceFilter, lang)}</span>
            </>
          )}
        </nav>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-bold uppercase tracking-wider">
          <BarChart3 className="w-3.5 h-3.5 text-amber-300" />
          {tx({ vi: "Dữ liệu chuẩn hóa • Biểu đồ tương tác • 4 Chu kỳ", en: "Standardized Data • Interactive Charts • 4 Cadences", zh: "标准化数据 • 互动图表 • 4 种周期" })}
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold tracking-tight leading-snug">
          {pageTitle}
        </h1>

        <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed max-w-2xl">
          {tx({ vi: "Hệ thống bản tin tổng hợp Nông nghiệp Công nghệ cao theo cấu trúc Ngày – Tuần – Tháng – Năm, cập nhật IoT, nhà màng thủy canh, AI/drone, công nghệ sinh học, truy xuất chuỗi lạnh và chính sách đầu tư kèm biểu đồ trực quan.", en: "Structured synthesis of Vietnam and global Agritech developments across Daily, Weekly, Monthly, and Annual editions — covering IoT, greenhouses, agricultural AI/drones, biotech, cold chain, and policy.", zh: "越南及全球 Agritech 发展的结构化综合日报、周报、月报和年报 — 涵盖物联网、温室、农业 AI/无人机、生物技术、冷链和政策。" })}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <Link
          to="/san-agritech"
          className="px-4 py-2.5 rounded-xl bg-white text-forest-950 hover:bg-emerald-50 text-xs font-bold inline-flex items-center gap-1.5 transition-colors shadow-xs"
        >
          {tx({ vi: "Sàn Agritech (200+ công ty)", en: "Agritech Directory (200+)", zh: "Agritech 目录 (200+)" })}
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          to="/nong-nghiep-thong-minh"
          className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
        >
          {tx({ vi: "Cẩm nang Nông nghiệp Thông minh", en: "Smart Agriculture Guides", zh: "智慧农业指南" })}
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );

  return (
    <AgritechNewsSidebarShell
      sidebarTitle={tx({ vi: "Tin Nông nghiệp CNC", en: "High-Tech Agri News", zh: "高科技农业新闻" })}
      groups={sidebarGroups}
      topBanner={heroBanner}
    >
      {/* Tier 1: Multi-Cadence Spotlight Bento */}
      {!cadenceFilter && allNewsPosts.length > 0 && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {heroLead && (
            <Link
              to={`/tin-nong-nghiep-cnc/${heroLead.slug}`}
              className="lg:col-span-8 group rounded-2xl border border-forest-100 dark:border-forest-800 bg-white dark:bg-charcoal-900 p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-herbal-600 dark:hover:border-herbal-500 hover:shadow-md transition-all"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${
                      CADENCE_META[heroLead.cadence].badgeClass
                    }`}
                  >
                    {getCadenceLabel(heroLead.cadence, lang, true)} • {heroLead.period_key}
                  </span>
                  <span className="text-forest-600 dark:text-slate-400 tabular-nums">
                    {heroLead.published_at.slice(0, 10)}
                  </span>
                  {heroLead.chart_count > 0 && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-herbal-700 dark:text-herbal-300 bg-herbal-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                      <BarChart3 className="w-3 h-3" />
                      {heroLead.chart_count} {tx({ vi: "biểu đồ", en: "charts", zh: "图表" })}
                    </span>
                  )}
                </div>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-forest-950 dark:text-cream-100 group-hover:text-herbal-700 dark:group-hover:text-herbal-400 transition-colors leading-snug">
                  {heroLead.title}
                </h2>
                <p className="text-xs sm:text-sm text-forest-700 dark:text-slate-300 leading-relaxed line-clamp-3">
                  {heroLead.tldr || heroLead.excerpt}
                </p>
              </div>

              {heroLead.kpi_strip.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3 border-t border-forest-100 dark:border-forest-800">
                  {heroLead.kpi_strip.slice(0, 4).map((kpi) => (
                    <div
                      key={kpi.label}
                      className="p-2.5 rounded-xl bg-forest-50/70 dark:bg-charcoal-800 border border-forest-100 dark:border-forest-800"
                    >
                      <div className="text-[10px] text-forest-600 dark:text-slate-400 truncate">{kpi.label}</div>
                      <div className="font-mono text-sm font-bold text-forest-950 dark:text-cream-100 tabular-nums mt-0.5">
                        {kpi.value}
                      </div>
                      {kpi.change && (
                        <div
                          className={`text-[10px] font-semibold inline-flex items-center gap-0.5 mt-0.5 ${
                            kpi.trend === 'down'
                              ? 'text-rose-600 dark:text-rose-400'
                              : kpi.trend === 'up'
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-forest-600 dark:text-slate-400'
                          }`}
                        >
                          {kpi.trend === 'up' && <TrendingUp className="w-3 h-3 shrink-0" />}
                          {kpi.trend === 'down' && <TrendingDown className="w-3 h-3 shrink-0" />}
                          <span className="truncate">{kpi.change}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </Link>
          )}

          <div className="lg:col-span-4 flex flex-col gap-3">
            {pinnedCadences.map((cad) => {
              const item = latestByCadence[cad];
              const meta = CADENCE_META[cad];
              return item ? (
                <Link
                  key={cad}
                  to={`/tin-nong-nghiep-cnc/${item.slug}`}
                  className="flex-1 rounded-xl border border-forest-100 dark:border-forest-800 bg-white dark:bg-charcoal-900 p-4 hover:border-herbal-600 dark:hover:border-herbal-500 transition-colors flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${meta.badgeClass}`}>
                      {getCadenceLabel(cad, lang, true)} • {item.period_key}
                    </span>
                    <span className="text-[11px] text-forest-600 dark:text-slate-400 tabular-nums">
                      {item.published_at.slice(0, 10)}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-forest-950 dark:text-cream-100 line-clamp-2 leading-snug hover:text-herbal-700 dark:hover:text-herbal-400">
                    {item.title}
                  </h3>
                </Link>
              ) : (
                <Link
                  key={cad}
                  to={meta.path}
                  className="flex-1 rounded-xl border border-dashed border-forest-200 dark:border-forest-700 bg-forest-50/50 dark:bg-charcoal-900/60 p-4 flex flex-col justify-center gap-1 hover:border-herbal-600 dark:hover:border-herbal-500 transition-colors"
                >
                  <span className={`self-start px-2 py-0.5 rounded-full border text-[10px] font-bold ${meta.badgeClass}`}>
                    {getCadenceLabel(cad, lang)}
                  </span>
                  <span className="text-xs text-forest-600 dark:text-slate-400">
                    {tx({ vi: "Sẵn sàng đón bản tin định kỳ đầu tiên", en: "Ready for first scheduled edition", zh: "准备迎接首期定期发布" })}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Tier 2: Compact Search & Year Filter Bar */}
      <section className="rounded-2xl border border-forest-100 dark:border-forest-800 bg-white dark:bg-charcoal-900 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-forest-700 dark:text-slate-300">
          <span className="font-bold text-forest-950 dark:text-cream-100">
            {cadenceFilter ? getCadenceLabel(cadenceFilter, lang) : tx({ vi: "Tất cả chu kỳ", en: "All Cadences", zh: "所有周期" })}
          </span>
          {selectedTag !== 'all' && (
            <>
              <span>•</span>
              <span className="px-2.5 py-0.5 rounded-full bg-herbal-50 dark:bg-emerald-950/60 text-herbal-700 dark:text-herbal-300 font-semibold inline-flex items-center gap-1.5">
                {isEn ? AGRITECH_FOCUS_TAGS[selectedTag].en : AGRITECH_FOCUS_TAGS[selectedTag].vi}
                <button
                  type="button"
                  onClick={() => setSelectedTag('all')}
                  aria-label={tx({ vi: "Bỏ lọc chủ đề", en: "Clear topic filter", zh: "清除主题筛选" })}
                  className="hover:text-rose-600 dark:hover:text-rose-400 font-bold cursor-pointer"
                >
                  ×
                </button>
              </span>
            </>
          )}
          <span>•</span>
          <span className="font-mono tabular-nums">
            {filteredPosts.length} {tx({ vi: "bản tin", en: "briefings", zh: "篇简报" })}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {availableYears.length > 0 && (
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              aria-label={tx({ vi: "Lọc theo năm", en: "Filter by year", zh: "按年份筛选" })}
              className="px-3 py-1.5 rounded-lg border border-forest-200 dark:border-forest-700 bg-forest-50 dark:bg-charcoal-800 text-xs font-medium text-forest-900 dark:text-cream-100"
            >
              <option value="all">{tx({ vi: "Mọi năm", en: "All years", zh: "所有年份" })}</option>
              {availableYears.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          )}

          <div className="relative flex-1 sm:w-64">
            <Search className="w-3.5 h-3.5 text-forest-500 dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tx({ vi: "Tìm theo kỳ hoặc từ khóa...", en: "Search period or keyword...", zh: "搜索期数或关键词..." })}
              className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-forest-200 dark:border-forest-700 bg-forest-50 dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-100 placeholder:text-forest-500/70 dark:placeholder:text-slate-400 focus:outline-none focus:border-herbal-600 dark:focus:border-herbal-500"
            />
          </div>
        </div>
      </section>

      {/* Tier 3: Briefings Grid */}
      {filteredPosts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-forest-200 dark:border-forest-700 bg-white dark:bg-charcoal-900 p-10 text-center space-y-3">
          <Calendar className="w-8 h-8 text-herbal-600 dark:text-herbal-400 mx-auto opacity-90" />
          <h2 className="text-lg font-serif font-bold text-forest-950 dark:text-cream-100">
            {tx({ vi: "Chưa có bản tin phù hợp trong bộ lọc hiện tại", en: "No matching high-tech agriculture briefings found", zh: "未找到符合筛选条件的高科技农业简报" })}
          </h2>
          <p className="text-xs sm:text-sm text-forest-700 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            {tx({ vi: "Hệ thống Tin tức Nông nghiệp Công nghệ cao đã sẵn sàng vận hành. Các bản tin tổng hợp Ngày, Tuần, Tháng, Năm có kèm biểu đồ tương tác, FAQ, câu hỏi kiểm tra nhanh và nguồn tham chiếu sẽ xuất hiện tại đây ngay sau khi xuất bản.", en: "The High-Tech Agriculture News hub is live and standardized. Daily, Weekly, Monthly, and Annual editions with interactive SVG charts, FAQs, quizzes, and verified sources will appear here once published.", zh: "高科技农业新闻中心已上线并实现标准化。发布后，带有互动 SVG 图表、常见问题、测验和验证来源的日报、周报、月报和年报将在此处显示。" })}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              to="/san-agritech"
              className="px-4 py-2 rounded-xl bg-forest-900 hover:bg-forest-800 dark:bg-herbal-600 dark:hover:bg-herbal-500 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              {tx({ vi: "Khám phá Sàn Agritech", en: "Explore Agritech Directory", zh: "探索 Agritech 目录" })}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/nong-nghiep-thong-minh"
              className="px-4 py-2 rounded-xl border border-forest-200 dark:border-forest-700 bg-forest-50 dark:bg-charcoal-800 hover:border-herbal-600 text-forest-900 dark:text-cream-100 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              {tx({ vi: "Xem cẩm nang Nông nghiệp Thông minh", en: "Smart Agriculture Guides", zh: "查看智慧农业指南" })}
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPosts.map((post) => {
            const cadMeta = CADENCE_META[post.cadence];
            return (
              <Link
                key={post.slug}
                to={`/tin-nong-nghiep-cnc/${post.slug}`}
                className="group rounded-2xl border border-forest-100 dark:border-forest-800 bg-white dark:bg-charcoal-900 overflow-hidden hover:border-herbal-600 dark:hover:border-herbal-500 hover:shadow-md flex flex-col transition-all"
              >
                {post.featured_image ? (
                  <div className="h-44 bg-forest-50 dark:bg-charcoal-800 overflow-hidden">
                    <img
                      src={post.featured_image}
                      alt={post.featured_image_alt || post.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className="h-28 bg-gradient-to-br from-forest-950 via-forest-900 to-teal-900 p-4 flex items-end justify-between text-white">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold bg-white/15 px-2.5 py-1 rounded-full">
                      <Newspaper className="w-3.5 h-3.5 text-amber-300" />
                      <span>{post.period_key}</span>
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-200">
                      Yêu Trồng Cây
                    </span>
                  </div>
                )}

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-forest-600 dark:text-slate-400 tabular-nums">
                      <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${cadMeta.badgeClass}`}>
                        {getCadenceLabel(post.cadence, lang, true)} • {post.period_key}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {post.reading_minutes} {tx({ vi: "phút", en: "min", zh: "分钟" })}
                      </span>
                    </div>

                    <h2 className="text-base font-serif font-bold text-forest-950 dark:text-cream-100 group-hover:text-herbal-700 dark:group-hover:text-herbal-400 line-clamp-2 leading-snug">
                      {post.title}
                    </h2>

                    <p className="text-xs text-forest-700 dark:text-slate-300 line-clamp-3 leading-relaxed">
                      {post.tldr || post.excerpt}
                    </p>

                    {post.kpi_strip.length > 0 && (
                      <div className="grid grid-cols-2 gap-2 pt-2">
                        {post.kpi_strip.slice(0, 2).map((k) => (
                          <div
                            key={k.label}
                            className="px-2.5 py-1.5 rounded-lg bg-forest-50/70 dark:bg-charcoal-800 border border-forest-100 dark:border-forest-800"
                          >
                            <div className="text-[10px] text-forest-600 dark:text-slate-400 truncate">{k.label}</div>
                            <div className="font-mono text-xs font-bold text-forest-950 dark:text-cream-100 tabular-nums">
                              {k.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-2.5 border-t border-forest-100 dark:border-forest-800 flex items-center justify-between text-xs">
                    <span className="font-bold text-herbal-700 dark:text-herbal-400 inline-flex items-center gap-1">
                      {tx({ vi: "Đọc phân tích", en: "Read briefing", zh: "阅读分析" })} <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    {post.chart_count > 0 && (
                      <span className="text-[11px] font-semibold text-forest-600 dark:text-slate-400 inline-flex items-center gap-1">
                        <BarChart3 className="w-3.5 h-3.5 text-herbal-600 dark:text-herbal-400" />
                        {post.chart_count} {tx({ vi: "biểu đồ", en: "charts", zh: "图表" })}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </AgritechNewsSidebarShell>
  );
};
