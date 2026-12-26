import React, { useMemo, useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import type { UserProfile } from '../types/index.ts';
import { CLINIC_FAQS, CLINIC_SEO, type ClinicTabId } from '../data/clinicContent.ts';
import { CLINIC_TAB_PATHS, ClinicHeader } from '../features/clinic/ClinicHeader.tsx';
import { ClinicStudio } from '../features/clinic/ClinicStudio.tsx';
import { ClinicHistoryTab } from '../features/clinic/ClinicHistoryTab.tsx';
import { CommunityClinicTab } from '../features/clinic/CommunityClinicTab.tsx';
import { DiseaseLibraryTab } from '../features/clinic/DiseaseLibraryTab.tsx';
import { CARD, FOCUS, L, Section } from '../features/calendar/shared.tsx';
import { getClinicHistory } from '../services/clinicHistoryService.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { tx, withLocalePrefix } from '../utils/localeUtils.ts';
import { useSEO } from '../utils/useSEO.ts';

const ORIGIN = 'https://yeutrongcay.com';

const ClinicPageView: React.FC<{ currentUser?: UserProfile | null; tab: ClinicTabId; onOpenAuth?: () => void }> = ({ currentUser, tab, onOpenAuth }) => {
  const { t, language } = useLanguage();
  const [records, setRecords] = useState(getClinicHistory);
  const seo = CLINIC_SEO[tab];
  const main = tab === 'studio';
  const clinicName = tx({ vi: 'Bác sĩ cây trồng', en: 'Plant doctor', zh: '植物医生' });

  const jsonLdSchemas = useMemo(() => {
    const abs = (path: string) => `${ORIGIN}${withLocalePrefix(path, language)}`;
    const inLanguage = language === 'zh' ? 'zh-Hans' : language;
    const crumbs = [
      { name: tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' }), item: abs('/') },
      { name: clinicName, item: abs('/bac-si-cay-trong') },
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
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, ...c })) },
      ...(main
        ? [
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              inLanguage,
              mainEntity: CLINIC_FAQS.map((f) => ({ '@type': 'Question', name: L(f.q), acceptedAnswer: { '@type': 'Answer', text: L(f.a) } })),
            },
          ]
        : []),
    ];
  }, [language, seo, main, clinicName]);

  useSEO({ title: L(seo.title), description: L(seo.description), canonicalUrl: `${ORIGIN}${withLocalePrefix(seo.path, language)}`, jsonLdSchemas });

  const crumbLink = 'flex min-h-[32px] items-center gap-1 hover:text-forest-950 dark:hover:text-cream-100';
  return (
    <div className="min-h-screen bg-cream-100 transition-colors dark:bg-charcoal-900">
      <div
        className={`mx-auto w-full space-y-14 px-4 pb-20 pt-6 sm:px-6 lg:px-8 ${
          tab === 'encyclopedia' ? 'max-w-none xl:px-10' : 'max-w-[1280px]'
        }`}
      >
        <div className="space-y-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 print:hidden">
            <Link to="/" className={crumbLink}>
              <Home className="h-4 w-4" aria-hidden />
              {t('plantDetail.breadcrumbHome')}
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
            {main ? (
              <span aria-current="page" className="font-bold text-forest-950 dark:text-cream-50">
                {clinicName}
              </span>
            ) : (
              <>
                <Link to={CLINIC_TAB_PATHS.studio} className={crumbLink}>
                  {clinicName}
                </Link>
                <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
                <span aria-current="page" className="font-bold text-forest-950 dark:text-cream-50">
                  {L(seo.crumb)}
                </span>
              </>
            )}
          </nav>
          <ClinicHeader tab={tab} active={records.filter((r) => r.status !== 'recovered').length} />
          {tab === 'studio' && <ClinicStudio currentUser={currentUser} onOpenAuth={onOpenAuth} onSaved={() => setRecords(getClinicHistory())} />}
          {tab === 'encyclopedia' && <DiseaseLibraryTab />}
          {tab === 'history' && <ClinicHistoryTab records={records} onChange={setRecords} />}
          {tab === 'community' && <CommunityClinicTab currentUser={currentUser} />}
        </div>

        {main && (
          <div className="print:hidden">
            <Section id="hoi-dap" title={tx({ vi: 'Câu hỏi thường gặp', en: 'Frequently asked questions', zh: '常见问题' })}>
              <div className={`${CARD} divide-y divide-forest-100 px-5 dark:divide-white/10 sm:px-7`}>
                {CLINIC_FAQS.map((f) => (
                  <details key={f.q.en}>
                    <summary className={`cursor-pointer py-4 text-base font-bold text-forest-950 dark:text-cream-50 ${FOCUS}`}>{L(f.q)}</summary>
                    <p className="max-w-3xl pb-5 text-base leading-relaxed text-gray-700 dark:text-gray-300">{L(f.a)}</p>
                  </details>
                ))}
              </div>
            </Section>
          </div>
        )}
      </div>
    </div>
  );
};

export const ClinicPage: React.FC<{ currentUser?: UserProfile | null; initialTab?: ClinicTabId; onOpenAuth?: () => void }> = ({ currentUser, initialTab = 'studio', onOpenAuth }) => {
  const [params] = useSearchParams();
  // Đường dẫn cũ dạng ?tab=
  const old = params.get('tab') as ClinicTabId | null;
  if (old && old !== 'studio' && old in CLINIC_TAB_PATHS) return <Navigate to={CLINIC_TAB_PATHS[old]} replace />;
  return <ClinicPageView key={initialTab} currentUser={currentUser} tab={initialTab} onOpenAuth={onOpenAuth} />;
};
