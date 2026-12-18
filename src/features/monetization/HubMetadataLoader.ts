import type { HubArticleMeta, HubMetadataSnapshot } from './types.ts';

const SITE_ORIGIN = 'https://yeutrongcay.com';
const TITLE_SUFFIX = / \| Yêu Trồng Cây$/;
const FALLBACK_COVER = '/yeutrongcay-nong-nghiep-so.jpg';

let cachedSnapshot: HubMetadataSnapshot | null = null;

function toSameOriginImage(url?: string): string {
  if (!url) return FALLBACK_COVER;
  if (url.startsWith(SITE_ORIGIN)) {
    return url.slice(SITE_ORIGIN.length) || FALLBACK_COVER;
  }
  return url;
}

interface RawMetaEntry {
  title?: string;
  description?: string;
  image?: string;
  lastmod?: string;
}

export async function loadHubMetadata(): Promise<HubMetadataSnapshot> {
  if (cachedSnapshot) return cachedSnapshot;

  const mod = await import('../../../api/monetization_metadata.json');
  const raw = (mod.default || mod) as {
    categories?: Record<string, RawMetaEntry>;
    articles?: Record<string, RawMetaEntry>;
  };

  const categoryImages: Record<string, string> = {};
  for (const [slug, meta] of Object.entries(raw.categories || {})) {
    categoryImages[slug] = toSameOriginImage(meta.image);
  }

  const countsByCategory: Record<string, number> = {};
  const articles: HubArticleMeta[] = [];

  for (const [key, meta] of Object.entries(raw.articles || {})) {
    const slashIdx = key.indexOf('/');
    if (slashIdx <= 0) continue;
    const categorySlug = key.slice(0, slashIdx);
    const slug = key.slice(slashIdx + 1);
    countsByCategory[categorySlug] = (countsByCategory[categorySlug] || 0) + 1;

    articles.push({
      id: key,
      path: `/${key}`,
      categorySlug,
      slug,
      title: String(meta.title || slug).replace(TITLE_SUFFIX, ''),
      description: String(meta.description || ''),
      image: toSameOriginImage(meta.image),
      lastmod: String(meta.lastmod || '2026-11-08')
    });
  }

  articles.sort(
    (a, b) =>
      b.lastmod.localeCompare(a.lastmod) || a.title.localeCompare(b.title, 'vi')
  );

  cachedSnapshot = {
    totalArticles: articles.length,
    countsByCategory,
    categoryImages,
    articles
  };

  return cachedSnapshot;
}
