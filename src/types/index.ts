/**
 * HỢP ĐỒNG DỮ LIỆU CỐT LÕI HỆ SINH THÁI YÊU TRỒNG CÂY
 * Tuân thủ 15 móc nối tương thích (H1 - H15) từ KE_HOACH_MILESTONES.md
 */

export type PlantCategory = 'herb' | 'fruit' | 'ornamental' | 'space' | 'recycle' | 'culinary' | 'forest' | 'multipurpose' | 'endemic' | 'preservation';

export type NftAssetClass = 'botanical' | 'space_method' | 'eco_invention' | 'culinary_recipe' | 'geo_forest_10000m2';

export interface ForestGeoSpec {
  total_area_m2: number;      // Tổng diện tích thực tế tính bằng m² (VD: 224,080,000 m²)
  unit_area_m2: number;       // Mặc định 10,000 m² / 1 NFT (1 ha)
  max_nft_supply: number;     // Tổng số Lô NFT tối đa = Math.floor(total_area_m2 / 10000)
  center_lat: number;         // Vĩ độ tâm khu vực rừng
  center_lng: number;         // Kinh độ tâm khu vực rừng
  radius_km: number;          // Bán kính khu vực rừng cho phép đúc NFT (km)
  province: string;           // Tỉnh / Vùng sinh thái
  unesco_or_status: string;   // Danh hiệu bảo tồn (UNESCO / Ramsar / Vườn Quốc Gia)
}

export interface BlueprintSpec {
  target_area: string;
  difficulty_level: string;
  cost_estimate_vnd: string;
  components: string[];
  tools_needed: string[];
  estimated_setup_hours: number;
}

export interface EcoInventionSpec {
  waste_input: string;
  output_yield: string;
  carbon_offset_kg_year: number;
  materials_cost_vnd: string;
  upcycled_components: string[];
}

export interface RecipeSpec {
  prep_time_minutes: number;
  cook_time_minutes: number;
  servings: string;
  botanical_ingredients: string[];
  health_benefits: string[];
}

export interface MultipurposeSpec {
  production_functions: string[];
  production_functions_en?: string[];
  service_functions: string[];
  service_functions_en?: string[];
  nitrogen_fixing: boolean;
  coppicing_ability: 'high' | 'moderate' | 'low';
  canopy_stratum: 'emergent' | 'canopy' | 'understory' | 'shrub';
  land_use_systems: string[];
  land_use_systems_en?: string[];
}

export interface EndemicConservationSpec {
  iucn_status: 'CR' | 'EN' | 'VU' | 'NT' | 'LC' | 'DD' | 'NE'; // NE = Not Evaluated (chưa có đánh giá IUCN)
  vietnam_decree_84: 'IA' | 'IIA' | 'Not_Listed';
  cites_appendix: 'I' | 'II' | 'None';
  distribution_provinces: string[];
  distribution_provinces_en?: string[];
  elevation_range_m: string;
  legal_cultivation_allowed: boolean;
  conservation_note: string;
  conservation_note_en?: string;
}

export interface PreservationSpec {
  method_type: 'fresh_cold' | 'ambient_curing' | 'freezing' | 'drying' | 'fermentation';
  optimal_temp_c: string;
  optimal_rh_percent: string;
  shelf_life_range: string;
  shelf_life_range_en?: string;
  ethylene_profile: 'high_producer' | 'sensitive' | 'neutral';
  chilling_injury_temp_c?: string;
  food_safety_warning: string;
  food_safety_warning_en?: string;
}

export interface PlantHeartReview {
  id: string;
  plant_slug: string;
  author_name: string;
  author_handle?: string;
  author_wallet?: string;
  is_nft_owner?: boolean;      // Được xác thực chéo với sổ cái NFT trên Server
  hearts: 1 | 2 | 3 | 4 | 5;   // Thang điểm 1 đến 5 Trái Tim Đỏ ❤️
  context_tag?: string;        // Thẻ ngữ cảnh thực tế (VD: 'Sân thượng', 'Ban công', 'Đã làm thử', 'Tại rừng')
  comment: string;
  image_urls: string[];        // Tối đa 2 ảnh tĩnh đã nén WebP (Cấm tuyệt đối video)
  images?: string[];           // Alias hỗ trợ truyền payload
  created_at: string;
}

export interface PlantHeartSummary {
  average_hearts: number;      // VD: 4.9
  total_reviews: number;       // Tổng lượt thả tim / bình luận
  photo_count: number;         // Số bình luận có đính kèm ảnh
}

export interface RegionalSeason {
  north: string;     // Lịch mùa miền Bắc
  central: string;   // Lịch mùa miền Trung
  south: string;     // Lịch mùa miền Nam
  best_months: number[]; // Tháng lý tưởng nhất để giâm/chiết (1-12)
  warning?: string;  // Cảnh báo thời tiết không nên nhân giống
}

export interface PlantMedicalInfo {
  uses: string[];               // Công dụng thực tế (giải cảm, trị ho, an thần...)
  folk_remedies?: string[];     // Bài thuốc dân gian tham khảo
  preparation?: string[];       // Cách sơ chế tại nhà (nấu siro, sấy trà...)
  toxicity_warning?: string;    // Cảnh báo độc tính hoặc đối tượng kiêng kỵ
  contraindications?: string[]; // Chống chỉ định chuyên sâu theo Dược điển V
  drug_interactions?: string[]; // Tương tác thuốc Tây cần lưu ý
  disclaimer: string;           // Tuyên bố từ chối trách nhiệm y tế
  confusion_risk?: {            // Phân biệt với cây dễ nhầm lẫn
    confused_with: string;
    distinguishing_features: string;
  };
}

export interface PlantFAQ {
  question: string;
  answer: string;
}

export interface PlantHowToStep {
  step: number;
  title: string;
  instruction: string;
}

export interface PlantBotanicalDetails {
  family?: string;              // Họ thực vật chuẩn Latinh & tên Việt (e.g. Lamiaceae - Họ Hoa Môi)
  native_range?: string;        // Vùng phân bố địa lý (Việt Nam, Đông Nam Á...)
  active_compounds?: string[];  // Hoạt chất hóa thực vật chính (Thymol, Carvacrol, Tanin...)
  ecological_features?: string[]; // Đặc điểm hình thái/sinh thái then chốt, dùng khi loài chưa có hoạt chất được công bố
  soil_ph?: string;             // Độ pH đất tối ưu (e.g. 6.0 - 7.0)
  ideal_temp?: string;          // Nhiệt độ sinh trưởng lý tưởng (e.g. 22°C - 32°C)
  pot_size?: string;            // Kích thước chậu ban công khuyến nghị (e.g. 25cm - 40cm)
}

export interface Plant {
  id: string;                   // UUID
  slug: string;                 // URL slug bất biến
  common_name: string;          // Tên phổ biến nhất (Húng chanh)
  common_name_en?: string;       // Tên Tiếng Anh tự động từ DB
  scientific_name: string;      // Tên khoa học quốc tế chuẩn (Plectranthus amboinicus)
  aliases: string[];            // Tên gọi địa phương (Tần dày lá, rau thơm lông...)
  category: PlantCategory;      // herb | fruit | ornamental
  description: string;          // Mô tả tổng quan
  description_en?: string;      // Mô tả Tiếng Anh tự động từ DB
  translations_en?: any;        // Toàn bộ dữ liệu tiếng Anh cấu trúc tự động từ DB
  quick_answer?: string;        // Khối AEO Direct Answer 40-60 từ tối ưu cho AI Overviews / Perplexity
  botanical_details?: PlantBotanicalDetails; // GEO Entity Grounding & Knowledge Graph
  image_url: string;            // Ảnh đại diện chất lượng cao
  image_credit?: string;        // Tác giả / nguồn ảnh bìa (bắt buộc với ảnh CC BY / CC BY-SA)
  image_license?: string;       // Giấy phép ảnh bìa (VD: CC BY-SA 4.0, CC BY 4.0, Public Domain)
  image_sha256?: string;        // Bằng chứng mã băm cho Web3
  sunlight: 'full_sun' | 'partial_shade' | 'indoor'; // Ánh sáng
  watering: 'daily' | 'moderate' | 'drought_tolerant'; // Lịch tưới
  propagation_difficulty: 1 | 2 | 3 | 4 | 5; // Độ khó nhân giống (1: Rất dễ - 5: Khó)
  growth_time: string;          // Thời gian từ ươm đến thu hoạch (ví dụ: 45 ngày, 6 tháng)
  container_suitable: boolean;  // Trồng được trong chậu/ban công không
  seasonality?: RegionalSeason; // Lịch nông vụ theo vùng
  cultivation_guide?: { soil?: string; watering?: string; sunlight?: string; fertilizing?: string }; // Hướng dẫn kỹ thuật canh tác
  medical_info?: PlantMedicalInfo; // Thông tin y tế & cảnh báo (dành cho herb)
  how_to_grow_steps?: PlantHowToStep[]; // GEO & HowTo Schema
  faqs?: PlantFAQ[];            // AEO FAQPage Schema
  academic_citations?: string[]; // GEO Authoritative Citations (Dược điển, Sách GS Đỗ Tất Lợi)
  reference_sources?: Array<{ title: string; author?: string; organization?: string; verification_type?: string; url?: string }> | string[]; // Nguồn tham khảo uy tín thẩm định
  monetization_tips?: string[]; // Gợi ý kiếm tiền từ cây này
  subcategory?: string;         // Phân nhóm phụ (ví dụ: Trị ho & Hô hấp, Lọc khí NASA, Cam chanh...)
  collection_slugs?: string[];  // Danh sách slug bộ sưu tập/chuyên đề chứa cây này
  tags: string[];
  nft_class?: NftAssetClass;    // Hạng tài sản NFT tương ứng
  related_plant_ids?: string[]; // Liên kết chéo sang cây nguyên liệu/liên quan
  forest_spec?: ForestGeoSpec;  // Thông số địa lý & quỹ diện tích cho Rừng (10.000m²/NFT)
  blueprint_spec?: BlueprintSpec; // Bản vẽ kỹ thuật & dự toán không gian (space)
  eco_spec?: EcoInventionSpec;  // Thông số tái chế & giảm carbon (recycle)
  recipe_spec?: RecipeSpec;    // Công thức ẩm thực & dưỡng sinh (culinary)
  mpts_spec?: MultipurposeSpec; // Thông số cây đa dụng ICRAF (multipurpose)
  endemic_spec?: EndemicConservationSpec; // Hồ sơ bảo tồn thực vật đặc hữu VN (endemic)
  preservation_spec?: PreservationSpec; // Thông số bảo quản sau thu hoạch UC Davis/FAO (preservation)
}

export interface PlantCollection {
  id: string;
  slug: string;
  title: string;
  title_en: string;
  subtitle: string;
  subtitle_en: string;
  description: string;
  description_en: string;
  icon: string;
  badge: string;
  badge_en: string;
  themeColor: 'emerald' | 'amber' | 'purple' | 'blue' | 'rose' | 'teal';
  plantIds: string[];
  benefits: string[];
  benefits_en: string[];
  companion_planting_tip?: string;
  companion_planting_tip_en?: string;
}

export interface PlantFilterOptions {
  category?: PlantCategory | 'all';
  subcategory?: string;
  tag?: string;
  collection?: string;
  sunlight?: 'all' | 'full_sun' | 'partial_shade' | 'indoor';
  watering?: 'all' | 'daily' | 'moderate' | 'drought_tolerant';
  difficulty?: 'all' | 'easy' | 'medium' | 'hard';
  searchQuery?: string;
}

export type ContentType = 'question' | 'answer' | 'diary' | 'swap_offer';
export type ContentStatus = 'visible' | 'pending' | 'hidden';

export interface ClinicAnswer {
  id: string;
  question_id: string;
  author_name: string;
  author_badge?: string; // 'Nhà Vườn Kinh Nghiệm' | 'Dược Sĩ Cổ Truyền' | 'Thành Viên Tích Cực'
  content: string;
  upvotes: number;
  created_at: string;
  is_verified?: boolean;
}

export interface ClinicQuestion {
  id: string;
  user_id: string;
  user_name: string;
  title: string;
  description: string;
  plant_name_hint?: string;
  region: 'north' | 'central' | 'south'; // Vùng miền để chẩn đoán chính xác
  symptoms: string[];                    // Vàng lá, rệp sáp, thối rễ...
  images: string[];                      // Danh sách ảnh lá bệnh đã tẩy EXIF
  ai_instant_diagnosis?: string;         // Phân tích sơ bộ tức thì của AI trong 3s
  answers: ClinicAnswer[];
  reports_count?: number;
  status: ContentStatus;
  created_at: string;
  is_mine?: boolean;                     // Máy chủ xác nhận người xem là người đăng ca bệnh
}

export interface UserGardenPlant {
  id: string;
  plant_id: string;
  plant_name: string;
  scientific_name: string;
  category: PlantCategory;
  planted_date: string;
  location: string;
  image_url: string;
  notes?: string;
  watering_interval_days: number;
  last_watered_date: string;
  passport_token_id?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar_url: string;
  badge: string;
  karma_points: number;
  heart_points?: number; // Trái tim yêu thương & uy tín nhà vườn
  joined_date: string;
}

export interface Web3TestnetPassport {
  token_id: string;
  plant_name: string;
  scientific_name: string;
  owner_address: string;
  minted_at: string;
  image_url: string;
  image_sha256: string;
  network: 'Base Sepolia' | 'Polygon Amoy' | 'Ethereum Sepolia' | string;
  evolution_stage: 1 | 2 | 3;           // 1: Mầm non, 2: Cây sinh trưởng, 3: Đơm hoa kết trái
  transaction_hash: string;
  is_testnet: true;
  is_onchain?: boolean;
  contract_address?: string;
}

export interface GardenModeConfig {
  mode: PlantCategory;
  title: string;
  tagline: string;
  hero_image: string;
  badge_color: string;
}

export type SwapOfferType = 'giveaway' | 'exchange' | 'seek';

export interface SwapOffer {
  id: string;
  user_id: string;
  user_name: string;
  user_avatar?: string;
  region_zone: 'north' | 'central' | 'south'; // Tuân thủ H4 (Lịch vùng miền)
  location_name: string;                      // Tuân thủ H8 (Làm mờ, cấp Quận/Huyện, không lưu GPS)
  plant_name: string;
  scientific_name?: string;
  offer_type: SwapOfferType;                  // 'giveaway' | 'exchange' | 'seek'
  item_type: string;                          // 'Cành giâm' | 'Hạt giống' | 'Cây con bầu đất' | 'Cây chậu'
  description: string;
  quarantine_pledge: boolean;                 // Cam kết quy tắc cách ly cây 7 ngày
  image_url: string;
  status: ContentStatus;                      // Tuân thủ H5
  created_at: string;
  contact_note?: string;
  // Extended marketplace & matching fields
  plant_category?: 'herb' | 'vegetable' | 'fruit' | 'ornamental' | 'seed' | 'rare';
  item_format?: 'cutting' | 'seedling' | 'seed' | 'bulb' | 'potted';
  delivery_method?: 'meetup' | 'postal_ship' | 'both';
  quantity_total?: number;
  quantity_available?: number;
  wanted_in_return?: string;
  linked_plant_slug?: string;
  linked_plant_category?: PlantCategory;
  care_difficulty?: 'easy' | 'medium' | 'hard';
  fulfillment_status?: 'open' | 'reserved' | 'fulfilled';
  interest_count?: number;
  province_name?: string;
  is_mine?: boolean;                          // Máy chủ xác nhận tin của người đang xem
  is_expired?: boolean;                       // Quá 90 ngày chưa làm mới nên không còn trên bảng tin
  age_seconds?: number;                       // Tuổi của tin tính từ lần đăng hoặc làm mới gần nhất
}

// ==========================================
// MÔ HÌNH VƯỜN SỐ & NHẬT KÝ CÂY TRỒNG (MS4 - H1, H5, H7)
// ==========================================
export type GardenType = 'balcony' | 'rooftop' | 'backyard' | 'indoor_window';
export type PlantGrowthStatus = 'healthy' | 'flowering' | 'fruiting' | 'recovering' | 'dormant';

export interface UserGarden {
  id: string;
  user_id: string;
  user_name: string;
  garden_name: string;
  garden_type: GardenType;
  city: string;
  description?: string;
  created_at?: string;
}

export interface GardenPlant {
  id: string;
  garden_id: string;
  plant_id?: string;
  custom_name: string;
  species_name?: string;
  planted_date: string; // YYYY-MM-DD
  pot_type: string;
  current_status: PlantGrowthStatus;
  cover_image_url: string;
  notes?: string;
  created_at?: string;
  last_watered_at?: string; // YYYY-MM-DD
  last_fertilized_at?: string; // YYYY-MM-DD
  watering_interval_days?: number;
  fertilizing_interval_days?: number;

  // Trường Game Hóa Nông Nghiệp & Chỉ Số Sinh Tồn (MS7 - Eco-Gaming)
  growth_stage?: number; // 1: Sprout, 2: Seedling, 3: Vegetative, 4: Flowering, 5: Fruiting
  growth_exp?: number; // Điểm kinh nghiệm sinh trưởng
  health_score?: number; // 0 - 100%
  moisture_level?: number; // 0 - 100% (Độ ẩm đất)
  nutrient_level?: number; // 0 - 100% (Dinh dưỡng đất)
  sunlight_level?: number; // 0 - 100% (Năng lượng ánh sáng)
  soil_level?: number; // 0 - 100% (Độ xốp, màu mỡ của đất)
  last_evaluated_at?: string; // ISO datetime của lần tính toán phân rã gần nhất
  total_harvests?: number; // Tổng số đợt thu hoạch thành công

  // Trường Web3 On-Chain NFT Passport (Ethereum Sepolia)
  passport_token_id?: string; // Token ID trên smart contract Sepolia
  passport_tx_hash?: string; // Hash giao dịch đúc on-chain thật
  passport_network?: string; // e.g. 'Ethereum Sepolia'
  passport_contract_addr?: string; // 0x5994cd371311fb1ddc1a3354b6979acd3cd342a7
  passport_minted_at?: string; // ISO datetime
}

export type GardenCareLogType = 'water' | 'fertilize' | 'prune' | 'pest' | 'repot' | 'harvest' | 'expense';
export type HarvestUnit = 'kg' | 'g' | 'piece' | 'bunch';

/** Một dòng trong sổ vườn: việc chăm, thu hoạch hoặc chi phí có thật */
export interface GardenCareLog {
  id: string;
  /** null: chi phí chung của cả vườn, hoặc chậu đã xóa */
  plant_id: string | null;
  plant_name: string;
  care_type: GardenCareLogType;
  date: string; // YYYY-MM-DD theo giờ địa phương
  note?: string | null;
  amount?: number | null;
  unit?: HarvestUnit | null;
  value_vnd?: number | null;
  /** Ngày tưới hoặc bón trước đó, để hoàn tác */
  prev_date?: string | null;
  created_at?: string;
  pending_sync?: boolean;
}

export type GardenCareItemType = 'water' | 'fertilizer' | 'soil' | 'sunlight' | 'spray' | 'seeds';

export interface UserInventoryItem {
  item_type: GardenCareItemType;
  quantity: number;
  name_vi: string;
  name_en: string;
  name_zh: string;
  icon: string;
  heart_price: number;
  description_vi: string;
  description_en: string;
  description_zh: string;
  exp_boost: number;
  vital_target: 'moisture' | 'nutrient' | 'soil' | 'sunlight' | 'health';
  vital_increase: number;
}

export interface PlantGrowthProfile {
  plant_id?: string;
  plant_name: string;
  scientific_name?: string;
  category: 'herb' | 'fruit' | 'veggie' | 'flower' | 'root';
  base_maturity_days: number;
  target_exp: number;
  stage_thresholds: {
    stage: number;
    name_vi: string;
    name_en: string;
    name_zh: string;
    icon: string;
    exp_required: number;
    day_offset: number;
  }[];
}

export interface PlantCareActionResult {
  success: boolean;
  message_vi: string;
  message_en: string;
  message_zh: string;
  action: GardenCareItemType;
  exp_gained: number;
  level_up: boolean;
  old_stage: number;
  new_stage: number;
  plant: GardenPlant;
}

export interface PlantHarvestRecord {
  id: string;
  garden_plant_id: string;
  user_id: string;
  harvest_date: string;
  reward_hearts: number;
  notes?: string;
  created_at?: string;
}

export interface PlantMintVoucher {
  recipient: string;
  plantRecordId: number | string;
  plantName: string;
  scientificName: string;
  stage: number;
  sha256Proof: string;
  tokenURI: string;
  nonce: string;
  deadline: number;
}

export interface PlantDiaryEntry {
  id: string;
  garden_plant_id: string;
  user_id: string;
  entry_date: string; // YYYY-MM-DD
  stage: string;
  note: string;
  image_url: string;
  image_sha256?: string;
  pending_sync?: boolean;   // Mới chỉ có trên máy này, chưa lên máy chủ
  metrics?: {
    height_cm?: number;
    fruit_count?: number;
    health_score?: number;
  };
  status: ContentStatus;
  created_at?: string;
}
