import React, { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Beaker,
  CalendarClock,
  CheckCheck,
  ChevronRight,
  Clock,
  Copy,
  Droplets,
  Flame,
  HelpCircle,
  Home,
  Printer,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sprout,
  Stethoscope,
} from 'lucide-react';
import { PLANT_DISEASES } from '../data/plantDiseases.ts';
import { ORGANIC_RECIPES } from '../data/organicRecipes.ts';
import { SEED_PLANTS } from '../data/plants.ts';
import {
  AFFECTED_PARTS_OPTIONS,
  calculateOrganicDosage,
  findRelatedEncyclopediaPlants,
} from '../engines/clinic/diagnosticEngine.ts';
import { getPlantDetailPath } from '../config/ecosystemRegistry.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useSEO } from '../utils/useSEO.ts';
import { ShareModal } from '../components/ShareModal.tsx';
import type { DiseaseCategory } from '../features/clinic/types.ts';
import { tx } from '../utils/localeUtils.ts';
import { overlayZhDisease, overlayZhRecipe } from '../services/zhContentService.ts';

export const DiseaseDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, isEn, language, zhContentRev } = useLanguage();

  const disease = useMemo(
    () => { const raw = PLANT_DISEASES.find((d) => d.slug === slug || d.id === slug); return raw ? overlayZhDisease(raw, language) : undefined; },
    [slug, language, zhContentRev]
  );

  const linkedRecipes = useMemo(() => {
    if (!disease) return [];
    return ORGANIC_RECIPES.filter((r) => disease.recommendedRecipeIds.includes(r.id)).map((r) => overlayZhRecipe(r, language));
  }, [disease]);

  const [selectedRecipeId, setSelectedRecipeId] = useState<string>('');
  const [volumeLiters, setVolumeLiters] = useState<number>(1);
  const [copiedRx, setCopiedRx] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  const activeRecipeId = selectedRecipeId || linkedRecipes[0]?.id || '';
  const dosageResult = useMemo(
    () => (activeRecipeId ? calculateOrganicDosage(activeRecipeId, volumeLiters) : null),
    [activeRecipeId, volumeLiters]
  );

  const relatedPlants = useMemo(() => {
    if (!disease) return [];
    const seen = new Set<string>();
    const results = [];
    for (const host of disease.commonHosts) {
      for (const p of findRelatedEncyclopediaPlants(host, SEED_PLANTS, 2)) {
        if (!seen.has(p.id)) {
          seen.add(p.id);
          results.push(p);
        }
        if (results.length >= 4) break;
      }
      if (results.length >= 4) break;
    }
    return results;
  }, [disease]);

  const relatedDiseases = useMemo(() => {
    if (!disease) return [];
    return PLANT_DISEASES.filter(
      (d) => d.id !== disease.id && d.category === disease.category
    ).slice(0, 3).map((d) => overlayZhDisease(d, language));
  }, [disease]);

  const getCategoryLabel = (cat: DiseaseCategory) => {
    switch (cat) {
      case 'pest':
        return tx({ vi: "Sâu & Chích hút", en: "Pests & Insects", zh: "害虫与刺吸" });
      case 'fungal':
        return tx({ vi: "Nấm bệnh", en: "Fungal Disease", zh: "真菌病害" });
      case 'bacterial_viral':
        return tx({ vi: "Vi khuẩn & Virus", en: "Bacterial & Viral", zh: "细菌与病毒" });
      case 'nutrient':
        return tx({ vi: "Thiếu dinh dưỡng", en: "Nutrient Deficiency", zh: "营养缺乏" });
      case 'environmental':
        return tx({ vi: "Môi trường & Sinh lý", en: "Environmental & Physiological", zh: "环境与生理" });
    }
  };

  const canonicalUrl = disease
    ? `https://yeutrongcay.com/bac-si-cay-trong/${disease.slug}`
    : 'https://yeutrongcay.com/bac-si-cay-trong';

  const jsonLdSchemas = useMemo(() => {
    if (!disease) return [];
    const titleText = isEn ? disease.nameEn : disease.nameVi;
    const causeText = isEn ? disease.causeEn : disease.causeVi;
    const steps = isEn ? disease.organicProtocolEn : disease.organicProtocolVi;
    const faqs = isEn ? disease.clarifyingQuestionsEn : disease.clarifyingQuestionsVi;

    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: isEn
          ? `${titleText} (${disease.scientificName}) — Diagnosis & H15 Organic Treatment`
          : `${titleText} (${disease.scientificName}) — Dấu Hiệu & Cách Trị Hữu Cơ H15`,
        description: causeText,
        image: `https://yeutrongcay.com${disease.imageUrl}`,
        author: {
          '@type': 'Organization',
          name: 'Ban Biên Tập Yêu Trồng Cây',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Yêu Trồng Cây',
          url: 'https://yeutrongcay.com',
        },
        mainEntityOfPage: canonicalUrl,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: isEn
          ? `How to treat ${titleText} organically (H15)`
          : `Cách trị ${titleText} bằng chế phẩm hữu cơ H15`,
        description: causeText,
        step: steps.map((stepText, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: isEn ? `Step ${idx + 1}` : `Bước ${idx + 1}`,
          text: stepText,
        })),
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
            name: tx({ vi: "Bác Sĩ Cây Trồng", en: "Urban Plant Doctor", zh: "植物医生" }),
            item: 'https://yeutrongcay.com/bac-si-cay-trong',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: titleText,
            item: canonicalUrl,
          },
        ],
      },
      ...(faqs.length > 0
        ? [
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: isEn
                    ? `How do I identify ${titleText} on balcony plants?`
                    : `Dấu hiệu nhận biết ${titleText} trên cây trồng chậu là gì?`,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: (isEn ? disease.visualSignsEn : disease.visualSignsVi).join(' '),
                  },
                },
                {
                  '@type': 'Question',
                  name: isEn
                    ? `What is the safest organic remedy for ${titleText}?`
                    : `Cách phòng trị ${titleText} an toàn không hóa chất độc hại?`,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: steps.join(' '),
                  },
                },
              ],
            },
          ]
        : []),
    ];
  }, [disease, canonicalUrl, isEn]);

  useSEO({
    title: disease
      ? isEn
        ? `${disease.nameEn} (${disease.scientificName}) - Organic H15 Treatment | Yeu Trong Cay`
        : `${disease.nameVi} (${disease.scientificName}) - Cách Trị Hữu Cơ H15 | Yêu Trồng Cây`
      : 'Bác Sĩ Cây Trồng | Yêu Trồng Cây',
    description: disease
      ? isEn
        ? `${disease.visualSignsEn[0]} ${disease.causeEn}`
        : `${disease.visualSignsVi[0]} ${disease.causeVi}`
      : '',
    canonicalUrl,
    ogImage: disease?.imageUrl || '/banner-bg-hero.jpg',
    ogType: 'article',
    jsonLdSchemas,
  });

  if (!disease) {
    return <Navigate to="/bac-si-cay-trong" replace />;
  }

  // Redirect if accessed via internal id instead of canonical slug
  if (slug !== disease.slug) {
    return <Navigate to={`/bac-si-cay-trong/${disease.slug}`} replace />;
  }

  const name = isEn ? disease.nameEn : disease.nameVi;
  const visualSigns = isEn ? disease.visualSignsEn : disease.visualSignsVi;
  const cause = isEn ? disease.causeEn : disease.causeVi;
  const protocol = isEn ? disease.organicProtocolEn : disease.organicProtocolVi;
  const prevention = isEn ? disease.preventionEn : disease.preventionVi;
  const safetyNote = isEn ? disease.safetyNoteEn : disease.safetyNoteVi;
  const clarifying = isEn ? disease.clarifyingQuestionsEn : disease.clarifyingQuestionsVi;
  const isAiImage = disease.imageLicense.toLowerCase().includes('ai-generated');

  const handleCopyProtocol = () => {
    const text = [
      `${name} (${disease.scientificName})`,
      `${tx({ vi: "Nguyên nhân", en: "Cause", zh: "病因" })}: ${cause}`,
      '',
      `${tx({ vi: "Phác đồ hữu cơ H15", en: "H15 Organic Protocol", zh: "H15 有机方案" })}:`,
      ...protocol.map((s, i) => `${i + 1}. ${s}`),
      '',
      `${tx({ vi: "Phòng ngừa", en: "Prevention", zh: "预防" })}: ${prevention}`,
      `${tx({ vi: "Nguồn", en: "Source", zh: "来源" })}: ${canonicalUrl}`,
    ].join('\n');
    navigator.clipboard.writeText(text);
    setCopiedRx(true);
    setTimeout(() => setCopiedRx(false), 2000);
  };

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-charcoal-950 transition-colors duration-200 pb-14">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-forest-700 dark:text-slate-300 print:hidden"
        >
          <Link to="/" className="hover:text-forest-950 dark:hover:text-white flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>{t('plantDetail.breadcrumbHome')}</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          <Link
            to="/bac-si-cay-trong"
            className="hover:text-forest-950 dark:hover:text-white flex items-center gap-1"
          >
            <Stethoscope className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
            <span>{tx({ vi: "Bác Sĩ Cây Trồng", en: "Plant Doctor Clinic", zh: "植物医生诊所" })}</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          <Link
            to="/bac-si-cay-trong/kho-benh-pha-che"
            className="hover:text-forest-950 dark:hover:text-white"
          >
            {tx({ vi: "Kho Bệnh", en: "Disease Atlas", zh: "病害图谱" })}
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          <span className="font-bold text-forest-950 dark:text-cream-50 truncate">{name}</span>
        </nav>

        {/* Main Hero Card with Cover Image & Plant-Standard Attribution Bar */}
        <article className="bg-white dark:bg-charcoal-900 rounded-3xl overflow-hidden border border-forest-100 dark:border-slate-800 shadow-sm">
          <div className="relative bg-charcoal-900">
            <img
              src={disease.imageUrl}
              alt={isEn ? disease.imageAltEn : disease.imageAltVi}
              className="w-full h-64 sm:h-80 md:h-[420px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/85 via-charcoal-950/30 to-transparent" />

            {/* Top Badges */}
            <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-forest-900/90 text-white backdrop-blur-sm border border-white/15">
                  {getCategoryLabel(disease.category)}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm ${
                    disease.severity === 'high'
                      ? 'bg-rose-600/90 text-white'
                      : disease.severity === 'medium'
                      ? 'bg-amber-500/95 text-charcoal-950'
                      : 'bg-sky-500/90 text-white'
                  }`}
                >
                  {disease.severity === 'high'
                    ? tx({ vi: "Nguy cơ cao", en: "High Risk", zh: "高风险" })
                    : disease.severity === 'medium'
                    ? tx({ vi: "Mức trung bình", en: "Moderate Risk", zh: "中度风险" })
                    : tx({ vi: "Mức độ nhẹ", en: "Mild Risk", zh: "低度风险" })}
                </span>
                {disease.contagious && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-700/90 text-white flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5" />
                    <span>{tx({ vi: "Lây lan — Cần cách ly", en: "Contagious — Quarantine", zh: "传染性 — 需隔离" })}</span>
                  </span>
                )}
              </div>

              <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-600/90 text-white flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{tx({ vi: "Chuẩn Hữu Cơ H15", en: "100% H15 Organic", zh: "H15 有机标准" })}</span>
              </span>
            </div>

            {/* Bottom Title Overlay */}
            <div className="absolute bottom-4 left-5 right-5 sm:bottom-6 sm:left-8 sm:right-8 text-white">
              <h1 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight">
                {name}
              </h1>
              <p className="text-xs sm:text-sm italic text-emerald-200 mt-1">
                {disease.scientificName}
              </p>
            </div>
          </div>

          {/* Plant-Standard Photo Credit & License Bar */}
          <div className="px-5 sm:px-8 py-2.5 bg-cream-50 dark:bg-charcoal-800 border-b border-forest-100 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2 text-xs text-forest-700 dark:text-slate-300">
            <span className="font-medium">
              {tx({ vi: "Tác giả / Nguồn ảnh", en: "Photo credit", zh: "图片来源" })}:{' '}
              <strong className="text-forest-950 dark:text-cream-100">{disease.imageCredit}</strong>
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${
                isAiImage
                  ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300'
                  : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
              }`}
            >
              {disease.imageLicense}
            </span>
          </div>

          {/* Action Toolbar */}
          <div className="px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-forest-100 dark:border-slate-800 print:hidden">
            <Link
              to="/bac-si-cay-trong/kho-benh-pha-che"
              className="text-xs font-semibold text-forest-800 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{tx({ vi: "Quay lại Kho Bệnh", en: "Back to Disease Atlas", zh: "返回病害图谱" })}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyProtocol}
                className="px-3 py-1.5 rounded-xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 text-xs font-semibold text-forest-900 dark:text-cream-100 flex items-center gap-1.5 hover:bg-forest-50 transition"
              >
                {copiedRx ? (
                  <>
                    <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-600">{tx({ vi: "Đã sao chép", en: "Copied", zh: "已复制" })}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{tx({ vi: "Chép phác đồ", en: "Copy Protocol", zh: "复制方案" })}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1.5 rounded-xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 text-xs font-semibold text-forest-900 dark:text-cream-100 flex items-center gap-1.5 hover:bg-forest-50 transition"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{tx({ vi: "In phiếu", en: "Print", zh: "打印" })}</span>
              </button>
              <button
                type="button"
                onClick={() => setIsShareOpen(true)}
                className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-1.5"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{tx({ vi: "Chia sẻ", en: "Share", zh: "分享" })}</span>
              </button>
            </div>
          </div>

          {/* Main Clinical Body */}
          <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Content (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              {/* Root Cause & Visual Signs */}
              <section className="space-y-3">
                <h2 className="font-serif font-bold text-xl text-forest-950 dark:text-cream-50">
                  {tx({ vi: "1. Dấu Hiệu Nhận Biết & Nguyên Nhân Gốc Rễ", en: "1. Visual Signs & Root Cause", zh: "1. 视觉特征与根本病因" })}
                </h2>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed bg-cream-100 dark:bg-charcoal-800 p-4 rounded-2xl border border-forest-100 dark:border-slate-700">
                  <strong className="text-forest-950 dark:text-cream-50">
                    {tx({ vi: "Nguyên nhân chính: ", en: "Primary Cause: ", zh: "主要病因：" })}
                  </strong>
                  {cause}
                </p>

                <ul className="space-y-2">
                  {visualSigns.map((sign, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-800 dark:text-slate-200 leading-relaxed"
                    >
                      <span className="w-2 h-2 rounded-full bg-herbal-500 mt-2 shrink-0" />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* H15 Organic Treatment Protocol */}
              <section className="p-5 rounded-3xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-3">
                <h2 className="font-serif font-bold text-xl text-forest-950 dark:text-emerald-300 flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <span>
                    {tx({ vi: "2. Phác Đồ Điều Trị Hữu Cơ Chuẩn H15", en: "2. H15 Organic Treatment Protocol (Chemical-Free)", zh: "2. H15 有机治疗方案（零化学品）" })}
                  </span>
                </h2>
                <ol className="list-decimal list-inside space-y-2.5 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {protocol.map((step, idx) => (
                    <li
                      key={idx}
                      className="marker:text-emerald-700 dark:marker:text-emerald-400 marker:font-bold"
                    >
                      {step}
                    </li>
                  ))}
                </ol>
              </section>

              {/* Embedded H15 Dosage Calculator if recipes apply */}
              {linkedRecipes.length > 0 && dosageResult && (
                <section className="p-5 rounded-3xl bg-white dark:bg-charcoal-800 border border-emerald-200 dark:border-slate-700 space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h2 className="font-serif font-bold text-lg text-forest-950 dark:text-cream-50 flex items-center gap-2">
                      <Beaker className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <span>
                        {tx({ vi: "3. Máy Tính Pha Chế Phẩm Đặc Trị H15", en: "3. H15 Organic Remedy Dosage Mixer", zh: "3. H15 有机药剂配比计算器" })}
                      </span>
                    </h2>
                    <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                      {tx({ vi: "An toàn cho rau quả ban công", en: "Safe for urban edibles", zh: "阳台食用作物安全" })}
                    </span>
                  </div>

                  {/* Recipe Selector with Thumbnails */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {linkedRecipes.map((rec) => {
                      const active = rec.id === activeRecipeId;
                      return (
                        <button
                          key={rec.id}
                          type="button"
                          onClick={() => setSelectedRecipeId(rec.id)}
                          className={`p-2.5 rounded-2xl border text-left flex items-center gap-3 transition ${
                            active
                              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 ring-1 ring-emerald-500'
                              : 'bg-cream-100 dark:bg-charcoal-900 border-forest-100 dark:border-slate-700 hover:border-herbal-500'
                          }`}
                        >
                          <img
                            src={rec.imageUrl}
                            alt={isEn ? rec.imageAltEn : rec.imageAltVi}
                            className="w-14 h-14 rounded-xl object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-forest-950 dark:text-cream-50 line-clamp-1">
                              {isEn ? rec.nameEn : rec.nameVi}
                            </p>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                              PHI: {rec.phiDays} {tx({ vi: "ngày", en: "day(s)", zh: "天" })}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Volume & Ingredients */}
                  <div className="p-3.5 rounded-2xl bg-cream-100 dark:bg-charcoal-900 border border-forest-100 dark:border-slate-700 space-y-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-bold text-forest-950 dark:text-cream-50 flex items-center gap-1.5">
                        <Droplets className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                        {tx({ vi: "Dung tích bình xịt (Lít):", en: "Sprayer Volume (L):", zh: "喷雾器容量 (L)：" })}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {[0.5, 1, 2, 5, 10].map((v) => (
                          <button
                            key={v}
                            type="button"
                            onClick={() => setVolumeLiters(v)}
                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-bold border ${
                              volumeLiters === v
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-white dark:bg-charcoal-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                            }`}
                          >
                            {v}L
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="divide-y divide-forest-100 dark:divide-slate-700 bg-white dark:bg-charcoal-800 rounded-xl border border-forest-100 dark:border-slate-700">
                      {dosageResult.ingredients.map((ing, i) => (
                        <div
                          key={i}
                          className="px-3 py-2 flex items-center justify-between gap-2 text-xs"
                        >
                          <span className="text-slate-800 dark:text-slate-200">
                            {isEn ? ing.nameEn : ing.nameVi}
                          </span>
                          <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 shrink-0">
                            {ing.totalAmount} {isEn ? ing.unitEn : ing.unitVi}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300 flex-wrap gap-2">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-emerald-600" />
                        {isEn
                          ? dosageResult.recipe.applicationTimingEn
                          : dosageResult.recipe.applicationTimingVi}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {dosageResult.recipe.imageCredit} ({dosageResult.recipe.imageLicense})
                      </span>
                    </div>
                  </div>
                </section>
              )}

              {/* 14-Day Recovery Timeline */}
              <section className="space-y-3">
                <h2 className="font-serif font-bold text-xl text-forest-950 dark:text-cream-50 flex items-center gap-2">
                  <CalendarClock className="w-5 h-5 text-herbal-600 dark:text-emerald-400" />
                  <span>{tx({ vi: "Lộ Trình Theo Dõi Hồi Phục 14 Ngày", en: "14-Day Recovery Plan", zh: "14天恢复追踪计划" })}</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {disease.recoveryTimeline.map((m, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 space-y-1"
                    >
                      <span className="text-xs font-bold text-herbal-700 dark:text-emerald-400 uppercase">
                        {isEn ? m.dayLabelEn : m.dayLabelVi}
                      </span>
                      <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                        {isEn ? m.actionEn : m.actionVi}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Sidebar Info (4 cols) */}
            <aside className="lg:col-span-4 space-y-4">
              {/* Quick Clinical Specs */}
              <div className="p-4 rounded-2xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 space-y-3 text-xs">
                <h3 className="font-serif font-bold text-sm text-forest-950 dark:text-cream-50">
                  {tx({ vi: "Thông Số Bệnh Lý", en: "Clinical Profile", zh: "临床档案" })}
                </h3>

                <div>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                    {tx({ vi: "Vị trí thường gặp:", en: "Affected Parts:", zh: "高发部位：" })}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {disease.affectedParts.map((part) => {
                      const opt = AFFECTED_PARTS_OPTIONS.find((o) => o.id === part);
                      return (
                        <span
                          key={part}
                          className="px-2 py-0.5 rounded-lg bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-700 text-[11px] font-medium text-forest-900 dark:text-slate-200"
                        >
                          {opt ? (isEn ? opt.labelEn : opt.labelVi) : part}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                    {tx({ vi: "Cây chủ hay gặp:", en: "Common Host Plants:", zh: "常见寄主植物：" })}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {disease.commonHosts.map((h) => (
                      <span
                        key={h}
                        className="px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Safety & Prevention */}
              <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-2.5 text-xs">
                <p className="font-bold text-amber-950 dark:text-amber-200 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>{tx({ vi: "Lưu Ý An Toàn & Cách Ly", en: "Safety & Harvest Note", zh: "安全与采收须知" })}</span>
                </p>
                <p className="text-amber-900/90 dark:text-amber-200/90 leading-relaxed">
                  {safetyNote}
                </p>
                <div className="pt-2 border-t border-amber-200/70 dark:border-amber-800/60">
                  <p className="font-bold text-forest-950 dark:text-cream-50 mb-1">
                    {tx({ vi: "Phòng ngừa tái phát:", en: "Long-term Prevention:", zh: "长期预防：" })}
                  </p>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{prevention}</p>
                </div>
              </div>

              {/* Clarifying Questions */}
              {clarifying.length > 0 && (
                <div className="p-4 rounded-2xl bg-white dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 space-y-2 text-xs">
                  <p className="font-bold text-forest-950 dark:text-cream-50 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-herbal-600 dark:text-emerald-400 shrink-0" />
                    <span>{tx({ vi: "Tự Kiểm Chứng Tại Chậu:", en: "Confirm at Your Pot:", zh: "在您的盆栽中验证：" })}</span>
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300">
                    {clarifying.map((q, i) => (
                      <li key={i}>{q}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* CTA to AI Clinic Studio */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-forest-900 to-herbal-700 text-white space-y-2.5">
                <p className="font-serif font-bold text-base">
                  {tx({ vi: "Chưa chắc cây bị đúng bệnh này?", en: "Not sure if your plant has this?", zh: "不确定您的植物是否得了这种病？" })}
                </p>
                <p className="text-xs text-emerald-100 leading-relaxed">
                  {tx({ vi: "Tải tối đa 3 ảnh lá hoặc chọn triệu chứng tại Phòng Khám AI để chẩn đoán phân biệt Top 3 miễn phí.", en: "Upload up to 3 leaf photos or pick symptoms in our AI Clinic Studio for differential diagnosis.", zh: "上传最多 3 张叶片照片或在 AI 诊所工作室选择症状进行免费鉴别诊断。" })}
                </p>
                <Link
                  to="/bac-si-cay-trong/phong-kham-ai"
                  className="w-full py-2.5 px-3 rounded-xl bg-white text-forest-950 font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-emerald-50 transition"
                >
                  <Sparkles className="w-4 h-4 text-herbal-600" />
                  <span>{tx({ vi: "Khám Cây Tại Phòng Khám AI", en: "Open AI Plant Clinic", zh: "打开 AI 植物诊所" })}</span>
                </Link>
              </div>
            </aside>
          </div>
        </article>

        {/* Related Encyclopedia Plants */}
        {relatedPlants.length > 0 && (
          <section className="bg-white dark:bg-charcoal-900 rounded-3xl p-5 sm:p-6 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="font-serif font-bold text-lg text-forest-950 dark:text-cream-50 flex items-center gap-2">
              <Sprout className="w-5 h-5 text-herbal-600 dark:text-emerald-400" />
              <span>
                {tx({ vi: "Cẩm Nang Chăm Sóc Cây Chủ Liên Quan", en: "Related Host Plants in Encyclopedia", zh: "百科中的相关寄主植物" })}
              </span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {relatedPlants.map((p) => (
                <Link
                  key={p.id}
                  to={getPlantDetailPath(p)}
                  className="p-3 rounded-2xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 hover:border-herbal-500 transition flex items-center gap-3"
                >
                  <img
                    src={p.image_url || '/logo.jpg'}
                    alt={p.common_name}
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-forest-950 dark:text-cream-50 truncate">
                      {isEn && p.common_name_en ? p.common_name_en : p.common_name}
                    </p>
                    <p className="text-[10px] italic text-slate-500 dark:text-slate-400 truncate">
                      {p.scientific_name}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Related Diseases in Same Category */}
        {relatedDiseases.length > 0 && (
          <section className="space-y-3">
            <h2 className="font-serif font-bold text-lg text-forest-950 dark:text-cream-50">
              {tx({ vi: "Các Bệnh Lý Tương Tự Cùng Nhóm", en: "Related Disorders in Same Group", zh: "同组相关病害" })}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedDiseases.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/bac-si-cay-trong/${rel.slug}`}
                  className="group bg-white dark:bg-charcoal-900 rounded-3xl overflow-hidden border border-forest-100 dark:border-slate-800 hover:border-herbal-500 shadow-sm transition flex flex-col"
                >
                  <img
                    src={rel.imageUrl}
                    alt={isEn ? rel.imageAltEn : rel.imageAltVi}
                    loading="lazy"
                    className="w-full aspect-[3/2] object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <h3 className="font-serif font-bold text-sm text-forest-950 dark:text-cream-50 group-hover:text-herbal-700 dark:group-hover:text-emerald-400">
                        {isEn ? rel.nameEn : rel.nameVi}
                      </h3>
                      <p className="text-[11px] italic text-slate-500 dark:text-slate-400">
                        {rel.scientificName}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-herbal-700 dark:text-emerald-400 flex items-center gap-1">
                      <span>{tx({ vi: "Xem chi tiết", en: "View Guide", zh: "查看指南" })}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {isShareOpen && (
        <ShareModal
          isOpen={true}
          onClose={() => setIsShareOpen(false)}
          title={name}
          text={cause}
          url={canonicalUrl}
          imageUrl={disease.imageUrl}
          badge={tx({ vi: "Bác Sĩ Cây Trồng", en: "Urban Plant Doctor", zh: "植物医生" })}
        />
      )}
    </div>
  );
};
