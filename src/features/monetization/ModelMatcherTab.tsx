import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Sun,
  Clock,
  DollarSign,
  Target,
  Home,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Calculator
} from 'lucide-react';
import {
  GrowerGoal,
  GrowerProfileInput,
  HousingType,
  scoreModelsForProfile,
  SunlightLevel
} from '../../engines/monetization/greenEconomyHubEngine.ts';
import {
  getSavedGrowerProfile,
  saveGrowerProfile
} from '../../services/greenEconomyStoreService.ts';

interface ModelMatcherTabProps {
  isEn: boolean;
  onSimulateRecommendation: (
    modelId: GrowerProfileInput['primaryGoal'] extends string ? any : never,
    areaSqm: number,
    hoursPerWeek: number,
    suggestedUnits: number
  ) => void;
}

const DEFAULT_PROFILE: GrowerProfileInput = {
  areaSqm: 4,
  sunlightLevel: 'medium',
  hoursPerWeek: 4,
  budgetVnd: 800000,
  primaryGoal: 'side_income',
  housingType: 'apartment_balcony'
};

export const ModelMatcherTab: React.FC<ModelMatcherTabProps> = ({
  isEn,
  onSimulateRecommendation
}) => {
  const [profile, setProfile] = useState<GrowerProfileInput>(
    () => getSavedGrowerProfile() || DEFAULT_PROFILE
  );

  const updateProfile = <K extends keyof GrowerProfileInput>(
    field: K,
    value: GrowerProfileInput[K]
  ) => {
    setProfile((prev) => {
      const next = { ...prev, [field]: value };
      saveGrowerProfile(next);
      return next;
    });
  };

  const recommendations = useMemo(() => scoreModelsForProfile(profile), [profile]);
  const topMatch = recommendations[0];

  return (
    <div className="space-y-8">
      {/* Intake Form */}
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-slate-800 p-5 sm:p-8 shadow-sm space-y-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800 mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>
              {isEn
                ? 'Deterministic Balcony & Resource Matcher'
                : 'Bộ Gợi Ý Theo Điều Kiện Thực Tế Ban Công'}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-forest-950 dark:text-cream-50">
            {isEn
              ? 'Find the Most Practical Track for Your Space & Time'
              : 'Chọn Mô Hình Phù Hợp Với Nắng, Diện Tích & Quỹ Giờ Của Bạn'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Primary Goal */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-forest-900 dark:text-cream-100 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-herbal-600" />
              <span>{isEn ? 'Primary Objective' : 'Mục tiêu ưu tiên'}</span>
            </label>
            <select
              value={profile.primaryGoal}
              onChange={(e) => updateProfile('primaryGoal', e.target.value as GrowerGoal)}
              className="w-full rounded-2xl border border-forest-100 dark:border-slate-700 bg-cream-50 dark:bg-charcoal-800 px-3.5 py-2.5 text-xs font-semibold text-forest-950 dark:text-cream-100"
            >
              <option value="save_cost">
                {isEn ? 'Cut household grocery & herb costs' : 'Tiết kiệm rau gia vị sạch cho gia đình'}
              </option>
              <option value="side_income">
                {isEn ? 'Test small-batch local side income' : 'Thử nghiệm bán lô nhỏ tăng thu nhập'}
              </option>
              <option value="zero_waste">
                {isEn ? 'Recycle kitchen waste into compost' : 'Tái chế rác bếp thành phân hữu cơ'}
              </option>
              <option value="service_skill">
                {isEn ? 'Build balcony setup consulting skills' : 'Làm dịch vụ thiết kế & setup ban công'}
              </option>
              <option value="automation">
                {isEn ? 'Automate watering & monitor sensors' : 'Tự động hóa tưới & cảm biến IoT'}
              </option>
            </select>
          </div>

          {/* Sunlight Level */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-forest-900 dark:text-cream-100 flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5 text-amber-500" />
              <span>{isEn ? 'Direct Sunlight / Day' : 'Lượng nắng trực tiếp mỗi ngày'}</span>
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'low', vi: '< 2 giờ', en: '< 2 hrs' },
                  { id: 'medium', vi: '2–5 giờ', en: '2–5 hrs' },
                  { id: 'high', vi: '> 5 giờ', en: '> 5 hrs' }
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateProfile('sunlightLevel', opt.id as SunlightLevel)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition ${
                    profile.sunlightLevel === opt.id
                      ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-950'
                      : 'bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-slate-300 border-forest-100 dark:border-slate-700'
                  }`}
                >
                  {isEn ? opt.en : opt.vi}
                </button>
              ))}
            </div>
          </div>

          {/* Housing Type */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-forest-900 dark:text-cream-100 flex items-center gap-1.5">
              <Home className="w-3.5 h-3.5 text-blue-500" />
              <span>{isEn ? 'Space Type' : 'Loại không gian trồng'}</span>
            </label>
            <select
              value={profile.housingType}
              onChange={(e) => updateProfile('housingType', e.target.value as HousingType)}
              className="w-full rounded-2xl border border-forest-100 dark:border-slate-700 bg-cream-50 dark:bg-charcoal-800 px-3.5 py-2.5 text-xs font-semibold text-forest-950 dark:text-cream-100"
            >
              <option value="apartment_balcony">
                {isEn ? 'Apartment balcony' : 'Ban công căn hộ chung cư'}
              </option>
              <option value="townhouse_rooftop">
                {isEn ? 'Townhouse terrace / rooftop' : 'Sân thượng / ban công nhà phố'}
              </option>
              <option value="garden_yard">
                {isEn ? 'Ground yard / garden corner' : 'Sân vườn mặt đất'}
              </option>
            </select>
          </div>

          {/* Area */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-forest-900 dark:text-cream-100">
              <span>{isEn ? 'Usable Space (m²)' : 'Diện tích sử dụng (m²)'}</span>
              <span className="text-herbal-700 dark:text-emerald-400">{profile.areaSqm} m²</span>
            </div>
            <input
              type="range"
              min={1}
              max={25}
              step={0.5}
              value={profile.areaSqm}
              onChange={(e) => updateProfile('areaSqm', Number(e.target.value))}
              className="w-full h-2 bg-forest-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-herbal-600"
            />
          </div>

          {/* Weekly Hours */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-forest-900 dark:text-cream-100">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-herbal-600" />
                {isEn ? 'Weekly Care Hours' : 'Thời gian chăm sóc/tuần'}
              </span>
              <span className="text-herbal-700 dark:text-emerald-400">
                {profile.hoursPerWeek} {isEn ? 'hrs' : 'giờ'}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={15}
              step={0.5}
              value={profile.hoursPerWeek}
              onChange={(e) => updateProfile('hoursPerWeek', Number(e.target.value))}
              className="w-full h-2 bg-forest-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-herbal-600"
            />
          </div>

          {/* Pilot Budget */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-forest-900 dark:text-cream-100">
              <span className="flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-amber-600" />
                {isEn ? 'Starter Pilot Budget' : 'Ngân sách thử nghiệm'}
              </span>
              <span className="text-amber-700 dark:text-amber-400">
                {isEn
                  ? `$${Math.round(profile.budgetVnd / 25000)}`
                  : `${(profile.budgetVnd / 1000).toLocaleString('vi-VN')}k đ`}
              </span>
            </div>
            <input
              type="range"
              min={200000}
              max={5000000}
              step={100000}
              value={profile.budgetVnd}
              onChange={(e) => updateProfile('budgetVnd', Number(e.target.value))}
              className="w-full h-2 bg-amber-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-600"
            />
          </div>
        </div>
      </div>

      {/* Top Match Highlight */}
      {topMatch && (
        <div className="rounded-3xl bg-gradient-to-br from-forest-900 via-forest-950 to-charcoal-900 text-white p-6 sm:p-8 shadow-md border border-emerald-800/40 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500 text-forest-950 text-xs font-extrabold uppercase">
                {isEn ? 'Best Match for Your Setup' : 'Phù Hợp Nhất Hiện Tại'} · {topMatch.score}/100
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold">
              {isEn ? topMatch.model.titleEn : topMatch.model.titleVi}
            </h3>
            <p className="text-xs sm:text-sm text-forest-100 leading-relaxed">
              {isEn ? topMatch.model.taglineEn : topMatch.model.taglineVi}
            </p>
            <div className="p-3 rounded-2xl bg-white/10 border border-white/15 text-xs text-emerald-100">
              <strong>{isEn ? 'Suggested First Step: ' : 'Bước khởi động gợi ý: '}</strong>
              <span>{isEn ? topMatch.suggestedFirstStepEn : topMatch.suggestedFirstStepVi}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                onSimulateRecommendation(
                  topMatch.model.id,
                  profile.areaSqm,
                  profile.hoursPerWeek,
                  topMatch.suggestedUnits
                )
              }
              className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-forest-950 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition shadow-md"
            >
              <Calculator className="w-4 h-4" />
              <span>
                {isEn
                  ? `Simulate ${topMatch.suggestedUnits} ${topMatch.model.unitLabelEn}`
                  : `Mô Phỏng Ngay (${topMatch.suggestedUnits} ${topMatch.model.unitLabelVi})`}
              </span>
            </button>

            {topMatch.model.categorySlug && (
              <Link
                to={`/${topMatch.model.categorySlug}`}
                className="px-5 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition"
              >
                <span>{isEn ? 'Open Category Guides' : 'Đọc Cẩm Nang Chuyên Mục'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Ranked List of All 7 Models */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {recommendations.map((rec, idx) => (
          <div
            key={rec.model.id}
            className="bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-slate-800 p-5 shadow-sm flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  #{idx + 1} · {isEn ? rec.model.starterCapitalBandEn : rec.model.starterCapitalBandVi}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
                  {rec.score}/100
                </span>
              </div>

              <div>
                <h4 className="text-base sm:text-lg font-serif font-bold text-forest-950 dark:text-cream-50">
                  {isEn ? rec.model.titleEn : rec.model.titleVi}
                </h4>
                <div className="mt-2 h-1.5 w-full rounded-full bg-cream-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-herbal-600 dark:bg-emerald-500 rounded-full"
                    style={{ width: `${rec.score}%` }}
                  />
                </div>
              </div>

              <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                {(isEn ? rec.reasonsEn : rec.reasonsVi).map((r, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>

              {rec.watchoutsVi.length > 0 && (
                <ul className="space-y-1 text-xs text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/30 p-3 rounded-2xl border border-amber-200/70 dark:border-amber-800/60">
                  {(isEn ? rec.watchoutsEn : rec.watchoutsVi).map((w, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="pt-3 border-t border-forest-100 dark:border-slate-800 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() =>
                  onSimulateRecommendation(
                    rec.model.id,
                    profile.areaSqm,
                    profile.hoursPerWeek,
                    rec.suggestedUnits
                  )
                }
                className="px-3.5 py-2 rounded-xl bg-forest-900 hover:bg-forest-800 dark:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5 transition"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>{isEn ? 'Load into Simulator' : 'Nạp Vào Mô Phỏng'}</span>
              </button>

              {rec.model.categorySlug && (
                <Link
                  to={`/${rec.model.categorySlug}`}
                  className="text-xs font-bold text-herbal-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
                >
                  <span>{isEn ? 'Explore Silo' : 'Xem chuyên mục'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
