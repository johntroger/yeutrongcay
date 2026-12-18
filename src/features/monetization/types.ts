import type { HubArticleMeta } from '../../engines/monetization/greenEconomyHubEngine.ts';

export type MonetizationHubTabId =
  | 'overview'
  | 'matcher'
  | 'simulator'
  | 'tools'
  | 'library';

export type { HubArticleMeta };

export interface HubMetadataSnapshot {
  totalArticles: number;
  countsByCategory: Record<string, number>;
  categoryImages: Record<string, string>;
  articles: HubArticleMeta[];
}
