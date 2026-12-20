import type {
  AffectedPart,
  ClinicDiagnosisProvider,
  ClinicFollowUpMessage,
  ClinicRegion,
  DifferentialDiagnosis,
  ExtendedDiagnosisResult,
  GrowingSpace,
  SunlightLevel,
  WateringHabit,
} from '../features/clinic/types.ts';
import {
  answerFollowUpOffline,
  runRuleBasedDiagnosis,
} from '../engines/clinic/diagnosticEngine.ts';
import { tx } from '../utils/localeUtils.ts';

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
      message: 'Động cơ Nông học 32 bệnh tích hợp sẵn luôn hoạt động miễn phí, không cần API key.',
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

function sanitizeDiagnosisFromAI(
  rawText: string,
  fallbackBaseline: ExtendedDiagnosisResult,
  _isEn: boolean
): ExtendedDiagnosisResult {
  const cleaned = stripJsonCodeFence(rawText);
  const parsed = JSON.parse(cleaned) as Partial<ExtendedDiagnosisResult>;

  const confidenceNum =
    typeof parsed.confidence === 'number' && Number.isFinite(parsed.confidence)
      ? Math.max(25, Math.min(99, Math.round(parsed.confidence)))
      : fallbackBaseline.confidence;

  const severity: 'high' | 'medium' | 'low' =
    parsed.severity === 'high' || parsed.severity === 'medium' || parsed.severity === 'low'
      ? parsed.severity
      : fallbackBaseline.severity;

  const validDiffs: DifferentialDiagnosis[] = Array.isArray(parsed.differential_diagnoses)
    ? parsed.differential_diagnoses
        .filter((d): d is DifferentialDiagnosis => Boolean(d && d.diseaseName))
        .slice(0, 3)
        .map((d) => ({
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

  return {
    disease_id: fallbackBaseline.disease_id,
    disease_name: parsed.disease_name ? String(parsed.disease_name) : fallbackBaseline.disease_name,
    scientific_name: parsed.scientific_name
      ? String(parsed.scientific_name)
      : fallbackBaseline.scientific_name,
    category: fallbackBaseline.category,
    confidence: confidenceNum,
    low_confidence_warning: confidenceNum < 55,
    severity,
    contagious:
      typeof parsed.contagious === 'boolean' ? parsed.contagious : fallbackBaseline.contagious,
    symptoms_identified:
      Array.isArray(parsed.symptoms_identified) && parsed.symptoms_identified.length > 0
        ? parsed.symptoms_identified.map((s) => String(s))
        : fallbackBaseline.symptoms_identified,
    primary_cause: parsed.primary_cause
      ? String(parsed.primary_cause)
      : fallbackBaseline.primary_cause,
    differential_diagnoses: validDiffs,
    organic_prescription:
      Array.isArray(parsed.organic_prescription) && parsed.organic_prescription.length > 0
        ? parsed.organic_prescription.map((p) => String(p))
        : fallbackBaseline.organic_prescription,
    recovery_timeline: validTimeline,
    recommended_recipe_ids: fallbackBaseline.recommended_recipe_ids,
    clarifying_questions:
      Array.isArray(parsed.clarifying_questions) && parsed.clarifying_questions.length > 0
        ? parsed.clarifying_questions.map((q) => String(q))
        : fallbackBaseline.clarifying_questions,
    safety_note: parsed.safety_note ? String(parsed.safety_note) : fallbackBaseline.safety_note,
    prevention: parsed.prevention ? String(parsed.prevention) : fallbackBaseline.prevention,
    disclaimer:
      parsed.disclaimer ||
      (tx({ vi: "Phân tích từ AI Thị Giác sinh học (100% hữu cơ chuẩn H15). Khuyến nghị đối chiếu thêm với nhà vườn kinh nghiệm.", en: "AI Vision preliminary botanical assessment (100% H15 organic). Confirm with community master gardeners.", zh: "AI视觉植物初步评估（100% H15有机标准）。请与社区资深园丁核实。" })),
  };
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
  lang: 'vi' | 'en' | 'zh';
}): string {
  return `You are a senior tropical & urban plant pathologist for the 'Yêu Trồng Cây' community in Vietnam.
Analyze the provided plant details${params.imageCount > 0 ? ` and ${params.imageCount} leaf/plant photo(s)` : ''}.
CRITICAL COMPLIANCE (H15): Recommend ONLY 100% organic, biological, or mechanical remedies (Neem oil, garlic-chili-ginger extract, baking soda, Trichoderma, potassium soap, clarified lime water, pruning, repotting). NEVER recommend banned or synthetic toxic chemical pesticides (paraquat, 2,4-D, chlorpyrifos, glyphosate, etc.).
Be calibrated and honest: if the photos are blurry or insufficient, lower confidence below 60 and ask clear clarifying questions.

Context:
- Region in Vietnam: ${params.region || 'south'}
- Plant species hint: ${params.plantName || 'Unknown urban plant'}
- Affected parts: ${(params.affectedParts || []).join(', ') || 'Not specified'}
- Selected symptoms: ${(params.symptoms || []).join(', ') || 'None selected'}
- Watering habit: ${params.wateringHabit || 'unknown'}
- Sunlight exposure: ${params.sunlightLevel || 'unknown'}
- Growing space: ${params.growingSpace || 'unknown'}
- Gardener notes: ${params.description || 'None provided'}

Respond strictly in valid JSON (no markdown fences) matching this exact schema:
{
  "disease_name": "Clear concise diagnosis name",
  "scientific_name": "Latin causal organism or physiological disorder",
  "confidence": 86,
  "severity": "high" | "medium" | "low",
  "contagious": true,
  "symptoms_identified": ["visual sign 1", "visual sign 2", "visual sign 3"],
  "primary_cause": "Root biological or environmental cause tailored to the balcony/rooftop context",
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
Output language for all human-readable fields: ${tx({ vi: "Vietnamese", en: "English", zh: "English" })}.`;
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
}): Promise<{
  success: boolean;
  diagnosis?: ExtendedDiagnosisResult;
  usedProvider: ClinicDiagnosisProvider;
  providerError?: string;
  error?: string;
}> {
  const config = getUserAIConfig();
  const lang = params.lang ?? 'vi';
  const isEn = lang !== 'vi';
  const region = params.region || 'south';

  // Always compute the built-in 32-disease baseline so we have recipe links & instant fallback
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
    lang,
  });

  const inputFiles =
    params.files && params.files.length > 0
      ? params.files.slice(0, 3)
      : params.file
      ? [params.file]
      : [];

  const encodedImages: Array<{ base64: string; mimeType: string }> = [];
  for (const f of inputFiles) {
    try {
      const converted = await fileToBase64(f);
      encodedImages.push(converted);
    } catch (e) {
      console.warn('Error reading file to base64:', e);
    }
  }

  let providerError: string | undefined;

  // 1. User Gemini BYOK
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
        const diagnosis = sanitizeDiagnosisFromAI(attempt.text, baselineDiagnosis, isEn);
        return {
          success: true,
          diagnosis,
          usedProvider: 'user_gemini',
        };
      }
      providerError = isEn
        ? `Gemini (${targetModel}) could not complete scan (${attempt.errorMessage || 'unknown error'}). Switched cleanly to the Built-in 32-Disease Engine.`
        : `Gemini (${targetModel}) không phản hồi (${attempt.errorMessage || 'lỗi kết nối'}). Hệ thống đã tự động chuyển sang Động cơ Nông học 32 bệnh tích hợp sẵn.`;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      providerError = isEn
        ? `Gemini error (${msg}). Switched cleanly to the Built-in 32-Disease Engine.`
        : `Lỗi xử lý Gemini (${msg}). Đã chuyển sang Động cơ Nông học 32 bệnh tích hợp sẵn.`;
    }
  }

  // 2. User OpenAI BYOK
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
          const diagnosis = sanitizeDiagnosisFromAI(textResponse, baselineDiagnosis, isEn);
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
          ? `OpenAI (${targetModel}) returned an error (${errMsg}). Switched cleanly to the Built-in 32-Disease Engine.`
          : `OpenAI (${targetModel}) báo lỗi (${errMsg}). Đã chuyển sang Động cơ Nông học 32 bệnh tích hợp sẵn.`;
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      providerError = isEn
        ? `OpenAI network error (${msg}). Switched cleanly to the Built-in 32-Disease Engine.`
        : `Lỗi mạng OpenAI (${msg}). Đã chuyển sang Động cơ Nông học 32 bệnh tích hợp sẵn.`;
    }
  }

  // 3. Free Built-in 32-Disease Engine (default or fallback)
  return {
    success: true,
    diagnosis: baselineDiagnosis,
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

Rules: Keep reply concise (3-5 sentences), practical for urban container gardeners in Vietnam, strictly 100% H15 organic (never recommend toxic synthetic pesticides), and respond in ${tx({ vi: "Vietnamese", en: "English", zh: "English" })}.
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
