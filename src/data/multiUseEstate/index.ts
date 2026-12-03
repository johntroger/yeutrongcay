import { ESTATE_PILLARS } from './pillars.ts';
import { ESTATE_ARTICLES } from './articles.ts';
import { EstateArticle, EstatePillar, EstatePillarId } from './types.ts';

export * from './types.ts';
export { ESTATE_PILLARS, ESTATE_ARTICLES };

export function getEstatePillarById(pillarId: EstatePillarId | string): EstatePillar | undefined {
  return ESTATE_PILLARS.find((p) => p.id === pillarId);
}

export function getEstateArticleBySlug(slug: string): EstateArticle | undefined {
  return ESTATE_ARTICLES.find((a) => a.slug === slug);
}

export function getEstateArticlesByPillar(pillarId: EstatePillarId | 'all'): EstateArticle[] {
  if (pillarId === 'all') return ESTATE_ARTICLES;
  return ESTATE_ARTICLES.filter((a) => a.pillarId === pillarId);
}

export function getRelatedEstateArticles(currentSlug: string, limit = 3): EstateArticle[] {
  return ESTATE_ARTICLES.filter((a) => a.slug !== currentSlug).slice(0, limit);
}
