import rawCatalog from '../data/agritechNewsCatalog.json';
import { awardKarmaPoints } from './karmaService.ts';
import type {
  AgritechNewsBodyLocale,
  AgritechNewsBodyPayload,
  AgritechNewsCatalogFile,
  AgritechNewsCatalogRecord,
  AgritechNewsFocusTag,
  LocalizedAgritechNewsItem,
  NewsCadence,
} from '../types/agritechNews.ts';
import { tx } from '../utils/localeUtils.ts';
import { ensureZhDataset, getZhAgritechNews, getZhAgritechNewsBody } from './zhContentService.ts';

export const CADENCE_META: Record<
  NewsCadence,
  {
    path: string;
    badgeClass: string;
    accentColor: string;
    vi: string;
    en: string;
    zh: string;
    shortVi: string;
    shortEn: string;
    shortZh: string;
  }
> = {
  daily: {
    path: '/tin-nong-nghiep-cnc/theo-ngay',
    badgeClass:
      'bg-sky-500/15 text-sky-700 border-sky-500/30 dark:bg-sky-900/40 dark:text-sky-300 dark:border-sky-700/60',
    accentColor: '#0284C7',
    vi: 'Theo Ngày',
    en: 'Daily Briefs',
    zh: '每日简报',
    shortVi: 'NGÀY',
    shortEn: 'DAILY',
    shortZh: '日报',
  },
  weekly: {
    path: '/tin-nong-nghiep-cnc/theo-tuan',
    badgeClass:
      'bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-700/60',
    accentColor: '#15803D',
    vi: 'Theo Tuần',
    en: 'Weekly Digests',
    zh: '每周综述',
    shortVi: 'TUẦN',
    shortEn: 'WEEKLY',
    shortZh: '周报',
  },
  monthly: {
    path: '/tin-nong-nghiep-cnc/theo-thang',
    badgeClass:
      'bg-violet-500/15 text-violet-700 border-violet-500/30 dark:bg-violet-900/40 dark:text-violet-300 dark:border-violet-700/60',
    accentColor: '#7C3AED',
    vi: 'Theo Tháng',
    en: 'Monthly Reports',
    zh: '月度报告',
    shortVi: 'THÁNG',
    shortEn: 'MONTHLY',
    shortZh: '月报',
  },
  yearly: {
    path: '/tin-nong-nghiep-cnc/theo-nam',
    badgeClass:
      'bg-amber-500/15 text-amber-800 border-amber-500/30 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-700/60',
    accentColor: '#D97706',
    vi: 'Theo Năm',
    en: 'Annual Yearbooks',
    zh: '年度年鉴',
    shortVi: 'NĂM',
    shortEn: 'ANNUAL',
    shortZh: '年报',
  },
};

export const AGRITECH_FOCUS_TAGS: Record<
  AgritechNewsFocusTag,
  { color: string; vi: string; en: string; zh: string }
> = {
  'iot-cam-bien-tu-dong': {
    color: '#0F766E',
    vi: 'IoT, Cảm biến & Tự động hóa',
    en: 'IoT, Sensors & Automation',
    zh: '物联网、传感器与自动化',
  },
  'nha-mang-thuy-canh': {
    color: '#15803D',
    vi: 'Nhà màng, Thủy canh & Farm thẳng đứng',
    en: 'Greenhouses, Hydroponics & Vertical Farms',
    zh: '温室、水培与垂直农场',
  },
  'ai-drone-robot': {
    color: '#0284C7',
    vi: 'AI, Drone & Robot nông nghiệp',
    en: 'Agricultural AI, Drones & Robotics',
    zh: '农业 AI、无人机与机器人',
  },
  'cong-nghe-sinh-hoc-giong': {
    color: '#7C3AED',
    vi: 'Công nghệ sinh học & Giống mới',
    en: 'Biotech, Bio-inputs & Seed Genetics',
    zh: '生物技术、生物投入品与育种',
  },
  'truy-xuat-chuoi-lanh': {
    color: '#D97706',
    vi: 'Truy xuất nguồn gốc & Chuỗi lạnh',
    en: 'Traceability & Cold Chain',
    zh: '溯源与冷链物流',
  },
  'thuy-san-chan-nuoi-cnc': {
    color: '#0369A1',
    vi: 'Thủy sản & Chăn nuôi CNC',
    en: 'AquaTech & Smart Livestock',
    zh: '智慧水产与畜牧科技',
  },
  'chinh-sach-dau-tu-tin-chi-carbon': {
    color: '#047857',
    vi: 'Chính sách, Đầu tư & Nông nghiệp xanh',
    en: 'Policy, Funding & Carbon Farming',
    zh: '政策、投融资与碳汇农业',
  },
};

export const FOCUS_TAG_ORDER: AgritechNewsFocusTag[] = [
  'iot-cam-bien-tu-dong',
  'nha-mang-thuy-canh',
  'ai-drone-robot',
  'cong-nghe-sinh-hoc-giong',
  'truy-xuat-chuoi-lanh',
  'thuy-san-chan-nuoi-cnc',
  'chinh-sach-dau-tu-tin-chi-carbon',
];

function localizeRecord(
  rec: AgritechNewsCatalogRecord,
  lang: 'vi' | 'en' | 'zh',
): LocalizedAgritechNewsItem {
  const baseLoc = lang !== 'vi' ? rec.en || rec.vi : rec.vi;
  const zhOv = lang === 'zh' ? getZhAgritechNews(rec.slug) : undefined;
  const loc = zhOv ? { ...baseLoc, ...zhOv } : baseLoc;
  return {
    slug: rec.slug,
    published_at: rec.published_at,
    reading_minutes: rec.reading_minutes,
    author_name: rec.author_name,
    featured_image: rec.featured_image,
    featured_image_alt: loc.featured_image_alt,
    featured_image_caption: loc.featured_image_caption,
    cadence: rec.cadence,
    period_key: rec.period_key,
    period_range: rec.period_range,
    focus_tags: rec.focus_tags,
    chart_count: rec.chart_count,
    title: loc.title,
    excerpt: loc.excerpt,
    tldr: loc.tldr,
    seo_title: loc.seo_title,
    seo_description: loc.seo_description,
    kpi_strip: loc.kpi_strip || [],
  };
}

export function getAgritechNewsList(lang: 'vi' | 'en' | 'zh'): LocalizedAgritechNewsItem[] {
  const catalog = rawCatalog as AgritechNewsCatalogFile;
  const items = Array.isArray(catalog?.items) ? catalog.items : [];
  return items
    .map((rec) => localizeRecord(rec, lang))
    .sort((a, b) => b.published_at.localeCompare(a.published_at));
}

export function getAgritechNewsBySlug(
  slug: string,
  lang: 'vi' | 'en' | 'zh',
): LocalizedAgritechNewsItem | undefined {
  return getAgritechNewsList(lang).find((item) => item.slug === slug);
}

const bodyCache = new Map<string, AgritechNewsBodyPayload>();

export async function fetchAgritechNewsBody(
  slug: string,
  lang: 'vi' | 'en' | 'zh',
): Promise<AgritechNewsBodyLocale | null> {
  try {
    let payload = bodyCache.get(slug);
    if (!payload) {
      const res = await fetch(`/agritech-news-content/${encodeURIComponent(slug)}.json`);
      if (!res.ok) return null;
      payload = (await res.json()) as AgritechNewsBodyPayload;
      bodyCache.set(slug, payload);
    }
    if (lang === 'zh') {
      await ensureZhDataset('agritech');
      const zhBody = getZhAgritechNewsBody(slug);
      if (zhBody) return zhBody;
      return payload.en || payload.vi;
    }
    return lang === 'en' ? payload.en || payload.vi : payload.vi;
  } catch {
    return null;
  }
}

function normalizeForSearch(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

export function searchAgritechNews(
  items: LocalizedAgritechNewsItem[],
  query: string,
  limit = 4,
): LocalizedAgritechNewsItem[] {
  const q = normalizeForSearch(query.trim());
  if (!q) return [];
  const tokens = q.split(/\s+/).filter(Boolean);
  return items
    .filter((item) => {
      const hay = normalizeForSearch(
        `${item.title} ${item.excerpt} ${item.tldr} ${item.period_key} ${item.focus_tags.join(' ')}`,
      );
      return tokens.every((tok) => hay.includes(tok));
    })
    .slice(0, limit);
}

export function getCadenceLabel(
  cadence: NewsCadence,
  lang: 'vi' | 'en' | 'zh',
  short = false,
): string {
  const m = CADENCE_META[cadence];
  if (short) return lang === 'zh' ? m.shortZh : lang === 'en' ? m.shortEn : m.shortVi;
  return lang === 'zh' ? m.zh : lang === 'en' ? m.en : m.vi;
}

const QUIZ_CLAIMED_KEY = 'ytc_agritech_news_quiz_claimed';

function readClaimedSlugs(): string[] {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(QUIZ_CLAIMED_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === 'string') : [];
  } catch {
    return [];
  }
}

export function isAgritechNewsQuizClaimed(slug: string): boolean {
  return readClaimedSlugs().includes(slug);
}

export function claimAgritechNewsQuizReward(
  slug: string,
  title: string,
  isEn: boolean,
): { ok: boolean; message: string } {
  const claimed = readClaimedSlugs();
  if (claimed.includes(slug)) {
    return {
      ok: false,
      message: tx({ vi: "Bạn đã nhận điểm Karma cho bản tin này trước đó.", en: "You have already claimed Karma points for this briefing.", zh: "您已经领取过本简报的 Karma 积分了。" }),
    };
  }

  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(QUIZ_CLAIMED_KEY, JSON.stringify([...claimed, slug].slice(-200)));
    }
  } catch {
    // ignore storage errors
  }

  awardKarmaPoints(
    10,
    `Hoàn thành câu hỏi nhanh bản tin Nông nghiệp CNC: ${title}`,
    `Completed High-Tech Agriculture news quiz: ${title}`,
    { isTestnet: false, isEn },
  );

  return {
    ok: true,
    message: tx({ vi: "+10 Điểm Karma đã được cộng vào hồ sơ nhà vườn của bạn!", en: "+10 Karma Points credited to your gardener reputation!", zh: "+10 Karma 积分已计入您的园丁声誉档案！" }),
  };
}
