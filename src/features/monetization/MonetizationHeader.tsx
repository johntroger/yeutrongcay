import React from 'react';
import {
  Sprout,
  Compass,
  Calculator,
  Wrench,
  BookOpen,
  Layers,
  ShieldCheck,
  SlidersHorizontal
} from 'lucide-react';
import type { MonetizationHubTabId } from './types.ts';
import { tx } from '../../utils/localeUtils.ts';

interface MonetizationHeaderProps {
  activeTab: MonetizationHubTabId;
  onTabChange: (tab: MonetizationHubTabId) => void;
  totalArticles: number;
  savedScenariosCount: number;
  isEn: boolean;
}

export const MonetizationHeader: React.FC<MonetizationHeaderProps> = ({
  activeTab,
  onTabChange,
  totalArticles,
  savedScenariosCount,
  isEn: _isEn
}) => {
  const tabs: Array<{
    id: MonetizationHubTabId;
    label: string;
    icon: React.ReactNode;
    badge?: number | string;
  }> = [
    {
      id: 'overview',
      label: tx({ vi: "Tổng Quan & 6 Chuyên Mục", en: "Overview & 6 Silos", zh: "概览与 6 大专区" }),
      icon: <Layers className="w-3.5 h-3.5" />,
      badge: 6
    },
    {
      id: 'matcher',
      label: tx({ vi: "Gợi Ý Theo Ban Công", en: "Balcony Matcher", zh: "阳台匹配器" }),
      icon: <Compass className="w-3.5 h-3.5" />
    },
    {
      id: 'simulator',
      label: tx({ vi: "Mô Phỏng Chi Phí & Hòa Vốn", en: "Cost & Break-Even Simulator", zh: "成本与盈亏平衡模拟器" }),
      icon: <Calculator className="w-3.5 h-3.5" />,
      badge: savedScenariosCount > 0 ? savedScenariosCount : undefined
    },
    {
      id: 'tools',
      label: tx({ vi: "Phòng Công Cụ Tương Tác", en: "Interactive Tools Lab", zh: "互动工具实验室" }),
      icon: <Wrench className="w-3.5 h-3.5" />,
      badge: 6
    },
    {
      id: 'library',
      label: tx({ vi: "Thư Viện Cẩm Nang", en: "Guides Library", zh: "指南图书馆" }),
      icon: <BookOpen className="w-3.5 h-3.5" />,
      badge: totalArticles > 0 ? totalArticles : 144
    }
  ];

  return (
    <div className="mb-6 space-y-4">
      {/* Verdant Clarity Hero Card */}
      <div className="rounded-3xl bg-gradient-to-br from-cream-50 via-forest-50/70 to-emerald-50/70 dark:from-charcoal-900 dark:via-charcoal-900 dark:to-emerald-950/30 border border-forest-100 dark:border-slate-800 p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-forest-900 dark:bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Sprout className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-forest-950 dark:text-cream-50 tracking-tight">
                  {tx({ vi: "Kinh Tế Xanh & Nông Nghiệp Đô Thị Tuần Hoàn", en: "Urban Green Economy & Circular Agriculture Studio", zh: "城市绿色经济与循环农业工作室" })}
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-[11px] font-semibold border border-emerald-200 dark:border-emerald-800">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>
                    {tx({ vi: "Giả Định Minh Bạch · 0% Affiliate", en: "Explicit Assumptions · 0% Affiliate", zh: "明确假设 · 0% 推广佣金" })}
                  </span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
                {tx({ vi: "Cổng kết nối 6 chuyên mục độc lập, 30 chủ đề thực hành, 144+ bài hướng dẫn có nguồn dẫn rõ ràng cùng 6 công cụ tính toán thuật toán giúp bạn thử nghiệm mô hình vườn đô thị an toàn.", en: "Match your balcony light and weekly hours to 6 independent ecological silos, simulate pilot batch costs with spoilage buffers, and access 144+ source-backed field guides.", zh: "将您的阳台光照和每周时间与 6 个独立生态专区相匹配，模拟包含损耗缓冲的试点批次成本，并获取 144+ 份有据可查的实地指南。" })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <button
              type="button"
              onClick={() => onTabChange('matcher')}
              className="px-4 py-2.5 rounded-2xl bg-forest-900 hover:bg-forest-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm transition"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-300 dark:text-white" />
              <span>{tx({ vi: "Tìm Mô Hình Hợp Ban Công", en: "Match My Balcony", zh: "匹配我的阳台" })}</span>
            </button>

            <button
              type="button"
              onClick={() => onTabChange('simulator')}
              className="px-4 py-2.5 rounded-2xl bg-white dark:bg-charcoal-800 hover:bg-forest-50 dark:hover:bg-slate-800 text-forest-900 dark:text-cream-100 border border-forest-100 dark:border-slate-700 font-semibold text-xs flex items-center gap-1.5 shadow-sm transition"
            >
              <Calculator className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
              <span>{tx({ vi: "Mô Phỏng Chi Phí", en: "Cost Simulator", zh: "成本模拟器" })}</span>
            </button>
          </div>
        </div>

        {/* 4 Live KPI Mini-Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mt-5 pt-4 border-t border-forest-100/80 dark:border-slate-800">
          <div className="rounded-2xl bg-white/85 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {tx({ vi: "Chuyên mục độc lập", en: "Independent Silos", zh: "独立专区" })}
            </p>
            <p className="text-lg sm:text-xl font-bold text-forest-950 dark:text-cream-50">
              6 <span className="text-xs font-normal text-slate-500">/ 30 {tx({ vi: "chủ đề", en: "topics", zh: "主题" })}</span>
            </p>
          </div>

          <div className="rounded-2xl bg-white/85 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {tx({ vi: "Cẩm nang đã xuất bản", en: "Published Field Guides", zh: "已发布实地指南" })}
            </p>
            <p className="text-lg sm:text-xl font-bold text-herbal-700 dark:text-emerald-400">
              {totalArticles > 0 ? totalArticles : 144}
            </p>
          </div>

          <div className="rounded-2xl bg-white/85 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {tx({ vi: "Công cụ tính toán", en: "Interactive Calculators", zh: "互动计算器" })}
            </p>
            <p className="text-lg sm:text-xl font-bold text-forest-900 dark:text-cream-100">
              6 <span className="text-xs font-normal text-slate-500">{tx({ vi: "bộ máy", en: "engines", zh: "引擎" })}</span>
            </p>
          </div>

          <div className="rounded-2xl bg-white/85 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {tx({ vi: "Kịch bản đã lưu", en: "Saved Pilot Scenarios", zh: "已保存的试点方案" })}
            </p>
            <p className="text-lg sm:text-xl font-bold text-terracotta-600 dark:text-terracotta-400">
              {savedScenariosCount}
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal Tab Strip */}
      <div
        role="tablist"
        aria-label={tx({ vi: "Các mục Kinh tế xanh", en: "Green Economy Studio Tabs", zh: "绿色经济工作室标签页" })}
        className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none"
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
              className={`shrink-0 px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 border transition ${
                isActive
                  ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-950 dark:border-emerald-500 shadow-sm'
                  : 'bg-white dark:bg-charcoal-900 text-forest-800 dark:text-slate-300 border-forest-100 dark:border-slate-800 hover:bg-forest-50 dark:hover:bg-slate-800'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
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
