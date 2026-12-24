import { authFetch, authPostJson } from './authFetch.ts';
import { PLANT_DISEASES } from '../data/plantDiseases.ts';
import type {
  AffectedPart,
  ClinicCloudflareQuota,
  ClinicDiagnosisProvider,
  ClinicEvidencePack,
  ClinicFollowUpMessage,
  ClinicRegion,
  ClinicScanMode,
  DifferentialDiagnosis,
  ExtendedDiagnosisResult,
  GrowingSpace,
  SunlightLevel,
  WateringHabit,
} from '../features/clinic/types.ts';
import {
  answerFollowUpOffline,
  resolveDiseaseFromAIOutput,
  runRuleBasedDiagnosis,
} from '../engines/clinic/diagnosticEngine.ts';
import { analyzeLeafImages } from '../engines/clinic/leafVisionAnalyzer.ts';
import { stripExifCleanWebp } from '../utils/watermark.ts';
import { hasBannedChemical } from '../utils/bannedChemicals.ts';
import { aiErrorText, callUserAI, getUserAIConfig } from './aiProviders.ts';

export { getUserAIConfig } from './aiProviders.ts';
export type { UserAIConfig } from './aiProviders.ts';


export function fileToBase64(file: File): Promise<{ base64: string; mimeType: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const res = reader.result as string;
      const commaIdx = res.indexOf(',');
      if (commaIdx === -1) {
        reject(new Error('Invalid image data format'));
        return;
      }
      const mimeType = res.substring(5, commaIdx).replace(';base64', '');
      const base64 = res.substring(commaIdx + 1);
      resolve({ base64, mimeType });
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

function stripJsonCodeFence(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith('```')) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();
  }
  return trimmed;
}

function sanitizeH15Prescription(
  steps: string[],
  fallbackSteps: string[],
  lang: 'vi' | 'en' | 'zh'
): string[] {
  const safe = steps.filter((s) => !hasBannedChemical(s));
  if (safe.length === 0) {
    return fallbackSteps;
  }
  if (safe.length < steps.length) {
    const notice =
      lang === 'vi'
        ? 'Một gợi ý có thuốc hóa học độc đã được bỏ ra.'
        : lang === 'zh'
        ? '已移除一条含有毒化学农药的建议。'
        : 'One suggestion containing a toxic chemical pesticide was removed.';
    return [...safe, notice];
  }
  return safe;
}

export function getCloudflareClinicWorkerUrl(): string {
  const envUrl =
    typeof import.meta !== 'undefined' && import.meta.env
      ? (import.meta.env.VITE_CLINIC_CF_AI_URL as string | undefined)
      : undefined;
  return (envUrl || '').trim();
}

export async function fetchCloudflareClinicQuota(
  userId?: string
): Promise<ClinicCloudflareQuota> {
  const workerConfigured = Boolean(getCloudflareClinicWorkerUrl());
  const defaultQuota: ClinicCloudflareQuota = {
    authenticated: Boolean(userId && userId !== 'usr-local-me'),
    eligible: false,
    tier: 1,
    badgeTitle: 'Mầm Non Yêu Cây',
    karmaPoints: 50,
    dailyLimit: 2,
    usedToday: 0,
    remainingToday: 0,
    globalRemaining: 0,
    resetAt: '00:00',
    workerConfigured,
  };

  if (!userId || userId === 'usr-local-me') {
    return defaultQuota;
  }

  try {
    const res = await authFetch('/api/clinic_ai_token.php?action=quota', {}, { requireUser: true });
    if (!res.ok) return defaultQuota;
    const data = (await res.json()) as Partial<ClinicCloudflareQuota> & { success?: boolean };
    if (!data || data.success === false) return defaultQuota;
    return {
      authenticated: true,
      eligible: Boolean(data.eligible) && workerConfigured,
      tier: Number(data.tier || 1),
      badgeTitle: String(data.badgeTitle || 'Trái Tim Yêu Vườn'),
      karmaPoints: Number(data.karmaPoints || 50),
      dailyLimit: Number(data.dailyLimit || 2),
      usedToday: Number(data.usedToday || 0),
      remainingToday: Number(data.remainingToday || 0),
      globalRemaining: Number(data.globalRemaining || 0),
      resetAt: String(data.resetAt || '00:00'),
      workerConfigured,
      loaded: true,
    };
  } catch {
    return defaultQuota;
  }
}

interface ParsedVisionAIResponse extends Partial<ExtendedDiagnosisResult> {
  matched_disease_id?: string;
}

function sanitizeDiagnosisFromAI(
  rawText: string,
  fallbackBaseline: ExtendedDiagnosisResult,
  lang: 'vi' | 'en' | 'zh',
  scanMode: ClinicScanMode
): ExtendedDiagnosisResult {
  const cleaned = stripJsonCodeFence(rawText);
  const parsed = JSON.parse(cleaned) as ParsedVisionAIResponse;

  const resolvedDisease = resolveDiseaseFromAIOutput(
    parsed.matched_disease_id,
    parsed.disease_name,
    parsed.scientific_name
  );

  const confidenceNum =
    typeof parsed.confidence === 'number' && Number.isFinite(parsed.confidence)
      ? Math.max(25, Math.min(99, Math.round(parsed.confidence)))
      : fallbackBaseline.confidence;

  const severity: 'high' | 'medium' | 'low' =
    parsed.severity === 'high' || parsed.severity === 'medium' || parsed.severity === 'low'
      ? parsed.severity
      : resolvedDisease?.severity || fallbackBaseline.severity;

  const validDiffs: DifferentialDiagnosis[] = Array.isArray(parsed.differential_diagnoses)
    ? parsed.differential_diagnoses
        .filter((d): d is DifferentialDiagnosis => Boolean(d && d.diseaseName))
        .slice(0, 3)
        .map((d) => ({
          diseaseId: d.diseaseId ? String(d.diseaseId) : undefined,
          diseaseName: String(d.diseaseName),
          scientificName: d.scientificName ? String(d.scientificName) : undefined,
          likelihood:
            typeof d.likelihood === 'number'
              ? Math.max(10, Math.min(95, Math.round(d.likelihood)))
              : 30,
          distinguishTip: String(d.distinguishTip || ''),
        }))
    : fallbackBaseline.differential_diagnoses || [];

  const validTimeline =
    Array.isArray(parsed.recovery_timeline) && parsed.recovery_timeline.length > 0
      ? parsed.recovery_timeline
          .filter((m): m is { day: string; action: string } => Boolean(m && m.day && m.action))
          .slice(0, 4)
      : fallbackBaseline.recovery_timeline;

  const allowedSet = new Set(fallbackBaseline.evidence_pack?.allowedRecipeIds || []);
  const aiRecipes = Array.isArray(parsed.recommended_recipe_ids)
    ? parsed.recommended_recipe_ids
        .map((id) => String(id))
        .filter((id) => allowedSet.size === 0 || allowedSet.has(id))
    : [];

  const finalRecipeIds =
    aiRecipes.length > 0
      ? aiRecipes
      : resolvedDisease?.recommendedRecipeIds || fallbackBaseline.recommended_recipe_ids;

  const rawRx =
    Array.isArray(parsed.organic_prescription) && parsed.organic_prescription.length > 0
      ? parsed.organic_prescription.map((p) => String(p))
      : fallbackBaseline.organic_prescription;

  const safeRx = sanitizeH15Prescription(rawRx, fallbackBaseline.organic_prescription, lang);

  const aiConfirmed =
    typeof parsed.ai_confirmed_prescreening === 'boolean'
      ? parsed.ai_confirmed_prescreening
      : Boolean(resolvedDisease && resolvedDisease.id === fallbackBaseline.disease_id);

  const safePrevention =
    parsed.prevention && !hasBannedChemical(String(parsed.prevention))
      ? String(parsed.prevention)
      : fallbackBaseline.prevention;

  return {
    disease_id: resolvedDisease?.id || (parsed.matched_disease_id === 'other' ? undefined : fallbackBaseline.disease_id),
    disease_name: parsed.disease_name ? String(parsed.disease_name) : fallbackBaseline.disease_name,
    scientific_name: parsed.scientific_name
      ? String(parsed.scientific_name)
      : resolvedDisease?.scientificName || fallbackBaseline.scientific_name,
    category: resolvedDisease?.category || fallbackBaseline.category,
    confidence: confidenceNum,
    low_confidence_warning: confidenceNum < 55,
    severity,
    contagious:
      typeof parsed.contagious === 'boolean'
        ? parsed.contagious
        : resolvedDisease?.contagious ?? fallbackBaseline.contagious,
    symptoms_identified:
      Array.isArray(parsed.symptoms_identified) && parsed.symptoms_identified.length > 0
        ? parsed.symptoms_identified.map((s) => String(s))
        : fallbackBaseline.symptoms_identified,
    primary_cause: parsed.primary_cause
      ? String(parsed.primary_cause)
      : fallbackBaseline.primary_cause,
    differential_diagnoses: validDiffs,
    organic_prescription: safeRx,
    recovery_timeline: validTimeline,
    recommended_recipe_ids: finalRecipeIds,
    clarifying_questions:
      Array.isArray(parsed.clarifying_questions) && parsed.clarifying_questions.length > 0
        ? parsed.clarifying_questions.map((q) => String(q))
        : fallbackBaseline.clarifying_questions,
    safety_note: parsed.safety_note ? String(parsed.safety_note) : fallbackBaseline.safety_note,
    prevention: safePrevention,
    scan_mode: scanMode,
    evidence_pack: fallbackBaseline.evidence_pack,
    signal_conflict: fallbackBaseline.signal_conflict,
    ai_confirmed_prescreening: aiConfirmed,
    verification_note: parsed.verification_note ? String(parsed.verification_note) : undefined,
    disclaimer:
      parsed.disclaimer ||
      (lang === 'vi'
        ? 'Kết quả do AI đọc ảnh, có thể sai. Hãy đối chiếu dấu hiệu trên cây trước khi xử lý.'
        : lang === 'zh'
        ? '此结果由 AI 识图得出，可能有误。处理前请对照植株上的症状。'
        : 'This result comes from an AI reading your photo and can be wrong. Check the signs on the plant before treating it.'),
  };
}

function getPromptOutputLanguage(lang: 'vi' | 'en' | 'zh'): string {
  if (lang === 'vi') return 'Vietnamese';
  if (lang === 'zh') return 'Simplified Chinese';
  return 'English';
}

function buildVisionPrompt(params: {
  plantName?: string;
  region?: ClinicRegion;
  affectedParts?: AffectedPart[];
  symptoms?: string[];
  description?: string;
  wateringHabit?: WateringHabit;
  sunlightLevel?: SunlightLevel;
  growingSpace?: GrowingSpace;
  imageCount: number;
  evidencePack?: ClinicEvidencePack;
  lang: 'vi' | 'en' | 'zh';
}): string {
  const ep = params.evidencePack;
  const candidateSummary = ep
    ? ep.candidates.slice(0, 4).map((c) => ({
        disease_id: c.diseaseId,
        name: `${c.nameVi} / ${c.nameEn} (${c.scientificName})`,
        total_score: c.totalScore,
        rule_score: c.ruleScore,
        visual_score: c.visualScore,
        matched_clues: c.matchedClues,
        negated_clues: c.negatedClues,
        recipe_ids: c.recommendedRecipeIds,
      }))
    : [];

  const visualTelemetry = ep?.visualAnalysis
    ? {
        photo_count: ep.visualAnalysis.photoCount,
        quality_flags: ep.visualAnalysis.qualityFlags,
        quality_score: ep.visualAnalysis.qualityScore,
        chlorosis_yellow_pct: Math.round(ep.visualAnalysis.metrics.chlorosisRatio * 100),
        necrosis_brown_pct: Math.round(ep.visualAnalysis.metrics.necrosisRatio * 100),
        white_patch_pct: Math.round(ep.visualAnalysis.metrics.whitePatchRatio * 100),
        rust_orange_pct: Math.round(ep.visualAnalysis.metrics.rustOrangeRatio * 100),
        fine_stipple_score: ep.visualAnalysis.metrics.stippleDensity,
        edge_scorch_pct: Math.round(ep.visualAnalysis.metrics.edgeScorchRatio * 100),
      }
    : null;

  return `You are a senior tropical & urban plant pathologist for the 'Yêu Trồng Cây' community in Vietnam.
Analyze the provided plant details${params.imageCount > 0 ? ` and ${params.imageCount} leaf/plant photo(s)` : ''}.

PROTOCOL — VERIFY OR OVERRIDE PRE-SCREENING:
Our client-side Agronomic Engine + Leaf Color Analyzer has already produced a structured Evidence Pack below.
1. Inspect the actual photo(s) carefully and compare them against the Top pre-screening candidates.
2. If the photo confirms one of the candidates, set "matched_disease_id" to that exact disease_id, set "ai_confirmed_prescreening": true, and briefly explain in "verification_note" which visual cues in the photo confirm it.
3. If the photo contradicts pre-screening (e.g., a different disorder or co-infection), OVERRIDE it: set "matched_disease_id" to the correct disease_id (or "other" if outside our ${PLANT_DISEASES.length} urban disorders), set "ai_confirmed_prescreening": false, and explain clearly in "verification_note" why the photo overrides the pre-screening.
4. Pay attention to "negated_clues" (symptoms the gardener explicitly stated are NOT present) and "signal_conflict" if true.

TREATMENT RULES:
Recommend ONLY mechanical, cultural or biological remedies (pruning, repotting, watering changes, washing pests off, potassium soap, neem oil, baking soda for powdery mildew only, Trichoderma as prevention). Do not suggest household cures without evidence (eggshells, coffee, banana water, cinnamon, lime water for blossom end rot, dish soap). If a plant cannot be saved (bacterial wilt, citrus greening, viruses, collar rot), say so and advise removing it. NEVER recommend banned or synthetic toxic chemical pesticides (paraquat, 2,4-D, chlorpyrifos, glyphosate, fipronil, imidacloprid, abamectin, mancozeb, etc.).
Be calibrated and honest: if the photos are blurry or insufficient, lower confidence below 60 and ask clear clarifying questions.

Gardener Context:
- Region in Vietnam: ${params.region || 'south'}
- Plant species hint: ${params.plantName || 'Unknown urban plant'}
- Affected parts: ${(params.affectedParts || []).join(', ') || 'Not specified'}
- Selected symptoms: ${(params.symptoms || []).join(', ') || 'None selected'}
- Watering habit: ${params.wateringHabit || 'unknown'}
- Sunlight exposure: ${params.sunlightLevel || 'unknown'}
- Growing space: ${params.growingSpace || 'unknown'}
- Gardener notes: ${params.description || 'None provided'}

Structured Pre-Screening Evidence Pack (JSON):
${JSON.stringify(
  {
    signal_strength: ep?.signalStrength || 'low',
    signal_conflict: ep?.signalConflict || false,
    visual_telemetry: visualTelemetry,
    pre_screening_candidates: candidateSummary,
    allowed_recipe_ids: ep?.allowedRecipeIds || [],
  },
  null,
  2
)}

Respond strictly in valid JSON (no markdown fences) matching this exact schema:
{
  "matched_disease_id": "exact disease_id from candidates or 'other'",
  "ai_confirmed_prescreening": true,
  "verification_note": "1-2 concise sentences comparing the photo against the pre-screening candidates",
  "disease_name": "Clear concise diagnosis name",
  "scientific_name": "Latin causal organism or physiological disorder",
  "confidence": 86,
  "severity": "high" | "medium" | "low",
  "contagious": true,
  "symptoms_identified": ["visual sign 1", "visual sign 2", "visual sign 3"],
  "primary_cause": "Root biological or environmental cause tailored to Vietnam balcony/rooftop context",
  "differential_diagnoses": [
    {
      "diseaseName": "Alternative possibility #1",
      "scientificName": "Latin name",
      "likelihood": 35,
      "distinguishTip": "One clear test/visual cue to tell it apart from the primary diagnosis"
    }
  ],
  "organic_prescription": [
    "Step 1: Immediate physical/isolation action",
    "Step 2: Exact organic spray/drench dosage & timing",
    "Step 3: Cultural environment correction"
  ],
  "recommended_recipe_ids": ["choose only from allowed_recipe_ids"],
  "recovery_timeline": [
    { "day": "Day 1 / Ngày 1", "action": "Immediate first action" },
    { "day": "Day 3 / Ngày 3", "action": "Follow-up spray or moisture check" },
    { "day": "Day 7 / Ngày 7", "action": "Reassess lesions/pests" },
    { "day": "Day 14 / Ngày 14", "action": "Verify healthy new flush" }
  ],
  "clarifying_questions": ["Question 1 to confirm at the pot", "Question 2"],
  "safety_note": "Harvest pre-harvest interval (PHI) and spray timing safety",
  "prevention": "Long-term organic prevention advice",
  "disclaimer": "Preliminary botanical AI analysis"
}
Output language for all human-readable fields: ${getPromptOutputLanguage(params.lang)}.`;
}

export async function diagnoseWithUserAI(params: {
  plantName?: string;
  affectedParts?: AffectedPart[];
  symptomIds?: string[];
  absentSymptomIds?: string[];
  symptoms?: string[];
  description?: string;
  wateringHabit?: WateringHabit;
  sunlightLevel?: SunlightLevel;
  growingSpace?: GrowingSpace;
  files?: File[];
  file?: File;
  region?: ClinicRegion;
  lang?: 'vi' | 'en' | 'zh';
  scanMode?: ClinicScanMode;
  userId?: string;
}): Promise<{
  success: boolean;
  diagnosis?: ExtendedDiagnosisResult;
  usedProvider: ClinicDiagnosisProvider;
  providerError?: string;
  quota?: ClinicCloudflareQuota;
  error?: string;
}> {
  const config = getUserAIConfig();
  const lang = params.lang ?? 'vi';
  const isEn = lang !== 'vi';
  const region = params.region || 'south';

  const inputFiles =
    params.files && params.files.length > 0
      ? params.files.slice(0, 3)
      : params.file
      ? [params.file]
      : [];

  // Layer 2a: Pure JS Canvas Leaf Analyzer & Image Quality Gate (<30ms, 0MB)
  const visualAnalysis =
    inputFiles.length > 0 ? await analyzeLeafImages(inputFiles) : undefined;

  // Layer 1 + Layer 3: Always compute Agronomic Rule v2 + Late Fusion Evidence Pack
  const baselineDiagnosis = runRuleBasedDiagnosis({
    plantName: params.plantName,
    region,
    affectedParts: params.affectedParts || [],
    symptomIds: params.symptomIds || [],
    absentSymptomIds: params.absentSymptomIds || [],
    customSymptoms: params.symptoms || [],
    description: params.description,
    wateringHabit: params.wateringHabit,
    sunlightLevel: params.sunlightLevel,
    growingSpace: params.growingSpace,
    visualAnalysis,
    lang,
  });

  // Determine effective scan mode
  const effectiveMode: ClinicScanMode =
    params.scanMode ||
    (config.provider !== 'offline' && config.apiKey ? 'byok' : 'standard');

  // Mode 1: Standard (Free Instant Reference)
  if (effectiveMode === 'standard') {
    return {
      success: true,
      diagnosis: { ...baselineDiagnosis, scan_mode: 'standard' },
      usedProvider: 'builtin_engine',
    };
  }

  let providerError: string | undefined;

  // Mode 2: Cloudflare Community Vision AI (Member quota gated via PHP HMAC token)
  if (effectiveMode === 'cloudflare') {
    const workerUrl = getCloudflareClinicWorkerUrl();
    if (!workerUrl) {
      providerError =
        lang === 'vi'
          ? 'AI đọc ảnh miễn phí hiện chưa bật. Kết quả bên dưới dựa trên dấu hiệu bạn chọn.'
          : lang === 'zh'
          ? '免费 AI 识图暂未开启。以下结果基于您选择的症状。'
          : 'Free AI photo reading is not switched on yet. The result below is based on the signs you picked.';
      return {
        success: true,
        diagnosis: { ...baselineDiagnosis, scan_mode: 'standard' },
        usedProvider: 'builtin_engine',
        providerError,
      };
    }

    if (!params.userId || params.userId === 'usr-local-me') {
      providerError =
        lang === 'vi'
          ? 'Hãy đăng nhập để dùng lượt AI đọc ảnh miễn phí. Kết quả bên dưới dựa trên dấu hiệu bạn chọn.'
          : lang === 'zh'
          ? '请登录后使用免费 AI 识图次数。以下结果基于您选择的症状。'
          : 'Sign in to use the free AI photo readings. The result below is based on the signs you picked.';
      return {
        success: true,
        diagnosis: { ...baselineDiagnosis, scan_mode: 'standard' },
        usedProvider: 'builtin_engine',
        providerError,
      };
    }

    let quota: ClinicCloudflareQuota | undefined;
    try {
      // 1. Request short-lived HMAC token & deduct daily quota from PHP gatekeeper
      const tokenRes = await authPostJson(
        '/api/clinic_ai_token.php',
        { action: 'issue_token' },
        { requireUser: true }
      );
      const tokenJson = (await tokenRes.json().catch(() => ({}))) as {
        success?: boolean;
        token?: string;
        error?: string;
        quota?: ClinicCloudflareQuota;
      };

      if (!tokenRes.ok || !tokenJson.success || !tokenJson.token) {
        // Lời báo của máy chủ chỉ có tiếng Việt, nên tự viết theo ngôn ngữ đang xem
        const limited = tokenRes.status === 429;
        providerError = limited
          ? lang === 'vi'
            ? 'Lượt khám nâng cao hôm nay đã hết, lượt mới có lúc 7 giờ sáng (giờ Việt Nam). Khám thường vẫn dùng được.'
            : lang === 'zh'
            ? '今天的高级诊断次数已用完，越南时间早上 7 点重置。普通诊断仍可使用。'
            : 'Today\'s advanced checks are used up. They reset at 7 am Vietnam time. The standard check still works.'
          : lang === 'vi'
          ? tokenJson.error || 'Chưa cấp được lượt khám nâng cao. Vui lòng thử lại sau ít phút.'
          : lang === 'zh'
          ? '暂时无法使用高级诊断，请几分钟后再试。'
          : 'The advanced check is not available right now. Please try again in a few minutes.';
        return {
          success: true,
          diagnosis: { ...baselineDiagnosis, scan_mode: 'standard' },
          usedProvider: 'builtin_engine',
          providerError,
          quota: tokenJson.quota && { ...tokenJson.quota, workerConfigured: true, loaded: true },
        };
      }

      // Lượt đã bị trừ từ đây, kể cả khi AI trả lời lỗi
      quota = tokenJson.quota && { ...tokenJson.quota, workerConfigured: true, loaded: true };

      // 2. Downscale 1 primary clean image to <= 768px to conserve Cloudflare Neurons
      let compactImage: { base64: string; mimeType: string } | undefined;
      if (inputFiles.length > 0) {
        try {
          const compactFile = await stripExifCleanWebp(inputFiles[0], 768, 0.82);
          compactImage = await fileToBase64(compactFile);
        } catch {
          compactImage = await fileToBase64(inputFiles[0]).catch(() => undefined);
        }
      }

      const prompt = buildVisionPrompt({
        plantName: params.plantName,
        region,
        affectedParts: params.affectedParts,
        symptoms: params.symptoms,
        description: params.description,
        wateringHabit: params.wateringHabit,
        sunlightLevel: params.sunlightLevel,
        growingSpace: params.growingSpace,
        imageCount: compactImage ? 1 : 0,
        evidencePack: baselineDiagnosis.evidence_pack,
        lang,
      });

      const workerRes = await fetch(workerUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${tokenJson.token}`,
        },
        body: JSON.stringify({
          prompt,
          imageBase64: compactImage?.base64,
          mimeType: compactImage?.mimeType || 'image/webp',
          lang,
        }),
      });

      if (workerRes.ok) {
        const workerJson = (await workerRes.json()) as {
          success?: boolean;
          text?: string;
          error?: string;
        };
        if (workerJson.success && workerJson.text) {
          const diagnosis = sanitizeDiagnosisFromAI(
            workerJson.text,
            baselineDiagnosis,
            lang,
            'cloudflare'
          );
          return {
            success: true,
            diagnosis,
            usedProvider: 'cloudflare_ai',
            quota,
          };
        }
        providerError = workerJson.error || 'Cloudflare AI returned an empty response.';
      } else {
        providerError =
          lang === 'vi'
            ? `AI đọc ảnh đang bận (lỗi ${workerRes.status}). Kết quả bên dưới dựa trên dấu hiệu bạn chọn.`
            : lang === 'zh' ? `AI 识图繁忙（错误 ${workerRes.status}）。以下结果基于您选择的症状。` : `AI photo reading is busy (error ${workerRes.status}). The result below is based on the signs you picked.`;
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      providerError =
        lang === 'vi'
          ? `Không kết nối được AI đọc ảnh (${msg}). Kết quả bên dưới dựa trên dấu hiệu bạn chọn.`
          : lang === 'zh' ? `无法连接 AI 识图（${msg}）。以下结果基于您选择的症状。` : `Could not reach AI photo reading (${msg}). The result below is based on the signs you picked.`;
    }

    return {
      success: true,
      diagnosis: { ...baselineDiagnosis, scan_mode: 'standard' },
      usedProvider: 'builtin_engine',
      providerError,
      quota,
    };
  }

  // Mode 3: BYOK (Personal Gemini or OpenAI Key grounded with Evidence Pack)
  const encodedImages: Array<{ base64: string; mimeType: string }> = [];
  for (const f of inputFiles) {
    try {
      const converted = await fileToBase64(f);
      encodedImages.push(converted);
    } catch (e) {
      console.warn('Error reading file to base64:', e);
    }
  }

  if (config.provider !== 'offline' && config.apiKey) {
    const name = config.provider === 'gemini' ? 'Gemini' : 'OpenAI';
    const fallbackNote = lang === 'zh'
      ? '以下结果基于您选择的症状。'
      : isEn
      ? 'The result below is based on the signs you picked.'
      : 'Kết quả bên dưới dựa trên dấu hiệu bạn chọn.';
    try {
      const prompt = buildVisionPrompt({
        plantName: params.plantName,
        region,
        affectedParts: params.affectedParts,
        symptoms: params.symptoms,
        description: params.description,
        wateringHabit: params.wateringHabit,
        sunlightLevel: params.sunlightLevel,
        growingSpace: params.growingSpace,
        imageCount: encodedImages.length,
        evidencePack: baselineDiagnosis.evidence_pack,
        lang,
      });
      const res = await callUserAI(config, { prompt, images: encodedImages, json: true, effort: 'low' });
      if (res.ok) {
        return {
          success: true,
          diagnosis: sanitizeDiagnosisFromAI(res.text, baselineDiagnosis, lang, 'byok'),
          usedProvider: config.provider === 'gemini' ? 'user_gemini' : 'user_openai',
        };
      }
      providerError = `${name} (${config.model}): ${aiErrorText(res.error)} ${fallbackNote}`;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      providerError = `${name} (${config.model}): ${msg}. ${fallbackNote}`;
    }
  }

  // Fallback to Built-in Agronomic Engine
  if (effectiveMode === 'byok' && !providerError && !config.apiKey) {
    providerError =
      lang === 'vi'
        ? 'Bạn chưa thêm khóa Gemini hoặc OpenAI. Kết quả bên dưới dựa trên dấu hiệu bạn chọn.'
        : lang === 'zh' ? '您尚未添加 Gemini 或 OpenAI 密钥。以下结果基于您选择的症状。' : 'You have not added a Gemini or OpenAI key. The result below is based on the signs you picked.';
  }

  return {
    success: true,
    diagnosis: { ...baselineDiagnosis, scan_mode: 'standard' },
    usedProvider: 'builtin_engine',
    providerError,
  };
}

export async function askFollowUpPlantDoctor(params: {
  question: string;
  diagnosis: ExtendedDiagnosisResult;
  history: ClinicFollowUpMessage[];
  plantName?: string;
  region: ClinicRegion;
  lang: 'vi' | 'en' | 'zh';
}): Promise<{ answer: string; usedProvider: ClinicDiagnosisProvider }> {
  const config = getUserAIConfig();
  const contextBlock = `Active diagnosis for "${params.plantName || 'Potted Plant'}" (Region: ${params.region}):
- Diagnosis: ${params.diagnosis.disease_name}
- Primary cause: ${params.diagnosis.primary_cause}
- Prescription: ${params.diagnosis.organic_prescription.join(' | ')}
- Safety note: ${params.diagnosis.safety_note || 'None'}
- Previous Q&A: ${params.history.slice(-4).map((m) => `${m.role}: ${m.content}`).join('\n')}

Rules: Keep reply concise (3-5 sentences), practical for urban container gardeners in Vietnam, without toxic synthetic pesticides, honest when a plant cannot be saved or when you are not sure, and respond in ${getPromptOutputLanguage(params.lang)}.
Gardener question: ${params.question}`;

  if (config.provider !== 'offline' && config.apiKey) {
    const res = await callUserAI(config, { prompt: contextBlock, effort: 'low' });
    // Lỗi thì trả lời bằng bộ hỏi đáp có sẵn
    if (res.ok) {
      return { answer: res.text, usedProvider: config.provider === 'gemini' ? 'user_gemini' : 'user_openai' };
    }
  }

  return {
    answer: answerFollowUpOffline(params.question, params.diagnosis, params.lang),
    usedProvider: 'builtin_engine',
  };
}
