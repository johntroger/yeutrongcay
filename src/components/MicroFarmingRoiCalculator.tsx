import React, { useState, useId, useEffect, useMemo } from 'react';
import {
  Calculator,
  TrendingUp,
  DollarSign,
  Clock,
  Sparkles,
  CheckCircle2,
  ShoppingBag,
  Leaf,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  Share2,
  BookmarkPlus,
  Trash2,
  Printer,
  AlertTriangle,
  Info,
  Sprout,
  FlaskConical,
  Hammer,
  Recycle,
  Wheat,
  Cpu,
  RotateCcw
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { Link } from 'react-router-dom';
import { ShareModal } from './ShareModal.tsx';
import {
  GREEN_ECONOMY_MODELS,
  GreenModelId,
  ScenarioPreset,
  simulateGreenEconomyScenario
} from '../engines/monetization/greenEconomyHubEngine.ts';
import {
  getSavedScenarios,
  saveScenario,
  deleteScenario,
  SavedEconomicScenario
} from '../services/greenEconomyStoreService.ts';
import { tx } from '../utils/localeUtils.ts';

export type FarmingModelKey = GreenModelId;

export interface MicroFarmingRoiCalculatorProps {
  initialModelId?: GreenModelId;
  initialAreaSqm?: number;
  initialHoursPerWeek?: number;
  initialUnitCount?: number;
  onScenariosChanged?: (count: number) => void;
  onOpenToolsForModel?: (modelId: GreenModelId) => void;
}

const renderModelIcon = (
  iconName: string,
  className: string = 'w-5 h-5'
) => {
  switch (iconName) {
    case 'Sprout':
      return <Sprout className={className} />;
    case 'FlaskConical':
      return <FlaskConical className={className} />;
    case 'Hammer':
      return <Hammer className={className} />;
    case 'Recycle':
      return <Recycle className={className} />;
    case 'Wheat':
      return <Wheat className={className} />;
    case 'Cpu':
      return <Cpu className={className} />;
    default:
      return <Leaf className={className} />;
  }
};

export const MicroFarmingRoiCalculator: React.FC<
  MicroFarmingRoiCalculatorProps
> = ({
  initialModelId,
  initialAreaSqm,
  initialHoursPerWeek,
  initialUnitCount,
  onScenariosChanged,
  onOpenToolsForModel
}) => {
  const { isEn } = useLanguage();
  const areaInputId = useId();
  const unitsInputId = useId();
  const lossInputId = useId();
  const hoursInputId = useId();

  const [selectedModel, setSelectedModel] = useState<GreenModelId>(
    initialModelId || 'self_sufficient'
  );
  const [areaSqm, setAreaSqm] = useState<number>(initialAreaSqm ?? 4);
  const [unitCount, setUnitCount] = useState<number>(
    initialUnitCount ?? GREEN_ECONOMY_MODELS[initialModelId || 'self_sufficient'].defaultUnits
  );
  const [scenarioPreset, setScenarioPreset] = useState<ScenarioPreset>('base');
  const [lossRatePct, setLossRatePct] = useState<number>(
    GREEN_ECONOMY_MODELS[initialModelId || 'self_sufficient'].defaultLossRatePct
  );
  const [useCircularCompost, setUseCircularCompost] = useState<boolean>(true);
  const [includePackagingDelivery, setIncludePackagingDelivery] = useState<boolean>(true);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(initialHoursPerWeek ?? 4);

  const [savedScenarios, setSavedScenarios] = useState<SavedEconomicScenario[]>(() =>
    getSavedScenarios()
  );
  const [scenarioSavedToast, setScenarioSavedToast] = useState<boolean>(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);

  // Sync when seeded externally from ModelMatcherTab
  useEffect(() => {
    if (!initialModelId) return;
    const model = GREEN_ECONOMY_MODELS[initialModelId];
    setSelectedModel(initialModelId);
    setLossRatePct(model.defaultLossRatePct);
    setUnitCount(initialUnitCount ?? model.defaultUnits);
    if (typeof initialAreaSqm === 'number') setAreaSqm(initialAreaSqm);
    if (typeof initialHoursPerWeek === 'number') setHoursPerWeek(initialHoursPerWeek);
  }, [initialModelId, initialAreaSqm, initialHoursPerWeek, initialUnitCount]);

  const activeModel = GREEN_ECONOMY_MODELS[selectedModel];

  const handleSelectModel = (modelId: GreenModelId) => {
    const m = GREEN_ECONOMY_MODELS[modelId];
    setSelectedModel(modelId);
    setUnitCount(m.defaultUnits);
    setLossRatePct(m.defaultLossRatePct);
  };

  const handleAreaChange = (newArea: number) => {
    setAreaSqm(newArea);
    const suggestedUnits = Math.max(
      activeModel.minUnits,
      Math.min(activeModel.maxUnits, Math.round(newArea * activeModel.unitsPerSqm))
    );
    setUnitCount(suggestedUnits);
  };

  const simulation = useMemo(
    () =>
      simulateGreenEconomyScenario({
        modelId: selectedModel,
        areaSqm,
        unitCount,
        scenarioPreset,
        lossRatePct,
        useCircularCompost,
        includePackagingDelivery,
        hoursPerWeek
      }),
    [
      selectedModel,
      areaSqm,
      unitCount,
      scenarioPreset,
      lossRatePct,
      useCircularCompost,
      includePackagingDelivery,
      hoursPerWeek
    ]
  );

  const formatMoney = (amountVnd: number) => {
    const sign = amountVnd < 0 ? '-' : '';
    const abs = Math.abs(amountVnd);
    if (isEn) {
      const usd = abs / 25000;
      const formatted = usd >= 100 ? Math.round(usd).toLocaleString('en-US') : usd.toFixed(1);
      return `${sign}$${formatted}`;
    }
    if (abs >= 1000000) {
      return `${sign}${(abs / 1000000).toFixed(2).replace(/\.00$/, '')} tr ₫`;
    }
    return `${sign}${Math.round(abs / 1000).toLocaleString('vi-VN')}k ₫`;
  };

  const handleSaveScenario = () => {
    const presetLabel = isEn
      ? scenarioPreset.toUpperCase()
      : scenarioPreset === 'conservative'
      ? 'Thận trọng'
      : scenarioPreset === 'optimistic'
      ? 'Tích cực'
      : 'Cơ sở';

    const newItem: SavedEconomicScenario = {
      id: `scn-${Date.now()}`,
      label: `${isEn ? activeModel.titleEn : activeModel.titleVi} (${unitCount} ${
        isEn ? activeModel.unitLabelEn : activeModel.unitLabelVi
      } · ${presetLabel})`,
      modelId: selectedModel,
      areaSqm,
      unitCount,
      scenarioPreset,
      lossRatePct,
      useCircularCompost,
      includePackagingDelivery,
      hoursPerWeek,
      capexVnd: simulation.capexVnd,
      monthlyNetVnd: simulation.monthlyNetVnd,
      paybackMonths: simulation.paybackMonths,
      createdAt: new Date().toISOString()
    };

    const next = saveScenario(newItem);
    setSavedScenarios(next);
    onScenariosChanged?.(next.length);
    setScenarioSavedToast(true);
    setTimeout(() => setScenarioSavedToast(false), 2500);
  };

  const handleLoadScenario = (scn: SavedEconomicScenario) => {
    setSelectedModel(scn.modelId);
    setAreaSqm(scn.areaSqm);
    setUnitCount(scn.unitCount);
    setScenarioPreset(scn.scenarioPreset);
    setLossRatePct(scn.lossRatePct);
    setUseCircularCompost(scn.useCircularCompost);
    setIncludePackagingDelivery(scn.includePackagingDelivery);
    setHoursPerWeek(scn.hoursPerWeek);
  };

  const handleDeleteScenario = (id: string) => {
    const next = deleteScenario(id);
    setSavedScenarios(next);
    onScenariosChanged?.(next.length);
  };

  // SVG Cashflow Chart geometry
  const chartData = useMemo(() => {
    const points = [{ month: 0, cumulativeVnd: -simulation.capexVnd }, ...simulation.cashflowSeries];
    const values = points.map((p) => p.cumulativeVnd);
    const minVal = Math.min(0, ...values);
    const maxVal = Math.max(100000, ...values);
    const span = Math.max(1, maxVal - minVal);
    const width = 520;
    const height = 165;
    const padX = 28;
    const padY = 18;
    const innerW = width - padX * 2;
    const innerH = height - padY * 2;

    const toX = (m: number) => padX + (m / 12) * innerW;
    const toY = (v: number) => padY + innerH - ((v - minVal) / span) * innerH;

    const zeroY = toY(0);
    const polylinePoints = points.map((p) => `${toX(p.month).toFixed(1)},${toY(p.cumulativeVnd).toFixed(1)}`).join(' ');

    return { points, width, height, padX, zeroY, polylinePoints, toX, toY };
  }, [simulation]);

  const modelKeys: GreenModelId[] = [
    'self_sufficient',
    'nursery',
    'herbal',
    'balcony_service',
    'circular',
    'microgreens',
    'smart_agri'
  ];

  return (
    <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-5 sm:p-8 lg:p-10 border border-forest-100 dark:border-slate-800 shadow-sm transition-colors space-y-8">
      {/* 1. Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-forest-100 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800 mb-2">
            <Calculator className="w-3.5 h-3.5" />
            <span>
              {tx({ vi: "Bộ Mô Phỏng Chi Phí Thử Nghiệm & Điểm Hòa Vốn", en: "Transparent Pilot Cost & Break-Even Simulator", zh: "透明试点成本与盈亏模拟器" })}
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 dark:text-cream-50">
            {tx({ vi: "Tính Thử Chi Phí, Hao Hụt & Dòng Tiền 12 Tháng", en: "Calculate Pilot Assumptions Before Scaling", zh: "在扩展规模前计算试点假设" })}
          </h3>
          <p className="text-xs sm:text-sm text-forest-700 dark:text-slate-300 mt-1 max-w-2xl">
            {tx({ vi: "Mọi con số đều là giả định tham khảo có tính đủ hao hụt, bao bì, công chăm sóc và rủi ro — giúp bạn kiểm tra sức chịu tải trước khi làm lô đầu.", en: "Every metric below is a transparent reference assumption with explicit spoilage, packaging, and weekly labor checks—not guaranteed returns.", zh: "以下每个指标均为透明参考假设，包含明确的损耗、包装和每周人工检查，不保证收益。" })}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 print:hidden">
          <button
            type="button"
            onClick={handleSaveScenario}
            className="px-3.5 py-2 rounded-2xl bg-forest-900 hover:bg-forest-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-sm"
          >
            <BookmarkPlus className="w-3.5 h-3.5" />
            <span>
              {scenarioSavedToast
                ? tx({ vi: "Đã lưu!", en: "Saved!", zh: "已保存！" })
                : tx({ vi: "Lưu Kịch Bản", en: "Save Scenario", zh: "保存方案" })}
            </span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="px-3 py-2 rounded-2xl bg-cream-50 dark:bg-charcoal-800 hover:bg-forest-50 dark:hover:bg-slate-800 text-forest-800 dark:text-slate-200 border border-forest-100 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{tx({ vi: "In Tóm Tắt", en: "Print", zh: "打印摘要" })}</span>
          </button>
        </div>
      </div>

      {/* 2. Choose Model (7 Models) */}
      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-wider text-forest-700 dark:text-slate-300 flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-herbal-600 dark:text-emerald-400" />
          <span>
            {tx({ vi: "Bước 1: Chọn 1 Trong 7 Mô Hình Kinh Tế Vườn Đô Thị", en: "Step 1: Select 1 of 7 Urban Green Economy Models", zh: "第一步：选择 7 种城市绿色经济模型之一" })}
          </span>
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {modelKeys.map((key) => {
            const m = GREEN_ECONOMY_MODELS[key];
            const isSelected = selectedModel === key;
            return (
              <button
                type="button"
                key={key}
                onClick={() => handleSelectModel(key)}
                className={`p-4 rounded-2xl text-left transition border flex flex-col justify-between ${
                  isSelected
                    ? 'bg-forest-900 dark:bg-emerald-700 text-white border-forest-950 dark:border-emerald-500 shadow-md ring-2 ring-herbal-500/40'
                    : 'bg-cream-50/80 dark:bg-charcoal-800/80 hover:bg-forest-50 dark:hover:bg-slate-800 border-forest-100 dark:border-slate-700 text-forest-950 dark:text-cream-100'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        isSelected
                          ? 'bg-white/15 text-emerald-200'
                          : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400'
                      }`}
                    >
                      {renderModelIcon(m.iconName, 'w-4 h-4')}
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isSelected
                          ? 'bg-white/15 text-white'
                          : 'bg-white dark:bg-charcoal-900 text-forest-700 dark:text-slate-300 border border-forest-100 dark:border-slate-700'
                      }`}
                    >
                      {isEn ? m.starterCapitalBandEn.split('(')[0].trim() : m.starterCapitalBandVi.split('(')[0].trim()}
                    </span>
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm mb-1 leading-snug">
                    {isEn ? m.titleEn : m.titleVi}
                  </h4>
                  <p
                    className={`text-[11px] leading-relaxed line-clamp-2 ${
                      isSelected ? 'text-forest-100' : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {isEn ? m.taglineEn : m.taglineVi}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-current/10 flex items-center justify-between text-[11px] font-semibold">
                  <span className={isSelected ? 'text-emerald-200' : 'text-herbal-700 dark:text-emerald-400'}>
                    {m.defaultUnits} {isEn ? m.unitLabelEn : m.unitLabelVi}
                  </span>
                  <span className={isSelected ? 'text-forest-100' : 'text-slate-500 dark:text-slate-400'}>
                    ~{m.minAreaSqm} m²+
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Parameters & Scenario Preset */}
      <div className="p-5 sm:p-6 rounded-3xl bg-cream-50 dark:bg-charcoal-800/70 border border-forest-100 dark:border-slate-700 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <label className="text-xs font-bold uppercase tracking-wider text-forest-700 dark:text-slate-300 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-herbal-600 dark:text-emerald-400" />
            <span>
              {tx({ vi: "Bước 2: Tùy Chỉnh Diện Tích, Hao Hụt & Quỹ Giờ Chăm Sóc", en: "Step 2: Adjust Space, Spoilage Risk & Weekly Hours", zh: "第二步：调整空间、损耗风险与每周工时" })}
            </span>
          </label>

          {/* Scenario Preset Selector */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-charcoal-900 p-1 rounded-2xl border border-forest-100 dark:border-slate-700 self-start">
            {(
              [
                { id: 'conservative', vi: 'Thận trọng (-25%)', en: 'Conservative' },
                { id: 'base', vi: 'Cơ sở', en: 'Base Case' },
                { id: 'optimistic', vi: 'Tích cực (+20%)', en: 'Optimistic' }
              ] as const
            ).map((preset) => (
              <button
                type="button"
                key={preset.id}
                onClick={() => setScenarioPreset(preset.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  scenarioPreset === preset.id
                    ? 'bg-forest-900 dark:bg-emerald-600 text-white shadow-xs'
                    : 'text-forest-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-slate-800'
                }`}
              >
                {isEn ? preset.en : preset.vi}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Area */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <label htmlFor={areaInputId} className="font-bold text-forest-950 dark:text-cream-100">
                {tx({ vi: "Diện tích bố trí:", en: "Available Space:", zh: "可用空间：" })}
              </label>
              <span className="px-2.5 py-0.5 rounded-xl bg-forest-900 dark:bg-emerald-700 text-white font-bold text-xs">
                {areaSqm} m²
              </span>
            </div>
            <input
              id={areaInputId}
              type="range"
              min={1}
              max={30}
              step={0.5}
              value={areaSqm}
              onChange={(e) => handleAreaChange(Number(e.target.value))}
              className="w-full h-2 bg-forest-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-herbal-600"
            />
          </div>

          {/* Unit Count */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <label htmlFor={unitsInputId} className="font-bold text-forest-950 dark:text-cream-100">
                {tx({ vi: "Quy mô thử nghiệm:", en: "Batch / Scale:", zh: "批次/规模：" })}
              </label>
              <span className="px-2.5 py-0.5 rounded-xl bg-forest-900 dark:bg-emerald-700 text-white font-bold text-xs">
                {unitCount} {isEn ? activeModel.unitLabelEn : activeModel.unitLabelVi}
              </span>
            </div>
            <input
              id={unitsInputId}
              type="range"
              min={activeModel.minUnits}
              max={activeModel.maxUnits}
              step={1}
              value={unitCount}
              onChange={(e) => setUnitCount(Number(e.target.value))}
              className="w-full h-2 bg-forest-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-herbal-600"
            />
          </div>

          {/* Loss Rate */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <label htmlFor={lossInputId} className="font-bold text-forest-950 dark:text-cream-100">
                {tx({ vi: "Tỷ lệ hao hụt giả định:", en: "Assumed Spoilage / Loss Rate:", zh: "假设损耗/流失率：" })}
              </label>
              <span className="px-2.5 py-0.5 rounded-xl bg-amber-600 text-white font-bold text-xs">
                {lossRatePct}% ({tx({ vi: "thực", en: "eff.", zh: "实际" })}: {simulation.effectiveLossPct}%)
              </span>
            </div>
            <input
              id={lossInputId}
              type="range"
              min={0}
              max={45}
              step={1}
              value={lossRatePct}
              onChange={(e) => setLossRatePct(Number(e.target.value))}
              className="w-full h-2 bg-amber-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-600"
            />
          </div>

          {/* Hours per week */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <label htmlFor={hoursInputId} className="font-bold text-forest-950 dark:text-cream-100">
                {tx({ vi: "Quỹ thời gian rảnh mỗi tuần:", en: "Your Weekly Time Budget:", zh: "您每周的空闲时间：" })}
              </label>
              <span className="px-2.5 py-0.5 rounded-xl bg-forest-900 dark:bg-emerald-700 text-white font-bold text-xs">
                {hoursPerWeek} {tx({ vi: "giờ/tuần", en: "hrs/wk", zh: "小时/周" })}
              </span>
            </div>
            <input
              id={hoursInputId}
              type="range"
              min={1}
              max={20}
              step={0.5}
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value))}
              className="w-full h-2 bg-forest-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-herbal-600"
            />
          </div>
        </div>

        {/* Toggles */}
        <div className="pt-4 border-t border-forest-100 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={useCircularCompost}
                onChange={(e) => setUseCircularCompost(e.target.checked)}
                className="w-4 h-4 rounded text-herbal-600 border-slate-300"
              />
              <span className="text-xs font-semibold text-forest-900 dark:text-cream-100">
                {tx({ vi: "Tự ủ phân hữu cơ tuần hoàn (-20% chi phí vật tư)", en: "Self-compost organic nutrients (-20% input OPEX)", zh: "自制循环有机营养液（减少 20% 物料运营成本）" })}
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={includePackagingDelivery}
                onChange={(e) => setIncludePackagingDelivery(e.target.checked)}
                className="w-4 h-4 rounded text-herbal-600 border-slate-300"
              />
              <span className="text-xs font-semibold text-forest-900 dark:text-cream-100">
                {tx({ vi: "Tính đủ chi phí bao bì, tem nhãn & giao nhận", en: "Include packaging & local handoff costs", zh: "包含包装、标签和交付成本" })}
              </span>
            </label>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <Clock className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
            <span>
              {tx({ vi: "Công việc ước tính:", en: "Est. workload:", zh: "预计工作量：" })}{' '}
              <strong
                className={
                  simulation.capacityStatus === 'overloaded'
                    ? 'text-rose-600 dark:text-rose-400'
                    : simulation.capacityStatus === 'stretched'
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-emerald-700 dark:text-emerald-400'
                }
              >
                ~{simulation.requiredHoursPerWeek} {tx({ vi: "giờ/tuần", en: "hrs/wk", zh: "小时/周" })}
              </strong>
            </span>
          </div>
        </div>
      </div>

      {/* Warnings Strip if any */}
      {simulation.warningsVi.length > 0 && (
        <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs text-amber-950 dark:text-amber-200">
            <p className="font-bold">
              {tx({ vi: "Cảnh Báo Rủi Ro & Giới Hạn Vận Hành", en: "Scenario Reality Checks", zh: "方案风险警告与运营限制" })}
            </p>
            <ul className="list-disc pl-4 space-y-0.5">
              {(isEn ? simulation.warningsEn : simulation.warningsVi).map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* 4. 4 KPI Cards */}
      <div className="space-y-4">
        <label className="text-xs font-bold uppercase tracking-wider text-forest-700 dark:text-slate-300 flex items-center gap-1.5">
          <DollarSign className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>
            {tx({ vi: "Bước 3: Kết Quả Giả Định & Dòng Tiền Tích Lũy 12 Tháng", en: "Step 3: Hypothetical Monthly Output & 12-Month Payback Curve", zh: "第三步：假定月产量与 12 个月投资回收曲线" })}
          </span>
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-3xl bg-forest-50/70 dark:bg-charcoal-800/90 border border-forest-100 dark:border-slate-700 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold text-forest-600 dark:text-slate-400 uppercase tracking-wider block mb-1">
                {tx({ vi: "Chi Phí Khởi Tạo Giả Định", en: "Est. Starter Outlay (CAPEX)", zh: "预计初始投入 (CAPEX)" })}
              </span>
              <h4 className="text-2xl sm:text-3xl font-serif font-black text-forest-950 dark:text-cream-50">
                {formatMoney(simulation.capexVnd)}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                {unitCount} {isEn ? activeModel.unitLabelEn : activeModel.unitLabelVi} · {areaSqm} m²
              </p>
            </div>
            <div className="mt-3 pt-2.5 border-t border-forest-100 dark:border-slate-700 text-[11px] text-forest-700 dark:text-slate-300 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>{tx({ vi: "Có thể chia làm nhiều đợt nhỏ", en: "Start smaller to reduce upfront risk", zh: "从小规模开始以降低前期风险" })}</span>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider block mb-1">
                {tx({ vi: "Giá Trị Thực / Tháng (Sau Hao Hụt)", en: "Monthly Value (After Loss)", zh: "每月实际价值（扣除损耗后）" })}
              </span>
              <h4 className="text-2xl sm:text-3xl font-serif font-black text-emerald-900 dark:text-emerald-300">
                {formatMoney(simulation.effectiveMonthlyValueVnd)}
              </h4>
              <p className="text-[11px] text-emerald-800/80 dark:text-emerald-400 mt-1">
                {tx({ vi: "Chi phí tháng:", en: "Recurring cost:", zh: "每月成本：" })} ~{formatMoney(simulation.monthlyOpexVnd)}
              </p>
            </div>
            <div className="mt-3 pt-2.5 border-t border-emerald-200 dark:border-emerald-800/60 text-[11px] text-emerald-900 dark:text-emerald-200 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>
                {isEn ? `Includes ${simulation.effectiveLossPct}% loss buffer` : `Đã trừ ${simulation.effectiveLossPct}% hao hụt`}
              </span>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold text-amber-900 dark:text-amber-300 uppercase tracking-wider block mb-1">
                {tx({ vi: "Chênh Lệch Ròng / Tháng (Chưa Trừ Công)", en: "Est. Net Diff / Month", zh: "每月净差额（未扣除人工）" })}
              </span>
              <h4
                className={`text-2xl sm:text-3xl font-serif font-black ${
                  simulation.monthlyNetVnd > 0
                    ? 'text-amber-900 dark:text-amber-300'
                    : 'text-rose-700 dark:text-rose-400'
                }`}
              >
                {formatMoney(simulation.monthlyNetVnd)}
              </h4>
              <p className="text-[11px] text-amber-800/80 dark:text-amber-400 mt-1">
                {tx({ vi: "Quy đổi mỗi giờ công:", en: "Est. value per work hr:", zh: "每工作小时折合价值：" })}{' '}
                <strong>{formatMoney(simulation.netPerHourVnd)}/h</strong>
              </p>
            </div>
            <div className="mt-3 pt-2.5 border-t border-amber-200 dark:border-amber-800/60 text-[11px] text-amber-900 dark:text-amber-200 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>
                {tx({ vi: "Tham chiếu 12 tháng:", en: "12-mo ref:", zh: "12 个月参考：" })} {formatMoney(simulation.annualNetVnd)}
              </span>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-terracotta-50/70 dark:bg-terracotta-950/30 border border-terracotta-200 dark:border-terracotta-800 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold text-terracotta-900 dark:text-terracotta-300 uppercase tracking-wider block mb-1">
                {tx({ vi: "Điểm Hòa Vốn Vật Tư (Giả Định)", en: "Hypothetical Break-Even", zh: "假设盈亏平衡点" })}
              </span>
              <h4 className="text-2xl sm:text-3xl font-serif font-black text-terracotta-900 dark:text-terracotta-300">
                {simulation.paybackMonths !== null
                  ? `${simulation.paybackMonths} ${tx({ vi: "tháng", en: "mos", zh: "个月" })}`
                  : tx({ vi: "Chưa hòa vốn", en: "Not reached", zh: "未达到" })}
              </h4>
              <p className="text-[11px] text-terracotta-800/80 dark:text-terracotta-400 mt-1">
                {tx({ vi: "Chưa tính chi phí công lao động bản thân", en: "Excludes owner hourly labor", zh: "不含自身人工成本" })}
              </p>
            </div>
            <div className="mt-3 pt-2.5 border-t border-terracotta-200 dark:border-terracotta-800/60 text-[11px] text-terracotta-900 dark:text-terracotta-200 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-terracotta-600 shrink-0" />
              <span>{tx({ vi: "Kiểm chứng sau 1–2 mẻ đầu", en: "Verify on 1–2 pilot cycles first", zh: "请先经过 1-2 轮测试验证" })}</span>
            </div>
          </div>
        </div>

        {/* SVG Cumulative 12-Month Cashflow Chart & Transparent Assumptions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
          <div className="lg:col-span-7 p-5 rounded-3xl bg-cream-50 dark:bg-charcoal-800/70 border border-forest-100 dark:border-slate-700">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-forest-800 dark:text-slate-200">
                {tx({ vi: "Đường Dòng Tiền Tích Lũy 12 Tháng (Giả Định Tham Khảo)", en: "Cumulative 12-Month Cashflow Curve (Reference Only)", zh: "12个月累计现金流曲线 (仅供参考)" })}
              </h4>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                M0 = -{formatMoney(simulation.capexVnd)}
              </span>
            </div>

            <svg
              viewBox={`0 0 ${chartData.width} ${chartData.height}`}
              className="w-full h-40 overflow-visible"
              role="img"
              aria-label={tx({ vi: "Biểu đồ dòng tiền tích lũy 12 tháng", en: "12-month cumulative cashflow chart", zh: "12个月累计现金流图表" })}
            >
              {/* Zero line */}
              <line
                x1={chartData.padX}
                y1={chartData.zeroY}
                x2={chartData.width - chartData.padX}
                y2={chartData.zeroY}
                stroke="currentColor"
                className="text-slate-300 dark:text-slate-600"
                strokeDasharray="4 4"
                strokeWidth="1"
              />
              <text
                x={chartData.padX}
                y={chartData.zeroY - 5}
                className="fill-slate-400 dark:fill-slate-500 text-[10px]"
              >
                0 ₫ ({tx({ vi: "Hòa vốn", en: "Break-even", zh: "盈亏平衡" })})
              </text>

              {/* Curve */}
              <polyline
                fill="none"
                stroke={simulation.monthlyNetVnd > 0 ? '#16a34a' : '#e11d48'}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={chartData.polylinePoints}
              />

              {/* Month dots */}
              {chartData.points.map((pt) => (
                <g key={pt.month}>
                  <circle
                    cx={chartData.toX(pt.month)}
                    cy={chartData.toY(pt.cumulativeVnd)}
                    r={pt.month === 0 || pt.month === 12 ? 4.5 : 3}
                    className={
                      pt.cumulativeVnd >= 0
                        ? 'fill-emerald-600 dark:fill-emerald-400'
                        : 'fill-terracotta-500'
                    }
                  />
                  {pt.month % 3 === 0 && (
                    <text
                      x={chartData.toX(pt.month)}
                      y={chartData.height - 2}
                      textAnchor="middle"
                      className="fill-slate-500 dark:fill-slate-400 text-[10px]"
                    >
                      T{pt.month}
                    </text>
                  )}
                </g>
              ))}
            </svg>
          </div>

          <div className="lg:col-span-5 p-5 rounded-3xl bg-cream-50 dark:bg-charcoal-800/70 border border-forest-100 dark:border-slate-700 space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest-800 dark:text-slate-200">
              <Info className="w-4 h-4 text-herbal-600 dark:text-emerald-400" />
              <span>{tx({ vi: "Giả Định Mô Hình Minh Bạch", en: "Explicit Modeling Assumptions", zh: "建模假设说明" })}</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed list-disc pl-4">
              {(isEn ? simulation.assumptionsEn : simulation.assumptionsVi).map((a, idx) => (
                <li key={idx}>{a}</li>
              ))}
            </ul>
            <div className="pt-2 border-t border-forest-100 dark:border-slate-700 space-y-1 text-[11px] text-amber-800 dark:text-amber-300">
              {(isEn ? activeModel.complianceNotesEn : activeModel.complianceNotesVi).map((note, idx) => (
                <p key={idx} className="flex items-start gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{note}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 5. Action Strategy & BOM */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-forest-100 dark:border-slate-800">
        <div className="p-6 rounded-3xl bg-cream-50 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 space-y-4">
          <h4 className="font-serif font-bold text-base text-forest-950 dark:text-cream-50 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-herbal-600 dark:text-emerald-400" />
            <span>{tx({ vi: "Các Bước Bắt Đầu Lô Thử Nghiệm", en: "Suggested First-Batch Checklist", zh: "首批测试步骤建议" })}</span>
          </h4>
          <ol className="space-y-2 text-xs text-slate-700 dark:text-slate-300 list-decimal pl-4">
            {(isEn ? activeModel.pilotChecklistEn : activeModel.pilotChecklistVi).map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>

          <div className="p-3.5 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-700 text-xs space-y-2">
            <span className="font-bold text-forest-900 dark:text-cream-100 block">
              {tx({ vi: "Nhóm giống / đối tượng gợi ý:", en: "Typical starter focus:", zh: "推荐首选品种/方向：" })}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(isEn ? activeModel.recommendedSpeciesEn : activeModel.recommendedSpeciesVi).map((sp) => (
                <span
                  key={sp}
                  className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-[11px] font-semibold border border-emerald-200/70 dark:border-emerald-800/60"
                >
                  {sp}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-forest-900 text-white flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4" />
                <span>{tx({ vi: "Danh Mục Vật Tư Tham Khảo", en: "Starter Equipment List", zh: "参考物资清单" })}</span>
              </span>
              <span className="text-xs font-serif text-amber-300 font-bold">
                ~{formatMoney(simulation.capexVnd)}
              </span>
            </div>

            <ul className="space-y-2 text-xs">
              {(isEn ? activeModel.equipmentListEn : activeModel.equipmentListVi).map((eq, i) => (
                <li key={i} className="flex items-start gap-2 text-forest-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{eq}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-forest-800 flex flex-wrap items-center gap-2.5 print:hidden">
            {activeModel.categorySlug && (
              <Link
                to={`/${activeModel.categorySlug}`}
                className="py-2.5 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-forest-950 font-bold text-xs flex items-center gap-1.5 transition shadow-sm"
              >
                <span>{tx({ vi: "Vào Chuyên Mục", en: "Open Silo Guides", zh: "进入专栏" })}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}

            {onOpenToolsForModel && (
              <button
                type="button"
                onClick={() => onOpenToolsForModel(selectedModel)}
                className="py-2.5 px-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-1.5 transition border border-white/15"
              >
                <Calculator className="w-3.5 h-3.5 text-emerald-300" />
                <span>{tx({ vi: "Mở Công Cụ Kỹ Thuật", en: "Open Technical Tool", zh: "打开技术工具" })}</span>
              </button>
            )}

            <Link
              to="/khu-vuon-cua-toi"
              className="py-2.5 px-3.5 rounded-2xl bg-forest-800 hover:bg-forest-700 text-white font-bold text-xs flex items-center gap-1.5 transition"
            >
              <Leaf className="w-3.5 h-3.5 text-emerald-300" />
              <span>{tx({ vi: "Vườn Của Tôi", en: "My Garden", zh: "我的花园" })}</span>
            </Link>

            <Link
              to="/trao-doi-cay"
              className="py-2.5 px-3.5 rounded-2xl bg-forest-800 hover:bg-forest-700 text-white font-bold text-xs flex items-center gap-1.5 transition"
            >
              <span>{tx({ vi: "Trạm Đổi Cây", en: "Plant Swap", zh: "植物交换站" })}</span>
            </Link>

            <button
              type="button"
              onClick={() => setIsShareModalOpen(true)}
              className="py-2.5 px-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-1.5 transition border border-white/15"
            >
              <Share2 className="w-3.5 h-3.5 text-emerald-300" />
              <span>{tx({ vi: "Chia Sẻ", en: "Share", zh: "分享" })}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 6. Saved Scenarios Comparison Table */}
      {savedScenarios.length > 0 && (
        <div className="pt-4 border-t border-forest-100 dark:border-slate-800 space-y-3 print:hidden">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-serif font-bold text-forest-950 dark:text-cream-50">
              {tx({ vi: "Kịch Bản Đã Lưu Để So Sánh", en: "Saved Pilot Scenarios (Local Device)", zh: "已保存的对比方案" })} ({savedScenarios.length})
            </h4>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-forest-100 dark:border-slate-700">
            <table className="w-full text-left text-xs">
              <thead className="bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-slate-300 font-bold">
                <tr>
                  <th className="p-3">{tx({ vi: "Kịch bản", en: "Scenario", zh: "方案" })}</th>
                  <th className="p-3">{tx({ vi: "Khởi tạo", en: "Outlay", zh: "初始投入" })}</th>
                  <th className="p-3">{tx({ vi: "Ròng / tháng", en: "Net / mo", zh: "净收益 / 月" })}</th>
                  <th className="p-3">{tx({ vi: "Hòa vốn", en: "Payback", zh: "回本周期" })}</th>
                  <th className="p-3 text-right">{tx({ vi: "Thao tác", en: "Actions", zh: "操作" })}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest-50 dark:divide-slate-800">
                {savedScenarios.map((scn) => (
                  <tr key={scn.id} className="hover:bg-cream-50/70 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-forest-950 dark:text-cream-100">{scn.label}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">{formatMoney(scn.capexVnd)}</td>
                    <td
                      className={`p-3 font-bold ${
                        scn.monthlyNetVnd > 0
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {formatMoney(scn.monthlyNetVnd)}
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">
                      {scn.paybackMonths !== null ? `${scn.paybackMonths} ${tx({ vi: "tháng", en: "mos", zh: "个月" })}` : '—'}
                    </td>
                    <td className="p-3 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleLoadScenario(scn)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold hover:bg-emerald-100"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>{tx({ vi: "Nạp lại", en: "Load", zh: "加载" })}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteScenario(scn.id)}
                        className="inline-flex items-center p-1 rounded-lg text-slate-400 hover:text-rose-600"
                        aria-label={tx({ vi: "Xóa kịch bản", en: "Delete scenario", zh: "删除方案" })}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        title={isEn ? `Green Economy Pilot: ${activeModel.titleEn}` : `Kịch Bản Thử Nghiệm: ${activeModel.titleVi}`}
        text={
          isEn
            ? `Assumed pilot for ${unitCount} ${activeModel.unitLabelEn} on ${areaSqm} m²: starter outlay ~${formatMoney(
                simulation.capexVnd
              )}, est. net diff ~${formatMoney(simulation.monthlyNetVnd)}/mo (after ${
                simulation.effectiveLossPct
              }% loss buffer).`
            : `Giả định thử nghiệm ${unitCount} ${activeModel.unitLabelVi} trên ${areaSqm} m²: khởi tạo ~${formatMoney(
                simulation.capexVnd
              )}, chênh lệch ròng ~${formatMoney(simulation.monthlyNetVnd)}/tháng (đã trừ ${
                simulation.effectiveLossPct
              }% hao hụt).`
        }
        url="https://yeutrongcay.com/kiem-tien-tu-vuon"
        badge={tx({ vi: "Kinh Tế Xanh Đô Thị", en: "Green Economy Pilot", zh: "绿色经济试点" })}
      />
    </div>
  );
};
