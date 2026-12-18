import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  CalendarClock,
  Download,
  Upload,
  Stethoscope,
  Sparkles,
  Droplets,
  Package,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Coins,
  Repeat,
  Calendar
} from 'lucide-react';
import type { ClinicHistoryRecord } from '../clinic/types.ts';
import type {
  GardenAnalyticsResult,
  GardenForecastDay,
  HarvestLogRecord
} from '../../engines/garden/gardenStudioEngine.ts';
import { GARDEN_ZONES } from '../../engines/garden/gardenStudioEngine.ts';
import type { GardenTabId } from './types.ts';

interface GardenAnalyticsTabProps {
  analytics: GardenAnalyticsResult;
  forecastDays: GardenForecastDay[];
  clinicHistory: ClinicHistoryRecord[];
  harvestLogs: HarvestLogRecord[];
  isEn: boolean;
  onNavigateTab: (tab: GardenTabId) => void;
  onDownloadIcs: () => void;
  onExportBackup: () => void;
  onImportBackupFile: (file: File) => void;
}

const CATEGORY_LABELS: Record<string, { vi: string; en: string; color: string }> = {
  herb: { vi: 'Thảo dược & Gia vị', en: 'Herbs & Spices', color: 'bg-emerald-500' },
  fruit: { vi: 'Cây ăn trái ban công', en: 'Fruiting Plants', color: 'bg-amber-500' },
  veggie: { vi: 'Rau ăn lá', en: 'Leafy Vegetables', color: 'bg-lime-500' },
  flower: { vi: 'Hoa & Kiểng lá', en: 'Ornamentals & Flowers', color: 'bg-rose-500' },
  root: { vi: 'Cây củ & Dược liệu lâu năm', en: 'Roots & Perennials', color: 'bg-teal-600' }
};

export const GardenAnalyticsTab: React.FC<GardenAnalyticsTabProps> = ({
  analytics,
  forecastDays,
  clinicHistory,
  harvestLogs,
  isEn,
  onNavigateTab,
  onDownloadIcs,
  onExportBackup,
  onImportBackupFile
}) => {
  const backupInputRef = useRef<HTMLInputElement>(null);

  const ringRadius = 42;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset =
    ringCircumference - (analytics.overallHealthIndex / 100) * ringCircumference;

  const ringStrokeClass =
    analytics.healthTier === 'thriving'
      ? 'stroke-emerald-500'
      : analytics.healthTier === 'stable'
      ? 'stroke-teal-500'
      : 'stroke-amber-500';

  const activeClinicRecords = clinicHistory.filter((r) => r.status !== 'recovered').slice(0, 4);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* 1. Garden Health Overview & Smart Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Health Score Card */}
        <div className="rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-serif font-bold text-forest-950 dark:text-cream-50 flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-600" />
              <span>{isEn ? 'Garden Health Index' : 'Chỉ Số Sức Khỏe Vườn'}</span>
            </h3>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {analytics.peakSeasonCount}/{analytics.totalPlants}{' '}
              {isEn ? 'peak season' : 'vụ vàng'}
            </span>
          </div>

          <div className="flex items-center gap-5">
            <div className="relative w-28 h-28 shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle
                  cx="50"
                  cy="50"
                  r={ringRadius}
                  fill="none"
                  strokeWidth="9"
                  className="stroke-forest-100 dark:stroke-slate-800"
                />
                <circle
                  cx="50"
                  cy="50"
                  r={ringRadius}
                  fill="none"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={strokeDashoffset}
                  className={`${ringStrokeClass} transition-all duration-500`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-serif font-bold text-forest-950 dark:text-cream-50">
                  {analytics.overallHealthIndex}
                </span>
                <span className="text-[10px] font-semibold text-slate-500">/ 100</span>
              </div>
            </div>

            <div className="flex-1 space-y-2 text-xs">
              <div>
                <div className="flex justify-between mb-0.5">
                  <span className="text-slate-600 dark:text-slate-300">{isEn ? 'Moisture' : 'Độ ẩm TB'}</span>
                  <span className="font-bold text-blue-600 dark:text-blue-400">{analytics.avgMoisture}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-blue-100 dark:bg-blue-950 overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${analytics.avgMoisture}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-0.5">
                  <span className="text-slate-600 dark:text-slate-300">{isEn ? 'Nutrients' : 'Dinh dưỡng TB'}</span>
                  <span className="font-bold text-amber-600 dark:text-amber-400">{analytics.avgNutrient}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-amber-100 dark:bg-amber-950 overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: `${analytics.avgNutrient}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-0.5">
                  <span className="text-slate-600 dark:text-slate-300">{isEn ? 'Sunlight' : 'Ánh sáng TB'}</span>
                  <span className="font-bold text-yellow-600 dark:text-yellow-400">{analytics.avgSunlight}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-yellow-100 dark:bg-yellow-950 overflow-hidden">
                  <div className="h-full bg-yellow-500 rounded-full" style={{ width: `${analytics.avgSunlight}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-0.5">
                  <span className="text-slate-600 dark:text-slate-300">{isEn ? 'Soil Health' : 'Độ tơi xốp đất'}</span>
                  <span className="font-bold text-stone-700 dark:text-stone-300">{analytics.avgSoil}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
                  <div className="h-full bg-stone-500 rounded-full" style={{ width: `${analytics.avgSoil}%` }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Top 3 Priority Recommendations */}
        <div className="lg:col-span-2 rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-serif font-bold text-forest-950 dark:text-cream-50 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>{isEn ? 'Priority Action Insights' : 'Khuyến Nghị Chăm Sóc Ưu Tiên'}</span>
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {analytics.totalHarvests} {isEn ? 'harvests' : 'lần thu hoạch'} · {analytics.mintedNftCount}{' '}
              {isEn ? 'NFTs' : 'NFT'}
            </span>
          </div>

          {analytics.smartRecommendations.length === 0 ? (
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <p className="text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 font-medium">
                {isEn
                  ? 'All pots are in optimal condition! Keep logging milestone photos to build your garden history.'
                  : 'Toàn bộ chậu cây đang trong trạng thái tối ưu! Hãy tiếp tục ghi mốc nhật ký ảnh định kỳ.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {analytics.smartRecommendations.map((rec) => {
                const cardStyle =
                  rec.severity === 'urgent'
                    ? 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/70'
                    : rec.severity === 'warning'
                    ? 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/70'
                    : 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/70';

                return (
                  <div
                    key={rec.id}
                    className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 ${cardStyle}`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start gap-2">
                        <AlertTriangle
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            rec.severity === 'urgent'
                              ? 'text-rose-600'
                              : rec.severity === 'warning'
                              ? 'text-amber-600'
                              : 'text-emerald-600'
                          }`}
                        />
                        <h4 className="text-xs font-bold text-forest-950 dark:text-cream-50 leading-snug">
                          {isEn ? rec.titleEn : rec.titleVi}
                        </h4>
                      </div>
                      <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
                        {isEn ? rec.detailEn : rec.detailVi}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigateTab(rec.targetTab)}
                      className="text-[11px] font-bold text-forest-900 dark:text-emerald-300 hover:underline flex items-center gap-1 cursor-pointer self-start"
                    >
                      <span>{isEn ? 'Open section' : 'Mở mục xử lý'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* 2. 7-Day Care Forecast + iCalendar Export */}
      <div className="rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-serif font-bold text-forest-950 dark:text-cream-50 flex items-center gap-2">
              <CalendarClock className="w-5 h-5 text-blue-600" />
              <span>{isEn ? '7-Day Rolling Care Forecast' : 'Dự Báo Lịch Tưới & Bón Phân 7 Ngày Tới'}</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              {isEn
                ? 'Calculated from each pot watering/fertilizing cycle. Overdue pots appear on Today.'
                : 'Tính tự động theo chu kỳ từng chậu. Các chậu quá hạn được gom vào cột Hôm nay.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onDownloadIcs}
            className="px-4 py-2 rounded-2xl bg-forest-900 hover:bg-forest-950 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs shrink-0 cursor-pointer transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isEn ? 'Export 7-Day Calendar (.ics)' : 'Xuất Lịch Nhắc 7 Ngày (.ics)'}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {forecastDays.map((day) => {
            const isToday = day.dayOffset === 0;
            return (
              <div
                key={day.dateIso}
                className={`p-3 rounded-2xl border space-y-2 ${
                  isToday
                    ? 'bg-blue-50/70 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800'
                    : 'bg-cream-50/60 dark:bg-charcoal-800/70 border-forest-100 dark:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-forest-950 dark:text-cream-50">
                    {isToday ? (isEn ? 'Today' : 'Hôm nay') : day.dateIso.slice(5)}
                  </span>
                  <span className="px-1.5 py-0.5 rounded-md bg-white dark:bg-charcoal-900 text-[10px] font-bold text-forest-700 dark:text-slate-300 border border-forest-100 dark:border-slate-700">
                    {day.totalTasks}
                  </span>
                </div>

                {day.totalTasks === 0 ? (
                  <p className="text-[11px] text-slate-400 dark:text-slate-500 italic py-2">
                    {isEn ? 'Rest day' : 'Ngày rảnh'}
                  </p>
                ) : (
                  <div className="space-y-1.5 text-[11px]">
                    {day.waterPlants.slice(0, 3).map((wp) => (
                      <div
                        key={`w-${wp.plantId}`}
                        className="flex items-center gap-1 text-blue-800 dark:text-blue-300 truncate"
                        title={wp.plantName}
                      >
                        <Droplets className="w-3 h-3 shrink-0 text-blue-500" />
                        <span className="truncate">{wp.plantName}</span>
                      </div>
                    ))}
                    {day.waterPlants.length > 3 && (
                      <span className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold block">
                        +{day.waterPlants.length - 3} {isEn ? 'more water' : 'chậu tưới'}
                      </span>
                    )}

                    {day.fertilizePlants.slice(0, 2).map((fp) => (
                      <div
                        key={`f-${fp.plantId}`}
                        className="flex items-center gap-1 text-amber-800 dark:text-amber-300 truncate"
                        title={fp.plantName}
                      >
                        <Package className="w-3 h-3 shrink-0 text-amber-500" />
                        <span className="truncate">{fp.plantName}</span>
                      </div>
                    ))}
                    {day.fertilizePlants.length > 2 && (
                      <span className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold block">
                        +{day.fertilizePlants.length - 2} {isEn ? 'more feed' : 'chậu bón'}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Species & Zone Distributions + Clinic Health Log Bridge */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Species & Micro-Zone Breakdown */}
        <div className="rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-5">
          <h3 className="text-base font-serif font-bold text-forest-950 dark:text-cream-50">
            {isEn ? 'Species & Balcony Zone Mix' : 'Cơ Cấu Loài Cây & Tiểu Khí Hậu'}
          </h3>

          {analytics.speciesBreakdown.length > 0 ? (
            <div className="space-y-2.5 text-xs">
              {analytics.speciesBreakdown.map((item) => {
                const meta = CATEGORY_LABELS[item.category] || CATEGORY_LABELS.herb;
                return (
                  <div key={item.category}>
                    <div className="flex justify-between mb-1">
                      <span className="font-semibold text-forest-900 dark:text-cream-100">
                        {isEn ? meta.en : meta.vi}
                      </span>
                      <span className="font-bold text-slate-600 dark:text-slate-300">
                        {item.count} ({item.percent}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-cream-100 dark:bg-charcoal-800 overflow-hidden">
                      <div className={`h-full rounded-full ${meta.color}`} style={{ width: `${item.percent}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-slate-500">{isEn ? 'No plants yet.' : 'Chưa có dữ liệu cây.'}</p>
          )}

          {analytics.zoneBreakdown.length > 0 && (
            <div className="pt-3 border-t border-forest-100 dark:border-slate-800">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                {isEn ? 'Micro-Zones' : 'Phân bố vị trí'}
              </p>
              <div className="flex flex-wrap gap-2">
                {analytics.zoneBreakdown.map((zb) => {
                  const z = GARDEN_ZONES[zb.zoneId];
                  return (
                    <span
                      key={zb.zoneId}
                      className={`px-2.5 py-1 rounded-xl border text-[11px] font-semibold ${z.badgeClass}`}
                    >
                      {isEn ? z.shortEn : z.shortVi}: {zb.count} ({zb.percent}%)
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {harvestLogs.length > 0 && (
            <div className="pt-3 border-t border-forest-100 dark:border-slate-800 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {isEn ? 'Recent Harvest Ledger' : 'Nhật Ký Thu Hoạch Gần Đây'}
              </p>
              <div className="space-y-1.5 max-h-36 overflow-y-auto">
                {harvestLogs.slice(0, 5).map((log) => (
                  <div
                    key={log.id}
                    className="flex items-center justify-between text-xs px-3 py-1.5 rounded-xl bg-cream-50 dark:bg-charcoal-800"
                  >
                    <span className="font-semibold text-forest-900 dark:text-cream-100 truncate">
                      🧺 {log.plantName} ({log.date})
                    </span>
                    <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 shrink-0">
                      +{log.seedCount} 🌱 · +{log.heartsEarned} ❤️
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Plant Clinic Health Log Bridge */}
        <div className="rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-serif font-bold text-forest-950 dark:text-cream-50 flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-rose-600" />
              <span>{isEn ? 'Plant Clinic Recovery Log' : 'Sổ Theo Dõi Phục Hồi (Bác Sĩ Cây)'}</span>
            </h3>
            <Link
              to="/bac-si-cay-trong"
              className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              <span>{isEn ? 'Open Clinic' : 'Mở Phòng Khám'}</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          {activeClinicRecords.length === 0 ? (
            <div className="p-4 rounded-2xl bg-cream-50 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 space-y-2">
              <p className="text-xs text-forest-800 dark:text-slate-200 leading-relaxed">
                {isEn
                  ? 'No active disease treatment logs found on this device. Spot yellow leaves, aphids, or root rot? Diagnose in 3 seconds with H15 organic protocols.'
                  : 'Chưa có ca bệnh cây nào đang điều trị trên thiết bị này. Nếu phát hiện vàng lá, rệp sáp hoặc thối rễ, hãy chẩn đoán miễn phí chuẩn hữu cơ H15.'}
              </p>
              <Link
                to="/bac-si-cay-trong"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-forest-900 hover:bg-forest-950 text-white text-xs font-bold"
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>{isEn ? 'Run Free Diagnosis' : 'Chẩn Đoán Bệnh Cây Ngay'}</span>
              </Link>
            </div>
          ) : (
            <div className="space-y-2.5">
              {activeClinicRecords.map((rec) => {
                const totalSteps = rec.diagnosis.recovery_timeline?.length || 4;
                const doneSteps = rec.completedMilestones.length;
                return (
                  <div
                    key={rec.id}
                    className="p-3 rounded-2xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/50 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-forest-950 dark:text-cream-50 truncate">
                        {rec.plantName || (isEn ? 'Balcony Plant' : 'Cây ban công')} — {rec.diagnosis.disease_name}
                      </p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">
                        {isEn ? `Recovery milestones: ${doneSteps}/${totalSteps}` : `Tiến độ phục hồi: ${doneSteps}/${totalSteps} mốc`}
                      </p>
                    </div>
                    <Link
                      to="/bac-si-cay-trong?tab=history"
                      className="px-2.5 py-1 rounded-xl bg-white dark:bg-charcoal-800 border border-rose-200 dark:border-rose-800 text-[11px] font-bold text-rose-700 dark:text-rose-300 shrink-0 hover:bg-rose-50"
                    >
                      {isEn ? 'Track' : 'Theo dõi'}
                    </Link>
                  </div>
                );
              })}
            </div>
          )}

          {/* JSON Backup & Restore Panel */}
          <div className="pt-4 border-t border-forest-100 dark:border-slate-800 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-forest-900 dark:text-cream-100">
              {isEn ? 'Garden Data Backup & Portability (JSON)' : 'Sao Lưu & Khôi Phục Dữ Liệu Vườn (JSON)'}
            </h4>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              {isEn
                ? 'Export your entire garden profile, plants, photo diary metadata, micro-zones, and harvest ledger to a portable JSON file.'
                : 'Xuất toàn bộ hồ sơ vườn, danh sách cây, nhật ký ảnh, phân khu và lịch sử thu hoạch ra file JSON để lưu trữ hoặc chuyển thiết bị.'}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onExportBackup}
                className="px-3.5 py-2 rounded-xl bg-forest-900 hover:bg-forest-950 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isEn ? 'Export Backup (.json)' : 'Xuất Sao Lưu (.json)'}</span>
              </button>

              <input
                ref={backupInputRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    onImportBackupFile(file);
                    e.target.value = '';
                  }
                }}
              />
              <button
                type="button"
                onClick={() => backupInputRef.current?.click()}
                className="px-3.5 py-2 rounded-xl bg-cream-50 dark:bg-charcoal-800 hover:bg-forest-50 border border-forest-200 dark:border-slate-700 text-forest-900 dark:text-cream-100 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
              >
                <Upload className="w-3.5 h-3.5 text-emerald-600" />
                <span>{isEn ? 'Restore from JSON' : 'Khôi Phục Từ JSON'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Ecosystem Quick Bridges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Link
          to="/bac-si-cay-trong"
          className="p-4 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 hover:border-emerald-400 transition flex items-start gap-3"
        >
          <Stethoscope className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-forest-950 dark:text-cream-50">
              {isEn ? 'Plant Doctor AI' : 'Bác Sĩ Cây Trồng'}
            </p>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
              {isEn ? '32+ disorders & H15 organic mixer' : 'Chẩn đoán 32+ bệnh & pha chế H15'}
            </p>
          </div>
        </Link>

        <Link
          to="/trao-doi-cay"
          className="p-4 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 hover:border-emerald-400 transition flex items-start gap-3"
        >
          <Repeat className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-forest-950 dark:text-cream-50">
              {isEn ? 'Community Plant Swap' : 'Trạm Trao Đổi Cây'}
            </p>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
              {isEn ? 'Share cuttings & seeds (H8 privacy)' : 'Đổi cành giâm & hạt giống 3 miền'}
            </p>
          </div>
        </Link>

        <Link
          to="/lich-nong-vu"
          className="p-4 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 hover:border-emerald-400 transition flex items-start gap-3"
        >
          <Calendar className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-forest-950 dark:text-cream-50">
              {isEn ? '3-Region Calendar' : 'Lịch Nông Vụ 3 Miền'}
            </p>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
              {isEn ? '24 solar terms & harvest planner' : '24 tiết khí & máy tính ngày thu hoạch'}
            </p>
          </div>
        </Link>

        <Link
          to="/kiem-tien-tu-vuon"
          className="p-4 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 hover:border-emerald-400 transition flex items-start gap-3"
        >
          <Coins className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-forest-950 dark:text-cream-50">
              {isEn ? 'Green Economy Studio' : 'Kinh Tế Xanh Từ Vườn'}
            </p>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
              {isEn ? 'Pilot cost simulator & 144+ guides' : 'Mô phỏng chi phí & 144+ cẩm nang'}
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
};
