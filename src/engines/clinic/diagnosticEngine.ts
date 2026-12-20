import { PLANT_DISEASES } from '../../data/plantDiseases.ts';
import { ORGANIC_RECIPES } from '../../data/organicRecipes.ts';
import type { Plant } from '../../types/index.ts';
import type {
  AffectedPart,
  ClinicDiagnosticInput,
  ClinicSymptomOption,
  DifferentialDiagnosis,
  DosageCalculationResult,
  ExtendedDiagnosisResult,
  PlantDiseaseEntry,
  SunlightLevel,
  WateringHabit,
} from '../../features/clinic/types.ts';
import { tx } from '../../utils/localeUtils.ts';

function normalizeVietnamese(str: string): string {
  if (!str) return '';
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .trim();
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
  score: number;
  matchedSignals: number;
}

function scoreDiseaseEntry(entry: PlantDiseaseEntry, input: ClinicDiagnosticInput): ScoredDisease {
  let score = 0;
  let matchedSignals = 0;

  // 1. Symptom ID overlap (+28 per exact symptom match)
  const symptomSet = new Set(input.symptomIds);
  for (const sym of entry.symptomIds) {
    if (symptomSet.has(sym)) {
      score += 28;
      matchedSignals++;
    }
  }

  // 2. Affected part overlap (+14 per match)
  const partSet = new Set(input.affectedParts);
  for (const part of entry.affectedParts) {
    if (partSet.has(part)) {
      score += 14;
      matchedSignals++;
    }
  }

  // 3. Free-text keyword matching across description, plantName, customSymptoms
  const combinedRaw = [
    input.plantName || '',
    input.description || '',
    ...(input.customSymptoms || []),
  ]
    .join(' ')
    .trim();

  if (combinedRaw.length > 0) {
    const rawLower = combinedRaw.toLowerCase();
    const normText = normalizeVietnamese(combinedRaw);
    let kwMatches = 0;

    for (const kw of entry.keywords) {
      const kwNorm = normalizeVietnamese(kw);
      if (rawLower.includes(kw.toLowerCase()) || (kwNorm.length >= 3 && normText.includes(kwNorm))) {
        kwMatches++;
      }
    }

    if (kwMatches > 0) {
      // Cap keyword contribution so verbose descriptions don't overpower explicit symptoms
      const kwPoints = Math.min(kwMatches * 14, 56);
      score += kwPoints;
      matchedSignals += kwMatches;
    }

    // 4. Host plant match (+10)
    const plantNorm = normalizeVietnamese(input.plantName || '');
    if (plantNorm.length >= 2) {
      const hasHostMatch = entry.commonHosts.some((host) => {
        const hostNorm = normalizeVietnamese(host);
        return plantNorm.includes(hostNorm) || hostNorm.includes(plantNorm);
      });
      if (hasHostMatch) {
        score += 10;
      }
    }
  }

  // 5. Environmental alignment
  if (
    input.wateringHabit &&
    input.wateringHabit !== 'unknown' &&
    entry.riskEnvironment.watering?.includes(input.wateringHabit)
  ) {
    score += 10;
    matchedSignals++;
  }
  if (
    input.sunlightLevel &&
    input.sunlightLevel !== 'unknown' &&
    entry.riskEnvironment.sunlight?.includes(input.sunlightLevel)
  ) {
    score += 10;
    matchedSignals++;
  }
  if (entry.riskEnvironment.regions?.includes(input.region)) {
    score += 2;
  }

  // Extra disambiguation bonuses for strongly distinctive clues
  const fullNorm = normalizeVietnamese(`${input.plantName || ''} ${input.description || ''}`);
  if (entry.id === 'iron_magnesium_chlorosis' && (fullNorm.includes('gan xanh') || fullNorm.includes('green vein'))) {
    score += 22;
  }
  if (entry.id === 'calcium_blossom_end_rot' && (fullNorm.includes('dit qua') || fullNorm.includes('day qua') || fullNorm.includes('blossom end'))) {
    score += 26;
  }
  if (entry.id === 'sunburn_heat_stress' && (fullNorm.includes('chay nang') || fullNorm.includes('sunburn') || fullNorm.includes('bac trang'))) {
    score += 20;
  }
  if (entry.id === 'fertilizer_burn' && (fullNorm.includes('xot phan') || fullNorm.includes('bon phan') || fullNorm.includes('fertilizer burn'))) {
    score += 24;
  }
  if (entry.id === 'spider_mites' && (fullNorm.includes('nhen do') || fullNorm.includes('to nhen') || fullNorm.includes('spider mite'))) {
    score += 22;
  }
  if (entry.id === 'powdery_mildew' && (fullNorm.includes('phan trang') || fullNorm.includes('powdery'))) {
    score += 20;
  }
  if (entry.id === 'mealybug' && (fullNorm.includes('rep sap') || fullNorm.includes('mealybug'))) {
    score += 20;
  }

  return { entry, score, matchedSignals };
}

export function runRuleBasedDiagnosis(input: ClinicDiagnosticInput): ExtendedDiagnosisResult {
  const isEn = input.lang !== 'vi';
  const scored = PLANT_DISEASES.map((entry) => scoreDiseaseEntry(entry, input)).sort(
    (a, b) => b.score - a.score
  );

  const top = scored[0];
  const runnerUps = scored.slice(1, 3).filter((item) => item.score > 12);

  // Calibrate confidence honestly based on actual signal strength
  const isLowConfidence = top.score < 22 || top.matchedSignals === 0;
  const rawConfidence = isLowConfidence
    ? Math.max(42, Math.min(54, 40 + Math.round(top.score * 0.5)))
    : Math.min(92, 56 + Math.round(top.score * 0.35));

  const primaryEntry = top.entry;

  const differentialDiagnoses: DifferentialDiagnosis[] = runnerUps.map((candidate) => {
    const ratio = top.score > 0 ? candidate.score / top.score : 0.4;
    const altLikelihood = Math.max(15, Math.min(rawConfidence - 6, Math.round(rawConfidence * ratio * 0.85)));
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
  const lowConfidencePrefix = tx({ vi: "Chẩn đoán sơ bộ do thông tin đầu vào còn ít (hãy chọn thêm bộ phận bệnh, triệu chứng hoặc tải ảnh lá để tăng độ chính xác). ", en: "Preliminary low-signal estimate (add a leaf photo, affected plant part, or detailed symptom description for sharper accuracy). ", zh: "初步低信号估计（添加叶子照片、受影响的植物部位或详细的症状描述以获得更高准确度）。" });

  return {
    disease_id: primaryEntry.id,
    disease_name: isEn
      ? `${primaryEntry.nameEn}`
      : `${primaryEntry.nameVi}`,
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
    disclaimer: tx({ vi: "Chẩn đoán từ Động cơ Nông học 32 bệnh tích hợp sẵn (100% hữu cơ chuẩn H15). Với ca phức tạp, bạn có thể gắn Gemini API Key miễn phí để AI soi trực tiếp tế bào ảnh lá hoặc hỏi thêm Hội Quán.", en: "Built-in 32-Disorder Agronomic Engine (100% H15 Organic). For complex or ambiguous leaf photos, connect a free Gemini API key or post to the Community Clinic.", zh: "内置 32 种病害农艺引擎（100% H15 有机）。对于复杂或模糊的叶片照片，请连接免费的 Gemini API 密钥或发布到社区诊所。" }),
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
