import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sprout,
  FlaskConical,
  Hammer,
  Recycle,
  Wheat,
  Cpu,
  Layers,
  ArrowRight,
  Square,
  CheckSquare,
  Landmark,
  Stethoscope,
  Repeat,
  Leaf,
  Calculator,
  BookOpen
} from 'lucide-react';
import { MONETIZATION_CATEGORIES } from '../../data/monetization/categories.ts';
import {
  GREEN_ECONOMY_MODELS,
  GreenModelId,
  getSiloComparisonRows
} from '../../engines/monetization/greenEconomyHubEngine.ts';
import {
  getPilotChecklistState,
  togglePilotChecklistItem
} from '../../services/greenEconomyStoreService.ts';
import type { HubMetadataSnapshot } from './types.ts';

interface SiloOverviewTabProps {
  metadata: HubMetadataSnapshot | null;
  isEn: boolean;
  onSimulateModel: (modelId: GreenModelId) => void;
  onOpenToolForModel: (modelId: GreenModelId) => void;
  onBrowseCategoryLibrary: (categorySlug: string) => void;
}

const SILO_TO_MODEL: Record<string, GreenModelId> = {
  'vuon-uom-nhan-giong': 'nursery',
  'che-bien-sau-duoc-lieu': 'herbal',
  'dich-vu-setup-ban-cong': 'balcony_service',
  'kinh-te-tuan-hoan': 'circular',
  'canh-tac-sieu-toc': 'microgreens',
  'nong-nghiep-thong-minh': 'smart_agri'
};

const renderCatIcon = (iconName: string, className: string = 'w-5 h-5') => {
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
      return <Layers className={className} />;
  }
};

export const SiloOverviewTab: React.FC<SiloOverviewTabProps> = ({
  metadata,
  isEn,
  onSimulateModel,
  onOpenToolForModel,
  onBrowseCategoryLibrary
}) => {
  const [selectedPilotModel, setSelectedPilotModel] = useState<GreenModelId>('nursery');
  const [checklistState, setChecklistState] = useState<Record<string, boolean>>(() =>
    getPilotChecklistState()
  );

  const comparisonRows = getSiloComparisonRows();
  const activePilotModel = GREEN_ECONOMY_MODELS[selectedPilotModel];
  const activePilotSteps = isEn
    ? activePilotModel.pilotChecklistEn
    : activePilotModel.pilotChecklistVi;

  const completedInActive = activePilotSteps.filter(
    (_, idx) => checklistState[`${selectedPilotModel}:${idx}`]
  ).length;

  const handleToggleChecklist = (idx: number) => {
    const key = `${selectedPilotModel}:${idx}`;
    setChecklistState(togglePilotChecklistItem(key));
  };

  return (
    <div className="space-y-10">
      {/* 1. 6 Independent Specialized Silo Cards */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-herbal-700 dark:text-emerald-400">
              {isEn ? '6 Independent Top-Level Silos' : '6 Chuyên Mục Độc Lập Cấp 1'}
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-forest-950 dark:text-cream-50">
              {isEn
                ? 'Choose Your Urban Agriculture & Circular Economy Track'
                : 'Chọn Lĩnh Vực Thực Hành & Khám Phá 30 Chủ Đề Con'}
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {isEn
              ? 'Each link opens a dedicated category hub with interactive tools'
              : 'Mỗi chuyên mục có URL riêng, công cụ tương tác và kho bài thực hành'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MONETIZATION_CATEGORIES.map((cat) => {
            const count = metadata?.countsByCategory[cat.slug] ?? 24;
            const coverImg =
              metadata?.categoryImages[cat.slug] || '/yeutrongcay-nong-nghiep-so.jpg';
            const modelId = SILO_TO_MODEL[cat.slug] || 'nursery';

            return (
              <article
                key={cat.id}
                className="bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-slate-800 hover:border-herbal-500/60 dark:hover:border-emerald-600 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  {/* Cover Thumbnail */}
                  <div className="relative h-40 bg-forest-50 dark:bg-slate-800 overflow-hidden">
                    <img
                      src={coverImg}
                      alt={isEn ? cat.titleEn : cat.titleVi}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 dark:bg-charcoal-900/90 text-forest-900 dark:text-emerald-300 text-[11px] font-bold shadow-xs">
                      {renderCatIcon(cat.icon, 'w-3.5 h-3.5')}
                      <span>{isEn ? cat.badgeEn : cat.badgeVi}</span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/90">
                        {count} {isEn ? 'guides' : 'cẩm nang'}
                      </span>
                      <span className="text-[11px] font-mono text-white/85 truncate max-w-[160px]">
                        /{cat.slug}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 space-y-3">
                    <div>
                      <h3 className="text-lg font-serif font-bold text-forest-950 dark:text-cream-50 group-hover:text-herbal-700 dark:group-hover:text-emerald-400 transition-colors leading-snug">
                        <Link to={`/${cat.slug}`}>
                          {isEn ? cat.titleEn : cat.titleVi}
                        </Link>
                      </h3>
                      <p className="text-xs font-semibold text-herbal-700 dark:text-emerald-400 mt-1 line-clamp-1">
                        {isEn ? cat.taglineEn : cat.taglineVi}
                      </p>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                      {isEn ? cat.descriptionEn : cat.descriptionVi}
                    </p>

                    {/* Real Subcategories Chips */}
                    {cat.subcategories && cat.subcategories.length > 0 && (
                      <div className="pt-1 flex flex-wrap gap-1.5">
                        {cat.subcategories.map((sub) => (
                          <Link
                            key={sub.slug}
                            to={`/${cat.slug}?topic=${sub.slug}`}
                            className="px-2 py-0.5 rounded-lg bg-cream-100 dark:bg-charcoal-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-forest-800 dark:text-slate-300 text-[11px] font-medium border border-forest-100 dark:border-slate-700 transition"
                          >
                            {isEn ? sub.titleEn : sub.titleVi}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-5 py-3.5 bg-cream-50/70 dark:bg-charcoal-800/60 border-t border-forest-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSimulateModel(modelId)}
                      className="text-[11px] font-bold text-forest-800 dark:text-slate-200 hover:text-herbal-700 dark:hover:text-emerald-400 flex items-center gap-1"
                    >
                      <Calculator className="w-3.5 h-3.5" />
                      <span>{isEn ? 'Simulate' : 'Mô phỏng'}</span>
                    </button>
                    <span className="text-slate-300 dark:text-slate-600">·</span>
                    <button
                      type="button"
                      onClick={() => onBrowseCategoryLibrary(cat.slug)}
                      className="text-[11px] font-bold text-slate-600 dark:text-slate-300 hover:text-herbal-700 dark:hover:text-emerald-400 flex items-center gap-1"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{count} {isEn ? 'articles' : 'bài'}</span>
                    </button>
                  </div>

                  <Link
                    to={`/${cat.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-herbal-700 dark:text-emerald-400 hover:underline"
                  >
                    <span>{isEn ? 'Enter Silo' : 'Vào chuyên mục'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2. Side-by-Side Comparison Matrix */}
      <section className="bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-slate-800 p-5 sm:p-7 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-herbal-700 dark:text-emerald-400">
              {isEn ? 'Objective Comparison' : 'Đối Chiếu Điều Kiện Đầu Vào'}
            </span>
            <h3 className="text-lg sm:text-xl font-serif font-bold text-forest-950 dark:text-cream-50">
              {isEn
                ? '6 Models Compared: Space, Light, Starter Budget & Safety Focus'
                : 'Bảng So Sánh 6 Chuyên Mục Theo Diện Tích, Ánh Sáng & Điểm Lưu Ý'}
            </h3>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-forest-100 dark:border-slate-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-cream-50 dark:bg-charcoal-800 text-forest-900 dark:text-slate-200 font-bold">
              <tr>
                <th className="p-3.5">{isEn ? 'Track' : 'Chuyên mục'}</th>
                <th className="p-3.5">{isEn ? 'Min Area' : 'Diện tích'}</th>
                <th className="p-3.5">{isEn ? 'Sunlight' : 'Nắng'}</th>
                <th className="p-3.5">{isEn ? 'Starter Range (Ref)' : 'Vốn thử (Tham khảo)'}</th>
                <th className="p-3.5">{isEn ? 'Weekly Time' : 'Giờ/tuần'}</th>
                <th className="p-3.5">{isEn ? 'Key Safety / Compliance' : 'Lưu ý an toàn cốt lõi'}</th>
                <th className="p-3.5 text-right">{isEn ? 'Actions' : 'Thao tác'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest-50 dark:divide-slate-800">
              {comparisonRows.map((row) => (
                <tr key={row.modelId} className="hover:bg-cream-50/70 dark:hover:bg-slate-800/40">
                  <td className="p-3.5 font-bold text-forest-950 dark:text-cream-100">
                    <Link to={`/${row.categorySlug}`} className="hover:text-herbal-700 dark:hover:text-emerald-400">
                      {isEn ? row.titleEn : row.titleVi}
                    </Link>
                  </td>
                  <td className="p-3.5 whitespace-nowrap">~{row.minAreaSqm} m²+</td>
                  <td className="p-3.5 whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 font-semibold text-[11px]">
                      {row.sunlightRequirement === 'high'
                        ? isEn
                          ? 'High'
                          : 'Nắng nhiều'
                        : row.sunlightRequirement === 'medium'
                        ? isEn
                          ? 'Moderate'
                          : 'Trung bình'
                        : isEn
                        ? 'Low / Shade'
                        : 'Ít nắng / Râm'}
                    </span>
                  </td>
                  <td className="p-3.5 text-slate-700 dark:text-slate-300">
                    {isEn ? row.starterCapitalBandEn : row.starterCapitalBandVi}
                  </td>
                  <td className="p-3.5 whitespace-nowrap text-slate-700 dark:text-slate-300">
                    {isEn ? row.weeklyHoursBandEn : row.weeklyHoursBandVi}
                  </td>
                  <td className="p-3.5 text-slate-600 dark:text-slate-400 max-w-xs">
                    {isEn ? row.complianceFocusEn : row.complianceFocusVi}
                  </td>
                  <td className="p-3.5 text-right whitespace-nowrap space-x-2">
                    <button
                      type="button"
                      onClick={() => onSimulateModel(row.modelId)}
                      className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold hover:bg-emerald-100"
                    >
                      {isEn ? 'Simulate' : 'Mô phỏng'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenToolForModel(row.modelId)}
                      className="px-2.5 py-1 rounded-lg bg-cream-100 dark:bg-charcoal-800 text-forest-800 dark:text-slate-300 font-semibold hover:bg-forest-100"
                    >
                      {isEn ? 'Tool' : 'Công cụ'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. First-Batch Pilot Readiness Checklist + Ecosystem Connections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-slate-800 p-5 sm:p-7 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-herbal-700 dark:text-emerald-400">
                {isEn ? 'Interactive Pilot Checklist' : 'Bảng Kiểm Mẻ Thử Nghiệm Đầu Tiên'}
              </span>
              <h3 className="text-lg font-serif font-bold text-forest-950 dark:text-cream-50">
                {isEn ? 'Track Your First Small-Scale Test' : 'Đánh Dấu Chuẩn Bị Cho Lô Thử Đầu Tiên'}
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
              {completedInActive}/{activePilotSteps.length} {isEn ? 'done' : 'hoàn tất'}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['nursery', 'herbal', 'balcony_service', 'circular', 'microgreens', 'smart_agri'] as GreenModelId[]).map(
              (mId) => {
                const m = GREEN_ECONOMY_MODELS[mId];
                const active = selectedPilotModel === mId;
                return (
                  <button
                    key={mId}
                    type="button"
                    onClick={() => setSelectedPilotModel(mId)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition border ${
                      active
                        ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-950 dark:border-emerald-500'
                        : 'bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-slate-300 border-forest-100 dark:border-slate-700 hover:bg-forest-50'
                    }`}
                  >
                    {isEn ? m.titleEn.split('&')[0].trim() : m.titleVi.split('&')[0].trim()}
                  </button>
                );
              }
            )}
          </div>

          <div className="space-y-2">
            {activePilotSteps.map((step, idx) => {
              const checked = Boolean(checklistState[`${selectedPilotModel}:${idx}`]);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleToggleChecklist(idx)}
                  className={`w-full text-left p-3 rounded-2xl border flex items-start gap-3 transition ${
                    checked
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200'
                      : 'bg-cream-50/70 dark:bg-charcoal-800/60 border-forest-100 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-forest-50'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <span className={`text-xs leading-relaxed ${checked ? 'line-through opacity-80' : ''}`}>
                    {step}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-5 bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-slate-800 p-5 sm:p-7 shadow-sm space-y-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600 dark:text-terracotta-400">
              {isEn ? 'Connected Ecosystem' : 'Liên Kết Hệ Sinh Thái Yêu Trồng Cây'}
            </span>
            <h3 className="text-lg font-serif font-bold text-forest-950 dark:text-cream-50">
              {isEn ? 'Supporting Tools Across the Platform' : 'Các Công Cụ Hỗ Trợ Liên Thông'}
            </h3>
          </div>

          <div className="space-y-3">
            <Link
              to="/bds-da-dung"
              className="p-3.5 rounded-2xl bg-cream-50 dark:bg-charcoal-800/70 border border-forest-100 dark:border-slate-700 hover:border-herbal-500 transition flex items-start gap-3 group"
            >
              <Landmark className="w-5 h-5 text-terracotta-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs font-bold text-forest-950 dark:text-cream-50 group-hover:text-herbal-700">
                  {isEn ? 'Multi-Use Ecological Estates (/bds-da-dung)' : 'Bất Động Sản Đa Dụng & Sinh Thái (/bds-da-dung)'}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                  {isEn
                    ? 'If scaling beyond balconies to garden land under Land Law 2024.'
                    : 'Khi mở rộng từ ban công sang đất vườn kết hợp theo Luật Đất Đai 2024.'}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              to="/trao-doi-cay"
              className="p-3.5 rounded-2xl bg-cream-50 dark:bg-charcoal-800/70 border border-forest-100 dark:border-slate-700 hover:border-herbal-500 transition flex items-start gap-3 group"
            >
              <Repeat className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs font-bold text-forest-950 dark:text-cream-50 group-hover:text-herbal-700">
                  {isEn ? 'Plant & Seed Swap Station (/trao-doi-cay)' : 'Trạm Trao Đổi Cây & Hạt Giống (/trao-doi-cay)'}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                  {isEn
                    ? 'Exchange cuttings, test local seed demand & log 7-day biosecurity quarantine.'
                    : 'Trao đổi cành giống sạch 63 tỉnh, kèm sổ theo dõi cách ly 7 ngày an toàn.'}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              to="/bac-si-cay-trong"
              className="p-3.5 rounded-2xl bg-cream-50 dark:bg-charcoal-800/70 border border-forest-100 dark:border-slate-700 hover:border-herbal-500 transition flex items-start gap-3 group"
            >
              <Stethoscope className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs font-bold text-forest-950 dark:text-cream-50 group-hover:text-herbal-700">
                  {isEn ? 'Plant Doctor AI Clinic (/bac-si-cay-trong)' : 'Bác Sĩ Cây Trồng AI (/bac-si-cay-trong)'}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                  {isEn
                    ? 'Check fungal collar rot, pests & H15 organic dosages before losses spread.'
                    : 'Chẩn đoán sớm thối cổ rễ, rệp sáp & pha chế phẩm sinh học H15.'}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              to="/khu-vuon-cua-toi"
              className="p-3.5 rounded-2xl bg-cream-50 dark:bg-charcoal-800/70 border border-forest-100 dark:border-slate-700 hover:border-herbal-500 transition flex items-start gap-3 group"
            >
              <Leaf className="w-5 h-5 text-herbal-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs font-bold text-forest-950 dark:text-cream-50 group-hover:text-herbal-700">
                  {isEn ? 'My Digital Garden Log (/khu-vuon-cua-toi)' : 'Sổ Tay Vườn Số (/khu-vuon-cua-toi)'}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                  {isEn
                    ? 'Track watering cycles, mother plants & seasonal care tasks.'
                    : 'Ghi chép nhật ký tưới, cây mẹ và lịch chăm sóc theo mùa.'}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};
