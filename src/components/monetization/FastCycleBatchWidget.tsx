import React, { useState, useMemo } from 'react';
import { Calendar, Sparkles, Clock, Coins, Package } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.tsx';
import {
  planFastCycleBatch,
  FAST_CROPS,
  FastCropKey,
  BatchPlannerResult
} from '../../engines/monetization/FastCycleBatchEngine.ts';
import { tx } from '../../utils/localeUtils.ts';

export const FastCycleBatchWidget: React.FC = () => {
  const { isEn } = useLanguage();

  const [selectedCrop, setSelectedCrop] = useState<FastCropKey>('broccoli_sulforaphane');
  const [trayCount, setTrayCount] = useState<number>(8);

  const plan: BatchPlannerResult = useMemo(() => {
    return planFastCycleBatch({
      cropKey: selectedCrop,
      totalTraysActive: trayCount,
    });
  }, [selectedCrop, trayCount]);

  return (
    <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-6 sm:p-8 border border-forest-100 dark:border-forest-800 shadow-sm transition-all">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-forest-50 dark:border-forest-800/80">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-herbal-50 dark:bg-herbal-950/60 text-herbal-700 dark:text-herbal-300 text-xs font-semibold mb-2 border border-herbal-200 dark:border-herbal-800">
            <Calendar className="w-3.5 h-3.5" />
            <span>{tx({ vi: "Bộ Lập Lịch Canh Tác Cuốn Chiếu 7 Ngày", en: "Fast-Cycle Batch Planner", zh: "7天微菜快速排期工具" })}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-forest-950 dark:text-cream-50">
            {tx({ vi: "Ma Trận Xoay Vòng Khay Mầm & Nấm Thu Hoạch Hàng Ngày", en: "Microgreens & Fungi Rolling Harvest Matrix", zh: "微菜与食用菌循环采收矩阵" })}
          </h3>
          <p className="text-xs sm:text-sm text-charcoal-700 dark:text-forest-200 mt-1">
            {tx({ vi: "Tính toán lịch gieo cuốn chiếu để ngày nào cũng có 1 khay rau mầm hoặc nấm tươi thu hoạch liên tục.", en: "Calculate daily rolling harvest schedules and turnaround economics for urban micro-farming.", zh: "计算滚动种植计划，确保每天都有新鲜微菜或食用菌可收。" })}
          </p>
        </div>
      </div>

      <div className="py-6 border-b border-forest-50 dark:border-forest-800 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {(Object.keys(FAST_CROPS) as FastCropKey[]).map((key) => {
            const crop = FAST_CROPS[key];
            const isSelected = selectedCrop === key;
            return (
              <button
                key={key}
                onClick={() => setSelectedCrop(key)}
                className={`p-3 rounded-2xl border text-left transition flex flex-col justify-between ${
                  isSelected
                    ? 'bg-herbal-50/80 dark:bg-herbal-950/60 border-herbal-500 shadow-sm'
                    : 'bg-cream-50/50 dark:bg-charcoal-800/50 border-forest-100 dark:border-forest-800 hover:bg-forest-50/50'
                }`}
              >
                <div>
                  <span className="text-xs font-bold text-forest-950 dark:text-cream-50 block mb-1">
                    {isEn ? crop.nameEn : crop.nameVi}
                  </span>
                  <span className="text-[11px] text-charcoal-600 dark:text-forest-300 font-mono">
                    {tx({ vi: `Chu kỳ: ${crop.totalCycleDays} ngày`, en: `Cycle: ${crop.totalCycleDays} days`, zh: `周期：${crop.totalCycleDays} 天` })}
                  </span>
                </div>
                {isSelected && (
                  <span className="inline-block mt-2 w-2 h-2 rounded-full bg-herbal-600 self-end"></span>
                )}
              </button>
            );
          })}
        </div>

        <div className="p-4 rounded-2xl bg-cream-50/50 dark:bg-charcoal-800/50 border border-forest-100 dark:border-forest-800">
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs sm:text-sm font-bold text-forest-900 dark:text-cream-100 flex items-center gap-1.5">
              <Package className="w-4 h-4 text-herbal-600" />
              <span>{tx({ vi: "Tổng Số Khay Gieo / Bịch Phôi Hoạt Động:", en: "Total Active Planter Trays / Fungi Bags:", zh: "活跃种植盘/菌包总数：" })}</span>
            </label>
            <span className="text-xs font-bold font-mono text-herbal-700 dark:text-herbal-300 bg-herbal-50 dark:bg-herbal-950/60 px-2.5 py-0.5 rounded-md border border-herbal-200 dark:border-herbal-800">
              {trayCount} {tx({ vi: "khay", en: "trays", zh: "盘" })}
            </span>
          </div>
          <input
            type="range"
            min="4"
            max="24"
            step="1"
            value={trayCount}
            onChange={(e) => setTrayCount(Number(e.target.value))}
            className="w-full accent-herbal-600 h-2 bg-cream-200 dark:bg-charcoal-700 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-charcoal-500 mt-1">
            <span>{tx({ vi: "4 khay (Gia đình nhỏ)", en: "4 trays (Small household)", zh: "4 盘（小家庭）" })}</span>
            <span>{tx({ vi: "8 khay (Chuẩn cuốn chiếu hàng ngày)", en: "8 trays (Daily rolling standard)", zh: "8 盘（每日轮作标准）" })}</span>
            <span>{tx({ vi: "24 khay (Bán buôn mini)", en: "24 trays (Mini micro-farm)", zh: "24 盘（微型农场）" })}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
        <div className="lg:col-span-7 space-y-3">
          <h4 className="font-serif font-bold text-base text-forest-950 dark:text-cream-50 flex items-center gap-2">
            <Clock className="w-4 h-4 text-herbal-600" />
            <span>{tx({ vi: `Tiến Trình Gieo Trồng Cuốn Chiếu (${plan.cycleLengthDays} Ngày)`, en: `Rolling Sowing Timeline (${plan.cycleLengthDays} Days)`, zh: `滚动播种时间表（${plan.cycleLengthDays} 天）` })}</span>
          </h4>

          <div className="space-y-2">
            {plan.trayRotationSchedule.map((item, idx) => {
              const phaseBadge = {
                soak_seed: 'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300',
                blackout_dome: 'bg-charcoal-200 text-charcoal-800 dark:bg-charcoal-700 dark:text-cream-100',
                grow_light: 'bg-herbal-100 text-herbal-800 dark:bg-herbal-900/60 dark:text-herbal-300',
                harvest_day: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300',
              }[item.phase];

              return (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-cream-50/50 dark:bg-charcoal-800/40 border border-forest-50 dark:border-forest-800 flex items-start gap-3"
                >
                  <span className="w-16 text-center shrink-0 font-mono text-xs font-bold text-forest-900 dark:text-cream-50 bg-white dark:bg-charcoal-700 py-1 rounded-lg border border-forest-100 dark:border-forest-800">
                    {tx({ vi: `Ngày ${item.dayIndex}`, en: `Day ${item.dayIndex}`, zh: `第 ${item.dayIndex} 天` })}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${phaseBadge}`}>
                        {isEn ? item.phaseTitleEn : item.phaseTitleVi}
                      </span>
                    </div>
                    <p className="text-xs text-charcoal-700 dark:text-forest-200 leading-relaxed">
                      {isEn ? item.actionInstructionEn : item.actionInstructionVi}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 rounded-2xl bg-herbal-50/60 dark:bg-herbal-950/40 border border-herbal-200 dark:border-herbal-800">
            <span className="text-xs font-bold uppercase tracking-wider text-herbal-800 dark:text-herbal-300 block mb-1">
              {tx({ vi: "Sản Lượng Thu Hoạch Trung Bình", en: "Average Daily Harvest", zh: "日均采收产量" })}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-herbal-950 dark:text-herbal-100">
                {plan.dailyHarvestGramsAverage} g
              </span>
              <span className="text-xs font-semibold text-charcoal-600 dark:text-forest-300">{tx({ vi: "/ mỗi ngày liên tục", en: "/ day continuous", zh: "/ 每日持续" })}</span>
            </div>
            <p className="text-xs text-charcoal-700 dark:text-forest-200 mt-2 leading-relaxed">
              {tx({
                vi: `Tương đương ~${plan.monthlyHarvestYieldKg} kg rau mầm hữu cơ mỗi tháng. Đủ rau ăn cho cả gia đình và bán dư 15-20 hộp cho hàng xóm.`,
                en: `Roughly ~${plan.monthlyHarvestYieldKg} kg of fresh microgreens per month — enough for family meals plus small surplus packs (hypothetical estimate).`,
                zh: `约相当于每月 ${plan.monthlyHarvestYieldKg} 公斤有机微菜，可供家庭日常食用并富余少量分享或试销（假设估算值）。`,
              })}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-charcoal-800 border border-forest-100 dark:border-forest-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-forest-900 dark:text-cream-100 uppercase flex items-center gap-1.5">
                <Coins className="w-3.5 h-3.5 text-amber-600" />
                <span>{tx({ vi: "Hiệu Quả Kinh Tế / Tháng", en: "Monthly Economics (Estimate)", zh: "月度经济估算" })}</span>
              </span>
              <span className="text-xs font-bold font-mono text-herbal-700 dark:text-herbal-400 bg-herbal-50 dark:bg-herbal-950/60 px-2 py-0.5 rounded-md border border-herbal-200">
                ROI: +{plan.financialEconomicsMonthly.roiPercent}%
              </span>
            </div>

            <div className="text-xs space-y-1.5 text-charcoal-700 dark:text-forest-200 border-t border-forest-50 dark:border-forest-700 pt-2 font-mono">
              <div className="flex justify-between">
                <span className="text-charcoal-500 font-sans">{tx({ vi: "Chi phí hạt & thảm xơ dừa:", en: "Seed & grow mat cost:", zh: "种子与椰糠垫成本：" })}</span>
                <span>{plan.financialEconomicsMonthly.seedAndMediumCostVnd.toLocaleString('vi-VN')} VND</span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-500 font-sans">{tx({ vi: "Tiền điện đèn LED quang hợp:", en: "LED lighting & water:", zh: "LED 补光与水电：" })}</span>
                <span>{plan.financialEconomicsMonthly.electricityWaterCostVnd.toLocaleString('vi-VN')} VND</span>
              </div>
              <div className="flex justify-between font-bold text-forest-950 dark:text-cream-50 border-t border-forest-50 dark:border-forest-700 pt-1">
                <span className="font-sans">{tx({ vi: "Lợi Nhuận Ròng Thu Về:", en: "Est. Monthly Net:", zh: "估算月度净收益：" })}</span>
                <span className="text-herbal-600 text-sm">+{plan.financialEconomicsMonthly.netProfitVnd.toLocaleString('vi-VN')} VND</span>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-cream-50 dark:bg-charcoal-800 border border-forest-100 dark:border-forest-800 text-xs">
            <span className="font-bold text-forest-900 dark:text-cream-50 flex items-center gap-1.5 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>{tx({ vi: "Giá Trị Sinh Học Siêu Thực Phẩm:", en: "Superfood Nutrition Highlight:", zh: "超级食物营养亮点：" })}</span>
            </span>
            <p className="text-charcoal-700 dark:text-forest-200 leading-relaxed">
              {isEn ? plan.crop.nutritionHighlightEn : plan.crop.nutritionHighlightVi}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
