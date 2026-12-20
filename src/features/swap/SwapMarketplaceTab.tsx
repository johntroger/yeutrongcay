import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Edit3,
  Filter,
  Flag,
  Info,
  LayoutGrid,
  List,
  MapPin,
  Map as MapIcon,
  Package,
  RotateCcw,
  Search,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Truck,
  X as CloseIcon
} from 'lucide-react';
import type { SwapOffer, SwapOfferType } from '../../types/index.ts';
import type {
  SwapDeliveryMethod,
  SwapFilterState,
  SwapItemFormat,
  SwapPlantCategory,
  SwapSortOption,
} from './types.ts';
import {
  DEFAULT_SWAP_IMAGE,
  extractProvinceLabel,
  filterAndSortSwapOffers,
  inferPlantCategory,
  normalizeItemFormat,
  normalizeSwapImage,
} from '../../engines/swap/swapEngine.ts';
import { getPlantDetailPath } from '../../config/ecosystemRegistry.ts';
import { InteractiveSwapMap } from '../../components/InteractiveSwapMap.tsx';
import { BrandHeart } from '../../components/brand/BrandHeart.tsx';
import { tx } from '../../utils/localeUtils.ts';

interface SwapMarketplaceTabProps {
  offers: SwapOffer[];
  filters: SwapFilterState;
  onChangeFilters: (next: SwapFilterState) => void;
  onResetFilters: () => void;
  savedOfferIds: string[];
  onToggleSave: (offerId: string) => void;
  onOpenOfferDetail: (offer: SwapOffer) => void;
  onEditOffer: (offer: SwapOffer) => void;
  onToggleFulfilled: (offer: SwapOffer) => void;
  onShareOffer: (offer: SwapOffer) => void;
  onReportOffer: (offer: SwapOffer) => void;
  onOpenCreate: () => void;
  isOfferOwner: (offer: SwapOffer) => boolean;
  isEn: boolean;
}

export const SwapMarketplaceTab: React.FC<SwapMarketplaceTabProps> = ({
  offers,
  filters,
  onChangeFilters,
  onResetFilters,
  savedOfferIds,
  onToggleSave,
  onOpenOfferDetail,
  onEditOffer,
  onToggleFulfilled,
  onShareOffer,
  onReportOffer,
  onOpenCreate,
  isOfferOwner,
  isEn,
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showMap, setShowMap] = useState<boolean>(true);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  const [openSections, setOpenSections] = useState({
    region: true,
    province: true,
    offerType: true,
    category: true,
    format: true,
    delivery: true,
    status: true,
  });

  const toggleSection = (key: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Dynamic province list extracted from active offers
  const provinceOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const o of offers) {
      if (filters.region !== 'all' && o.region_zone !== filters.region) continue;
      const prov = o.province_name || extractProvinceLabel(o.location_name, o.region_zone, isEn);
      counts.set(prov, (counts.get(prov) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count }));
  }, [offers, filters.region, isEn]);

  const filteredOffers = useMemo(
    () => filterAndSortSwapOffers(offers, filters),
    [offers, filters]
  );

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.region !== 'all') count += 1;
    if (filters.province !== 'all') count += 1;
    if (filters.offerType !== 'all') count += 1;
    if (filters.plantCategory !== 'all') count += 1;
    if (filters.itemFormat !== 'all') count += 1;
    if (filters.deliveryMethod !== 'all') count += 1;
    if (filters.onlyAvailable) count += 1;
    if (filters.onlyQuarantine) count += 1;
    if (filters.searchQuery.trim() !== '') count += 1;
    return count;
  }, [filters]);

  const categoryOptions: Array<{ id: 'all' | SwapPlantCategory; labelVi: string; labelEn: string }> = [
    { id: 'all', labelVi: 'Tất cả nhóm cây', labelEn: 'All Categories' },
    { id: 'herb', labelVi: 'Thảo dược & Gia vị', labelEn: 'Herbs & Spices' },
    { id: 'fruit', labelVi: 'Cây ăn quả chậu', labelEn: 'Balcony Fruit Trees' },
    { id: 'vegetable', labelVi: 'Rau & Dây leo ăn trái', labelEn: 'Vegetables & Vines' },
    { id: 'ornamental', labelVi: 'Cây cảnh & Hoa', labelEn: 'Ornamentals & Flowers' },
    { id: 'seed', labelVi: 'Kho hạt giống', labelEn: 'Heirloom Seeds' },
    { id: 'rare', labelVi: 'Giống đặc hữu thuần', labelEn: 'Cultivated Rare' },
  ];

  const formatOptions: Array<{ id: 'all' | SwapItemFormat; labelVi: string; labelEn: string }> = [
    { id: 'all', labelVi: 'Mọi quy cách', labelEn: 'All Formats' },
    { id: 'cutting', labelVi: 'Cành giâm khỏe rễ', labelEn: 'Rooted Cuttings' },
    { id: 'seedling', labelVi: 'Cây con bầu đất', labelEn: 'Potted Seedlings' },
    { id: 'seed', labelVi: 'Hạt giống khô', labelEn: 'Sun-Dried Seeds' },
    { id: 'bulb', labelVi: 'Củ / Rễ giống', labelEn: 'Bulbs & Rhizomes' },
    { id: 'potted', labelVi: 'Cây chậu thuần', labelEn: 'Mature Potted' },
  ];

  const deliveryOptions: Array<{ id: 'all' | SwapDeliveryMethod; labelVi: string; labelEn: string }> = [
    { id: 'all', labelVi: 'Mọi hình thức giao', labelEn: 'Any Handoff' },
    { id: 'meetup', labelVi: 'Gặp mặt trực tiếp', labelEn: 'Local Meetup' },
    { id: 'postal_ship', labelVi: 'Gửi bưu điện', labelEn: 'Postal Shipping' },
    { id: 'both', labelVi: 'Cả hai hình thức', labelEn: 'Both Supported' },
  ];

  const offerTypeOptions: Array<{ id: 'all' | SwapOfferType; labelVi: string; labelEn: string }> = [
    { id: 'all', labelVi: 'Tất cả loại tin', labelEn: 'All Listings' },
    { id: 'giveaway', labelVi: '🎁 Tặng Miễn Phí (0đ)', labelEn: '🎁 Free Giveaway' },
    { id: 'exchange', labelVi: '🔄 Giao Lưu Đổi Cây', labelEn: '🔄 Direct Swap' },
    { id: 'seek', labelVi: '🔍 Cần Tìm Giống', labelEn: '🔍 Seeking Variety' },
  ];

  const renderDeliveryBadge = (method?: SwapDeliveryMethod) => {
    if (method === 'both') {
      return tx({ vi: "Gặp & Ship tỉnh", en: "Meetup & Post", zh: "当面面交 & 邮寄" });
    }
    if (method === 'postal_ship') {
      return tx({ vi: "Gửi bưu điện", en: "Postal Ship", zh: "邮政快递" });
    }
    return tx({ vi: "Gặp trực tiếp", en: "Local Meetup", zh: "同城自提" });
  };

  const renderSidebarContent = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-forest-100 dark:border-slate-800">
        <div className="flex items-center gap-2 font-serif font-bold text-sm text-forest-950 dark:text-cream-50">
          <Filter className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>{tx({ vi: "Bộ Lọc Chuyên Sâu", en: "Marketplace Filters", zh: "市场筛选" })}</span>
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onResetFilters}
            className="text-xs font-semibold text-terracotta-600 dark:text-terracotta-400 hover:underline flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{tx({ vi: "Đặt lại", en: "Reset", zh: "重置" })}</span>
          </button>
        )}
      </div>

      {/* Region */}
      <div className="border-b border-forest-50 dark:border-slate-800 pb-3">
        <button
          type="button"
          onClick={() => toggleSection('region')}
          className="w-full flex items-center justify-between text-xs font-bold text-forest-900 dark:text-cream-100 py-1"
        >
          <span>{tx({ vi: "Vùng miền", en: "Region", zh: "地区" })}</span>
          {openSections.region ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
        {openSections.region && (
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {[
              { id: 'all', label: tx({ vi: "Toàn quốc", en: "All", zh: "全国" }) },
              { id: 'north', label: tx({ vi: "Miền Bắc", en: "North", zh: "越南北部" }) },
              { id: 'central', label: tx({ vi: "Miền Trung", en: "Central", zh: "越南中部" }) },
              { id: 'south', label: tx({ vi: "Miền Nam", en: "South", zh: "越南南部" }) },
            ].map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() =>
                  onChangeFilters({
                    ...filters,
                    region: r.id as SwapFilterState['region'],
                    province: 'all',
                  })
                }
                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold border transition ${
                  filters.region === r.id
                    ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-900 dark:border-emerald-600'
                    : 'bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-slate-300 border-forest-100 dark:border-slate-700 hover:border-emerald-400'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Province */}
      {provinceOptions.length > 0 && (
        <div className="border-b border-forest-50 dark:border-slate-800 pb-3">
          <button
            type="button"
            onClick={() => toggleSection('province')}
            className="w-full flex items-center justify-between text-xs font-bold text-forest-900 dark:text-cream-100 py-1"
          >
            <span>{tx({ vi: "Tỉnh / Thành phố (H8)", en: "Province / City (H8)", zh: "省份/城市 (H8)" })}</span>
            {openSections.province ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
          {openSections.province && (
            <div className="mt-2 space-y-1 max-h-40 overflow-y-auto pr-1">
              <button
                type="button"
                onClick={() => onChangeFilters({ ...filters, province: 'all' })}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition ${
                  filters.province === 'all'
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                }`}
              >
                <span>{tx({ vi: "Tất cả tỉnh/thành", en: "All Provinces", zh: "所有省份" })}</span>
                <span className="text-[10px] opacity-75">{offers.length}</span>
              </button>
              {provinceOptions.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => onChangeFilters({ ...filters, province: p.name })}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition ${
                    filters.province === p.name
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                  }`}
                >
                  <span className="truncate">{p.name}</span>
                  <span className="text-[10px] opacity-75">{p.count}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Listing Type */}
      <div className="border-b border-forest-50 dark:border-slate-800 pb-3">
        <button
          type="button"
          onClick={() => toggleSection('offerType')}
          className="w-full flex items-center justify-between text-xs font-bold text-forest-900 dark:text-cream-100 py-1"
        >
          <span>{tx({ vi: "Hình thức chia sẻ", en: "Listing Type", zh: "分享形式" })}</span>
          {openSections.offerType ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
        {openSections.offerType && (
          <div className="mt-2 space-y-1">
            {offerTypeOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeFilters({ ...filters, offerType: opt.id })}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] font-medium flex items-center justify-between transition ${
                  filters.offerType === opt.id
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                }`}
              >
                <span>{isEn ? opt.labelEn : opt.labelVi}</span>
                {filters.offerType === opt.id && <Check className="w-3 h-3" />}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Plant Category */}
      <div className="border-b border-forest-50 dark:border-slate-800 pb-3">
        <button
          type="button"
          onClick={() => toggleSection('category')}
          className="w-full flex items-center justify-between text-xs font-bold text-forest-900 dark:text-cream-100 py-1"
        >
          <span>{tx({ vi: "Nhóm cây trồng", en: "Plant Group", zh: "植物分组" })}</span>
          {openSections.category ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
        {openSections.category && (
          <div className="mt-2 space-y-1">
            {categoryOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeFilters({ ...filters, plantCategory: opt.id })}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] font-medium flex items-center justify-between transition ${
                  filters.plantCategory === opt.id
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                }`}
              >
                <span>{isEn ? opt.labelEn : opt.labelVi}</span>
                {filters.plantCategory === opt.id && <Check className="w-3 h-3" />}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Propagation Format */}
      <div className="border-b border-forest-50 dark:border-slate-800 pb-3">
        <button
          type="button"
          onClick={() => toggleSection('format')}
          className="w-full flex items-center justify-between text-xs font-bold text-forest-900 dark:text-cream-100 py-1"
        >
          <span>{tx({ vi: "Quy cách vật phẩm", en: "Propagation Format", zh: "繁殖规格" })}</span>
          {openSections.format ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
        {openSections.format && (
          <div className="mt-2 space-y-1">
            {formatOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeFilters({ ...filters, itemFormat: opt.id })}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] font-medium flex items-center justify-between transition ${
                  filters.itemFormat === opt.id
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                }`}
              >
                <span>{isEn ? opt.labelEn : opt.labelVi}</span>
                {filters.itemFormat === opt.id && <Check className="w-3 h-3" />}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Delivery Method */}
      <div className="border-b border-forest-50 dark:border-slate-800 pb-3">
        <button
          type="button"
          onClick={() => toggleSection('delivery')}
          className="w-full flex items-center justify-between text-xs font-bold text-forest-900 dark:text-cream-100 py-1"
        >
          <span>{tx({ vi: "Hình thức giao nhận", en: "Handoff / Shipping", zh: "交付/物流方式" })}</span>
          {openSections.delivery ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
        {openSections.delivery && (
          <div className="mt-2 space-y-1">
            {deliveryOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeFilters({ ...filters, deliveryMethod: opt.id })}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] font-medium flex items-center justify-between transition ${
                  filters.deliveryMethod === opt.id
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                }`}
              >
                <span>{isEn ? opt.labelEn : opt.labelVi}</span>
                {filters.deliveryMethod === opt.id && <Check className="w-3 h-3" />}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Availability & Biosecurity Toggles */}
      <div className="space-y-2 pt-1">
        <label className="flex items-center gap-2 text-xs text-forest-900 dark:text-cream-100 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.onlyAvailable}
            onChange={(e) => onChangeFilters({ ...filters, onlyAvailable: e.target.checked })}
            className="rounded-sm text-emerald-600 focus:ring-emerald-500 border-gray-300 dark:border-slate-600"
          />
          <span>{tx({ vi: "Chỉ hiện tin còn suất", en: "Only available slots", zh: "仅显示剩余名额" })}</span>
        </label>
        <label className="flex items-center gap-2 text-xs text-forest-900 dark:text-cream-100 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.onlyQuarantine}
            onChange={(e) => onChangeFilters({ ...filters, onlyQuarantine: e.target.checked })}
            className="rounded-sm text-emerald-600 focus:ring-emerald-500 border-gray-300 dark:border-slate-600"
          />
          <span>{tx({ vi: "Có cam kết cách ly 7 ngày", en: "7-day quarantine pledged", zh: "承诺 7 天隔离" })}</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row gap-6 items-start">
      {/* Desktop Sticky Left Filter Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 sticky top-32 self-start bg-white dark:bg-charcoal-900 rounded-3xl p-5 border border-forest-100 dark:border-slate-800 shadow-sm max-h-[calc(100vh-9rem)] overflow-y-auto">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Slide-Over Filter Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setIsMobileFilterOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-white dark:bg-charcoal-900 h-full overflow-y-auto p-5 shadow-2xl z-10">
            <div className="flex items-center justify-between mb-3">
              <span className="font-serif font-bold text-base text-forest-950 dark:text-cream-50">
                {tx({ vi: "Bộ Lọc", en: "Filters", zh: "筛选器" })}
              </span>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="p-1.5 rounded-full bg-forest-50 dark:bg-charcoal-800 text-forest-900 dark:text-cream-100"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>
            {renderSidebarContent()}
            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(false)}
              className="mt-5 w-full py-2.5 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-bold"
            >
              {isEn ? `Show ${filteredOffers.length} Results` : `Xem ${filteredOffers.length} Kết Quả`}
            </button>
          </div>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex-1 min-w-0 w-full space-y-5">
        {/* Top Search & Action Toolbar */}
        <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-4 border border-forest-100 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 text-forest-700 dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={
                  tx({ vi: "Tìm tên cây, tên khoa học, quận/tỉnh hoặc giống muốn đổi...", en: "Search plant, scientific name, district, or wanted swap...", zh: "搜索植物名称、学名、区县或想要交换的品种..." })
                }
                value={filters.searchQuery}
                onChange={(e) => onChangeFilters({ ...filters, searchQuery: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-cream-50/80 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 text-xs sm:text-sm text-forest-950 dark:text-cream-50 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(true)}
                className="lg:hidden px-3 py-2.5 rounded-xl bg-forest-50 dark:bg-charcoal-800 border border-forest-200 dark:border-slate-700 text-xs font-semibold text-forest-900 dark:text-cream-100 flex items-center gap-1.5"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{tx({ vi: "Bộ lọc", en: "Filters", zh: "筛选" })}</span>
                {activeFilterCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-emerald-600 text-white text-[10px]">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <select
                value={filters.sortBy}
                onChange={(e) =>
                  onChangeFilters({ ...filters, sortBy: e.target.value as SwapSortOption })
                }
                aria-label={tx({ vi: "Sắp xếp tin", en: "Sort listings", zh: "排序列表" })}
                className="px-3 py-2.5 rounded-xl bg-cream-50 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 text-xs font-semibold text-forest-900 dark:text-cream-100"
              >
                <option value="newest">{tx({ vi: "Sắp xếp: Mới nhất", en: "Sort: Newest", zh: "排序：最新" })}</option>
                <option value="most_available">{tx({ vi: "Sắp xếp: Nhiều suất nhất", en: "Sort: Most Slots", zh: "排序：名额最多" })}</option>
                <option value="most_interested">{tx({ vi: "Sắp xếp: Quan tâm nhiều", en: "Sort: Most Requested", zh: "排序：热度最高" })}</option>
              </select>

              <button
                type="button"
                onClick={() => setShowMap((v) => !v)}
                className={`px-3 py-2.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${
                  showMap
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                    : 'bg-white dark:bg-charcoal-800 text-slate-700 dark:text-slate-300 border-forest-200 dark:border-slate-700'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span>{showMap ? (tx({ vi: "Ẩn Bản Đồ", en: "Hide Map", zh: "隐藏地图" })) : (tx({ vi: "Hiện Bản Đồ", en: "Show Map", zh: "显示地图" }))}</span>
              </button>

              <div className="inline-flex rounded-xl border border-forest-200 dark:border-slate-700 overflow-hidden bg-cream-50 dark:bg-charcoal-800">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  title={tx({ vi: "Xem dạng lưới", en: "Grid view", zh: "网格视图" })}
                  className={`p-2.5 transition ${
                    viewMode === 'grid'
                      ? 'bg-forest-900 dark:bg-emerald-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  title={tx({ vi: "Xem dạng danh sách", en: "List view", zh: "列表视图" })}
                  className={`p-2.5 transition ${
                    viewMode === 'list'
                      ? 'bg-forest-900 dark:bg-emerald-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Result summary & quick removable chips */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-forest-50 dark:border-slate-800 text-xs">
            <span className="text-slate-600 dark:text-slate-300 font-medium">
              {isEn
                ? `Showing ${filteredOffers.length} of ${offers.length} plant listings`
                : `Hiển thị ${filteredOffers.length} / ${offers.length} tin chia sẻ giống`}
            </span>
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {filters.region !== 'all' && (
                  <button
                    type="button"
                    onClick={() => onChangeFilters({ ...filters, region: 'all', province: 'all' })}
                    className="px-2 py-0.5 rounded-full bg-forest-50 dark:bg-charcoal-800 text-forest-800 dark:text-cream-100 border border-forest-200 dark:border-slate-700 text-[11px] flex items-center gap-1"
                  >
                    <span>{filters.region}</span>
                    <CloseIcon className="w-3 h-3" />
                  </button>
                )}
                {filters.province !== 'all' && (
                  <button
                    type="button"
                    onClick={() => onChangeFilters({ ...filters, province: 'all' })}
                    className="px-2 py-0.5 rounded-full bg-forest-50 dark:bg-charcoal-800 text-forest-800 dark:text-cream-100 border border-forest-200 dark:border-slate-700 text-[11px] flex items-center gap-1"
                  >
                    <span>{filters.province}</span>
                    <CloseIcon className="w-3 h-3" />
                  </button>
                )}
                {filters.offerType !== 'all' && (
                  <button
                    type="button"
                    onClick={() => onChangeFilters({ ...filters, offerType: 'all' })}
                    className="px-2 py-0.5 rounded-full bg-forest-50 dark:bg-charcoal-800 text-forest-800 dark:text-cream-100 border border-forest-200 dark:border-slate-700 text-[11px] flex items-center gap-1"
                  >
                    <span>{filters.offerType}</span>
                    <CloseIcon className="w-3 h-3" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 2-Way Synced Interactive Leaflet Map */}
        {showMap && (
          <InteractiveSwapMap
            offers={filteredOffers}
            selectedRegion={filters.region}
            onSelectOffer={(id) => {
              const target = offers.find((o) => o.id === id);
              if (target) {
                onOpenOfferDetail(target);
              }
            }}
          />
        )}

        {/* Offers Grid / List */}
        {filteredOffers.length > 0 ? (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'
                : 'space-y-4'
            }
          >
            {filteredOffers.map((offer) => {
              const safeImg = normalizeSwapImage(offer.image_url);
              const isLogo = safeImg.includes('logo.jpg') || safeImg.includes('logo-sharpened.png');
              const isSaved = savedOfferIds.includes(offer.id);
              const qtyTotal = offer.quantity_total ?? 1;
              const qtyAvail = offer.quantity_available ?? 1;
              const isFulfilled = offer.fulfillment_status === 'fulfilled' || qtyAvail <= 0;
              const owner = isOfferOwner(offer);
              const plantCat = inferPlantCategory(
                offer.plant_name,
                offer.plant_category,
                offer.linked_plant_category
              );
              const itemFormat = normalizeItemFormat(offer.item_type, offer.item_format);
              const careGuidePath = offer.linked_plant_slug
                ? getPlantDetailPath(offer.linked_plant_category || 'herb', offer.linked_plant_slug)
                : null;

              return (
                <div
                  key={offer.id}
                  id={`swap-offer-${offer.id}`}
                  className={`bg-white dark:bg-charcoal-900 rounded-3xl overflow-hidden border border-forest-100 dark:border-slate-800 shadow-sm hover:shadow-md transition flex group scroll-mt-24 lg:scroll-mt-32 ${
                    viewMode === 'list' ? 'flex-col sm:flex-row' : 'flex-col'
                  } ${isFulfilled ? 'opacity-80' : ''}`}
                >
                  {/* Image & Overlay Badges */}
                  <div
                    onClick={() => onOpenOfferDetail(offer)}
                    className={`relative overflow-hidden cursor-pointer ${
                      viewMode === 'list'
                        ? 'sm:w-64 shrink-0 aspect-[16/10] sm:aspect-auto sm:min-h-[210px]'
                        : 'aspect-[16/10]'
                    } ${
                      isLogo
                        ? 'bg-white flex items-center justify-center p-6 border-b sm:border-b-0 sm:border-r border-forest-100 dark:border-slate-800'
                        : 'bg-forest-900'
                    }`}
                  >
                    <img
                      src={safeImg}
                      alt={offer.plant_name}
                      loading="lazy"
                      className={`w-full h-full transition duration-500 ${
                        isLogo
                          ? 'object-contain max-h-full max-w-full group-hover:scale-105'
                          : 'object-cover group-hover:scale-105'
                      }`}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = DEFAULT_SWAP_IMAGE;
                        target.className =
                          'w-full h-full object-contain p-6 group-hover:scale-105 transition duration-500';
                        if (target.parentElement) {
                          target.parentElement.className =
                            'relative aspect-[16/10] bg-white overflow-hidden flex items-center justify-center border-b border-forest-100 dark:border-slate-800 cursor-pointer';
                        }
                      }}
                    />

                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pr-20">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold shadow-xs ${
                          offer.offer_type === 'giveaway'
                            ? 'bg-emerald-600 text-white'
                            : offer.offer_type === 'exchange'
                            ? 'bg-blue-600 text-white'
                            : 'bg-amber-600 text-white'
                        }`}
                      >
                        {offer.offer_type === 'giveaway'
                          ? tx({ vi: "🎁 Tặng Miễn Phí", en: "🎁 Free Giveaway", zh: "🎁 免费赠送" })
                          : offer.offer_type === 'exchange'
                          ? tx({ vi: "🔄 Trao Đổi", en: "🔄 Direct Swap", zh: "🔄 直接交换" })
                          : tx({ vi: "🔍 Cần Tìm", en: "🔍 Seeking", zh: "🔍 正在寻找" })}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-xs ${
                          isFulfilled
                            ? 'bg-slate-800/85 text-slate-200'
                            : 'bg-black/60 text-white'
                        }`}
                      >
                        {isFulfilled
                          ? tx({ vi: "Đã hết suất", en: "Fulfilled", zh: "已兑完" })
                          : isEn ? `${qtyAvail}/${qtyTotal} left` : `Còn ${qtyAvail}/${qtyTotal} suất`}
                      </span>
                    </div>

                    {/* Top-right action buttons: Save, Share, Report */}
                    <div
                      className="absolute top-3 right-3 flex items-center gap-1"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleSave(offer.id)}
                        title={tx({ vi: "Lưu tin", en: "Save listing", zh: "收藏列表" })}
                        className={`p-1.5 rounded-full backdrop-blur-xs transition ${
                          isSaved
                            ? 'bg-amber-500 text-white'
                            : 'bg-black/45 hover:bg-amber-500 text-white'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onShareOffer(offer)}
                        title={tx({ vi: "Sao chép link tin", en: "Copy share link", zh: "复制分享链接" })}
                        className="p-1.5 rounded-full bg-black/45 hover:bg-emerald-600 text-white backdrop-blur-xs transition"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onReportOffer(offer)}
                        title={tx({ vi: "Báo cáo vi phạm", en: "Report listing", zh: "举报违规" })}
                        className="p-1.5 rounded-full bg-black/45 hover:bg-rose-600 text-white backdrop-blur-xs transition"
                      >
                        <Flag className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {offer.quarantine_pledge && (
                      <div className="absolute bottom-3 right-3 bg-white/95 dark:bg-charcoal-900/95 backdrop-blur-xs text-forest-900 dark:text-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded-md flex items-center gap-1 shadow-xs border border-emerald-100 dark:border-emerald-800">
                        <ShieldCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                        <span>{tx({ vi: "Cách ly 7 ngày", en: "7-Day Quarantine", zh: "7 天隔离期" })}</span>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-forest-700 dark:text-emerald-400 min-w-0">
                          <MapPin className="w-3.5 h-3.5 text-terracotta-600 dark:text-amber-400 shrink-0" />
                          <span className="truncate">{offer.location_name}</span>
                        </div>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-forest-50 dark:bg-charcoal-800 text-forest-700 dark:text-slate-300 border border-forest-100 dark:border-slate-700 shrink-0 flex items-center gap-1">
                          <Truck className="w-3 h-3" />
                          {renderDeliveryBadge(offer.delivery_method)}
                        </span>
                      </div>

                      <h3
                        onClick={() => onOpenOfferDetail(offer)}
                        className="text-base font-serif font-bold text-forest-950 dark:text-cream-50 mb-1 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition cursor-pointer"
                      >
                        {offer.plant_name}
                      </h3>

                      <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                        {offer.scientific_name && (
                          <span className="text-[11px] font-mono italic text-forest-600 dark:text-slate-400">
                            {offer.scientific_name}
                          </span>
                        )}
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-cream-100 dark:bg-charcoal-800 text-forest-800 dark:text-slate-300 font-medium">
                          {itemFormat} • {plantCat}
                        </span>
                      </div>

                      <p className="text-xs text-forest-800 dark:text-slate-300 leading-relaxed line-clamp-3">
                        {offer.description}
                      </p>

                      {offer.wanted_in_return && (
                        <div className="mt-2.5 text-[11px] px-2.5 py-1.5 rounded-xl bg-blue-50/80 dark:bg-blue-950/30 text-blue-900 dark:text-blue-200 border border-blue-100 dark:border-blue-900 flex items-start gap-1.5">
                          <Package className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-2">
                            <strong>{tx({ vi: "Muốn đổi:", en: "Wanted:", zh: "想要：" })}</strong> {offer.wanted_in_return}
                          </span>
                        </div>
                      )}

                      {careGuidePath && (
                        <div className="mt-2">
                          <Link
                            to={careGuidePath}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                          >
                            <BookOpen className="w-3 h-3" />
                            <span>{tx({ vi: "Xem Cẩm nang trồng loài này →", en: "Read Species Care Guide →", zh: "阅读物种养护指南 →" })}</span>
                          </Link>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-forest-50 dark:border-slate-800 space-y-2.5">
                      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-slate-400">
                        <div className="flex items-center gap-2 min-w-0">
                          <img
                            src={
                              offer.user_avatar ||
                              'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
                            }
                            alt={offer.user_name}
                            className="w-5 h-5 rounded-full object-cover shrink-0"
                          />
                          <span className="font-medium text-forest-900 dark:text-cream-100 truncate max-w-[150px]">
                            {offer.user_name}
                          </span>
                        </div>
                        <span className="shrink-0">{offer.created_at}</span>
                      </div>

                      {offer.contact_note && (
                        <div className="text-[11px] text-forest-700 dark:text-slate-300 bg-forest-50/70 dark:bg-charcoal-800 px-3 py-1.5 rounded-xl border border-forest-100 dark:border-slate-700 flex items-center gap-1.5">
                          <Info className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <span className="truncate">{offer.contact_note}</span>
                        </div>
                      )}

                      {owner ? (
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => onEditOffer(offer)}
                            className="py-2 rounded-xl bg-forest-50 dark:bg-charcoal-800 hover:bg-forest-100 dark:hover:bg-slate-700 text-forest-900 dark:text-cream-100 text-xs font-semibold flex items-center justify-center gap-1.5 border border-forest-200 dark:border-slate-700 transition"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>{tx({ vi: "Sửa tin", en: "Edit", zh: "编辑" })}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleFulfilled(offer)}
                            className={`py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                              isFulfilled
                                ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                                : 'bg-slate-800 hover:bg-slate-700 text-white'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>
                              {isFulfilled
                                ? tx({ vi: "Mở lại", en: "Reopen", zh: "重新开放" })
                                : tx({ vi: "Đánh dấu hết", en: "Mark Fulfilled", zh: "标记为已完成" })}
                            </span>
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onOpenOfferDetail(offer)}
                          className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition shadow-xs ${
                            isFulfilled
                              ? 'bg-slate-200 dark:bg-charcoal-800 text-slate-600 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-700'
                              : 'bg-forest-900 hover:bg-forest-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white'
                          }`}
                        >
                          <BrandHeart className="w-3.5 h-3.5" />
                          <span>
                            {isFulfilled
                              ? tx({ vi: "Xem Chi Tiết (Đã hết suất)", en: "View Details (Fulfilled)", zh: "查看详情 (已换完)" })
                              : offer.offer_type === 'seek'
                              ? tx({ vi: "Tôi Có Giống Này / Liên Hệ", en: "Offer This Plant / Contact", zh: "我有此植物/联系" })
                              : tx({ vi: "Nhận Giống / Đề Xuất Đổi", en: "Request Seedlings / Swap", zh: "申请幼苗/交换" })}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-slate-800 p-8 max-w-md mx-auto">
            <Sparkles className="w-10 h-10 text-forest-400 mx-auto mb-3" />
            <h4 className="text-base font-bold text-forest-900 dark:text-cream-50 mb-1">
              {tx({ vi: "Không tìm thấy tin nào khớp bộ lọc", en: "No swap listings match these filters", zh: "没有找到符合这些筛选条件的列表" })}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              {tx({ vi: "Hãy thử bỏ bớt bộ lọc hoặc đăng tin Cần Tìm / Tặng giống ngay!", en: "Try resetting some filters or post a new Seeking / Giveaway listing!", zh: "请尝试重置部分筛选条件，或发布一条新的寻找/赠送列表！" })}
            </p>
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={onResetFilters}
                className="px-4 py-2 bg-forest-50 dark:bg-charcoal-800 text-forest-900 dark:text-cream-100 rounded-xl text-xs font-semibold border border-forest-200 dark:border-slate-700"
              >
                {tx({ vi: "Đặt lại bộ lọc", en: "Reset Filters", zh: "重置筛选" })}
              </button>
              <button
                type="button"
                onClick={onOpenCreate}
                className="px-4 py-2 bg-forest-900 dark:bg-emerald-600 text-white rounded-xl text-xs font-semibold"
              >
                {tx({ vi: "+ Đăng Tin Ngay", en: "+ Post Offer", zh: "+ 发布Offer" })}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
