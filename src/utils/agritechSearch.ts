import { AgritechCompany } from '../types/agritech.ts';
import { normalizeVietnamese } from './searchUtils.ts';

/**
 * Kiểm tra công ty Agritech có khớp từ khóa tìm kiếm (hỗ trợ có dấu, không dấu, song ngữ, đa từ khóa).
 */
export function matchAgritechCompany(company: AgritechCompany, query: string): boolean {
  if (!query || !query.trim()) return true;
  const normQuery = normalizeVietnamese(query);
  const full = normalizeVietnamese(
    [
      company.name,
      company.tagline,
      company.taglineEn,
      company.excerpt,
      company.excerptEn,
      company.category,
      company.categoryEn,
      company.companyType,
      company.regions.join(' '),
      company.headquarters,
      company.headquartersEn,
      company.solutions.join(' '),
      company.solutionsEn.join(' '),
      company.targetSectors.join(' '),
      company.parentGroup || '',
      company.tags.join(' '),
      company.slug,
    ].join(' '),
  );

  if (full.includes(normQuery)) return true;
  const tokens = normQuery.split(/\s+/).filter(Boolean);
  return tokens.length > 1 && tokens.every((t) => full.includes(t));
}

/**
 * Chấm điểm và xếp hạng công ty Agritech phù hợp cho autocomplete / tìm nhanh.
 */
export function searchAgritechCompanies(
  items: AgritechCompany[],
  query: string,
  limit = 6,
): AgritechCompany[] {
  if (!query || !query.trim()) return [];
  const normQuery = normalizeVietnamese(query);
  const tokens = normQuery.split(/\s+/).filter(Boolean);
  const scored: { item: AgritechCompany; score: number }[] = [];

  for (const item of items) {
    const normName = normalizeVietnamese(item.name);
    const normTagline = normalizeVietnamese(`${item.tagline} ${item.taglineEn}`);
    const normCat = normalizeVietnamese(`${item.category} ${item.categoryEn}`);
    const normSolutions = normalizeVietnamese(
      `${item.solutions.join(' ')} ${item.solutionsEn.join(' ')}`,
    );
    const normTags = normalizeVietnamese(
      `${item.tags.join(' ')} ${item.regions.join(' ')} ${item.parentGroup || ''} ${item.targetSectors.join(' ')}`,
    );
    const full = `${normName} ${normTagline} ${normCat} ${normSolutions} ${normTags} ${item.slug}`;

    let score = 0;
    if (normName === normQuery) score += 100;
    else if (normName.startsWith(normQuery)) score += 70;
    else if (normName.includes(normQuery)) score += 45;

    if (normTags.includes(normQuery) || item.slug.includes(normQuery)) score += 30;
    if (normSolutions.includes(normQuery)) score += 24;
    if (normCat.includes(normQuery) || normTagline.includes(normQuery)) score += 18;

    if (score === 0 && tokens.length > 1 && tokens.every((t) => full.includes(t))) {
      score += 15;
    }

    if (score > 0) {
      scored.push({ item, score: score + (item.featured ? 8 : 0) });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.item);
}
