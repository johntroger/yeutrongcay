import './AgritechNewsDetailPage.css';
import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  HelpCircle,
  Newspaper,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useSEO } from '../utils/useSEO.ts';
import { sanitizeHtml } from '../utils/sanitizeHtml.ts';
import type {
  AgritechNewsBodyLocale,
  LocalizedArticleChartSpec,
  NewsCadence,
} from '../types/agritechNews.ts';
import {
  AGRITECH_FOCUS_TAGS,
  CADENCE_META,
  claimAgritechNewsQuizReward,
  fetchAgritechNewsBody,
  getAgritechNewsBySlug,
  getAgritechNewsList,
  getCadenceLabel,
  isAgritechNewsQuizClaimed,
} from '../services/agritechNewsService.ts';
import { AgritechNewsChart } from '../components/agritechNews/AgritechNewsChart.tsx';
import { tx } from '../utils/localeUtils.ts';

function renderHtmlWithCharts(html: string, charts: LocalizedArticleChartSpec[]): React.ReactNode {
  if (!html) return null;
  const chartMap = new Map(charts.map((c) => [c.id, c]));
  const anchorRe = /<figure[^>]*data-(?:ytc|m2s|vne)-chart="([^"]+)"[^>]*>[\s\S]*?<\/figure>/gi;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let partIdx = 0;

  while ((match = anchorRe.exec(html)) !== null) {
    const before = html.slice(lastIndex, match.index).trim();
    if (before) {
      nodes.push(
        <div
          key={`html-${partIdx++}`}
          className="agritech-news-copy"
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(before) }}
        />,
      );
    }
    const chartId = match[1];
    const spec = chartMap.get(chartId);
    if (spec) {
      nodes.push(<AgritechNewsChart key={`chart-${chartId}-${partIdx++}`} chart={spec} />);
    }
    lastIndex = match.index + match[0].length;
  }

  const tail = html.slice(lastIndex).trim();
  if (tail) {
    nodes.push(
      <div
        key={`html-${partIdx++}`}
        className="agritech-news-copy"
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(tail) }}
      />,
    );
  }

  return nodes;
}

export const AgritechNewsDetailPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const { language: lang, isEn, zhContentRev } = useLanguage();

  const post = useMemo(() => getAgritechNewsBySlug(slug, lang), [slug, lang, zhContentRev]);
  const allPosts = useMemo(() => getAgritechNewsList(lang), [lang, zhContentRev]);

  const [bodyData, setBodyData] = useState<AgritechNewsBodyLocale | null>(null);
  const [loadingBody, setLoadingBody] = useState(true);
  const [progress, setProgress] = useState(0);
  const [copiedApa, setCopiedApa] = useState(false);

  // Quiz state
  const [quizSelected, setQuizSelected] = useState<number | null>(null);
  const [quizClaimed, setQuizClaimed] = useState(false);
  const [rewardMsg, setRewardMsg] = useState('');
  const [quizCooldownSec, setQuizCooldownSec] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    let active = true;
    setLoadingBody(true);
    setQuizSelected(null);
    setQuizClaimed(slug ? isAgritechNewsQuizClaimed(slug) : false);
    setRewardMsg('');
    setQuizCooldownSec(0);

    if (!slug) {
      setBodyData(null);
      setLoadingBody(false);
      return;
    }

    fetchAgritechNewsBody(slug, lang).then((data) => {
      if (!active) return;
      setBodyData(data);
      setLoadingBody(false);
    });

    return () => {
      active = false;
    };
  }, [slug, lang]);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const total = el.scrollHeight - el.clientHeight;
      if (total <= 0) return setProgress(0);
      setProgress(Math.min(100, Math.max(0, (el.scrollTop / total) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (quizCooldownSec <= 0) return;
    const timer = window.setTimeout(() => {
      setQuizCooldownSec((s) => {
        if (s <= 1) setQuizSelected(null);
        return Math.max(0, s - 1);
      });
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [quizCooldownSec]);

  const periodSiblings = useMemo(() => {
    if (!post) return { prev: undefined, next: undefined };
    const sameCadence = allPosts
      .filter((p) => p.cadence === post.cadence)
      .sort((a, b) => (a.period_key || a.published_at).localeCompare(b.period_key || b.published_at));
    const idx = sameCadence.findIndex((p) => p.slug === post.slug);
    if (idx < 0) return { prev: undefined, next: undefined };
    return { prev: sameCadence[idx - 1], next: sameCadence[idx + 1] };
  }, [allPosts, post]);

  const related = useMemo(
    () => allPosts.filter((p) => p.slug !== slug).slice(0, 4),
    [allPosts, slug],
  );

  const canonicalUrl = post
    ? `https://yeutrongcay.com/tin-nong-nghiep-cnc/${post.slug}`
    : 'https://yeutrongcay.com/tin-nong-nghiep-cnc';

  const jsonLdSchemas = useMemo(() => {
    if (!post) return [];
    const cadMeta = CADENCE_META[post.cadence];
    const schemas: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: post.seo_title || post.title,
        description: post.seo_description || post.excerpt,
        datePublished: post.published_at,
        dateModified: post.published_at,
        author: { '@type': 'Organization', name: post.author_name },
        publisher: {
          '@type': 'Organization',
          name: 'Yêu Trồng Cây',
          url: 'https://yeutrongcay.com',
        },
        mainEntityOfPage: canonicalUrl,
        ...(post.featured_image ? { image: [`https://yeutrongcay.com${post.featured_image}`] } : {}),
      },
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
            name: tx({ vi: "Tin Nông nghiệp CNC", en: "High-Tech Agriculture News", zh: "高科技农业新闻" }),
            item: 'https://yeutrongcay.com/tin-nong-nghiep-cnc',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: getCadenceLabel(post.cadence, lang),
            item: `https://yeutrongcay.com${cadMeta.path}`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: post.title,
            item: canonicalUrl,
          },
        ],
      },
    ];
    if (bodyData?.faq && bodyData.faq.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: bodyData.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      });
    }
    return schemas;
  }, [post, bodyData, canonicalUrl, isEn, lang]);

  useSEO({
    title: post
      ? `${post.seo_title || post.title} | Yêu Trồng Cây`
      : 'Tin Nông nghiệp Công nghệ cao | Yêu Trồng Cây',
    description:
      post?.seo_description ||
      post?.excerpt ||
      'Bản tin tổng hợp Nông nghiệp Công nghệ cao & Agritech tại Yêu Trồng Cây.',
    canonicalUrl,
    ogType: 'article',
    publishedTime: post?.published_at,
    modifiedTime: post?.published_at,
    ogImage: post?.featured_image
      ? `https://yeutrongcay.com${post.featured_image}`
      : 'https://yeutrongcay.com/yeutrongcay-nong-nghiep-so.jpg',
    jsonLdSchemas,
  });

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <Newspaper className="w-10 h-10 text-herbal-600 dark:text-herbal-400 mx-auto" />
        <h1 className="text-2xl font-serif font-bold text-forest-950 dark:text-cream-100">
          {tx({ vi: "Không tìm thấy bản tin", en: "Briefing Not Found", zh: "未找到简报" })}
        </h1>
        <p className="text-sm text-forest-700 dark:text-slate-400">
          {tx({ vi: "Bản tin Nông nghiệp Công nghệ cao bạn tìm kiếm có thể chưa được xuất bản hoặc đã thay đổi đường dẫn.", en: "The high-tech agriculture briefing you requested may have been moved or is not published yet.", zh: "您请求的高科技农业简报可能已被移动或尚未发布。" })}
        </p>
        <Link
          to="/tin-nong-nghiep-cnc"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-forest-900 hover:bg-forest-800 dark:bg-herbal-600 dark:hover:bg-herbal-500 text-white text-xs font-bold transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {tx({ vi: "Quay lại Tin Nông nghiệp CNC", en: "Back to High-Tech Agriculture News", zh: "返回高科技农业新闻" })}
        </Link>
      </div>
    );
  }

  const cadMeta = CADENCE_META[post.cadence];
  const apaCitation = `${post.author_name} (${post.published_at.slice(0, 4)}). ${post.title}. Yêu Trồng Cây. ${canonicalUrl}`;

  const handleSelectQuizOption = (idx: number) => {
    const q = bodyData?.quiz;
    if (!q || quizSelected !== null || quizCooldownSec > 0) return;
    setQuizSelected(idx);
    if (idx === q.correctIndex) {
      if (!quizClaimed) {
        const res = claimAgritechNewsQuizReward(post.slug, post.title, isEn);
        setQuizClaimed(true);
        setRewardMsg(res.message);
      } else {
        setRewardMsg(
          tx({ vi: "Chính xác! Bạn đã nhận điểm Karma cho bản tin này trước đó.", en: "Correct! You already claimed Karma points for this briefing.", zh: "回答正确！您已领取该简报的 Karma 积分。" }),
        );
      }
    } else {
      setQuizCooldownSec(10);
    }
  };

  const handleCopyApa = () => {
    navigator.clipboard?.writeText(apaCitation).catch(() => {});
    setCopiedApa(true);
    window.setTimeout(() => setCopiedApa(false), 2000);
  };

  return (
    <>
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-forest-100/80 dark:bg-charcoal-800 z-50 pointer-events-none">
        <div
          className="h-full bg-herbal-600 dark:bg-herbal-500 transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mx-auto w-full max-w-[1320px] px-3 sm:px-6 lg:px-8 py-4 sm:py-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_350px] gap-6 items-start">
        <article className="min-w-0 space-y-5 sm:space-y-6 rounded-2xl border border-forest-100 dark:border-forest-800 bg-white dark:bg-charcoal-900 px-5 py-6 sm:p-8 lg:px-9">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-forest-600 dark:text-slate-400"
          >
            <Link to="/" className="hover:text-herbal-700 dark:hover:text-herbal-400">
              {tx({ vi: "Trang chủ", en: "Home", zh: "首页" })}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/tin-nong-nghiep-cnc" className="hover:text-herbal-700 dark:hover:text-herbal-400">
              {tx({ vi: "Tin Nông nghiệp CNC", en: "High-Tech Agriculture News", zh: "高科技农业新闻" })}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to={cadMeta.path} className="text-herbal-700 dark:text-herbal-400 font-semibold hover:underline">
              {getCadenceLabel(post.cadence, lang)}
            </Link>
          </nav>

          {/* Header */}
          <header className="space-y-4">
            <h1 className="text-[1.7rem] sm:text-[2.15rem] xl:text-[2.4rem] font-serif font-bold text-forest-950 dark:text-cream-100 leading-[1.2] tracking-[-0.02em] text-balance">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-forest-100 dark:border-forest-800 pb-4 text-[13px] text-forest-700 dark:text-slate-400">
              <strong className="text-forest-950 dark:text-cream-100">{post.author_name}</strong>
              <time dateTime={post.published_at}>
                {new Date(post.published_at).toLocaleDateString(tx({ vi: "vi-VN", en: "en-GB", zh: "zh-CN" }), {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  timeZone: 'Asia/Ho_Chi_Minh',
                })}
              </time>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.reading_minutes} {tx({ vi: "phút đọc", en: "min read", zh: "分钟阅读" })}
              </span>
              <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${cadMeta.badgeClass}`}>
                {getCadenceLabel(post.cadence, lang, true)} • {post.period_key}
              </span>
            </div>
          </header>

          {post.featured_image && (
            <figure className="space-y-1.5">
              <img
                src={post.featured_image}
                alt={post.featured_image_alt || post.title}
                className="w-full rounded-xl border border-forest-100 dark:border-forest-800"
              />
              {post.featured_image_caption && (
                <figcaption className="text-[11px] text-forest-600 dark:text-slate-400 italic">
                  {post.featured_image_caption}
                </figcaption>
              )}
            </figure>
          )}

          {/* Body Content + Inline Interactive Charts */}
          {loadingBody ? (
            <div className="space-y-3 animate-pulse py-4">
              <div className="h-4 bg-forest-100 dark:bg-charcoal-800 rounded w-full" />
              <div className="h-4 bg-forest-100 dark:bg-charcoal-800 rounded w-5/6" />
              <div className="h-4 bg-forest-100 dark:bg-charcoal-800 rounded w-4/6" />
            </div>
          ) : bodyData ? (
            <div className="agritech-news-story">
              {renderHtmlWithCharts(bodyData.body_html, bodyData.charts || [])}
            </div>
          ) : (
            <p className="text-sm text-forest-600 dark:text-slate-400">
              {tx({ vi: "Không thể tải nội dung chi tiết bản tin.", en: "Unable to load briefing content.", zh: "无法加载简报内容。" })}
            </p>
          )}

          {/* Focus tags */}
          <div className="flex flex-wrap gap-2">
            {post.focus_tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full bg-forest-50 dark:bg-charcoal-800 border border-forest-100 dark:border-forest-700 text-forest-800 dark:text-slate-200 text-[11px] font-semibold"
              >
                {isEn ? AGRITECH_FOCUS_TAGS[tag]?.en : AGRITECH_FOCUS_TAGS[tag]?.vi}
              </span>
            ))}
          </div>

          {/* Previous / Next Period Navigation */}
          {(periodSiblings.prev || periodSiblings.next) && (
            <nav className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-5 border-t border-forest-100 dark:border-forest-800">
              {periodSiblings.prev ? (
                <Link
                  to={`/tin-nong-nghiep-cnc/${periodSiblings.prev.slug}`}
                  className="p-3.5 rounded-xl border border-forest-100 dark:border-forest-800 hover:border-herbal-600 dark:hover:border-herbal-500 transition-colors flex items-center gap-2.5 text-xs"
                >
                  <ArrowLeft className="w-4 h-4 text-herbal-600 dark:text-herbal-400 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase text-forest-600 dark:text-slate-400">
                      {tx({ vi: "Kỳ trước", en: "Previous Period", zh: "上一期" })}
                    </div>
                    <div className="font-bold text-forest-950 dark:text-cream-100 truncate">
                      {periodSiblings.prev.title}
                    </div>
                  </div>
                </Link>
              ) : (
                <div />
              )}
              {periodSiblings.next && (
                <Link
                  to={`/tin-nong-nghiep-cnc/${periodSiblings.next.slug}`}
                  className="p-3.5 rounded-xl border border-forest-100 dark:border-forest-800 hover:border-herbal-600 dark:hover:border-herbal-500 transition-colors flex items-center justify-end gap-2.5 text-xs text-right"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase text-forest-600 dark:text-slate-400">
                      {tx({ vi: "Kỳ tiếp theo", en: "Next Period", zh: "下一期" })}
                    </div>
                    <div className="font-bold text-forest-950 dark:text-cream-100 truncate">
                      {periodSiblings.next.title}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-herbal-600 dark:text-herbal-400 shrink-0" />
                </Link>
              )}
            </nav>
          )}

          {/* Reading Check Quiz (+10 Karma Points) */}
          {bodyData?.quiz && (
            <section className="rounded-2xl border border-herbal-200 dark:border-emerald-800/70 bg-herbal-50/60 dark:bg-emerald-950/30 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-forest-900 dark:text-herbal-400">
                  <Award className="w-4 h-4 text-amber-500" />
                  {tx({ vi: "Câu hỏi kiểm tra nhanh (+10 Điểm Karma)", en: "Briefing Quick Quiz (+10 Karma Points)", zh: "简报快测 (+10 Karma 积分)" })}
                </div>
                {quizCooldownSec > 0 && (
                  <span className="text-xs font-semibold text-rose-600 dark:text-rose-400 tabular-nums">
                    {isEn ? `Retry in ${quizCooldownSec}s` : `Thử lại sau ${quizCooldownSec}s`}
                  </span>
                )}
              </div>

              <p className="text-sm font-bold text-forest-950 dark:text-cream-100">{bodyData.quiz.prompt}</p>

              <div className="space-y-2">
                {bodyData.quiz.options.map((opt, idx) => {
                  const isPicked = quizSelected === idx;
                  const isCorrect = idx === bodyData.quiz!.correctIndex;
                  let cls =
                    'border-forest-200 dark:border-forest-700 bg-white dark:bg-charcoal-900 hover:border-herbal-600 dark:hover:border-herbal-500 text-forest-900 dark:text-cream-100';
                  if (quizSelected !== null) {
                    if (isPicked && isCorrect)
                      cls =
                        'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-200 font-semibold';
                    else if (isPicked && !isCorrect)
                      cls =
                        'border-rose-400 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                    else if (isCorrect && quizClaimed)
                      cls =
                        'border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={quizSelected !== null || quizCooldownSec > 0}
                      onClick={() => handleSelectQuizOption(idx)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                    >
                      <span className="font-mono font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {quizSelected !== null && (
                <div
                  className={`p-3 rounded-xl text-xs space-y-1 ${
                    quizSelected === bodyData.quiz.correctIndex
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                      : 'bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                  }`}
                >
                  <div className="font-bold flex items-center gap-1.5">
                    {quizSelected === bodyData.quiz.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>{rewardMsg || (tx({ vi: "Chính xác!", en: "Correct!", zh: "回答正确！" }))}</span>
                      </>
                    ) : (
                      <span>
                        {tx({ vi: "Chưa chính xác. Bạn hãy xem lại số liệu và thử lại sau 10 giây.", en: "Not quite right. Review the briefing and try again in 10 seconds.", zh: "回答不太准确。请复习简报内容并在 10 秒后重试。" })}
                      </span>
                    )}
                  </div>
                  {quizSelected === bodyData.quiz.correctIndex && <p>{bodyData.quiz.explanation}</p>}
                </div>
              )}
            </section>
          )}

          {/* FAQ Section */}
          {bodyData?.faq && bodyData.faq.length > 0 && (
            <section className="space-y-3 pt-4 border-t border-forest-100 dark:border-forest-800">
              <h2 className="text-base font-serif font-bold text-forest-950 dark:text-cream-100 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-herbal-600 dark:text-herbal-400" />
                {tx({ vi: "Câu hỏi thường gặp (FAQ)", en: "Frequently Asked Questions", zh: "常见问题" })}
              </h2>
              <div className="space-y-2.5">
                {bodyData.faq.map((item) => (
                  <div
                    key={item.q}
                    className="p-4 rounded-xl border border-forest-100 dark:border-forest-800 bg-forest-50/50 dark:bg-charcoal-800/70 space-y-1"
                  >
                    <h3 className="text-xs sm:text-sm font-bold text-forest-950 dark:text-cream-100">
                      {item.q}
                    </h3>
                    <p className="text-xs text-forest-700 dark:text-slate-300 leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Citations / Sources */}
          {bodyData?.citations && bodyData.citations.length > 0 && (
            <section className="space-y-2.5 pt-4 border-t border-forest-100 dark:border-forest-800">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-forest-800 dark:text-slate-200">
                {tx({ vi: "Nguồn dữ liệu & Tham chiếu", en: "Sources & References", zh: "数据来源与参考" })}
              </h2>
              <ol className="space-y-1.5 text-xs text-forest-700 dark:text-slate-300 list-decimal pl-5">
                {bodyData.citations.map((cit) => (
                  <li key={`${cit.url}-${cit.title}`}>
                    <a
                      href={cit.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-herbal-700 dark:text-herbal-400 hover:underline font-semibold inline-flex items-center gap-1"
                    >
                      <span>{cit.title}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>{' '}
                    — <span>{cit.publisher}</span>
                    {cit.published_at && (
                      <span className="text-forest-500 dark:text-slate-400"> ({cit.published_at})</span>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* APA Citation Box */}
          <section className="rounded-xl border border-forest-100 dark:border-forest-800 bg-forest-50/70 dark:bg-charcoal-800/80 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-forest-700 dark:text-slate-300">
                {tx({ vi: "Trích dẫn bản tin (APA 7)", en: "Cite this briefing (APA 7th)", zh: "引用此简报 (APA 7th)" })}
              </span>
              <button
                type="button"
                onClick={handleCopyApa}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-herbal-700 dark:text-herbal-400 hover:underline cursor-pointer"
              >
                <Copy className="w-3 h-3" />
                {copiedApa ? (tx({ vi: "Đã sao chép!", en: "Copied!", zh: "已复制！" })) : tx({ vi: "Sao chép", en: "Copy", zh: "复制" })}
              </button>
            </div>
            <p className="text-xs font-mono text-forest-800 dark:text-slate-200 break-words">{apaCitation}</p>
          </section>
        </article>

        {/* Right Sticky Sidebar (accounts for ~108px 2-row desktop header) */}
        <aside className="min-w-0 space-y-5 lg:sticky lg:top-32">
          <section className="rounded-2xl border border-forest-100 dark:border-forest-800 bg-white dark:bg-charcoal-900 p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-lg font-serif font-bold text-forest-950 dark:text-cream-100">
              <BarChart3 className="w-5 h-5 text-herbal-600 dark:text-herbal-400" />
              {tx({ vi: "Điểm tin nhanh", en: "At a glance", zh: "速览" })}
            </h2>
            <p className="mt-3 text-[15px] text-forest-800 dark:text-slate-200 leading-[1.7]">
              {post.tldr || post.excerpt}
            </p>
            {post.kpi_strip.map((kpi) => (
              <div
                key={kpi.label}
                className="mt-4 border-t border-forest-100 dark:border-forest-800 pt-4"
              >
                <div className="text-sm font-semibold text-forest-700 dark:text-slate-300">{kpi.label}</div>
                <div className="flex items-center gap-2 my-1 text-2xl font-extrabold tabular-nums text-forest-950 dark:text-cream-100">
                  {isEn ? kpi.value : kpi.value.replace(/^(.*\d)\.(\d+%)$/, '$1,$2')}
                  {kpi.trend === 'up' && (
                    <TrendingUp className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
                  )}
                  {kpi.trend === 'down' && (
                    <TrendingDown className="w-5 h-5 text-rose-700 dark:text-rose-400" />
                  )}
                </div>
                {kpi.change && (
                  <div className="text-xs text-forest-600 dark:text-slate-400">{kpi.change}</div>
                )}
              </div>
            ))}
          </section>

          <div className="rounded-2xl border border-forest-100 dark:border-forest-800 bg-white dark:bg-charcoal-900 p-5 space-y-3 shadow-xs">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-forest-600 dark:text-slate-400">
              {tx({ vi: "Xem bản tin theo kỳ", en: "Browse editions", zh: "浏览各期" })}
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {(['daily', 'weekly', 'monthly', 'yearly'] as NewsCadence[]).map((cad) => (
                <Link
                  key={cad}
                  to={CADENCE_META[cad].path}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold text-center transition-colors ${
                    post.cadence === cad
                      ? 'border-herbal-600 bg-herbal-50 dark:bg-emerald-950/60 text-herbal-700 dark:text-herbal-300'
                      : 'border-forest-100 dark:border-forest-800 bg-forest-50/60 dark:bg-charcoal-800 text-forest-800 dark:text-slate-200 hover:border-herbal-600 dark:hover:border-herbal-500'
                  }`}
                >
                  {getCadenceLabel(cad, lang)}
                </Link>
              ))}
            </div>
          </div>

          {related.length > 0 && (
            <div className="rounded-2xl border border-forest-100 dark:border-forest-800 bg-white dark:bg-charcoal-900 p-5 space-y-3 shadow-xs">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-forest-600 dark:text-slate-400">
                {tx({ vi: "Bản tin Nông nghiệp CNC khác", en: "Other Briefings", zh: "其他 Agritech 资讯" })}
              </h2>
              <div className="space-y-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/tin-nong-nghiep-cnc/${item.slug}`}
                    className="block p-3 rounded-xl border border-forest-100 dark:border-forest-800 hover:border-herbal-600 dark:hover:border-herbal-500 transition-colors space-y-1"
                  >
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full border text-[10px] font-bold ${
                        CADENCE_META[item.cadence].badgeClass
                      }`}
                    >
                      {getCadenceLabel(item.cadence, lang, true)} • {item.period_key}
                    </span>
                    <div className="text-xs font-bold text-forest-950 dark:text-cream-100 line-clamp-2 leading-snug">
                      {item.title}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-2xl bg-gradient-to-br from-forest-950 to-teal-900 text-white p-5 space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              {tx({ vi: "Kết nối hệ sinh thái", en: "Explore Ecosystem", zh: "探索生态系统" })}
            </div>
            <h3 className="text-base font-serif font-bold leading-snug">
              {tx({ vi: "Kết nối 200+ công ty Agritech & công cụ Kinh tế xanh", en: "Connect with 200+ Agritech companies & Green Economy tools", zh: "连接 200+ 家 Agritech 企业与绿色经济工具" })}
            </h3>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                to="/san-agritech"
                className="px-3 py-2 rounded-xl bg-white text-forest-950 text-xs font-bold hover:bg-emerald-50 transition-colors"
              >
                {tx({ vi: "Sàn Agritech", en: "Agritech Directory", zh: "Agritech 目录" })}
              </Link>
              <Link
                to="/kiem-tien-tu-vuon"
                className="px-3 py-2 rounded-xl bg-white/15 border border-white/25 text-white text-xs font-bold hover:bg-white/25 transition-colors"
              >
                {tx({ vi: "Kinh Tế Xanh", en: "Green Economy", zh: "绿色经济" })}
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
};
