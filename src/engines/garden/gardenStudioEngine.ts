/**
 * DIGITAL GARDEN STUDIO ENGINE — YEUTRONGCAY.COM
 *
 * Pure deterministic analytics, micro-zone inference, 7-day care forecast,
 * RFC 5545 iCalendar export, filtering/sorting, and versioned JSON backup/restore.
 * Zero DOM/browser globals so unit tests run natively in Node.
 */

import type {
  GardenCareLog,
  GardenPlant,
  GardenType,
  PlantDiaryEntry,
  PlantGrowthProfile,
  UserGarden
} from '../../types/index.ts';
import type { RegionKey } from '../../data/seasonalCalendar.ts';
import type { ClinicHistoryRecord } from '../../features/clinic/types.ts';
import { SEED_PLANTS } from '../../data/plants.ts';
import { getPlantGrowthProfile } from '../../services/gardenGameService.ts';
import {
  matchGardenPlantToSeedPlant,
  evaluatePlantSeasonality
} from '../../utils/gardenSeasonalIntegration.ts';
import { tx } from '../../utils/localeUtils.ts';
import { addDays, dayKey, daysBetween, toDayKey } from '../../utils/dayKey.ts';

export type GardenZoneId =
  | 'balcony_sunny'
  | 'balcony_shaded'
  | 'rooftop'
  | 'window_indoor'
  | 'courtyard';

export interface GardenZoneMeta {
  id: GardenZoneId;
  labelVi: string;
  labelEn: string;
  labelZh: string;
  shortVi: string;
  shortEn: string;
  shortZh: string;
  sunProfileVi: string;
  sunProfileEn: string;
  sunProfileZh: string;
  badgeClass: string;
}

export const GARDEN_ZONES: Record<GardenZoneId, GardenZoneMeta> = {
  balcony_sunny: {
    id: 'balcony_sunny',
    labelVi: 'Ban công nắng gắt (Đông/Tây)',
    labelEn: 'Sunny Balcony (East/West)',
    labelZh: '强日照阳台（东/西向）',
    shortVi: 'Ban công nắng',
    shortEn: 'Sunny Balcony',
    shortZh: '向阳阳台',
    sunProfileVi: '4–6 giờ nắng trực tiếp',
    sunProfileEn: '4–6 hrs direct sun',
    sunProfileZh: '每天4–6小时直射阳光',
    badgeClass:
      'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-200 border-amber-200 dark:border-amber-800/60'
  },
  balcony_shaded: {
    id: 'balcony_shaded',
    labelVi: 'Ban công bán râm / Mái che',
    labelEn: 'Shaded / Covered Balcony',
    labelZh: '半阴/有遮挡的阳台',
    shortVi: 'Ban công râm',
    shortEn: 'Shaded Balcony',
    shortZh: '半阴阳台',
    sunProfileVi: '2–3 giờ nắng tán xạ',
    sunProfileEn: '2–3 hrs filtered light',
    sunProfileZh: '每天2–3小时散射光',
    badgeClass:
      'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800/60'
  },
  rooftop: {
    id: 'rooftop',
    labelVi: 'Sân thượng thoáng gió',
    labelEn: 'Open Rooftop Terrace',
    labelZh: '通风屋顶',
    shortVi: 'Sân thượng',
    shortEn: 'Rooftop',
    shortZh: '屋顶',
    sunProfileVi: '6+ giờ nắng toàn phần',
    sunProfileEn: '6+ hrs full sun',
    sunProfileZh: '每天6小时以上全日照',
    badgeClass:
      'bg-orange-50 dark:bg-orange-950/50 text-orange-800 dark:text-orange-200 border-orange-200 dark:border-orange-800/60'
  },
  window_indoor: {
    id: 'window_indoor',
    labelVi: 'Bệ cửa sổ / Trong nhà',
    labelEn: 'Windowsill / Indoor',
    labelZh: '窗台/室内',
    shortVi: 'Cửa sổ / Nội thất',
    shortEn: 'Indoor Window',
    shortZh: '室内窗台',
    sunProfileVi: 'Ánh sáng gián tiếp',
    sunProfileEn: 'Bright indirect light',
    sunProfileZh: '明亮散射光',
    badgeClass:
      'bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-200 border-teal-200 dark:border-teal-800/60'
  },
  courtyard: {
    id: 'courtyard',
    labelVi: 'Sân vườn / Hiên nhà',
    labelEn: 'Courtyard / Patio',
    labelZh: '庭院/檐下',
    shortVi: 'Sân vườn',
    shortEn: 'Courtyard',
    shortZh: '庭院',
    sunProfileVi: 'Nắng gió tự nhiên',
    sunProfileEn: 'Natural patio light',
    sunProfileZh: '自然庭院光照',
    badgeClass:
      'bg-lime-50 dark:bg-lime-950/50 text-lime-800 dark:text-lime-200 border-lime-200 dark:border-lime-800/60'
  }
};

export const zoneShort = (z: GardenZoneMeta): string => tx({ vi: z.shortVi, en: z.shortEn, zh: z.shortZh });
export const zoneLabel = (z: GardenZoneMeta): string => tx({ vi: z.labelVi, en: z.labelEn, zh: z.labelZh });
export const zoneSun = (z: GardenZoneMeta): string => tx({ vi: z.sunProfileVi, en: z.sunProfileEn, zh: z.sunProfileZh });

export interface PlantCareEvaluation {
  daysSinceWater: number;
  daysSinceFertilize: number;
  waterInterval: number;
  fertilizeInterval: number;
  needsWater: boolean;
  needsFertilize: boolean;
  isThirsty: boolean;
  isHungry: boolean;
  isStressed: boolean;
  isMature: boolean;
  urgencyScore: number;
}

export interface GardenRecommendation {
  id: string;
  severity: 'urgent' | 'warning' | 'info';
  titleVi: string;
  titleEn: string;
  detailVi: string;
  detailEn: string;
  targetTab: 'plants' | 'tasks' | 'timeline' | 'analytics';
}

export interface GardenAnalyticsResult {
  overallHealthIndex: number;
  healthTier: 'thriving' | 'stable' | 'needs_attention' | 'critical';
  avgMoisture: number;
  avgNutrient: number;
  avgSunlight: number;
  avgSoil: number;
  avgHealth: number;
  totalPlants: number;
  dueWaterCount: number;
  dueFertilizeCount: number;
  thirstyCount: number;
  hungryCount: number;
  stressedCount: number;
  matureCount: number;
  peakSeasonCount: number;
  totalHarvests: number;
  totalDiaries: number;
  activeClinicCases: number;
  mintedNftCount: number;
  speciesBreakdown: Array<{ category: PlantGrowthProfile['category']; count: number; percent: number }>;
  zoneBreakdown: Array<{ zoneId: GardenZoneId; count: number; percent: number }>;
  smartRecommendations: GardenRecommendation[];
}

export interface ForecastPlantTask {
  plantId: string;
  plantName: string;
  overdueDays: number;
}

export interface GardenForecastDay {
  dayOffset: number;
  dateIso: string;
  waterPlants: ForecastPlantTask[];
  fertilizePlants: ForecastPlantTask[];
  totalTasks: number;
}

export type GardenPlantSortOption = 'urgency' | 'newest' | 'health_asc' | 'exp_desc' | 'name_asc';

export type GardenPlantStatusFilter =
  | 'all'
  | 'attention'
  | 'thirsty'
  | 'hungry'
  | 'mature'
  | 'flowering'
  | 'recovering'
  | 'nft';

export interface GardenPlantFilterCriteria {
  searchQuery?: string;
  statusFilter?: GardenPlantStatusFilter;
  zoneFilter?: 'all' | GardenZoneId;
  categoryFilter?: 'all' | PlantGrowthProfile['category'];
  sortBy?: GardenPlantSortOption;
}

export interface HarvestLogRecord {
  id: string;
  plantId: string;
  plantName: string;
  date: string;
  seedCount: number;
  seedNameVi: string;
  seedNameEn: string;
  heartsEarned: number;
}

export interface GardenBackupPayload {
  schema_version: 'ytc-garden-backup-v1';
  exported_at: string;
  garden: UserGarden;
  plants: GardenPlant[];
  diaries: PlantDiaryEntry[];
  zonesMap: Record<string, GardenZoneId>;
  harvestLogs: HarvestLogRecord[];
  /** Thêm sau bản v1 đầu tiên nên tệp cũ không có */
  careLogs?: GardenCareLog[];
}

/**
 * Strip Vietnamese diacritics and normalize Đ/đ for accent-insensitive search.
 */
export function normalizeVietnameseText(input: string): string {
  return (input || '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Infer a plant's micro-zone from explicit overrides, pot description, or garden type.
 */
export function inferPlantZone(
  plant: GardenPlant,
  gardenType?: GardenType,
  zonesMap?: Record<string, GardenZoneId>
): GardenZoneId {
  const mapped = zonesMap?.[plant.id];
  if (mapped && GARDEN_ZONES[mapped]) {
    return mapped;
  }

  const potLower = normalizeVietnameseText(`${plant.pot_type || ''} ${plant.notes || ''}`);
  if (potLower.includes('san thuong') || potLower.includes('rooftop')) {
    return 'rooftop';
  }
  if (potLower.includes('cua so') || potLower.includes('trong nha') || potLower.includes('indoor')) {
    return 'window_indoor';
  }
  if (potLower.includes('treo') || potLower.includes('ram') || potLower.includes('mai che')) {
    return 'balcony_shaded';
  }
  if (potLower.includes('san vuon') || potLower.includes('hien')) {
    return 'courtyard';
  }

  if (gardenType === 'rooftop') return 'rooftop';
  if (gardenType === 'indoor_window') return 'window_indoor';
  if (gardenType === 'backyard') return 'courtyard';
  return 'balcony_sunny';
}

/** Số ngày lịch đã qua theo giờ địa phương; 999 khi chưa có ngày hợp lệ */
export function calculateDaysBetween(dateStr?: string, now: Date = new Date()): number {
  const key = toDayKey(dateStr);
  return key ? Math.max(0, daysBetween(key, dayKey(now))) : 999;
}

/**
 * Evaluate care urgency and vital alerts for a single potted plant.
 */
export function evaluatePlantCareStatus(
  plant: GardenPlant,
  now: Date = new Date()
): PlantCareEvaluation {
  const daysSinceWater = calculateDaysBetween(plant.last_watered_at || plant.planted_date, now);
  const daysSinceFertilize = calculateDaysBetween(plant.last_fertilized_at || plant.planted_date, now);
  const waterInterval = Math.max(1, plant.watering_interval_days || 1);
  const fertilizeInterval = Math.max(1, plant.fertilizing_interval_days || 14);

  const needsWater = daysSinceWater >= waterInterval;
  const needsFertilize = daysSinceFertilize >= fertilizeInterval;

  const moisture = plant.moisture_level ?? 80;
  const nutrients = plant.nutrient_level ?? 75;
  const health = plant.health_score ?? 100;
  const stage = plant.growth_stage ?? 1;

  const isThirsty = moisture < 50;
  const isHungry = nutrients < 45;
  const isStressed = health < 70 || plant.current_status === 'recovering';
  const isMature = stage >= 5;

  // Xếp theo tình trạng thật và số ngày trễ, không theo chỉ số mô phỏng của trò chơi
  let urgencyScore = 0;
  if (plant.current_status === 'recovering') urgencyScore += 45;
  if (needsWater) urgencyScore += 20 + Math.min(20, (daysSinceWater - waterInterval) * 5);
  if (needsFertilize) urgencyScore += 10;

  return {
    daysSinceWater,
    daysSinceFertilize,
    waterInterval,
    fertilizeInterval,
    needsWater,
    needsFertilize,
    isThirsty,
    isHungry,
    isStressed,
    isMature,
    urgencyScore
  };
}

/**
 * Filter and sort plants using accentless Vietnamese search, status, micro-zone, and category.
 */
export function filterAndSortGardenPlants(
  plants: GardenPlant[],
  criteria: GardenPlantFilterCriteria = {},
  zonesMap?: Record<string, GardenZoneId>,
  gardenType?: GardenType,
  now: Date = new Date()
): GardenPlant[] {
  const queryNorm = normalizeVietnameseText(criteria.searchQuery || '');
  const statusFilter = criteria.statusFilter || 'all';
  const zoneFilter = criteria.zoneFilter || 'all';
  const categoryFilter = criteria.categoryFilter || 'all';
  const sortBy = criteria.sortBy || 'urgency';

  const filtered = plants.filter((plant) => {
    if (queryNorm) {
      const haystack = normalizeVietnameseText(
        `${plant.custom_name} ${plant.species_name || ''} ${plant.pot_type || ''} ${plant.notes || ''}`
      );
      if (!haystack.includes(queryNorm)) return false;
    }

    if (zoneFilter !== 'all') {
      const zone = inferPlantZone(plant, gardenType, zonesMap);
      if (zone !== zoneFilter) return false;
    }

    if (categoryFilter !== 'all') {
      const profile = getPlantGrowthProfile(plant.custom_name, plant.plant_id);
      if (profile.category !== categoryFilter) return false;
    }

    if (statusFilter !== 'all') {
      const care = evaluatePlantCareStatus(plant, now);
      if (statusFilter === 'thirsty' && !care.needsWater) return false;
      if (statusFilter === 'hungry' && !care.needsFertilize) return false;
      if (statusFilter === 'mature' && !care.isMature) return false;
      if (statusFilter === 'flowering' && plant.current_status !== 'flowering') return false;
      if (statusFilter === 'recovering' && plant.current_status !== 'recovering') return false;
      if (statusFilter === 'nft' && !plant.passport_token_id) return false;
      if (statusFilter === 'attention' && !care.needsWater && !care.needsFertilize && plant.current_status !== 'recovering') {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (sortBy === 'urgency') {
      const diff = evaluatePlantCareStatus(b, now).urgencyScore - evaluatePlantCareStatus(a, now).urgencyScore;
      if (diff !== 0) return diff;
      return (b.created_at || b.planted_date).localeCompare(a.created_at || a.planted_date);
    }
    if (sortBy === 'newest') {
      return (b.planted_date || '').localeCompare(a.planted_date || '');
    }
    if (sortBy === 'health_asc') {
      return (a.health_score ?? 100) - (b.health_score ?? 100);
    }
    if (sortBy === 'exp_desc') {
      return (b.growth_exp ?? 0) - (a.growth_exp ?? 0);
    }
    if (sortBy === 'name_asc') {
      return a.custom_name.localeCompare(b.custom_name, 'vi');
    }
    return 0;
  });

  return sorted;
}

/**
 * Compute aggregate Garden Health Index, averages, distributions, and top actionable recommendations.
 */
export function computeGardenAnalytics(
  plants: GardenPlant[],
  diaries: PlantDiaryEntry[],
  clinicHistory: ClinicHistoryRecord[] = [],
  month: number = new Date().getMonth() + 1,
  region: RegionKey = 'south',
  zonesMap?: Record<string, GardenZoneId>,
  gardenType?: GardenType,
  now: Date = new Date()
): GardenAnalyticsResult {
  const totalPlants = plants.length;
  const activeClinicCases = clinicHistory.filter((item) => item.status !== 'recovered').length;

  if (totalPlants === 0) {
    return {
      overallHealthIndex: 100,
      healthTier: 'thriving',
      avgMoisture: 0,
      avgNutrient: 0,
      avgSunlight: 0,
      avgSoil: 0,
      avgHealth: 0,
      totalPlants: 0,
      dueWaterCount: 0,
      dueFertilizeCount: 0,
      thirstyCount: 0,
      hungryCount: 0,
      stressedCount: 0,
      matureCount: 0,
      peakSeasonCount: 0,
      totalHarvests: 0,
      totalDiaries: diaries.length,
      activeClinicCases,
      mintedNftCount: 0,
      speciesBreakdown: [],
      zoneBreakdown: [],
      smartRecommendations: [
        {
          id: 'rec-empty-garden',
          severity: 'info',
          titleVi: 'Khởi tạo chậu cây đầu tiên cho vườn số',
          titleEn: 'Add your first potted plant to begin tracking',
          detailVi: 'Chọn từ danh mục 50+ loài chuẩn hóa để tự động kích hoạt lịch tưới và khuyến nghị mùa vụ 3 miền.',
          detailEn: 'Pick from the standardized botanical catalog to activate tailored watering cycles and seasonal alerts.',
          targetTab: 'plants'
        }
      ]
    };
  }

  let sumMoisture = 0;
  let sumNutrient = 0;
  let sumSunlight = 0;
  let sumSoil = 0;
  let sumHealth = 0;
  let dueWaterCount = 0;
  let dueFertilizeCount = 0;
  let thirstyCount = 0;
  let hungryCount = 0;
  let stressedCount = 0;
  let matureCount = 0;
  let peakSeasonCount = 0;
  let totalHarvests = 0;
  let mintedNftCount = 0;

  const categoryCounts = new Map<PlantGrowthProfile['category'], number>();
  const zoneCounts = new Map<GardenZoneId, number>();

  for (const plant of plants) {
    const m = plant.moisture_level ?? 80;
    const n = plant.nutrient_level ?? 75;
    const s = plant.sunlight_level ?? 80;
    const sl = plant.soil_level ?? 90;
    const h = plant.health_score ?? 100;

    sumMoisture += m;
    sumNutrient += n;
    sumSunlight += s;
    sumSoil += sl;
    sumHealth += h;
    totalHarvests += plant.total_harvests || 0;
    if (plant.passport_token_id) mintedNftCount++;

    const care = evaluatePlantCareStatus(plant, now);
    if (care.needsWater) dueWaterCount++;
    if (care.needsFertilize) dueFertilizeCount++;
    if (care.isThirsty) thirstyCount++;
    if (care.isHungry) hungryCount++;
    if (care.isStressed) stressedCount++;
    if (care.isMature) matureCount++;

    const profile = getPlantGrowthProfile(plant.custom_name, plant.plant_id);
    categoryCounts.set(profile.category, (categoryCounts.get(profile.category) || 0) + 1);

    const zone = inferPlantZone(plant, gardenType, zonesMap);
    zoneCounts.set(zone, (zoneCounts.get(zone) || 0) + 1);

    const matchedSeed = matchGardenPlantToSeedPlant(plant, SEED_PLANTS);
    if (matchedSeed) {
      const evalSeason = evaluatePlantSeasonality(matchedSeed, month, region);
      if (evalSeason.isPeakSeason) peakSeasonCount++;
    }
  }

  const avgMoisture = Math.round(sumMoisture / totalPlants);
  const avgNutrient = Math.round(sumNutrient / totalPlants);
  const avgSunlight = Math.round(sumSunlight / totalPlants);
  const avgSoil = Math.round(sumSoil / totalPlants);
  const avgHealth = Math.round(sumHealth / totalPlants);

  // Weighted Garden Health Index (0-100)
  const careTimelinessPenalty =
    ((dueWaterCount * 8 + dueFertilizeCount * 5 + stressedCount * 12) / totalPlants);
  const rawScore =
    avgHealth * 0.45 +
    Math.min(100, avgMoisture + 10) * 0.25 +
    Math.min(100, avgNutrient + 10) * 0.15 +
    avgSunlight * 0.15 -
    careTimelinessPenalty;

  const overallHealthIndex = Math.max(0, Math.min(100, Math.round(rawScore)));
  const healthTier: GardenAnalyticsResult['healthTier'] =
    overallHealthIndex >= 82
      ? 'thriving'
      : overallHealthIndex >= 65
      ? 'stable'
      : overallHealthIndex >= 45
      ? 'needs_attention'
      : 'critical';

  const speciesBreakdown = Array.from(categoryCounts.entries())
    .map(([category, count]) => ({
      category,
      count,
      percent: Math.round((count / totalPlants) * 100)
    }))
    .sort((a, b) => b.count - a.count);

  const zoneBreakdown = Array.from(zoneCounts.entries())
    .map(([zoneId, count]) => ({
      zoneId,
      count,
      percent: Math.round((count / totalPlants) * 100)
    }))
    .sort((a, b) => b.count - a.count);

  const smartRecommendations: GardenRecommendation[] = [];

  if (stressedCount > 0) {
    smartRecommendations.push({
      id: 'rec-stressed',
      severity: 'urgent',
      titleVi: `${stressedCount} chậu cây có dấu hiệu suy yếu`,
      titleEn: `${stressedCount} plant(s) showing stress signs`,
      detailVi: 'Dùng Xịt Thảo Mộc (🌿) hoặc mở Bác Sĩ Cây Trồng để kiểm tra rễ, nấm lá và cách ly kịp thời.',
      detailEn: 'Apply Herbal Spray (🌿) or consult Plant Doctor to inspect roots and foliage early.',
      targetTab: 'analytics'
    });
  }

  if (thirstyCount > 0 || dueWaterCount > 0) {
    const count = Math.max(thirstyCount, dueWaterCount);
    smartRecommendations.push({
      id: 'rec-water',
      severity: thirstyCount > 0 ? 'urgent' : 'warning',
      titleVi: `${count} chậu cây đến hạn tưới hoặc thiếu ẩm`,
      titleEn: `${count} plant(s) due for watering`,
      detailVi: 'Ưu tiên tưới sáng sớm (6h–8h) hoặc chiều mát để hạn chế sốc nhiệt rễ trên ban công.',
      detailEn: 'Water early morning or late afternoon to avoid root thermal shock on sunlit balconies.',
      targetTab: 'tasks'
    });
  }

  if (matureCount > 0) {
    smartRecommendations.push({
      id: 'rec-harvest',
      severity: 'info',
      titleVi: `${matureCount} chậu đã đạt Giai đoạn 5 sẵn sàng thu hoạch`,
      titleEn: `${matureCount} mature plant(s) ready for harvest`,
      detailVi: 'Thu hoạch ngay để nhận Hạt giống (🌱), +120 Tim và +1 Túi Phân hữu cơ, hoặc đúc Hộ chiếu NFT.',
      detailEn: 'Harvest now for heirloom seeds (🌱), +120 Hearts & compost, or mint a verified NFT Passport.',
      targetTab: 'plants'
    });
  }

  if (hungryCount > 0 || dueFertilizeCount > 0) {
    const count = Math.max(hungryCount, dueFertilizeCount);
    smartRecommendations.push({
      id: 'rec-feed',
      severity: 'warning',
      titleVi: `${count} chậu cần bổ sung dinh dưỡng hữu cơ`,
      titleEn: `${count} plant(s) need organic feeding`,
      detailVi: 'Bổ sung phân trùn quế liều vừa đủ (giữ ngưỡng 55–80%) để nhận thưởng +25% EXP tối ưu.',
      detailEn: 'Feed worm castings within the 55–80% optimal zone for a +25% growth EXP bonus.',
      targetTab: 'tasks'
    });
  }

  if (diaries.length < totalPlants) {
    smartRecommendations.push({
      id: 'rec-diary',
      severity: 'info',
      titleVi: 'Ghi thêm mốc ảnh để theo dõi Before/After',
      titleEn: 'Log milestone photos to track Before/After growth',
      detailVi: 'Mỗi chậu cây cần tối thiểu 3 mốc ảnh sạch EXIF (H7) để mở khóa Hộ chiếu thực vật.',
      detailEn: 'Each pot needs at least 3 EXIF-clean milestone photos (H7) to qualify for a Plant Passport.',
      targetTab: 'timeline'
    });
  }

  return {
    overallHealthIndex,
    healthTier,
    avgMoisture,
    avgNutrient,
    avgSunlight,
    avgSoil,
    avgHealth,
    totalPlants,
    dueWaterCount,
    dueFertilizeCount,
    thirstyCount,
    hungryCount,
    stressedCount,
    matureCount,
    peakSeasonCount,
    totalHarvests,
    totalDiaries: diaries.length,
    activeClinicCases,
    mintedNftCount,
    speciesBreakdown,
    zoneBreakdown,
    smartRecommendations: smartRecommendations.slice(0, 3)
  };
}

/**
 * Build a deterministic 7-day rolling care forecast (Day 0..Day 6).
 * Overdue tasks are scheduled onto Day 0 (Today).
 */
export function build7DayCareForecast(
  plants: GardenPlant[],
  startDate: Date = new Date()
): GardenForecastDay[] {
  const today = dayKey(startDate);
  const days: GardenForecastDay[] = Array.from({ length: 7 }, (_, dayOffset) => ({
    dayOffset,
    dateIso: addDays(today, dayOffset),
    waterPlants: [],
    fertilizePlants: [],
    totalTasks: 0
  }));

  for (const plant of plants) {
    const waterInterval = Math.max(1, plant.watering_interval_days || 1);
    const fertInterval = Math.max(1, plant.fertilizing_interval_days || 14);
    const daysSinceWater = calculateDaysBetween(plant.last_watered_at || plant.planted_date, startDate);
    const daysSinceFert = calculateDaysBetween(plant.last_fertilized_at || plant.planted_date, startDate);

    // Water schedule across the 7-day window
    if (daysSinceWater >= waterInterval) {
      const overdue = daysSinceWater === 999 ? 0 : daysSinceWater - waterInterval;
      days[0].waterPlants.push({
        plantId: plant.id,
        plantName: plant.custom_name,
        overdueDays: overdue
      });
      for (let offset = waterInterval; offset < 7; offset += waterInterval) {
        days[offset].waterPlants.push({
          plantId: plant.id,
          plantName: plant.custom_name,
          overdueDays: 0
        });
      }
    } else {
      const firstDueOffset = waterInterval - daysSinceWater;
      for (let offset = firstDueOffset; offset < 7; offset += waterInterval) {
        if (offset >= 0 && offset < 7) {
          days[offset].waterPlants.push({
            plantId: plant.id,
            plantName: plant.custom_name,
            overdueDays: 0
          });
        }
      }
    }

    // Fertilize schedule across the 7-day window
    if (daysSinceFert >= fertInterval) {
      const overdue = daysSinceFert === 999 ? 0 : daysSinceFert - fertInterval;
      days[0].fertilizePlants.push({
        plantId: plant.id,
        plantName: plant.custom_name,
        overdueDays: overdue
      });
    } else {
      const firstFertOffset = fertInterval - daysSinceFert;
      if (firstFertOffset >= 0 && firstFertOffset < 7) {
        days[firstFertOffset].fertilizePlants.push({
          plantId: plant.id,
          plantName: plant.custom_name,
          overdueDays: 0
        });
      }
    }
  }

  for (const day of days) {
    day.totalTasks = day.waterPlants.length + day.fertilizePlants.length;
  }

  return days;
}

/**
 * Generate an RFC 5545 compliant iCalendar (.ics) string for the 7-day garden care forecast.
 */
export function buildGardenCareIcs(
  gardenName: string,
  forecastDays: GardenForecastDay[]
): string {
  const safeGarden = (gardenName || (tx({ vi: "Vườn Số Của Tôi", en: "My Digital Garden", zh: "我的数字花园" })))
    .replace(/[\r\n,;]/g, ' ')
    .trim();
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//YeuTrongCay//Digital Garden Studio//VI',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH'
  ];

  for (const day of forecastDays) {
    if (day.totalTasks === 0) continue;
    const compactDate = day.dateIso.replace(/-/g, '');
    const waterNames = day.waterPlants.map((p) => p.plantName).join(', ');
    const fertNames = day.fertilizePlants.map((p) => p.plantName).join(', ');

    const [w, f] = [day.waterPlants.length, day.fertilizePlants.length];
    const summary = `[${safeGarden}] ${tx({
      vi: `Chăm cây: ${w} tưới, ${f} bón phân`,
      en: `Care: ${w} water, ${f} feed`,
      zh: `养护：浇水${w}盆，施肥${f}盆`
    })}`;

    const descParts: string[] = [];
    if (waterNames) {
      descParts.push((tx({ vi: "Tưới nước: ", en: "Water: ", zh: "浇水：" })) + waterNames);
    }
    if (fertNames) {
      descParts.push((tx({ vi: "Bón phân: ", en: "Feed: ", zh: "施肥：" })) + fertNames);
    }
    descParts.push('https://yeutrongcay.com/vuon-cua-toi');

    lines.push('BEGIN:VEVENT');
    lines.push(`UID:ytc-garden-${compactDate}-${day.dayOffset}@yeutrongcay.com`);
    lines.push(`DTSTAMP:${stamp}`);
    lines.push(`DTSTART:${compactDate}T070000`);
    lines.push(`DTEND:${compactDate}T073000`);
    lines.push(`SUMMARY:${summary.replace(/[\r\n]/g, ' ')}`);
    lines.push(`DESCRIPTION:${descParts.join('\\n').replace(/[\r\n]/g, ' ')}`);
    lines.push('END:VEVENT');
  }

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

/**
 * Create a versioned JSON backup object for user portability.
 */
export function createGardenBackupPayload(input: {
  garden: UserGarden;
  plants: GardenPlant[];
  diaries: PlantDiaryEntry[];
  zonesMap: Record<string, GardenZoneId>;
  harvestLogs: HarvestLogRecord[];
  careLogs?: GardenCareLog[];
  exportedAt?: string;
}): GardenBackupPayload {
  return {
    schema_version: 'ytc-garden-backup-v1',
    exported_at: input.exportedAt || new Date().toISOString(),
    garden: input.garden,
    plants: input.plants,
    diaries: input.diaries,
    zonesMap: input.zonesMap,
    harvestLogs: input.harvestLogs,
    careLogs: input.careLogs || []
  };
}

/**
 * Parse and validate a versioned JSON backup string.
 */
export function parseGardenBackupPayload(rawJson: string):
  | { ok: true; payload: GardenBackupPayload }
  | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(rawJson) as Partial<GardenBackupPayload> | null;
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'Invalid JSON object' };
    }
    if (parsed.schema_version !== 'ytc-garden-backup-v1') {
      return { ok: false, error: 'Unsupported backup schema version' };
    }
    if (!parsed.garden || typeof parsed.garden !== 'object' || !parsed.garden.garden_name) {
      return { ok: false, error: 'Missing garden profile in backup' };
    }
    if (!Array.isArray(parsed.plants) || !Array.isArray(parsed.diaries)) {
      return { ok: false, error: 'Backup plants or diaries array is missing' };
    }

    const validPlants = parsed.plants.filter(
      (p): p is GardenPlant =>
        Boolean(p && typeof p === 'object' && typeof p.id === 'string' && typeof p.custom_name === 'string')
    );
    const validDiaries = parsed.diaries.filter(
      (d): d is PlantDiaryEntry =>
        Boolean(
          d &&
            typeof d === 'object' &&
            typeof d.id === 'string' &&
            typeof d.garden_plant_id === 'string' &&
            typeof d.image_url === 'string'
        )
    );

    const safeZones: Record<string, GardenZoneId> = {};
    if (parsed.zonesMap && typeof parsed.zonesMap === 'object') {
      for (const [k, v] of Object.entries(parsed.zonesMap)) {
        if (typeof v === 'string' && v in GARDEN_ZONES) {
          safeZones[k] = v as GardenZoneId;
        }
      }
    }

    const safeHarvests: HarvestLogRecord[] = Array.isArray(parsed.harvestLogs)
      ? parsed.harvestLogs.filter(
          (h): h is HarvestLogRecord =>
            Boolean(h && typeof h === 'object' && typeof h.id === 'string' && typeof h.plantName === 'string')
        )
      : [];

    return {
      ok: true,
      payload: {
        schema_version: 'ytc-garden-backup-v1',
        exported_at: parsed.exported_at || new Date().toISOString(),
        garden: parsed.garden,
        plants: validPlants,
        diaries: validDiaries,
        zonesMap: safeZones,
        harvestLogs: safeHarvests,
        careLogs: Array.isArray(parsed.careLogs) ? parsed.careLogs : []
      }
    };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Malformed JSON' };
  }
}
