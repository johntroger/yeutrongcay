export type NewsCadence = 'daily' | 'weekly' | 'monthly' | 'yearly';

export type AgritechNewsFocusTag =
  | 'iot-cam-bien-tu-dong'
  | 'nha-mang-thuy-canh'
  | 'ai-drone-robot'
  | 'cong-nghe-sinh-hoc-giong'
  | 'truy-xuat-chuoi-lanh'
  | 'thuy-san-chan-nuoi-cnc'
  | 'chinh-sach-dau-tu-tin-chi-carbon';

export interface LocalizedNewsKpi {
  label: string;
  value: string;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
}

export type ArticleChartType =
  | 'line'
  | 'area'
  | 'bar'
  | 'grouped_bar'
  | 'stacked_bar'
  | 'combo'
  | 'horizontal_bar'
  | 'donut';

export interface LocalizedChartSeries {
  name: string;
  style?: 'bar' | 'line';
  axis?: 'left' | 'right';
  values: Array<number | null>;
}

export interface LocalizedArticleChartSpec {
  id: string;
  type: ArticleChartType;
  title: string;
  subtitle?: string;
  unit: string;
  x_labels: string[];
  series: LocalizedChartSeries[];
  reference_line?: { value: number; label: string };
  source: string;
  as_of: string;
}

export interface NewsCitation {
  url: string;
  title: string;
  publisher: string;
  accessed_at: string;
  published_at?: string;
}

export interface NewsFaqItem {
  q: string;
  a: string;
}

export interface NewsQuizLocale {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  diagnosticTag?: string;
}

export interface NewsLocaleMeta {
  title: string;
  excerpt: string;
  tldr: string;
  seo_title?: string;
  seo_description?: string;
  featured_image_alt?: string;
  featured_image_caption?: string;
  kpi_strip: LocalizedNewsKpi[];
}

export interface AgritechNewsCatalogRecord {
  slug: string;
  published_at: string;
  reading_minutes: number;
  author_name: string;
  featured_image?: string;
  cadence: NewsCadence;
  period_key: string;
  period_range: { from: string; to: string };
  focus_tags: AgritechNewsFocusTag[];
  chart_count: number;
  vi: NewsLocaleMeta;
  en: NewsLocaleMeta;
}

export interface AgritechNewsCatalogFile {
  generated_at: string;
  count: number;
  items: AgritechNewsCatalogRecord[];
}

export interface LocalizedAgritechNewsItem {
  slug: string;
  published_at: string;
  reading_minutes: number;
  author_name: string;
  featured_image?: string;
  featured_image_alt?: string;
  featured_image_caption?: string;
  cadence: NewsCadence;
  period_key: string;
  period_range: { from: string; to: string };
  focus_tags: AgritechNewsFocusTag[];
  chart_count: number;
  title: string;
  excerpt: string;
  tldr: string;
  seo_title?: string;
  seo_description?: string;
  kpi_strip: LocalizedNewsKpi[];
}

export interface AgritechNewsBodyLocale {
  body_html: string;
  charts: LocalizedArticleChartSpec[];
  faq: NewsFaqItem[];
  citations: NewsCitation[];
  quiz?: NewsQuizLocale;
}

export interface AgritechNewsBodyPayload {
  slug: string;
  vi: AgritechNewsBodyLocale;
  en: AgritechNewsBodyLocale;
}
