import React from 'react';
import { Link } from 'react-router-dom';
import {
  Stethoscope,
  Sparkles,
  BookOpen,
  ClipboardList,
  MessageSquare,
  Key,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import type { UserAIConfig } from '../../services/userAIService.ts';
import { tx } from '../../utils/localeUtils.ts';

export type ClinicTabId = 'studio' | 'encyclopedia' | 'history' | 'community';

export const CLINIC_TAB_PATHS: Record<ClinicTabId, string> = {
  studio: '/bac-si-cay-trong/phong-kham-ai',
  encyclopedia: '/bac-si-cay-trong/kho-benh-pha-che',
  history: '/bac-si-cay-trong/so-kham-benh',
  community: '/bac-si-cay-trong/hoi-quan-nha-vuon',
};

export interface ClinicHeaderProps {
  activeTab: ClinicTabId;
  onTabChange: (tab: ClinicTabId) => void;
  userAIConfig: UserAIConfig;
  onOpenKeyModal: () => void;
  historyCount: number;
  communityCount: number;
  diseaseCount: number;
  isEn: boolean;
}

export const ClinicHeader: React.FC<ClinicHeaderProps> = ({
  activeTab,
  onTabChange,
  userAIConfig,
  onOpenKeyModal,
  historyCount,
  communityCount,
  diseaseCount,
  isEn,
}) => {
  const isByokActive = userAIConfig.provider !== 'offline' && Boolean(userAIConfig.apiKey);

  const tabs: Array<{
    id: ClinicTabId;
    to: string;
    label: string;
    icon: React.ReactNode;
    badge?: number | string;
  }> = [
    {
      id: 'studio',
      to: CLINIC_TAB_PATHS.studio,
      label: tx({ vi: "Phòng Khám AI", en: "AI Clinic Studio", zh: "AI 诊所工作室" }),
      icon: <Sparkles className="w-3.5 h-3.5" />,
    },
    {
      id: 'encyclopedia',
      to: CLINIC_TAB_PATHS.encyclopedia,
      label: tx({ vi: "Kho Bệnh & Pha Chế", en: "Atlas & H15 Mixer", zh: "图集与 H15 调配" }),
      icon: <BookOpen className="w-3.5 h-3.5" />,
      badge: diseaseCount,
    },
    {
      id: 'history',
      to: CLINIC_TAB_PATHS.history,
      label: tx({ vi: "Sổ Khám Bệnh", en: "Health Log", zh: "健康日志" }),
      icon: <ClipboardList className="w-3.5 h-3.5" />,
      badge: historyCount > 0 ? historyCount : undefined,
    },
    {
      id: 'community',
      to: CLINIC_TAB_PATHS.community,
      label: tx({ vi: "Hội Quán Nhà Vườn", en: "Community Club", zh: "园艺俱乐部" }),
      icon: <MessageSquare className="w-3.5 h-3.5" />,
      badge: communityCount,
    },
  ];

  const activeHeading =
    activeTab === 'encyclopedia'
      ? tx({ vi: "Kho Bệnh & Pha Chế Hữu Cơ H15", en: "Disease Atlas & H15 Remedy Mixer", zh: "病害图谱与 H15 有机配方" })
      : activeTab === 'history'
      ? tx({ vi: "Sổ Khám Bệnh & Theo Dõi 14 Ngày", en: "Plant Health & Recovery Log", zh: "植物健康与康复日志" })
      : activeTab === 'community'
      ? tx({ vi: "Hội Quán Nhà Vườn & Ca Bệnh Thực Tế", en: "Community Gardeners Clinic Club", zh: "社区园艺诊所俱乐部" })
      : tx({ vi: "Bác Sĩ Cây Trồng Đô Thị", en: "Urban Plant Doctor Clinic", zh: "城市植物医生诊所" });

  return (
    <div className="mb-5 space-y-4">
      {/* Verdant Clarity Clinical Header */}
      <div className="rounded-3xl bg-gradient-to-br from-cream-50 via-forest-50/70 to-emerald-50/70 dark:from-charcoal-900 dark:via-charcoal-900 dark:to-emerald-950/30 border border-forest-100 dark:border-slate-800 p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-forest-900 dark:bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-forest-950 dark:text-cream-50 tracking-tight">
                  {activeHeading}
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-[11px] font-semibold border border-emerald-200 dark:border-emerald-800">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{tx({ vi: "Chuẩn Sinh Học H15", en: "100% H15 Organic", zh: "100% H15 有机" })}</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
                {isEn
                  ? `Instant free diagnosis across ${diseaseCount} urban plant disorders, optional multi-photo Vision AI (Gemini 2.5), H15 dosage calculator, and 14-day recovery tracking.`
                  : `Chẩn đoán miễn phí ngay lập tức ${diseaseCount} bệnh cây ban công phổ biến, hỗ trợ AI Thị Giác đa góc (Gemini 2.5), máy tính pha chế phẩm hữu cơ H15 và Sổ theo dõi 14 ngày.`}
              </p>
            </div>
          </div>

          {/* Engine Status & Key Pill */}
          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <div className="px-3 py-1.5 rounded-2xl bg-white/90 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 text-[11px] text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
              <span className="font-medium">
                {isByokActive
                  ? userAIConfig.provider === 'gemini'
                    ? `Gemini (${userAIConfig.model || '2.5-flash'})`
                    : `OpenAI (${userAIConfig.model || 'gpt-4o-mini'})`
                  : isEn
                  ? `Built-in ${diseaseCount}-Disorder Engine`
                  : `Động cơ ${diseaseCount} bệnh (Miễn phí)`}
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenKeyModal}
              className={`px-3.5 py-1.5 rounded-2xl border text-xs font-semibold flex items-center gap-1.5 transition shadow-sm ${
                isByokActive
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-950/80'
                  : 'bg-white dark:bg-charcoal-800 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-slate-800'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              <span>
                {isByokActive
                  ? tx({ vi: "Đã Gắn Key AI", en: "AI Key Connected", zh: "AI 密钥已连接" })
                  : tx({ vi: "Gắn Key AI Soi Ảnh (Tùy chọn)", en: "Connect Vision AI (Optional)", zh: "连接 Vision AI (可选)" })}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 4-Tab Navigation Strip (Real SEO Links) */}
      <nav aria-label={tx({ vi: "Các mục Bác Sĩ Cây Trồng", en: "Plant Doctor sections", zh: "植物医生栏目" })} className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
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
