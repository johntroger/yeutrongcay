export type AgritechCategorySlug =
  | 'iot-smart-farming'
  | 'greenhouse-hydroponics'
  | 'drone-agri-robotics'
  | 'biotech-seeds-inputs'
  | 'ai-data-traceability'
  | 'supply-chain-b2b'
  | 'high-tech-farm-producers'
  | 'post-harvest-coldchain'
  | 'aquatech-livestock-tech';

export type AgritechRegion =
  | 'TP.HCM & Đông Nam Bộ'
  | 'Hà Nội & ĐB Sông Hồng'
  | 'Tây Nguyên & Lâm Đồng'
  | 'ĐB Sông Cửu Long'
  | 'Miền Trung'
  | 'Toàn quốc';

export type AgritechCompanyType =
  | 'Tập đoàn Nông nghiệp CNC'
  | 'Startup Agritech'
  | 'Giải pháp & Thiết bị'
  | 'Đa quốc gia tại VN';

export type AgritechCompanySize =
  | 'Large (200+)'
  | 'Mid-size (50–200)'
  | 'Startup / SME (< 50)';

export interface AgritechCategoryInfo {
  id: AgritechCategorySlug;
  slug: AgritechCategorySlug;
  name: string;
  nameEn: string;
  shortName: string;
  shortNameEn: string;
  description: string;
  descriptionEn: string;
}

export interface AgritechCompany {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  taglineEn: string;
  excerpt: string;
  excerptEn: string;
  description: string;
  descriptionEn: string;
  category: string;
  categoryEn: string;
  categorySlug: AgritechCategorySlug;
  secondaryCategories?: AgritechCategorySlug[];
  companyType: AgritechCompanyType;
  regions: AgritechRegion[];
  headquarters: string;
  headquartersEn: string;
  companySize: AgritechCompanySize;
  foundedYear?: number;
  parentGroup?: string;
  officialUrl: string;
  solutions: string[];
  solutionsEn: string[];
  targetSectors: string[];
  strengths: string[];
  strengthsEn: string[];
  cooperationOpportunity: string;
  cooperationOpportunityEn: string;
  transferReady: boolean;
  featured?: boolean;
  tags: string[];
  verifiedAt: string;
}
