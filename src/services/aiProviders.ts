/**
 * Khóa AI cá nhân của người dùng (Google Gemini hoặc OpenAI), dùng chung cho Bác sĩ cây và Báo cáo chuyên sâu.
 * Khóa chỉ nằm trong trình duyệt. Trình duyệt gọi thẳng nhà cung cấp, không qua máy chủ của trang.
 */
import { tx } from '../utils/localeUtils.ts';

export type AIProvider = 'gemini' | 'openai' | 'offline';

export interface UserAIConfig {
  provider: AIProvider;
  apiKey: string;
  model?: string;
}

export interface AIModelOption {
  id: string;
  label: { vi: string; en: string; zh: string };
}

/** Mục đầu là mặc định. Kiểm tra ngày 23/12/2026: aistudio.google.com/docs/deprecations */
export const GEMINI_MODELS: AIModelOption[] = [
  { id: 'gemini-helium', label: { vi: 'Gemini Helium (mặc định, có gói miễn phí)', en: 'Gemini Helium (default, free tier available)', zh: 'Gemini Helium（默认，有免费额度）' } },
  { id: 'gemini-3.5-flash-lite', label: { vi: 'Gemini 3.5 Flash-Lite (nhanh và nhẹ, có gói miễn phí)', en: 'Gemini 3.5 Flash-Lite (fast and light, free tier available)', zh: 'Gemini 3.5 Flash-Lite（快速轻量，有免费额度）' } },
  { id: 'gemini-4-neon', label: { vi: 'Gemini Neon (phân tích kỹ hơn, cần gói trả phí)', en: 'Gemini Neon (deeper analysis, paid tier only)', zh: 'Gemini Neon（分析更深入，需付费）' } },
];

/** Kiểm tra ngày 23/12/2026: developers.openai.com/api/docs/deprecations */
export const OPENAI_MODELS: AIModelOption[] = [
  { id: 'gpt-6-luna', label: { vi: 'GPT-6 Luna (mặc định, giá rẻ)', en: 'GPT-6 Luna (default, low cost)', zh: 'GPT-6 Luna（默认，价格低）' } },
  { id: 'gpt-6.2-sol', label: { vi: 'GPT-6.2 Sol (phân tích kỹ hơn, giá cao hơn)', en: 'GPT-6.2 Sol (deeper analysis, costs more)', zh: 'GPT-6.2 Sol（分析更深入，价格更高）' } },
];

/** Mô hình đã ngừng: chuyển sang loại Google đang tự chuyển tới, hoặc loại OpenAI khuyên dùng. Không tự nâng lên loại đắt hơn */
const RETIRED: Record<string, string> = {
  'gemini-2.5-flash': 'gemini-3.5-flash-lite',
  'gemini-2.5-flash-lite': 'gemini-3.5-flash-lite',
  'gemini-2.0-flash': 'gemini-3.5-flash-lite',
  'gemini-1.5-flash': 'gemini-3.5-flash-lite',
};

export function currentModel(provider: AIProvider, saved?: string | null): string {
  const list = provider === 'openai' ? OPENAI_MODELS : GEMINI_MODELS;
  const id = (saved && RETIRED[saved]) || saved;
  return list.find((m) => m.id === id)?.id ?? list[0].id;
}

/** Khóa OpenAI luôn bắt đầu bằng sk- */
export const keyOwner = (key: string): 'gemini' | 'openai' => (key.trim().startsWith('sk-') ? 'openai' : 'gemini');

const STORAGE_KEY_PROVIDER = 'ytc_user_ai_provider';
const STORAGE_KEY_API_KEY = 'ytc_user_ai_key';
const STORAGE_KEY_MODEL = 'ytc_user_ai_model';

export function getUserAIConfig(): UserAIConfig {
  if (typeof localStorage === 'undefined') return { provider: 'offline', apiKey: '', model: GEMINI_MODELS[0].id };
  const apiKey = (localStorage.getItem(STORAGE_KEY_API_KEY) || '').trim();
  const saved = localStorage.getItem(STORAGE_KEY_PROVIDER);
  const provider: AIProvider = saved === 'gemini' || saved === 'openai' || saved === 'offline' ? saved : apiKey ? 'gemini' : 'offline';
  return { provider, apiKey, model: currentModel(provider, localStorage.getItem(STORAGE_KEY_MODEL)) };
}

export function saveUserAIConfig(config: UserAIConfig): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(STORAGE_KEY_PROVIDER, config.provider);
  localStorage.setItem(STORAGE_KEY_API_KEY, config.apiKey.trim());
  if (config.model) localStorage.setItem(STORAGE_KEY_MODEL, config.model.trim());
}

export function clearUserAIConfig(): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY_PROVIDER);
  localStorage.removeItem(STORAGE_KEY_API_KEY);
  localStorage.removeItem(STORAGE_KEY_MODEL);
}

export type AIErrorKind = 'key' | 'quota' | 'model' | 'busy' | 'network' | 'refused' | 'cut' | 'timeout' | 'cancelled' | 'unknown';
export interface AIError {
  kind: AIErrorKind;
  /** Lời báo gốc của nhà cung cấp */
  detail?: string;
}
export type AIResult = { ok: true; text: string } | { ok: false; error: AIError };

export function errorKindOf(status: number, detail: string): AIErrorKind {
  if (status === 401 || status === 403 || /api key not valid|api_key_invalid|incorrect api key/i.test(detail)) return 'key';
  if (status === 429 || status === 402) return 'quota';
  if (status === 404) return 'model';
  if (status >= 500) return 'busy';
  return 'unknown';
}

export function aiErrorText({ kind, detail }: AIError): string {
  switch (kind) {
    case 'key':
      return tx({ vi: 'API Key không đúng hoặc chưa được cấp quyền. Hãy kiểm tra lại khóa.', en: 'The API key is wrong or lacks permission. Please check it.', zh: 'API Key 不正确或没有权限，请检查。' });
    case 'quota':
      return tx({ vi: 'Khóa này đã hết hạn mức hoặc hết tiền. Chờ một lát rồi thử lại, hoặc xem hạn mức trong tài khoản của nhà cung cấp.', en: 'This key is out of quota or credit. Wait and try again, or check your limits with the provider.', zh: '此 Key 的额度或余额已用完。请稍后重试，或到服务商账户查看限额。' });
    case 'model':
      return tx({ vi: 'Khóa này không dùng được mô hình đã chọn. Hãy chọn mô hình khác.', en: 'This key cannot use the chosen model. Please pick another one.', zh: '此 Key 无法使用所选模型，请更换模型。' });
    case 'busy':
      return tx({ vi: 'Nhà cung cấp AI đang quá tải. Hãy thử lại sau ít phút.', en: 'The AI provider is overloaded. Try again in a few minutes.', zh: 'AI 服务商繁忙，请几分钟后重试。' });
    case 'network':
      return tx({ vi: 'Không kết nối được tới nhà cung cấp AI. Hãy kiểm tra mạng.', en: 'Could not reach the AI provider. Please check your connection.', zh: '无法连接 AI 服务商，请检查网络。' });
    case 'refused':
      return tx({ vi: 'AI từ chối trả lời yêu cầu này. Hãy sửa lại phần câu hỏi.', en: 'The AI declined this request. Try rewording your question.', zh: 'AI 拒绝了此请求，请修改问题。' });
    case 'cut':
      return tx({ vi: 'Câu trả lời của AI bị ngắt giữa chừng hoặc sai định dạng. Hãy thử lại.', en: 'The AI answer was cut short or malformed. Please try again.', zh: 'AI 的回答不完整或格式有误，请重试。' });
    case 'timeout':
      return tx({ vi: 'AI trả lời quá lâu nên đã dừng. Hãy thử lại hoặc chọn mô hình nhanh hơn.', en: 'The AI took too long, so the request was stopped. Try again or pick a faster model.', zh: 'AI 响应时间过长，已停止。请重试或选择更快的模型。' });
    case 'cancelled':
      return tx({ vi: 'Đã hủy.', en: 'Cancelled.', zh: '已取消。' });
    default:
      return tx({ vi: `Nhà cung cấp AI báo lỗi: ${detail || 'không rõ'}.`, en: `The AI provider returned an error: ${detail || 'unknown'}.`, zh: `AI 服务商返回错误：${detail || 'unknown'}。` });
  }
}

export interface AIRequest {
  prompt: string;
  system?: string;
  images?: { base64: string; mimeType: string }[];
  /** Trả về JSON tự do */
  json?: boolean;
  /** Trả về JSON đúng khuôn này */
  schema?: Record<string, unknown>;
  effort: 'low' | 'medium';
  signal?: AbortSignal;
  timeoutMs?: number;
}

interface GeminiResponse {
  candidates?: { finishReason?: string; content?: { parts?: { text?: string; thought?: boolean }[] } }[];
  promptFeedback?: { blockReason?: string };
}
interface OpenAIResponse {
  choices?: { finish_reason?: string; message?: { content?: string | null; refusal?: string | null } }[];
}

const fail = (kind: AIErrorKind, detail?: string): AIResult => ({ ok: false, error: { kind, detail } });

export function readGemini(body: GeminiResponse): AIResult {
  const c = body.candidates?.[0];
  if (!c) return fail(body.promptFeedback?.blockReason ? 'refused' : 'cut');
  if (c.finishReason === 'MAX_TOKENS') return fail('cut');
  if (c.finishReason && c.finishReason !== 'STOP') return fail('refused', c.finishReason);
  const text = (c.content?.parts ?? []).filter((p) => !p.thought).map((p) => p.text ?? '').join('').trim();
  return text ? { ok: true, text } : fail('cut');
}

export function readOpenAI(body: OpenAIResponse): AIResult {
  const c = body.choices?.[0];
  if (c?.message?.refusal || c?.finish_reason === 'content_filter') return fail('refused');
  if (!c || c.finish_reason === 'length') return fail('cut');
  const text = (c.message?.content ?? '').trim();
  return text ? { ok: true, text } : fail('cut');
}

function buildRequest(config: UserAIConfig, req: AIRequest): { url: string; headers: Record<string, string>; body: unknown } {
  const model = currentModel(config.provider, config.model);
  const images = req.images ?? [];
  if (config.provider === 'gemini') {
    return {
      url: `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      // Khóa đi trong header, không nằm trong địa chỉ
      headers: { 'x-goog-api-key': config.apiKey.trim() },
      body: {
        ...(req.system ? { systemInstruction: { parts: [{ text: req.system }] } } : {}),
        contents: [{ role: 'user', parts: [{ text: req.prompt }, ...images.map((i) => ({ inlineData: { mimeType: i.mimeType, data: i.base64 } }))] }],
        generationConfig: {
          thinkingConfig: { thinkingLevel: req.effort.toUpperCase() },
          ...(req.json || req.schema ? { responseMimeType: 'application/json' } : {}),
          ...(req.schema ? { responseJsonSchema: req.schema } : {}),
        },
      },
    };
  }
  return {
    url: 'https://api.openai.com/v1/chat/completions',
    headers: { Authorization: `Bearer ${config.apiKey.trim()}` },
    body: {
      model,
      reasoning_effort: req.effort,
      messages: [
        ...(req.system ? [{ role: 'developer', content: req.system }] : []),
        {
          role: 'user',
          content: images.length
            ? [{ type: 'text', text: req.prompt }, ...images.map((i) => ({ type: 'image_url', image_url: { url: `data:${i.mimeType};base64,${i.base64}` } }))]
            : req.prompt,
        },
      ],
      ...(req.schema
        ? { response_format: { type: 'json_schema', json_schema: { name: 'report', strict: true, schema: req.schema } } }
        : req.json
          ? { response_format: { type: 'json_object' } }
          : {}),
    },
  };
}

/** Gọi nhà cung cấp mà người dùng đã chọn, bằng khóa của họ. Không ném lỗi */
export async function callUserAI(config: UserAIConfig, req: AIRequest): Promise<AIResult> {
  const { url, headers, body } = buildRequest(config, req);
  const ctrl = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    ctrl.abort();
  }, req.timeoutMs ?? 120_000);
  const cancel = () => ctrl.abort();
  if (req.signal?.aborted) cancel();
  req.signal?.addEventListener('abort', cancel);
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body), signal: ctrl.signal });
    const json = await res.json().catch(() => {
      if (ctrl.signal.aborted) throw new Error('aborted');
      return null;
    });
    if (!res.ok) {
      const detail = String(json?.error?.message ?? `HTTP ${res.status}`).slice(0, 300);
      return fail(errorKindOf(res.status, detail), detail);
    }
    return config.provider === 'gemini' ? readGemini(json ?? {}) : readOpenAI(json ?? {});
  } catch {
    return fail(timedOut ? 'timeout' : ctrl.signal.aborted ? 'cancelled' : 'network');
  } finally {
    clearTimeout(timer);
    req.signal?.removeEventListener('abort', cancel);
  }
}

export async function testUserAIKey(provider: AIProvider, apiKey: string, model?: string): Promise<{ success: boolean; message: string }> {
  if (provider === 'offline') return { success: true, message: tx({ vi: 'Chế độ miễn phí không cần API Key.', en: 'The free mode needs no API key.', zh: '免费模式无需 API Key。' }) };
  if (!apiKey.trim()) return { success: false, message: tx({ vi: 'Vui lòng nhập API Key.', en: 'Please enter an API key.', zh: '请输入 API Key。' }) };
  const res = await callUserAI({ provider, apiKey, model }, { prompt: 'Reply with the word OK.', effort: 'low', timeoutMs: 45_000 });
  return res.ok
    ? { success: true, message: tx({ vi: 'Kết nối thành công, khóa dùng được.', en: 'Connected. The key works.', zh: '连接成功，Key 可用。' }) }
    : { success: false, message: aiErrorText(res.error) };
}
