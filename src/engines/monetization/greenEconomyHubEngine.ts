/**
 * Pure computational engine for the Urban Green Economy Hub (/kiem-tien-tu-vuon).
 * Compatible with Node 22 native TypeScript stripping (no enums, no parameter properties,
 * explicit `import type`, `.ts` relative extensions).
 *
 * All financial and yield figures are transparent hypothetical assumptions intended for
 * pilot planning, never guaranteed returns.
 */

export type GreenModelId =
  | 'self_sufficient'
  | 'nursery'
  | 'herbal'
  | 'balcony_service'
  | 'circular'
  | 'microgreens'
  | 'smart_agri';

export type SunlightLevel = 'low' | 'medium' | 'high';
export type RiskLevel = 'low' | 'medium' | 'high';
export type ScenarioPreset = 'conservative' | 'base' | 'optimistic';
export type GrowerGoal =
  | 'save_cost'
  | 'side_income'
  | 'zero_waste'
  | 'service_skill'
  | 'automation';
export type HousingType = 'apartment_balcony' | 'townhouse_rooftop' | 'garden_yard';

export type LinkedEngineId =
  | 'substrate-mixer'
  | 'herbal-brix'
  | 'balcony-solar-stager'
  | 'biowaste-cn-balancer'
  | 'batch-unit-cost'
  | 'smart-irrigation-solar';

export interface GreenModelProfile {
  id: GreenModelId;
  categorySlug: string | null;
  iconName: 'Leaf' | 'Sprout' | 'FlaskConical' | 'Hammer' | 'Recycle' | 'Wheat' | 'Cpu';
  titleVi: string;
  titleEn: string;
  taglineVi: string;
  taglineEn: string;
  unitLabelVi: string;
  unitLabelEn: string;
  defaultUnits: number;
  minUnits: number;
  maxUnits: number;
  unitsPerSqm: number;
  capexPerUnitVnd: number;
  baseOpexPerUnitVnd: number;
  packagingPerUnitVnd: number;
  grossValuePerUnitVnd: number;
  defaultLossRatePct: number;
  hoursPerUnitWeekly: number;
  minAreaSqm: number;
  sunlightRequirement: SunlightLevel;
  starterCapitalBandVi: string;
  starterCapitalBandEn: string;
  riskLevel: RiskLevel;
  linkedEngineId: LinkedEngineId;
  complianceNotesVi: string[];
  complianceNotesEn: string[];
  pilotChecklistVi: string[];
  pilotChecklistEn: string[];
  equipmentListVi: string[];
  equipmentListEn: string[];
  recommendedSpeciesVi: string[];
  recommendedSpeciesEn: string[];
}

export interface ScenarioSimulationInput {
  modelId: GreenModelId;
  areaSqm: number;
  unitCount: number;
  scenarioPreset: ScenarioPreset;
  lossRatePct: number;
  useCircularCompost: boolean;
  includePackagingDelivery: boolean;
  hoursPerWeek: number;
}

export interface CashflowPoint {
  month: number;
  monthlyNetVnd: number;
  cumulativeVnd: number;
}

export interface ScenarioSimulationResult {
  modelId: GreenModelId;
  areaSqm: number;
  unitCount: number;
  scenarioPreset: ScenarioPreset;
  effectiveLossPct: number;
  realizationMultiplier: number;
  capexVnd: number;
  grossMonthlyValueVnd: number;
  effectiveMonthlyValueVnd: number;
  inputsOpexVnd: number;
  packagingDeliveryVnd: number;
  monthlyOpexVnd: number;
  monthlyNetVnd: number;
  annualNetVnd: number;
  requiredHoursPerWeek: number;
  capacityStatus: 'comfortable' | 'stretched' | 'overloaded';
  netPerHourVnd: number;
  paybackMonths: number | null;
  cashflowSeries: CashflowPoint[];
  assumptionsVi: string[];
  assumptionsEn: string[];
  warningsVi: string[];
  warningsEn: string[];
}

export interface GrowerProfileInput {
  areaSqm: number;
  sunlightLevel: SunlightLevel;
  hoursPerWeek: number;
  budgetVnd: number;
  primaryGoal: GrowerGoal;
  housingType: HousingType;
}

export interface ModelRecommendation {
  model: GreenModelProfile;
  score: number;
  suggestedUnits: number;
  reasonsVi: string[];
  reasonsEn: string[];
  watchoutsVi: string[];
  watchoutsEn: string[];
  suggestedFirstStepVi: string;
  suggestedFirstStepEn: string;
}

export interface BatchUnitCostInput {
  batchMaterialCostVnd: number;
  packagingCostVnd: number;
  utilityDeliveryCostVnd: number;
  laborHours: number;
  hourlyRateVnd: number;
  totalUnitsProduced: number;
  spoilageUnits: number;
  targetUnitPriceVnd: number;
}

export interface BatchUnitCostResult {
  sellableUnits: number;
  totalDirectCostVnd: number;
  laborCostVnd: number;
  totalCostInclLaborVnd: number;
  unitCostExclLaborVnd: number;
  unitCostInclLaborVnd: number;
  estimatedGrossRevenueVnd: number;
  batchNetExclLaborVnd: number;
  batchNetInclLaborVnd: number;
  grossMarginPct: number | null;
  breakEvenUnits: number | null;
}

export interface HubArticleMeta {
  id: string;
  path: string;
  categorySlug: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  lastmod: string;
}

export interface HubArticleFilterOptions {
  categorySlug?: string;
  searchQuery?: string;
  sortBy?: 'newest' | 'oldest' | 'title_asc';
}

export interface SiloComparisonRow {
  modelId: GreenModelId;
  categorySlug: string;
  titleVi: string;
  titleEn: string;
  minAreaSqm: number;
  sunlightRequirement: SunlightLevel;
  starterCapitalBandVi: string;
  starterCapitalBandEn: string;
  weeklyHoursBandVi: string;
  weeklyHoursBandEn: string;
  complianceFocusVi: string;
  complianceFocusEn: string;
  linkedEngineId: LinkedEngineId;
}

function clamp(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.min(max, Math.max(min, val));
}

export function normalizeVietnameseText(value: string): string {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

export const GREEN_ECONOMY_MODELS: Record<GreenModelId, GreenModelProfile> = {
  self_sufficient: {
    id: 'self_sufficient',
    categorySlug: null,
    iconName: 'Leaf',
    titleVi: 'Tự Cung Tự Cấp Gia Đình (Rau & Gia Vị)',
    titleEn: 'Household Self-Sufficiency (Herbs & Greens)',
    taglineVi: 'Ưu tiên giảm chi phí đi chợ hàng tuần và chủ động rau gia vị sạch cho gia đình',
    taglineEn: 'Lower weekly grocery outlays and keep pesticide-free kitchen herbs close at hand',
    unitLabelVi: 'chậu trồng',
    unitLabelEn: 'planters',
    defaultUnits: 12,
    minUnits: 4,
    maxUnits: 45,
    unitsPerSqm: 3.5,
    capexPerUnitVnd: 85000,
    baseOpexPerUnitVnd: 16000,
    packagingPerUnitVnd: 0,
    grossValuePerUnitVnd: 75000,
    defaultLossRatePct: 12,
    hoursPerUnitWeekly: 0.22,
    minAreaSqm: 2,
    sunlightRequirement: 'medium',
    starterCapitalBandVi: '350k – 1.2 triệu đ (4–14 chậu)',
    starterCapitalBandEn: '$14 – $48 (4–14 planters)',
    riskLevel: 'low',
    linkedEngineId: 'balcony-solar-stager',
    complianceNotesVi: [
      'Không treo chậu ra ngoài mép lan can chung cư để tránh nguy cơ rơi khi gió mạnh.',
      'Kiểm tra đĩa hứng nước hoặc ống thoát sàn để không thấm ố trần tầng dưới.'
    ],
    complianceNotesEn: [
      'Never hang planters outside balcony railings where high-rise winds can dislodge them.',
      'Use catch trays or routed drainage to prevent runoff stains on lower balconies.'
    ],
    pilotChecklistVi: [
      'Đo số giờ nắng trực tiếp tại ban công trong ngày thực tế.',
      'Chọn 4–6 loại rau gia vị gia đình dùng hàng tuần (tía tô, húng quế, húng chanh, lá lốt).',
      'Chuẩn bị giá thể nhẹ thoát nước tốt (mụn dừa xả chát, đá bọt, phân trùn).',
      'Bố trí khay hứng nước thừa hoặc ống dẫn ra phễu thoát sàn.',
      'Ghi lại số tiền tiết kiệm đi chợ trong 30 ngày đầu để đánh giá hiệu quả thực.'
    ],
    pilotChecklistEn: [
      'Measure actual hours of direct sun across your balcony or patio.',
      'Pick 4–6 culinary herbs your household already cooks with every week.',
      'Mix lightweight aerated potting media (washed coir, pumice, worm castings).',
      'Place drip saucers or route overflow cleanly toward the balcony drain.',
      'Track actual grocery savings over the first 30 days instead of guessing.'
    ],
    equipmentListVi: [
      'Chậu chữ nhật nhẹ có lưới chống úng đáy',
      'Giá thể phối trộn thoáng khí (mụn dừa đã xả chát + trấu hun + phân trùn)',
      'Hạt giống và cây giống sạch sâu bệnh',
      'Kéo bấm tỉa ngọn & bình tưới vòi hoa sen hạt mịn'
    ],
    equipmentListEn: [
      'Lightweight sub-irrigated balcony planter boxes',
      'Aerated potting mix (washed coir, rice husk biochar, worm castings)',
      'Clean pest-free starter plants and untreated seeds',
      'Fine-point pruning snips and gentle rose watering can'
    ],
    recommendedSpeciesVi: ['Tía tô', 'Húng chanh', 'Lá lốt', 'Húng quế', 'Hành lá'],
    recommendedSpeciesEn: ['Perilla', 'Cuban Oregano', 'Wild Betel', 'Thai Basil', 'Scallions']
  },
  nursery: {
    id: 'nursery',
    categorySlug: 'vuon-uom-nhan-giong',
    iconName: 'Sprout',
    titleVi: 'Vườn Ươm & Nhân Giống Vô Tính',
    titleEn: 'Urban Micro-Nursery & Plant Propagation',
    taglineVi: 'Giâm cành, chiết cành từ cây mẹ khỏe mạnh trên 1–2m² kệ ươm nhiều tầng',
    taglineEn: 'Propagate stem cuttings and air-layers from healthy stock on a compact tiered rack',
    unitLabelVi: 'bầu giống/tháng',
    unitLabelEn: 'plugs/mo',
    defaultUnits: 30,
    minUnits: 10,
    maxUnits: 100,
    unitsPerSqm: 20,
    capexPerUnitVnd: 22000,
    baseOpexPerUnitVnd: 7500,
    packagingPerUnitVnd: 3500,
    grossValuePerUnitVnd: 40000,
    defaultLossRatePct: 18,
    hoursPerUnitWeekly: 0.14,
    minAreaSqm: 2,
    sunlightRequirement: 'medium',
    starterCapitalBandVi: '250k – 900k đ (mẻ đầu 15–40 bầu)',
    starterCapitalBandEn: '$10 – $36 (15–40 starter plugs)',
    riskLevel: 'low',
    linkedEngineId: 'substrate-mixer',
    complianceNotesVi: [
      'Không nhân giống hoặc trao đổi loài nằm trong danh mục thực vật rừng nguy cấp (NĐ 06/2019/NĐ-CP) hay ngoại lai xâm hại (TT 47/2026/TT-BNNMT).',
      'Cách ly cành giâm nhập mới ít nhất 7 ngày để tránh lây rệp sáp, nhện đỏ sang cây mẹ.'
    ],
    complianceNotesEn: [
      'Do not propagate protected wild species (Decree 06/2019/ND-CP) or invasive aliens (Circular 47/2026/TT-BNNMT).',
      'Quarantine newly acquired mother stock for 7 days to protect nursery hygiene.'
    ],
    pilotChecklistVi: [
      'Chọn 1–2 loài dễ bén rễ và có người xung quanh hỏi mua (đinh lăng, húng chanh, hương thảo).',
      'Cân chỉnh giá thể giâm bằng công cụ Substrate Mixer Radar (EC <= 0.8 mS/cm, độ thoáng >= 25%).',
      'Khử trùng kéo và khay ươm bằng cồn 70° trước mỗi mẻ cắt.',
      'Thử nghiệm lô đầu 15–20 bầu, ghi tỷ lệ ra rễ thực tế sau 14–21 ngày.',
      'Gửi tặng hoặc bán thử nội khu kèm thẻ hướng dẫn chăm sóc tuần đầu.'
    ],
    pilotChecklistEn: [
      'Start with 1–2 reliable species neighbors actually ask for (Dinh Lang, Cuban oregano, rosemary).',
      'Verify cutting media with Substrate Mixer (EC <= 0.8 mS/cm, porosity >= 25%).',
      'Sanitize shears and plug trays with 70% isopropyl alcohol before every batch.',
      'Run a 15–20 plug pilot batch and log actual rooting survival at day 14–21.',
      'Share or test-sell locally with a 1-page acclimation care card.'
    ],
    equipmentListVi: [
      'Khay ươm lỗ có vòm che ẩm hoặc bầu ươm thoát nước tốt',
      'Đá Perlite, mụn dừa xả chát (EC < 0.4), trấu hun',
      'Kéo cắt cành mũi nhọn thép không gỉ + cồn 70°',
      'Túi kraft đựng cây giao tận tay không dập lá'
    ],
    equipmentListEn: [
      'Perforated propagation trays with clear humidity dome',
      'Horticultural perlite, washed coco coir (EC < 0.4), rice-husk biochar',
      'Fine-point stainless snips + 70% rubbing alcohol',
      'Breathable kraft carrier bags for hand delivery'
    ],
    recommendedSpeciesVi: ['Đinh lăng nếp', 'Hương thảo (Rosemary)', 'Ổi lê chiết cành', 'Húng chanh'],
    recommendedSpeciesEn: ['Dinh Lang', 'Rosemary', 'Dwarf Guava air-layer', 'Cuban Oregano']
  },
  herbal: {
    id: 'herbal',
    categorySlug: 'che-bien-sau-duoc-lieu',
    iconName: 'FlaskConical',
    titleVi: 'Chế Biến Sâu & Dược Liệu Thủ Công',
    titleEn: 'Artisanal Herbal Processing & Apothecary',
    taglineVi: 'Làm trà sấy mộc, siro thảo mộc hoặc túi muối ngâm chân theo lô nhỏ kiểm soát chất lượng',
    taglineEn: 'Craft small-batch herbal teas, botanical syrups, or bath salts with strict hygiene control',
    unitLabelVi: 'lọ/túi sản phẩm',
    unitLabelEn: 'jars/pouches',
    defaultUnits: 20,
    minUnits: 6,
    maxUnits: 60,
    unitsPerSqm: 5,
    capexPerUnitVnd: 45000,
    baseOpexPerUnitVnd: 26000,
    packagingPerUnitVnd: 9000,
    grossValuePerUnitVnd: 80000,
    defaultLossRatePct: 15,
    hoursPerUnitWeekly: 0.25,
    minAreaSqm: 3,
    sunlightRequirement: 'high',
    starterCapitalBandVi: '500k – 1.8 triệu đ (dụng cụ bếp & lọ thủy tinh)',
    starterCapitalBandEn: '$20 – $72 (kitchenware & amber glass jars)',
    riskLevel: 'medium',
    linkedEngineId: 'herbal-brix',
    complianceNotesVi: [
      'Độ Brix (62–65° Bx) chỉ phản ánh nồng độ chất khô hòa tan, KHÔNG thay thế kiểm soát vệ sinh, độ ẩm, pH hay hạn sử dụng an toàn thực phẩm.',
      'Mật ong tuyệt đối không dùng cho trẻ dưới 12 tháng tuổi (nguy cơ Clostridium botulinum); không ghi công dụng chữa bệnh thay thuốc khi đưa ra ngoài gia đình.'
    ],
    complianceNotesEn: [
      'Brix (62–65° Bx) alone does NOT prove food safety or shelf stability—water activity, pH, hygiene, and storage still govern safety.',
      'Never give honey to infants under 12 months; avoid unverified medical cure claims on labels.'
    ],
    pilotChecklistVi: [
      'Xác nhận đúng loài cây dùng làm thực phẩm, trồng sạch hoàn toàn không dùng thuốc hóa học.',
      'Tiệt trùng chai thủy tinh bằng nước sôi hoặc máy sấy ở nhiệt độ phù hợp và làm khô hoàn toàn.',
      'Cân nguyên liệu tươi/khô chính xác trên cân tiểu ly, chạy thử 1 mẻ nhỏ 5–6 chai hoặc 10 túi trà.',
      'Dán nhãn đủ thành phần, ngày sản xuất, hướng dẫn bảo quản lạnh sau mở nắp và cảnh báo dị ứng.',
      'Theo dõi độ ổn định màu, mùi, bọt khí trong 14–30 ngày trước khi nhân lô.'
    ],
    pilotChecklistEn: [
      'Confirm botanical species is food-grade and harvested free of chemical sprays.',
      'Sanitize and thoroughly dry glass bottles or pouches before filling.',
      'Weigh herbs and sugars precisely; test a tiny 5–6 jar or 10-pouch pilot batch first.',
      'Label full ingredients, production date, refrigeration guidance, and allergy warnings.',
      'Observe color, aroma, and gas stability over 14–30 days before scaling.'
    ],
    equipmentListVi: [
      'Chai thủy tinh tối màu tiệt trùng + nắp kín thực phẩm',
      'Cân tiểu ly 0.1g & nhiệt kế que đo nhiệt chưng / ngâm mật ong (<45°C)',
      'Nồi chưng cách thủy hoặc máy sấy đối lưu giữ nhiệt 40–42°C',
      'Nhãn ghi rõ thành phần, ngày mẻ và lưu ý bảo quản'
    ],
    equipmentListEn: [
      'Food-grade amber glass jars with airtight lids',
      '0.1g digital kitchen scale & probe thermometer (<45°C honey fold check)',
      'Stainless double boiler or 40–42°C convection dehydrator',
      'Transparent ingredient, batch-date, and storage labels'
    ],
    recommendedSpeciesVi: ['Húng chanh', 'Quất cảnh', 'Tía tô tím', 'Sả chanh', 'Gừng', 'Lá lốt'],
    recommendedSpeciesEn: ['Cuban Oregano', 'Calamansi', 'Purple Perilla', 'Lemongrass', 'Ginger', 'Wild Betel']
  },
  balcony_service: {
    id: 'balcony_service',
    categorySlug: 'dich-vu-setup-ban-cong',
    iconName: 'Hammer',
    titleVi: 'Dịch Vụ Thiết Kế & Thi Công Ban Công',
    titleEn: 'Balcony Garden Design & Setup Service',
    taglineVi: 'Khảo sát nắng, bố trí 3 tầng cây, tưới trọng lực và cải tạo ban công cho hộ đô thị',
    taglineEn: 'Survey light, stage 3-tier planters, and build leak-safe balcony gardens for city homes',
    unitLabelVi: 'gói setup/tháng',
    unitLabelEn: 'projects/mo',
    defaultUnits: 2,
    minUnits: 1,
    maxUnits: 8,
    unitsPerSqm: 1,
    capexPerUnitVnd: 750000,
    baseOpexPerUnitVnd: 1150000,
    packagingPerUnitVnd: 180000,
    grossValuePerUnitVnd: 2200000,
    defaultLossRatePct: 10,
    hoursPerUnitWeekly: 2.5,
    minAreaSqm: 2,
    sunlightRequirement: 'medium',
    starterCapitalBandVi: '1.0 – 3.0 triệu đ (đồ đo đạc & vật tư mẫu)',
    starterCapitalBandEn: '$40 – $120 (survey tools & demo kit)',
    riskLevel: 'medium',
    linkedEngineId: 'balcony-solar-stager',
    complianceNotesVi: [
      'Không suy ra tải trọng an toàn ban công từ một con số chung; mỗi chung cư có hồ sơ kết cấu và quy định ban quản lý riêng.',
      'Không khoan đục phá lớp chống thấm sàn và tuân thủ quy tắc không treo chậu ra ngoài lan can.'
    ],
    complianceNotesEn: [
      'Never assume a universal balcony floor load limit; verify building structural rules and condo bylaws per site.',
      'Avoid drilling waterproof membranes or mounting planters over exterior railings.'
    ],
    pilotChecklistVi: [
      'Thực hiện công trình mẫu ngay tại ban công nhà mình và chụp ảnh thực tế trước/sau.',
      'Lập bảng khảo sát 5 điểm: hướng nắng, gió tầng cao, phễu thoát sàn, nội quy BQL, thói quen tưới.',
      'Kiểm tra tổng khối lượng ướt chậu + giá thể nhẹ bằng Balcony Solar Stager trước khi chốt bố cục.',
      'Báo giá tách bạch: vật tư thực tế + ngày công lắp đặt + chi phí vận chuyển thang máy.',
      'Bàn giao sổ tay chăm sóc ngắn gọn và kiểm tra lại sau 14–30 ngày.'
    ],
    pilotChecklistEn: [
      'Build a documented showcase setup on your own balcony with before/after photos.',
      'Create a 5-point site audit: solar direction, high-rise wind, floor drain, condo rules, watering habit.',
      'Estimate saturated planter weight with Balcony Solar Stager before finalizing layouts.',
      'Quote transparently: itemized materials + labor hours + elevator transport overhead.',
      'Hand over a brief care sheet and follow up at day 14–30.'
    ],
    equipmentListVi: [
      'Thước laser / thước dây, la bàn hướng nắng & cân kiểm tra vật tư',
      'Đệm cao su EPDM kê chân chậu thoát ẩm không đọng phèn gạch',
      'Kệ sơn tĩnh điện ngoài trời, dây thít cố định an toàn & bộ tưới nhỏ giọt',
      'Giá thể nhẹ (đá bọt Pumice, Perlite, xơ dừa xả chát, phân trùn)'
    ],
    equipmentListEn: [
      'Laser/tape measure, compass app & load scale',
      'EPDM rubber air-gap risers to protect balcony tiles',
      'Powder-coated outdoor racks, safety ties & gravity drip kits',
      'Lightweight media (pumice, perlite, washed coir, worm castings)'
    ],
    recommendedSpeciesVi: ['Bộ 8 cây tủ thuốc nam', 'Đinh lăng', 'Hương thảo', 'Húng chanh', 'Tía tô'],
    recommendedSpeciesEn: ['8-herb apothecary set', 'Dinh Lang', 'Rosemary', 'Cuban Oregano', 'Perilla']
  },
  circular: {
    id: 'circular',
    categorySlug: 'kinh-te-tuan-hoan',
    iconName: 'Recycle',
    titleVi: 'Kinh Tế Tuần Hoàn & Tái Chế Sinh Thái',
    titleEn: 'Circular Economy & Urban Composting',
    taglineVi: 'Ủ phân Bokashi, nuôi trùn quế không mùi và tái chế phụ phẩm vườn thành dinh dưỡng sạch',
    taglineEn: 'Odor-free Bokashi fermenting, indoor vermicomposting, and kitchen-waste nutrient loops',
    unitLabelVi: 'thùng/lô xử lý',
    unitLabelEn: 'bins/batches',
    defaultUnits: 4,
    minUnits: 1,
    maxUnits: 20,
    unitsPerSqm: 2,
    capexPerUnitVnd: 190000,
    baseOpexPerUnitVnd: 32000,
    packagingPerUnitVnd: 8000,
    grossValuePerUnitVnd: 125000,
    defaultLossRatePct: 12,
    hoursPerUnitWeekly: 0.45,
    minAreaSqm: 1,
    sunlightRequirement: 'low',
    starterCapitalBandVi: '250k – 800k đ (1–4 thùng nuôi/ủ)',
    starterCapitalBandEn: '$10 – $32 (1–4 bins)',
    riskLevel: 'low',
    linkedEngineId: 'biowaste-cn-balancer',
    complianceNotesVi: [
      'Đặt thùng trùn quế hoặc xô Bokashi nơi râm mát, đậy kín lưới chống ruồi giấm và tránh rác thịt cá dầu mỡ hở mùi.',
      'Nước mưa thu gom chỉ dùng cho cây cảnh; không đốt than Biochar ở nơi kín gió hoặc hành lang chung cư.'
    ],
    complianceNotesEn: [
      'Keep worm bins or Bokashi buckets shaded with fine fly screens; exclude uncomposted meat/grease in open bins.',
      'Restrict captured rainwater to ornamentals; never pyrolyze biochar indoors or in condo corridors.'
    ],
    pilotChecklistVi: [
      'Bắt đầu với 1–2 thùng xốp hoặc thùng 2 tầng đặt ở góc râm mát.',
      'Cân đối vật liệu Nâu (bìa carton vụn, lá khô) và Xanh (vỏ rau, bã cà phê) qua C:N Balancer (25:1–30:1).',
      'Kiểm tra độ ẩm mỗi 3 ngày (vắt không nhỏ giọt) và luôn phủ kín lớp đệm carbon lên rác mới.',
      'Pha loãng dịch trà trùn/Bokashi theo đúng tỷ lệ khuyến nghị trước khi tưới thử trên 1–2 chậu đối chứng.',
      'Theo dõi lượng rác hữu cơ giảm tải và lượng phân hoai thu được sau 30–45 ngày.'
    ],
    pilotChecklistEn: [
      'Begin with 1–2 insulated or 2-tier bins in a cool shaded balcony corner.',
      'Balance Browns (cardboard, dry leaves) and Greens (veg scraps, coffee grounds) toward 25:1–30:1 C:N.',
      'Check moisture every 3 days (wrung sponge feel) and keep fresh scraps buried under carbon bedding.',
      'Dilute worm or Bokashi leachate and patch-test on 1–2 pots before full garden use.',
      'Log organic waste diverted and finished castings harvested over 30–45 days.'
    ],
    equipmentListVi: [
      'Thùng xốp hoặc bộ thùng 2 tầng có vòi xả dịch & lưới chống côn trùng',
      'Sinh khối trùn quế khỏe mạnh hoặc men cám Bokashi',
      'Kho vật liệu Carbon khô (carton không tráng bóng, xơ dừa, lá khô)',
      'Bình lọc cặn 100 mesh khi pha dịch tưới gốc'
    ],
    equipmentListEn: [
      'Insulated bin or 2-tier worm bin with spigot & insect screen',
      'Healthy Eisenia fetida worm starter or Bokashi bran',
      'Dry carbon reserve (unbleached cardboard, coir, dry leaves)',
      '100-mesh strainer before diluting leachate for irrigation'
    ],
    recommendedSpeciesVi: ['Trùn quế (Eisenia fetida)', 'Hệ men Lactic Bokashi', 'Trấu hun & Biochar'],
    recommendedSpeciesEn: ['Red Wiggler (Eisenia fetida)', 'Bokashi Lactic Consortium', 'Biochar']
  },
  microgreens: {
    id: 'microgreens',
    categorySlug: 'canh-tac-sieu-toc',
    iconName: 'Wheat',
    titleVi: 'Rau Mầm, Microgreens & Nấm Ăn',
    titleEn: 'Sprouts, Microgreens & Edible Mushrooms',
    taglineVi: 'Trồng lô nhỏ theo khay và phôi nấm quay vòng 7–10 ngày, kiểm soát chặt an toàn sau thu hoạch',
    taglineEn: 'Small-tray microgreens and oyster mushroom flushes on 7–10 day cycles with strict harvest hygiene',
    unitLabelVi: 'khay / bịch phôi',
    unitLabelEn: 'trays / blocks',
    defaultUnits: 8,
    minUnits: 2,
    maxUnits: 40,
    unitsPerSqm: 6,
    capexPerUnitVnd: 52000,
    baseOpexPerUnitVnd: 32000,
    packagingPerUnitVnd: 8000,
    grossValuePerUnitVnd: 92000,
    defaultLossRatePct: 16,
    hoursPerUnitWeekly: 0.35,
    minAreaSqm: 1.5,
    sunlightRequirement: 'low',
    starterCapitalBandVi: '300k – 1.2 triệu đ (2–10 khay thử nghiệm)',
    starterCapitalBandEn: '$12 – $48 (2–10 starter trays)',
    riskLevel: 'medium',
    linkedEngineId: 'batch-unit-cost',
    complianceNotesVi: [
      'Chỉ sử dụng hạt giống chuyên dùng cho rau mầm/microgreens (CHƯA xử lý thuốc diệt nấm bảo quản hạt).',
      'Khay có dấu hiệu mốc xanh/đen, nhớt hoặc mùi chua phải hủy bỏ ngay; dùng nước sạch và kéo tiệt trùng khi cắt thu hoạch.'
    ],
    complianceNotesEn: [
      'Use ONLY untreated seeds certified for sprouting/microgreens—never coated field-crop seeds.',
      'Discard any tray showing sliminess, off-odors, or non-root-hair mold; harvest with clean potable water and sanitized shears.'
    ],
    pilotChecklistVi: [
      'Bắt đầu tối đa 2–4 khay rau mầm/microgreens hoặc 5 bịch phôi nấm để làm quen ẩm độ tại nhà.',
      'Kiểm chứng nguồn hạt không xử lý hóa chất và giá thể xơ dừa sạch hoặc giấy ăn mầm.',
      'Phân biệt rõ lông tơ rễ trắng (xẹp khi xịt nước) với nấm mốc mạng nhện gây hại.',
      'Ghi toàn bộ chi phí hạt, giá thể, điện nước, bao bì và tỷ lệ hỏng vào Bộ tính Giá thành mẻ nhỏ.',
      'Chỉ tăng số khay khi có đầu ra thử ổn định trong phạm vi gần nhà.'
    ],
    pilotChecklistEn: [
      'Start with 2–4 microgreen trays or 5 mushroom blocks to dial in local indoor humidity.',
      'Verify untreated sprouting seed origin and sterile coir or food-grade sprout pads.',
      'Distinguish symmetric root hairs (flatten when misted) from true mold webs.',
      'Log seed, substrate, utility, packaging, and spoilage costs in the Batch Unit-Cost Tool.',
      'Expand tray count only after consistent neighborhood demand is validated.'
    ],
    equipmentListVi: [
      'Khay 1020 nông nghiệp (khay lỗ + khay kín đáy) & tạ ép giai đoạn ủ tối',
      'Hạt giống chuyên ăn mầm không xử lý thuốc (súp lơ xanh, củ cải đỏ, hướng dương)',
      'Bình xịt sương mịn, kéo inox cắt thu hoạch & hộp giấy kraft thông thoáng',
      'Bịch phôi nấm sò đã chạy tơ trắng đều (nếu trồng kèm nấm ban công)'
    ],
    equipmentListEn: [
      '1020 shallow trays (slotted + solid) & blackout press weight',
      'Certified untreated sprouting seeds (broccoli, radish, sunflower)',
      'Fine pressure mister, sanitized harvest shears & vented kraft boxes',
      'Fully colonized oyster mushroom blocks (optional shaded tier)'
    ],
    recommendedSpeciesVi: ['Mầm súp lơ xanh', 'Mầm củ cải đỏ', 'Mầm hướng dương', 'Nấm sò trắng/xám'],
    recommendedSpeciesEn: ['Broccoli Microgreens', 'Red Radish Shoots', 'Sunflower Shoots', 'Oyster Mushrooms']
  },
  smart_agri: {
    id: 'smart_agri',
    categorySlug: 'nong-nghiep-thong-minh',
    iconName: 'Cpu',
    titleVi: 'Nông Nghiệp Thông Minh & Tự Động Hóa',
    titleEn: 'Smart Urban Agriculture & IoT Automation',
    taglineVi: 'Tưới tự động, cảm biến độ ẩm dung kháng, đèn LED PPFD và theo dõi nhật ký dữ liệu thực',
    taglineEn: 'Automated drip watering, capacitive probes, PPFD grow lighting, and reliable sensor logs',
    unitLabelVi: 'bộ/vùng tưới',
    unitLabelEn: 'zones/nodes',
    defaultUnits: 2,
    minUnits: 1,
    maxUnits: 10,
    unitsPerSqm: 0.5,
    capexPerUnitVnd: 450000,
    baseOpexPerUnitVnd: 45000,
    packagingPerUnitVnd: 0,
    grossValuePerUnitVnd: 220000,
    defaultLossRatePct: 10,
    hoursPerUnitWeekly: 0.4,
    minAreaSqm: 2,
    sunlightRequirement: 'low',
    starterCapitalBandVi: '450k – 1.5 triệu đ (1–2 vùng tưới + cảm biến)',
    starterCapitalBandEn: '$18 – $60 (1–2 automated zones)',
    riskLevel: 'medium',
    linkedEngineId: 'smart-irrigation-solar',
    complianceNotesVi: [
      'Không đưa nguồn điện lưới 220V trần ra ban công ngoài trời ẩm ướt; ưu tiên hệ DC 5V–12V (Solar + pin) trong hộp chống nước IP65.',
      'Luôn kiểm chứng giá trị cảm biến với độ ẩm thực tế bằng tay và có van khóa/chế độ ngắt bơm an toàn chống tràn.'
    ],
    complianceNotesEn: [
      'Never run exposed 220V AC wiring onto wet balconies; use 5V–12V DC solar/battery systems inside IP65 enclosures.',
      'Verify sensor readings manually and include failsafe pump timeouts to avoid overflows.'
    ],
    pilotChecklistVi: [
      'Tính lưu lượng ống nhỏ giọt và công suất pin Solar/ắc quy qua Smart Irrigation & Solar Sizer.',
      'Ưu tiên cảm biến độ ẩm dung kháng v1.2 (bọc sơn phủ) thay cho loại 2 que kim loại dễ ăn mòn.',
      'Hiệu chuẩn điểm khô và điểm bão hòa nước trực tiếp trên đúng loại giá thể đang trồng.',
      'Đặt giới hạn thời gian bơm tối đa mỗi lần kích hoạt (Fail-safe cutoff) để không bao giờ ngập sàn.',
      'Theo dõi nhật ký tưới và sức khỏe lá trong 14 ngày đầu trước khi đi công tác xa.'
    ],
    pilotChecklistEn: [
      'Size drip emitters and solar/battery headroom with the Smart Irrigation & Solar Sizer.',
      'Use polymer-coated v1.2 capacitive moisture probes instead of corroding resistive forks.',
      'Calibrate dry and saturated ADC endpoints in your exact potting mix.',
      'Program hard pump-run cutoffs so a stuck sensor never floods the balcony.',
      'Audit pump logs and leaf response for 14 days before relying on unattended travel cycles.'
    ],
    equipmentListVi: [
      'Vi điều khiển ESP32 hoặc bộ hẹn giờ tưới dùng pin chuyên dụng ngoài trời',
      'Cảm biến độ ẩm đất dung kháng v1.2 + hộp kỹ thuật IP65 + keo silicon bịt cổ dây',
      'Tấm pin Solar 10–20W + mạch sạc bảo vệ + bơm màng mini 12V',
      'Ống tưới PE 8mm, nhánh 4/7mm và béc nhỏ giọt bù áp'
    ],
    equipmentListEn: [
      'ESP32 node or outdoor battery-powered irrigation timer',
      'v1.2 capacitive soil sensors + IP65 junction box + waterproof glands',
      '10–20W solar panel + charge protection board + 12V mini diaphragm pump',
      '8mm PE main line, 4/7mm micro-lines, and pressure-compensating drippers'
    ],
    recommendedSpeciesVi: ['Vùng cây ban công chịu hạn', 'Vùng rau thảo mộc cần ẩm đều', 'Vùng đèn bổ sung PPFD'],
    recommendedSpeciesEn: ['Drought-hardy balcony zone', 'Even-moisture herb zone', 'Supplemental PPFD rack']
  }
};

export function simulateGreenEconomyScenario(
  input: ScenarioSimulationInput
): ScenarioSimulationResult {
  const model = GREEN_ECONOMY_MODELS[input.modelId] || GREEN_ECONOMY_MODELS.self_sufficient;
  const areaSqm = clamp(Math.round(input.areaSqm * 10) / 10, 1, 50);
  const unitCount = clamp(Math.round(input.unitCount), model.minUnits, Math.max(model.maxUnits, 120));
  const baseLossPct = clamp(input.lossRatePct, 0, 50);
  const hoursPerWeek = clamp(input.hoursPerWeek, 1, 40);

  const realizationMultiplier =
    input.scenarioPreset === 'conservative'
      ? 0.75
      : input.scenarioPreset === 'optimistic'
      ? 1.2
      : 1.0;

  const lossAdjustment =
    input.scenarioPreset === 'conservative'
      ? 6
      : input.scenarioPreset === 'optimistic'
      ? -3
      : 0;

  const effectiveLossPct = clamp(Math.round(baseLossPct + lossAdjustment), 0, 60);

  const capexVnd = Math.round(unitCount * model.capexPerUnitVnd);
  const grossMonthlyValueVnd = Math.round(
    unitCount * model.grossValuePerUnitVnd * realizationMultiplier
  );
  const effectiveMonthlyValueVnd = Math.round(
    grossMonthlyValueVnd * (1 - effectiveLossPct / 100)
  );

  const compostFactor = input.useCircularCompost ? 0.8 : 1.0;
  const inputsOpexVnd = Math.round(unitCount * model.baseOpexPerUnitVnd * compostFactor);
  const packagingDeliveryVnd = input.includePackagingDelivery
    ? Math.round(unitCount * model.packagingPerUnitVnd)
    : 0;
  const monthlyOpexVnd = inputsOpexVnd + packagingDeliveryVnd;

  const monthlyNetVnd = effectiveMonthlyValueVnd - monthlyOpexVnd;
  const annualNetVnd = monthlyNetVnd * 12;

  const requiredHoursPerWeek = Number((unitCount * model.hoursPerUnitWeekly).toFixed(1));
  const capacityStatus: 'comfortable' | 'stretched' | 'overloaded' =
    requiredHoursPerWeek > hoursPerWeek * 1.25
      ? 'overloaded'
      : requiredHoursPerWeek > hoursPerWeek
      ? 'stretched'
      : 'comfortable';

  const netPerHourVnd =
    hoursPerWeek > 0 ? Math.round(monthlyNetVnd / (hoursPerWeek * 4.33)) : 0;

  const paybackMonths =
    monthlyNetVnd > 0 ? Number((capexVnd / monthlyNetVnd).toFixed(1)) : null;

  const cashflowSeries: CashflowPoint[] = Array.from({ length: 12 }, (_, idx) => {
    const month = idx + 1;
    return {
      month,
      monthlyNetVnd,
      cumulativeVnd: -capexVnd + month * monthlyNetVnd
    };
  });

  const warningsVi: string[] = [];
  const warningsEn: string[] = [];

  if (capacityStatus === 'overloaded') {
    warningsVi.push(
      `Quỹ giờ ước tính cần ~${requiredHoursPerWeek} giờ/tuần, vượt mức ${hoursPerWeek} giờ/tuần bạn chọn — dễ hụt chăm sóc hoặc tăng tỷ lệ hao hụt.`
    );
    warningsEn.push(
      `Estimated labor (~${requiredHoursPerWeek} hrs/wk) exceeds your ${hoursPerWeek} hrs/wk budget, increasing spoilage risk.`
    );
  } else if (capacityStatus === 'stretched') {
    warningsVi.push(
      `Khối lượng ~${requiredHoursPerWeek} giờ/tuần khá sát với quỹ thời gian ${hoursPerWeek} giờ/tuần của bạn.`
    );
    warningsEn.push(
      `Workload (~${requiredHoursPerWeek} hrs/wk) sits tightly against your ${hoursPerWeek} hrs/wk availability.`
    );
  }

  const maxComfortableUnits = Math.max(model.minUnits, Math.round(areaSqm * model.unitsPerSqm * 1.3));
  if (unitCount > maxComfortableUnits && model.id !== 'balcony_service') {
    warningsVi.push(
      `Mật độ ${unitCount} ${model.unitLabelVi} trên ${areaSqm} m² có thể chật nếu không lắp kệ tầng chắc chắn.`
    );
    warningsEn.push(
      `${unitCount} ${model.unitLabelEn} on ${areaSqm} m² may overcrowd the space without sturdy multi-tier shelving.`
    );
  }

  if (monthlyNetVnd <= 0) {
    warningsVi.push(
      'Ở giả định hao hụt/chi phí hiện tại, chênh lệch tháng chưa dương — hãy giảm quy mô thử nghiệm hoặc kiểm tra lại giá đầu vào.'
    );
    warningsEn.push(
      'Under current loss/cost assumptions, monthly net is non-positive—downsize the pilot or audit input costs.'
    );
  }

  const assumptionsVi = [
    `Mô phỏng giả định cho ${unitCount} ${model.unitLabelVi} trên ${areaSqm} m² (kịch bản ${
      input.scenarioPreset === 'conservative'
        ? 'Thận trọng'
        : input.scenarioPreset === 'optimistic'
        ? 'Tích cực'
        : 'Cơ sở'
    }).`,
    `Tỷ lệ hao hụt áp dụng: ${effectiveLossPct}% tổng sản lượng/giá trị mỗi tháng.`,
    `Chi phí vật tư định kỳ ~${inputsOpexVnd.toLocaleString('vi-VN')} đ/tháng${
      input.useCircularCompost ? ' (đã giảm 20% nhờ tái chế phân hữu cơ)' : ''
    }${
      input.includePackagingDelivery && packagingDeliveryVnd > 0
        ? ` + bao bì/giao nhận ~${packagingDeliveryVnd.toLocaleString('vi-VN')} đ/tháng`
        : ''
    }.`,
    'Số liệu chỉ mang tính mô phỏng tham khảo trước khi làm lô thử; chưa trừ khấu hao dài hạn hoặc rủi ro thời tiết bất thường.'
  ];

  const assumptionsEn = [
    `Hypothetical ${input.scenarioPreset} projection for ${unitCount} ${model.unitLabelEn} across ${areaSqm} m².`,
    `Effective spoilage/loss factor applied: ${effectiveLossPct}% per month.`,
    `Recurring inputs ~${inputsOpexVnd.toLocaleString('en-US')} VND/mo${
      input.useCircularCompost ? ' (includes 20% circular compost offset)' : ''
    }${
      input.includePackagingDelivery && packagingDeliveryVnd > 0
        ? ` + packaging/delivery ~${packagingDeliveryVnd.toLocaleString('en-US')} VND/mo`
        : ''
    }.`,
    'Reference simulation only—verify actual costs, losses, and local demand with a small pilot batch.'
  ];

  return {
    modelId: model.id,
    areaSqm,
    unitCount,
    scenarioPreset: input.scenarioPreset,
    effectiveLossPct,
    realizationMultiplier,
    capexVnd,
    grossMonthlyValueVnd,
    effectiveMonthlyValueVnd,
    inputsOpexVnd,
    packagingDeliveryVnd,
    monthlyOpexVnd,
    monthlyNetVnd,
    annualNetVnd,
    requiredHoursPerWeek,
    capacityStatus,
    netPerHourVnd,
    paybackMonths,
    cashflowSeries,
    assumptionsVi,
    assumptionsEn,
    warningsVi,
    warningsEn
  };
}

function sunlightRank(level: SunlightLevel): number {
  if (level === 'low') return 1;
  if (level === 'medium') return 2;
  return 3;
}

export function scoreModelsForProfile(profile: GrowerProfileInput): ModelRecommendation[] {
  const area = clamp(profile.areaSqm, 1, 50);
  const hours = clamp(profile.hoursPerWeek, 1, 40);
  const budget = Math.max(0, Number.isFinite(profile.budgetVnd) ? profile.budgetVnd : 500000);
  const userSunRank = sunlightRank(profile.sunlightLevel);

  const recommendations: ModelRecommendation[] = (Object.values(GREEN_ECONOMY_MODELS) as GreenModelProfile[]).map(
    (model) => {
      let score = 50;
      const reasonsVi: string[] = [];
      const reasonsEn: string[] = [];
      const watchoutsVi: string[] = [];
      const watchoutsEn: string[] = [];

      // 1. Goal alignment (+28)
      if (profile.primaryGoal === 'save_cost') {
        if (model.id === 'self_sufficient' || model.id === 'circular') {
          score += 26;
          reasonsVi.push('Trực tiếp cắt giảm chi phí rau gia vị hoặc phân bón hàng tháng của gia đình.');
          reasonsEn.push('Directly lowers recurring household grocery or fertilizer costs.');
        } else if (model.id === 'microgreens') {
          score += 14;
        }
      } else if (profile.primaryGoal === 'side_income') {
        if (model.id === 'nursery' || model.id === 'microgreens' || model.id === 'herbal') {
          score += 25;
          reasonsVi.push('Phù hợp thử nghiệm bán lô nhỏ cho cư dân gần nhà trước khi mở rộng.');
          reasonsEn.push('Well suited to small-batch neighborhood test sales before scaling.');
        } else if (model.id === 'balcony_service') {
          score += 16;
        }
      } else if (profile.primaryGoal === 'zero_waste') {
        if (model.id === 'circular') {
          score += 32;
          reasonsVi.push('Khép kín trực tiếp rác hữu cơ nhà bếp thành phân trùn hoặc dịch Bokashi.');
          reasonsEn.push('Directly turns kitchen bio-waste into living compost or Bokashi tea.');
        } else if (model.id === 'self_sufficient' || model.id === 'nursery') {
          score += 12;
        }
      } else if (profile.primaryGoal === 'service_skill') {
        if (model.id === 'balcony_service') {
          score += 32;
          reasonsVi.push('Tập trung vào kỹ năng khảo sát ánh sáng, chọn cây và thi công cho hộ đô thị.');
          reasonsEn.push('Focuses on surveying, plant selection, and balcony installation skills.');
        } else if (model.id === 'nursery') {
          score += 14;
        }
      } else if (profile.primaryGoal === 'automation') {
        if (model.id === 'smart_agri') {
          score += 34;
          reasonsVi.push('Trọng tâm vào tưới tự động, cảm biến dung kháng và theo dõi dữ liệu thực.');
          reasonsEn.push('Centers on drip automation, capacitive sensing, and real garden telemetry.');
        } else if (model.id === 'balcony_service') {
          score += 10;
        }
      }

      // 2. Sunlight match (+16 / -18)
      const reqRank = sunlightRank(model.sunlightRequirement);
      if (userSunRank >= reqRank) {
        score += 14;
        if (profile.sunlightLevel === 'low' && reqRank === 1) {
          reasonsVi.push('Hoạt động tốt ngay cả ở ban công ít nắng trực tiếp hoặc góc râm.');
          reasonsEn.push('Performs reliably even in low-sun or shaded apartment corners.');
        } else if (profile.sunlightLevel === 'high' && reqRank >= 2) {
          reasonsVi.push('Tận dụng tốt lợi thế nắng mạnh để cây tích lũy tinh dầu hoặc sinh khối.');
          reasonsEn.push('Takes advantage of strong sun exposure for herb oils and vigorous growth.');
        }
      } else {
        const gap = reqRank - userSunRank;
        score -= gap * 14;
        watchoutsVi.push('Ban công ít nắng hơn nhu cầu tối ưu của mô hình — cần chọn cây chịu râm hoặc bổ sung đèn.');
        watchoutsEn.push('Available sunlight is below ideal requirements—select shade-tolerant cultivars or grow lights.');
      }

      // 3. Area fit (+10 / -14)
      if (area >= model.minAreaSqm) {
        score += 8;
        if (area <= 3 && model.unitsPerSqm >= 6) {
          reasonsVi.push(`Phù hợp không gian gọn ${area} m² nhờ xếp khay/bầu mật độ cao.`);
          reasonsEn.push(`Fits a compact ${area} m² footprint with vertical/tray density.`);
        }
      } else {
        score -= 14;
        watchoutsVi.push(`Diện tích ${area} m² khá hẹp so với mức khởi điểm khuyến nghị (~${model.minAreaSqm} m²).`);
        watchoutsEn.push(`${area} m² is tighter than the suggested minimum (~${model.minAreaSqm} m²).`);
      }

      // 4. Budget fit (+12 / -12)
      const pilotUnits = Math.max(
        model.minUnits,
        Math.min(model.defaultUnits, Math.round(area * model.unitsPerSqm))
      );
      const minPilotCapex = model.minUnits * model.capexPerUnitVnd;
      const suggestedCapex = pilotUnits * model.capexPerUnitVnd;

      if (budget >= suggestedCapex) {
        score += 10;
      } else if (budget >= minPilotCapex) {
        score += 4;
        watchoutsVi.push('Ngân sách hiện tại phù hợp bắt đầu bằng một mẻ thử nghiệm quy mô nhỏ.');
        watchoutsEn.push('Current budget is best directed to a minimal starter pilot batch.');
      } else {
        score -= 14;
        watchoutsVi.push(
          `Ngân sách ${Math.round(budget / 1000).toLocaleString('vi-VN')}k đ hơi thấp so với bộ khởi đầu (~${Math.round(
            minPilotCapex / 1000
          ).toLocaleString('vi-VN')}k đ).`
        );
        watchoutsEn.push(
          `Budget is below typical starter setup (~${Math.round(minPilotCapex / 1000).toLocaleString('en-US')}k VND).`
        );
      }

      // 5. Weekly hours fit (+10 / -12)
      const minWeeklyHours = model.minUnits * model.hoursPerUnitWeekly;
      if (hours >= pilotUnits * model.hoursPerUnitWeekly) {
        score += 8;
        reasonsVi.push(`Quỹ thời gian ${hours} giờ/tuần đủ để vận hành nhịp chăm sóc đều đặn.`);
        reasonsEn.push(`${hours} hrs/week comfortably covers routine maintenance.`);
      } else if (hours >= minWeeklyHours) {
        score += 2;
      } else {
        score -= 12;
        watchoutsVi.push('Quỹ thời gian hàng tuần ít hơn mức tối thiểu để theo dõi lô đều.');
        watchoutsEn.push('Weekly time available is tight for keeping up with routine checks.');
      }

      // 6. Housing compatibility bonus/adjustment
      if (profile.housingType === 'apartment_balcony') {
        if (model.id === 'herbal') {
          watchoutsVi.push('Chưng nấu/sấy thảo mộc trong căn hộ cần thông gió tốt và chú ý an toàn vệ sinh bếp.');
          watchoutsEn.push('Indoor cooking or dehydrating herbs requires kitchen ventilation and strict hygiene.');
        }
        if (model.id === 'circular') {
          reasonsVi.push('Có thể dùng thùng 2 tầng hoặc Bokashi kín để hạn chế mùi và ruồi giấm trong chung cư.');
          reasonsEn.push('2-tier worm bins or sealed Bokashi fit apartments cleanly when vented properly.');
        }
      } else if (profile.housingType === 'garden_yard' && (model.id === 'nursery' || model.id === 'circular')) {
        score += 5;
      }

      if (reasonsVi.length === 0) {
        reasonsVi.push('Có quy trình thử nghiệm từng bước rõ ràng và công cụ kiểm chứng thông số đi kèm.');
        reasonsEn.push('Includes step-by-step SOPs and an interactive parameter verification engine.');
      }

      const finalScore = clamp(Math.round(score), 15, 98);
      const suggestedUnits = clamp(
        Math.round(
          Math.min(
            pilotUnits,
            Math.max(model.minUnits, Math.floor(hours / Math.max(0.1, model.hoursPerUnitWeekly)))
          )
        ),
        model.minUnits,
        model.maxUnits
      );

      return {
        model,
        score: finalScore,
        suggestedUnits,
        reasonsVi,
        reasonsEn,
        watchoutsVi,
        watchoutsEn,
        suggestedFirstStepVi: model.pilotChecklistVi[0] || '',
        suggestedFirstStepEn: model.pilotChecklistEn[0] || ''
      };
    }
  );

  return recommendations.sort((a, b) => b.score - a.score);
}

export function calculateSmallBatchUnitCost(
  input: BatchUnitCostInput
): BatchUnitCostResult {
  const material = Math.max(0, Number.isFinite(input.batchMaterialCostVnd) ? input.batchMaterialCostVnd : 0);
  const packaging = Math.max(0, Number.isFinite(input.packagingCostVnd) ? input.packagingCostVnd : 0);
  const utility = Math.max(0, Number.isFinite(input.utilityDeliveryCostVnd) ? input.utilityDeliveryCostVnd : 0);
  const laborHours = Math.max(0, Number.isFinite(input.laborHours) ? input.laborHours : 0);
  const hourlyRate = Math.max(0, Number.isFinite(input.hourlyRateVnd) ? input.hourlyRateVnd : 0);
  const totalProduced = Math.max(1, Math.round(Number.isFinite(input.totalUnitsProduced) ? input.totalUnitsProduced : 1));
  const spoilage = clamp(Math.round(Number.isFinite(input.spoilageUnits) ? input.spoilageUnits : 0), 0, totalProduced);
  const targetPrice = Math.max(0, Number.isFinite(input.targetUnitPriceVnd) ? input.targetUnitPriceVnd : 0);

  const sellableUnits = Math.max(0, totalProduced - spoilage);
  const totalDirectCostVnd = Math.round(material + packaging + utility);
  const laborCostVnd = Math.round(laborHours * hourlyRate);
  const totalCostInclLaborVnd = totalDirectCostVnd + laborCostVnd;

  const unitCostExclLaborVnd =
    sellableUnits > 0 ? Math.round(totalDirectCostVnd / sellableUnits) : totalDirectCostVnd;
  const unitCostInclLaborVnd =
    sellableUnits > 0 ? Math.round(totalCostInclLaborVnd / sellableUnits) : totalCostInclLaborVnd;

  const estimatedGrossRevenueVnd = Math.round(sellableUnits * targetPrice);
  const batchNetExclLaborVnd = estimatedGrossRevenueVnd - totalDirectCostVnd;
  const batchNetInclLaborVnd = estimatedGrossRevenueVnd - totalCostInclLaborVnd;

  const grossMarginPct =
    estimatedGrossRevenueVnd > 0
      ? Math.round(((estimatedGrossRevenueVnd - totalCostInclLaborVnd) / estimatedGrossRevenueVnd) * 1000) / 10
      : null;

  const breakEvenUnits =
    targetPrice > 0 ? Math.ceil(totalCostInclLaborVnd / targetPrice) : null;

  return {
    sellableUnits,
    totalDirectCostVnd,
    laborCostVnd,
    totalCostInclLaborVnd,
    unitCostExclLaborVnd,
    unitCostInclLaborVnd,
    estimatedGrossRevenueVnd,
    batchNetExclLaborVnd,
    batchNetInclLaborVnd,
    grossMarginPct,
    breakEvenUnits
  };
}

export function filterHubArticles(
  articles: HubArticleMeta[],
  options: HubArticleFilterOptions
): HubArticleMeta[] {
  const categorySlug = options.categorySlug || 'all';
  const queryNorm = normalizeVietnameseText(options.searchQuery || '');
  const sortBy = options.sortBy || 'newest';

  const filtered = articles.filter((item) => {
    if (categorySlug !== 'all' && item.categorySlug !== categorySlug) {
      return false;
    }
    if (!queryNorm) return true;
    const haystack = normalizeVietnameseText(`${item.title} ${item.description} ${item.slug}`);
    return haystack.includes(queryNorm);
  });

  const sorted = [...filtered];
  if (sortBy === 'oldest') {
    sorted.sort((a, b) => (a.lastmod || '').localeCompare(b.lastmod || '') || a.title.localeCompare(b.title));
  } else if (sortBy === 'title_asc') {
    sorted.sort((a, b) => a.title.localeCompare(b.title, 'vi'));
  } else {
    sorted.sort((a, b) => (b.lastmod || '').localeCompare(a.lastmod || '') || a.title.localeCompare(b.title));
  }

  return sorted;
}

export function getSiloComparisonRows(): SiloComparisonRow[] {
  const siloIds: GreenModelId[] = [
    'nursery',
    'herbal',
    'balcony_service',
    'circular',
    'microgreens',
    'smart_agri'
  ];

  return siloIds.map((id) => {
    const m = GREEN_ECONOMY_MODELS[id];
    const minHours = Number((m.minUnits * m.hoursPerUnitWeekly).toFixed(1));
    const typHours = Number((m.defaultUnits * m.hoursPerUnitWeekly).toFixed(1));
    return {
      modelId: m.id,
      categorySlug: m.categorySlug || '',
      titleVi: m.titleVi,
      titleEn: m.titleEn,
      minAreaSqm: m.minAreaSqm,
      sunlightRequirement: m.sunlightRequirement,
      starterCapitalBandVi: m.starterCapitalBandVi,
      starterCapitalBandEn: m.starterCapitalBandEn,
      weeklyHoursBandVi: `${minHours} – ${typHours} giờ/tuần`,
      weeklyHoursBandEn: `${minHours} – ${typHours} hrs/wk`,
      complianceFocusVi: m.complianceNotesVi[0] || '',
      complianceFocusEn: m.complianceNotesEn[0] || '',
      linkedEngineId: m.linkedEngineId
    };
  });
}
