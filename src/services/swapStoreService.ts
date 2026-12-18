import type { SwapOffer } from '../types/index.ts';
import type { QuarantineTrackerEntry, SwapRequest } from '../features/swap/types.ts';
import { normalizeSwapImage } from '../engines/swap/swapEngine.ts';

const GUEST_ID_KEY = 'ytc_swap_guest_id_v1';
const OWNER_TOKENS_KEY = 'ytc_swap_owner_tokens_v1';
const SAVED_OFFERS_KEY = 'ytc_swap_saved_ids_v1';
const USER_OFFERS_KEY = 'ytc_user_swap_offers_v4';
const LEGACY_USER_OFFERS_KEY = 'ytc_user_swap_offers_v3';
const SWAP_REQUESTS_KEY = 'ytc_swap_requests_v1';
const QUARANTINE_TRACKER_KEY = 'ytc_swap_quarantine_tracker_v1';

function readJson<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function getOrCreateGuestSwapUserId(): string {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return 'usr-guest-session';
    const existing = window.localStorage.getItem(GUEST_ID_KEY);
    if (existing && existing.startsWith('usr-guest-')) {
      return existing;
    }
    const rand = Math.random().toString(36).slice(2, 10);
    const created = `usr-guest-${rand}`;
    window.localStorage.setItem(GUEST_ID_KEY, created);
    return created;
  } catch {
    return 'usr-guest-session';
  }
}

export function getOwnerTokensMap(): Record<string, string> {
  const data = readJson<Record<string, string>>(OWNER_TOKENS_KEY, {});
  return data && typeof data === 'object' ? data : {};
}

export function saveOwnerToken(offerId: string, token: string): void {
  if (!offerId || !token) return;
  const current = getOwnerTokensMap();
  current[offerId] = token;
  writeJson(OWNER_TOKENS_KEY, current);
}

export function generateOwnerToken(): string {
  return `tok_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
}

export function getSavedOfferIds(): string[] {
  const ids = readJson<string[]>(SAVED_OFFERS_KEY, []);
  return Array.isArray(ids) ? ids : [];
}

export function toggleSavedOfferId(offerId: string): string[] {
  const current = getSavedOfferIds();
  const exists = current.includes(offerId);
  const next = exists ? current.filter((id) => id !== offerId) : [offerId, ...current];
  writeJson(SAVED_OFFERS_KEY, next);
  return next;
}

export function getLocalUserOffers(): SwapOffer[] {
  const v4 = readJson<SwapOffer[]>(USER_OFFERS_KEY, []);
  if (Array.isArray(v4) && v4.length > 0) {
    return v4.map((item) => ({
      ...item,
      image_url: normalizeSwapImage(item.image_url),
    }));
  }

  // Migrate legacy v3 offers once if present
  const v3 = readJson<SwapOffer[]>(LEGACY_USER_OFFERS_KEY, []);
  if (Array.isArray(v3) && v3.length > 0) {
    const migrated = v3
      .filter((item) => item && typeof item.id === 'string')
      .map((item) => ({
        ...item,
        image_url: normalizeSwapImage(item.image_url),
        fulfillment_status: item.fulfillment_status || ('open' as const),
        quantity_total: item.quantity_total || 1,
        quantity_available: item.quantity_available ?? 1,
      }));
    writeJson(USER_OFFERS_KEY, migrated);
    return migrated;
  }

  return [];
}

export function saveLocalUserOffers(offers: SwapOffer[]): void {
  writeJson(USER_OFFERS_KEY, offers);
}

export function getLocalSwapRequests(): SwapRequest[] {
  const reqs = readJson<SwapRequest[]>(SWAP_REQUESTS_KEY, []);
  return Array.isArray(reqs) ? reqs : [];
}

export function saveLocalSwapRequests(reqs: SwapRequest[]): void {
  writeJson(SWAP_REQUESTS_KEY, reqs);
}

export function getQuarantineTracker(): QuarantineTrackerEntry[] {
  const entries = readJson<QuarantineTrackerEntry[]>(QUARANTINE_TRACKER_KEY, []);
  return Array.isArray(entries) ? entries : [];
}

export function saveQuarantineTracker(entries: QuarantineTrackerEntry[]): void {
  writeJson(QUARANTINE_TRACKER_KEY, entries);
}
