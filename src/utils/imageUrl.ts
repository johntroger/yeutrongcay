export const SITE_ORIGIN = 'https://yeutrongcay.com';

/**
 * Chuẩn hóa đường dẫn ảnh (nội bộ dạng `/...` hoặc URL ngoài `https://...`)
 * thành URL tuyệt đối dùng cho OpenGraph, JSON-LD và metadata.
 */
export function resolveAbsoluteImageUrl(
  imagePath?: string | null,
  fallbackPath = '/logo.jpg'
): string {
  const raw = (imagePath ?? '').trim();
  if (!raw) {
    const fb = fallbackPath.startsWith('/') ? fallbackPath : `/${fallbackPath}`;
    return `${SITE_ORIGIN}${fb}`;
  }
  if (/^https?:\/\//i.test(raw)) {
    return raw;
  }
  if (raw.startsWith('//')) {
    return `https:${raw}`;
  }
  const normalizedPath = raw.startsWith('/') ? raw : `/${raw}`;
  return `${SITE_ORIGIN}${normalizedPath}`;
}
