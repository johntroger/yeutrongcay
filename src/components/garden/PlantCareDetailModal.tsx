import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Package,
  Sun,
  Layers,
  Award,
  ExternalLink,
  Camera,
  SplitSquareVertical,
  BookOpen,
  Trash2,
  Lock,
  Sparkles,
  Pencil,
  Stethoscope,
  Repeat
} from 'lucide-react';
import { GardenPlant, GardenCareItemType } from '../../types/index.ts';
import type { PlantSeasonalEvaluation } from '../../utils/gardenSeasonalIntegration.ts';
import {
  getPlantGrowthProfile,
  canApplyCareAction,
  GARDEN_ECO_ITEMS,
  playGardenSound
} from '../../services/gardenGameService.ts';
import { BrandHeart } from '../brand/BrandHeart.tsx';
import { tx } from '../../utils/localeUtils.ts';

export interface PlantCareDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  plant: GardenPlant | null;
  allPlants: GardenPlant[];
  onSelectPlant: (plant: GardenPlant) => void;
  diariesCount: number;
  inventory: Record<GardenCareItemType, number>;
  onCareAction: (plant: GardenPlant, action: GardenCareItemType) => void;
  onOpenAddDiary: (plantId: string) => void;
  onComparePlant: (plant: GardenPlant) => void;
  onOpenPrintBook: (plantId: string) => void;
  onDeletePlant: (plantId: string, plantName: string) => void;
  onMintNft?: (plant: GardenPlant) => void;
  onHarvestCrop?: (plant: GardenPlant) => void;
  seasonalEval?: PlantSeasonalEvaluation | null;
  onOpenShop?: () => void;
  zoneLabel?: string;
  onEditPlant?: (plant: GardenPlant) => void;
  onNotify?: (message: string) => void;
}

export const PlantCareDetailModal: React.FC<PlantCareDetailModalProps> = ({
  isOpen,
  onClose,
  plant,
  allPlants,
  onSelectPlant,
  diariesCount,
  inventory,
  onCareAction,
  onOpenAddDiary,
  onComparePlant,
  onOpenPrintBook,
  onDeletePlant,
  onMintNft,
  onHarvestCrop,
  seasonalEval,
  onOpenShop,
  zoneLabel,
  onEditPlant,
  onNotify
}) => {
  const [floatingNotice, setFloatingNotice] = useState<{ text: string; icon: string } | null>(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const livePlant = plant ? (allPlants.find((p) => p.id === plant.id) || plant) : null;

  useEffect(() => {
    setConfirmingDelete(false);
  }, [livePlant?.id, isOpen]);

  // Điều hướng bàn phím (trái/phải chuyển cây, ESC đóng)
  useEffect(() => {
    if (!isOpen || !livePlant) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, livePlant?.id, allPlants]);

  if (!isOpen || !livePlant) return null;

  const currentIndex = allPlants.findIndex((p) => p.id === livePlant.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < allPlants.length - 1;

  const handlePrev = () => {
    if (hasPrev) {
      onSelectPlant(allPlants[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (hasNext) {
      onSelectPlant(allPlants[currentIndex + 1]);
    }
  };

  const profile = getPlantGrowthProfile(livePlant.custom_name, livePlant.plant_id);
  const targetExp = profile.target_exp;
  const currentExp = livePlant.growth_exp ?? 0;
  const currentStage = Math.min(5, Math.max(1, livePlant.growth_stage ?? 1));
  const currentStageInfo = profile.stage_thresholds[currentStage - 1] || profile.stage_thresholds[0];
  const expProgressPercent = Math.min(100, Math.round((currentExp / targetExp) * 100));

  const moisture = livePlant.moisture_level ?? 80;
  const nutrients = livePlant.nutrient_level ?? 75;
  const sunlight = livePlant.sunlight_level ?? 80;
  const soil = livePlant.soil_level ?? 90;
  const health = livePlant.health_score ?? 100;
  const isStressed = health < 75 || livePlant.current_status === 'recovering';

  const plantedTime = livePlant.planted_date ? new Date(livePlant.planted_date).getTime() : Date.now();
  const daysPlanted = Math.max(0, Math.floor((Date.now() - plantedTime) / (1000 * 60 * 60 * 24)));
  const daysRemaining = Math.max(0, profile.base_maturity_days - daysPlanted);
  const inOptimalZone = moisture >= 60 && moisture <= 85 && nutrients >= 55 && nutrients <= 80;

  const handleCareClick = (action: GardenCareItemType) => {
    const stock = inventory[action] || 0;
    if (stock <= 0) {
      if (onOpenShop) {
        onOpenShop();
      }
      if (onNotify) {
        onNotify(
          tx({ vi: "Túi đồ đã hết vật phẩm này! Đang mở Cửa Hàng Sinh Thái để bạn đổi thêm.", en: "Out of stock for this item! Opening the Eco-Supply Shop to exchange.", zh: "此物品库存不足！正在打开生态供应店进行兑换。" })
        );
      }
      return;
    }

    const check = canApplyCareAction(livePlant, action);
    if (!check.canApply) {
      if (onNotify) {
        onNotify((tx({ vi: check.reason_vi || '', en: check.reason_en || '', zh: check.reason_zh || '' })) || (tx({ vi: "Thao tác chưa phù hợp.", en: "Action unsafe.", zh: "操作无效。" })));
      }
      return;
    }

    const item = GARDEN_ECO_ITEMS[action];
    const expBoost = inOptimalZone ? Math.round(item.exp_boost * 1.25) : item.exp_boost;

    playGardenSound(action === 'water' ? 'water' : 'fertilizer');
    setFloatingNotice({
      text: `+${expBoost} EXP`,
      icon: item.icon
    });
    setTimeout(() => setFloatingNotice(null), 1200);

    onCareAction(livePlant, action);
  };

  const getMoistureColor = (val: number) => {
    if (val >= 90) return 'bg-blue-500 text-blue-200';
    if (val >= 60) return 'bg-emerald-500 text-emerald-200';
    if (val >= 35) return 'bg-amber-500 text-amber-200';
    return 'bg-red-500 text-red-200 animate-pulse';
  };

  const getNutrientColor = (val: number) => {
    if (val >= 85) return 'bg-amber-500 text-amber-200';
    if (val >= 55) return 'bg-emerald-500 text-emerald-200';
    if (val >= 30) return 'bg-yellow-500 text-yellow-200';
    return 'bg-red-500 text-red-200 animate-pulse';
  };

  const waterCheck = canApplyCareAction(livePlant, 'water');
  const fertCheck = canApplyCareAction(livePlant, 'fertilizer');
  const sunCheck = canApplyCareAction(livePlant, 'sunlight');
  const soilCheck = canApplyCareAction(livePlant, 'soil');
  const sprayCheck = canApplyCareAction(livePlant, 'spray');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div
        className="relative w-full max-w-2xl max-h-[92vh] bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-forest-800 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating XP Animation Popup */}
        {floatingNotice && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none animate-bounce">
            <div className="px-4 py-2 rounded-2xl bg-emerald-600 text-white font-black text-sm shadow-xl flex items-center gap-2 border border-emerald-400">
              <span className="text-xl">{floatingNotice.icon}</span>
              <span>{floatingNotice.text}</span>
            </div>
          </div>
        )}

        {/* 1. Header Điều Hướng Giữa Các Cây & Nút Đóng */}
        <div className="px-4 py-3 border-b border-forest-100 dark:border-forest-800 flex items-center justify-between bg-cream-50/80 dark:bg-charcoal-800/80">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={!hasPrev}
              className={`p-1.5 rounded-xl border transition flex items-center gap-1 text-xs font-bold ${
                hasPrev
                  ? 'bg-white dark:bg-charcoal-700 hover:bg-forest-50 border-forest-200 dark:border-forest-700 text-forest-900 dark:text-cream-100 cursor-pointer'
                  : 'opacity-30 cursor-not-allowed border-transparent text-gray-400'
              }`}
              title={tx({ vi: "Cây trước (←)", en: "Previous plant (←)", zh: "上一株植物 (←)" })}
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{tx({ vi: "Trước", en: "Prev", zh: "上一个" })}</span>
            </button>

            <span className="text-xs font-bold text-forest-700 dark:text-forest-300 px-2 py-0.5 rounded-lg bg-forest-100 dark:bg-charcoal-700">
              {currentIndex + 1} / {allPlants.length}
            </span>

            <button
              onClick={handleNext}
              disabled={!hasNext}
              className={`p-1.5 rounded-xl border transition flex items-center gap-1 text-xs font-bold ${
                hasNext
                  ? 'bg-white dark:bg-charcoal-700 hover:bg-forest-50 border-forest-200 dark:border-forest-700 text-forest-900 dark:text-cream-100 cursor-pointer'
                  : 'opacity-30 cursor-not-allowed border-transparent text-gray-400'
              }`}
              title={tx({ vi: "Cây sau (→)", en: "Next plant (→)", zh: "下一株植物 (→)" })}
            >
              <span className="hidden sm:inline">{tx({ vi: "Sau", en: "Next", zh: "下一个" })}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {onEditPlant && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEditPlant(livePlant);
                }}
                className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-charcoal-700 hover:bg-emerald-50 dark:hover:bg-charcoal-600 text-forest-800 dark:text-cream-100 border border-forest-200 dark:border-forest-700 text-xs font-bold flex items-center gap-1 transition cursor-pointer"
                title={tx({ vi: "Sửa thông tin chậu cây", en: "Edit plant details", zh: "编辑植物详情" })}
              >
                <Pencil className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="hidden sm:inline">{tx({ vi: "Sửa", en: "Edit", zh: "编辑" })}</span>
              </button>
            )}

            {confirmingDelete ? (
              <div className="flex items-center gap-1 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 rounded-xl px-2 py-1">
                <span className="text-[11px] font-bold text-rose-700 dark:text-rose-200">
                  {tx({ vi: "Xóa cây?", en: "Remove?", zh: "移除？" })}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onDeletePlant(livePlant.id, livePlant.custom_name);
                    onClose();
                  }}
                  className="px-2 py-0.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold cursor-pointer"
                >
                  {tx({ vi: "Xóa", en: "Yes", zh: "是" })}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(false)}
                  className="px-1.5 py-0.5 rounded-lg text-stone-600 dark:text-stone-300 text-[11px] font-semibold cursor-pointer"
                >
                  {tx({ vi: "Hủy", en: "No", zh: "否" })}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingDelete(true)}
                className="p-2 rounded-xl text-stone-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition cursor-pointer"
                title={tx({ vi: "Xóa chậu cây", en: "Delete plant", zh: "删除植物" })}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-stone-500 hover:text-stone-900 dark:hover:text-cream-50 hover:bg-stone-100 dark:hover:bg-charcoal-700 transition cursor-pointer"
              title={tx({ vi: "Đóng (Esc)", en: "Close (Esc)", zh: "关闭 (Esc)" })}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 2. Vùng Nội Dung Cuộn Chi Tiết */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-6 space-y-5">
          {/* Ảnh Bìa Lớn & Huy Hiệu Cây */}
          <div className="relative aspect-[16/10] sm:aspect-[21/9] rounded-2xl bg-forest-950 overflow-hidden shadow-sm">
            <img
              src={livePlant.cover_image_url || 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=1000&auto=format&fit=crop&q=80'}
              alt={livePlant.custom_name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 pointer-events-none" />

            {/* Badge Cấp Độ */}
            <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-xl text-xs font-bold shadow-md bg-stone-900/90 text-white backdrop-blur-md border border-emerald-500/40 flex items-center gap-1.5">
                <span>{currentStageInfo.icon}</span>
                <span>{tx({ vi: `Cấp ${currentStage}: ${currentStageInfo.name_vi}`, en: `Stage ${currentStage}: ${currentStageInfo.name_en}`, zh: `第 ${currentStage} 级：${currentStageInfo.name_zh}` })}</span>
              </span>

              {livePlant.passport_token_id && (
                <a
                  href={livePlant.passport_tx_hash ? `https://sepolia.etherscan.io/tx/${livePlant.passport_tx_hash}` : undefined}
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1 rounded-xl text-[10px] font-black shadow-md bg-amber-500 text-stone-950 flex items-center gap-1 hover:bg-amber-400 transition"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>NFT Verified #{livePlant.passport_token_id}</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              )}
            </div>

            {/* Sức Khỏe & Ngày Trồng */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-semibold text-white">
              <span className="px-2.5 py-1 rounded-lg bg-stone-950/80 backdrop-blur-md">
                {tx({ vi: `Đã trồng ${daysPlanted} ngày`, en: `Planted ${daysPlanted} days ago`, zh: `已种 ${daysPlanted} 天` })}
              </span>
              <span className={`px-2.5 py-1 rounded-lg backdrop-blur-md flex items-center gap-1 ${health >= 80 ? 'bg-emerald-950/80 text-emerald-300' : 'bg-red-950/80 text-red-300'}`}>
                <BrandHeart className="w-3 h-3" />
                <span>{health}%</span>
              </span>
            </div>
          </div>

          {/* Tên Cây & EXP Sinh Thái */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-forest-950 dark:text-cream-50">
                {livePlant.custom_name}
              </h3>
              {zoneLabel && (
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 text-xs font-semibold">
                  {zoneLabel}
                </span>
              )}
            </div>
            {livePlant.species_name && (
              <p className="text-xs italic text-herbal-700 dark:text-herbal-400 font-serif mt-0.5">
                {livePlant.species_name}
              </p>
            )}
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {livePlant.pot_type}
              {livePlant.notes ? ` · ${livePlant.notes}` : ''}
            </p>
          </div>

          {/* Thanh Tiến Trình Sinh Trưởng EXP */}
          <div className="bg-stone-50 dark:bg-charcoal-800 p-4 rounded-2xl border border-forest-100 dark:border-forest-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-forest-900 dark:text-cream-100 flex items-center gap-1">
                <span>{tx({ vi: "Tiến Trình Sinh Trưởng:", en: "Growth Progress:", zh: "生长进度：" })}</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-black">{currentExp} / {targetExp} EXP</span>
              </span>
              <span className="text-forest-700 dark:text-forest-300 text-xs">
                {expProgressPercent}%
              </span>
            </div>

            <div className="w-full bg-stone-200 dark:bg-charcoal-700 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${expProgressPercent}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 pt-0.5">
              <span>
                {daysRemaining > 0
                  ? (tx({ vi: `Dự kiến thu hoạch sau ~${daysRemaining} ngày`, en: `Est. harvest in ~${daysRemaining} days`, zh: `预计约 ${daysRemaining} 天后收获` }))
                  : (tx({ vi: "🌟 Đã đến thời điểm thu hoạch!", en: "🌟 Ready for harvest!", zh: "🌟 可以收获了！" }))}
              </span>
              {inOptimalZone && (
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                  +125% {tx({ vi: "Tốc độ (Vùng lý tưởng)", en: "Speed (Optimal Care)", zh: "速度（最佳区域）" })}
                </span>
              )}
            </div>

            {seasonalEval && (
              <div
                className={`mt-2 text-xs p-2.5 rounded-xl border flex items-center justify-between gap-2 ${
                  seasonalEval.isPeakSeason
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60'
                    : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/60'
                }`}
              >
                <span className="font-semibold">{tx({ vi: seasonalEval.statusLabelVi, en: seasonalEval.statusLabelEn, zh: seasonalEval.statusLabelZh })}</span>
                <span className="truncate text-stone-600 dark:text-stone-300">{tx({ vi: seasonalEval.regionalAdviceVi, en: seasonalEval.regionalAdviceEn, zh: seasonalEval.regionalAdviceZh })}</span>
              </div>
            )}
          </div>

          {/* 4 Chỉ Số Sinh Tồn (Vitals) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="bg-blue-50/60 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 p-2.5 rounded-xl">
              <div className="flex items-center justify-between mb-1">
                <span className="text-blue-800 dark:text-blue-300 font-medium flex items-center gap-1">
                  <Droplets className="w-3.5 h-3.5 text-blue-500" />
                  <span>{tx({ vi: "Độ ẩm", en: "Moisture", zh: "湿度" })}</span>
                </span>
                <span className="font-bold text-blue-900 dark:text-blue-200">{moisture}%</span>
              </div>
              <div className="w-full bg-blue-200/50 dark:bg-blue-900/50 h-1.5 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all ${getMoistureColor(moisture)}`} style={{ width: `${moisture}%` }} />
              </div>
            </div>

            <div className="bg-amber-50/60 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 p-2.5 rounded-xl">
              <div className="flex items-center justify-between mb-1">
                <span className="text-amber-800 dark:text-amber-300 font-medium flex items-center gap-1">
                  <Package className="w-3.5 h-3.5 text-amber-500" />
                  <span>{tx({ vi: "Dinh dưỡng", en: "Nutrients", zh: "养分" })}</span>
                </span>
                <span className="font-bold text-amber-900 dark:text-amber-200">{nutrients}%</span>
              </div>
              <div className="w-full bg-amber-200/50 dark:bg-amber-900/50 h-1.5 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all ${getNutrientColor(nutrients)}`} style={{ width: `${nutrients}%` }} />
              </div>
            </div>

            <div className="bg-yellow-50/60 dark:bg-yellow-950/20 border border-yellow-100 dark:border-yellow-900/30 p-2.5 rounded-xl">
              <div className="flex items-center justify-between mb-1">
                <span className="text-yellow-800 dark:text-yellow-300 font-medium flex items-center gap-1">
                  <Sun className="w-3.5 h-3.5 text-yellow-500" />
                  <span>{tx({ vi: "Ánh sáng", en: "Sunlight", zh: "光照" })}</span>
                </span>
                <span className="font-bold text-yellow-900 dark:text-yellow-200">{sunlight}%</span>
              </div>
              <div className="w-full bg-yellow-200/50 dark:bg-yellow-900/50 h-1.5 rounded-full overflow-hidden">
                <div className="bg-yellow-500 h-full rounded-full transition-all" style={{ width: `${sunlight}%` }} />
              </div>
            </div>

            <div className="bg-stone-100/60 dark:bg-stone-900/40 border border-stone-200 dark:border-stone-800 p-2.5 rounded-xl">
              <div className="flex items-center justify-between mb-1">
                <span className="text-stone-700 dark:text-stone-300 font-medium flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-stone-500" />
                  <span>{tx({ vi: "Đất chậu", en: "Soil", zh: "盆土" })}</span>
                </span>
                <span className="font-bold text-stone-900 dark:text-stone-200">{soil}%</span>
              </div>
              <div className="w-full bg-stone-200 dark:bg-stone-700 h-1.5 rounded-full overflow-hidden">
                <div className="bg-stone-500 h-full rounded-full transition-all" style={{ width: `${soil}%` }} />
              </div>
            </div>
          </div>

          {/* Thu Hoạch hoặc Đúc NFT */}
          {currentStage >= 5 && (
            <div className="space-y-2">
              {!livePlant.passport_token_id && currentExp >= targetExp && onMintNft && (
                <button
                  type="button"
                  onClick={() => onMintNft(livePlant)}
                  className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-stone-950 font-black text-xs sm:text-sm shadow-md transition flex items-center justify-center gap-2 transform active:scale-98 animate-pulse cursor-pointer"
                >
                  <Award className="w-4 h-4 text-stone-950" />
                  <span>{tx({ vi: "Đúc Hộ Chiếu NFT On-Chain Thật (Sepolia)", en: "Mint Living NFT Passport (Sepolia On-Chain)", zh: "铸造活体 NFT 护照 (Sepolia 链上)" })}</span>
                </button>
              )}

              {onHarvestCrop && (
                <button
                  type="button"
                  onClick={() => onHarvestCrop(livePlant)}
                  className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold text-xs sm:text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>🧺</span>
                  <span>{tx({ vi: "Thu Hoạch Vụ Mùa (+Hạt 🌱, +120 Tim & +1 Túi Phân)", en: "Harvest Crop (+Seeds, +120 Hearts & +1 Fertilizer)", zh: "收获作物 (+种子 🌱, +120 爱心 & +1 肥料)" })}</span>
                </button>
              )}
            </div>
          )}

          {/* 5 Nút Chăm Sóc Sinh Thái Tiêu Hao Vật Phẩm */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-forest-950 dark:text-cream-50 uppercase tracking-wider">
                {tx({ vi: "Bộ Công Cụ Chăm Sóc:", en: "Eco-Care Toolkit:", zh: "生态护理工具包：" })}
              </span>
              {onOpenShop && (
                <button
                  type="button"
                  onClick={onOpenShop}
                  className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 font-semibold cursor-pointer"
                >
                  <span>🛒 {tx({ vi: "Đổi thêm vật phẩm", en: "Refill supplies", zh: "补充物资" })}</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
              {/* Nút Tưới */}
              <button
                type="button"
                onClick={() => handleCareClick('water')}
                disabled={!waterCheck.canApply || (inventory.water || 0) <= 0}
                className={`py-2.5 px-1 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1 transition ${
                  waterCheck.canApply && (inventory.water || 0) > 0
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-xs active:scale-95 cursor-pointer'
                    : 'bg-stone-100 dark:bg-charcoal-800 text-stone-400 dark:text-stone-600 cursor-not-allowed border border-stone-200 dark:border-stone-800'
                }`}
                title={waterCheck.canApply ? (tx({ vi: "Tưới nước cho cây (-1)", en: "Water plant (-1)", zh: "给植物浇水 (-1)" })) : (tx({ vi: waterCheck.reason_vi || '', en: waterCheck.reason_en || '', zh: waterCheck.reason_zh || '' }))}
              >
                <div className="flex items-center gap-0.5">
                  <Droplets className="w-4 h-4" />
                  {!waterCheck.canApply && <Lock className="w-3 h-3 text-amber-500" />}
                </div>
                <span className="text-[11px]">{tx({ vi: "Tưới", en: "Water", zh: "浇水" })}</span>
                <span className="text-[10px] opacity-80">({inventory.water || 0})</span>
              </button>

              {/* Nút Bón Phân */}
              <button
                type="button"
                onClick={() => handleCareClick('fertilizer')}
                disabled={!fertCheck.canApply || (inventory.fertilizer || 0) <= 0}
                className={`py-2.5 px-1 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1 transition ${
                  fertCheck.canApply && (inventory.fertilizer || 0) > 0
                    ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-xs active:scale-95 cursor-pointer'
                    : 'bg-stone-100 dark:bg-charcoal-800 text-stone-400 dark:text-stone-600 cursor-not-allowed border border-stone-200 dark:border-stone-800'
                }`}
                title={fertCheck.canApply ? (tx({ vi: "Bón phân hữu cơ cho cây (-1)", en: "Fertilize plant (-1)", zh: "给植物施肥 (-1)" })) : (tx({ vi: fertCheck.reason_vi || '', en: fertCheck.reason_en || '', zh: fertCheck.reason_zh || '' }))}
              >
                <div className="flex items-center gap-0.5">
                  <Package className="w-4 h-4" />
                  {!fertCheck.canApply && <Lock className="w-3 h-3 text-amber-500" />}
                </div>
                <span className="text-[11px]">{tx({ vi: "Bón", en: "Feed", zh: "施肥" })}</span>
                <span className="text-[10px] opacity-80">({inventory.fertilizer || 0})</span>
              </button>

              {/* Nút Tắm Nắng */}
              <button
                type="button"
                onClick={() => handleCareClick('sunlight')}
                disabled={!sunCheck.canApply || (inventory.sunlight || 0) <= 0}
                className={`py-2.5 px-1 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1 transition ${
                  sunCheck.canApply && (inventory.sunlight || 0) > 0
                    ? 'bg-yellow-600 hover:bg-yellow-500 text-white shadow-xs active:scale-95 cursor-pointer'
                    : 'bg-stone-100 dark:bg-charcoal-800 text-stone-400 dark:text-stone-600 cursor-not-allowed border border-stone-200 dark:border-stone-800'
                }`}
                title={sunCheck.canApply ? (tx({ vi: "Tắm nắng ban mai (-1)", en: "Sunlight boost (-1)", zh: "补充晨光 (-1)" })) : (tx({ vi: sunCheck.reason_vi || '', en: sunCheck.reason_en || '', zh: sunCheck.reason_zh || '' }))}
              >
                <div className="flex items-center gap-0.5">
                  <Sun className="w-4 h-4" />
                  {!sunCheck.canApply && <Lock className="w-3 h-3 text-amber-500" />}
                </div>
                <span className="text-[11px]">{tx({ vi: "Nắng", en: "Sun", zh: "光照" })}</span>
                <span className="text-[10px] opacity-80">({inventory.sunlight || 0})</span>
              </button>

              {/* Nút Xới Đất */}
              <button
                type="button"
                onClick={() => handleCareClick('soil')}
                disabled={!soilCheck.canApply || (inventory.soil || 0) <= 0}
                className={`py-2.5 px-1 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1 transition ${
                  soilCheck.canApply && (inventory.soil || 0) > 0
                    ? 'bg-stone-700 hover:bg-stone-600 text-white shadow-xs active:scale-95 cursor-pointer'
                    : 'bg-stone-100 dark:bg-charcoal-800 text-stone-400 dark:text-stone-600 cursor-not-allowed border border-stone-200 dark:border-stone-800'
                }`}
                title={soilCheck.canApply ? (tx({ vi: "Xới đất chậu (-1)", en: "Aerated soil (-1)", zh: "疏松盆土 (-1)" })) : (tx({ vi: soilCheck.reason_vi || '', en: soilCheck.reason_en || '', zh: soilCheck.reason_zh || '' }))}
              >
                <div className="flex items-center gap-0.5">
                  <Layers className="w-4 h-4" />
                  {!soilCheck.canApply && <Lock className="w-3 h-3 text-amber-500" />}
                </div>
                <span className="text-[11px]">{tx({ vi: "Xới đất", en: "Soil", zh: "松土" })}</span>
                <span className="text-[10px] opacity-80">({inventory.soil || 0})</span>
              </button>

              {/* Nút Xịt Thảo Mộc */}
              <button
                type="button"
                onClick={() => handleCareClick('spray')}
                disabled={!sprayCheck.canApply || (inventory.spray || 0) <= 0}
                className={`py-2.5 px-1 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1 transition ${
                  sprayCheck.canApply && (inventory.spray || 0) > 0
                    ? 'bg-emerald-700 hover:bg-emerald-600 text-white shadow-xs active:scale-95 cursor-pointer'
                    : 'bg-stone-100 dark:bg-charcoal-800 text-stone-400 dark:text-stone-600 cursor-not-allowed border border-stone-200 dark:border-stone-800'
                }`}
                title={tx({ vi: "Xịt thảo mộc phòng trừ sâu bệnh (-1)", en: "Herbal garlic-neem spray (-1)", zh: "草本大蒜苦楝喷雾 (-1)" })}
              >
                <Sparkles className="w-4 h-4" />
                <span className="text-[11px]">{tx({ vi: "Xịt lá", en: "Spray", zh: "叶面喷洒" })}</span>
                <span className="text-[10px] opacity-80">({inventory.spray || 0})</span>
              </button>
            </div>
          </div>

          {/* Khối Tiện Ích: Nhật Ký, In Sách, So Sánh Giống & Kết Nối Hệ Sinh Thái */}
          <div className="pt-2 border-t border-forest-100 dark:border-forest-800 space-y-2.5">
            <span className="text-xs font-bold text-forest-950 dark:text-cream-50 uppercase tracking-wider block">
              {tx({ vi: "Nhật Ký & Kết Nối Hệ Sinh Thái:", en: "Plant Journal & Ecosystem:", zh: "植物日记与生态连接：" })}
            </span>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAddDiary(livePlant.id);
                }}
                className="py-2 px-2 rounded-xl bg-forest-50 dark:bg-charcoal-800 hover:bg-forest-100 dark:hover:bg-charcoal-700 text-forest-800 dark:text-forest-200 text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5 text-emerald-600" />
                <span>{tx({ vi: `Nhật ký (${diariesCount})`, en: `Diary (${diariesCount})`, zh: `日记（${diariesCount}）` })}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenPrintBook(livePlant.id);
                }}
                className="py-2 px-2 rounded-xl bg-forest-50 dark:bg-charcoal-800 hover:bg-forest-100 dark:hover:bg-charcoal-700 text-forest-800 dark:text-forest-200 text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-amber-600" />
                <span>{tx({ vi: "In kỷ yếu", en: "Photobook", zh: "相册" })}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onComparePlant(livePlant);
                }}
                className="py-2 px-2 rounded-xl bg-forest-50 dark:bg-charcoal-800 hover:bg-forest-100 dark:hover:bg-charcoal-700 text-forest-800 dark:text-forest-200 text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer"
              >
                <SplitSquareVertical className="w-3.5 h-3.5 text-blue-600" />
                <span>{tx({ vi: "So sánh", en: "Compare", zh: "比较" })}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Link
                to={`/bac-si-cay-trong?plant=${encodeURIComponent(livePlant.custom_name)}`}
                onClick={onClose}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 border ${
                  isStressed
                    ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 border-rose-300 dark:border-rose-700 hover:bg-rose-100'
                    : 'bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-cream-100 border-forest-100 dark:border-forest-700 hover:bg-forest-50'
                }`}
              >
                <Stethoscope className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                <span>{tx({ vi: "Khám tại Bác Sĩ Cây Trồng", en: "Diagnose on Plant Doctor", zh: "在植物医生处诊断" })}</span>
              </Link>

              <Link
                to={`/trao-doi-cay?plant=${encodeURIComponent(livePlant.custom_name)}`}
                onClick={onClose}
                className="py-2 px-3 rounded-xl bg-cream-50 dark:bg-charcoal-800 hover:bg-forest-50 dark:hover:bg-charcoal-700 text-forest-800 dark:text-cream-100 border border-forest-100 dark:border-forest-700 text-xs font-bold transition flex items-center justify-center gap-1.5"
              >
                <Repeat className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{tx({ vi: "Chia Sẻ Cành / Hạt Giống", en: "Share Cutting on Swap", zh: "在植物交换站分享枝条" })}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
