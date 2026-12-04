export type EstatePillarId =
  | 'phap-ly-quy-hoach'
  | 'mo-hinh-dong-tien'
  | 'kien-truc-sinh-thai'
  | 'kinh-te-vuon-rung'
  | 'tai-chinh-quan-tri'
  | 'thi-truong-khach-hang'
  | 'van-hanh-hop-tac';

export interface EstatePillar {
  id: EstatePillarId;
  titleVi: string;
  titleEn: string;
  shortTitleVi: string;
  shortTitleEn: string;
  descriptionVi: string;
  descriptionEn: string;
  badgeColorClass: string;
  accentColor: string;
}

export interface EstateMetricItem {
  labelVi: string;
  labelEn: string;
  value: string;
  unit?: string;
  noteVi: string;
  noteEn: string;
}

export interface EstateComparisonTable {
  headersVi: string[];
  headersEn: string[];
  rowsVi: string[][];
  rowsEn: string[][];
}

export interface EstateActionStep {
  step: number;
  title: string;
  description: string;
  duration?: string;
  proTip?: string;
  caution?: string;
}

export interface EstateFaqItem {
  question: string;
  answer: string;
}

export interface EstateInternalLink {
  labelVi: string;
  labelEn: string;
  path: string;
}

export interface ArticleReference {
  title: string;
  url?: string;
  source?: string;
  publishedDate?: string;
}

export interface EstateArticle {
  id: string;
  slug: string;
  pillarId: EstatePillarId;
  titleVi: string;
  titleEn: string;
  subtitleVi: string;
  subtitleEn: string;
  excerptVi: string;
  excerptEn: string;
  readTimeMinutes: number;
  authorName: string;
  authorRoleVi: string;
  authorRoleEn: string;
  lastUpdated: string;
  isFeatured: boolean;
  coverImage: string;
  coverImageAltVi?: string;
  coverImageAltEn?: string;
  coverImageCaptionVi?: string;
  coverImageCaptionEn?: string;
  coverImageCredit?: string;
  coverImageLicense?: string;
  tags: string[];
  executiveSummaryVi: string;
  executiveSummaryEn: string;
  keyMetrics: EstateMetricItem[];
  comparisonTable?: EstateComparisonTable;
  stepsVi: EstateActionStep[];
  stepsEn: EstateActionStep[];
  deepAnalysisVi: string;
  deepAnalysisEn: string;
  legalNoteVi: string;
  legalNoteEn: string;
  faqsVi: EstateFaqItem[];
  faqsEn: EstateFaqItem[];
  references?: ArticleReference[];
  relatedEcosystemLinks: EstateInternalLink[];
}
