import React, { useState, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  Landmark,
  BookOpen,
  Clock,
  ArrowRight,
  Search,
  Scale,
  Calculator,
  ShieldAlert,
  Sparkles,
  Trees,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useSEO } from '../utils/useSEO.ts';
import {
  ESTATE_PILLARS,
  ESTATE_ARTICLES,
  EstatePillarId,
  getEstatePillarById,
} from '../data/multiUseEstate/index.ts';
import {
  MultiUseLegalCheckerWidget,
  MultiUseRoiCalculatorWidget,
} from '../components/multiUseEstate/index.ts';
import { tx } from '../utils/localeUtils.ts';
import { overlayZhEstatePillar, overlayZhBdsArticle } from '../services/zhContentService.ts';

const ARTICLES_PER_PAGE = 9;

export const MultiUseEstatePage: React.FC = () => {
  const { t, isEn, language, zhContentRev } = useLanguage();
  const [selectedPillar, setSelectedPillar] = useState<EstatePillarId | 'all'>('all');
  const [keyword, setKeyword] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const articlesHeadingRef = useRef<HTMLHeadingElement>(null);
  const [activeTool, setActiveTool] = useState<'legal' | 'roi'>('legal');

  const filteredArticles = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return ESTATE_ARTICLES.map((a) => overlayZhBdsArticle(a, language)).filter((article) => {
      const matchPillar = selectedPillar === 'all' || article.pillarId === selectedPillar;
      if (!matchPillar) return false;
      if (!q) return true;
      const hay = [
        article.titleVi,
        article.titleEn,
        article.excerptVi,
        article.excerptEn,
        ...article.tags,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [selectedPillar, keyword, language, zhContentRev]);

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE));
  const page = Math.min(currentPage, totalPages);
  const firstArticleIndex = (page - 1) * ARTICLES_PER_PAGE;
  const visibleArticles = filteredArticles.slice(firstArticleIndex, firstArticleIndex + ARTICLES_PER_PAGE);
  const pageNumbers: (number | 'ellipsis')[] = totalPages <= 7
    ? Array.from({ length: totalPages }, (_, index) => index + 1)
    : (() => {
        const start = Math.max(2, Math.min(page - 1, totalPages - 3));
        return [
          1,
          ...(start > 2 ? ['ellipsis' as const] : []),
          start, start + 1, start + 2,
          ...(start + 2 < totalPages - 1 ? ['ellipsis' as const] : []),
          totalPages,
        ];
      })();

  const changePage = (nextPage: number) => {
    setCurrentPage(Math.max(1, Math.min(nextPage, totalPages)));
    articlesHeadingRef.current?.focus({ preventScroll: true });
    articlesHeadingRef.current?.scrollIntoView({ block: 'start', behavior: 'auto' });
  };

  useSEO({
    title: tx({ vi: "Bất Động Sản Đa Dụng & Sinh Thái (Luật Đất Đai 2024) | Yêu Trồng Cây", en: "Multi-Use Ecological Real Estate & Land Law 2024 | Yeu Trong Cay", zh: "多用途生态地产与土地法2024 | YeuTrongCay" }),
    description: tx({ vi: "Chuyên trang Bất động sản đa dụng: pháp lý, mô hình khai thác, kiến trúc sinh thái, kinh tế vườn rừng, tài chính, phát triển khách hàng và hợp tác vận hành.", en: "Explore multi-purpose land law, operating models, ecological design, agroforestry, finance, customer development, and operating partnerships.", zh: "探索多用途土地法、运营模式、生态设计、农林复合、财务、客户开发与运营合伙关系。" }),
    canonicalUrl: 'https://yeutrongcay.com/bds-da-dung',
    ogImage: 'https://yeutrongcay.com/yeutrongcay-nong-nghiep-so.jpg',
    ogType: 'website',
    jsonLdSchemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: tx({ vi: "Trang chủ", en: "Home", zh: "首页" }),
            item: 'https://yeutrongcay.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: tx({ vi: "Bất Động Sản Đa Dụng", en: "Multi-Use Estate", zh: "多用途生态地产" }),
            item: 'https://yeutrongcay.com/bds-da-dung',
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: tx({ vi: "Chuyên Trang Nghiên Cứu Bất Động Sản Đa Dụng", en: "Multi-Use Ecological Real Estate Hub", zh: "多用途生态地产研究中心" }),
        description: isEn
          ? `${ESTATE_PILLARS.length} research pillars with articles, practical guides, a legal checker and a cashflow simulator.`
          : `${ESTATE_PILLARS.length} trụ cột nghiên cứu với bài phân tích, hướng dẫn thực hành và công cụ tham khảo pháp lý & dòng tiền.`,
        url: 'https://yeutrongcay.com/bds-da-dung',
      },
    ],
  });

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-charcoal-950 flex flex-col transition-colors">
      {/* Breadcrumb */}
      <div className="bg-white dark:bg-charcoal-900 border-b border-forest-100 dark:border-forest-800 py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 text-xs text-forest-600 dark:text-forest-400">
          <Link to="/" className="hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center gap-1 transition">
            <Home className="w-3.5 h-3.5" />
            <span>{t('plantDetail.breadcrumbHome')}</span>
          </Link>
          <ChevronRight className="w-3 h-3 opacity-60 shrink-0" />
          <span className="font-bold text-teal-800 dark:text-teal-300 flex items-center gap-1">
            <Landmark className="w-3.5 h-3.5" />
            <span>{tx({ vi: "Bất Động Sản Đa Dụng", en: "Multi-Use Ecological Real Estate", zh: "多用途生态地产" })}</span>
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-forest-950 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-forest-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(20,184,166,0.22),transparent_55%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-200 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {tx({ vi: "Chuyên Đề Nghiên Cứu • Luật Đất Đai 2024 & Sinh Thái Đa Công Năng", en: "Research Hub • Land Law 2024 & Regenerative Estates", zh: "研究中心 • 土地法 2024 与再生地产" })}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight leading-tight text-white">
              {tx({ vi: "Bất Động Sản Đa Dụng & Sinh Thái Bền Vững", en: "Multi-Use Ecological Real Estate", zh: "多用途生态地产" })}
            </h1>

            <p className="text-sm sm:text-base text-forest-200 max-w-2xl leading-relaxed">
              {tx({ vi: "Hệ thống hóa kiến thức về pháp lý đất đai, mô hình khai thác, kiến trúc sinh thái, kinh tế vườn rừng và tài chính; mở rộng sang thị trường, phát triển khách hàng và hợp tác vận hành.", en: "Explore land law, operating models, ecological design, agroforestry and finance, alongside market research, customer development and operating partnerships.", zh: "探索土地法、运营模式、生态设计、农林复合与财务，以及市场研究、客户开发和运营合伙关系。" })}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#research-articles"
                className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-forest-950 font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition shadow-md"
              >
                <BookOpen className="w-4 h-4" />
                <span>{tx({ vi: "Đọc Bài Phân Tích & Hướng Dẫn", en: "Browse Articles & Guides", zh: "浏览文章与指南" })}</span>
              </a>
              <a
                href="#interactive-tools"
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition"
              >
                <Scale className="w-4 h-4 text-teal-300" />
                <span>{tx({ vi: "Công Cụ Tra Cứu & Tính ROI", en: "Legal & ROI Tools", zh: "法律与 ROI 工具" })}</span>
              </a>
              <Link
                to="/cay-da-dung"
                className="px-4 py-2.5 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-100 border border-emerald-400/30 font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition"
              >
                <Trees className="w-4 h-4 text-emerald-300" />
                <span>{tx({ vi: "Tra Cứu Cây Đa Dụng (MPTS)", en: "MPTS Flora Catalog", zh: "多用途树木 (MPTS) 目录" })}</span>
              </Link>
            </div>
          </div>

          {/* Stats Box */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <p className="text-2xl font-extrabold font-mono text-teal-300">{ESTATE_PILLARS.length}</p>
              <p className="text-xs text-forest-200 mt-1">
                {tx({ vi: "Trụ cột nghiên cứu chuyên sâu", en: "Core Research Pillars", zh: "核心研究支柱" })}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <p className="text-2xl font-extrabold font-mono text-emerald-300">{tx({ vi: "Đ.218", en: "Art. 218", zh: "第218条" })}</p>
              <p className="text-xs text-forest-200 mt-1">
                {tx({ vi: "Luật Đất đai 2024 & NĐ 102", en: "Land Law 2024 & Decree 102", zh: "2024土地法与第102号法令" })}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <p className="text-2xl font-extrabold font-mono text-amber-300">2</p>
              <p className="text-xs text-forest-200 mt-1">
                {tx({ vi: "Công cụ kiểm tra & tính dòng tiền", en: "Interactive Simulators", zh: "互动模拟器" })}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <p className="text-2xl font-extrabold font-mono text-lime-300">100%</p>
              <p className="text-xs text-forest-200 mt-1">
                {tx({ vi: "Liên kết hệ sinh thái cây bản địa", en: "Linked to Native Flora", zh: "链接至本土植物" })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* Filter & Search Bar */}
        <section id="research-articles" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 ref={articlesHeadingRef} tabIndex={-1} className="scroll-mt-32 text-xl sm:text-2xl font-serif font-bold text-forest-950 dark:text-cream-50">
                {tx({ vi: "Kho Bài Nghiên Cứu Chuyên Sâu", en: "Published Research & Field Guides", zh: "已发布研究与实地指南" })}
              </h2>
              <p className="text-xs sm:text-sm text-forest-600 dark:text-forest-400 mt-1">
                {isEn
                  ? `Select one of the ${ESTATE_PILLARS.length} pillars below to filter articles and guides.`
                  : `Lọc theo ${ESTATE_PILLARS.length} trụ cột về pháp lý, mô hình, kiến trúc, vườn rừng, tài chính, thị trường và vận hành.`}
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-forest-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => {
                  setKeyword(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder={tx({ vi: "Tìm bài viết, Điều 218, farmstay...", en: "Search topic, law, model...", zh: "搜索主题、法律、模式..." })}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-200 dark:border-forest-700 text-xs sm:text-sm text-forest-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          {/* Pillar Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedPillar('all');
                setCurrentPage(1);
              }}
              aria-pressed={selectedPillar === 'all'}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                selectedPillar === 'all'
                  ? 'bg-forest-900 text-white border-forest-900 dark:bg-teal-600 dark:border-teal-500'
                  : 'bg-white dark:bg-charcoal-900 text-forest-800 dark:text-cream-200 border-forest-200 dark:border-forest-800 hover:bg-forest-50 dark:hover:bg-charcoal-800'
              }`}
            >
              {isEn ? `All Pillars (${ESTATE_ARTICLES.length})` : `Tất cả (${ESTATE_ARTICLES.length})`}
            </button>
            {ESTATE_PILLARS.map((rawPillar) => { const pillar = overlayZhEstatePillar(rawPillar, language); return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => {
                  setSelectedPillar(pillar.id);
                  setCurrentPage(1);
                }}
                aria-pressed={selectedPillar === pillar.id}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                  selectedPillar === pillar.id
                    ? 'bg-teal-700 text-white border-teal-700 dark:bg-teal-600 dark:border-teal-500'
                    : 'bg-white dark:bg-charcoal-900 text-forest-800 dark:text-cream-200 border-forest-200 dark:border-forest-800 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                }`}
              >
                {isEn ? pillar.shortTitleEn : pillar.shortTitleVi}
              </button>
            ); })}
          </div>

          {/* Articles Grid */}
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleArticles.map((article) => {
                const rawPillar = getEstatePillarById(article.pillarId);
                const pillar = rawPillar ? overlayZhEstatePillar(rawPillar, language) : undefined;
                return (
                  <Link
                    key={article.id}
                    to={`/bds-da-dung/${article.slug}`}
                    className="group bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-forest-800 overflow-hidden shadow-xs hover:shadow-xl hover:border-teal-400 dark:hover:border-teal-500 transition flex flex-col"
                  >
                    <div className="relative h-44 overflow-hidden bg-forest-900">
                      <img
                        src={article.coverImage}
                        alt={isEn ? article.titleEn : article.titleVi}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-90"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      {pillar && (
                        <span
                          className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold border ${pillar.badgeColorClass}`}
                        >
                          {isEn ? pillar.shortTitleEn : pillar.shortTitleVi}
                        </span>
                      )}
                      <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/60 text-white text-[10px] font-mono flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {article.readTimeMinutes} {tx({ vi: "phút", en: "min", zh: "分钟" })}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <h3 className="font-serif font-bold text-base sm:text-lg text-forest-950 dark:text-cream-50 group-hover:text-teal-700 dark:group-hover:text-teal-400 transition line-clamp-2 leading-snug">
                          {isEn ? article.titleEn : article.titleVi}
                        </h3>
                        <p className="text-xs text-forest-600 dark:text-forest-400 line-clamp-3 leading-relaxed">
                          {isEn ? article.excerptEn : article.excerptVi}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-forest-50 dark:border-forest-800 flex items-center justify-between text-xs">
                        <span className="text-forest-500 dark:text-forest-400 font-mono text-[11px]">
                          {article.lastUpdated}
                        </span>
                        <span className="font-bold text-teal-700 dark:text-teal-400 inline-flex items-center gap-1 group-hover:translate-x-1 transition">
                          <span>{tx({ vi: "Đọc nghiên cứu", en: "Read study", zh: "阅读研究" })}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="p-10 text-center bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-forest-800 text-sm text-forest-600 dark:text-forest-400">
              {selectedPillar !== 'all' && !ESTATE_ARTICLES.some((article) => article.pillarId === selectedPillar)
                ? (tx({ vi: "Bài viết cho trụ cột này đang được chuẩn bị. Bạn có thể chọn trụ cột khác để đọc các bài đã đăng.", en: "Articles for this pillar are being prepared. Select another pillar to browse published guides.", zh: "此支柱的文章正在筹备中。请选择其他支柱浏览已发布的指南。" }))
                : (tx({ vi: "Không tìm thấy bài phù hợp. Hãy thử từ khóa hoặc trụ cột khác.", en: "No matching articles found. Try another keyword or pillar.", zh: "未找到匹配的文章。请尝试其他关键词或支柱。" }))}
            </div>
          )}

          {filteredArticles.length > 0 && (
            <p role="status" className="text-center text-xs sm:text-sm text-forest-600 dark:text-forest-400">
              {isEn
                ? `Showing ${firstArticleIndex + 1}–${firstArticleIndex + visibleArticles.length} of ${filteredArticles.length} articles`
                : `Hiển thị ${firstArticleIndex + 1}–${firstArticleIndex + visibleArticles.length} trong ${filteredArticles.length} bài`}
            </p>
          )}

          {totalPages > 1 && (
            <nav aria-label={tx({ vi: "Phân trang bài viết", en: "Article pagination", zh: "文章分页" })} className="flex flex-wrap justify-center items-center gap-2">
              <button
                type="button"
                onClick={() => changePage(page - 1)}
                disabled={page === 1}
                className="min-h-11 px-3 rounded-xl border border-forest-200 dark:border-forest-700 bg-white dark:bg-charcoal-900 text-sm text-forest-800 dark:text-cream-200 hover:bg-forest-50 dark:hover:bg-charcoal-800 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {tx({ vi: "Trước", en: "Previous", zh: "上一页" })}
              </button>
              {pageNumbers.map((number, index) => number === 'ellipsis' ? (
                <span key={`ellipsis-${index}`} aria-hidden="true" className="px-1 text-forest-500">…</span>
              ) : (
                <button
                  key={number}
                  type="button"
                  aria-label={isEn ? `Page ${number}` : `Trang ${number}`}
                  aria-current={page === number ? 'page' : undefined}
                  onClick={() => changePage(number)}
                  className={`min-w-11 min-h-11 px-3 rounded-xl border text-sm font-bold transition ${page === number
                    ? 'bg-teal-700 text-white border-teal-700 dark:bg-teal-600 dark:border-teal-500'
                    : 'bg-white dark:bg-charcoal-900 text-forest-800 dark:text-cream-200 border-forest-200 dark:border-forest-700 hover:bg-forest-50 dark:hover:bg-charcoal-800'}`}
                >
                  {number}
                </button>
              ))}
              <button
                type="button"
                onClick={() => changePage(page + 1)}
                disabled={page === totalPages}
                className="min-h-11 px-3 rounded-xl border border-forest-200 dark:border-forest-700 bg-white dark:bg-charcoal-900 text-sm text-forest-800 dark:text-cream-200 hover:bg-forest-50 dark:hover:bg-charcoal-800 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {tx({ vi: "Sau", en: "Next", zh: "下一个" })}
              </button>
            </nav>
          )}
        </section>

        {/* Interactive Tools Section */}
        <section id="interactive-tools" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-forest-950 dark:text-cream-50">
                {tx({ vi: "Bộ Công Cụ Thẩm Định & Tính Toán Tương Tác", en: "Interactive Planning & Due Diligence Tools", zh: "互动规划与尽职调查工具" })}
              </h2>
              <p className="text-xs sm:text-sm text-forest-600 dark:text-forest-400 mt-1">
                {tx({ vi: "Kiểm tra nhanh tính hợp pháp theo loại đất và mô phỏng điểm hòa vốn hạ tầng.", en: "Verify legal eligibility and simulate infrastructure payback in seconds.", zh: "几秒钟内验证法律资格并模拟基础设施投资回收期。" })}
              </p>
            </div>

            <div className="inline-flex p-1 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-200 dark:border-forest-800 self-start">
              <button
                type="button"
                onClick={() => setActiveTool('legal')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                  activeTool === 'legal'
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-forest-700 dark:text-cream-200 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                }`}
              >
                <Scale className="w-3.5 h-3.5" />
                <span>{tx({ vi: "Tra Cứu Pháp Lý", en: "Legal Checker", zh: "法律检查器" })}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTool('roi')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                  activeTool === 'roi'
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'text-forest-700 dark:text-cream-200 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                }`}
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>{tx({ vi: "Tính Dòng Tiền", en: "ROI Simulator", zh: "ROI 模拟器" })}</span>
              </button>
            </div>
          </div>

          {activeTool === 'legal' ? <MultiUseLegalCheckerWidget /> : <MultiUseRoiCalculatorWidget />}
        </section>

        {/* Legal Disclaimer */}
        <section className="rounded-2xl p-4 sm:p-5 bg-amber-50/80 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/60 flex items-start gap-3 text-xs text-amber-900 dark:text-amber-200">
          <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 leading-relaxed">
            <p className="font-bold">
              {tx({ vi: "Lưu ý Miễn trừ Pháp lý & Đầu tư", en: "Legal & Investment Disclaimer", zh: "法律与投资免责声明" })}
            </p>
            <p>
              {tx({ vi: "Các bài nghiên cứu và công cụ tính toán tại chuyên mục Bất động sản đa dụng nhằm mục đích hệ thống hóa tri thức và tham khảo mô hình (dựa trên Luật Đất đai 2024 & Nghị định 102/2024/NĐ-CP). Quy hoạch chi tiết và hạn mức xây dựng phụ thuộc vào quy định từng địa phương; vui lòng kiểm tra trực tiếp tại cơ quan quản lý đất đai trước khi đầu tư.", en: "All articles and calculators in this section are for research and educational reference based on Vietnam Land Law 2024 and Decree 102/2024/ND-CP. Always verify local district zoning and consult licensed legal/tax advisors before executing land transactions or construction.", zh: "本节中的所有文章和计算器均基于越南2024年《土地法》和第102/2024/ND-CP号法令，仅供研究和教育参考。在执行土地交易或建设之前，请务必核实地方区级规划并咨询获得执照的法律/税务顾问。" })}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};
