/**
 * Cloudflare Worker — AI Thị Giác Cộng Đồng (Yêu Trồng Cây)
 * - Xác thực HMAC-SHA256 token ngắn hạn (60 giây) do Plesk PHP (api/clinic_ai_token.php) ký
 * - Khóa CORS chặt theo ALLOWED_ORIGINS
 * - Gọi Cloudflare Workers AI Vision model trên Evidence Pack + 1 ảnh <= 768px
 */

interface Env {
  AI: {
    run: (model: string, input: Record<string, unknown>) => Promise<unknown>;
  };
  CLINIC_CF_AI_SECRET: string;
  ALLOWED_ORIGINS?: string;
}

interface ClinicRequestBody {
  prompt?: string;
  imageBase64?: string;
  mimeType?: string;
  lang?: string;
}

const PRIMARY_VISION_MODEL = '@cf/meta/llama-3.2-11b-vision-instruct';
const FALLBACK_VISION_MODEL = '@cf/llava-hf/llava-1.5-7b-hf';

function base64UrlToUint8Array(b64url: string): Uint8Array {
  const padded = b64url.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (b64url.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function uint8ArrayToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function verifyHmacToken(
  token: string,
  secret: string
): Promise<{ valid: boolean; reason?: string }> {
  const parts = token.split('.');
  if (parts.length !== 2) {
    return { valid: false, reason: 'Malformed token' };
  }
  const [encodedPayload, providedSig] = parts;
  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const expectedBuf = await crypto.subtle.sign('HMAC', key, encoder.encode(encodedPayload));
  const expectedSig = uint8ArrayToBase64Url(new Uint8Array(expectedBuf));

  if (expectedSig.length !== providedSig.length) {
    return { valid: false, reason: 'Invalid signature' };
  }

  // Constant-time comparison
  let diff = 0;
  for (let i = 0; i < expectedSig.length; i++) {
    diff |= expectedSig.charCodeAt(i) ^ providedSig.charCodeAt(i);
  }
  if (diff !== 0) {
    return { valid: false, reason: 'Invalid signature' };
  }

  try {
    const payloadBytes = base64UrlToUint8Array(encodedPayload);
    const payloadText = new TextDecoder().decode(payloadBytes);
    const parsed = JSON.parse(payloadText) as { exp?: number; sub?: string };
    const now = Math.floor(Date.now() / 1000);
    if (!parsed.exp || parsed.exp < now) {
      return { valid: false, reason: 'Token expired' };
    }
    if (!parsed.sub) {
      return { valid: false, reason: 'Missing subject' };
    }
    return { valid: true };
  } catch {
    return { valid: false, reason: 'Invalid payload' };
  }
}

function buildCorsHeaders(origin: string | null, allowedRaw?: string): Record<string, string> {
  const allowed = (allowedRaw || 'https://yeutrongcay.com')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const allowOrigin = origin && allowed.includes(origin) ? origin : allowed[0];
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Vary': 'Origin',
  };
}

function extractTextFromAIResponse(raw: unknown): string {
  if (!raw || typeof raw !== 'object') return '';
  const obj = raw as Record<string, unknown>;
  if (typeof obj.response === 'string') return obj.response;
  if (typeof obj.description === 'string') return obj.description;
  if (Array.isArray(obj.choices) && obj.choices.length > 0) {
    const first = obj.choices[0] as { message?: { content?: string } };
    if (first?.message?.content) return first.message.content;
  }
  return '';
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get('Origin');
    const corsHeaders = buildCorsHeaders(origin, env.ALLOWED_ORIGINS);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ success: false, error: 'Method not allowed' }), {
        status: 405,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (!env.CLINIC_CF_AI_SECRET) {
      return new Response(JSON.stringify({ success: false, error: 'Worker secret not configured' }), {
        status: 503,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const authHeader = request.headers.get('Authorization') || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const verified = await verifyHmacToken(token, env.CLINIC_CF_AI_SECRET);
    if (!verified.valid) {
      return new Response(
        JSON.stringify({ success: false, error: verified.reason || 'Unauthorized' }),
        {
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    let body: ClinicRequestBody;
    try {
      body = (await request.json()) as ClinicRequestBody;
    } catch {
      return new Response(JSON.stringify({ success: false, error: 'Invalid JSON body' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const prompt = (body.prompt || '').trim();
    if (!prompt) {
      return new Response(JSON.stringify({ success: false, error: 'Missing prompt' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const hasImage = Boolean(body.imageBase64 && body.imageBase64.length > 50);
    const mimeType = body.mimeType || 'image/webp';

    try {
      let text = '';

      if (hasImage && body.imageBase64) {
        const dataUri = `data:${mimeType};base64,${body.imageBase64}`;
        try {
          const primaryRes = await env.AI.run(PRIMARY_VISION_MODEL, {
            messages: [
              {
                role: 'user',
                content: [
                  { type: 'text', text: prompt },
                  { type: 'image_url', image_url: { url: dataUri } },
                ],
              },
            ],
            max_tokens: 900,
            temperature: 0.2,
          });
          text = extractTextFromAIResponse(primaryRes);
        } catch {
          // Fallback to LLaVA binary array format
          const binary = atob(body.imageBase64);
          const imageBytes = Array.from({ length: binary.length }, (_, i) => binary.charCodeAt(i));
          const fallbackRes = await env.AI.run(FALLBACK_VISION_MODEL, {
            image: imageBytes,
            prompt,
            max_tokens: 900,
          });
          text = extractTextFromAIResponse(fallbackRes);
        }
      } else {
        const textOnlyRes = await env.AI.run(PRIMARY_VISION_MODEL, {
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 900,
          temperature: 0.2,
        });
        text = extractTextFromAIResponse(textOnlyRes);
      }

      if (!text) {
        return new Response(JSON.stringify({ success: false, error: 'Empty AI response' }), {
          status: 502,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      return new Response(JSON.stringify({ success: true, text }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      return new Response(JSON.stringify({ success: false, error: `Workers AI error: ${msg}` }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
  },
};
