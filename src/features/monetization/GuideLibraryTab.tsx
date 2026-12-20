import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, BookOpen, ArrowRight, Clock, X } from 'lucide-react';
import { MONETIZATION_CATEGORIES } from '../../data/monetization/categories.ts';
import { filterHubArticles } from '../../engines/monetization/greenEconomyHubEngine.ts';
import type { HubMetadataSnapshot } from './types.ts';
import { tx } from '../../utils/localeUtils.ts';

interface GuideLibraryTabProps {
  metadata: HubMetadataSnapshot | null;
  initialCategorySlug?: string;
  isEn: boolean;
}

const ARTICLES_PER_PAGE = 12;

export const GuideLibraryTab: React.FC<GuideLibraryTabProps> = ({
  metadata,
  initialCategorySlug = 'all',
  isEn
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategorySlug);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'title_asc'>('newest');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const listTopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedCategory(initialCategorySlug || 'all');
    setCurrentPage(1);
  }, [initialCategorySlug]);

  const categoryMap = useMemo(() => {
    const map = new Map<string, { titleVi: string; titleEn: string }>();
    for (const c of MONETIZATION_CATEGORIES) {
      map.set(c.slug, { titleVi: c.titleVi, titleEn: c.titleEn });
    }
    return map;
  }, []);

  const filteredArticles = useMemo(() => {
    if (!metadata) return [];
    return filterHubArticles(metadata.articles, {
      categorySlug: selectedCategory,
      searchQuery,
      sortBy
    });
  }, [metadata, selectedCategory, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * ARTICLES_PER_PAGE;
  const visibleArticles = filteredArticles.slice(startIdx, startIdx + ARTICLES_PER_PAGE);

  const changePage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(totalPages, page)));
    listTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={listTopRef} className="space-y-6">
      {/* Search + Category Pills + Sort Bar */}
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-slate-800 p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder={
                tx({ vi: "Tìm nhanh trong 144+ bài hướng dẫn (hỗ trợ không dấu: trun que, bokashi, dinh lang)...", en: "Search across 144+ guides (accent-insensitive, e.g. din lang, bokashi, rosemary)...", zh: "在 144+ 篇指南中搜索（不区分拼音/大小写，例如 din lang, bokashi, rosemary）..." })
              }
              className="w-full rounded-2xl border border-forest-100 dark:border-slate-700 bg-cream-50 dark:bg-charcoal-800 pl-10 pr-9 py-2.5 text-xs sm:text-sm text-forest-950 dark:text-cream-100 focus:outline-none focus:ring-2 focus:ring-herbal-500/40"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCurrentPage(1);
                }}
                aria-label={tx({ vi: "Xóa tìm kiếm", en: "Clear search", zh: "清空搜索" })}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'newest' | 'oldest' | 'title_asc')}
              className="rounded-2xl border border-forest-100 dark:border-slate-700 bg-cream-50 dark:bg-charcoal-800 px-3 py-2.5 text-xs font-semibold text-forest-900 dark:text-cream-100"
            >
              <option value="newest">{tx({ vi: "Mới cập nhật", en: "Newest Updated", zh: "最新更新" })}</option>
              <option value="title_asc">{tx({ vi: "Tiêu đề (A–Z)", en: "Title (A–Z)", zh: "标题 (A–Z)" })}</option>
              <option value="oldest">{tx({ vi: "Cũ đến mới", en: "Oldest First", zh: "最早优先" })}</option>
            </select>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 px-2 whitespace-nowrap">
              {filteredArticles.length} {tx({ vi: "bài", en: "guides", zh: "篇指南" })}
            </span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setCurrentPage(1);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border transition ${
              selectedCategory === 'all'
                ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-950'
                : 'bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-slate-300 border-forest-100 dark:border-slate-700 hover:bg-forest-50'
            }`}
          >
            {tx({ vi: "Tất cả", en: "All Silos", zh: "所有分类" })} ({metadata?.totalArticles ?? 0})
          </button>

          {MONETIZATION_CATEGORIES.map((cat) => {
            const count = metadata?.countsByCategory[cat.slug] ?? 0;
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.slug);
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition ${
                  active
                    ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-950'
                    : 'bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-slate-300 border-forest-100 dark:border-slate-700 hover:bg-forest-50'
                }`}
              >
                {isEn ? cat.titleEn.split('&')[0].trim() : cat.titleVi.split('&')[0].trim()} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Articles Grid */}
      {!metadata ? (
        <div className="bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-slate-800 p-12 text-center text-xs font-semibold text-slate-500">
          {tx({ vi: "Đang nạp thư viện 144+ bài hướng dẫn...", en: "Loading guide metadata...", zh: "正在加载指南元数据..." })}
        </div>
      ) : visibleArticles.length === 0 ? (
        <div className="bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-slate-800 p-12 text-center space-y-3">
          <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm font-bold text-forest-950 dark:text-cream-100">
            {tx({ vi: "Không tìm thấy bài viết khớp từ khóa", en: "No matching guides found", zh: "未找到匹配的指南" })}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
              setCurrentPage(1);
            }}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
          >
            {tx({ vi: "Đặt lại bộ lọc", en: "Reset Filters", zh: "重置筛选" })}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleArticles.map((art) => {
            const catMeta = categoryMap.get(art.categorySlug);
            return (
              <article
                key={art.id}
                className="bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-slate-800 hover:border-herbal-500/60 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  <div className="relative h-40 bg-forest-50 dark:bg-slate-800 overflow-hidden">
                    <img
                      src={art.image}
                      alt={art.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/65 backdrop-blur-xs text-white text-[10px] font-semibold">
                      {catMeta
                        ? isEn
                          ? catMeta.titleEn.split('&')[0].trim()
                          : catMeta.titleVi.split('&')[0].trim()
                        : art.categorySlug}
                    </span>
                  </div>

                  <div className="p-5 space-y-2">
                    <h3 className="text-sm sm:text-base font-serif font-bold text-forest-950 dark:text-cream-50 group-hover:text-herbal-700 dark:group-hover:text-emerald-400 transition-colors line-clamp-2 leading-snug">
                      <Link to={art.path}>{art.title}</Link>
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                      {art.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3 bg-cream-50/70 dark:bg-charcoal-800/60 border-t border-forest-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{art.lastmod}</span>
                  </span>
                  <Link
                    to={art.path}
                    className="font-bold text-herbal-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
                  >
                    <span>{tx({ vi: "Xem hướng dẫn", en: "Read Guide", zh: "阅读指南" })}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => changePage(safePage - 1)}
            className="px-3.5 py-2 rounded-xl border border-forest-100 dark:border-slate-700 bg-white dark:bg-charcoal-900 text-xs font-bold disabled:opacity-40"
          >
            {tx({ vi: "Trang trước", en: "Previous", zh: "上一页" })}
          </button>

          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 px-3">
            {tx({ vi: "Trang", en: "Page", zh: "页" })} {safePage} / {totalPages}
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => changePage(safePage + 1)}
            className="px-3.5 py-2 rounded-xl border border-forest-100 dark:border-slate-700 bg-white dark:bg-charcoal-900 text-xs font-bold disabled:opacity-40"
          >
            {tx({ vi: "Trang sau", en: "Next", zh: "下一页" })}
          </button>
        </div>
      )}
    </div>
  );
};
