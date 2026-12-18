import React from 'react';
import {
  MapPin,
  Sparkles,
  Bookmark,
  ShieldCheck,
  Plus,
  Compass,
  GitCompare,
  Lock,
} from 'lucide-react';
import type { SwapTabId } from './types.ts';

interface SwapHeaderProps {
  activeTab: SwapTabId;
  onTabChange: (tab: SwapTabId) => void;
  onOpenCreate: () => void;
  totalOffers: number;
  giveawayCount: number;
  exchangeCount: number;
  matchCount: number;
  myItemsCount: number;
  isLiveBackend: boolean;
  isEn: boolean;
}

export const SwapHeader: React.FC<SwapHeaderProps> = ({
  activeTab,
  onTabChange,
  onOpenCreate,
  totalOffers,
  giveawayCount,
  exchangeCount,
  matchCount,
  myItemsCount,
  isLiveBackend,
  isEn,
}) => {
  const tabs: Array<{
    id: SwapTabId;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }> = [
    {
      id: 'marketplace',
      label: isEn ? 'Explore & Map' : 'Khám Phá & Bản Đồ',
      icon: <Compass className="w-3.5 h-3.5" />,
      badge: totalOffers,
    },
    {
      id: 'matcher',
      label: isEn ? 'Smart Matcher' : 'Khớp Cặp Đổi Cây',
      icon: <GitCompare className="w-3.5 h-3.5" />,
      badge: matchCount > 0 ? matchCount : undefined,
    },
    {
      id: 'my_swaps',
      label: isEn ? 'My Swaps & Saved' : 'Tin Của Tôi & Đã Lưu',
      icon: <Bookmark className="w-3.5 h-3.5" />,
      badge: myItemsCount > 0 ? myItemsCount : undefined,
    },
    {
      id: 'biosecurity',
      label: isEn ? '7-Day Quarantine & Packing' : 'Cách Ly 7 Ngày & Đóng Gói',
      icon: <ShieldCheck className="w-3.5 h-3.5" />,
    },
  ];

  return (
    <div className="mb-6 space-y-4">
      {/* Verdant Clarity Hero Header */}
      <div className="rounded-3xl bg-gradient-to-br from-cream-50 via-forest-50/70 to-emerald-50/70 dark:from-charcoal-900 dark:via-charcoal-900 dark:to-emerald-950/30 border border-forest-100 dark:border-slate-800 p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-forest-900 dark:bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-forest-950 dark:text-cream-50 tracking-tight">
                  {isEn ? 'Community Plant & Seed Swap Station' : 'Trạm Trao Đổi Cây & Hạt Giống Cộng Đồng'}
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-[11px] font-semibold border border-emerald-200 dark:border-emerald-800">
                  <Lock className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  <span>{isEn ? 'H8 Privacy & 7-Day Biosecure' : 'Bảo Mật H8 & Cách Ly 7 Ngày'}</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/80 dark:bg-charcoal-800 text-[10px] font-semibold text-forest-700 dark:text-slate-300 border border-forest-100 dark:border-slate-700">
                  <span className={`w-1.5 h-1.5 rounded-full ${isLiveBackend ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                  {isLiveBackend
                    ? isEn ? 'Live Sync' : 'Đồng bộ trực tuyến'
                    : isEn ? 'Community Cache' : 'Dữ liệu cộng đồng'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
                {isEn
                  ? 'Non-commercial neighborhood plant exchange across 63 provinces: district-fuzzed H8 map, AI-free smart pair matcher, slot reservation handshake, and safe shipping planner.'
                  : 'Mạng lưới chia sẻ cành giâm, cây con và hạt giống sạch 63 tỉnh/thành: bản đồ làm mờ vị trí H8, gợi ý khớp cặp tự động, đặt suất trao đổi minh bạch & cẩm nang đóng gói cách ly 7 ngày.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCreate}
              className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-forest-900 hover:bg-forest-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-md transition"
            >
              <Plus className="w-4 h-4 text-emerald-300 dark:text-white" />
              <span>{isEn ? 'Post Plant / Seed Offer' : 'Đăng Tin Tặng / Đổi Giống'}</span>
            </button>
          </div>
        </div>

        {/* 4 Live KPI Mini-Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mt-5 pt-4 border-t border-forest-100/80 dark:border-slate-800">
          <div className="rounded-2xl bg-white/85 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {isEn ? 'Active Listings' : 'Tin đang hoạt động'}
            </p>
            <p className="text-lg sm:text-xl font-serif font-bold text-forest-950 dark:text-cream-50">
              {totalOffers}
            </p>
          </div>
          <div className="rounded-2xl bg-white/85 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {isEn ? 'Free Giveaways (0đ)' : 'Tặng miễn phí (0đ)'}
            </p>
            <p className="text-lg sm:text-xl font-serif font-bold text-emerald-700 dark:text-emerald-400">
              {giveawayCount}
            </p>
          </div>
          <div className="rounded-2xl bg-white/85 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {isEn ? 'Direct Plant Swaps' : 'Giao lưu đổi cây'}
            </p>
            <p className="text-lg sm:text-xl font-serif font-bold text-blue-700 dark:text-blue-400">
              {exchangeCount}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onTabChange('matcher')}
            className="text-left rounded-2xl bg-white/85 dark:bg-charcoal-800/80 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/30 border border-forest-100 dark:border-slate-700 px-3.5 py-2.5 transition group"
          >
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500" />
              <span>{isEn ? 'Smart Pair Matches' : 'Cặp khớp tự động'}</span>
            </p>
            <p className="text-lg sm:text-xl font-serif font-bold text-amber-700 dark:text-amber-400 group-hover:underline">
              {matchCount}
            </p>
          </button>
        </div>
      </div>

      {/* 4-Tab Navigation Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        <div className="bg-cream-200 dark:bg-charcoal-800 p-1.5 rounded-2xl inline-flex items-center gap-1 border border-forest-100 dark:border-slate-700 min-w-max">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap ${
                  isActive
                    ? 'bg-forest-900 dark:bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-charcoal-900 hover:text-forest-950 dark:hover:text-white'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-forest-100 dark:bg-slate-700 text-forest-800 dark:text-slate-200'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
