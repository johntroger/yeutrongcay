/**
 * GỌI API KÈM DANH TÍNH ĐÃ XÁC MINH
 * - Thành viên: gửi Firebase ID token để máy chủ tự xác minh, không tin user_id do trình duyệt gửi.
 * - Khách: gửi một khóa ngẫu nhiên lưu trên máy, dùng để nhận lại tin và câu hỏi của chính mình.
 * Firebase chỉ được tải khi trình duyệt đang có phiên đăng nhập thật.
 */
import { tx } from '../utils/localeUtils.ts';

const GUEST_KEY_STORAGE = 'ytc_guest_key_v1';
const SAVE_ERROR_EVENT = 'ytc_save_error';
const BACKGROUND_NOTICE_GAP_MS = 30000;

export class NotSignedInError extends Error {
  constructor() {
    super(
      tx({
        vi: 'Vui lòng đăng nhập để lưu lên máy chủ.',
        en: 'Please sign in to save to the server.',
        zh: '请登录后再保存到服务器。',
      })
    );
    this.name = 'NotSignedInError';
  }
}

let memoryGuestKey = '';

function getGuestKey(): string {
  try {
    const saved = localStorage.getItem(GUEST_KEY_STORAGE);
    if (saved && /^[A-Za-z0-9]{32,64}$/.test(saved)) return saved;
  } catch {
    if (memoryGuestKey) return memoryGuestKey;
  }
  const bytes = crypto.getRandomValues(new Uint8Array(24));
  memoryGuestKey = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  try {
    localStorage.setItem(GUEST_KEY_STORAGE, memoryGuestKey);
  } catch {
    // Chế độ riêng tư chặn lưu trữ: khóa chỉ sống trong phiên này
  }
  return memoryGuestKey;
}

/** Có phiên đăng nhập thật (không tính tài khoản trải nghiệm có mã bắt đầu bằng "usr-") */
export function hasMemberSession(): boolean {
  try {
    const raw = localStorage.getItem('ytc_user');
    const id = raw ? JSON.parse(raw)?.id : '';
    return typeof id === 'string' && id !== '' && !id.startsWith('usr-');
  } catch {
    return false;
  }
}

async function getMemberToken(): Promise<string | null> {
  if (!hasMemberSession()) return null;
  try {
    const { getCurrentIdToken } = await import('./firebaseClient.ts');
    return await getCurrentIdToken();
  } catch {
    return null;
  }
}

/** fetch kèm danh tính. Với requireUser, khách nhận NotSignedInError mà không gọi mạng. */
export async function authFetch(
  url: string,
  init: RequestInit = {},
  options: { requireUser?: boolean } = {}
): Promise<Response> {
  if (options.requireUser && !hasMemberSession()) throw new NotSignedInError();
  const token = await getMemberToken();
  const headers = new Headers(init.headers);
  headers.set('X-Guest-Key', getGuestKey());
  if (token) headers.set('X-User-Token', token);
  return fetch(url, { ...init, headers });
}

export function authPostJson(
  url: string,
  body: unknown,
  options: { requireUser?: boolean } = {}
): Promise<Response> {
  return authFetch(
    url,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    },
    options
  );
}

/** Thông điệp lỗi cho người dùng. Máy chủ chỉ trả tiếng Việt nên bản EN/ZH dùng câu chung. */
export function saveErrorText(serverMessage?: string): string {
  return tx({
    vi: serverMessage || 'Chưa lưu được lên máy chủ. Vui lòng kiểm tra kết nối và thử lại.',
    en: 'Your change was not saved to the server. Please check your connection and try again.',
    zh: '您的更改尚未保存到服务器，请检查网络后重试。',
  });
}

/** Hiện thông báo lỗi lưu ở mọi trang (component SaveErrorNotice lắng nghe) */
export function notifySaveError(message: string = saveErrorText()): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(SAVE_ERROR_EVENT, { detail: message }));
}

let lastBackgroundNotice = 0;

/** Dùng cho thao tác nền lặp nhiều lần (tưới, bón): tối đa một thông báo mỗi 30 giây */
export function notifyBackgroundSaveError(): void {
  if (Date.now() - lastBackgroundNotice < BACKGROUND_NOTICE_GAP_MS) return;
  lastBackgroundNotice = Date.now();
  notifySaveError();
}

export function onSaveError(handler: (message: string) => void): () => void {
  const listener = (e: Event) => handler(String((e as CustomEvent).detail || saveErrorText()));
  window.addEventListener(SAVE_ERROR_EVENT, listener);
  return () => window.removeEventListener(SAVE_ERROR_EVENT, listener);
}
