import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, GitCompare, MapPin, Plus, Sparkles, CheckCircle2 } from 'lucide-react';
import type { SwapOffer } from '../../types/index.ts';
import type { SwapMatchResult } from './types.ts';
import { computeSmartSwapMatches, normalizeSwapImage } from '../../engines/swap/swapEngine.ts';
import { tx } from '../../utils/localeUtils.ts';

interface SwapMatcherTabProps {
  offers: SwapOffer[];
  onOpenOfferDetail: (offer: SwapOffer) => void;
  onOpenCreateSeek: () => void;
  isEn: boolean;
}

export const SwapMatcherTab: React.FC<SwapMatcherTabProps> = ({
  offers,
  onOpenOfferDetail,
  onOpenCreateSeek,
  isEn,
}) => {
  const [matchTypeFilter, setMatchTypeFilter] = useState<
    'all' | SwapMatchResult['matchType']
  >('all');
  const [regionFilter, setRegionFilter] = useState<'all' | 'north' | 'central' | 'south'>('all');

  const allMatches = useMemo(() => computeSmartSwapMatches(offers), [offers]);

  const filteredMatches = useMemo(() => {
    return allMatches.filter((m) => {
      if (matchTypeFilter !== 'all' && m.matchType !== matchTypeFilter) return false;
      if (
        regionFilter !== 'all' &&
        m.primaryOffer.region_zone !== regionFilter &&
        m.counterpartOffer.region_zone !== regionFilter
      ) {
        return false;
      }
      return true;
    });
  }, [allMatches, matchTypeFilter, regionFilter]);

  const renderOfferMiniCard = (offer: SwapOffer, roleLabel: string) => {
    const img = normalizeSwapImage(offer.image_url);
    const isLogo = img.includes('logo.jpg');
    return (
      <div
        onClick={() => onOpenOfferDetail(offer)}
        className="flex-1 rounded-2xl bg-cream-50/80 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 p-3.5 hover:border-emerald-400 transition cursor-pointer flex gap-3 items-start"
      >
        <div
          className={`w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-forest-100 dark:border-slate-700 ${
            isLogo ? 'bg-white p-1.5 flex items-center justify-center' : 'bg-forest-900'
          }`}
        >
          <img
            src={img}
            alt={offer.plant_name}
            className={`w-full h-full ${isLogo ? 'object-contain' : 'object-cover'}`}
          />
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-forest-900/10 dark:bg-emerald-950 text-forest-900 dark:text-emerald-300">
              {roleLabel}
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400">
              {offer.quantity_available ?? 1} {tx({ vi: "suất", en: "left", zh: "剩余" })}
            </span>
          </div>
          <h4 className="text-xs sm:text-sm font-bold text-forest-950 dark:text-cream-50 line-clamp-1">
            {offer.plant_name}
          </h4>
          <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium flex items-center gap-1 truncate">
            <MapPin className="w-3 h-3 shrink-0" />
            <span className="truncate">{offer.location_name}</span>
          </p>
          {offer.wanted_in_return && (
            <p className="text-[11px] text-blue-700 dark:text-blue-300 line-clamp-1">
              {tx({ vi: "Cần:", en: "Wants:", zh: "需要：" })} {offer.wanted_in_return}
            </p>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Intro & Controls */}
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-5 border border-forest-100 dark:border-slate-800 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <GitCompare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-lg font-serif font-bold text-forest-950 dark:text-cream-50">
              {tx({ vi: "Bộ Máy Khớp Cặp Đổi Cây Thông Minh", en: "Smart Plant Swap Pair Matcher", zh: "智能植物交换匹配器" })}
            </h2>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 max-w-2xl">
            {tx({ vi: "Tự động đối chiếu tin \"Tặng / Đổi\" với các tin \"Cần Tìm\" hoặc nhu cầu đổi chéo 2 chiều theo loài cây, khu vực H8 và khả năng ship bưu điện.", en: "Automatically pairs \"Free Giveaway\" & \"Direct Swap\" listings with matching \"Seeking\" posts or reciprocal swap wishes across regions and postal shipping.", zh: "跨地区及邮政快递，自动将“免费赠送”与“直接交换”列表同匹配的“寻找”帖子或双向交换愿望进行配对。" })}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCreateSeek}
          className="px-4 py-2.5 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 shadow-xs transition self-start lg:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{tx({ vi: "Đăng Tin \"Cần Tìm Giống\" Để Khớp", en: "Post a \"Seeking Variety\" Request", zh: "发布“寻找品种”请求" })}</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-charcoal-900 rounded-2xl p-3.5 border border-forest-100 dark:border-slate-800">
        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { id: 'all', vi: 'Tất cả cặp khớp', en: 'All Matches' },
            { id: 'give_to_seek', vi: '🎁 Tặng ↔ Cần tìm', en: '🎁 Give ↔ Seek' },
            { id: 'mutual_exchange', vi: '🔄 Đổi chéo 2 chiều', en: '🔄 Mutual Swap' },
            { id: 'regional_synergy', vi: '📍 Cùng nhóm & khu vực', en: '📍 Regional Synergy' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMatchTypeFilter(item.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                matchTypeFilter === item.id
                  ? 'bg-forest-900 dark:bg-emerald-600 text-white'
                  : 'bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-slate-700'
              }`}
            >
              {isEn ? item.en : item.vi}
            </button>
          ))}
        </div>

        <select
          value={regionFilter}
          onChange={(e) => setRegionFilter(e.target.value as any)}
          className="px-3 py-1.5 rounded-xl bg-cream-50 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 text-xs font-semibold text-forest-900 dark:text-cream-100"
        >
          <option value="all">{tx({ vi: "Tất cả vùng miền", en: "All Regions", zh: "所有地区" })}</option>
          <option value="north">{tx({ vi: "Miền Bắc", en: "North", zh: "越南北部" })}</option>
          <option value="central">{tx({ vi: "Miền Trung", en: "Central", zh: "越南中部" })}</option>
          <option value="south">{tx({ vi: "Miền Nam", en: "South", zh: "越南南部" })}</option>
        </select>
      </div>

      {/* Matches List */}
      {filteredMatches.length > 0 ? (
        <div className="space-y-4">
          {filteredMatches.map((match) => (
            <div
              key={match.id}
              className="bg-white dark:bg-charcoal-900 rounded-3xl p-4 sm:p-5 border border-forest-100 dark:border-slate-800 shadow-xs space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>
                      {match.score}% {tx({ vi: "Độ khớp", en: "Match", zh: "匹配度" })}
                    </span>
                  </span>
                  <span className="text-xs font-semibold text-forest-800 dark:text-slate-300">
                    {match.matchType === 'give_to_seek'
                      ? tx({ vi: "Có nguồn giống ↔ Đang cần tìm", en: "Giveaway / Swap ↔ Seeker", zh: "赠送/交换 ↔ 寻找" })
                      : match.matchType === 'mutual_exchange'
                      ? tx({ vi: "Đổi giống chéo 2 chiều", en: "Reciprocal 2-Way Exchange", zh: "双向互换" })
                      : tx({ vi: "Cùng nhóm cây & khu vực", en: "Same Category & Area", zh: "相同分类与区域" })}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenOfferDetail(match.counterpartOffer)}
                  className="px-3.5 py-1.5 rounded-xl bg-forest-900 dark:bg-emerald-600 hover:bg-forest-800 dark:hover:bg-emerald-500 text-white text-xs font-semibold transition"
                >
                  {tx({ vi: "Kết nối ngay →", en: "Connect Now →", zh: "立即连接 →" })}
                </button>
              </div>

              <div className="flex flex-col md:flex-row items-stretch gap-3">
                {renderOfferMiniCard(
                  match.primaryOffer,
                  match.primaryOffer.offer_type === 'seek'
                    ? tx({ vi: "Người cần tìm", en: "Seeker", zh: "求购者" })
                    : tx({ vi: "Nhà vườn A", en: "Garden A", zh: "花园 A" })
                )}
                <div className="flex items-center justify-center shrink-0 py-1">
                  <div className="w-9 h-9 rounded-full bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                    <ArrowLeftRight className="w-4 h-4" />
                  </div>
                </div>
                {renderOfferMiniCard(
                  match.counterpartOffer,
                  match.counterpartOffer.offer_type === 'giveaway'
                    ? tx({ vi: "Nhà vườn tặng", en: "Free Donor", zh: "赠送者" })
                    : tx({ vi: "Nhà vườn B", en: "Garden B", zh: "花园 B" })
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {(isEn ? match.reasonsEn : match.reasonsVi).map((reason, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-forest-50 dark:bg-charcoal-800 text-[11px] font-medium text-forest-800 dark:text-slate-300 border border-forest-100 dark:border-slate-700"
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                    <span>{reason}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-14 bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-slate-800 p-8">
          <GitCompare className="w-10 h-10 text-forest-400 mx-auto mb-3" />
          <h4 className="text-base font-bold text-forest-950 dark:text-cream-50 mb-1">
            {tx({ vi: "Chưa có cặp khớp nào theo bộ lọc này", en: "No pairs match this filter yet", zh: "暂无符合此筛选的配对" })}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            {tx({ vi: "Hãy đăng tin giống cây bạn đang cần tìm để hệ thống tự động ghép cặp!", en: "Post what variety you are looking for so the matcher can pair you automatically!", zh: "发布你正在寻找的品种，系统将为你自动匹配！" })}
          </p>
          <button
            type="button"
            onClick={onOpenCreateSeek}
            className="px-4 py-2 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-semibold"
          >
            {tx({ vi: "+ Đăng Tin Cần Tìm", en: "+ Post Seeking Request", zh: "+ 发布求购需求" })}
          </button>
        </div>
      )}
    </div>
  );
};
