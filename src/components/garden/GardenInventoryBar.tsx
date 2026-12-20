import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Droplets,
  Package,
  Layers,
  Sun,
  Sparkles,
  Gift,
  CheckCircle2,
  Sprout
} from 'lucide-react';
import { GardenCareItemType } from '../../types/index.ts';
import { BrandHeart } from '../brand/BrandHeart.tsx';
import { tx } from '../../utils/localeUtils.ts';

export interface GardenInventoryBarProps {
  isEn: boolean;
  totalHearts: number;
  inventory: Record<GardenCareItemType, number>;
  onOpenShop: () => void;
  onClaimDailyDew?: () => void;
  hasClaimedDailyDew?: boolean;
}

export const GardenInventoryBar: React.FC<GardenInventoryBarProps> = ({
  isEn: _isEn,
  totalHearts,
  inventory,
  onOpenShop,
  onClaimDailyDew,
  hasClaimedDailyDew = false
}) => {
  const [claimedToday, setClaimedToday] = useState(hasClaimedDailyDew);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const saved = localStorage.getItem('ytc_daily_dew_checkin');
    if (saved === today) {
      setClaimedToday(true);
    }
  }, [hasClaimedDailyDew]);

  const handleClaim = () => {
    const today = new Date().toISOString().split('T')[0];
    localStorage.setItem('ytc_daily_dew_checkin', today);
    setClaimedToday(true);
    if (onClaimDailyDew) {
      onClaimDailyDew();
    }
  };

  return (
    <div className="bg-gradient-to-r from-emerald-900/90 via-teal-900/90 to-emerald-950/90 text-white rounded-2xl p-4 md:p-5 shadow-xl border border-emerald-500/20 mb-8 backdrop-blur-md">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Khối bên trái: Số dư Tim & Nút Cửa Hàng Sinh Thái */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Badge Số dư Tim */}
          <div className="flex items-center gap-2 bg-rose-500/20 border border-rose-500/40 px-3.5 py-1.5 rounded-xl shadow-inner">
            <BrandHeart className="w-5 h-5 motion-safe:animate-pulse" />
            <span className="font-extrabold text-lg text-rose-100 tracking-wide">
              {totalHearts.toLocaleString()}
            </span>
            <span className="text-xs text-rose-200/80 font-medium">
              {tx({ vi: "Tim Yêu Vườn", en: "Hearts", zh: "园艺爱心值" })}
            </span>
          </div>

          {/* Nút Nhận Giọt Sương Sớm Mai (Daily Check-in) */}
          {!claimedToday ? (
            <button
              onClick={handleClaim}
              className="flex items-center gap-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-semibold px-3 py-1.5 rounded-xl shadow-md transition-all transform hover:scale-105 active:scale-95"
              title={tx({ vi: "Điểm danh sớm mai: +15 Tim", en: "Daily Check-in: +15 Hearts", zh: "每日签到：+15 园艺爱心值" })}
            >
              <Gift className="w-3.5 h-3.5 text-cyan-100" />
              <span>{tx({ vi: "Nhận Sương Sớm (+15)", en: "Claim Morning Dew (+15)", zh: "领取晨露 (+15)" })}</span>
            </button>
          ) : (
            <div className="flex items-center gap-1 text-xs text-emerald-300/80 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>{tx({ vi: "Đã nhận sương", en: "Dew Claimed", zh: "晨露已领" })}</span>
            </div>
          )}

          {/* Nút Cửa Hàng Đổi Vật Phẩm */}
          <button
            onClick={onOpenShop}
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs md:text-sm px-4 py-2 rounded-xl shadow-lg transition-all transform hover:scale-105 active:scale-95 ml-auto sm:ml-0"
          >
            <ShoppingBag className="w-4 h-4 text-stone-950" />
            <span>{tx({ vi: "Cửa Hàng Sinh Thái", en: "Eco-Supply Shop", zh: "生态用品商店" })}</span>
          </button>
        </div>

        {/* Khối bên phải: Túi Đồ Nghề Làm Vườn (Inventory Pills) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
          <span className="text-xs uppercase font-bold text-emerald-300/70 tracking-wider shrink-0 mr-1 hidden sm:inline">
            {tx({ vi: "Túi Đồ:", en: "Your Bag:", zh: "你的背包：" })}
          </span>

          {/* 1. Bình Nước */}
          <div
            className="flex items-center gap-1.5 bg-blue-950/60 border border-blue-500/30 px-3 py-1.5 rounded-xl shrink-0 transition-transform hover:border-blue-400"
            title={tx({ vi: "Nước mưa: Cấp ẩm cho đất", en: "Rainwater: Hydrates soil", zh: "雨水：为土壤补水" })}
          >
            <Droplets className="w-4 h-4 text-blue-400" />
            <span className="text-xs text-blue-200 hidden md:inline">{tx({ vi: "Nước", en: "Water", zh: "水" })}</span>
            <span className="font-bold text-xs md:text-sm text-blue-100 bg-blue-500/20 px-1.5 py-0.5 rounded-md">
              {inventory.water || 0}
            </span>
          </div>

          {/* 2. Túi Phân Hữu Cơ */}
          <div
            className="flex items-center gap-1.5 bg-amber-950/60 border border-amber-500/30 px-3 py-1.5 rounded-xl shrink-0 transition-transform hover:border-amber-400"
            title={tx({ vi: "Túi phân trùn quế: Bổ sung dinh dưỡng", en: "Organic Fertilizer: Boosts nutrients", zh: "有机肥：补充营养" })}
          >
            <Package className="w-4 h-4 text-amber-400" />
            <span className="text-xs text-amber-200 hidden md:inline">{tx({ vi: "Túi Phân", en: "Compost", zh: "堆肥" })}</span>
            <span className="font-bold text-xs md:text-sm text-amber-100 bg-amber-500/20 px-1.5 py-0.5 rounded-md">
              {inventory.fertilizer || 0}
            </span>
          </div>

          {/* 3. Đất Vi Sinh */}
          <div
            className="flex items-center gap-1.5 bg-stone-900/70 border border-stone-500/30 px-3 py-1.5 rounded-xl shrink-0 transition-transform hover:border-stone-400"
            title={tx({ vi: "Đất mùn vi sinh: Tơi xốp đất chậu", en: "Potting Soil: Restores structure", zh: "盆栽土：恢复结构" })}
          >
            <Layers className="w-4 h-4 text-stone-300" />
            <span className="text-xs text-stone-300 hidden md:inline">{tx({ vi: "Đất Mùn", en: "Soil", zh: "土壤" })}</span>
            <span className="font-bold text-xs md:text-sm text-stone-100 bg-stone-500/20 px-1.5 py-0.5 rounded-md">
              {inventory.soil || 0}
            </span>
          </div>

          {/* 4. Nắng Ban Mai */}
          <div
            className="flex items-center gap-1.5 bg-amber-950/50 border border-yellow-500/30 px-3 py-1.5 rounded-xl shrink-0 transition-transform hover:border-yellow-400"
            title={tx({ vi: "Nắng ban mai: Kích hoạt quang hợp", en: "Morning Sun: Powers photosynthesis", zh: "晨光：激活光合作用" })}
          >
            <Sun className="w-4 h-4 text-yellow-400" />
            <span className="text-xs text-yellow-200 hidden md:inline">{tx({ vi: "Nắng", en: "Sun", zh: "光照" })}</span>
            <span className="font-bold text-xs md:text-sm text-yellow-100 bg-yellow-500/20 px-1.5 py-0.5 rounded-md">
              {inventory.sunlight || 0}
            </span>
          </div>

          {/* 5. Bình Xịt Thảo Mộc */}
          <div
            className="flex items-center gap-1.5 bg-emerald-950/60 border border-emerald-500/30 px-3 py-1.5 rounded-xl shrink-0 transition-transform hover:border-emerald-400"
            title={tx({ vi: "Xịt thảo mộc: Trừ sâu bệnh hữu cơ", en: "Herbal Spray: Cures pests", zh: "草本喷剂：防治害虫" })}
          >
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-emerald-200 hidden md:inline">{tx({ vi: "Xịt Thảo Mộc", en: "Spray", zh: "喷剂" })}</span>
            <span className="font-bold text-xs md:text-sm text-emerald-100 bg-emerald-500/20 px-1.5 py-0.5 rounded-md">
              {inventory.spray || 0}
            </span>
          </div>

          {/* 6. Hạt Giống Thu Hoạch (Seeds) */}
          <div
            className="flex items-center gap-1.5 bg-lime-950/70 border border-lime-500/40 px-3 py-1.5 rounded-xl shrink-0 transition-transform hover:border-lime-300 shadow-inner"
            title={tx({ vi: "Hạt giống thu hoạch: Bán đổi Tim/EXP hoặc gửi Staking Web3 DeFi", en: "Harvested Seeds: Trade for Hearts/EXP or Stake in Web3 DeFi", zh: "收获的种子：兑换园艺爱心值/经验或在 Web3 DeFi 中质押" })}
          >
            <Sprout className="w-4 h-4 text-lime-400" />
            <span className="text-xs text-lime-200 hidden md:inline">{tx({ vi: "Hạt Giống", en: "Seeds", zh: "种子" })}</span>
            <span className="font-bold text-xs md:text-sm text-lime-100 bg-lime-500/30 px-1.5 py-0.5 rounded-md border border-lime-400/40">
              {inventory.seeds || 0}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
