import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  Landmark,
  Clock,
  Calendar,
  Share2,
  Printer,
  Check,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  ShieldAlert,
  ArrowRight,
  ArrowUp,
  Layers,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useSEO } from '../utils/useSEO.ts';
import { resolveAbsoluteImageUrl } from '../utils/imageUrl.ts';
import { ArticleCoverFigure } from '../components/ArticleCoverFigure.tsx';
import { ArticleReferencesBlock } from '../components/ArticleReferencesBlock.tsx';
import {
  getEstateArticleBySlug,
  getEstatePillarById,
  getRelatedEstateArticles,
} from '../data/multiUseEstate/index.ts';
import {
  MultiUseLegalCheckerWidget,
  MultiUseRoiCalculatorWidget,
} from '../components/multiUseEstate/index.ts';
import { tx } from '../utils/localeUtils.ts';
import { overlayZhEstatePillar, overlayZhBdsArticle } from '../services/zhContentService.ts';

export const MultiUseEstateArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { isEn, language, zhContentRev } = useLanguage();
  const [readingProgress, setReadingProgress] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const article = useMemo(() => { const raw = slug ? getEstateArticleBySlug(slug) : undefined; return raw ? overlayZhBdsArticle(raw, language) : undefined; }, [slug, language, zhContentRev]);
  const pillar = useMemo(
    () => { const raw = article ? getEstatePillarById(article.pillarId) : undefined; return raw ? overlayZhEstatePillar(raw, language) : undefined; },
    [article]
  );
  const relatedArticles = useMemo(
    () => (slug ? getRelatedEstateArticles(slug, 3).map((a) => overlayZhBdsArticle(a, language)) : []),
    [slug]
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setReadingProgress(Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const canonicalUrl = `https://yeutrongcay.com/bds-da-dung/${slug || ''}`;

  const jsonLdSchemas = useMemo(() => {
    if (!article) return [];
    const schemas: Record<string, unknown>[] = [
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
          {
            '@type': 'ListItem',
            position: 3,
            name: isEn ? article.titleEn : article.titleVi,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: isEn ? article.titleEn : article.titleVi,
        description: isEn ? article.excerptEn : article.excerptVi,
        image: [resolveAbsoluteImageUrl(article.coverImage)],
        datePublished: article.lastUpdated,
        dateModified: article.lastUpdated,
        author: {
          '@type': 'Organization',
          name: article.authorName,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Yêu Trồng Cây',
          url: 'https://yeutrongcay.com',
          logo: {
            '@type': 'ImageObject',
            url: 'https://yeutrongcay.com/logo.jpg',
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
      },
    ];

    const faqs = isEn ? article.faqsEn : article.faqsVi;
    if (faqs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    return schemas;
  }, [article, isEn, canonicalUrl]);

  useSEO({
    title: article
      ? `${isEn ? article.titleEn : article.titleVi} | Yêu Trồng Cây`
      : 'Bất Động Sản Đa Dụng | Yêu Trồng Cây',
    description: article ? (isEn ? article.excerptEn : article.excerptVi) : '',
    keywords: article ? article.tags : [],
    canonicalUrl,
    ogImage: article ? resolveAbsoluteImageUrl(article.coverImage) : undefined,
    ogType: 'article',
    publishedTime: article?.lastUpdated,
    modifiedTime: article?.lastUpdated,
    jsonLdSchemas,
  });

  if (!article) {
    return <Navigate to="/bds-da-dung" replace />;
  }

  const handleCopyLink = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const steps = isEn ? article.stepsEn : article.stepsVi;
  const faqs = isEn ? article.faqsEn : article.faqsVi;
  const analysisParagraphs = (isEn ? article.deepAnalysisEn : article.deepAnalysisVi)
    .split('\n\n')
    .filter(Boolean);

  const showLegalTool =
    article.pillarId === 'phap-ly-quy-hoach' || article.pillarId === 'kien-truc-sinh-thai';

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-charcoal-950 flex flex-col transition-colors">
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-transparent z-50 pointer-events-none">
        <div
          className="h-full bg-teal-500 transition-all duration-150"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      {/* Breadcrumb */}
      <div className="bg-white dark:bg-charcoal-900 border-b border-forest-100 dark:border-forest-800 py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center gap-1.5 text-xs text-forest-600 dark:text-forest-400">
          <Link to="/" className="hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>{tx({ vi: "Trang chủ", en: "Home", zh: "首页" })}</span>
          </Link>
          <ChevronRight className="w-3 h-3 opacity-60 shrink-0" />
          <Link to="/bds-da-dung" className="hover:text-teal-600 dark:hover:text-teal-400 flex items-center gap-1">
            <Landmark className="w-3.5 h-3.5" />
            <span>{tx({ vi: "BĐS Đa Dụng", en: "Multi-Use Estate", zh: "多用途生态地产" })}</span>
          </Link>
          <ChevronRight className="w-3 h-3 opacity-60 shrink-0" />
          <span className="font-semibold text-forest-950 dark:text-cream-100 truncate max-w-xs sm:max-w-md">
            {isEn ? article.titleEn : article.titleVi}
          </span>
        </div>
      </div>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* Article Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {pillar && (
              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${pillar.badgeColorClass}`}>
                {isEn ? pillar.titleEn : pillar.titleVi}
              </span>
            )}
            <span className="text-xs text-forest-600 dark:text-forest-400 flex items-center gap-1 font-mono">
              <Clock className="w-3.5 h-3.5" />
              {article.readTimeMinutes} {tx({ vi: "phút đọc", en: "min read", zh: "分钟阅读" })}
            </span>
            <span className="text-xs text-forest-600 dark:text-forest-400 flex items-center gap-1 font-mono">
              <Calendar className="w-3.5 h-3.5" />
              {article.lastUpdated}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-serif font-bold text-forest-950 dark:text-cream-50 leading-tight">
            {isEn ? article.titleEn : article.titleVi}
          </h1>

          <p className="text-sm sm:text-base text-forest-700 dark:text-forest-300 leading-relaxed">
            {isEn ? article.subtitleEn : article.subtitleVi}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-forest-200/70 dark:border-forest-800">
            <div className="text-xs">
              <p className="font-bold text-forest-900 dark:text-cream-100">{article.authorName}</p>
              <p className="text-forest-600 dark:text-forest-400">
                {isEn ? article.authorRoleEn : article.authorRoleVi}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-200 dark:border-forest-700 text-xs font-semibold text-forest-800 dark:text-cream-100 flex items-center gap-1.5 hover:bg-forest-50 dark:hover:bg-charcoal-800 transition"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copiedLink ? (tx({ vi: "Đã chép link", en: "Copied", zh: "已复制链接" })) : tx({ vi: "Chia sẻ", en: "Share", zh: "分享" })}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-200 dark:border-forest-700 text-xs font-semibold text-forest-800 dark:text-cream-100 flex items-center gap-1.5 hover:bg-forest-50 dark:hover:bg-charcoal-800 transition print:hidden"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{tx({ vi: "In bài", en: "Print", zh: "打印" })}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Cover Image */}
        <ArticleCoverFigure
          src={article.coverImage}
          alt={
            (isEn ? article.coverImageAltEn : article.coverImageAltVi) ||
            (isEn ? article.titleEn : article.titleVi)
          }
          caption={isEn ? article.coverImageCaptionEn : article.coverImageCaptionVi}
          credit={article.coverImageCredit}
          license={article.coverImageLicense}
          isEn={isEn}
          className="rounded-3xl overflow-hidden border border-forest-200 dark:border-forest-800 shadow-md"
          imgClassName="w-full max-h-80 sm:max-h-96 object-cover"
        />

        {/* Executive Summary */}
        <section className="rounded-3xl p-5 sm:p-6 bg-teal-50/80 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800/70 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
            <Sparkles className="w-4 h-4" />
            <span>{tx({ vi: "Tóm Tắt Điều Hành (Executive Summary)", en: "Executive Summary", zh: "执行摘要" })}</span>
          </div>
          <p className="text-sm text-forest-900 dark:text-cream-100 leading-relaxed">
            {isEn ? article.executiveSummaryEn : article.executiveSummaryVi}
          </p>
        </section>

        {/* Key Metrics */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {article.keyMetrics.map((m, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 shadow-2xs space-y-1"
            >
              <p className="text-[11px] font-semibold text-forest-600 dark:text-forest-400">
                {isEn ? m.labelEn : m.labelVi}
              </p>
              <p className="text-xl sm:text-2xl font-extrabold font-mono text-teal-700 dark:text-teal-400">
                {m.value}
              </p>
              {m.unit && (
                <p className="text-[11px] font-medium text-forest-800 dark:text-cream-200">{m.unit}</p>
              )}
              <p className="text-[11px] text-forest-500 dark:text-forest-400 leading-snug pt-1">
                {isEn ? m.noteEn : m.noteVi}
              </p>
            </div>
          ))}
        </section>

        {/* Comparison Table */}
        {article.comparisonTable && (
          <section className="bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-forest-800 overflow-hidden shadow-xs">
            <div className="px-5 py-4 border-b border-forest-100 dark:border-forest-800 flex items-center gap-2">
              <Layers className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <h2 className="text-base font-bold text-forest-950 dark:text-cream-50">
                {tx({ vi: "Bảng Đối Chiếu Chuyên Môn", en: "Comparative Matrix", zh: "对照矩阵" })}
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-forest-50 dark:bg-charcoal-800 text-forest-900 dark:text-cream-100">
                    {(isEn ? article.comparisonTable.headersEn : article.comparisonTable.headersVi).map(
                      (h, i) => (
                        <th key={i} className="py-3 px-4 font-bold border-b border-forest-100 dark:border-forest-700">
                          {h}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest-100 dark:divide-forest-800">
                  {(isEn ? article.comparisonTable.rowsEn : article.comparisonTable.rowsVi).map(
                    (row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-forest-50/50 dark:hover:bg-charcoal-800/50">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-3 px-4 text-forest-800 dark:text-cream-200 align-top ${
                              cIdx === 0 ? 'font-semibold text-forest-950 dark:text-cream-50' : ''
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Deep Analysis */}
        <section className="bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-forest-800 p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-serif font-bold text-forest-950 dark:text-cream-50">
            {tx({ vi: "Phân Tích Chuyên Sâu", en: "In-Depth Research Analysis", zh: "深度研究分析" })}
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-forest-800 dark:text-cream-200 leading-relaxed">
            {analysisParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </section>

        {/* Action Steps */}
        <section className="space-y-4">
          <h2 className="text-xl font-serif font-bold text-forest-950 dark:text-cream-50">
            {tx({ vi: "Lộ Trình Triển Khai Chuẩn", en: "Implementation Roadmap", zh: "实施路线图" })}
          </h2>
          <div className="space-y-3">
            {steps.map((st) => (
              <div
                key={st.step}
                className="bg-white dark:bg-charcoal-900 rounded-2xl border border-forest-100 dark:border-forest-800 p-4 sm:p-5 flex items-start gap-4"
              >
                <div className="w-8 h-8 rounded-xl bg-teal-600 text-white font-bold font-mono text-sm flex items-center justify-center shrink-0">
                  {st.step}
                </div>
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-sm sm:text-base text-forest-950 dark:text-cream-50">
                      {st.title}
                    </h3>
                    {st.duration && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-forest-50 dark:bg-charcoal-800 text-forest-700 dark:text-forest-300 border border-forest-200 dark:border-forest-700">
                        {st.duration}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-forest-700 dark:text-cream-200 leading-relaxed">
                    {st.description}
                  </p>
                  {st.proTip && (
                    <p className="text-xs text-emerald-700 dark:text-emerald-400 flex items-start gap-1.5 pt-1">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{st.proTip}</span>
                    </p>
                  )}
                  {st.caution && (
                    <p className="text-xs text-amber-700 dark:text-amber-400 flex items-start gap-1.5 pt-1">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{st.caution}</span>
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contextual Interactive Tool */}
        <section className="space-y-3">
          {showLegalTool ? <MultiUseLegalCheckerWidget /> : <MultiUseRoiCalculatorWidget />}
        </section>

        {/* FAQ */}
        {faqs.length > 0 && (
          <section className="bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-forest-800 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-serif font-bold text-forest-950 dark:text-cream-50 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              <span>{tx({ vi: "Câu Hỏi Thường Gặp", en: "Frequently Asked Questions", zh: "常见问题" })}</span>
            </h2>
            <div className="divide-y divide-forest-100 dark:divide-forest-800">
              {faqs.map((faq, idx) => (
                <div key={idx} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                  <h3 className="font-bold text-sm sm:text-base text-forest-950 dark:text-cream-50">
                    {faq.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-forest-700 dark:text-cream-200 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Ecosystem Cross-Links */}
        {article.relatedEcosystemLinks.length > 0 && (
          <section className="rounded-3xl p-5 sm:p-6 bg-forest-900 text-white space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-teal-300">
              {tx({ vi: "Liên Kết Hệ Sinh Thái Yêu Trồng Cây", en: "Connect with Yeu Trong Cay Ecosystem", zh: "连接 YeuTrongCay 生态系统" })}
            </h3>
            <div className="flex flex-wrap gap-3">
              {article.relatedEcosystemLinks.map((lnk) => (
                <Link
                  key={lnk.path}
                  to={lnk.path}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition border border-white/15"
                >
                  <span>{isEn ? lnk.labelEn : lnk.labelVi}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-teal-300" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Legal Note */}
        <section className="rounded-2xl p-4 sm:p-5 bg-amber-50/80 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/60 flex items-start gap-3 text-xs text-amber-900 dark:text-amber-200">
          <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">{isEn ? article.legalNoteEn : article.legalNoteVi}</p>
        </section>

        {/* References */}
        <ArticleReferencesBlock references={article.references} isEn={isEn} />

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="space-y-4 pt-4 border-t border-forest-200 dark:border-forest-800">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-serif font-bold text-forest-950 dark:text-cream-50">
                {tx({ vi: "Nghiên Cứu Liên Quan Khác", en: "More Multi-Use Estate Studies", zh: "更多多用途生态地产研究" })}
              </h2>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-xs font-semibold text-teal-700 dark:text-teal-400 flex items-center gap-1 hover:underline"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>{tx({ vi: "Lên đầu trang", en: "Back to top", zh: "返回顶部" })}</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/bds-da-dung/${rel.slug}`}
                  className="p-4 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 hover:border-teal-400 dark:hover:border-teal-500 transition space-y-2"
                >
                  <p className="text-xs font-bold text-forest-950 dark:text-cream-50 line-clamp-2">
                    {isEn ? rel.titleEn : rel.titleVi}
                  </p>
                  <p className="text-[11px] text-forest-600 dark:text-forest-400 line-clamp-2">
                    {isEn ? rel.excerptEn : rel.excerptVi}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
