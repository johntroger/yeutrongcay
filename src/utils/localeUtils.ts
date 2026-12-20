export type Language = 'vi' | 'en' | 'zh';

export const LANGUAGE_STORAGE_KEY = 'ytc_language';
export const DEFAULT_LANGUAGE: Language = 'vi';

export function isEnPathname(pathname?: string): boolean {
  const path =
    pathname ?? (typeof window !== 'undefined' ? window.location.pathname || '/' : '/');
  return /^\/en(\/|$)/i.test(path);
}

export function isZhPathname(pathname?: string): boolean {
  const path =
    pathname ?? (typeof window !== 'undefined' ? window.location.pathname || '/' : '/');
  return /^\/zh(\/|$)/i.test(path);
}

export function detectPathnameLanguage(pathname?: string): Language {
  if (isZhPathname(pathname)) return 'zh';
  if (isEnPathname(pathname)) return 'en';
  return 'vi';
}

export function stripLocalePrefix(pathname: string): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const cleaned = normalized.replace(/^\/(?:en|zh)(?=\/|$)/i, '');
  return cleaned === '' ? '/' : cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

export function withEnPrefix(pathname: string): string {
  const base = stripLocalePrefix(pathname);
  return base === '/' ? '/en/' : `/en${base}`;
}

export function withZhPrefix(pathname: string): string {
  const base = stripLocalePrefix(pathname);
  return base === '/' ? '/zh/' : `/zh${base}`;
}

export function withLocalePrefix(pathname: string, lang: Language): string {
  if (lang === 'zh') return withZhPrefix(pathname);
  if (lang === 'en') return withEnPrefix(pathname);
  return stripLocalePrefix(pathname);
}

/**
 * Standalone trilingual inline helper for both React components and plain TS modules.
 * Strict Language Purity Matrix:
 * - zh: Simplified Chinese (fallback to English, NEVER Vietnamese)
 * - en: English ONLY
 * - vi: Vietnamese (fallback to English if missing)
 */
export function tx<T>(variants: { vi: T; en: T; zh?: T }): T {
  const active =
    typeof window !== 'undefined' ? detectPathnameLanguage(window.location.pathname) : DEFAULT_LANGUAGE;
  if (active === 'zh') return variants.zh ?? variants.en;
  if (active === 'en') return variants.en;
  return variants.vi;
}

