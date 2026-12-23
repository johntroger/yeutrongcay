import React, { useMemo } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import type { UserProfile } from '../types/index.ts';
import { PlantSwapSection } from '../components/PlantSwapSection.tsx';
import { SWAP_TAB_PATHS } from '../features/swap/SwapHeader.tsx';
import type { SwapTabId } from '../features/swap/types.ts';
import { SWAP_FAQS, SWAP_SEO } from '../data/swapContent.ts';
import { CARD, FOCUS, L, Section } from '../features/calendar/shared.tsx';
import { useSEO } from '../utils/useSEO.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { tx, withLocalePrefix } from '../utils/localeUtils.ts';

interface SwapPageProps {
  currentUser?: UserProfile | null;
  initialTab?: SwapTabId;
}

const ORIGIN = 'https://yeutrongcay.com';

const SwapPageView: React.FC<{ currentUser?: UserProfile | null; tab: SwapTabId }> = ({ currentUser, tab }) => {
  const { t, language } = useLanguage();
  const seo = SWAP_SEO[tab];
  const main = tab === 'marketplace';

  const jsonLdSchemas = useMemo(() => {
    const abs = (path: string) => `${ORIGIN}${withLocalePrefix(path, language)}`;
    const inLanguage = language === 'zh' ? 'zh-Hans' : language;
    const swapName = tx({ vi: 'Trao đổi cây', en: 'Plant swap', zh: '植物交换' });
    const crumbs = [
      { name: tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' }), item: abs('/') },
      { name: swapName, item: abs('/trao-doi-cay') },
      ...(main ? [] : [{ name: L(seo.crumb), item: abs(seo.path) }]),
    ];
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: L(seo.title).split(' | ')[0],
        description: L(seo.description),
        url: abs(seo.path),
        inLanguage,
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'Web',
        isAccessibleForFree: true,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, ...c })),
      },
      ...(main
        ? [
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              inLanguage,
              mainEntity: SWAP_FAQS.map((f) => ({ '@type': 'Question', name: L(f.q), acceptedAnswer: { '@type': 'Answer', text: L(f.a) } })),
            },
          ]
        : []),
    ];
  }, [language, seo, main]);

  useSEO({ title: L(seo.title), description: L(seo.description), canonicalUrl: `${ORIGIN}${withLocalePrefix(seo.path, language)}`, jsonLdSchemas });

  const crumbLink = 'flex min-h-[32px] items-center gap-1 hover:text-forest-950 dark:hover:text-cream-100';
  return (
    <div className="min-h-screen bg-cream-100 transition-colors dark:bg-charcoal-900">
      <div className="mx-auto w-full max-w-[1280px] space-y-14 px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400">
            <Link to="/" className={crumbLink}>
              <Home className="h-4 w-4" aria-hidden />
              {t('plantDetail.breadcrumbHome')}
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
            {main ? (
              <span aria-current="page" className="font-bold text-forest-950 dark:text-cream-50">
                {tx({ vi: 'Trao đổi cây', en: 'Plant swap', zh: '植物交换' })}
              </span>
            ) : (
              <>
                <Link to="/trao-doi-cay" className={crumbLink}>
                  {tx({ vi: 'Trao đổi cây', en: 'Plant swap', zh: '植物交换' })}
                </Link>
                <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
                <span aria-current="page" className="font-bold text-forest-950 dark:text-cream-50">
                  {L(seo.crumb)}
                </span>
              </>
            )}
          </nav>
          <PlantSwapSection currentUser={currentUser} tab={tab} />
        </div>

        {main && (
          <Section id="hoi-dap" title={tx({ vi: 'Câu hỏi thường gặp', en: 'Frequently asked questions', zh: '常见问题' })}>
            <div className={`${CARD} divide-y divide-forest-100 px-5 dark:divide-white/10 sm:px-7`}>
              {SWAP_FAQS.map((f) => (
                <details key={f.q.en}>
                  <summary className={`cursor-pointer py-4 text-base font-bold text-forest-950 dark:text-cream-50 ${FOCUS}`}>{L(f.q)}</summary>
                  <p className="max-w-3xl pb-5 text-base leading-relaxed text-gray-700 dark:text-gray-300">{L(f.a)}</p>
                </details>
              ))}
            </div>
          </Section>
        )}
      </div>
    </div>
  );
};

export const SwapPage: React.FC<SwapPageProps> = ({ currentUser, initialTab = 'marketplace' }) => {
  const [params] = useSearchParams();
  // Đường dẫn cũ dạng ?tab=
  const old = params.get('tab') as SwapTabId | null;
  if (old && old !== 'marketplace' && old in SWAP_TAB_PATHS) return <Navigate to={SWAP_TAB_PATHS[old]} replace />;
  return <SwapPageView currentUser={currentUser} tab={initialTab} />;
};
