import { ArticleFullContent, ArticleReference } from '../types';

export const MICROGREENS_REFS: Record<string, ArticleReference> = {
  separation: { title: 'For a safe plate, don’t cross-contaminate. 7 tips to keep your food safe.', source: 'FoodSafety.gov', url: 'https://www.foodsafety.gov/sites/default/files/documents/fsem-infographic.pdf' },
  vt: { title: 'Introduction to Microgreen Production in Indoor Vertical Farms and Greenhouses', source: 'Virginia Cooperative Extension / Virginia Tech', url: 'https://www.pubs.ext.vt.edu/SPES/spes-756.html' },
  maryland: { title: 'Growing Microgreens and Baby Greens Indoors', source: 'University of Maryland Extension', url: 'https://extension.umd.edu/resource/growing-microgreens-and-baby-greens-indoors' },
  mississippi: { title: 'Growing Microgreens for the Mississippi Gardener', source: 'Mississippi State University Extension', url: 'https://extension.msstate.edu/publications/growing-microgreens-for-the-mississippi-gardener' },
  hygiene: { publishedDate: '2020-06', title: 'Microgreens and Produce Safety', source: 'University of Nevada, Reno Extension', url: 'https://extension.unr.edu/4h/pub.aspx?PubID=3468' },
  postharvest: { title: 'Post-Harvesting Handling', source: 'Cornell Small Farms Program — Harvest to Market Guide', url: 'https://smallfarms.cornell.edu/resources/harvest-to-market-guide/post-harvesting-handling/' },
  channels: { title: 'Strategic Marketing/Channel Assessment', source: 'Cornell Small Farms Program — Harvest to Market Guide', url: 'https://smallfarms.cornell.edu/resources/harvest-to-market-guide/f-strategic-marketing-channel-assessment/' },
  usu: { publishedDate: '2025-02-20', title: 'Grow Your Own Microgreens', source: 'Utah State University Extension', url: 'https://extension.usu.edu/yardandgarden/research/grow-your-own-microgreens' },
  florida: { title: 'Microgreens — Gardening Solutions', source: 'University of Florida IFAS Extension', url: 'https://gardeningsolutions.ifas.ufl.edu/plants/edibles/vegetables/microgreens/' },
  safety: { title: 'Sprouts and microgreens (updated July 6, 2026)', source: 'Gouvernement du Québec', url: 'https://www.quebec.ca/en/health/nutrition/food-safety-risk-prevention/food-safety/preparing-cooking-food-safely/food-handling-precautions/sprouts-microgreens' },
  fda: { title: 'Selecting and Serving Produce Safely', source: 'US Food and Drug Administration', url: 'https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-produce-safely' },
  purdue: { title: 'Microgreens — FoodLink', source: 'Purdue Extension', url: 'https://extension.purdue.edu/foodlink/food.php?food=microgreens' },
  mushroom: { title: '2. Seven Stages of Cultivation', source: 'Cornell Small Farms Program', url: 'https://smallfarms.cornell.edu/resources/methods-of-commercial-mushroom-cultivation-in-the-northeastern-united-states/2-seven-stages-of-cultivation/' },
  oyster: { title: 'D.I.Y. FunGuide: Grow Your Own Oyster Mushrooms at Home', source: 'University of Florida IFAS Extension', url: 'https://ask.ifas.ufl.edu/publication/ss662' },
  economics: { title: 'Indoor Mushroom Grower Scenario Research Report', source: 'Cornell Small Farms Program', url: 'https://smallfarms.cornell.edu/resources/indoor-production/indoor-mushroom-grower-scenario-research-report/' },
  budget: { title: 'Enterprise Budgeting', source: 'University of Maryland Extension', url: 'https://www.extension.umd.edu/resource/enterprise-budgeting' },
};

type Pair = [string, string];
type Four = [string, string, string, string];
type Five = [string, string, string, string, string];
export type MicrogreensGuide = {
  slug: string; id?: string; pillar?: boolean; group?: string;
  title: Pair; subtitle: Pair; excerpt: Pair; answer: Pair; topics: string[];
  cover: string; alt: Pair; minutes: number; botanicalName?: string;
  metrics: Five[]; steps: Four[]; sections: Four[]; faqs: Four[];
  safety?: Pair; sources: string[]; related: string[];
};
export function microgreensGuide(g: MicrogreensGuide): ArticleFullContent {
  return {
    id: g.id || `art-microgreens-${g.slug}`, slug: g.slug, categorySlug: 'canh-tac-sieu-toc',
    subcategorySlug: g.group, isPillar: g.pillar || false,
    titleVi: g.title[0], titleEn: g.title[1], subtitleVi: g.subtitle[0], subtitleEn: g.subtitle[1],
    excerptVi: g.excerpt[0], excerptEn: g.excerpt[1], directAnswerSnippetVi: g.answer[0], directAnswerSnippetEn: g.answer[1],
    authorName: 'Ban biên tập Yêu Trồng Cây', authorRoleVi: 'Nội dung biên tập dựa trên nguồn tham khảo', authorRoleEn: 'Source-based editorial guidance',
    lastUpdated: '2026-12-05', readTimeMinutes: g.minutes, tags: g.topics,
    coverImage: g.cover, coverImageAltVi: g.alt[0], coverImageAltEn: g.alt[1],
    coverImageCaptionVi: 'Minh họa AI cho bài hướng dẫn; không phải ảnh khảo sát, thử nghiệm hoặc bằng chứng về năng suất và an toàn thực phẩm.',
    coverImageCaptionEn: 'AI illustration for this guide; not a field or experimental photograph or evidence of yield or food safety.',
    coverImageCredit: 'Yêu Trồng Cây · OpenAI ImageGen', coverImageLicense: 'AI-generated editorial illustration',
    scientificData: { botanicalName: g.botanicalName, keyMetrics: g.metrics.map(([labelVi, labelEn, value, noteVi, noteEn]) => ({ labelVi, labelEn, value, noteVi, noteEn })) },
    sopStepsVi: g.steps.map(([title, description], i) => ({ step: i + 1, title, description })),
    sopStepsEn: g.steps.map(([, , title, description], i) => ({ step: i + 1, title, description })),
    deepContentVi: g.sections.map(([heading, body]) => `### ${heading}\n\n${body}`).join('\n\n'),
    deepContentEn: g.sections.map(([, , heading, body]) => `### ${heading}\n\n${body}`).join('\n\n'),
    faqsVi: g.faqs.map(([question, answer]) => ({ question, answer })),
    faqsEn: g.faqs.map(([, , question, answer]) => ({ question, answer })),
    urbanSafetyNoticeVi: g.safety?.[0] || 'Tự trồng không đồng nghĩa với an toàn khi ăn sống. Dùng hạt đúng mục đích, nước phù hợp chế biến thực phẩm và dụng cụ sạch; không ăn hay bán khay có dấu hiệu hư hỏng. Nhóm dễ bị ngộ độc cần tránh sprouts sống hoặc chưa chín kỹ.',
    urbanSafetyNoticeEn: g.safety?.[1] || 'Homegrown does not mean safe to eat raw. Use seeds intended for the purpose, water suitable for food preparation and clean tools; do not eat or sell deteriorating trays. Vulnerable groups should avoid raw or lightly cooked sprouts.',
    references: g.sources.map(key => MICROGREENS_REFS[key]), relatedArticleSlugs: g.related,
  };
}
