/** Phần dữ liệu của trang trao đổi cây chỉ nằm trên máy người dùng */
import type { QuarantineTrackerEntry, SwapOfferDraft } from '../features/swap/types.ts';

const OWNER_TOKENS_KEY = 'ytc_swap_owner_tokens_v1';
const SAVED_OFFERS_KEY = 'ytc_swap_saved_ids_v1';
const QUARANTINE_TRACKER_KEY = 'ytc_swap_quarantine_tracker_v1';
const WISHES_KEY = 'ytc_swap_wishes_v1';
const DRAFT_KEY = 'ytc_swap_draft_v1';
const PROFILE_KEY = 'ytc_swap_profile_v1';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? ((JSON.parse(raw) as T) ?? fallback) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Trình duyệt chặn hoặc hết chỗ lưu: bỏ qua, trang vẫn dùng được
  }
}

const readList = <T,>(key: string): T[] => {
  const v = readJson<unknown>(key, []);
  return Array.isArray(v) ? (v as T[]) : [];
};

export function getOwnerTokensMap(): Record<string, string> {
  const data = readJson<Record<string, string>>(OWNER_TOKENS_KEY, {});
  return typeof data === 'object' && !Array.isArray(data) ? data : {};
}

export function saveOwnerToken(offerId: string, token: string): void {
  writeJson(OWNER_TOKENS_KEY, { ...getOwnerTokensMap(), [offerId]: token });
}

/** Mã bí mật chứng minh ai là chủ tin khi người đăng chưa có tài khoản */
export function generateOwnerToken(): string {
  return `tok_${[...crypto.getRandomValues(new Uint8Array(24))].map((b) => b.toString(16).padStart(2, '0')).join('')}`;
}

export const getSavedOfferIds = (): string[] => readList<string>(SAVED_OFFERS_KEY);

export function toggleSavedOfferId(offerId: string): string[] {
  const current = getSavedOfferIds();
  const next = current.includes(offerId) ? current.filter((id) => id !== offerId) : [offerId, ...current];
  writeJson(SAVED_OFFERS_KEY, next);
  return next;
}

export const getQuarantineTracker = (): QuarantineTrackerEntry[] => readList<QuarantineTrackerEntry>(QUARANTINE_TRACKER_KEY);
export const saveQuarantineTracker = (entries: QuarantineTrackerEntry[]): void => writeJson(QUARANTINE_TRACKER_KEY, entries);

export const getWishes = (): string[] => readList<string>(WISHES_KEY).filter((w) => typeof w === 'string');
export const saveWishes = (wishes: string[]): void => writeJson(WISHES_KEY, wishes);

export const getOfferDraft = (): Partial<SwapOfferDraft> | null => readJson<Partial<SwapOfferDraft> | null>(DRAFT_KEY, null);
export const saveOfferDraft = (draft: Partial<SwapOfferDraft> | null): void => writeJson(DRAFT_KEY, draft);

export interface SwapProfile {
  name: string;
  contact: string;
}
/** Tên và liên hệ lần trước, để điền sẵn vào lần sau */
export const getSwapProfile = (): SwapProfile => ({ name: '', contact: '', ...readJson<Partial<SwapProfile>>(PROFILE_KEY, {}) });
export const saveSwapProfile = (p: SwapProfile): void => writeJson(PROFILE_KEY, p);
