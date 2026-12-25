import {
  AgritechCategorySlug,
  AgritechCompany,
  AgritechCompanySize,
  AgritechCompanyType,
  AgritechRegion,
} from '../../types/agritech.ts';

const CATEGORY_MAP: Record<AgritechCategorySlug, { vi: string; en: string }> = {
  'iot-smart-farming': {
    vi: 'IoT, Cảm biến & Nông nghiệp Thông minh',
    en: 'IoT, Sensors & Smart Farming',
  },
  'greenhouse-hydroponics': {
    vi: 'Nhà màng, Thủy canh & Tưới Tự động',
    en: 'Greenhouse, Hydroponics & Irrigation',
  },
  'drone-agri-robotics': {
    vi: 'Drone Nông nghiệp & Cơ giới hóa 4.0',
    en: 'Agri-Drones & Smart Machinery',
  },
  'biotech-seeds-inputs': {
    vi: 'Công nghệ Sinh học, Giống & Vật tư CNC',
    en: 'Biotech, Seeds & Smart Inputs',
  },
  'ai-data-traceability': {
    vi: 'AI, Dữ liệu Vệ tinh & Truy xuất Nguồn gốc',
    en: 'AI, Satellite Data & Traceability',
  },
  'supply-chain-b2b': {
    vi: 'Sàn Nông sản B2B & Chuỗi cung ứng Số',
    en: 'B2B Agri-Marketplace & Supply Chain',
  },
  'high-tech-farm-producers': {
    vi: 'Tập đoàn & Trang trại Nông nghiệp CNC',
    en: 'High-Tech Agricultural Producers',
  },
  'post-harvest-coldchain': {
    vi: 'Bảo quản Sau thu hoạch & Chế biến sâu',
    en: 'Post-Harvest, Drying & Cold Chain',
  },
  'aquatech-livestock-tech': {
    vi: 'Công nghệ Thủy sản & Chăn nuôi CNC',
    en: 'AquaTech & Smart Livestock',
  },
};

const HQ_EN_MAP: Record<string, string> = {
  'TP.HCM': 'Ho Chi Minh City',
  'TP. Hồ Chí Minh': 'Ho Chi Minh City',
  'Hà Nội': 'Hanoi',
  'Đà Lạt, Lâm Đồng': 'Da Lat, Lam Dong',
  'Lâm Đồng': 'Lam Dong',
  'Cần Thơ': 'Can Tho',
  'An Giang': 'An Giang',
  'Trà Vinh': 'Tra Vinh',
  'Nghệ An': 'Nghe An',
  'Đồng Nai': 'Dong Nai',
  'Bình Dương': 'Binh Duong',
  'Đà Nẵng': 'Da Nang',
  'Thừa Thiên Huế': 'Thua Thien Hue',
  'Bạc Liêu': 'Bac Lieu',
  'Quảng Nam': 'Quang Nam',
};

export interface AgritechSeed {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  taglineEn: string;
  excerpt: string;
  excerptEn: string;
  description?: string;
  descriptionEn?: string;
  categorySlug: AgritechCategorySlug;
  secondaryCategories?: AgritechCategorySlug[];
  companyType: AgritechCompanyType;
  regions: AgritechRegion[];
  headquarters: string;
  headquartersEn?: string;
  companySize: AgritechCompanySize;
  foundedYear?: number;
  parentGroup?: string;
  officialUrl: string;
  solutions: string[];
  solutionsEn?: string[];
  targetSectors: string[];
  strengths: string[];
  strengthsEn?: string[];
  cooperationOpportunity?: string;
  cooperationOpportunityEn?: string;
  transferReady?: boolean;
  featured?: boolean;
  tags: string[];
  verifiedAt?: string;
}

function stripVietnameseDiacritics(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D');
}

export function buildAgritechCompany(seed: AgritechSeed): AgritechCompany {
  const cat = CATEGORY_MAP[seed.categorySlug];
  const hqEn = seed.headquartersEn ?? HQ_EN_MAP[seed.headquarters] ?? stripVietnameseDiacritics(seed.headquarters);
  const nameEn = stripVietnameseDiacritics(seed.name);

  return {
    id: seed.id,
    slug: seed.slug,
    name: seed.name,
    tagline: seed.tagline,
    taglineEn: seed.taglineEn,
    excerpt: seed.excerpt,
    excerptEn: seed.excerptEn,
    description: seed.description ?? seed.excerpt,
    descriptionEn: seed.descriptionEn ?? seed.excerptEn,
    category: cat.vi,
    categoryEn: cat.en,
    categorySlug: seed.categorySlug,
    secondaryCategories: seed.secondaryCategories,
    companyType: seed.companyType,
    regions: seed.regions,
    headquarters: seed.headquarters,
    headquartersEn: hqEn,
    companySize: seed.companySize,
    foundedYear: seed.foundedYear,
    parentGroup: seed.parentGroup,
    officialUrl: seed.officialUrl,
    solutions: seed.solutions,
    solutionsEn: seed.solutionsEn ?? seed.solutions,
    targetSectors: seed.targetSectors,
    strengths: seed.strengths,
    strengthsEn: seed.strengthsEn ?? seed.strengths,
    cooperationOpportunity:
      seed.cooperationOpportunity ??
      `Phù hợp cho nhà vườn, hợp tác xã và doanh nghiệp nông nghiệp tìm hiểu giải pháp, thiết bị hoặc hợp tác chuỗi giá trị với ${seed.name}.`,
    cooperationOpportunityEn:
      seed.cooperationOpportunityEn ??
      `Suitable for farms, cooperatives, and agribusinesses seeking technology solutions, equipment, or value-chain partnerships with ${nameEn}.`,
    transferReady: seed.transferReady ?? true,
    featured: seed.featured,
    tags: seed.tags,
    verifiedAt: seed.verifiedAt ?? '2026-12-19',
  };
}
