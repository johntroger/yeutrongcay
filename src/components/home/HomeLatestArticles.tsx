import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { tx } from '../../utils/localeUtils.ts';
import {
  getZhBdsArticle,
  getZhMonetizationArticle,
  getZhMonetizationCategory,
} from '../../services/zhContentService.ts';

interface MetaEntry {
  title: string;
  description: string;
  image?: string;
  lastmod?: string;
}

interface LatestArticle {
  path: string;
  title: string;
  description: string;
  image?: string;
  lastmod: string;
  sectionLabel: string;
}

const SITE_ORIGIN = 'https://yeutrongcay.com';
const TITLE_SUFFIX = / \| Yêu Trồng Cây$/;

const toSameOrigin = (url?: string) => (url && url.startsWith(SITE_ORIGIN) ? url.slice(SITE_ORIGIN.length) : url);

async function loadLatestArticles(limit: number): Promise<LatestArticle[]> {
  const [monetization, estate] = await Promise.all([
    import('../../../api/monetization_metadata.json'),
    import('../../../api/bds_metadata.json'),
  ]);

  const mCategories = (monetization.default as Record<string, Record<string, MetaEntry>>).categories || {};
  const mArticles = (monetization.default as Record<string, Record<string, MetaEntry>>).articles || {};
  const estateEntries = estate.default as unknown as Record<string, MetaEntry>;

  const items: LatestArticle[] = [];

  for (const [key, meta] of Object.entries(mArticles)) {
    if (!meta.lastmod) continue;
    const categorySlug = key.split('/')[0];
    const categoryTitle = mCategories[categorySlug]?.title?.replace(TITLE_SUFFIX, '') || 'Kinh Tế Xanh';
    items.push({
      path: `/${key}`,
      title: meta.title.replace(TITLE_SUFFIX, ''),
      description: meta.description,
      image: toSameOrigin(meta.image),
      lastmod: meta.lastmod,
      sectionLabel: categoryTitle,
    });
  }

  for (const [key, meta] of Object.entries(estateEntries)) {
    if (!key.includes('/') || !meta.lastmod) continue;
    items.push({
      path: `/${key}`,
      title: meta.title.replace(TITLE_SUFFIX, ''),
      description: meta.description,
      image: toSameOrigin(meta.image),
      lastmod: meta.lastmod,
      sectionLabel: 'BĐS Đa Dụng',
    });
  }

  items.sort((a, b) => b.lastmod.localeCompare(a.lastmod));
  const perSection = new Map<string, number>();
  const picked: LatestArticle[] = [];
  for (const item of items) {
    const used = perSection.get(item.sectionLabel) || 0;
    if (used >= 2) continue;
    perSection.set(item.sectionLabel, used + 1);
    picked.push(item);
    if (picked.length >= limit) break;
  }
  return picked;
}

const formatDate = (iso: string, isEn: boolean) => {
  const [y, m, d] = iso.split('-');
  if (!y || !m || !d) return iso;
  return isEn ? `${y}-${m}-${d}` : `${d}/${m}/${y}`;
};

export const HomeLatestArticles: React.FC<{ limit?: number }> = ({ limit = 6 }) => {
  const { isEn, language, zhContentRev } = useLanguage();
  const [articles, setArticles] = useState<LatestArticle[] | null>(null);

  useEffect(() => {
    let active = true;
    loadLatestArticles(limit)
      .then((list) => active && setArticles(list))
      .catch(() => active && setArticles([]));
    return () => {
      active = false;
    };
  }, [limit]);

  const localizedArticles = useMemo(() => {
    if (!articles) return null;
    if (language === 'vi') return articles;
    return articles.map((item) => {
      const parts = item.path.replace(/^\//, '').split('/');
      if (parts[0] === 'bds-da-dung' && parts[1]) {
        const zh = language === 'zh' ? getZhBdsArticle(parts[1]) : undefined;
        return {
          ...item,
          title: zh?.title || (language === 'zh' ? '多用途生态地产深度指南' : 'Multi-Use Ecological Estate Guide'),
          description: zh?.excerpt || (language === 'zh' ? '点击阅读完整中文分析与实践要点。' : 'Open to read the full English analysis.'),
          sectionLabel: language === 'zh' ? '多用途生态地产' : 'Multi-Use Estate',
        };
      }
      if (parts.length >= 2) {
        const catSlug = parts[0];
        const slug = parts[1];
        const zhCat = language === 'zh' ? getZhMonetizationCategory(catSlug) : undefined;
        const zhArt = language === 'zh' ? getZhMonetizationArticle(slug) : undefined;
        return {
          ...item,
          title: zhArt?.title || (language === 'zh' ? '绿色经济实操指南' : 'Green Economy Field Guide'),
          description: zhArt?.excerpt || (language === 'zh' ? '点击阅读完整中文步骤与参考数据。' : 'Open to read the full English guide.'),
          sectionLabel: zhCat?.title || (language === 'zh' ? '绿色经济' : 'Green Economy'),
        };
      }
      return item;
    });
  }, [articles, language, zhContentRev]);

  if (localizedArticles && localizedArticles.length === 0) return null;

  return (
    <section aria-labelledby="home-latest-title" className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="home-latest-title" className="font-serif text-2xl font-bold text-forest-950 dark:text-cream-50 sm:text-3xl">
            {tx({ vi: "Bài viết chuyên sâu mới cập nhật", en: "Latest in-depth guides", zh: "最新深度指南" })}
          </h2>
          <p className="mt-1 text-sm text-forest-700 dark:text-forest-300">
            {tx({ vi: "Hướng dẫn thực hành có dẫn nguồn về kinh tế xanh và bất động sản đa dụng.", en: "Practical, source-backed guides on green economy and multi-use estates.", zh: "关于绿色经济和多用途生态地产的实用、有据可查的指南。" })}
          </p>
        </div>
        <Link
          to="/kiem-tien-tu-vuon"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 hover:text-forest-950 dark:text-herbal-500"
        >
          {tx({ vi: "Xem tất cả bài viết", en: "All guides", zh: "所有指南" })}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {(localizedArticles ?? Array.from({ length: limit }, () => null)).map((article, idx) => (
          <li key={article?.path ?? `skeleton-${idx}`}>
            {article ? (
              <Link
                to={article.path}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-forest-100 bg-white transition hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-herbal-500/40 dark:border-forest-800 dark:bg-charcoal-900"
              >
                <span className="block aspect-[3/2] overflow-hidden bg-forest-50 dark:bg-charcoal-800">
                  {article.image && (
                    <img
                      src={article.image}
                      alt=""
                      width={600}
                      height={400}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-herbal-700 dark:text-herbal-500">
                    {article.sectionLabel}
                  </span>
                  <span className="mt-2 line-clamp-3 font-serif text-lg font-bold leading-snug text-forest-950 group-hover:text-forest-700 dark:text-cream-50">
                    {article.title}
                  </span>
                  <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-forest-700 dark:text-forest-300">
                    {article.description}
                  </span>
                  <span className="mt-auto flex items-center gap-1.5 pt-4 text-xs text-forest-600 dark:text-forest-400">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <time dateTime={article.lastmod}>
                      {tx({ vi: "Cập nhật ", en: "Updated ", zh: "更新于 " })}
                      {formatDate(article.lastmod, isEn)}
                    </time>
                  </span>
                </span>
              </Link>
            ) : (
              <div className="h-full min-h-[340px] animate-pulse rounded-3xl border border-forest-100 bg-white dark:border-forest-800 dark:bg-charcoal-900" aria-hidden="true" />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};
