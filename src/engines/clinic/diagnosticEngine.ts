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
import { scoreVisualFitForDisease } from './leafVisionAnalyzer.ts';
import { tx } from '../../utils/localeUtils.ts';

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
      entry.id === 'underwatering_wilting' ||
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
      entry.id === 'scale_insects'
    ) {
      return 1;
    }
  }
  if (space === 'balcony') {
    if (
      entry.id === 'mealybug' ||
      entry.id === 'powdery_mildew' ||
      entry.id === 'aphids' ||
      entry.id === 'whiteflies' ||
      entry.id === 'sooty_mold'
    ) {
      return 0.7;
    }
  }
  if (space === 'garden') {
    if (
      entry.id === 'snails_slugs' ||
      entry.id === 'caterpillars' ||
      entry.id === 'fruit_flies' ||
      entry.id === 'damping_off' ||
      entry.id === 'bacterial_wilt'
    ) {
      return 1;
    }
  }
  return 0;
}

export const CLINIC_SYMPTOMS: ClinicSymptomOption[] = [
  {
    id: 'white_cotton',
    labelVi: 'Bông sáp trắng ở nách lá/thân',
    labelEn: 'White cottony wax on stems/axils',
    category: 'pest',
  },
  {
    id: 'white_powder',
    labelVi: 'Phấn trắng / mốc trắng mặt lá',
    labelEn: 'Powdery white flour on leaves',
    category: 'fungal',
  },
  {
    id: 'brown_spots_halo',
    labelVi: 'Đốm nâu/đen có quầng vàng',
    labelEn: 'Brown/black spots with yellow halo',
    category: 'fungal',
  },
  {
    id: 'rust_pustules',
    labelVi: 'Mụn bụi màu cam/nâu dưới lá',
    labelEn: 'Rusty orange pustules underneath',
    category: 'fungal',
  },
  {
    id: 'stippled_yellow',
    labelVi: 'Chấm vàng li ti / tơ nhện mỏng',
    labelEn: 'Fine yellow stippling / silk webbing',
    category: 'pest',
  },
  {
    id: 'curled_shoot',
    labelVi: 'Xoăn đọt non / lá mới biến dạng',
    labelEn: 'Curled shoots / deformed young leaves',
    category: 'pest',
  },
  {
    id: 'wilted_wet',
    labelVi: 'Lá héo rũ dù đất vẫn ẩm',
    labelEn: 'Wilted foliage despite wet soil',
    category: 'fungal',
  },
  {
    id: 'stem_black_rot',
    labelVi: 'Thối đen gốc / cổ rễ mềm nhũn',
    labelEn: 'Blackened mushy stem collar / roots',
    category: 'fungal',
  },
  {
    id: 'yellow_lower_leaves',
    labelVi: 'Vàng rụng hàng loạt lá già tầng dưới',
    labelEn: 'Lower older leaves yellowing & dropping',
    category: 'nutrient',
  },
  {
    id: 'green_veins_yellow_leaf',
    labelVi: 'Vàng phiến lá nhưng gân vẫn xanh',
    labelEn: 'Yellow leaf blade with green veins',
    category: 'nutrient',
  },
  {
    id: 'leaf_scorch_margin',
    labelVi: 'Cháy mép lá hoặc đầu lá khô giòn',
    labelEn: 'Scorched leaf margins or burnt tips',
    category: 'environmental',
  },
  {
    id: 'sticky_ants',
    labelVi: 'Lá dính mật ngọt, kiến bu / muội đen',
    labelEn: 'Sticky honeydew, ants or black soot',
    category: 'pest',
  },
  {
    id: 'leaf_tunnels',
    labelVi: 'Đường hầm trắng ngoằn ngoèo trên lá',
    labelEn: 'Winding white tunnels inside leaf',
    category: 'pest',
  },
  {
    id: 'chewed_holes',
    labelVi: 'Lá bị cắn thủng lỗ / khuyết mép',
    labelEn: 'Chewed ragged holes or missing edges',
    category: 'pest',
  },
  {
    id: 'blossom_end_rot',
    labelVi: 'Thối đen vùng đáy (đít) quả non',
    labelEn: 'Dark leathery rot at fruit bottom',
    category: 'nutrient',
  },
  {
    id: 'flower_drop',
    labelVi: 'Rụng hoa, rụng nụ hoặc quả non',
    labelEn: 'Premature flower, bud, or fruit drop',
    category: 'pest',
  },
  {
    id: 'fine_webbing',
    labelVi: 'Mạng tơ siêu mịn ở nách lá / mặt dưới lá',
    labelEn: 'Fine gossamer silk webbing on leaf axils',
    category: 'pest',
  },
  {
    id: 'silvery_scars',
    labelVi: 'Vết sẹo bạc bóng / xám đồng trên lá non',
    labelEn: 'Silvery-bronze scarred streaks on young leaves',
    category: 'pest',
  },
  {
    id: 'small_bugs',
    labelVi: 'Thấy rầy, rệp, bọ nhỏ di chuyển / bay khi rung lá',
    labelEn: 'Tiny bugs, aphids, or whiteflies flying when shaken',
    category: 'pest',
  },
  {
    id: 'yellow_spots',
    labelVi: 'Đốm vàng loang lổ / khảm loang xanh-vàng',
    labelEn: 'Mottled yellow spots or mosaic pattern',
    category: 'bacterial_viral',
  },
  {
    id: 'crusty_bumps',
    labelVi: 'Vảy cứng nâu / mụn sần bám chặt trên thân cành',
    labelEn: 'Hard brown scaly bumps stuck on stems/branches',
    category: 'pest',
  },
  {
    id: 'fruit_rot_puncture',
    labelVi: 'Vết châm nhỏ trên quả, bên trong thối / có dòi',
    labelEn: 'Tiny puncture stings on fruit with internal rot',
    category: 'pest',
  },
  {
    id: 'black_soot',
    labelVi: 'Lớp muội đen như bồ hóng phủ trên mặt lá',
    labelEn: 'Black sooty dust coating upper leaf surfaces',
    category: 'fungal',
  },
  {
    id: 'bleached_patches',
    labelVi: 'Mảng bạc trắng / cháy khô mặt lá hướng nắng',
    labelEn: 'Bleached white-tan sun-facing patches on leaves',
    category: 'environmental',
  },
  {
    id: 'leggy_weak',
    labelVi: 'Thân vươn dài yếu ớt, đốt lá thưa, lá nhỏ nhạt',
    labelEn: 'Leggy stretched weak stems with sparse pale leaves',
    category: 'environmental',
  },
];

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

interface ScoredDisease {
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

function scoreDiseaseEntry(entry: PlantDiseaseEntry, input: ClinicDiagnosticInput): ScoredDisease {
  let matchedSignals = 0;
  const matchedClues: string[] = [];
  const negatedClues: string[] = [];

  // 1. Symptom ID overlap (Overlap Coefficient to eliminate length bias)
  const symptomSet = new Set(input.symptomIds);
  let symMatches = 0;
  for (const sym of entry.symptomIds) {
    if (symptomSet.has(sym)) {
      symMatches++;
      matchedSignals++;
      matchedClues.push(`symptom:${sym}`);
    }
  }
  const symDenom = Math.max(1, Math.min(input.symptomIds.length || 1, entry.symptomIds.length || 1));
  const symScore = input.symptomIds.length > 0 ? clamp01(symMatches / symDenom) : 0;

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
    negationPenalty;

  const ruleScore = round3(clamp01(rawRuleScore));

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

export function runRuleBasedDiagnosis(input: ClinicDiagnosticInput): ExtendedDiagnosisResult {
  const isEn = input.lang !== 'vi';
  const { pack, ranked } = buildClinicEvidencePack(input);

  const top = ranked[0];
  const runnerUps = ranked.slice(1, 3).filter((item) => item.totalScore >= 0.14);

  // Calibrate confidence honestly based on normalized signal strength
  const isLowConfidence = pack.signalStrength === 'low';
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
    vi: 'Chẩn đoán sơ bộ tham khảo do thông tin đầu vào còn ít (hãy chọn thêm bộ phận bệnh, triệu chứng hoặc tải ảnh lá để tăng độ chính xác). ',
    en: 'Preliminary low-signal reference estimate (add a leaf photo, affected plant part, or detailed symptom description for sharper accuracy). ',
    zh: '由于输入信息较少，此为初步参考估计（请添加叶片照片、受影响部位或详细症状描述以提高准确度）。',
  });

  return {
    disease_id: primaryEntry.id,
    disease_name: isEn ? `${primaryEntry.nameEn}` : `${primaryEntry.nameVi}`,
    scientific_name: primaryEntry.scientificName,
    category: primaryEntry.category,
    confidence: rawConfidence,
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
      vi: `Kết quả tham khảo từ Thuật toán Nông học ${PLANT_DISEASES.length} bệnh + Phân tích sắc độ lá cục bộ (100% hữu cơ chuẩn H15). Để xác thực sâu hơn trên ảnh thực tế, hãy chọn chế độ AI Thị Giác Cộng Đồng hoặc gắn Gemini/OpenAI Key cá nhân.`,
      en: `Reference estimate from our ${PLANT_DISEASES.length}-Disorder Agronomic Engine + local leaf color telemetry (100% H15 Organic). For deeper visual verification on your photos, switch to Community Vision AI or connect your personal Gemini/OpenAI key.`,
      zh: `本结果为 ${PLANT_DISEASES.length} 种病害农艺引擎与本地叶片色彩分析的参考评估（100% H15 有机）。如需深度图像核验，请切换至社区视觉 AI 或绑定个人 Gemini/OpenAI 密钥。`,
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

export function answerFollowUpOffline(
  question: string,
  diagnosis: ExtendedDiagnosisResult,
  lang: 'vi' | 'en' | 'zh'
): string {
  const isEn = lang !== 'vi';
  const qNorm = normalizeVietnamese(question);
  const diseaseEntry = PLANT_DISEASES.find((d) => d.id === diagnosis.disease_id);
  const linkedRecipes = ORGANIC_RECIPES.filter((r) =>
    (diagnosis.recommended_recipe_ids || []).includes(r.id)
  );

  // 1. Replacement / Neem oil alternative
  if (
    qNorm.includes('thay the') ||
    qNorm.includes('thay bang') ||
    qNorm.includes('khong co neem') ||
    qNorm.includes('khong co dau neem') ||
    qNorm.includes('chua co dau neem') ||
    qNorm.includes('chua co neem') ||
    qNorm.includes('alternative') ||
    qNorm.includes('substitute') ||
    qNorm.includes('without neem')
  ) {
    if (isEn) {
      return `If you don't have Neem oil on hand for ${diagnosis.disease_name}, you can substitute: (1) Garlic-Chili-Ginger macerated spray (50ml/1L water + 1.5ml bio soap) for insects, or (2) Potassium/Castile soap (10ml/1L soft water) to strip soft pests/soot, or (3) Baking soda bio-spray (5g/1L + 3ml cooking oil) for fungal surface spots. Open the "Encyclopedia & H15 Recipes" tab to calculate exact ml for your sprayer size.`;
    }
    return `Nếu chưa có sẵn Dầu Neem để xử lý "${diagnosis.disease_name}", bạn có thể thay thế an toàn theo chuẩn H15 bằng: (1) Dịch Tỏi - Ớt - Gừng (50ml/1L nước + 1.5ml xà phòng sinh học) nếu trị sâu rệp; (2) Xà phòng Kali/Castile (10ml/1L nước mềm) rửa rệp mềm và bồ hóng; hoặc (3) Baking soda (5g + 3ml dầu ăn + 1L nước) nếu trị nấm phấn trắng/đốm lá. Bạn có thể bấm vào mục Công thức pha chế để máy tính tự chia liều chính xác theo dung tích bình xịt.`;
  }

  // 2. Flowering / fruiting / edible safety & PHI
  if (
    qNorm.includes('an duoc') ||
    qNorm.includes('thu hoach') ||
    qNorm.includes('dang ra hoa') ||
    qNorm.includes('dau qua') ||
    qNorm.includes('edible') ||
    qNorm.includes('harvest') ||
    qNorm.includes('flower') ||
    qNorm.includes('safe to eat')
  ) {
    const phiDays = linkedRecipes.length > 0 ? Math.max(...linkedRecipes.map((r) => r.phiDays)) : 1;
    const safety = diagnosis.safety_note || (diseaseEntry ? (isEn ? diseaseEntry.safetyNoteEn : diseaseEntry.safetyNoteVi) : '');
    if (isEn) {
      return `Safety & Harvest Interval (PHI): All recommended treatments here are 100% organic (H15). Wait at least ${phiDays} day(s) after spraying and rinse produce thoroughly before eating. During active flowering, spray only in late afternoon after bees finish foraging and avoid spraying directly inside open blossoms. ${safety}`;
    }
    return `An toàn thu hoạch & ra hoa: Toàn bộ phác đồ đều dùng chế phẩm sinh học chuẩn H15 không hóa chất độc. Thời gian cách ly thu hoạch tối thiểu là ${phiDays} ngày (với Xà phòng Kali chỉ cần rửa sạch nước lã). Nếu cây đang nở hoa rộ, chỉ phun vào chiều mát sau 17:30 khi ong đã về tổ và tránh xịt thẳng vào nhụy hoa đang mở. ${safety}`;
  }

  // 3. Watering / fertilizing during treatment
  if (
    qNorm.includes('tuoi nuoc') ||
    qNorm.includes('bon phan') ||
    qNorm.includes('watering') ||
    qNorm.includes('fertiliz')
  ) {
    const isRootOrOverwater =
      diagnosis.disease_id === 'root_rot' ||
      diagnosis.disease_id === 'damping_off' ||
      diagnosis.disease_id === 'stem_blight_collar_rot' ||
      diagnosis.disease_id === 'fertilizer_burn';
    if (isEn) {
      return isRootOrOverwater
        ? `For ${diagnosis.disease_name}, STOP all fertilizers immediately until fresh shoots recover (14–21 days). Pause watering until the top 2–3cm of soil dries out, elevate the pot base for drainage, and only water in the morning.`
        : `While treating ${diagnosis.disease_name}, water strictly at the soil base in the early morning (avoid wetting leaves at dusk). Hold off high-nitrogen fertilizers so soft new growth does not attract more pests/fungi; mild vermicompost can resume once recovery starts.`;
    }
    return isRootOrOverwater
      ? `Với ca "${diagnosis.disease_name}", bạn cần NGƯNG BÓN PHÂN hoàn toàn trong 14–21 ngày cho đến khi rễ hồi phục bật chồi mới. Chỉ tưới lại khi chọc ngón tay sâu 2–3cm thấy đất đã ráo và kê đáy chậu cao thoáng.`
      : `Trong thời gian điều trị "${diagnosis.disease_name}", chỉ tưới nước vào gốc vào buổi sáng sớm (tránh làm ướt lá chiều tối). Tạm dừng bón phân giàu đạm để tránh kích ra đọt non mềm dễ thu hút sâu nấm; có thể bổ sung nhẹ trùn quế sau 7–10 ngày khi bệnh đã khựng.`;
  }

  // 4. Contagious / quarantine / pruning
  if (
    qNorm.includes('lay lan') ||
    qNorm.includes('cach ly') ||
    qNorm.includes('cat bo') ||
    qNorm.includes('spread') ||
    qNorm.includes('contagious') ||
    qNorm.includes('prune')
  ) {
    if (isEn) {
      return diagnosis.contagious
        ? `Yes, ${diagnosis.disease_name} can spread to nearby pots via wind, water splash, or ants. Move this container at least 1–2 meters away from healthy plants, prune heavily damaged tissue into a sealed bag, and sanitize shears with 70% alcohol.`
        : `${diagnosis.disease_name} is non-contagious (environmental or physiological imbalance), so you do not need to quarantine it from neighbors—focus on fixing light, watering rhythm, or soil pH as outlined in the protocol.`;
    }
    return diagnosis.contagious
      ? `Có nguy cơ lây lan: "${diagnosis.disease_name}" lây qua gió, nước bắn hoặc kiến. Bạn nên tách chậu ra cách các cây khỏe 1–2m, cắt bỏ lá bệnh nặng cho vào túi kín và lau kéo bằng cồn 70° trước khi cắt cây khác.`
      : `"${diagnosis.disease_name}" là rối loạn sinh lý/dinh dưỡng/môi trường KHÔNG lây sang chậu bên cạnh. Bạn không cần cách ly, chỉ cần điều chỉnh đúng ánh sáng, lịch tưới hoặc dinh dưỡng theo phác đồ.`;
  }

  // 5. Default structured guidance grounded in active diagnosis
  const nextStep = diagnosis.organic_prescription[0] || diagnosis.prevention;
  const clarifying = (diagnosis.clarifying_questions || [])[0];
  if (isEn) {
    return `Regarding "${diagnosis.disease_name}" (${diagnosis.confidence}% confidence): Priority #1 right now is: ${nextStep} Also monitor the 14-day recovery timeline. ${clarifying ? `Quick check to confirm: ${clarifying}` : ''} (Tip: Add a free Gemini API key in "Setup Key" for open-ended multimodal image Q&A.)`;
  }
  return `Với chẩn đoán "${diagnosis.disease_name}" (độ khớp ${diagnosis.confidence}%), bước ưu tiên số 1 ngay hôm nay là: ${nextStep} Theo dõi tiếp lộ trình 14 ngày để đánh giá chồi non mới. ${clarifying ? `Câu hỏi đối chiếu nhanh: ${clarifying}` : ''} (Mẹo: Gắn Gemini API Key miễn phí ở nút Cài Key nếu bạn muốn Bác Sĩ AI phân tích sâu từng chi tiết ảnh chụp.)`;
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
