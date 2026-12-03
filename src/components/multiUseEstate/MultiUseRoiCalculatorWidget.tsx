import React, { useState, useMemo } from 'react';
import { Calculator, TrendingUp, AlertCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.tsx';

export const MultiUseRoiCalculatorWidget: React.FC = () => {
  const { isEn } = useLanguage();

  const [infraCapexMil, setInfraCapexMil] = useState<number>(1200); // Triệu VNĐ (nhà lắp ghép + cảnh quan)
  const [cabinCount, setCabinCount] = useState<number>(4);
  const [nightlyRateMil, setNightlyRateMil] = useState<number>(1.6); // Triệu / đêm
  const [occupancyPct, setOccupancyPct] = useState<number>(45); // % công suất tháng
  const [herbalFbMonthlyMil, setHerbalFbMonthlyMil] = useState<number>(28); // Doanh thu dược liệu / F&B / workshop
  const [opexMonthlyMil, setOpexMonthlyMil] = useState<number>(42); // Nhân sự, điện nước, bảo dưỡng vườn

  const metrics = useMemo(() => {
    const lodgingRevenue = cabinCount * nightlyRateMil * 30 * (occupancyPct / 100);
    const totalMonthlyRevenue = lodgingRevenue + herbalFbMonthlyMil;
    const netMonthlyProfit = totalMonthlyRevenue - opexMonthlyMil;
    const paybackMonths = netMonthlyProfit > 0 ? Math.ceil(infraCapexMil / netMonthlyProfit) : null;
    const paybackYears = paybackMonths ? (paybackMonths / 12).toFixed(1) : null;
    const annualYieldPct = infraCapexMil > 0 ? ((netMonthlyProfit * 12) / infraCapexMil) * 100 : 0;

    return {
      lodgingRevenue: Math.round(lodgingRevenue * 10) / 10,
      totalMonthlyRevenue: Math.round(totalMonthlyRevenue * 10) / 10,
      netMonthlyProfit: Math.round(netMonthlyProfit * 10) / 10,
      paybackMonths,
      paybackYears,
      annualYieldPct: Math.round(annualYieldPct * 10) / 10,
    };
  }, [infraCapexMil, cabinCount, nightlyRateMil, occupancyPct, herbalFbMonthlyMil, opexMonthlyMil]);

  return (
    <div className="bg-white dark:bg-charcoal-900 rounded-3xl border border-amber-200 dark:border-amber-800/60 shadow-lg p-5 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-forest-100 dark:border-forest-800">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-amber-600 text-white flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-forest-950 dark:text-cream-50">
              {isEn ? 'Multi-Use Estate Cashflow & Payback Simulator' : 'Mô Phỏng Dòng Tiền & Hoàn Vốn Hạ Tầng BĐS Đa Dụng'}
            </h3>
            <p className="text-xs text-forest-600 dark:text-forest-400">
              {isEn
                ? 'Stress-test lodging + herbal/F&B cashflow before deploying infrastructure CAPEX'
                : 'Kiểm tra độ bền dòng tiền lưu trú + dược liệu/F&B trước khi rót vốn cải tạo đất'}
            </p>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
          {isEn ? 'Interactive ROI' : 'Tính toán thực tế'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
        <div>
          <label className="block font-bold text-forest-800 dark:text-cream-200 mb-1">
            {isEn ? 'Infra & Garden CAPEX (Million VND)' : 'Vốn hạ tầng & vườn (Triệu VNĐ)'}
          </label>
          <input
            type="number"
            min={100}
            step={50}
            value={infraCapexMil}
            onChange={(e) => setInfraCapexMil(Math.max(0, Number(e.target.value)))}
            className="w-full px-3 py-2 rounded-xl bg-cream-50 dark:bg-charcoal-800 border border-forest-200 dark:border-forest-700 font-mono text-sm text-forest-950 dark:text-cream-50"
          />
        </div>

        <div>
          <label className="block font-bold text-forest-800 dark:text-cream-200 mb-1">
            {isEn ? 'Modular Cabins / Units' : 'Số căn lưu trú tháo lắp'}
          </label>
          <input
            type="number"
            min={1}
            max={30}
            value={cabinCount}
            onChange={(e) => setCabinCount(Math.max(1, Number(e.target.value)))}
            className="w-full px-3 py-2 rounded-xl bg-cream-50 dark:bg-charcoal-800 border border-forest-200 dark:border-forest-700 font-mono text-sm text-forest-950 dark:text-cream-50"
          />
        </div>

        <div>
          <label className="block font-bold text-forest-800 dark:text-cream-200 mb-1">
            {isEn ? 'Avg. Nightly Rate (Million VND)' : 'Giá phòng trung bình (Triệu / đêm)'}
          </label>
          <input
            type="number"
            min={0.3}
            step={0.1}
            value={nightlyRateMil}
            onChange={(e) => setNightlyRateMil(Math.max(0, Number(e.target.value)))}
            className="w-full px-3 py-2 rounded-xl bg-cream-50 dark:bg-charcoal-800 border border-forest-200 dark:border-forest-700 font-mono text-sm text-forest-950 dark:text-cream-50"
          />
        </div>

        <div>
          <label className="block font-bold text-forest-800 dark:text-cream-200 mb-1">
            {isEn ? `Occupancy Rate: ${occupancyPct}%` : `Công suất phòng: ${occupancyPct}%`}
          </label>
          <input
            type="range"
            min={10}
            max={85}
            step={5}
            value={occupancyPct}
            onChange={(e) => setOccupancyPct(Number(e.target.value))}
            className="w-full accent-amber-600 mt-2"
          />
        </div>

        <div>
          <label className="block font-bold text-forest-800 dark:text-cream-200 mb-1">
            {isEn ? 'Herbal / F&B / Workshop (Mil/mo)' : 'Thu dược liệu & F&B (Triệu / tháng)'}
          </label>
          <input
            type="number"
            min={0}
            step={2}
            value={herbalFbMonthlyMil}
            onChange={(e) => setHerbalFbMonthlyMil(Math.max(0, Number(e.target.value)))}
            className="w-full px-3 py-2 rounded-xl bg-cream-50 dark:bg-charcoal-800 border border-forest-200 dark:border-forest-700 font-mono text-sm text-forest-950 dark:text-cream-50"
          />
        </div>

        <div>
          <label className="block font-bold text-forest-800 dark:text-cream-200 mb-1">
            {isEn ? 'Monthly OPEX (Staff & Garden)' : 'Chi phí vận hành OPEX (Triệu / tháng)'}
          </label>
          <input
            type="number"
            min={0}
            step={2}
            value={opexMonthlyMil}
            onChange={(e) => setOpexMonthlyMil(Math.max(0, Number(e.target.value)))}
            className="w-full px-3 py-2 rounded-xl bg-cream-50 dark:bg-charcoal-800 border border-forest-200 dark:border-forest-700 font-mono text-sm text-forest-950 dark:text-cream-50"
          />
        </div>
      </div>

      {/* Output Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
        <div className="p-3.5 rounded-2xl bg-forest-50 dark:bg-charcoal-800 border border-forest-100 dark:border-forest-700">
          <p className="text-[11px] text-forest-600 dark:text-forest-400">
            {isEn ? 'Total Monthly Revenue' : 'Tổng doanh thu / tháng'}
          </p>
          <p className="text-lg font-extrabold font-mono text-forest-950 dark:text-cream-50 mt-0.5">
            {metrics.totalMonthlyRevenue.toLocaleString()} tr
          </p>
          <p className="text-[10px] text-forest-500 dark:text-forest-400">
            {isEn ? `Lodging: ${metrics.lodgingRevenue}M` : `Phòng: ${metrics.lodgingRevenue} tr`}
          </p>
        </div>

        <div
          className={`p-3.5 rounded-2xl border ${
            metrics.netMonthlyProfit > 0
              ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
              : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
          }`}
        >
          <p className="text-[11px] text-forest-700 dark:text-forest-300">
            {isEn ? 'Net Cashflow / Month' : 'Dòng tiền ròng / tháng'}
          </p>
          <p
            className={`text-lg font-extrabold font-mono mt-0.5 ${
              metrics.netMonthlyProfit > 0
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {metrics.netMonthlyProfit > 0 ? '+' : ''}
            {metrics.netMonthlyProfit.toLocaleString()} tr
          </p>
          <p className="text-[10px] text-forest-500 dark:text-forest-400">
            {isEn ? 'Before income tax' : 'Chưa trừ thuế TNDN'}
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/60">
          <p className="text-[11px] text-amber-800 dark:text-amber-300">
            {isEn ? 'Infra Payback Period' : 'Thời gian hoàn vốn hạ tầng'}
          </p>
          <p className="text-lg font-extrabold font-mono text-amber-900 dark:text-amber-200 mt-0.5">
            {metrics.paybackYears ? `${metrics.paybackYears} ${isEn ? 'yrs' : 'năm'}` : '—'}
          </p>
          <p className="text-[10px] text-amber-700 dark:text-amber-400">
            {metrics.paybackMonths
              ? `${metrics.paybackMonths} ${isEn ? 'months' : 'tháng'}`
              : isEn
              ? 'Negative cashflow'
              : 'Chưa dương dòng tiền'}
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-teal-50/70 dark:bg-teal-950/20 border border-teal-200 dark:border-teal-800/60">
          <p className="text-[11px] text-teal-800 dark:text-teal-300 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{isEn ? 'Annual Infra Yield' : 'Tỷ suất sinh lời hạ tầng/năm'}</span>
          </p>
          <p className="text-lg font-extrabold font-mono text-teal-900 dark:text-teal-200 mt-0.5">
            {metrics.annualYieldPct}%
          </p>
          <p className="text-[10px] text-teal-700 dark:text-teal-400">
            {isEn ? 'Excluding land appreciation' : 'Chưa tính tăng giá đất'}
          </p>
        </div>
      </div>

      {metrics.netMonthlyProfit <= 0 && (
        <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            {isEn
              ? 'Warning: Monthly OPEX exceeds revenue at this occupancy. Increase herbal/F&B revenue or phase out cabin CAPEX.'
              : 'Cảnh báo: Chi phí vận hành đang lớn hơn doanh thu ở mức công suất này. Hãy tăng tỷ trọng thu từ dược liệu/workshop hoặc giảm số căn giai đoạn 1.'}
          </span>
        </div>
      )}
    </div>
  );
};
