import React, { useMemo, useState } from 'react';
import {
  Beaker,
  Search,
  ShieldCheck,
  AlertTriangle,
  Clock,
  X as CloseIcon,
  ArrowRight,
  Droplets,
  BookOpen,
} from 'lucide-react';
import { ORGANIC_RECIPES } from '../../data/organicRecipes.ts';
import { PLANT_DISEASES } from '../../data/plantDiseases.ts';
import { calculateOrganicDosage } from '../../engines/clinic/diagnosticEngine.ts';
import { normalizeVietnamese } from '../../utils/searchUtils.ts';
import type { DiseaseCategory, PlantDiseaseEntry } from './types.ts';

interface DiseaseEncyclopediaTabProps {
  selectedRecipeId: string;
  onSelectRecipeId: (id: string) => void;
  onUseDiseaseInStudio: (disease: PlantDiseaseEntry) => void;
  isEn: boolean;
}

export const DiseaseEncyclopediaTab: React.FC<DiseaseEncyclopediaTabProps> = ({
  selectedRecipeId,
  onSelectRecipeId,
  onUseDiseaseInStudio,
  isEn,
}) => {
  const [volumeLiters, setVolumeLiters] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<DiseaseCategory | 'all'>('all');
  const [activeDisease, setActiveDisease] = useState<PlantDiseaseEntry | null>(null);

  const dosageResult = useMemo(
    () => calculateOrganicDosage(selectedRecipeId, volumeLiters),
    [selectedRecipeId, volumeLiters]
  );

  const categoryOptions: Array<{
    id: DiseaseCategory | 'all';
    labelVi: string;
    labelEn: string;
  }> = [
    { id: 'all', labelVi: `Tất cả (${PLANT_DISEASES.length})`, labelEn: `All (${PLANT_DISEASES.length})` },
    { id: 'pest', labelVi: 'Sâu & Chích hút', labelEn: 'Pests' },
    { id: 'fungal', labelVi: 'Nấm bệnh', labelEn: 'Fungal' },
    { id: 'bacterial_viral', labelVi: 'Vi khuẩn & Virus', labelEn: 'Bacterial & Viral' },
    { id: 'nutrient', labelVi: 'Thiếu dinh dưỡng', labelEn: 'Nutrient Deficiency' },
    { id: 'environmental', labelVi: 'Môi trường & Sinh lý', labelEn: 'Environmental' },
  ];

  const filteredDiseases = useMemo(() => {
    const qNorm = normalizeVietnamese(searchQuery);
    return PLANT_DISEASES.filter((d) => {
      if (categoryFilter !== 'all' && d.category !== categoryFilter) return false;
      if (!qNorm) return true;
      const haystack = normalizeVietnamese(
        [
          d.nameVi,
          d.nameEn,
          d.scientificName,
          ...d.keywords,
          ...d.commonHosts,
          ...d.visualSignsVi,
          ...d.visualSignsEn,
        ].join(' ')
      );
      return haystack.includes(qNorm);
    });
  }, [categoryFilter, searchQuery]);

  const getCategoryLabel = (cat: DiseaseCategory): string => {
    switch (cat) {
      case 'pest':
        return isEn ? 'Pest' : 'Sâu hại';
      case 'fungal':
        return isEn ? 'Fungal' : 'Nấm bệnh';
      case 'bacterial_viral':
        return isEn ? 'Bacteria/Virus' : 'Vi khuẩn/Virus';
      case 'nutrient':
        return isEn ? 'Nutrient' : 'Dinh dưỡng';
      case 'environmental':
        return isEn ? 'Environment' : 'Môi trường';
    }
  };

  return (
    <div className="space-y-6">
      {/* Section A: Interactive H15 Organic Dosage Calculator */}
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-4 sm:p-6 border border-emerald-200 dark:border-emerald-800/70 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-forest-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Beaker className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg text-forest-950 dark:text-cream-50">
                {isEn ? 'H15 Organic Remedy Dosage Calculator' : 'Máy Tính Pha Chế Phẩm Hữu Cơ Chuẩn H15'}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {isEn
                  ? 'Select a botanical formula and your sprayer volume to calculate exact safe measurements.'
                  : 'Chọn công thức sinh học và dung tích bình xịt của bạn để tự động quy đổi ml / gam chính xác.'}
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 text-[11px] font-semibold border border-emerald-200 dark:border-emerald-800 w-fit">
            {isEn ? 'Zero Toxic Chemicals' : '100% An Toàn Sinh Học'}
          </span>
        </div>

        {/* Recipe Selector Pills */}
        <div className="flex flex-wrap gap-1.5">
          {ORGANIC_RECIPES.map((rec) => {
            const active = rec.id === selectedRecipeId;
            return (
              <button
                key={rec.id}
                type="button"
                onClick={() => onSelectRecipeId(rec.id)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition border ${
                  active
                    ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-900 dark:border-emerald-600 shadow-sm'
                    : 'bg-cream-100 dark:bg-charcoal-800 text-forest-900 dark:text-slate-200 border-forest-100 dark:border-slate-700 hover:border-herbal-500'
                }`}
              >
                {isEn ? rec.nameEn : rec.nameVi}
              </button>
            );
          })}
        </div>

        {dosageResult && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
            {/* Left: Volume Input & Calculated Ingredients */}
            <div className="lg:col-span-6 space-y-3">
              <div className="p-3.5 rounded-2xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 space-y-2.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <label className="text-xs font-bold text-forest-950 dark:text-cream-50 flex items-center gap-1.5">
                    <Droplets className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                    <span>{isEn ? 'Sprayer / Water Volume (Liters):' : 'Dung tích bình pha (Lít nước):'}</span>
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[0.5, 1, 2, 5, 10].map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setVolumeLiters(v)}
                        className={`px-2 py-1 rounded-lg text-[11px] font-mono font-bold transition border ${
                          volumeLiters === v
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white dark:bg-charcoal-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {v}L
                      </button>
                    ))}
                    <input
                      type="number"
                      min={0.25}
                      max={50}
                      step={0.25}
                      value={volumeLiters}
                      onChange={(e) => setVolumeLiters(parseFloat(e.target.value) || 1)}
                      className="w-16 px-2 py-1 rounded-lg bg-white dark:bg-charcoal-900 border border-slate-300 dark:border-slate-600 text-xs font-mono text-center text-forest-950 dark:text-cream-50"
                    />
                  </div>
                </div>

                <div className="divide-y divide-forest-100 dark:divide-slate-700 bg-white dark:bg-charcoal-900 rounded-xl border border-forest-100 dark:border-slate-700">
                  {dosageResult.ingredients.map((ing, idx) => (
                    <div
                      key={idx}
                      className="px-3 py-2.5 flex items-center justify-between gap-3 text-xs"
                    >
                      <span className="text-slate-800 dark:text-slate-200 font-medium">
                        {isEn ? ing.nameEn : ing.nameVi}
                      </span>
                      <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 shrink-0 text-sm">
                        {ing.totalAmount} {isEn ? ing.unitEn : ing.unitVi}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-[11px] text-amber-900 dark:text-amber-200 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong>{isEn ? 'Safety Caution: ' : 'Lưu ý an toàn: '}</strong>
                  {isEn ? dosageResult.recipe.warningsEn : dosageResult.recipe.warningsVi}
                </span>
              </div>
            </div>

            {/* Right: Mixing Instructions & Timing */}
            <div className="lg:col-span-6 p-4 rounded-2xl bg-emerald-50/50 dark:bg-charcoal-800 border border-emerald-200/80 dark:border-slate-700 space-y-3 text-xs">
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                {isEn ? dosageResult.recipe.summaryEn : dosageResult.recipe.summaryVi}
              </p>

              <div>
                <p className="font-bold text-forest-950 dark:text-cream-50 mb-1">
                  {isEn ? 'Preparation Steps:' : 'Cách pha chế chuẩn:'}
                </p>
                <ol className="list-decimal list-inside space-y-1 text-slate-700 dark:text-slate-300">
                  {(isEn ? dosageResult.recipe.prepStepsEn : dosageResult.recipe.prepStepsVi).map(
                    (step, i) => (
                      <li key={i}>{step}</li>
                    )
                  )}
                </ol>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-emerald-200/70 dark:border-slate-700 text-[11px]">
                <div className="p-2 rounded-xl bg-white dark:bg-charcoal-900 border border-emerald-100 dark:border-slate-700">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400 block">
                    {isEn ? 'Spray Time' : 'Giờ phun'}
                  </span>
                  <span className="text-slate-700 dark:text-slate-300">
                    {isEn
                      ? dosageResult.recipe.applicationTimingEn
                      : dosageResult.recipe.applicationTimingVi}
                  </span>
                </div>
                <div className="p-2 rounded-xl bg-white dark:bg-charcoal-900 border border-emerald-100 dark:border-slate-700">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400 block">
                    {isEn ? 'Frequency' : 'Tần suất'}
                  </span>
                  <span className="text-slate-700 dark:text-slate-300">
                    {isEn ? dosageResult.recipe.frequencyEn : dosageResult.recipe.frequencyVi}
                  </span>
                </div>
                <div className="p-2 rounded-xl bg-white dark:bg-charcoal-900 border border-emerald-100 dark:border-slate-700">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {isEn ? 'Harvest Wait (PHI)' : 'Cách ly thu hoạch'}
                  </span>
                  <span className="text-slate-700 dark:text-slate-300 font-semibold">
                    {dosageResult.recipe.phiDays === 0
                      ? isEn
                        ? '0 days (after rinse)'
                        : '0 ngày (rửa sạch)'
                      : isEn
                      ? `${dosageResult.recipe.phiDays} day(s)`
                      : `${dosageResult.recipe.phiDays} ngày`}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Section B: Searchable 32-Disease Atlas */}
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-4 sm:p-6 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-herbal-600 dark:text-emerald-400" />
            <h2 className="font-serif font-bold text-lg text-forest-950 dark:text-cream-50">
              {isEn
                ? `Urban Plant Disorder Atlas (${PLANT_DISEASES.length} Profiles)`
                : `Tra Cứu Kho Bệnh & Dinh Dưỡng Cây Phố (${PLANT_DISEASES.length} Hồ Sơ)`}
            </h2>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isEn
                  ? 'Search disease, host (tomato, rose), or sign...'
                  : 'Tìm tên bệnh, cây (ổi, cà chua, hồng), triệu chứng...'
              }
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 text-xs text-forest-950 dark:text-cream-100 focus:outline-none focus:ring-2 focus:ring-herbal-500"
            />
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap gap-1.5">
          {categoryOptions.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition border ${
                categoryFilter === cat.id
                  ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-900 dark:border-emerald-600'
                  : 'bg-cream-100 dark:bg-charcoal-800 text-slate-700 dark:text-slate-300 border-forest-100 dark:border-slate-700 hover:border-herbal-500'
              }`}
            >
              {isEn ? cat.labelEn : cat.labelVi}
            </button>
          ))}
        </div>

        {/* Disease Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredDiseases.map((disease) => (
            <div
              key={disease.id}
              onClick={() => setActiveDisease(disease)}
              className="p-4 rounded-2xl bg-cream-100/70 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 hover:border-herbal-500 transition cursor-pointer flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-forest-100 dark:bg-slate-700 text-forest-800 dark:text-slate-200">
                    {getCategoryLabel(disease.category)}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      disease.severity === 'high'
                        ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                        : disease.severity === 'medium'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                        : 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300'
                    }`}
                  >
                    {disease.severity === 'high'
                      ? isEn
                        ? 'High'
                        : 'Cao'
                      : disease.severity === 'medium'
                      ? isEn
                        ? 'Moderate'
                        : 'TB'
                      : isEn
                      ? 'Low'
                      : 'Nhẹ'}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif font-bold text-sm text-forest-950 dark:text-cream-50">
                    {isEn ? disease.nameEn : disease.nameVi}
                  </h3>
                  <p className="text-[10px] italic text-slate-500 dark:text-slate-400">
                    {disease.scientificName}
                  </p>
                </div>

                <p className="text-[11px] text-slate-700 dark:text-slate-300 line-clamp-2 leading-relaxed">
                  {isEn ? disease.visualSignsEn[0] : disease.visualSignsVi[0]}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-forest-100 dark:border-slate-700 text-[11px]">
                <span className="text-slate-500 dark:text-slate-400 truncate max-w-[65%]">
                  {disease.commonHosts.slice(0, 3).join(', ')}
                </span>
                <span className="font-semibold text-herbal-700 dark:text-emerald-400 flex items-center gap-0.5 shrink-0">
                  {isEn ? 'Protocol' : 'Xem phác đồ'}
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Disease Detail Modal */}
      {activeDisease && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-charcoal-900 rounded-3xl max-w-2xl w-full p-5 sm:p-7 shadow-2xl border border-forest-100 dark:border-slate-700 max-h-[90vh] overflow-y-auto space-y-4 relative">
            <button
              type="button"
              onClick={() => setActiveDisease(null)}
              aria-label={isEn ? 'Close' : 'Đóng'}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-cream-100 hover:bg-forest-50 dark:hover:bg-charcoal-800"
            >
              <CloseIcon className="w-5 h-5" />
            </button>

            <div className="pr-8">
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                  {getCategoryLabel(activeDisease.category)}
                </span>
                {activeDisease.contagious && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300">
                    {isEn ? 'Contagious' : 'Lây lan chậu'}
                  </span>
                )}
              </div>
              <h3 className="font-serif font-bold text-xl text-forest-950 dark:text-cream-50">
                {isEn ? activeDisease.nameEn : activeDisease.nameVi}
              </h3>
              <p className="text-xs italic text-slate-500 dark:text-slate-400">
                {activeDisease.scientificName} • {isEn ? 'Common hosts: ' : 'Hay gặp trên: '}
                {activeDisease.commonHosts.join(', ')}
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <p className="font-bold text-forest-950 dark:text-cream-50 mb-1">
                  {isEn ? 'Visual Signs:' : 'Dấu hiệu nhận biết:'}
                </p>
                <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300">
                  {(isEn ? activeDisease.visualSignsEn : activeDisease.visualSignsVi).map((v, i) => (
                    <li key={i}>{v}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-1.5">
                <p className="font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{isEn ? 'H15 Organic Protocol:' : 'Phác Đồ Điều Trị Hữu Cơ H15:'}</span>
                </p>
                <ol className="list-decimal list-inside space-y-1 text-slate-800 dark:text-slate-200">
                  {(isEn ? activeDisease.organicProtocolEn : activeDisease.organicProtocolVi).map(
                    (step, i) => (
                      <li key={i}>{step}</li>
                    )
                  )}
                </ol>
              </div>

              <p className="text-slate-700 dark:text-slate-300">
                <strong>{isEn ? 'Safety Note: ' : 'Lưu ý an toàn: '}</strong>
                {isEn ? activeDisease.safetyNoteEn : activeDisease.safetyNoteVi}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-forest-100 dark:border-slate-800">
              {activeDisease.recommendedRecipeIds[0] ? (
                <button
                  type="button"
                  onClick={() => {
                    onSelectRecipeId(activeDisease.recommendedRecipeIds[0]);
                    setActiveDisease(null);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 text-xs font-semibold flex items-center gap-1.5"
                >
                  <Beaker className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Open Dosage Calculator' : 'Mở Máy Tính Pha Chế'}</span>
                </button>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={() => {
                  onUseDiseaseInStudio(activeDisease);
                  setActiveDisease(null);
                }}
                className="px-4 py-2 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1.5"
              >
                <span>{isEn ? 'Load Into Clinic Studio' : 'Đưa Vào Phòng Khám'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
