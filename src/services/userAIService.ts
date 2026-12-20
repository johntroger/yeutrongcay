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

export type AIProvider = 'gemini' | 'openai' | 'offline';

export interface UserAIConfig {
  provider: AIProvider;
  apiKey: string;
  model?: string;
}

export interface AIModelOption {
  id: string;
  labelVi: string;
  labelEn: string;
}

export const GEMINI_MODELS: AIModelOption[] = [
  {
    id: 'gemini-2.5-flash',
    labelVi: 'Gemini 2.5 Flash (Mặc định • Nhanh & chính xác)',
    labelEn: 'Gemini 2.5 Flash (Default • Fast & Accurate)',
  },
  {
    id: 'gemini-2.5-flash-lite',
    labelVi: 'Gemini 2.5 Flash-Lite (Siêu tiết kiệm quota)',
    labelEn: 'Gemini 2.5 Flash-Lite (Ultra Quota Saver)',
  },
  {
    id: 'gemini-2.5-pro',
    labelVi: 'Gemini 2.5 Pro (Phân tích sâu ca bệnh khó)',
    labelEn: 'Gemini 2.5 Pro (Deep Pathology Analysis)',
  },
];

export const OPENAI_MODELS: AIModelOption[] = [
  {
    id: 'gpt-4o-mini',
    labelVi: 'GPT-4o Mini (Tiết kiệm & nhanh)',
    labelEn: 'GPT-4o Mini (Fast & Economical)',
  },
  {
    id: 'gpt-4o',
    labelVi: 'GPT-4o (Thị giác độ chính xác cao)',
    labelEn: 'GPT-4o (High-Precision Vision)',
  },
];

const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash';
const FALLBACK_GEMINI_MODEL = 'gemini-2.0-flash';
const DEFAULT_OPENAI_MODEL = 'gpt-4o-mini';

const STORAGE_KEY_PROVIDER = 'ytc_user_ai_provider';
const STORAGE_KEY_API_KEY = 'ytc_user_ai_key';
const STORAGE_KEY_MODEL = 'ytc_user_ai_model';

function normalizeGeminiModel(rawModel?: string | null): string {
  if (!rawModel || rawModel.includes('1.5')) {
    return DEFAULT_GEMINI_MODEL;
  }
  return rawModel;
}

export function getUserAIConfig(): UserAIConfig {
  if (typeof localStorage === 'undefined') {
    return { provider: 'offline', apiKey: '', model: DEFAULT_GEMINI_MODEL };
  }
  const apiKey = (localStorage.getItem(STORAGE_KEY_API_KEY) || '').trim();
  const savedProvider = localStorage.getItem(STORAGE_KEY_PROVIDER) as AIProvider | null;
  const savedModel = localStorage.getItem(STORAGE_KEY_MODEL);

  const provider: AIProvider =
    savedProvider === 'gemini' || savedProvider === 'openai' || savedProvider === 'offline'
      ? savedProvider
      : apiKey
      ? 'gemini'
      : 'offline';

  const model =
    provider === 'openai'
      ? savedModel || DEFAULT_OPENAI_MODEL
      : normalizeGeminiModel(savedModel);

  return { provider, apiKey, model };
}

export function saveUserAIConfig(config: UserAIConfig): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(STORAGE_KEY_PROVIDER, config.provider);
  localStorage.setItem(STORAGE_KEY_API_KEY, config.apiKey.trim());
  if (config.model) {
    localStorage.setItem(STORAGE_KEY_MODEL, config.model.trim());
  }
}

export function clearUserAIConfig(): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY_PROVIDER);
  localStorage.removeItem(STORAGE_KEY_API_KEY);
  localStorage.removeItem(STORAGE_KEY_MODEL);
}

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

interface GeminiInlinePart {
  text?: string;
  inline_data?: {
    mime_type: string;
    data: string;
  };
}

interface GeminiApiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
  error?: { message?: string };
}

interface OpenAIApiResponse {
  choices?: Array<{
    message?: { content?: string };
  }>;
  error?: { message?: string };
}

async function callGeminiEndpoint(
  model: string,
  apiKey: string,
  parts: GeminiInlinePart[],
  jsonMode: boolean,
  temperature: number = 0.2
): Promise<{ ok: boolean; status: number; text?: string; errorMessage?: string }> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: jsonMode
        ? { response_mime_type: 'application/json', temperature }
        : { temperature },
    }),
  });

  if (!res.ok) {
    const errJson = (await res.json().catch(() => ({}))) as GeminiApiResponse;
    return {
      ok: false,
      status: res.status,
      errorMessage: errJson.error?.message || `HTTP ${res.status}`,
    };
  }

  const json = (await res.json()) as GeminiApiResponse;
  const text = json.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    return { ok: false, status: res.status, errorMessage: 'Empty response from Gemini API' };
  }
  return { ok: true, status: res.status, text };
}

export async function testUserAIKey(
  provider: AIProvider,
  apiKey: string,
  model?: string
): Promise<{ success: boolean; message: string }> {
  if (provider === 'offline') {
    return {
      success: true,
      message: `Động cơ Nông học ${PLANT_DISEASES.length} bệnh tích hợp sẵn luôn hoạt động miễn phí, không cần API key.`,
    };
  }

  if (!apiKey.trim()) {
    return { success: false, message: 'Vui lòng nhập API Key.' };
  }

  try {
    if (provider === 'gemini') {
      const targetModel = normalizeGeminiModel(model);
      let attempt = await callGeminiEndpoint(
        targetModel,
        apiKey,
        [{ text: 'Respond strictly with JSON: {"status":"OK"}' }],
        true,
        0
      );

      if (!attempt.ok && attempt.status === 404 && targetModel !== FALLBACK_GEMINI_MODEL) {
        attempt = await callGeminiEndpoint(
          FALLBACK_GEMINI_MODEL,
          apiKey,
          [{ text: 'Respond strictly with JSON: {"status":"OK"}' }],
          true,
          0
        );
      }

      if (!attempt.ok) {
        return {
          success: false,
          message: `Lỗi kết nối Gemini (${targetModel}): ${attempt.errorMessage}`,
        };
      }
      return {
        success: true,
        message: `Kết nối Google Gemini (${targetModel}) thành công! API Key hợp lệ.`,
      };
    }

    if (provider === 'openai') {
      const targetModel = model || DEFAULT_OPENAI_MODEL;
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey.trim()}`,
        },
        body: JSON.stringify({
          model: targetModel,
          messages: [{ role: 'user', content: 'Say OK' }],
          max_tokens: 5,
        }),
      });

      if (!res.ok) {
        const errJson = (await res.json().catch(() => ({}))) as OpenAIApiResponse;
        const errMsg = errJson.error?.message || `HTTP ${res.status}`;
        return { success: false, message: `Lỗi kết nối OpenAI (${targetModel}): ${errMsg}` };
      }
      return {
        success: true,
        message: `Kết nối OpenAI (${targetModel}) thành công! API Key hợp lệ.`,
      };
    }

    return { success: false, message: 'Nhà cung cấp không xác định.' };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return { success: false, message: `Lỗi mạng hoặc CORS: ${msg}` };
  }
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

const BANNED_CHEMICAL_TERMS = [
  'paraquat',
  '2,4-d',
  'chlorpyrifos',
  'glyphosate',
  'fipronil',
  'carbofuran',
  'monocrotophos',
  'methamidophos',
  'endosulfan',
  'cypermethrin',
  'imidacloprid',
  'abamectin',
  'carbendazim',
  'mancozeb',
  'chlorothalonil',
];

function hasBannedChemical(text: string): boolean {
  const lower = text.toLowerCase();
  return BANNED_CHEMICAL_TERMS.some((term) => lower.includes(term));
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
        ? 'Lưu ý H15: Một khuyến nghị chứa hoạt chất hóa học đã bị bộ lọc sinh học tự động loại bỏ để đảm bảo an toàn cho vườn đô thị.'
        : lang === 'zh'
        ? 'H15 安全提示：系统已自动过滤含禁用化学农药的建议，仅保留有机生物方案。'
        : 'H15 Safety Guardrail: A chemical pesticide suggestion was automatically filtered out to keep your urban garden 100% organic.';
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
    const res = await fetch(
      `/api/clinic_ai_token.php?action=quota&user_id=${encodeURIComponent(userId)}`,
      { method: 'GET', credentials: 'include' }
    );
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
        ? `Phân tích AI Thị Giác đã được đối chiếu qua Hồ sơ Sơ khám Nông học ${PLANT_DISEASES.length} bệnh (100% hữu cơ chuẩn H15). Khuyến nghị kiểm tra thực tế tại chậu trước khi xử lý.`
        : lang === 'zh'
        ? `AI 视觉分析已通过 ${PLANT_DISEASES.length} 种病害农艺初筛档案交叉核验（100% H15 有机标准）。处理前建议结合实盆状况确认。`
        : 'Algorithm-grounded Vision AI botanical assessment (100% H15 organic). Confirm key signs at the pot before treatment.'),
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

CRITICAL COMPLIANCE (H15):
Recommend ONLY 100% organic, biological, or mechanical remedies (Neem oil, garlic-chili-ginger extract, baking soda, Trichoderma, potassium soap, clarified lime water, pruning, repotting). NEVER recommend banned or synthetic toxic chemical pesticides (paraquat, 2,4-D, chlorpyrifos, glyphosate, fipronil, imidacloprid, abamectin, mancozeb, etc.).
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
          ? `Chế độ AI Thị Giác Cộng Đồng (Cloudflare) chưa được kích hoạt trên máy chủ. Đã chuyển mượt về Chế độ Bình thường (Thuật toán ${PLANT_DISEASES.length} bệnh + Phân tích sắc độ lá).`
          : lang === 'zh'
          ? '社区视觉 AI（Cloudflare）端点尚未配置，已自动切换至标准农艺模式。'
          : 'Community Vision AI (Cloudflare) endpoint is not configured yet. Switched smoothly to Standard Agronomic Mode.';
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
          ? 'Vui lòng đăng nhập tài khoản thành viên để sử dụng lượt khám AI Thị Giác Cộng Đồng (Cloudflare). Hiện đang hiển thị kết quả Chế độ Bình thường.'
          : lang === 'zh'
          ? '请先登录会员账号以使用社区视觉 AI（Cloudflare）额度。当前已显示标准模式结果。'
          : 'Please sign in as a member to use Community Vision AI (Cloudflare) daily credits. Showing Standard Mode reference result.';
      return {
        success: true,
        diagnosis: { ...baselineDiagnosis, scan_mode: 'standard' },
        usedProvider: 'builtin_engine',
        providerError,
      };
    }

    try {
      // 1. Request short-lived HMAC token & deduct daily quota from PHP gatekeeper
      const tokenRes = await fetch('/api/clinic_ai_token.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          action: 'issue_token',
          user_id: params.userId,
        }),
      });
      const tokenJson = (await tokenRes.json().catch(() => ({}))) as {
        success?: boolean;
        token?: string;
        error?: string;
        quota?: ClinicCloudflareQuota;
      };

      if (!tokenRes.ok || !tokenJson.success || !tokenJson.token) {
        providerError =
          tokenJson.error ||
          (lang === 'vi'
            ? 'Bạn đã dùng hết lượt khám AI Cộng Đồng hôm nay (mở lại lúc 00:00). Đã chuyển sang Chế độ Bình thường.'
            : 'Daily Community Vision AI quota reached (resets at 00:00). Switched to Standard Mode.');
        return {
          success: true,
          diagnosis: { ...baselineDiagnosis, scan_mode: 'standard' },
          usedProvider: 'builtin_engine',
          providerError,
          quota: tokenJson.quota,
        };
      }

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
            quota: tokenJson.quota,
          };
        }
        providerError = workerJson.error || 'Cloudflare AI returned an empty response.';
      } else {
        providerError =
          lang === 'vi'
            ? `Cloudflare Workers AI tạm thời bận (HTTP ${workerRes.status}). Đã chuyển mượt về Chế độ Bình thường.`
            : `Cloudflare Workers AI temporarily unavailable (HTTP ${workerRes.status}). Switched cleanly to Standard Mode.`;
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      providerError =
        lang === 'vi'
          ? `Không thể kết nối Cloudflare AI (${msg}). Đã chuyển mượt về Chế độ Bình thường.`
          : `Could not reach Cloudflare AI (${msg}). Switched cleanly to Standard Mode.`;
    }

    return {
      success: true,
      diagnosis: { ...baselineDiagnosis, scan_mode: 'standard' },
      usedProvider: 'builtin_engine',
      providerError,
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

  // 3a. User Gemini BYOK
  if (config.provider === 'gemini' && config.apiKey) {
    const targetModel = normalizeGeminiModel(config.model);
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

      const parts: GeminiInlinePart[] = [{ text: prompt }];
      for (const img of encodedImages) {
        parts.push({
          inline_data: {
            mime_type: img.mimeType,
            data: img.base64,
          },
        });
      }

      let attempt = await callGeminiEndpoint(targetModel, config.apiKey, parts, true, 0.2);
      if (!attempt.ok && attempt.status === 404 && targetModel !== FALLBACK_GEMINI_MODEL) {
        attempt = await callGeminiEndpoint(
          FALLBACK_GEMINI_MODEL,
          config.apiKey,
          parts,
          true,
          0.2
        );
      }

      if (attempt.ok && attempt.text) {
        const diagnosis = sanitizeDiagnosisFromAI(
          attempt.text,
          baselineDiagnosis,
          lang,
          'byok'
        );
        return {
          success: true,
          diagnosis,
          usedProvider: 'user_gemini',
        };
      }
      providerError = isEn
        ? `Gemini (${targetModel}) could not complete scan (${attempt.errorMessage || 'unknown error'}). Switched cleanly to the Built-in ${PLANT_DISEASES.length}-Disease Engine.`
        : `Gemini (${targetModel}) không phản hồi (${attempt.errorMessage || 'lỗi kết nối'}). Hệ thống đã tự động chuyển sang Động cơ Nông học ${PLANT_DISEASES.length} bệnh tích hợp sẵn.`;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      providerError = isEn
        ? `Gemini error (${msg}). Switched cleanly to the Built-in ${PLANT_DISEASES.length}-Disease Engine.`
        : `Lỗi xử lý Gemini (${msg}). Đã chuyển sang Động cơ Nông học ${PLANT_DISEASES.length} bệnh tích hợp sẵn.`;
    }
  }

  // 3b. User OpenAI BYOK
  if (config.provider === 'openai' && config.apiKey) {
    const targetModel = config.model || DEFAULT_OPENAI_MODEL;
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

      const contentParts: Array<
        | { type: 'text'; text: string }
        | { type: 'image_url'; image_url: { url: string } }
      > = [{ type: 'text', text: prompt }];

      for (const img of encodedImages) {
        contentParts.push({
          type: 'image_url',
          image_url: { url: `data:${img.mimeType};base64,${img.base64}` },
        });
      }

      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.apiKey}`,
        },
        body: JSON.stringify({
          model: targetModel,
          messages: [{ role: 'user', content: contentParts }],
          response_format: { type: 'json_object' },
          temperature: 0.2,
        }),
      });

      if (res.ok) {
        const json = (await res.json()) as OpenAIApiResponse;
        const textResponse = json.choices?.[0]?.message?.content;
        if (textResponse) {
          const diagnosis = sanitizeDiagnosisFromAI(
            textResponse,
            baselineDiagnosis,
            lang,
            'byok'
          );
          return {
            success: true,
            diagnosis,
            usedProvider: 'user_openai',
          };
        }
      } else {
        const errJson = (await res.json().catch(() => ({}))) as OpenAIApiResponse;
        const errMsg = errJson.error?.message || `HTTP ${res.status}`;
        providerError = isEn
          ? `OpenAI (${targetModel}) returned an error (${errMsg}). Switched cleanly to the Built-in ${PLANT_DISEASES.length}-Disease Engine.`
          : `OpenAI (${targetModel}) báo lỗi (${errMsg}). Đã chuyển sang Động cơ Nông học ${PLANT_DISEASES.length} bệnh tích hợp sẵn.`;
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      providerError = isEn
        ? `OpenAI network error (${msg}). Switched cleanly to the Built-in ${PLANT_DISEASES.length}-Disease Engine.`
        : `Lỗi mạng OpenAI (${msg}). Đã chuyển sang Động cơ Nông học ${PLANT_DISEASES.length} bệnh tích hợp sẵn.`;
    }
  }

  // Fallback to Built-in Agronomic Engine
  if (effectiveMode === 'byok' && !providerError && !config.apiKey) {
    providerError =
      lang === 'vi'
        ? 'Bạn chưa cài API Key Gemini/OpenAI cho chế độ Chuyên sâu. Đã hiển thị kết quả từ Chế độ Bình thường.'
        : 'No Gemini/OpenAI API key configured for Pro BYOK mode. Showing Standard Mode reference result.';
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
- Diagnosis: ${params.diagnosis.disease_name} (${params.diagnosis.confidence}% confidence)
- Primary cause: ${params.diagnosis.primary_cause}
- Prescription: ${params.diagnosis.organic_prescription.join(' | ')}
- Safety note: ${params.diagnosis.safety_note || 'Organic H15 only'}
- Previous Q&A: ${params.history.slice(-4).map((m) => `${m.role}: ${m.content}`).join('\n')}

Rules: Keep reply concise (3-5 sentences), practical for urban container gardeners in Vietnam, strictly 100% H15 organic (never recommend toxic synthetic pesticides), and respond in ${getPromptOutputLanguage(params.lang)}.
Gardener question: ${params.question}`;

  if (config.provider === 'gemini' && config.apiKey) {
    const targetModel = normalizeGeminiModel(config.model);
    try {
      let attempt = await callGeminiEndpoint(
        targetModel,
        config.apiKey,
        [{ text: contextBlock }],
        false,
        0.3
      );
      if (!attempt.ok && attempt.status === 404 && targetModel !== FALLBACK_GEMINI_MODEL) {
        attempt = await callGeminiEndpoint(
          FALLBACK_GEMINI_MODEL,
          config.apiKey,
          [{ text: contextBlock }],
          false,
          0.3
        );
      }
      if (attempt.ok && attempt.text) {
        return { answer: attempt.text.trim(), usedProvider: 'user_gemini' };
      }
    } catch {
      // Fall back cleanly to offline Q&A
    }
  }

  if (config.provider === 'openai' && config.apiKey) {
    const targetModel = config.model || DEFAULT_OPENAI_MODEL;
    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.apiKey}`,
        },
        body: JSON.stringify({
          model: targetModel,
          messages: [{ role: 'user', content: contextBlock }],
          temperature: 0.3,
          max_tokens: 350,
        }),
      });
      if (res.ok) {
        const json = (await res.json()) as OpenAIApiResponse;
        const text = json.choices?.[0]?.message?.content;
        if (text) {
          return { answer: text.trim(), usedProvider: 'user_openai' };
        }
      }
    } catch {
      // Fall back cleanly to offline Q&A
    }
  }

  return {
    answer: answerFollowUpOffline(params.question, params.diagnosis, params.lang),
    usedProvider: 'builtin_engine',
  };
}
