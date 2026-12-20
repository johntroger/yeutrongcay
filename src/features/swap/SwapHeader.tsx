import React from 'react';
import { Link } from 'react-router-dom';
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
import { tx } from '../../utils/localeUtils.ts';

export const SWAP_TAB_PATHS: Record<SwapTabId, string> = {
  marketplace: '/trao-doi-cay/kham-pha-ban-do',
  matcher: '/trao-doi-cay/khop-cap-doi-cay',
  my_swaps: '/trao-doi-cay/tin-cua-toi',
  biosecurity: '/trao-doi-cay/cach-ly-dong-goi',
};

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
  isEn: _isEn,
}) => {
  const tabs: Array<{
    id: SwapTabId;
    to: string;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }> = [
    {
      id: 'marketplace',
      to: SWAP_TAB_PATHS.marketplace,
      label: tx({ vi: "Khám Phá & Bản Đồ", en: "Explore & Map", zh: "探索与地图" }),
      icon: <Compass className="w-3.5 h-3.5" />,
      badge: totalOffers,
    },
    {
      id: 'matcher',
      to: SWAP_TAB_PATHS.matcher,
      label: tx({ vi: "Khớp Cặp Đổi Cây", en: "Smart Matcher", zh: "智能匹配" }),
      icon: <GitCompare className="w-3.5 h-3.5" />,
      badge: matchCount > 0 ? matchCount : undefined,
    },
    {
      id: 'my_swaps',
      to: SWAP_TAB_PATHS.my_swaps,
      label: tx({ vi: "Tin Của Tôi & Đã Lưu", en: "My Swaps & Saved", zh: "我的交换与收藏" }),
      icon: <Bookmark className="w-3.5 h-3.5" />,
      badge: myItemsCount > 0 ? myItemsCount : undefined,
    },
    {
      id: 'biosecurity',
      to: SWAP_TAB_PATHS.biosecurity,
      label: tx({ vi: "Cách Ly 7 Ngày & Đóng Gói", en: "7-Day Quarantine & Packing", zh: "7 天隔离与打包" }),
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
                  {tx({ vi: "Trạm Trao Đổi Cây & Hạt Giống Cộng Đồng", en: "Community Plant & Seed Swap Station", zh: "社区植物与种子交换站" })}
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-[11px] font-semibold border border-emerald-200 dark:border-emerald-800">
                  <Lock className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  <span>{tx({ vi: "Bảo Mật H8 & Cách Ly 7 Ngày", en: "H8 Privacy & 7-Day Biosecure", zh: "H8 隐私与 7 天生物安全" })}</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/80 dark:bg-charcoal-800 text-[10px] font-semibold text-forest-700 dark:text-slate-300 border border-forest-100 dark:border-slate-700">
                  <span className={`w-1.5 h-1.5 rounded-full ${isLiveBackend ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                  {isLiveBackend
                    ? tx({ vi: "Đồng bộ trực tuyến", en: "Live Sync", zh: "实时同步" })
                    : tx({ vi: "Dữ liệu cộng đồng", en: "Community Cache", zh: "社区缓存" })}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
                {tx({ vi: "Mạng lưới chia sẻ cành giâm, cây con và hạt giống sạch 63 tỉnh/thành: bản đồ làm mờ vị trí H8, gợi ý khớp cặp tự động, đặt suất trao đổi minh bạch & cẩm nang đóng gói cách ly 7 ngày.", en: "Non-commercial neighborhood plant exchange across 63 provinces: district-fuzzed H8 map, AI-free smart pair matcher, slot reservation handshake, and safe shipping planner.", zh: "覆盖 63 个省市的非商业邻里植物交换网络：H8 模糊位置地图、无 AI 智能配对、份额预约握手以及安全寄送规划。" })}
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
              <span>{tx({ vi: "Đăng Tin Tặng / Đổi Giống", en: "Post Plant / Seed Offer", zh: "发布植物/种子" })}</span>
            </button>
          </div>
        </div>

        {/* 4 Live KPI Mini-Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mt-5 pt-4 border-t border-forest-100/80 dark:border-slate-800">
          <div className="rounded-2xl bg-white/85 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {tx({ vi: "Tin đang hoạt động", en: "Active Listings", zh: "进行中的列表" })}
            </p>
            <p className="text-lg sm:text-xl font-serif font-bold text-forest-950 dark:text-cream-50">
              {totalOffers}
            </p>
          </div>
          <div className="rounded-2xl bg-white/85 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {tx({ vi: "Tặng miễn phí (0đ)", en: "Free Giveaways ($0)", zh: "免费赠送 (¥0)" })}
            </p>
            <p className="text-lg sm:text-xl font-serif font-bold text-emerald-700 dark:text-emerald-400">
              {giveawayCount}
            </p>
          </div>
          <div className="rounded-2xl bg-white/85 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {tx({ vi: "Giao lưu đổi cây", en: "Direct Plant Swaps", zh: "直接植物交换" })}
            </p>
            <p className="text-lg sm:text-xl font-serif font-bold text-blue-700 dark:text-blue-400">
              {exchangeCount}
            </p>
          </div>
          <Link
            to={SWAP_TAB_PATHS.matcher}
            onClick={() => onTabChange('matcher')}
            className="text-left rounded-2xl bg-white/85 dark:bg-charcoal-800/80 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/30 border border-forest-100 dark:border-slate-700 px-3.5 py-2.5 transition group"
          >
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500" />
              <span>{tx({ vi: "Cặp khớp tự động", en: "Smart Pair Matches", zh: "智能匹配" })}</span>
            </p>
            <p className="text-lg sm:text-xl font-serif font-bold text-amber-700 dark:text-amber-400 group-hover:underline">
              {matchCount}
            </p>
          </Link>
        </div>
      </div>

      {/* 4-Tab Navigation Strip (Real SEO Links) */}
      <nav
        aria-label={tx({ vi: "Các mục Trạm Trao Đổi Cây", en: "Plant Swap Station sections", zh: "植物交换站栏目" })}
        className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none"
      >
        <div className="bg-cream-200 dark:bg-charcoal-800 p-1.5 rounded-2xl inline-flex items-center gap-1 border border-forest-100 dark:border-slate-700 min-w-max">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <Link
                key={tab.id}
                to={tab.to}
                aria-current={isActive ? 'page' : undefined}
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
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
