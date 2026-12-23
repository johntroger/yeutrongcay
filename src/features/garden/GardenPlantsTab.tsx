import React from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  ChevronRight,
  Droplets,
  Sun,
  Sprout,
  Search,
  Plus,
  Grid2X2,
  LayoutGrid,
  Sparkles,
  Package,
  SlidersHorizontal
} from 'lucide-react';
import type { GardenPlant, GardenCareItemType } from '../../types/index.ts';
import type { RegionKey } from '../../data/seasonalCalendar.ts';
import { SEASONAL_CALENDAR_DATA } from '../../data/seasonalCalendar.ts';
import { localizeMonthData } from '../../data/seasonalCalendarEn.ts';
import { detectPathnameLanguage } from '../../utils/localeUtils.ts';
import { SEED_PLANTS } from '../../data/plants.ts';
import {
  matchGardenPlantToSeedPlant,
  evaluatePlantSeasonality
} from '../../utils/gardenSeasonalIntegration.ts';
import {
  GARDEN_ZONES,
  inferPlantZone,
  evaluatePlantCareStatus,
  type GardenZoneId,
  type GardenPlantSortOption,
  type GardenPlantStatusFilter
} from '../../engines/garden/gardenStudioEngine.ts';
import { CompactPlantCard, GamifiedPlantCard } from '../../components/garden/index.ts';
import { tx } from '../../utils/localeUtils.ts';

interface GardenPlantsTabProps {
  plants: GardenPlant[];
  filteredPlants: GardenPlant[];
  diariesByPlantId: Record<string, number>;
  zonesMap: Record<string, GardenZoneId>;
  gardenType?: 'balcony' | 'rooftop' | 'backyard' | 'indoor_window';
  inventory: Record<GardenCareItemType, number>;
  region: RegionKey;
  currentRealMonth: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  statusFilter: GardenPlantStatusFilter;
  onStatusFilterChange: (status: GardenPlantStatusFilter) => void;
  zoneFilter: 'all' | GardenZoneId;
  onZoneFilterChange: (zone: 'all' | GardenZoneId) => void;
  sortBy: GardenPlantSortOption;
  onSortByChange: (sort: GardenPlantSortOption) => void;
  viewMode: 'compact' | 'detailed';
  onViewModeChange: (mode: 'compact' | 'detailed') => void;
  pendingWaterCount: number;
  pendingFertilizeCount: number;
  thirstyCount: number;
  hungryCount: number;
  matureCount: number;
  attentionCount: number;
  galleryCount: number;
  isEn: boolean;
  onOpenAddPlant: () => void;
  onOpenDetail: (plant: GardenPlant) => void;
  onEditPlant: (plant: GardenPlant) => void;
  onDeletePlant: (plantId: string, plantName: string) => void;
  onCareAction: (plant: GardenPlant, action: GardenCareItemType) => void;
  onBatchCare: (actionType: 'water' | 'sunlight') => void;
  onBatchFertilize: () => void;
  onBatchHarvest: () => void;
  onHarvestCrop: (plant: GardenPlant) => void;
  onOpenAddDiary: (plantId: string) => void;
  onComparePlant: (plant: GardenPlant) => void;
  onOpenPrintBook: (plantId: string) => void;
  onMintNft: (plant: GardenPlant) => void;
  onOpenShop: () => void;
  onOpenNftTab: () => void;
  onNotify: (msg: string) => void;
}

export const GardenPlantsTab: React.FC<GardenPlantsTabProps> = ({
  plants,
  filteredPlants,
  diariesByPlantId,
  zonesMap,
  gardenType,
  inventory,
  region,
  currentRealMonth,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  zoneFilter,
  onZoneFilterChange,
  sortBy,
  onSortByChange,
  viewMode,
  onViewModeChange,
  pendingWaterCount,
  pendingFertilizeCount,
  thirstyCount,
  hungryCount,
  matureCount,
  attentionCount,
  galleryCount,
  isEn,
  onOpenAddPlant,
  onOpenDetail,
  onEditPlant,
  onDeletePlant,
  onCareAction,
  onBatchCare,
  onBatchFertilize,
  onBatchHarvest,
  onHarvestCrop,
  onOpenAddDiary,
  onComparePlant,
  onOpenPrintBook,
  onMintNft,
  onOpenShop,
  onOpenNftTab,
  onNotify
}) => {
  const monthData = localizeMonthData(
    SEASONAL_CALENDAR_DATA[currentRealMonth] || SEASONAL_CALENDAR_DATA[1],
    detectPathnameLanguage()
  );
  const regionalGuide = monthData.regions[region];

  if (plants.length === 0) {
    return (
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-8 sm:p-12 border border-forest-100 dark:border-forest-800 text-center shadow-xs flex flex-col items-center justify-center animate-fade-in">
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-herbal-50 dark:bg-herbal-950/60 text-herbal-600 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-herbal-200 dark:border-herbal-800 shadow-2xs">
          <Sprout className="w-8 h-8 sm:w-10 sm:h-10 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h3 className="text-lg sm:text-xl font-serif font-bold text-forest-950 dark:text-cream-100 mb-2">
          {tx({ vi: "Vườn ban công của bạn chưa có chậu cây nào", en: "Your urban garden has no plants yet", zh: "您的都市花园还没有植物" })}
        </h3>
        <p className="text-sm text-forest-700 dark:text-cream-200 max-w-md mx-auto mb-6 leading-relaxed">
          {tx({ vi: "Thêm chậu cây đầu tiên từ danh mục chuẩn hóa để kích hoạt dự báo tưới 7 ngày, cảnh báo mùa vụ 3 miền và nhật ký ảnh Before/After.", en: "Add your first pot from our botanical catalog to unlock 7-day care forecasts, seasonal alerts, and EXIF-clean Before/After timelines.", zh: "从植物图鉴添加第一盆植物，解锁 7 天护理预测、季节警报以及清理 EXIF 的前后对比时间线。" })}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onOpenAddPlant}
            className="px-5 py-2.5 rounded-2xl bg-forest-900 text-white font-bold text-sm hover:bg-forest-800 transition flex items-center gap-2 shadow-xs cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{tx({ vi: "Thêm Chậu Cây Đầu Tiên", en: "Add First Plant", zh: "添加第一棵植物" })}</span>
          </button>
          <Link
            to="/"
            className="px-5 py-2.5 rounded-2xl bg-white dark:bg-charcoal-800 border border-forest-200 dark:border-forest-700 text-forest-900 dark:text-cream-100 font-bold text-sm hover:bg-forest-50 dark:hover:bg-charcoal-700 transition flex items-center gap-2"
          >
            <Search className="w-4 h-4 text-emerald-600" />
            <span>{tx({ vi: "Khám Phá Từ Điển Cây", en: "Explore Plant Encyclopedia", zh: "探索植物百科" })}</span>
          </Link>
          {galleryCount > 0 && (
            <button
              type="button"
              onClick={onOpenNftTab}
              className="px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-forest-950 font-bold text-sm transition flex items-center gap-2 shadow-xs cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isEn ? `View ${galleryCount} NFT Passports` : `Xem ${galleryCount} Hộ Chiếu NFT`}</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  const hasBatchActions =
    pendingWaterCount > 0 || thirstyCount > 0 || pendingFertilizeCount > 0 || matureCount > 0;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Concise Regional Seasonal Strip */}
      <div className="bg-gradient-to-r from-emerald-50/90 via-cream-50 to-emerald-50/90 dark:from-charcoal-900 dark:via-charcoal-900 dark:to-emerald-950/20 rounded-2xl px-4 py-3.5 border border-emerald-200/80 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600 text-white inline-flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{isEn ? `Month ${currentRealMonth}` : `Tháng ${currentRealMonth}`}</span>
            </span>
            <span className="text-xs font-bold text-forest-900 dark:text-cream-100">
              {isEn ? monthData.title_en : monthData.title_vi}
            </span>
            <span className="text-xs text-rose-700 dark:text-rose-300 font-medium">
              • ⚠️ {regionalGuide.pest_alert}
            </span>
          </div>
          <p className="text-xs text-forest-700 dark:text-slate-300 truncate">
            💡 <span className="font-semibold">{regionalGuide.climate_tag}:</span> {regionalGuide.pro_tip}
          </p>
        </div>

        <Link
          to={`/lich-nong-vu?month=${currentRealMonth}&region=${region}`}
          className="px-3.5 py-2 rounded-xl bg-forest-900 hover:bg-forest-950 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shrink-0"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>{tx({ vi: "Lịch Nông Vụ", en: "Seasonal Calendar", zh: "农事历" })}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Contextual Smart Batch Care Toolbar */}
      <div className="rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-bold text-forest-900 dark:text-cream-100">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              hasBatchActions ? 'bg-emerald-500 animate-pulse' : 'bg-emerald-400'
            }`}
          />
          <span>
            {hasBatchActions
              ? tx({ vi: "Chăm Sóc Nhanh Toàn Vườn (1-Click):", en: "Quick Batch Actions for Your Garden:", zh: "花园快捷批量操作：" })
              : tx({ vi: "Các chậu đang đủ ẩm & dinh dưỡng. Có thể tắm nắng bổ sung:", en: "All pots are hydrated & fed. Optional sunlight boost:", zh: "所有植物水分与养分充足。可选阳光补充：" })}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onBatchCare('water')}
            className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-2xs transition cursor-pointer active:scale-95"
          >
            <Droplets className="w-3.5 h-3.5" />
            <span>
              {isEn
                ? `Water Needed (${Math.max(pendingWaterCount, thirstyCount)})`
                : `Tưới Nhanh (${Math.max(pendingWaterCount, thirstyCount)})`}
            </span>
          </button>

          {pendingFertilizeCount > 0 && (
            <button
              type="button"
              onClick={onBatchFertilize}
              className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-2xs transition cursor-pointer active:scale-95"
            >
              <Package className="w-3.5 h-3.5" />
              <span>{isEn ? `Feed Due (${pendingFertilizeCount})` : `Bón Phân (${pendingFertilizeCount})`}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onBatchCare('sunlight')}
            className="px-3 py-1.5 rounded-xl bg-yellow-600 hover:bg-yellow-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-2xs transition cursor-pointer active:scale-95"
          >
            <Sun className="w-3.5 h-3.5" />
            <span>{tx({ vi: "Tắm Nắng", en: "Sunlight Boost", zh: "日光浴" })}</span>
          </button>

          {matureCount > 0 && (
            <button
              type="button"
              onClick={onBatchHarvest}
              className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-forest-950 text-xs font-black flex items-center gap-1.5 shadow-sm transition cursor-pointer active:scale-95"
            >
              <span>🧺</span>
              <span>{isEn ? `Harvest All (${matureCount})` : `Thu Hoạch Hết (${matureCount})`}</span>
            </button>
          )}
        </div>
      </div>

      {/* Search, Sort, Micro-Zone & Status Filter Bar */}
      <div className="rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 p-3.5 sm:p-4 space-y-3 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center gap-2.5">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-forest-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={
                tx({ vi: "Tìm cây theo tên, loài, loại chậu (hỗ trợ không dấu)...", en: "Search plants by name, species, pot type...", zh: "按名称、品种、花盆类型搜索植物..." })
              }
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-forest-200 dark:border-slate-700 bg-cream-50/50 dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-100"
            />
          </div>

          {/* Zone Select + Sort Select + View Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={zoneFilter}
              onChange={(e) => onZoneFilterChange(e.target.value as 'all' | GardenZoneId)}
              aria-label={tx({ vi: "Lọc theo tiểu khí hậu", en: "Filter by micro-zone", zh: "按微气候筛选" })}
              className="px-3 py-2 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs font-semibold text-forest-900 dark:text-cream-100"
            >
              <option value="all">{tx({ vi: "Tất cả vị trí", en: "All Micro-Zones", zh: "所有微气候" })}</option>
              {(Object.values(GARDEN_ZONES) as Array<(typeof GARDEN_ZONES)[GardenZoneId]>).map((z) => (
                <option key={z.id} value={z.id}>
                  {isEn ? z.shortEn : z.shortVi}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800">
              <SlidersHorizontal className="w-3.5 h-3.5 text-forest-500 shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => onSortByChange(e.target.value as GardenPlantSortOption)}
                aria-label={tx({ vi: "Sắp xếp cây", en: "Sort plants", zh: "植物排序" })}
                className="bg-transparent text-xs font-semibold text-forest-900 dark:text-cream-100 focus:outline-none"
              >
                <option value="urgency">{tx({ vi: "Ưu tiên cần chăm", en: "Care Urgency", zh: "护理紧迫度" })}</option>
                <option value="newest">{tx({ vi: "Mới trồng nhất", en: "Newest Planted", zh: "最新种植" })}</option>
                <option value="health_asc">{tx({ vi: "Sức khỏe thấp trước", en: "Lowest Health First", zh: "健康度由低到高" })}</option>
                <option value="exp_desc">{tx({ vi: "EXP cao nhất", en: "Highest EXP", zh: "经验值最高" })}</option>
                <option value="name_asc">{tx({ vi: "Tên A–Z", en: "Name A–Z", zh: "名称 A-Z" })}</option>
              </select>
            </div>

            <div className="flex items-center gap-1 bg-cream-100 dark:bg-charcoal-800 p-1 rounded-xl border border-forest-100 dark:border-slate-700 ml-auto">
              <button
                type="button"
                onClick={() => onViewModeChange('compact')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                  viewMode === 'compact'
                    ? 'bg-white dark:bg-charcoal-700 text-forest-900 dark:text-cream-50 shadow-2xs'
                    : 'text-stone-500 dark:text-stone-400 hover:text-stone-800'
                }`}
              >
                <Grid2X2 className="w-3.5 h-3.5" />
                <span>{tx({ vi: "Nhỏ gọn", en: "Compact", zh: "紧凑" })}</span>
              </button>
              <button
                type="button"
                onClick={() => onViewModeChange('detailed')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                  viewMode === 'detailed'
                    ? 'bg-white dark:bg-charcoal-700 text-forest-900 dark:text-cream-50 shadow-2xs'
                    : 'text-stone-500 dark:text-stone-400 hover:text-stone-800'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>{tx({ vi: "Chi tiết", en: "Detailed", zh: "详细" })}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Status Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 text-xs">
          {(
            [
              { key: 'all', label: isEn ? `All (${plants.length})` : `Tất cả (${plants.length})` },
              { key: 'attention', label: isEn ? `Needs Care (${attentionCount})` : `Cần chú ý (${attentionCount})` },
              { key: 'thirsty', label: isEn ? `Thirsty (${thirstyCount})` : `Cần tưới (${thirstyCount})` },
              { key: 'hungry', label: isEn ? `Needs Feed (${hungryCount})` : `Cần bón (${hungryCount})` },
              { key: 'mature', label: isEn ? `Ready (${matureCount})` : `Chờ hái (${matureCount})` },
              { key: 'nft', label: tx({ vi: "Đã đúc NFT", en: "NFT Minted", zh: "已铸造 NFT" }) }
            ] as Array<{ key: GardenPlantStatusFilter; label: string }>
          ).map((pill) => (
            <button
              key={pill.key}
              type="button"
              onClick={() => onStatusFilterChange(pill.key)}
              className={`px-3 py-1.5 rounded-xl font-bold transition shrink-0 cursor-pointer ${
                statusFilter === pill.key
                  ? 'bg-forest-900 dark:bg-emerald-600 text-white'
                  : 'bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-slate-200 hover:bg-forest-50 border border-forest-100 dark:border-slate-700'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* Plant Cards Grid */}
      {filteredPlants.length === 0 ? (
        <div className="py-12 text-center bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-slate-800 space-y-3">
          <Sprout className="w-10 h-10 text-emerald-500 mx-auto opacity-60" />
          <p className="text-sm font-semibold text-forest-900 dark:text-cream-100">
            {tx({ vi: "Không có chậu cây nào khớp bộ lọc hiện tại.", en: "No plants matching current filters.", zh: "没有找到符合当前筛选的植物。" })}
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onStatusFilterChange('all');
              onZoneFilterChange('all');
            }}
            className="text-xs text-emerald-600 dark:text-emerald-400 font-bold hover:underline cursor-pointer"
          >
            {tx({ vi: "Đặt lại bộ lọc", en: "Reset all filters", zh: "重置所有筛选" })}
          </button>
        </div>
      ) : viewMode === 'compact' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {filteredPlants.map((plant) => {
            const zId = inferPlantZone(plant, gardenType, zonesMap);
            const zMeta = GARDEN_ZONES[zId];
            const care = evaluatePlantCareStatus(plant);
            return (
              <CompactPlantCard
                key={plant.id}
                plant={plant}
                isEn={isEn}
                zoneLabel={isEn ? zMeta.shortEn : zMeta.shortVi}
                isOverdueWater={care.needsWater}
                onOpenDetail={onOpenDetail}
                onEditPlant={onEditPlant}
                onQuickWater={(p) => onCareAction(p, 'water')}
                onHarvestCrop={(p) => onHarvestCrop(p)}
              />
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlants.map((plant) => {
            const zId = inferPlantZone(plant, gardenType, zonesMap);
            const zMeta = GARDEN_ZONES[zId];
            const matchedSeed = matchGardenPlantToSeedPlant(plant, SEED_PLANTS);
            const seasonalEval = matchedSeed
              ? evaluatePlantSeasonality(matchedSeed, currentRealMonth, region)
              : null;

            return (
              <GamifiedPlantCard
                key={plant.id}
                plant={plant}
                diariesCount={diariesByPlantId[plant.id] || 0}
                isEn={isEn}
                inventory={inventory}
                zoneLabel={isEn ? zMeta.shortEn : zMeta.shortVi}
                onCareAction={onCareAction}
                onOpenAddDiary={onOpenAddDiary}
                onComparePlant={onComparePlant}
                onOpenPrintBook={onOpenPrintBook}
                onEditPlant={onEditPlant}
                onDeletePlant={onDeletePlant}
                onHarvestCrop={onHarvestCrop}
                onMintNft={onMintNft}
                seasonalEval={seasonalEval}
                onOpenShop={onOpenShop}
                onNotify={onNotify}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};
