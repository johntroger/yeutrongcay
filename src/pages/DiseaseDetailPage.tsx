import React, { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ChevronRight, Home, Printer, Share2, Stethoscope } from 'lucide-react';
import { PLANT_DISEASES } from '../data/plantDiseases.ts';
import { DISEASE_SOURCES } from '../data/clinicSources.ts';
import { ShareModal } from '../components/ShareModal.tsx';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, FOCUS, L, MUTED } from '../features/calendar/shared.tsx';
import { CATEGORY_LABEL, PART_OPTIONS, SYMPTOM_BY_ID } from '../features/clinic/symptomCatalog.ts';
import { SymptomArt } from '../features/clinic/SymptomArt.tsx';
import { BODY, CopyButton, HEADING, HostPlants, TreatmentPlan, planToText, viewDisease, type ClinicLang } from '../features/clinic/TreatmentPlan.tsx';
import { useLanguage } from '../context/LanguageContext.tsx';
import { tx, withLocalePrefix } from '../utils/localeUtils.ts';
import { useSEO } from '../utils/useSEO.ts';

const ORIGIN = 'https://yeutrongcay.com';

export const DiseaseDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, language, zhContentRev } = useLanguage();
  const lang = language as ClinicLang;
  const [shareOpen, setShareOpen] = useState(false);
  const raw = PLANT_DISEASES.find((d) => d.slug === slug || d.id === slug);
  const view = useMemo(() => raw && viewDisease(raw, lang), [raw, lang, zhContentRev]);

  /** Bệnh dễ nhầm: có chung dấu hiệu với bệnh này, nhiều dấu hiệu chung xếp trước */
  const similar = useMemo(() => {
    if (!raw) return [];
    return PLANT_DISEASES.filter((d) => d.id !== raw.id)
      .map((d) => ({ d, shared: d.symptomIds.filter((s) => raw.symptomIds.includes(s)) }))
      .filter((x) => x.shared.length > 0)
      .sort((a, b) => b.shared.length - a.shared.length)
      .slice(0, 3)
      .map(({ d }) => ({ view: viewDisease(d, lang), own: d.symptomIds.find((s) => !raw.symptomIds.includes(s)) }));
  }, [raw, lang, zhContentRev]);

  const url = `${ORIGIN}${withLocalePrefix(view ? `/bac-si-cay-trong/${view.slug}` : '/bac-si-cay-trong', language)}`;
  const title = view ? tx({ vi: `${view.name}: Dấu Hiệu, Nguyên Nhân và Cách Xử Lý | Yêu Trồng Cây`, en: `${view.name}: Signs, Causes and What to Do | Yeu Trong Cay`, zh: `${view.name}：症状、原因与处理方法 | YeuTrongCay` }) : 'Yêu Trồng Cây';

  const jsonLdSchemas = useMemo(() => {
    if (!view) return [];
    const abs = (path: string) => `${ORIGIN}${withLocalePrefix(path, language)}`;
    const inLanguage = language === 'zh' ? 'zh-Hans' : language;
    const crumbs = [
      { name: tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' }), item: abs('/') },
      { name: tx({ vi: 'Bác sĩ cây trồng', en: 'Plant doctor', zh: '植物医生' }), item: abs('/bac-si-cay-trong') },
      { name: view.name, item: url },
    ];
    const publisher = { '@type': 'Organization', name: 'Yêu Trồng Cây', url: ORIGIN };
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title.split(' | ')[0],
        description: view.cause,
        image: `${ORIGIN}${view.entry.imageUrl}`,
        inLanguage,
        author: publisher,
        publisher,
        mainEntityOfPage: url,
        citation: DISEASE_SOURCES[view.id].map((s) => s.url),
      },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, ...c })) },
    ];
  }, [view, language, url, title]);

  useSEO({ title, description: view?.cause ?? '', canonicalUrl: url, ogImage: view?.entry.imageUrl, ogType: 'article', jsonLdSchemas });

  if (!view) return <Navigate to="/bac-si-cay-trong/kho-benh-pha-che" replace />;

  const crumbLink = 'flex min-h-[32px] items-center gap-1 hover:text-forest-950 dark:hover:text-cream-100';
  const drawn = view.entry.imageLicense === 'Editorial illustration' && view.entry.imageCredit === 'Yeu Trong Cay';
  const credit = [view.entry.imageCredit, view.entry.imageLicense].filter(Boolean).join(', ');
  return (
    <div className="min-h-screen bg-cream-100 transition-colors dark:bg-charcoal-900">
      <article className="mx-auto w-full max-w-[1280px] space-y-10 px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 print:hidden">
            <Link to="/" className={crumbLink}>
              <Home className="h-4 w-4" aria-hidden />
              {t('plantDetail.breadcrumbHome')}
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
            <Link to="/bac-si-cay-trong" className={crumbLink}>
              {tx({ vi: 'Bác sĩ cây trồng', en: 'Plant doctor', zh: '植物医生' })}
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
            <Link to="/bac-si-cay-trong/kho-benh-pha-che" className={crumbLink}>
              {tx({ vi: 'Kho bệnh', en: 'Problem library', zh: '病害库' })}
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
            <span aria-current="page" className="font-bold text-forest-950 dark:text-cream-50">
              {view.name}
            </span>
          </nav>

          <header className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_440px] lg:items-start">
            <div className="space-y-4">
              <p className={`text-base font-semibold ${MUTED}`}>{L(CATEGORY_LABEL[view.entry.category])}</p>
              <h1 className="text-balance font-serif text-3xl font-bold leading-tight text-forest-950 dark:text-cream-50 sm:text-4xl">{view.name}</h1>
              <p className={`text-base italic ${MUTED}`} lang="la">{view.entry.scientificName}</p>
              <p className="max-w-2xl text-lg leading-relaxed text-gray-700 dark:text-gray-300">{view.cause}</p>
              <dl className="grid max-w-2xl gap-4 text-base sm:grid-cols-2">
                <div>
                  <dt className="font-bold text-forest-950 dark:text-cream-100">{tx({ vi: 'Lây sang cây khác', en: 'Spreads to other plants', zh: '是否传染' })}</dt>
                  <dd className={BODY}>{view.entry.contagious ? tx({ vi: 'Có, nên để riêng', en: 'Yes, keep it apart', zh: '会，请隔离' }) : tx({ vi: 'Không', en: 'No', zh: '不会' })}</dd>
                </div>
                <div>
                  <dt className="font-bold text-forest-950 dark:text-cream-100">{tx({ vi: 'Hay thấy ở', en: 'Where it shows', zh: '常见部位' })}</dt>
                  <dd className={BODY}>{PART_OPTIONS.filter((p) => view.entry.affectedParts.includes(p.id)).map((p) => L(p.label)).join(tx({ vi: '; ', en: '; ', zh: '；' }))}</dd>
                </div>
              </dl>
              <div className="flex flex-wrap gap-3 pt-1 print:hidden">
                <Link to="/bac-si-cay-trong" className={BTN_PRIMARY}>
                  <Stethoscope className="h-5 w-5" aria-hidden />
                  {tx({ vi: 'Khám cây của tôi', en: 'Check my plant', zh: '检查我的植物' })}
                </Link>
                <CopyButton text={() => planToText(view)} className={BTN_SECONDARY}>
                  {tx({ vi: 'Sao chép', en: 'Copy', zh: '复制' })}
                </CopyButton>
                <button type="button" onClick={() => setShareOpen(true)} className={BTN_SECONDARY}>
                  <Share2 className="h-5 w-5" aria-hidden />
                  {tx({ vi: 'Chia sẻ', en: 'Share', zh: '分享' })}
                </button>
                <button type="button" onClick={() => window.print()} className={BTN_SECONDARY}>
                  <Printer className="h-5 w-5" aria-hidden />
                  {tx({ vi: 'In', en: 'Print', zh: '打印' })}
                </button>
              </div>
            </div>
            <figure className="space-y-2">
              <img src={view.entry.imageUrl} alt={view.alt} width={1200} height={800} className="aspect-[4/3] w-full rounded-3xl object-cover" />
              <figcaption className={`text-sm ${MUTED}`}>{drawn ? tx({ vi: 'Hình vẽ minh họa của Yêu Trồng Cây', en: 'Illustration by Yeu Trong Cay', zh: 'YeuTrongCay 绘制插图' }) : tx({ vi: `Ảnh: ${credit}`, en: `Image: ${credit}`, zh: `图片：${credit}` })}</figcaption>
            </figure>
          </header>
        </div>

        <section className={`${CARD} space-y-5 p-5 sm:p-7`}>
          <h2 className={HEADING}>{tx({ vi: 'Nhận ra bằng cách nào', en: 'How to recognise it', zh: '如何识别' })}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {view.entry.symptomIds.map((id) => (
              <li key={id} className="flex items-center gap-3">
                <SymptomArt id={id} className="h-16 w-16 shrink-0 rounded-2xl bg-cream-50 p-1 dark:bg-charcoal-900" />
                <span className="text-base font-semibold leading-snug text-forest-950 dark:text-cream-50">{L(SYMPTOM_BY_ID[id].label)}</span>
              </li>
            ))}
          </ul>
          <ul className={`list-disc space-y-2 pl-5 ${BODY}`}>
            {view.signs.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <div className="space-y-2">
            <h3 className="text-base font-bold text-forest-950 dark:text-cream-50">{tx({ vi: 'Tự hỏi trước khi xử lý', en: 'Ask yourself first', zh: '处理前先自问' })}</h3>
            <ul className={`list-disc space-y-2 pl-5 ${BODY}`}>
              {view.checks.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </section>

        <TreatmentPlan view={view} />

        <section className="space-y-4 print:hidden">
          <h2 className={HEADING}>{tx({ vi: 'Cây hay gặp bệnh này', en: 'Plants that often get it', zh: '常见受害植物' })}</h2>
          <HostPlants entry={view.entry} />
        </section>

        {similar.length > 0 && (
          <section className="space-y-4 print:hidden">
            <h2 className={HEADING}>{tx({ vi: 'Dễ nhầm với', en: 'Easily confused with', zh: '容易混淆' })}</h2>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map(({ view: v, own }) => (
                <li key={v.id}>
                  <Link to={`/bac-si-cay-trong/${v.slug}`} className={`${CARD} group flex h-full gap-4 p-3 ${FOCUS}`}>
                    <img src={v.entry.imageUrl} alt="" loading="lazy" className="h-24 w-24 shrink-0 rounded-2xl object-cover" />
                    <span className="min-w-0 space-y-1 py-1">
                      <span className="block text-base font-bold leading-snug text-forest-950 group-hover:underline dark:text-cream-50">{v.name}</span>
                      {own && (
                        <span className={`block text-base leading-snug ${MUTED}`}>
                          {tx({ vi: 'Khác ở chỗ: ', en: 'Different sign: ', zh: '不同之处：' })}
                          {L(SYMPTOM_BY_ID[own].label)}
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>

      {shareOpen && <ShareModal isOpen onClose={() => setShareOpen(false)} title={view.name} text={view.cause} url={url} imageUrl={view.entry.imageUrl} badge={tx({ vi: 'Bác sĩ cây trồng', en: 'Plant doctor', zh: '植物医生' })} />}
    </div>
  );
};
