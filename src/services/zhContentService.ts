/**
 * Lazy-loaded Simplified Chinese (简体中文) content overlay service.
 * Modeled on VNEconomics `ensureChineseCatalogLoaded()` + event-driven re-rendering.
 *
 * Strict Language Purity:
 * - Only fetches `/i18n/zh/<dataset>.zh.json` when pathname language is `'zh'`.
 * - Missing fields fall back to English (NEVER Vietnamese).
 */
import { detectPathnameLanguage } from '../utils/localeUtils.ts';
import type { AgritechNewsBodyLocale } from '../types/agritechNews.ts';

export const ZH_CONTENT_LOADED_EVENT = 'ytc:zh-content-loaded';

export type ZhDatasetName =
  | 'calendar'
  | 'clinic'
  | 'plants'
  | 'agritech'
  | 'monetization'
  | 'bds';

export interface ZhPlantOverlay {
  common_name?: string;
  aliases?: string[];
  description?: string;
  quick_answer?: string;
  growth_time?: string;
  seasonality?: {
    north?: string;
    central?: string;
    south?: string;
    warning?: string;
  };
  medical_info?: {
    uses?: string[];
    folk_remedies?: string[];
    preparation?: string[];
    toxicity_warning?: string;
    contraindications?: string[];
    drug_interactions?: string[];
    disclaimer?: string;
    confusion_risk?: {
      confused_with?: string;
      distinguishing_features?: string;
    };
  };
  botanical_details?: {
    family?: string;
    native_range?: string;
    active_compounds?: string[];
    ecological_features?: string[];
    soil_ph?: string;
    ideal_temp?: string;
    pot_size?: string;
  };
  how_to_grow_steps?: { step: number; title: string; instruction: string }[];
  faqs?: { question: string; answer: string }[];
  monetization_tips?: string[];
  tags?: string[];
  endemic_spec?: {
    elevation_range_m?: string;
    distribution_provinces?: string[];
    conservation_note?: string;
  };
}

export interface ZhDiseaseOverlay {
  name?: string;
  imageAlt?: string;
  visualSigns?: string[];
  cause?: string;
  organicProtocol?: string[];
  recoveryTimeline?: { dayLabel: string; action: string }[];
  prevention?: string;
  safetyNote?: string;
  clarifyingQuestions?: string[];
}

export interface ZhRecipeOverlay {
  name?: string;
  imageAlt?: string;
  categoryLabel?: string;
  summary?: string;
  ingredients?: { name: string; unit: string }[];
  prepSteps?: string[];
  applicationTiming?: string;
  frequency?: string;
  warnings?: string;
}

export interface ZhClinicCaseOverlay {
  title?: string;
  description?: string;
  plant_name_hint?: string;
  symptoms?: string[];
  ai_instant_diagnosis?: string;
  created_at?: string;
  answers?: {
    id: string;
    author_name?: string;
    author_badge?: string;
    content?: string;
    created_at?: string;
  }[];
}

export interface ZhSwapOfferOverlay {
  location_name?: string;
  province_name?: string;
  plant_name?: string;
  item_type?: string;
  wanted_in_return?: string;
  description?: string;
  contact_note?: string;
  created_at?: string;
}

export interface ZhCalendarDataset {
  months?: Record<
    string,
    {
      title?: string;
      solar_term?: string;
      regions?: Record<
        string,
        {
          climate_tag?: string;
          climate_desc?: string;
          tasks?: string[];
          pest_alert?: string;
          pro_tip?: string;
        }
      >;
    }
  >;
  collections?: Record<
    string,
    {
      title?: string;
      subtitle?: string;
      description?: string;
      badge?: string;
      benefits?: string[];
      companion_planting_tip?: string;
    }
  >;
  monetizationCategories?: Record<
    string,
    {
      title?: string;
      tagline?: string;
      description?: string;
      badge?: string;
      subcategories?: Record<string, { title: string; description: string }>;
    }
  >;
  estatePillars?: Record<
    string,
    {
      title?: string;
      shortTitle?: string;
      description?: string;
    }
  >;
  ecosystemCategories?: Record<
    string,
    {
      label?: string;
      shortLabel?: string;
      heading?: string;
      description?: string;
      summary?: string;
      unit?: string;
    }
  >;
  nftAssetClasses?: Record<
    string,
    {
      name?: string;
      shortName?: string;
      certificateTitle?: string;
      mintButton?: string;
      mintButtonCompact?: string;
      mintButtonBanner?: string;
      mintButtonAction?: string;
      unclaimedDesc?: string;
      claimedDesc?: string;
      ownerRoleLabel?: string;
      studioTitle?: string;
      studioNameLabel?: string;
      studioDetailLabel?: string;
      studioSuccessTitle?: string;
      stages?: [string, string, string];
    }
  >;
  subcategories?: Record<
    string,
    {
      name?: string;
      description?: string;
    }
  >;
}

export interface ZhClinicDataset {
  diseases?: Record<string, ZhDiseaseOverlay>;
  recipes?: Record<string, ZhRecipeOverlay>;
  cases?: Record<string, ZhClinicCaseOverlay>;
  swapOffers?: Record<string, ZhSwapOfferOverlay>;
}

export interface ZhAgritechCompanyOverlay {
  tagline?: string;
  excerpt?: string;
  description?: string;
  category?: string;
  headquarters?: string;
  solutions?: string[];
  strengths?: string[];
  cooperationOpportunity?: string;
}

export interface ZhAgritechNewsOverlay {
  title?: string;
  excerpt?: string;
  tldr?: string;
  seo_title?: string;
  seo_description?: string;
  featured_image_alt?: string;
  featured_image_caption?: string;
  kpi_strip?: { label: string; value: string; change?: string; trend?: 'up' | 'down' | 'neutral' }[];
}

export interface ZhAgritechDataset {
  categories?: Record<string, { name?: string; description?: string; shortName?: string }>;
  companies?: Record<string, ZhAgritechCompanyOverlay>;
  news?: Record<string, ZhAgritechNewsOverlay>;
  newsBodies?: Record<string, AgritechNewsBodyLocale>;
}

export interface ZhStepOverlay {
  step: number;
  title: string;
  description: string;
  duration?: string;
  proTip?: string;
  caution?: string;
}

export interface ZhMonetizationArticleOverlay {
  title?: string;
  subtitle?: string;
  excerpt?: string;
  authorRole?: string;
  directAnswerSnippet?: string;
  deepContent?: string;
  steps?: ZhStepOverlay[];
  faqs?: { question: string; answer: string }[];
  keyMetrics?: { label: string; note: string }[];
  comparisonTable?: { headers: string[]; rows: string[][] };
  coverImageAlt?: string;
  coverImageCaption?: string;
  urbanSafetyNotice?: string;
}

export interface ZhBdsArticleOverlay {
  title?: string;
  subtitle?: string;
  excerpt?: string;
  authorRole?: string;
  executiveSummary?: string;
  deepAnalysis?: string;
  legalNote?: string;
  steps?: ZhStepOverlay[];
  faqs?: { question: string; answer: string }[];
  keyMetrics?: { label: string; note: string }[];
  comparisonTable?: { headers: string[]; rows: string[][] };
  coverImageAlt?: string;
  coverImageCaption?: string;
}

const cache = new Map<ZhDatasetName, unknown>();
const inflight = new Map<ZhDatasetName, Promise<unknown>>();

function emitLoaded(name: ZhDatasetName): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(ZH_CONTENT_LOADED_EVENT, { detail: { name } }));
  }
}

export function ensureZhDataset<T = unknown>(name: ZhDatasetName): Promise<T | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (detectPathnameLanguage(window.location.pathname) !== 'zh') {
    return Promise.resolve(null);
  }
  if (cache.has(name)) {
    return Promise.resolve(cache.get(name) as T);
  }
  const existing = inflight.get(name);
  if (existing) {
    return existing as Promise<T | null>;
  }
  const promise = fetch(`/i18n/zh/${name}.zh.json`)
    .then(async (res) => {
      if (!res.ok) return null;
      const data = await res.json();
      cache.set(name, data);
      emitLoaded(name);
      return data as T;
    })
    .catch(() => null)
    .finally(() => {
      inflight.delete(name);
    });
  inflight.set(name, promise);
  return promise;
}

export function ensureAllCoreZhDatasets(): void {
  if (typeof window === 'undefined') return;
  if (detectPathnameLanguage(window.location.pathname) !== 'zh') return;
  void ensureZhDataset('calendar');
  void ensureZhDataset('plants');
  void ensureZhDataset('clinic');
  void ensureZhDataset('agritech');
  void ensureZhDataset('monetization');
  void ensureZhDataset('bds');
}

export function getZhPlant(slugOrId?: string): ZhPlantOverlay | undefined {
  if (!slugOrId) return undefined;
  const ds = cache.get('plants') as Record<string, ZhPlantOverlay> | undefined;
  return ds?.[slugOrId];
}

export function getZhCalendarDataset(): ZhCalendarDataset | undefined {
  return cache.get('calendar') as ZhCalendarDataset | undefined;
}

export function getZhCollection(slug?: string): {
  title?: string;
  subtitle?: string;
  description?: string;
  badge?: string;
  benefits?: string[];
  companion_planting_tip?: string;
} | undefined {
  if (!slug) return undefined;
  return getZhCalendarDataset()?.collections?.[slug];
}

export function getZhMonetizationCategory(slug?: string): {
  title?: string;
  tagline?: string;
  description?: string;
  badge?: string;
  subcategories?: Record<string, { title: string; description: string }>;
} | undefined {
  if (!slug) return undefined;
  return getZhCalendarDataset()?.monetizationCategories?.[slug];
}

export function getZhEstatePillar(id?: string): {
  title?: string;
  shortTitle?: string;
  description?: string;
} | undefined {
  if (!id) return undefined;
  return getZhCalendarDataset()?.estatePillars?.[id];
}

export function getZhEcosystemCategory(id?: string) {
  if (!id) return undefined;
  return getZhCalendarDataset()?.ecosystemCategories?.[id];
}

export function getZhNftClass(id?: string) {
  if (!id) return undefined;
  return getZhCalendarDataset()?.nftAssetClasses?.[id];
}

export function getZhSubcategory(id?: string) {
  if (!id) return undefined;
  return getZhCalendarDataset()?.subcategories?.[id];
}

export function getZhDisease(key?: string): ZhDiseaseOverlay | undefined {
  if (!key) return undefined;
  const ds = cache.get('clinic') as ZhClinicDataset | undefined;
  return ds?.diseases?.[key];
}

export function getZhRecipe(id?: string): ZhRecipeOverlay | undefined {
  if (!id) return undefined;
  const ds = cache.get('clinic') as ZhClinicDataset | undefined;
  return ds?.recipes?.[id];
}

export function getZhClinicCase(id?: string): ZhClinicCaseOverlay | undefined {
  if (!id) return undefined;
  const ds = cache.get('clinic') as ZhClinicDataset | undefined;
  return ds?.cases?.[id];
}

export function getZhSwapOffer(id?: string): ZhSwapOfferOverlay | undefined {
  if (!id) return undefined;
  const ds = cache.get('clinic') as ZhClinicDataset | undefined;
  return ds?.swapOffers?.[id];
}

export function getZhAgritechCategory(
  id?: string,
): { name?: string; description?: string; shortName?: string } | undefined {
  if (!id) return undefined;
  const ds = cache.get('agritech') as ZhAgritechDataset | undefined;
  return ds?.categories?.[id];
}

export function getZhAgritechCompany(slug?: string): ZhAgritechCompanyOverlay | undefined {
  if (!slug) return undefined;
  const ds = cache.get('agritech') as ZhAgritechDataset | undefined;
  return ds?.companies?.[slug];
}

export function getZhAgritechNews(slug?: string): ZhAgritechNewsOverlay | undefined {
  if (!slug) return undefined;
  const ds = cache.get('agritech') as ZhAgritechDataset | undefined;
  return ds?.news?.[slug];
}

export function getZhAgritechNewsBody(slug?: string): AgritechNewsBodyLocale | undefined {
  if (!slug) return undefined;
  const ds = cache.get('agritech') as ZhAgritechDataset | undefined;
  return ds?.newsBodies?.[slug];
}

export function getZhMonetizationArticle(slug?: string): ZhMonetizationArticleOverlay | undefined {
  if (!slug) return undefined;
  const ds = cache.get('monetization') as Record<string, ZhMonetizationArticleOverlay> | undefined;
  return ds?.[slug];
}

export function getZhBdsArticle(slug?: string): ZhBdsArticleOverlay | undefined {
  if (!slug) return undefined;
  const ds = cache.get('bds') as Record<string, ZhBdsArticleOverlay> | undefined;
  return ds?.[slug];
}

// ---------- Shallow overlay helpers (override *En fields on copies when lang === 'zh') ----------
import type { PlantDiseaseEntry, OrganicRecipe } from '../features/clinic/types.ts';
import type { PlantCollection } from '../types/index.ts';
import type { MonthSeasonalData } from '../data/seasonalCalendar.ts';
import type { CategoryDefinition, ArticleFullContent } from '../data/monetization/types.ts';
import type { EstatePillar, EstateArticle } from '../data/multiUseEstate/types.ts';
import type { AgritechCategoryInfo, AgritechCompany } from '../types/agritech.ts';

export function overlayZhDisease(disease: PlantDiseaseEntry, lang: string): PlantDiseaseEntry {
  if (lang !== 'zh') return disease;
  const ov = getZhDisease(disease.id);
  if (!ov) return disease;
  return {
    ...disease,
    nameEn: ov.name || disease.nameEn,
    imageAltEn: ov.imageAlt || disease.imageAltEn,
    visualSignsEn: ov.visualSigns?.length ? ov.visualSigns : disease.visualSignsEn,
    causeEn: ov.cause || disease.causeEn,
    organicProtocolEn: ov.organicProtocol?.length ? ov.organicProtocol : disease.organicProtocolEn,
    recoveryTimeline:
      ov.recoveryTimeline?.length === disease.recoveryTimeline.length
        ? disease.recoveryTimeline.map((m, i) => ({
            ...m,
            dayLabelEn: ov.recoveryTimeline![i].dayLabel || m.dayLabelEn,
            actionEn: ov.recoveryTimeline![i].action || m.actionEn,
          }))
        : disease.recoveryTimeline,
    preventionEn: ov.prevention || disease.preventionEn,
    safetyNoteEn: ov.safetyNote || disease.safetyNoteEn,
    clarifyingQuestionsEn: ov.clarifyingQuestions?.length
      ? ov.clarifyingQuestions
      : disease.clarifyingQuestionsEn,
  };
}

export function overlayZhRecipe(recipe: OrganicRecipe, lang: string): OrganicRecipe {
  if (lang !== 'zh') return recipe;
  const ov = getZhRecipe(recipe.id);
  if (!ov) return recipe;
  return {
    ...recipe,
    nameEn: ov.name || recipe.nameEn,
    imageAltEn: ov.imageAlt || recipe.imageAltEn,
    categoryLabelEn: ov.categoryLabel || recipe.categoryLabelEn,
    summaryEn: ov.summary || recipe.summaryEn,
    ingredients:
      ov.ingredients?.length === recipe.ingredients.length
        ? recipe.ingredients.map((ing, i) => ({
            ...ing,
            nameEn: ov.ingredients![i].name || ing.nameEn,
            unitEn: ov.ingredients![i].unit || ing.unitEn,
          }))
        : recipe.ingredients,
    prepStepsEn: ov.prepSteps?.length ? ov.prepSteps : recipe.prepStepsEn,
    applicationTimingEn: ov.applicationTiming || recipe.applicationTimingEn,
    frequencyEn: ov.frequency || recipe.frequencyEn,
    warningsEn: ov.warnings || recipe.warningsEn,
  };
}

export function overlayZhCollection(col: PlantCollection, lang: string): PlantCollection {
  if (lang !== 'zh') return col;
  const ov = getZhCollection(col.slug);
  if (!ov) return col;
  return {
    ...col,
    title_en: ov.title || col.title_en,
    subtitle_en: ov.subtitle || col.subtitle_en,
    description_en: ov.description || col.description_en,
    badge_en: ov.badge || col.badge_en,
    benefits_en: ov.benefits?.length ? ov.benefits : col.benefits_en,
    companion_planting_tip_en: ov.companion_planting_tip || col.companion_planting_tip_en,
  };
}

export function overlayZhMonthData(month: MonthSeasonalData, lang: string): MonthSeasonalData {
  if (lang !== 'zh') return month;
  const ov = getZhCalendarDataset()?.months?.[String(month.month)];
  if (!ov) return month;
  const mergeRegion = (key: 'north' | 'central' | 'south') => {
    const r = month.regions[key];
    const rov = ov.regions?.[key];
    if (!rov) return r;
    return {
      ...r,
      climate_tag: rov.climate_tag || r.climate_tag,
      climate_desc: rov.climate_desc || r.climate_desc,
      tasks: rov.tasks?.length ? rov.tasks : r.tasks,
      pest_alert: rov.pest_alert || r.pest_alert,
      pro_tip: rov.pro_tip || r.pro_tip,
    };
  };
  return {
    ...month,
    title_en: ov.title || month.title_en,
    solar_term_en: ov.solar_term || month.solar_term_en,
    regions: {
      north: mergeRegion('north'),
      central: mergeRegion('central'),
      south: mergeRegion('south'),
    },
  };
}

export function overlayZhMonetizationCategory(
  cat: CategoryDefinition,
  lang: string,
): CategoryDefinition {
  if (lang !== 'zh') return cat;
  const ov = getZhMonetizationCategory(cat.slug);
  if (!ov) return cat;
  return {
    ...cat,
    titleEn: ov.title || cat.titleEn,
    taglineEn: ov.tagline || cat.taglineEn,
    descriptionEn: ov.description || cat.descriptionEn,
    badgeEn: ov.badge || cat.badgeEn,
    subcategories: cat.subcategories?.map((sub) => {
      const sov = ov.subcategories?.[sub.slug];
      if (!sov) return sub;
      return {
        ...sub,
        titleEn: sov.title || sub.titleEn,
        descriptionEn: sov.description || sub.descriptionEn,
      };
    }),
  };
}

export function overlayZhMonetizationArticle(
  article: ArticleFullContent,
  lang: string,
): ArticleFullContent {
  if (lang !== 'zh') return article;
  const ov = getZhMonetizationArticle(article.slug);
  if (!ov) return article;
  const origSteps = article.sopStepsEn?.length ? article.sopStepsEn : article.sopStepsVi;
  const mergedSteps =
    ov.steps?.length
      ? ov.steps.map((s, i) => ({
          step: s.step ?? origSteps?.[i]?.step ?? i + 1,
          title: s.title,
          description: s.description,
          duration: s.duration ?? origSteps?.[i]?.duration,
          proTip: s.proTip ?? origSteps?.[i]?.proTip,
          caution: s.caution ?? origSteps?.[i]?.caution,
        }))
      : article.sopStepsEn;
  const mergedMetrics =
    ov.keyMetrics?.length === article.scientificData.keyMetrics.length
      ? article.scientificData.keyMetrics.map((m, i) => ({
          ...m,
          labelEn: ov.keyMetrics![i].label || m.labelEn,
          noteEn: ov.keyMetrics![i].note || m.noteEn,
        }))
      : article.scientificData.keyMetrics;
  const mergedTable =
    ov.comparisonTable && article.scientificData.comparisonTable
      ? {
          ...article.scientificData.comparisonTable,
          headersEn: ov.comparisonTable.headers?.length
            ? ov.comparisonTable.headers
            : article.scientificData.comparisonTable.headersEn,
          rowsEn: ov.comparisonTable.rows?.length
            ? ov.comparisonTable.rows
            : article.scientificData.comparisonTable.rowsEn,
        }
      : article.scientificData.comparisonTable;

  return {
    ...article,
    titleEn: ov.title || article.titleEn,
    subtitleEn: ov.subtitle || article.subtitleEn,
    excerptEn: ov.excerpt || article.excerptEn,
    authorRoleEn: ov.authorRole || article.authorRoleEn,
    directAnswerSnippetEn: ov.directAnswerSnippet || article.directAnswerSnippetEn,
    deepContentEn: ov.deepContent || article.deepContentEn,
    sopStepsEn: mergedSteps,
    faqsEn: ov.faqs?.length ? ov.faqs : article.faqsEn,
    coverImageAltEn: ov.coverImageAlt || article.coverImageAltEn,
    coverImageCaptionEn: ov.coverImageCaption || article.coverImageCaptionEn,
    urbanSafetyNoticeEn: ov.urbanSafetyNotice || article.urbanSafetyNoticeEn,
    scientificData: {
      ...article.scientificData,
      keyMetrics: mergedMetrics,
      comparisonTable: mergedTable,
    },
  };
}

export function overlayZhEstatePillar(pillar: EstatePillar, lang: string): EstatePillar {
  if (lang !== 'zh') return pillar;
  const ov = getZhEstatePillar(pillar.id);
  if (!ov) return pillar;
  return {
    ...pillar,
    titleEn: ov.title || pillar.titleEn,
    shortTitleEn: ov.shortTitle || pillar.shortTitleEn,
    descriptionEn: ov.description || pillar.descriptionEn,
  };
}

export function overlayZhBdsArticle(article: EstateArticle, lang: string): EstateArticle {
  if (lang !== 'zh') return article;
  const ov = getZhBdsArticle(article.slug);
  if (!ov) return article;
  const origSteps = article.stepsEn?.length ? article.stepsEn : article.stepsVi;
  const mergedSteps =
    ov.steps?.length
      ? ov.steps.map((s, i) => ({
          step: s.step ?? origSteps?.[i]?.step ?? i + 1,
          title: s.title,
          description: s.description,
          duration: s.duration ?? origSteps?.[i]?.duration,
          proTip: s.proTip ?? origSteps?.[i]?.proTip,
          caution: s.caution ?? origSteps?.[i]?.caution,
        }))
      : article.stepsEn;
  const mergedMetrics =
    ov.keyMetrics?.length === article.keyMetrics.length
      ? article.keyMetrics.map((m, i) => ({
          ...m,
          labelEn: ov.keyMetrics![i].label || m.labelEn,
          noteEn: ov.keyMetrics![i].note || m.noteEn,
        }))
      : article.keyMetrics;
  const mergedTable =
    ov.comparisonTable && article.comparisonTable
      ? {
          ...article.comparisonTable,
          headersEn: ov.comparisonTable.headers?.length
            ? ov.comparisonTable.headers
            : article.comparisonTable.headersEn,
          rowsEn: ov.comparisonTable.rows?.length
            ? ov.comparisonTable.rows
            : article.comparisonTable.rowsEn,
        }
      : article.comparisonTable;

  return {
    ...article,
    titleEn: ov.title || article.titleEn,
    subtitleEn: ov.subtitle || article.subtitleEn,
    excerptEn: ov.excerpt || article.excerptEn,
    authorRoleEn: ov.authorRole || article.authorRoleEn,
    executiveSummaryEn: ov.executiveSummary || article.executiveSummaryEn,
    deepAnalysisEn: ov.deepAnalysis || article.deepAnalysisEn,
    legalNoteEn: ov.legalNote || article.legalNoteEn,
    stepsEn: mergedSteps,
    faqsEn: ov.faqs?.length ? ov.faqs : article.faqsEn,
    keyMetrics: mergedMetrics,
    comparisonTable: mergedTable,
    coverImageAltEn: ov.coverImageAlt || article.coverImageAltEn,
    coverImageCaptionEn: ov.coverImageCaption || article.coverImageCaptionEn,
  };
}

export function overlayZhAgritechCategory(
  cat: AgritechCategoryInfo,
  lang: string,
): AgritechCategoryInfo {
  if (lang !== 'zh') return cat;
  const ov = getZhAgritechCategory(cat.id);
  if (!ov) return cat;
  return {
    ...cat,
    nameEn: ov.name || cat.nameEn,
    shortNameEn: ov.shortName || cat.shortNameEn,
    descriptionEn: ov.description || cat.descriptionEn,
  };
}

export function overlayZhAgritechCompany(
  company: AgritechCompany,
  lang: string,
): AgritechCompany {
  if (lang !== 'zh') return company;
  const ov = getZhAgritechCompany(company.slug);
  if (!ov) return company;
  return {
    ...company,
    taglineEn: ov.tagline || company.taglineEn,
    excerptEn: ov.excerpt || company.excerptEn,
    descriptionEn: ov.description || company.descriptionEn,
    categoryEn: ov.category || company.categoryEn,
    headquartersEn: ov.headquarters || company.headquartersEn,
    solutionsEn: ov.solutions?.length ? ov.solutions : company.solutionsEn,
    strengthsEn: ov.strengths?.length ? ov.strengths : company.strengthsEn,
    cooperationOpportunityEn: ov.cooperationOpportunity || company.cooperationOpportunityEn,
  };
}
