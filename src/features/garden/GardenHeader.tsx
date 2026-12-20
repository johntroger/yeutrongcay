import React from 'react';
import {
  Sprout,
  Plus,
  Camera,
  Printer,
  Bell,
  BellRing,
  Pencil,
  MapPin,
  Copy,
  ExternalLink,
  Layers,
  Calendar,
  Clock,
  BarChart3,
  Sparkles,
  Star,
  ShoppingBag,
  Gift,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  Droplets,
  Package,
  Sun,
  ShieldCheck,
  Sunrise
} from 'lucide-react';
import type {
  GardenCareItemType,
  UserGarden,
  UserProfile
} from '../../types/index.ts';
import type { RegionKey } from '../../data/seasonalCalendar.ts';
import type { DailyQuestsState } from '../../components/garden/DailyGardenQuestsHud.tsx';
import type { GardenAnalyticsResult } from '../../engines/garden/gardenStudioEngine.ts';
import type { GardenKarmaSummary, GardenTabId } from './types.ts';
import { BrandHeart } from '../../components/brand/BrandHeart.tsx';
import { tx } from '../../utils/localeUtils.ts';

interface GardenHeaderProps {
  activeTab: GardenTabId;
  onTabChange: (tab: GardenTabId) => void;
  garden: UserGarden | null;
  currentUser: UserProfile | null;
  userHandle: string;
  userDisplayName: string;
  userAvatarUrl: string;
  userBadge: string;
  publicProfileUrl: string;
  region: RegionKey;
  analytics: GardenAnalyticsResult;
  totalPendingTasks: number;
  totalGardenExp: number;
  karmaData: GardenKarmaSummary | null;
  inventory: Record<GardenCareItemType, number>;
  dailyQuests: DailyQuestsState;
  ecoPanelOpen: boolean;
  onToggleEcoPanel: () => void;
  reminderActive: boolean;
  galleryCount: number;
  isEn: boolean;
  onOpenAddPlant: () => void;
  onOpenAddDiary: () => void;
  onOpenGardenBook: () => void;
  onOpenEditGarden: () => void;
  onToggleReminder: () => void;
  onOpenShop: () => void;
  onClaimDailyDew: () => void;
  onClaimBonusReward: () => void;
  onCopyProfileUrl: () => void;
}

export const GardenHeader: React.FC<GardenHeaderProps> = ({
  activeTab,
  onTabChange,
  garden,
  currentUser,
  userHandle,
  userDisplayName,
  userAvatarUrl,
  userBadge,
  publicProfileUrl,
  region,
  analytics,
  totalPendingTasks,
  totalGardenExp,
  karmaData,
  inventory,
  dailyQuests,
  ecoPanelOpen,
  onToggleEcoPanel,
  reminderActive,
  galleryCount,
  isEn,
  onOpenAddPlant,
  onOpenAddDiary,
  onOpenGardenBook,
  onOpenEditGarden,
  onToggleReminder,
  onOpenShop,
  onClaimDailyDew,
  onClaimBonusReward,
  onCopyProfileUrl
}) => {
  const totalHearts = karmaData?.total_karma ?? 50;
  const completedQuests =
    (dailyQuests.dewClaimed ? 1 : 0) +
    (dailyQuests.waterCount >= 1 ? 1 : 0) +
    (dailyQuests.sunOrFertCount >= 1 ? 1 : 0);
  const allQuestsDone = completedQuests === 3;

  const regionLabel =
    region === 'north'
      ? tx({ vi: "Miền Bắc", en: "North", zh: "越南北部" })
      : region === 'central'
      ? tx({ vi: "Miền Trung", en: "Central", zh: "越南中部" })
      : tx({ vi: "Miền Nam", en: "South", zh: "越南南部" });

  const gardenTypeLabel =
    garden?.garden_type === 'rooftop'
      ? tx({ vi: "Sân thượng", en: "Rooftop Terrace", zh: "屋顶露台" })
      : garden?.garden_type === 'backyard'
      ? tx({ vi: "Sân vườn", en: "Courtyard", zh: "庭院" })
      : garden?.garden_type === 'indoor_window'
      ? tx({ vi: "Cửa sổ", en: "Indoor Window", zh: "室内窗台" })
      : tx({ vi: "Ban công chung cư", en: "Apartment Balcony", zh: "公寓阳台" });

  const healthTierLabel =
    analytics.healthTier === 'thriving'
      ? tx({ vi: "Xanh Tốt", en: "Thriving", zh: "长势繁茂" })
      : analytics.healthTier === 'stable'
      ? tx({ vi: "Ổn Định", en: "Stable", zh: "状态稳定" })
      : analytics.healthTier === 'needs_attention'
      ? tx({ vi: "Cần Chăm", en: "Needs Care", zh: "需要照料" })
      : tx({ vi: "Báo Động", en: "Critical", zh: "警报" });

  const healthTierBadgeClass =
    analytics.healthTier === 'thriving'
      ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
      : analytics.healthTier === 'stable'
      ? 'bg-teal-100 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 border-teal-200 dark:border-teal-800'
      : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800';

  const headingTitle = garden?.garden_name
    ? garden.garden_name
    : currentUser?.name
    ? isEn
      ? `${currentUser.name}'s Urban Garden`
      : `Vườn Của ${currentUser.name}`
    : tx({ vi: "Vườn Ban Công Của Tôi", en: "My Digital Balcony Garden", zh: "我的数字花园" });

  const tabs: Array<{
    id: GardenTabId;
    label: string;
    icon: React.ReactNode;
    badge?: number | string;
    badgeUrgent?: boolean;
  }> = [
    {
      id: 'plants',
      label: tx({ vi: "Cây Trong Vườn", en: "My Plants", zh: "我的植物" }),
      icon: <Layers className="w-3.5 h-3.5" />,
      badge: analytics.totalPlants
    },
    {
      id: 'tasks',
      label: tx({ vi: "Lịch Chăm & Nông Vụ", en: "Care & 3-Region Calendar", zh: "养护与农事历" }),
      icon: <Calendar className="w-3.5 h-3.5" />,
      badge: totalPendingTasks > 0 ? totalPendingTasks : undefined,
      badgeUrgent: totalPendingTasks > 0
    },
    {
      id: 'timeline',
      label: tx({ vi: "Nhật Ký Ảnh", en: "Photo Diary", zh: "照片日志" }),
      icon: <Clock className="w-3.5 h-3.5" />,
      badge: analytics.totalDiaries
    },
    {
      id: 'analytics',
      label: tx({ vi: "Sức Khỏe & Dự Báo", en: "Health, 7-Day & Backup", zh: "健康、7天与备份" }),
      icon: <BarChart3 className="w-3.5 h-3.5" />,
      badge: `${analytics.overallHealthIndex}%`
    },
    {
      id: 'nft_gallery',
      label: tx({ vi: "Hộ Chiếu NFT", en: "NFT Passports", zh: "植物护照 NFT" }),
      icon: <Sparkles className="w-3.5 h-3.5" />,
      badge: galleryCount > 0 ? galleryCount : undefined
    }
  ];

  return (
    <div className="space-y-4">
      {/* Verdant Clarity Hero Card */}
      <div className="rounded-3xl bg-gradient-to-br from-cream-50 via-forest-50/70 to-emerald-50/70 dark:from-charcoal-900 dark:via-charcoal-900 dark:to-emerald-950/30 border border-forest-100 dark:border-slate-800 p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-5">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-forest-900 dark:bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Sprout className="w-6 h-6" />
            </div>

            <div className="space-y-1.5 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-forest-950 dark:text-cream-50 tracking-tight">
                  {headingTitle}
                </h1>
                <button
                  type="button"
                  onClick={onOpenEditGarden}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/90 dark:bg-charcoal-800 hover:bg-emerald-50 dark:hover:bg-charcoal-700 text-forest-800 dark:text-cream-100 border border-forest-200 dark:border-slate-700 text-[11px] font-semibold transition cursor-pointer"
                  title={tx({ vi: "Chỉnh sửa hồ sơ vườn", en: "Edit garden profile", zh: "编辑花园档案" })}
                >
                  <Pencil className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  <span>{tx({ vi: "Sửa vườn", en: "Edit Garden", zh: "编辑花园" })}</span>
                </button>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-[11px] font-semibold border border-emerald-200 dark:border-emerald-800">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{tx({ vi: "Chuẩn Ảnh Sạch H7", en: "EXIF Strip H7", zh: "EXIF清洁 H7" })}</span>
                </span>
              </div>

              {currentUser && (
                <div className="flex items-center gap-2 flex-wrap">
                  <img
                    src={userAvatarUrl}
                    alt={userDisplayName}
                    className="w-5 h-5 rounded-full object-cover ring-2 ring-emerald-500/70"
                  />
                  <span className="text-xs font-bold text-forest-900 dark:text-cream-100">
                    {userDisplayName}
                  </span>
                  {userHandle && (
                    <span className="text-[11px] text-emerald-700 dark:text-emerald-300 font-mono font-semibold">
                      (@{userHandle})
                    </span>
                  )}
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
                    {userBadge}
                  </span>
                </div>
              )}

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
                {garden?.description ||
                  (tx({ vi: "Không gian quản lý vườn ban công & sân thượng: theo dõi sức khỏe từng chậu cây, dự báo chăm sóc 7 ngày, nông vụ 3 miền và nhật ký ảnh Before/After.", en: "A living urban sanctuary: track container vitals, 7-day care forecasts, 3-region seasonal cycles, and EXIF-clean Before/After photo milestones.", zh: "充满生机的都市绿洲：追踪容器生命体征、7天养护预测、农事季节周期，以及支持EXIF清洁的前后对比照片里程碑。" }))}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-0.5 text-xs text-forest-700 dark:text-slate-300">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{garden?.city || (tx({ vi: "TP. Hồ Chí Minh", en: "Ho Chi Minh City", zh: "胡志明市" }))}</span>
                </span>
                <span className="text-forest-300 dark:text-slate-600">•</span>
                <span>{gardenTypeLabel}</span>
                <span className="text-forest-300 dark:text-slate-600">•</span>
                <span className="font-semibold text-emerald-800 dark:text-emerald-300">{regionLabel}</span>
              </div>

              {currentUser?.email && userHandle && publicProfileUrl && (
                <div className="pt-1.5 flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-forest-600 dark:text-slate-400">
                    {tx({ vi: "Hồ sơ công khai:", en: "Public profile:", zh: "公开档案：" })}
                  </span>
                  <span className="font-mono font-bold text-forest-900 dark:text-amber-300 bg-white/90 dark:bg-charcoal-800 px-2.5 py-1 rounded-xl border border-forest-200 dark:border-slate-700 text-[11px] truncate max-w-[240px] sm:max-w-none">
                    {publicProfileUrl}
                  </span>
                  <button
                    type="button"
                    onClick={onCopyProfileUrl}
                    className="px-2.5 py-1 rounded-xl bg-amber-500 hover:bg-amber-400 text-forest-950 font-bold transition flex items-center gap-1 shadow-xs cursor-pointer text-[11px]"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{tx({ vi: "Sao chép", en: "Copy", zh: "复制" })}</span>
                  </button>
                  <a
                    href={`/${userHandle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded-xl bg-forest-900 hover:bg-forest-950 text-white font-bold transition flex items-center gap-1 shadow-xs text-[11px]"
                  >
                    <span>{tx({ vi: "Mở trang", en: "Open", zh: "打开页面" })}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenAddPlant}
              className="px-4 py-2.5 rounded-2xl bg-forest-900 hover:bg-forest-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-bold shadow-sm transition flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-emerald-300 dark:text-white" />
              <span>{tx({ vi: "Thêm Cây", en: "Add Plant", zh: "添加植物" })}</span>
            </button>

            <button
              type="button"
              onClick={onOpenAddDiary}
              className="px-3.5 py-2.5 rounded-2xl bg-white dark:bg-charcoal-800 hover:bg-forest-50 dark:hover:bg-slate-800 text-forest-900 dark:text-cream-100 text-xs font-bold border border-forest-100 dark:border-slate-700 transition flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Camera className="w-4 h-4 text-herbal-600 dark:text-emerald-400" />
              <span>{tx({ vi: "Nhật Ký Ảnh", en: "Log Photo", zh: "记录照片" })}</span>
            </button>

            <button
              type="button"
              onClick={onOpenGardenBook}
              className="px-3.5 py-2.5 rounded-2xl bg-white dark:bg-charcoal-800 hover:bg-forest-50 dark:hover:bg-slate-800 text-forest-900 dark:text-cream-100 text-xs font-bold border border-forest-100 dark:border-slate-700 transition flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Printer className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span className="hidden sm:inline">{tx({ vi: "Sổ Tay (PDF)", en: "Garden Book (PDF)", zh: "花园手册 (PDF)" })}</span>
              <span className="sm:hidden">PDF</span>
            </button>

            <button
              type="button"
              onClick={onToggleReminder}
              className={`px-3 py-2.5 rounded-2xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm border cursor-pointer ${
                reminderActive
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                  : 'bg-white dark:bg-charcoal-800 hover:bg-forest-50 dark:hover:bg-slate-800 text-forest-800 dark:text-slate-200 border-forest-100 dark:border-slate-700'
              }`}
              title={tx({ vi: "Bật/Tắt chuông nhắc lịch tưới cây", en: "Toggle daily care notifications", zh: "切换每日养护通知" })}
            >
              {reminderActive ? (
                <BellRing className="w-4 h-4 text-emerald-600 animate-pulse" />
              ) : (
                <Bell className="w-4 h-4 text-forest-500" />
              )}
              <span className="hidden md:inline">
                {reminderActive
                  ? tx({ vi: "Đang Nhắc", en: "Reminders On", zh: "开启提醒" })
                  : tx({ vi: "Nhắc Tưới", en: "Reminders", zh: "浇水提醒" })}
              </span>
            </button>
          </div>
        </div>

        {/* 4 Clean KPI Mini-Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mt-5 pt-4 border-t border-forest-100/80 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onTabChange('analytics')}
            className="text-left rounded-2xl bg-white/85 dark:bg-charcoal-800/80 hover:border-emerald-400 border border-forest-100 dark:border-slate-700 px-3.5 py-2.5 transition cursor-pointer"
          >
            <div className="flex items-center justify-between gap-1">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {tx({ vi: "Chỉ số sức khỏe vườn", en: "Garden Health Index", zh: "花园健康指数" })}
              </p>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${healthTierBadgeClass}`}>
                {healthTierLabel}
              </span>
            </div>
            <p className="text-lg sm:text-xl font-bold text-forest-950 dark:text-cream-50 mt-0.5">
              {analytics.overallHealthIndex}
              <span className="text-xs font-normal text-slate-500"> / 100</span>
            </p>
          </button>

          <button
            type="button"
            onClick={() => onTabChange('plants')}
            className="text-left rounded-2xl bg-white/85 dark:bg-charcoal-800/80 hover:border-emerald-400 border border-forest-100 dark:border-slate-700 px-3.5 py-2.5 transition cursor-pointer"
          >
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {tx({ vi: "Chậu cây đang trồng", en: "Plants in Garden", zh: "花园植物" })}
            </p>
            <p className="text-lg sm:text-xl font-bold text-forest-950 dark:text-cream-50 mt-0.5">
              {analytics.totalPlants}{' '}
              {analytics.matureCount > 0 && (
                <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                  · {analytics.matureCount} {tx({ vi: "chờ hái", en: "ready", zh: "待收获" })}
                </span>
              )}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onTabChange('tasks')}
            className="text-left rounded-2xl bg-white/85 dark:bg-charcoal-800/80 hover:border-emerald-400 border border-forest-100 dark:border-slate-700 px-3.5 py-2.5 transition cursor-pointer"
          >
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {tx({ vi: "Việc cần chăm hôm nay", en: "Care Tasks Due Today", zh: "今日待办" })}
            </p>
            <p
              className={`text-lg sm:text-xl font-bold mt-0.5 ${
                totalPendingTasks > 0
                  ? 'text-terracotta-600 dark:text-terracotta-400'
                  : 'text-emerald-700 dark:text-emerald-400'
              }`}
            >
              {totalPendingTasks > 0
                ? isEn ? `${totalPendingTasks} due` : `${totalPendingTasks} việc`
                : tx({ vi: "Đã xong", en: "All caught up", zh: "已全部完成" })}
            </p>
          </button>

          <div className="rounded-2xl bg-white/85 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 px-3.5 py-2.5">
            <div className="flex items-center justify-between gap-1">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                {karmaData?.badge.title || (tx({ vi: "Nhà Vườn Đô Thị", en: "Urban Gardener", zh: "都市园丁" }))}
              </p>
              <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 shrink-0">
                {karmaData ? (isEn ? `Tier ${karmaData.badge.tier}` : `Cấp ${karmaData.badge.tier}`) : ''}
              </span>
            </div>
            <div className="flex items-center gap-3 mt-0.5">
              <span className="text-base sm:text-lg font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1">
                <BrandHeart className="w-4 h-4" />
                {totalHearts.toLocaleString()}
              </span>
              <span className="text-base sm:text-lg font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                {totalGardenExp.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Collapsible Eco-Toolkit & Morning Quests Strip */}
      <div className="rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 bg-cream-50/70 dark:bg-charcoal-800/60">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-forest-950 dark:text-cream-50">
              <Sunrise className="w-4 h-4 text-amber-500" />
              <span>{tx({ vi: "Túi Đồ Sinh Thái & Nhiệm Vụ Ngày", en: "Eco-Toolkit & Daily Quests", zh: "生态工具包与每日任务" })}</span>
            </span>
            <span className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[10px] font-bold">
              {completedQuests}/3 {tx({ vi: "Nhiệm vụ", en: "Quests", zh: "任务" })}
            </span>
            {!dailyQuests.dewClaimed && (
              <button
                type="button"
                onClick={onClaimDailyDew}
                className="px-2.5 py-1 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold flex items-center gap-1 shadow-2xs cursor-pointer transition"
              >
                <Gift className="w-3 h-3" />
                <span>{tx({ vi: "Nhận Sương Sớm (+15 ❤️)", en: "Claim Dew (+15 ❤️)", zh: "领取晨露 (+15 ❤️)" })}</span>
              </button>
            )}
            {allQuestsDone && !dailyQuests.bonusClaimed && (
              <button
                type="button"
                onClick={onClaimBonusReward}
                className="px-2.5 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center gap-1 shadow-2xs cursor-pointer animate-pulse"
              >
                <Package className="w-3 h-3" />
                <span>{tx({ vi: "Nhận Thưởng (+1 Túi Phân)", en: "Claim Bonus (+1 Compost)", zh: "领取奖励 (+1 堆肥)" })}</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenShop}
              className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-forest-950 font-bold text-xs flex items-center gap-1.5 shadow-2xs cursor-pointer transition"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{tx({ vi: "Cửa Hàng Đổi Tim", en: "Eco Shop", zh: "爱心商店" })}</span>
            </button>
            <button
              type="button"
              onClick={onToggleEcoPanel}
              className="p-1.5 rounded-xl border border-forest-200 dark:border-slate-700 text-forest-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-charcoal-700 cursor-pointer transition"
              aria-expanded={ecoPanelOpen}
              title={ecoPanelOpen ? (tx({ vi: "Thu gọn túi đồ", en: "Collapse toolkit", zh: "收起工具包" })) : (tx({ vi: "Mở túi đồ", en: "Expand toolkit", zh: "展开工具包" }))}
            >
              {ecoPanelOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {ecoPanelOpen && (
          <div className="p-4 pt-3 border-t border-forest-100 dark:border-slate-800 space-y-3">
            {/* Inventory Pills */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-xs">
              <div className="flex items-center justify-between px-2.5 py-2 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/40">
                <span className="flex items-center gap-1.5 text-blue-900 dark:text-blue-200 font-semibold">
                  <Droplets className="w-3.5 h-3.5 text-blue-500" />
                  <span>{tx({ vi: "Nước", en: "Water", zh: "水" })}</span>
                </span>
                <span className="font-bold text-blue-950 dark:text-blue-100">{inventory.water || 0}</span>
              </div>

              <div className="flex items-center justify-between px-2.5 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900/40">
                <span className="flex items-center gap-1.5 text-amber-900 dark:text-amber-200 font-semibold">
                  <Package className="w-3.5 h-3.5 text-amber-500" />
                  <span>{tx({ vi: "Phân", en: "Compost", zh: "堆肥" })}</span>
                </span>
                <span className="font-bold text-amber-950 dark:text-amber-100">{inventory.fertilizer || 0}</span>
              </div>

              <div className="flex items-center justify-between px-2.5 py-2 rounded-xl bg-stone-100/80 dark:bg-stone-800/70 border border-stone-200 dark:border-stone-700">
                <span className="flex items-center gap-1.5 text-stone-800 dark:text-stone-200 font-semibold">
                  <Layers className="w-3.5 h-3.5 text-stone-500" />
                  <span>{tx({ vi: "Đất", en: "Soil", zh: "土壤" })}</span>
                </span>
                <span className="font-bold text-stone-950 dark:text-stone-100">{inventory.soil || 0}</span>
              </div>

              <div className="flex items-center justify-between px-2.5 py-2 rounded-xl bg-yellow-50/80 dark:bg-yellow-950/30 border border-yellow-200/70 dark:border-yellow-900/40">
                <span className="flex items-center gap-1.5 text-yellow-900 dark:text-yellow-200 font-semibold">
                  <Sun className="w-3.5 h-3.5 text-yellow-500" />
                  <span>{tx({ vi: "Nắng", en: "Sun", zh: "光照" })}</span>
                </span>
                <span className="font-bold text-yellow-950 dark:text-yellow-100">{inventory.sunlight || 0}</span>
              </div>

              <div className="flex items-center justify-between px-2.5 py-2 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/40">
                <span className="flex items-center gap-1.5 text-emerald-900 dark:text-emerald-200 font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{tx({ vi: "Xịt lá", en: "Spray", zh: "叶面喷洒" })}</span>
                </span>
                <span className="font-bold text-emerald-950 dark:text-emerald-100">{inventory.spray || 0}</span>
              </div>

              <div className="flex items-center justify-between px-2.5 py-2 rounded-xl bg-lime-50/80 dark:bg-lime-950/30 border border-lime-200/70 dark:border-lime-900/40">
                <span className="flex items-center gap-1.5 text-lime-900 dark:text-lime-200 font-semibold">
                  <Sprout className="w-3.5 h-3.5 text-lime-600" />
                  <span>{tx({ vi: "Hạt", en: "Seeds", zh: "种子" })}</span>
                </span>
                <span className="font-bold text-lime-950 dark:text-lime-100">{inventory.seeds || 0}</span>
              </div>
            </div>

            {/* Compact 3 Daily Quests Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <button
                type="button"
                onClick={!dailyQuests.dewClaimed ? onClaimDailyDew : undefined}
                disabled={dailyQuests.dewClaimed}
                className={`p-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition ${
                  dailyQuests.dewClaimed
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-200'
                    : 'bg-cream-50 dark:bg-charcoal-800 border-amber-300 dark:border-amber-700 hover:bg-amber-50 cursor-pointer text-forest-900 dark:text-cream-100'
                }`}
              >
                <span className="truncate font-semibold">
                  {tx({ vi: "1. Nhận Sương Mai (+15 ❤️)", en: "1. Claim Morning Dew (+15 ❤️)", zh: "1. 领取晨露 (+15 ❤️)" })}
                </span>
                {dailyQuests.dewClaimed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-amber-500 shrink-0" />
                )}
              </button>

              <div
                className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 ${
                  dailyQuests.waterCount >= 1
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-200'
                    : 'bg-cream-50/50 dark:bg-charcoal-800 border-forest-100 dark:border-slate-700 text-forest-800 dark:text-slate-200'
                }`}
              >
                <span className="truncate font-semibold">
                  {isEn ? `2. Water 1 Plant (${Math.min(1, dailyQuests.waterCount)}/1)` : `2. Tưới 1 Chậu (${Math.min(1, dailyQuests.waterCount)}/1)`}
                </span>
                {dailyQuests.waterCount >= 1 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-stone-300 dark:text-stone-600 shrink-0" />
                )}
              </div>

              <div
                className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 ${
                  dailyQuests.sunOrFertCount >= 1
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-200'
                    : 'bg-cream-50/50 dark:bg-charcoal-800 border-forest-100 dark:border-slate-700 text-forest-800 dark:text-slate-200'
                }`}
              >
                <span className="truncate font-semibold">
                  {isEn
                    ? `3. Feed or Sun (${Math.min(1, dailyQuests.sunOrFertCount)}/1)`
                    : `3. Bón hoặc Tắm Nắng (${Math.min(1, dailyQuests.sunOrFertCount)}/1)`}
                </span>
                {dailyQuests.sunOrFertCount >= 1 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-stone-300 dark:text-stone-600 shrink-0" />
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Horizontal Tab Strip */}
      <div
        role="tablist"
        aria-label={tx({ vi: "Các khu vực Vườn Số", en: "Digital Garden Studio sections", zh: "数字花园工作区" })}
        className="flex items-center gap-2 border-b border-forest-100 dark:border-slate-800 pb-3 overflow-x-auto"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.id)}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-forest-900 dark:bg-emerald-600 text-white shadow-xs'
                  : 'bg-white dark:bg-charcoal-800 text-forest-800 dark:text-slate-200 hover:bg-forest-50 dark:hover:bg-slate-700 border border-forest-100 dark:border-slate-700'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    tab.badgeUrgent
                      ? 'bg-terracotta-500 text-white'
                      : isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-forest-100 dark:bg-charcoal-700 text-forest-800 dark:text-slate-200'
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
  );
};
