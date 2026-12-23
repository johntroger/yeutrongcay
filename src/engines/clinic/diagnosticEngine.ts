import { PLANT_DISEASES } from '../../data/plantDiseases.ts';
import { ORGANIC_RECIPES } from '../../data/organicRecipes.ts';
import type { Plant } from '../../types/index.ts';
import type {
  AffectedPart,
  ClinicDiagnosticInput,
  ClinicEvidenceCandidate,
  ClinicEvidencePack,
  ClinicSymptomOption,
  DifferentialDiagnosis,
  DosageCalculationResult,
  ExtendedDiagnosisResult,
  GrowingSpace,
  PlantDiseaseEntry,
  SunlightLevel,
  WateringHabit,
} from '../../features/clinic/types.ts';
import { SYMPTOMS } from '../../features/clinic/symptomCatalog.ts';
import { scoreVisualFitForDisease } from './leafVisionAnalyzer.ts';
import { tx } from '../../utils/localeUtils.ts';
import { overlayZhDisease, overlayZhRecipe } from '../../services/zhContentService.ts';

export function normalizeVietnamese(str: string): string {
  if (!str) return '';
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .trim();
}

const NEGATION_TOKENS = new Set([
  'khong',
  'chua',
  'chang',
  'het',
  'no',
  'not',
  'without',
  'never',
  'none',
]);

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Check if normalized keyword matches on token boundaries and whether it is negated
 * by a preceding negation marker within 3 tokens (e.g., "khong co kien", "not yellow").
 */
export function matchKeywordWithNegation(
  normText: string,
  kwNorm: string
): 'positive' | 'negated' | 'none' {
  if (!normText || !kwNorm || kwNorm.length < 2) return 'none';
  const pattern = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(kwNorm)}(?:$|[^a-z0-9])`, 'g');
  let match: RegExpExecArray | null;
  let foundPositive = false;
  let foundNegated = false;

  while ((match = pattern.exec(normText)) !== null) {
    const startIdx = match.index;
    const prefix = normText.slice(Math.max(0, startIdx - 32), startIdx).trim();
    const prevTokens = prefix.split(/[^a-z0-9]+/).filter(Boolean).slice(-3);
    const isNegated = prevTokens.some((tok) => NEGATION_TOKENS.has(tok));
    if (isNegated) {
      foundNegated = true;
    } else {
      foundPositive = true;
    }
  }

  if (foundPositive) return 'positive';
  if (foundNegated) return 'negated';
  return 'none';
}

function getSpaceRiskBoost(entry: PlantDiseaseEntry, space?: GrowingSpace): number {
  if (!space || space === 'unknown') return 0;
  if (space === 'rooftop') {
    if (
      entry.id === 'spider_mites' ||
      entry.id === 'sunburn_heat_stress' ||
      entry.id === 'thrips' ||
      entry.id === 'underwatering' ||
      entry.id === 'calcium_blossom_end_rot'
    ) {
      return 1;
    }
  }
  if (space === 'indoor') {
    if (
      entry.id === 'low_light_etiolation' ||
      entry.id === 'root_rot' ||
      entry.id === 'fungus_gnats' ||
      entry.id === 'mealybug' ||
      entry.id === 'scale_insect'
    ) {
      return 1;
    }
  }
  if (space === 'balcony') {
    if (
      entry.id === 'mealybug' ||
      entry.id === 'powdery_mildew' ||
      entry.id === 'aphids' ||
      entry.id === 'whitefly' ||
      entry.id === 'sooty_mold'
    ) {
      return 0.7;
    }
  }
  if (space === 'garden') {
    if (
      entry.id === 'slugs_snails' ||
      entry.id === 'caterpillars' ||
      entry.id === 'fruit_fly' ||
      entry.id === 'damping_off' ||
      entry.id === 'bacterial_wilt'
    ) {
      return 1;
    }
  }
  return 0;
}

export const CLINIC_SYMPTOMS: ClinicSymptomOption[] = SYMPTOMS.map(({ id, label, category }) => ({
  id,
  labelVi: label.vi,
  labelEn: label.en,
  category,
}));

export const AFFECTED_PARTS_OPTIONS: Array<{
  id: AffectedPart;
  labelVi: string;
  labelEn: string;
}> = [
  { id: 'new_shoot', labelVi: 'Đọt non / Ngọn', labelEn: 'New Shoots' },
  { id: 'leaf_upper', labelVi: 'Mặt trên lá', labelEn: 'Upper Leaf' },
  { id: 'leaf_lower', labelVi: 'Mặt dưới lá', labelEn: 'Leaf Underside' },
  { id: 'stem_branch', labelVi: 'Thân & Cành', labelEn: 'Stems & Branches' },
  { id: 'root_soil', labelVi: 'Gốc rễ & Đất', labelEn: 'Roots & Soil' },
  { id: 'flower_fruit', labelVi: 'Hoa & Quả non', labelEn: 'Flowers & Fruit' },
];

export const WATERING_OPTIONS: Array<{
  id: WateringHabit;
  labelVi: string;
  labelEn: string;
}> = [
  { id: 'daily_heavy', labelVi: 'Tưới đẫm mỗi ngày', labelEn: 'Heavy daily' },
  { id: 'moderate', labelVi: 'Vừa phải (khi mặt đất khô)', labelEn: 'Moderate (when dry)' },
  { id: 'dry', labelVi: 'Ít tưới / hay bị khô', labelEn: 'Infrequent / dry' },
  { id: 'unknown', labelVi: 'Chưa rõ', labelEn: 'Unsure' },
];

export const SUNLIGHT_OPTIONS: Array<{
  id: SunlightLevel;
  labelVi: string;
  labelEn: string;
}> = [
  { id: 'harsh_sun', labelVi: 'Nắng gắt trưa/chiều', labelEn: 'Intense afternoon sun' },
  { id: 'moderate', labelVi: 'Nắng sáng vừa (3–5h)', labelEn: 'Morning / moderate sun' },
  { id: 'low_light', labelVi: 'Ít nắng / trong nhà', labelEn: 'Low light / indoor' },
  { id: 'unknown', labelVi: 'Chưa rõ', labelEn: 'Unsure' },
];

export const SPACE_OPTIONS: Array<{
  id: 'balcony' | 'rooftop' | 'indoor' | 'garden' | 'unknown';
  labelVi: string;
  labelEn: string;
}> = [
  { id: 'balcony', labelVi: 'Ban công chung cư', labelEn: 'Apartment Balcony' },
  { id: 'rooftop', labelVi: 'Sân thượng', labelEn: 'Rooftop' },
  { id: 'indoor', labelVi: 'Trong nhà / Cửa sổ', labelEn: 'Indoor / Window' },
  { id: 'garden', labelVi: 'Sân vườn mặt đất', labelEn: 'Ground Garden' },
];

export type MatchLevel = 'strong' | 'likely' | 'unclear';

export interface ScoredDisease {
  entry: PlantDiseaseEntry;
  totalScore: number; // normalized 0..1
  ruleScore: number; // normalized 0..1
  visualScore: number; // normalized 0..1
  matchedSignals: number;
  matchedClues: string[];
  negatedClues: string[];
}

function round3(val: number): number {
  return Math.round(val * 1000) / 1000;
}

function clamp01(val: number): number {
  return Math.max(0, Math.min(1, val));
}

function computeFusionWeights(
  input: ClinicDiagnosticInput,
  hasTextOrSymptomSignal: boolean
): { rule: number; visual: number } {
  const va = input.visualAnalysis;
  if (!va || !va.isLikelyPlant) {
    return { rule: 1.0, visual: 0.0 };
  }
  if (!hasTextOrSymptomSignal) {
    return va.qualityScore < 0.55 ? { rule: 0.4, visual: 0.6 } : { rule: 0.25, visual: 0.75 };
  }
  if (va.isBlurry || va.isTooDark || va.isOverexposed) {
    return { rule: 0.78, visual: 0.22 };
  }
  return { rule: 0.65, visual: 0.35 };
}

const SYMPTOM_WEIGHT: Record<string, number> = Object.fromEntries(
  CLINIC_SYMPTOMS.map(({ id }) => {
    const count = PLANT_DISEASES.filter((d) => d.symptomIds.includes(id)).length;
    return [id, 1 / Math.sqrt(Math.max(1, count))];
  })
);
const sumWeight = (ids: string[]): number => ids.reduce((sum, id) => sum + (SYMPTOM_WEIGHT[id] ?? 0.5), 0) || 1;

/** Vàng lá greening chỉ có trên họ cam chanh, nên biết là cây khác thì loại hẳn */
const CITRUS = /\b(cam|quyt|chanh|buoi|quat|tac|hanh|orange|mandarin|tangerine|lemon|lime|pomelo|grapefruit|kumquat|calamondin|citrus)|[柑橘橙柠檬柚桔]/;

function scoreDiseaseEntry(entry: PlantDiseaseEntry, input: ClinicDiagnosticInput): ScoredDisease {
  let matchedSignals = 0;
  const matchedClues: string[] = [];
  const negatedClues: string[] = [];

  // 1. Dấu hiệu đã chọn: dấu hiệu càng riêng của ít bệnh thì càng nặng ký
  const symptomSet = new Set(input.symptomIds);
  const matched = entry.symptomIds.filter((sym) => symptomSet.has(sym));
  matchedSignals += matched.length;
  matchedClues.push(...matched.map((sym) => `symptom:${sym}`));
  const matchedWeight = sumWeight(matched);
  const symScore = matched.length
    ? clamp01(0.75 * (matchedWeight / sumWeight(input.symptomIds)) + 0.25 * (matchedWeight / sumWeight(entry.symptomIds)))
    : 0;

  // Dấu hiệu người dùng trả lời "không thấy": trừ điểm bệnh cần dấu hiệu đó
  const absent = entry.symptomIds.filter((sym) => input.absentSymptomIds?.includes(sym));
  negatedClues.push(...absent.map((sym) => `not:${sym}`));
  const absentPenalty = 0.3 * (sumWeight(absent) / sumWeight(entry.symptomIds));

  // 2. Affected part overlap (Overlap Coefficient)
  const partSet = new Set(input.affectedParts);
  let partMatches = 0;
  for (const part of entry.affectedParts) {
    if (partSet.has(part)) {
      partMatches++;
      matchedSignals++;
      matchedClues.push(`part:${part}`);
    }
  }
  const partDenom = Math.max(1, Math.min(input.affectedParts.length || 1, entry.affectedParts.length || 1));
  const partScore = input.affectedParts.length > 0 ? clamp01(partMatches / partDenom) : 0;

  // 3. Free-text keyword matching with Vietnamese/English negation & token boundaries
  const combinedRaw = [
    input.plantName || '',
    input.description || '',
    ...(input.customSymptoms || []),
  ]
    .join(' ')
    .trim();

  let kwScore = 0;
  let hostScore = 0;
  let negationPenalty = 0;
  const fullNorm = normalizeVietnamese(combinedRaw);

  if (fullNorm.length > 0) {
    let kwPositive = 0;
    let kwNegated = 0;
    const seenKwNorm = new Set<string>();

    for (const kw of entry.keywords) {
      const kwNorm = normalizeVietnamese(kw);
      if (kwNorm.length < 2 || seenKwNorm.has(kwNorm)) continue;
      seenKwNorm.add(kwNorm);

      const status = matchKeywordWithNegation(fullNorm, kwNorm);
      if (status === 'positive') {
        kwPositive++;
        if (matchedClues.length < 10) matchedClues.push(`kw:${kw}`);
      } else if (status === 'negated') {
        kwNegated++;
        if (negatedClues.length < 6) negatedClues.push(`not:${kw}`);
      }
    }

    if (kwPositive > 0) {
      kwScore = clamp01(kwPositive / 3); // 3 distinct keyword hits saturate keyword component
      matchedSignals += kwPositive;
    }
    if (kwNegated > 0) {
      negationPenalty = Math.min(0.22, kwNegated * 0.08);
    }

    // 4. Host plant match
    const plantNorm = normalizeVietnamese(input.plantName || '');
    if (plantNorm.length >= 2) {
      const hasHostMatch = entry.commonHosts.some((host) => {
        const hostNorm = normalizeVietnamese(host);
        return plantNorm.includes(hostNorm) || hostNorm.includes(plantNorm);
      });
      if (hasHostMatch) {
        hostScore = 1;
        matchedClues.push(`host:${input.plantName}`);
      }
    }
  }

  // 5. Environmental alignment (watering + sunlight + growingSpace + region)
  let envHits = 0;
  let envSlots = 0;
  if (input.wateringHabit && input.wateringHabit !== 'unknown') {
    envSlots++;
    if (entry.riskEnvironment.watering?.includes(input.wateringHabit)) {
      envHits++;
      matchedSignals++;
      matchedClues.push(`watering:${input.wateringHabit}`);
    }
  }
  if (input.sunlightLevel && input.sunlightLevel !== 'unknown') {
    envSlots++;
    if (entry.riskEnvironment.sunlight?.includes(input.sunlightLevel)) {
      envHits++;
      matchedSignals++;
      matchedClues.push(`sunlight:${input.sunlightLevel}`);
    }
  }
  if (input.growingSpace && input.growingSpace !== 'unknown') {
    envSlots++;
    const spBoost = getSpaceRiskBoost(entry, input.growingSpace);
    if (spBoost > 0) {
      envHits += spBoost;
      matchedSignals++;
      matchedClues.push(`space:${input.growingSpace}`);
    }
  }
  const regionTinyBoost = entry.riskEnvironment.regions?.includes(input.region) ? 0.02 : 0;
  const envScore = envSlots > 0 ? clamp01(envHits / envSlots) : 0;

  // 6. Pathognomonic disambiguation bonuses (only when not negated)
  let pathognomonicBonus = 0;
  const checkCue = (cues: string[], bonus: number) => {
    for (const cue of cues) {
      if (matchKeywordWithNegation(fullNorm, cue) === 'positive') {
        pathognomonicBonus = Math.max(pathognomonicBonus, bonus);
        break;
      }
    }
  };
  if (entry.id === 'iron_magnesium_chlorosis') checkCue(['gan xanh', 'green vein'], 0.16);
  if (entry.id === 'calcium_blossom_end_rot') checkCue(['dit qua', 'day qua', 'blossom end'], 0.18);
  if (entry.id === 'sunburn_heat_stress') checkCue(['chay nang', 'sunburn', 'bac trang'], 0.14);
  if (entry.id === 'fertilizer_burn') checkCue(['xot phan', 'bon phan', 'fertilizer burn'], 0.16);
  if (entry.id === 'spider_mites') checkCue(['nhen do', 'to nhen', 'spider mite'], 0.16);
  if (entry.id === 'powdery_mildew') checkCue(['phan trang', 'powdery'], 0.15);
  if (entry.id === 'mealybug') checkCue(['rep sap', 'mealybug'], 0.15);

  const rawRuleScore =
    0.42 * symScore +
    0.16 * partScore +
    0.20 * kwScore +
    0.08 * hostScore +
    0.14 * envScore +
    regionTinyBoost +
    pathognomonicBonus -
    negationPenalty -
    absentPenalty;

  const plant = normalizeVietnamese(input.plantName || '');
  const wrongHost = entry.id === 'citrus_greening' && plant.length >= 2 && !CITRUS.test(`${plant} ${input.plantName}`);
  const ruleScore = round3(clamp01(rawRuleScore) * (wrongHost ? 0 : 1));

  // 7. Layer 2: Canvas Leaf Visual Fit (0..1)
  const visualFit = scoreVisualFitForDisease(entry.id, entry.category, input.visualAnalysis);
  if (visualFit.matchedVisualClues.length > 0) {
    matchedClues.push(...visualFit.matchedVisualClues);
    if (visualFit.score >= 0.25) {
      matchedSignals++;
    }
  }

  return {
    entry,
    totalScore: ruleScore,
    ruleScore,
    visualScore: visualFit.score,
    matchedSignals,
    matchedClues,
    negatedClues,
  };
}

/**
 * Build structured Evidence Pack (Top 5 candidates + fusion weights + conflict detection)
 * used both for free reference diagnosis and Grounded BYOK / Cloudflare Vision AI.
 */
export function buildClinicEvidencePack(input: ClinicDiagnosticInput): {
  pack: ClinicEvidencePack;
  ranked: ScoredDisease[];
} {
  const hasTextOrSymptomSignal =
    input.symptomIds.length > 0 ||
    input.affectedParts.length > 0 ||
    Boolean(input.description && input.description.trim().length > 2) ||
    Boolean(input.plantName && input.plantName.trim().length > 1);

  const weights = computeFusionWeights(input, hasTextOrSymptomSignal);
  const scored = PLANT_DISEASES.map((entry) => scoreDiseaseEntry(entry, input));

  // Identify Top 2 from Rule layer and Top 2 from Visual layer for consensus & conflict detection
  const topRuleIds = [...scored]
    .sort((a, b) => b.ruleScore - a.ruleScore)
    .slice(0, 2)
    .filter((x) => x.ruleScore >= 0.22)
    .map((x) => x.entry.id);

  const topVisualSorted = [...scored]
    .sort((a, b) => b.visualScore - a.visualScore)
    .filter((x) => x.visualScore >= 0.28);
  const topVisualIds = topVisualSorted.slice(0, 2).map((x) => x.entry.id);

  // Adaptive Late Fusion + Consensus Bonus (+0.08)
  for (const item of scored) {
    const consensusBonus =
      weights.visual > 0 &&
      topRuleIds.includes(item.entry.id) &&
      topVisualIds.includes(item.entry.id)
        ? 0.08
        : 0;
    item.totalScore = round3(
      clamp01(weights.rule * item.ruleScore + weights.visual * item.visualScore + consensusBonus)
    );
  }

  scored.sort((a, b) => b.totalScore - a.totalScore);

  // Detect signal conflict when Rule top #1 and Visual top #1 strongly disagree across categories
  const topRule = [...scored].sort((a, b) => b.ruleScore - a.ruleScore)[0];
  const topVisual = topVisualSorted[0];
  let signalConflict = false;
  let conflictReasonVi: string | undefined;
  let conflictReasonEn: string | undefined;

  if (
    topRule &&
    topVisual &&
    topRule.ruleScore >= 0.35 &&
    topVisual.visualScore >= 0.42 &&
    topRule.visualScore < topVisual.visualScore - 0.15 &&
    topRule.entry.id !== topVisual.entry.id &&
    topRule.entry.category !== topVisual.entry.category
  ) {
    signalConflict = true;
    conflictReasonVi = `Triệu chứng bạn mô tả nghiêng về "${topRule.entry.nameVi}", nhưng sắc độ ảnh lá lại có dấu hiệu gần với "${topVisual.entry.nameVi}". Cây có thể bị đồng nhiễm hoặc góc chụp chưa rõ vết bệnh chính.`;
    conflictReasonEn = `Described symptoms point toward "${topRule.entry.nameEn}", while leaf color telemetry aligns closer to "${topVisual.entry.nameEn}". Consider co-infection or inspect the leaf underside.`;
  }

  const topScore = scored[0]?.totalScore ?? 0;
  const signalStrength: 'low' | 'medium' | 'high' =
    topScore >= 0.55 && (scored[0]?.matchedSignals ?? 0) >= 2
      ? 'high'
      : topScore >= 0.25 && (scored[0]?.matchedSignals ?? 0) >= 1
      ? 'medium'
      : 'low';

  const candidates: ClinicEvidenceCandidate[] = scored.slice(0, 5).map((item) => ({
    diseaseId: item.entry.id,
    nameVi: item.entry.nameVi,
    nameEn: item.entry.nameEn,
    scientificName: item.entry.scientificName,
    category: item.entry.category,
    totalScore: item.totalScore,
    ruleScore: item.ruleScore,
    visualScore: item.visualScore,
    matchedClues: item.matchedClues.slice(0, 8),
    negatedClues: item.negatedClues.slice(0, 4),
    recommendedRecipeIds: item.entry.recommendedRecipeIds,
  }));

  const pack: ClinicEvidencePack = {
    generatedAt: new Date().toISOString(),
    signalStrength,
    signalConflict,
    conflictReasonVi,
    conflictReasonEn,
    fusionWeights: weights,
    visualAnalysis: input.visualAnalysis,
    candidates,
    allowedRecipeIds: ORGANIC_RECIPES.map((r) => r.id),
    vietnamUrbanContext: {
      region: input.region,
      growingSpace: input.growingSpace || 'unknown',
      sunlight: input.sunlightLevel || 'unknown',
      watering: input.wateringHabit || 'unknown',
      plantHint: input.plantName || '',
    },
  };

  return { pack, ranked: scored };
}

/**
 * Map a Vision LLM output back to a canonical disease entry in PLANT_DISEASES
 * so H15 recipe links and encyclopedia links stay accurately synchronized.
 */
export function resolveDiseaseFromAIOutput(
  matchedDiseaseId?: string,
  diseaseName?: string,
  scientificName?: string
): PlantDiseaseEntry | undefined {
  if (matchedDiseaseId && matchedDiseaseId !== 'other') {
    const exact = PLANT_DISEASES.find((d) => d.id === matchedDiseaseId);
    if (exact) return exact;
  }

  const nameNorm = normalizeVietnamese(diseaseName || '');
  const sciNorm = normalizeVietnamese(scientificName || '');

  if (sciNorm.length >= 4) {
    const bySci = PLANT_DISEASES.find((d) => {
      const dSci = normalizeVietnamese(d.scientificName);
      return dSci.includes(sciNorm) || sciNorm.includes(dSci.split('/')[0].trim());
    });
    if (bySci) return bySci;
  }

  if (nameNorm.length >= 3) {
    const byName = PLANT_DISEASES.find((d) => {
      const vi = normalizeVietnamese(d.nameVi);
      const en = normalizeVietnamese(d.nameEn);
      return (
        vi === nameNorm ||
        en === nameNorm ||
        nameNorm.includes(vi) ||
        vi.includes(nameNorm) ||
        nameNorm.includes(en) ||
        en.includes(nameNorm)
      );
    });
    if (byName) return byName;
  }

  return undefined;
}

/**
 * Mức khớp nói bằng lời thay cho phần trăm, vì điểm số của bộ luật không phải xác suất.
 * strong: nhiều dấu hiệu riêng cùng trỏ về một bệnh và bỏ xa bệnh thứ hai.
 */
export function getMatchLevel(ranked: ScoredDisease[]): MatchLevel {
  const [top, second] = ranked;
  if (!top) return 'unclear';
  const symptoms = top.matchedClues.filter((c) => c.startsWith('symptom:')).length;
  const words = top.matchedClues.filter((c) => c.startsWith('kw:')).length;
  if (symptoms + words === 0) return 'unclear';
  const gap = top.totalScore - (second?.totalScore ?? 0);
  const complete = symptoms >= 2 || symptoms === top.entry.symptomIds.length || (symptoms >= 1 && words >= 1);
  if (complete && top.totalScore >= 0.34 && gap >= 0.12) return 'strong';
  if (top.totalScore >= 0.22 && gap >= 0.05) return 'likely';
  return 'unclear';
}

/**
 * Khám bằng thuật toán: chấm điểm mọi bệnh theo dấu hiệu, cách chăm và màu lá trong ảnh.
 * Dấu hiệu mắt thấy được ưu tiên: ảnh không lật được kết quả đã khớp nhiều dấu hiệu,
 * còn khi hai bên chỉ về hai bệnh khác nhau thì coi như chưa đủ căn cứ.
 */
export function runClinicAlgorithm(input: ClinicDiagnosticInput): { ranked: ScoredDisease[]; level: MatchLevel; conflict: boolean } {
  const fused = buildClinicEvidencePack(input);
  if (!input.visualAnalysis?.isLikelyPlant) return { ranked: fused.ranked, level: getMatchLevel(fused.ranked), conflict: false };
  const rules = buildClinicEvidencePack({ ...input, visualAnalysis: undefined }).ranked;
  const level = getMatchLevel(rules);
  if (fused.ranked[0]?.entry.id === rules[0]?.entry.id) return { ranked: fused.ranked, level, conflict: fused.pack.signalConflict };
  if (level === 'strong') return { ranked: rules, level, conflict: true };
  return { ranked: fused.ranked, level: 'unclear', conflict: level === 'likely' };
}

/** Chọn dấu hiệu chưa hỏi giúp tách các bệnh đang dẫn đầu rõ nhất. null khi không còn gì đáng hỏi */
export function pickNextQuestion(ranked: ScoredDisease[], input: ClinicDiagnosticInput, skipped: string[] = []): string | null {
  const best = ranked[0]?.totalScore ?? 0;
  if (best <= 0) return null;
  const rivals = ranked.slice(0, 6).filter((r) => r.totalScore >= best * 0.45);
  if (rivals.length < 2) return null;
  const total = rivals.reduce((sum, r) => sum + r.totalScore, 0);
  const known = new Set([...input.symptomIds, ...(input.absentSymptomIds ?? []), ...skipped]);
  let pick: string | null = null;
  let bestGain = 0;
  for (const { id } of CLINIC_SYMPTOMS) {
    if (known.has(id)) continue;
    const share = rivals.filter((r) => r.entry.symptomIds.includes(id)).reduce((sum, r) => sum + r.totalScore, 0) / total;
    const gain = share * (1 - share) * SYMPTOM_WEIGHT[id];
    if (gain > bestGain) {
      bestGain = gain;
      pick = id;
    }
  }
  return pick;
}

export function runRuleBasedDiagnosis(input: ClinicDiagnosticInput): ExtendedDiagnosisResult {
  const isEn = input.lang !== 'vi';
  const { pack, ranked } = buildClinicEvidencePack(input);

  const top = ranked[0];
  const runnerUps = ranked.slice(1, 3).filter((item) => item.totalScore >= 0.14);

  // Calibrate confidence honestly based on normalized signal strength
  const matchLevel = getMatchLevel(ranked);
  const isLowConfidence = pack.signalStrength === 'low' || matchLevel === 'unclear';
  const rawConfidence = isLowConfidence
    ? Math.max(42, Math.min(54, 40 + Math.round(top.totalScore * 55)))
    : Math.min(92, 54 + Math.round(top.totalScore * 42));

  const primaryEntry = top.entry;

  const differentialDiagnoses: DifferentialDiagnosis[] = runnerUps.map((candidate) => {
    const ratio = top.totalScore > 0 ? candidate.totalScore / top.totalScore : 0.4;
    const altLikelihood = Math.max(
      15,
      Math.min(rawConfidence - 6, Math.round(rawConfidence * ratio * 0.85))
    );
    const distinguishTip = isEn
      ? candidate.entry.visualSignsEn[0] || candidate.entry.causeEn
      : candidate.entry.visualSignsVi[0] || candidate.entry.causeVi;
    return {
      diseaseId: candidate.entry.id,
      diseaseName: isEn ? candidate.entry.nameEn : candidate.entry.nameVi,
      scientificName: candidate.entry.scientificName,
      likelihood: altLikelihood,
      distinguishTip,
    };
  });

  const baseCause = isEn ? primaryEntry.causeEn : primaryEntry.causeVi;
  const lowConfidencePrefix = tx({
    vi: 'Chưa đủ dấu hiệu để kết luận. ',
    en: 'Not enough signs to be sure yet. ',
    zh: '症状信息不足，尚不能下结论。',
  });

  return {
    disease_id: primaryEntry.id,
    disease_name: isEn ? `${primaryEntry.nameEn}` : `${primaryEntry.nameVi}`,
    scientific_name: primaryEntry.scientificName,
    category: primaryEntry.category,
    confidence: rawConfidence,
    match_level: matchLevel,
    low_confidence_warning: isLowConfidence,
    severity: primaryEntry.severity,
    contagious: primaryEntry.contagious,
    symptoms_identified: isEn ? primaryEntry.visualSignsEn : primaryEntry.visualSignsVi,
    primary_cause: isLowConfidence ? `${lowConfidencePrefix}${baseCause}` : baseCause,
    differential_diagnoses: differentialDiagnoses,
    organic_prescription: isEn ? primaryEntry.organicProtocolEn : primaryEntry.organicProtocolVi,
    recovery_timeline: primaryEntry.recoveryTimeline.map((m) => ({
      day: isEn ? m.dayLabelEn : m.dayLabelVi,
      action: isEn ? m.actionEn : m.actionVi,
    })),
    recommended_recipe_ids: primaryEntry.recommendedRecipeIds,
    clarifying_questions: isEn
      ? primaryEntry.clarifyingQuestionsEn
      : primaryEntry.clarifyingQuestionsVi,
    safety_note: isEn ? primaryEntry.safetyNoteEn : primaryEntry.safetyNoteVi,
    prevention: isEn ? primaryEntry.preventionEn : primaryEntry.preventionVi,
    scan_mode: 'standard',
    evidence_pack: pack,
    signal_conflict: pack.signalConflict,
    disclaimer: tx({
      vi: 'Đây là gợi ý dựa trên dấu hiệu bạn chọn, không thay cho người có chuyên môn xem cây tận nơi.',
      en: 'This is a suggestion based on the signs you picked. It does not replace an expert looking at the plant.',
      zh: '这是根据您选择的症状给出的建议，不能代替专业人员现场查看。',
    }),
  };
}

function roundCleanAmount(val: number): number {
  if (val < 1) return Math.round(val * 100) / 100;
  if (val < 10) return Math.round(val * 10) / 10;
  return Math.round(val * 2) / 2;
}

export function calculateOrganicDosage(
  recipeId: string,
  volumeLiters: number
): DosageCalculationResult | null {
  const recipe = ORGANIC_RECIPES.find((r) => r.id === recipeId);
  if (!recipe) return null;

  const safeVolume = Number.isFinite(volumeLiters)
    ? Math.max(0.25, Math.min(50, volumeLiters))
    : 1;

  return {
    recipe,
    volumeLiters: Math.round(safeVolume * 100) / 100,
    ingredients: recipe.ingredients.map((ing) => ({
      nameVi: ing.nameVi,
      nameEn: ing.nameEn,
      totalAmount: roundCleanAmount(ing.amountPerLiter * safeVolume),
      unitVi: ing.unitVi,
      unitEn: ing.unitEn,
    })),
  };
}

const WATER_STRESS_IDS = ['root_rot', 'damping_off', 'stem_blight_collar_rot', 'bacterial_wilt', 'fungus_gnats', 'edema_blisters'];

/** Trả lời có sẵn khi không dùng AI. Chỉ lấy ý từ hồ sơ bệnh, không tự nghĩ thêm cách chữa. */
export function answerFollowUpOffline(
  question: string,
  diagnosis: ExtendedDiagnosisResult,
  lang: 'vi' | 'en' | 'zh'
): string {
  const say = (vi: string, en: string, zh: string) => (lang === 'vi' ? vi : lang === 'zh' ? zh : en);
  const q = normalizeVietnamese(question);
  const has = (...words: string[]) => words.some((w) => q.includes(w));
  const raw = PLANT_DISEASES.find((d) => d.id === diagnosis.disease_id);
  const entry = raw && overlayZhDisease(raw, lang);
  const pick = (vi?: string, en?: string) => (lang === 'vi' ? vi : en) || '';
  const name = entry ? pick(entry.nameVi, entry.nameEn) : diagnosis.disease_name;
  const recipes = ORGANIC_RECIPES.filter((r) => (diagnosis.recommended_recipe_ids || []).includes(r.id)).map((r) =>
    overlayZhRecipe(r, lang)
  );
  const recipeNames = recipes.map((r) => pick(r.nameVi, r.nameEn)).join(say(', ', ', ', '、'));
  const safety = entry ? pick(entry.safetyNoteVi, entry.safetyNoteEn) : diagnosis.safety_note || '';
  const firstStep = entry ? pick(entry.organicProtocolVi[0], entry.organicProtocolEn[0]) : diagnosis.organic_prescription[0] || '';

  if (has('thay the', 'thay bang', 'khong co', 'chua co', 'alternative', 'substitute', 'without', 'instead', '替代', '没有', '代替')) {
    if (recipes.length === 0) {
      return say(
        `Với ${name}, không cần thuốc phun nào. Việc có tác dụng là: ${firstStep}`,
        `${name} does not need any spray. What helps is: ${firstStep}`,
        `${name}不需要喷药。真正有用的是：${firstStep}`
      );
    }
    return recipes.length === 1
      ? say(
          `Với ${name}, trong kho công thức chỉ có ${recipeNames} là phù hợp. Nếu chưa có, bạn cứ làm trước phần không cần thuốc: ${firstStep}`,
          `For ${name}, ${recipeNames} is the only recipe here that fits. If you do not have it yet, start with the step that needs no spray: ${firstStep}`,
          `针对${name}，配方库中只有${recipeNames}适用。暂时没有也可以先做不需要用药的步骤：${firstStep}`
        )
      : say(
          `Với ${name}, bạn có thể chọn một trong các loại sau tùy thứ đang có: ${recipeNames}. Không trộn chung các loại trong một lần phun. Nếu chưa có loại nào, hãy làm trước: ${firstStep}`,
          `For ${name}, use whichever of these you have: ${recipeNames}. Do not mix them in one spray. If you have none, start with: ${firstStep}`,
          `针对${name}，可任选手边有的一种：${recipeNames}。不要混在一起喷。都没有的话，先做：${firstStep}`
        );
  }

  if (has('an duoc', 'thu hoach', 'ra hoa', 'dau qua', 'edible', 'harvest', 'flower', 'safe to eat', '采收', '能吃', '开花')) {
    const days = recipes.length > 0 ? Math.max(...recipes.map((r) => r.phiDays)) : 0;
    return (
      (days > 0
        ? say(
            `Sau khi phun, chờ ít nhất ${days} ngày rồi rửa sạch trước khi ăn. Nếu nhãn sản phẩm ghi thời gian dài hơn thì theo nhãn. `,
            `After spraying, wait at least ${days} day(s) and wash well before eating. If the product label gives a longer time, follow the label. `,
            `喷施后至少等待 ${days} 天，洗净再食用。产品标签要求更长时间时，以标签为准。`
          )
        : say(
            'Hướng xử lý này không dùng thuốc phun nên không có thời gian chờ thu hoạch. ',
            'This approach uses no spray, so there is no waiting time before harvest. ',
            '此处理方法不喷药，因此没有采收等待期。'
          )) +
      say(
        'Khi cây đang nở hoa, chỉ phun lúc chiều muộn và tránh phun vào hoa để không hại ong. ',
        'While the plant is in bloom, spray only in the late afternoon and keep it off the flowers to protect bees. ',
        '开花期只在傍晚喷施，并避开花朵，以免伤害蜜蜂。'
      ) +
      safety
    ).trim();
  }

  if (has('tuoi', 'bon phan', 'water', 'fertiliz', 'feed', '浇水', '施肥')) {
    if (diagnosis.disease_id === 'underwatering') {
      return say(
        `Tưới chậm nhiều lần cho đến khi nước chảy ra đáy chậu. Chờ cây tươi lại hẳn rồi mới bón phân.`,
        `Water slowly in several passes until it drains from the pot. Wait until the plant has fully recovered before feeding.`,
        `分多次缓慢浇水，直到盆底流出水。待植株完全恢复后再施肥。`
      );
    }
    if (diagnosis.category === 'nutrient') {
      return say(`Với ${name}, việc bón gì và bón ra sao nằm ở bước này: ${firstStep}`, `For ${name}, what to feed and how is in this step: ${firstStep}`, `针对${name}，施什么、怎么施请看这一步：${firstStep}`);
    }
    return WATER_STRESS_IDS.includes(diagnosis.disease_id || '')
      ? say(
          `Với ${name}, chỉ tưới khi chọc ngón tay sâu 2 đến 3cm thấy đất đã khô, và đổ bỏ nước đọng ở đĩa lót. Ngưng bón phân cho đến khi cây ra lá mới.`,
          `For ${name}, water only when the soil is dry 2 to 3cm down, and empty the saucer. Hold off feeding until new leaves appear.`,
          `针对${name}，手指探入 2 至 3 厘米感觉干燥后再浇水，并倒掉托盘积水。长出新叶之前停止施肥。`
        )
      : say(
          `Tưới vào gốc buổi sáng khi mặt đất đã khô, tránh để lá ướt qua đêm. Tạm ngưng phân nhiều đạm cho đến khi cây ổn lại.`,
          `Water at the base in the morning once the surface is dry, and keep leaves dry overnight. Pause high-nitrogen feed until the plant settles.`,
          `表土干后早晨浇根部，避免叶片过夜潮湿。植株稳定前暂停高氮肥。`
        );
  }

  if (has('lay', 'cach ly', 'cat bo', 'spread', 'contagious', 'prune', 'isolate', '传染', '隔离', '修剪')) {
    return diagnosis.contagious
      ? say(
          `${name} có thể lan sang cây khác. Hãy để chậu này cách xa các cây khỏe, bỏ phần bệnh nặng vào túi kín và lau kéo bằng cồn 70 độ trước khi cắt cây khác.`,
          `${name} can spread to other plants. Keep this pot away from healthy ones, bag the badly affected parts, and wipe your shears with 70% alcohol before cutting another plant.`,
          `${name}可能传到其他植株。请将此盆远离健康植株，病重部分装袋丢弃，剪刀用 70% 酒精擦拭后再剪其他植株。`
        )
      : say(
          `${name} không lây sang cây khác nên không cần cách ly. Việc cần làm là: ${firstStep}`,
          `${name} does not spread, so there is no need to isolate the plant. What matters is: ${firstStep}`,
          `${name}不会传染，无需隔离。关键是：${firstStep}`
        );
  }

  return say(
    `Câu này nằm ngoài phần trả lời có sẵn. Phần này chỉ trả lời được về thuốc thay thế, tưới và bón phân, lây lan, thời gian chờ thu hoạch. Việc nên làm trước với ${name} là: ${firstStep} Bạn có thể gửi câu hỏi lên mục Hỏi cộng đồng, hoặc thêm khóa API của riêng bạn để hỏi tự do.`,
    `This is outside the built-in answers, which only cover substitutes, watering and feeding, spread, and harvest waiting time. The first thing to do for ${name} is: ${firstStep} You can post the question in Ask the community, or add your own API key to ask anything.`,
    `这个问题超出内置回答范围。内置回答只涵盖替代药剂、浇水施肥、传染和采收等待期。针对${name}，应先做：${firstStep}您可以在“社区问答”提问，或添加自己的 API 密钥自由提问。`
  );
}

export function findRelatedEncyclopediaPlants(
  plantHint: string,
  plants: Plant[],
  limit: number = 3
): Plant[] {
  const cleaned = plantHint.trim();
  if (!cleaned || plants.length === 0) return [];
  const qNorm = normalizeVietnamese(cleaned).replace(/^(cay|la|qua|trai|hoa|giong)\s+/, '').trim();
  if (!qNorm) return [];

  const scored = plants
    .map((p) => {
      const nameNorm = normalizeVietnamese(p.common_name);
      const enNorm = normalizeVietnamese(p.common_name_en || '');
      const sciNorm = normalizeVietnamese(p.scientific_name);
      const aliasesNorm = (p.aliases || []).map((a) => normalizeVietnamese(a));

      let score = 0;
      if (nameNorm === qNorm || enNorm === qNorm) score += 100;
      else if (nameNorm.includes(qNorm) || qNorm.includes(nameNorm)) score += 60;
      else if (enNorm && (enNorm.includes(qNorm) || qNorm.includes(enNorm))) score += 50;

      if (sciNorm.includes(qNorm)) score += 30;
      if (aliasesNorm.some((a) => a.includes(qNorm) || qNorm.includes(a))) score += 25;
      return { plant: p, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((item) => item.plant);
}
