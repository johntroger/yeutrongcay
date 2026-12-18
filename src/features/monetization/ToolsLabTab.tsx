import React, { lazy, Suspense, useMemo, useState } from 'react';
import {
  Wrench,
  Sprout,
  FlaskConical,
  Hammer,
  Recycle,
  Wheat,
  Cpu,
  AlertTriangle,
  Calculator
} from 'lucide-react';
import {
  calculateSmallBatchUnitCost,
  LinkedEngineId
} from '../../engines/monetization/greenEconomyHubEngine.ts';

const LazySubstrateMixerWidget = lazy(() =>
  import('../../components/monetization/SubstrateMixerWidget.tsx').then((m) => ({
    default: m.SubstrateMixerWidget
  }))
);
const LazyHerbalBrixWidget = lazy(() =>
  import('../../components/monetization/HerbalBrixWidget.tsx').then((m) => ({
    default: m.HerbalBrixWidget
  }))
);
const LazyBalconySolarStagerWidget = lazy(() =>
  import('../../components/monetization/BalconySolarStagerWidget.tsx').then((m) => ({
    default: m.BalconySolarStagerWidget
  }))
);
const LazyBioWasteCnBalancerWidget = lazy(() =>
  import('../../components/monetization/BioWasteCnBalancerWidget.tsx').then((m) => ({
    default: m.BioWasteCnBalancerWidget
  }))
);
const LazySmartIrrigationSolarWidget = lazy(() =>
  import('../../components/monetization/SmartIrrigationSolarWidget.tsx').then((m) => ({
    default: m.SmartIrrigationSolarWidget
  }))
);

interface ToolsLabTabProps {
  selectedTool: LinkedEngineId;
  onSelectTool: (tool: LinkedEngineId) => void;
  isEn: boolean;
}

const BatchUnitCostCalculatorWidget: React.FC<{ isEn: boolean }> = ({ isEn }) => {
  const [materialCost, setMaterialCost] = useState(140000);
  const [packagingCost, setPackagingCost] = useState(48000);
  const [utilityCost, setUtilityCost] = useState(25000);
  const [laborHours, setLaborHours] = useState(2.5);
  const [hourlyRate, setHourlyRate] = useState(40000);
  const [totalUnits, setTotalUnits] = useState(12);
  const [spoilageUnits, setSpoilageUnits] = useState(2);
  const [targetPrice, setTargetPrice] = useState(38000);

  const result = useMemo(
    () =>
      calculateSmallBatchUnitCost({
        batchMaterialCostVnd: materialCost,
        packagingCostVnd: packagingCost,
        utilityDeliveryCostVnd: utilityCost,
        laborHours,
        hourlyRateVnd: hourlyRate,
        totalUnitsProduced: totalUnits,
        spoilageUnits,
        targetUnitPriceVnd: targetPrice
      }),
    [
      materialCost,
      packagingCost,
      utilityCost,
      laborHours,
      hourlyRate,
      totalUnits,
      spoilageUnits,
      targetPrice
    ]
  );

  return (
    <div className="space-y-6 p-2 sm:p-4">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 text-xs font-bold border border-rose-200 dark:border-rose-800">
          <Calculator className="w-3.5 h-3.5" />
          <span>
            {isEn
              ? 'Small-Batch Unit Cost & Break-Even Calculator'
              : 'Bộ Tính Giá Thành Đơn Vị & Điểm Hòa Vốn Mẻ Nhỏ'}
          </span>
        </div>
        <h3 className="text-lg sm:text-xl font-serif font-bold text-forest-950 dark:text-cream-50">
          {isEn
            ? 'Check Full Batch Costs Including Spoilage & Owner Labor'
            : 'Kiểm Tra Giá Vốn Mẻ Rau Mầm / Nấm / Thủ Công Có Tính Hao Hụt & Công'}
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-300">
          {isEn
            ? 'Replaces fixed-yield assumptions: enter your own seed, substrate, packaging, spoilage, and labor hours before pricing a pilot batch.'
            : 'Thay cho mọi giả định năng suất cứng: tự nhập chi phí hạt/phôi, bao bì, số hộp hỏng và giờ công của bạn để định giá an toàn cho mẻ thử.'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <label className="space-y-1 text-xs">
          <span className="font-bold text-forest-900 dark:text-cream-100 block">
            {isEn ? 'Seeds / Blocks / Ingredients (₫)' : 'Hạt giống / Phôi / Nguyên liệu (₫)'}
          </span>
          <input
            type="number"
            min={0}
            step={5000}
            value={materialCost}
            onChange={(e) => setMaterialCost(Number(e.target.value))}
            className="w-full rounded-xl border border-forest-100 dark:border-slate-700 bg-cream-50 dark:bg-charcoal-800 px-3 py-2 font-semibold"
          />
        </label>

        <label className="space-y-1 text-xs">
          <span className="font-bold text-forest-900 dark:text-cream-100 block">
            {isEn ? 'Packaging & Labels (₫)' : 'Hộp / Túi / Tem nhãn (₫)'}
          </span>
          <input
            type="number"
            min={0}
            step={5000}
            value={packagingCost}
            onChange={(e) => setPackagingCost(Number(e.target.value))}
            className="w-full rounded-xl border border-forest-100 dark:border-slate-700 bg-cream-50 dark:bg-charcoal-800 px-3 py-2 font-semibold"
          />
        </label>

        <label className="space-y-1 text-xs">
          <span className="font-bold text-forest-900 dark:text-cream-100 block">
            {isEn ? 'Water / Electricity / Local Dropoff (₫)' : 'Điện, nước & giao nhận (₫)'}
          </span>
          <input
            type="number"
            min={0}
            step={5000}
            value={utilityCost}
            onChange={(e) => setUtilityCost(Number(e.target.value))}
            className="w-full rounded-xl border border-forest-100 dark:border-slate-700 bg-cream-50 dark:bg-charcoal-800 px-3 py-2 font-semibold"
          />
        </label>

        <label className="space-y-1 text-xs">
          <span className="font-bold text-forest-900 dark:text-cream-100 block">
            {isEn ? 'Target Price / Sellable Unit (₫)' : 'Giá bán thử dự kiến / đơn vị (₫)'}
          </span>
          <input
            type="number"
            min={0}
            step={1000}
            value={targetPrice}
            onChange={(e) => setTargetPrice(Number(e.target.value))}
            className="w-full rounded-xl border border-forest-100 dark:border-slate-700 bg-cream-50 dark:bg-charcoal-800 px-3 py-2 font-semibold"
          />
        </label>

        <label className="space-y-1 text-xs">
          <span className="font-bold text-forest-900 dark:text-cream-100 block">
            {isEn ? 'Total Units Produced' : 'Tổng số hộp/túi làm ra'}
          </span>
          <input
            type="number"
            min={1}
            max={200}
            value={totalUnits}
            onChange={(e) => setTotalUnits(Number(e.target.value))}
            className="w-full rounded-xl border border-forest-100 dark:border-slate-700 bg-cream-50 dark:bg-charcoal-800 px-3 py-2 font-semibold"
          />
        </label>

        <label className="space-y-1 text-xs">
          <span className="font-bold text-forest-900 dark:text-cream-100 block">
            {isEn ? 'Unsellable / Spoilage Units' : 'Số hộp hỏng / loại bỏ (hao hụt)'}
          </span>
          <input
            type="number"
            min={0}
            max={totalUnits}
            value={spoilageUnits}
            onChange={(e) => setSpoilageUnits(Number(e.target.value))}
            className="w-full rounded-xl border border-forest-100 dark:border-slate-700 bg-cream-50 dark:bg-charcoal-800 px-3 py-2 font-semibold"
          />
        </label>

        <label className="space-y-1 text-xs">
          <span className="font-bold text-forest-900 dark:text-cream-100 block">
            {isEn ? 'Total Labor Hours in Batch' : 'Tổng số giờ công làm mẻ này'}
          </span>
          <input
            type="number"
            min={0}
            step={0.5}
            value={laborHours}
            onChange={(e) => setLaborHours(Number(e.target.value))}
            className="w-full rounded-xl border border-forest-100 dark:border-slate-700 bg-cream-50 dark:bg-charcoal-800 px-3 py-2 font-semibold"
          />
        </label>

        <label className="space-y-1 text-xs">
          <span className="font-bold text-forest-900 dark:text-cream-100 block">
            {isEn ? 'Valued Hourly Wage (₫/hr)' : 'Đơn giá công tự tính (₫/giờ)'}
          </span>
          <input
            type="number"
            min={0}
            step={5000}
            value={hourlyRate}
            onChange={(e) => setHourlyRate(Number(e.target.value))}
            className="w-full rounded-xl border border-forest-100 dark:border-slate-700 bg-cream-50 dark:bg-charcoal-800 px-3 py-2 font-semibold"
          />
        </label>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
        <div className="p-4 rounded-2xl bg-cream-50 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {isEn ? 'Unit Cost (Excl. Labor)' : 'Giá vốn / đơn vị (chưa công)'}
          </p>
          <p className="text-lg font-extrabold text-forest-950 dark:text-cream-50 mt-0.5">
            {result.unitCostExclLaborVnd.toLocaleString('vi-VN')} ₫
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {result.sellableUnits} {isEn ? 'sellable units' : 'đơn vị đạt chuẩn'}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
          <p className="text-[11px] text-amber-900 dark:text-amber-300 font-semibold">
            {isEn ? 'True Unit Cost (Incl. Labor)' : 'Giá thành đủ (đã gồm công)'}
          </p>
          <p className="text-lg font-extrabold text-amber-900 dark:text-amber-200 mt-0.5">
            {result.unitCostInclLaborVnd.toLocaleString('vi-VN')} ₫
          </p>
          <p className="text-[11px] text-amber-800/80 dark:text-amber-400 mt-0.5">
            {isEn ? 'Labor:' : 'Tiền công:'} {result.laborCostVnd.toLocaleString('vi-VN')} ₫
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
          <p className="text-[11px] text-emerald-900 dark:text-emerald-300 font-semibold">
            {isEn ? 'Batch Net (Incl. Labor)' : 'Lãi/lỗ mẻ (sau trừ đủ công)'}
          </p>
          <p
            className={`text-lg font-extrabold mt-0.5 ${
              result.batchNetInclLaborVnd >= 0
                ? 'text-emerald-700 dark:text-emerald-300'
                : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {result.batchNetInclLaborVnd.toLocaleString('vi-VN')} ₫
          </p>
          <p className="text-[11px] text-emerald-800/80 dark:text-emerald-400 mt-0.5">
            {isEn ? 'Margin:' : 'Biên sau công:'}{' '}
            {result.grossMarginPct !== null ? `${result.grossMarginPct}%` : '—'}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-terracotta-50/70 dark:bg-terracotta-950/30 border border-terracotta-200 dark:border-terracotta-800">
          <p className="text-[11px] text-terracotta-900 dark:text-terracotta-300 font-semibold">
            {isEn ? 'Break-Even Units / Batch' : 'Số đơn vị cần bán để hòa vốn'}
          </p>
          <p className="text-lg font-extrabold text-terracotta-900 dark:text-terracotta-200 mt-0.5">
            {result.breakEvenUnits !== null ? `${result.breakEvenUnits} / ${result.sellableUnits}` : '—'}
          </p>
          <p className="text-[11px] text-terracotta-800/80 dark:text-terracotta-400 mt-0.5">
            {result.breakEvenUnits !== null && result.breakEvenUnits > result.sellableUnits
              ? isEn
                ? 'Needs higher price or lower waste'
                : 'Cần chỉnh giá hoặc giảm hao hụt'
              : isEn
              ? 'Covered within this batch'
              : 'Đủ hòa vốn trong mẻ thử'}
          </p>
        </div>
      </div>
    </div>
  );
};

export const ToolsLabTab: React.FC<ToolsLabTabProps> = ({
  selectedTool,
  onSelectTool,
  isEn
}) => {
  const toolOptions: Array<{
    id: LinkedEngineId;
    labelVi: string;
    labelEn: string;
    icon: React.ReactNode;
    scopeNoteVi?: string;
    scopeNoteEn?: string;
  }> = [
    {
      id: 'substrate-mixer',
      labelVi: '1. Giá thể giâm 4D',
      labelEn: '1. 4D Substrate Mixer',
      icon: <Sprout className="w-4 h-4" />
    },
    {
      id: 'herbal-brix',
      labelVi: '2. Công thức Brix',
      labelEn: '2. Herbal Brix Engine',
      icon: <FlaskConical className="w-4 h-4" />,
      scopeNoteVi:
        'Lưu ý phạm vi: Độ Brix phản ánh hàm lượng đường hòa tan tham khảo, KHÔNG thay thế tiêu chuẩn vệ sinh chế biến, pH hay hạn dùng thực phẩm thực tế.',
      scopeNoteEn:
        'Scope notice: Brix estimates dissolved sugar concentration only—it does NOT certify food safety or replace proper sanitation and storage checks.'
    },
    {
      id: 'balcony-solar-stager',
      labelVi: '3. Phân tầng ban công',
      labelEn: '3. Balcony Solar Stager',
      icon: <Hammer className="w-4 h-4" />,
      scopeNoteVi:
        'Lưu ý phạm vi: Ước tính khối lượng ướt mang tính tham khảo bố cục; luôn đối chiếu quy định ban quản lý và kết cấu chịu lực của từng tòa nhà.',
      scopeNoteEn:
        'Scope notice: Weight calculations are planning estimates only; always verify building structural allowances and condo regulations.'
    },
    {
      id: 'biowaste-cn-balancer',
      labelVi: '4. Cân bằng C:N',
      labelEn: '4. C:N Bio-Waste Balancer',
      icon: <Recycle className="w-4 h-4" />
    },
    {
      id: 'batch-unit-cost',
      labelVi: '5. Giá thành mẻ nhỏ',
      labelEn: '5. Batch Unit Cost',
      icon: <Wheat className="w-4 h-4" />
    },
    {
      id: 'smart-irrigation-solar',
      labelVi: '6. Tưới & Solar ESP32',
      labelEn: '6. Irrigation & Solar Sizer',
      icon: <Cpu className="w-4 h-4" />
    }
  ];

  const activeMeta = toolOptions.find((t) => t.id === selectedTool) || toolOptions[0];

  return (
    <div className="space-y-6">
      {/* Selector Bar */}
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-slate-800 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Wrench className="w-4 h-4 text-herbal-600 dark:text-emerald-400" />
            <h2 className="text-base sm:text-lg font-serif font-bold text-forest-950 dark:text-cream-50">
              {isEn
                ? '6 Interactive Computational Garden Engines'
                : 'Phòng Thử Nghiệm 6 Công Cụ Tính Toán Trực Quan'}
            </h2>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {isEn ? 'Loaded on demand' : 'Nạp theo công cụ bạn chọn'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {toolOptions.map((tool) => {
            const active = tool.id === selectedTool;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => onSelectTool(tool.id)}
                className={`p-3 rounded-2xl text-xs font-bold flex items-center gap-2 border transition text-left ${
                  active
                    ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-950 dark:border-emerald-500 shadow-sm'
                    : 'bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-slate-300 border-forest-100 dark:border-slate-700 hover:bg-forest-50 dark:hover:bg-slate-800'
                }`}
              >
                {tool.icon}
                <span className="truncate">{isEn ? tool.labelEn : tool.labelVi}</span>
              </button>
            );
          })}
        </div>

        {activeMeta.scopeNoteVi && (
          <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-3 flex items-start gap-2.5 text-xs text-amber-950 dark:text-amber-200">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>{isEn ? activeMeta.scopeNoteEn : activeMeta.scopeNoteVi}</span>
          </div>
        )}
      </div>

      {/* Active Tool Container */}
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-slate-800 p-3 sm:p-6 shadow-sm">
        <Suspense
          fallback={
            <div className="py-12 text-center text-xs font-semibold text-slate-500">
              {isEn ? 'Loading interactive engine...' : 'Đang nạp công cụ tính toán...'}
            </div>
          }
        >
          {selectedTool === 'substrate-mixer' && <LazySubstrateMixerWidget />}
          {selectedTool === 'herbal-brix' && <LazyHerbalBrixWidget />}
          {selectedTool === 'balcony-solar-stager' && <LazyBalconySolarStagerWidget />}
          {selectedTool === 'biowaste-cn-balancer' && <LazyBioWasteCnBalancerWidget />}
          {selectedTool === 'batch-unit-cost' && <BatchUnitCostCalculatorWidget isEn={isEn} />}
          {selectedTool === 'smart-irrigation-solar' && <LazySmartIrrigationSolarWidget />}
        </Suspense>
      </div>
    </div>
  );
};
