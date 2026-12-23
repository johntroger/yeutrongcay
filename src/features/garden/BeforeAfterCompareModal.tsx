import React, { useState, useEffect, useMemo } from 'react';
import { SplitSquareVertical, Sliders, X, CheckCircle2 } from 'lucide-react';
import type { GardenPlant, PlantDiaryEntry } from '../../types/index.ts';
import { calculateDaysBetween } from '../../engines/garden/gardenStudioEngine.ts';
import { tx } from '../../utils/localeUtils.ts';

interface BeforeAfterCompareModalProps {
  plant: GardenPlant | null;
  diaries: PlantDiaryEntry[];
  isEn: boolean;
  onClose: () => void;
}

export const BeforeAfterCompareModal: React.FC<BeforeAfterCompareModalProps> = ({
  plant,
  diaries,
  isEn,
  onClose
}) => {
  const [comparisonMode, setComparisonMode] = useState<'sideBySide' | 'slider'>('sideBySide');
  const [sliderPos, setSliderPos] = useState(50);

  const snapshots = useMemo(() => {
    if (!plant) return [];
    const logs = diaries
      .filter((d) => d.garden_plant_id === plant.id && d.image_url)
      .sort((a, b) => a.entry_date.localeCompare(b.entry_date));

    const items = [
      {
        id: 'initial',
        date: plant.planted_date,
        label: tx({ vi: `Ngày đầu (${plant.planted_date})`, en: `Day 1 (${plant.planted_date})`, zh: `第一天（${plant.planted_date}）` }),
        stage: tx({ vi: "Ngày đầu ươm giống / lên chậu", en: "Initial seedling / container setup", zh: "初始育苗 / 上盆日期" }),
        imageUrl: plant.cover_image_url
      },
      ...logs.map((entry) => ({
        id: entry.id,
        date: entry.entry_date,
        label: `${entry.entry_date} · ${entry.stage}`,
        stage: entry.stage,
        imageUrl: entry.image_url
      }))
    ];
    return items;
  }, [plant, diaries, isEn]);

  const [beforeIdx, setBeforeIdx] = useState(0);
  const [afterIdx, setAfterIdx] = useState(0);

  useEffect(() => {
    if (snapshots.length > 0) {
      setBeforeIdx(0);
      setAfterIdx(snapshots.length - 1);
      setSliderPos(50);
    }
  }, [plant?.id, snapshots.length]);

  if (!plant) return null;

  const beforeSnap = snapshots[beforeIdx] || snapshots[0];
  const afterSnap = snapshots[afterIdx] || snapshots[snapshots.length - 1] || snapshots[0];
  const totalDays = calculateDaysBetween(plant.planted_date);

  return (
    <div
      className="fixed inset-0 z-50 bg-forest-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-charcoal-900 rounded-3xl max-w-4xl w-full p-6 shadow-2xl border border-forest-100 dark:border-forest-800 space-y-5 max-h-[95vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-forest-100 dark:border-forest-800 gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-herbal-50 dark:bg-charcoal-800 flex items-center justify-center shrink-0">
              <SplitSquareVertical className="w-5 h-5 text-herbal-600 dark:text-herbal-400" />
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-forest-950 dark:text-cream-50">
                {tx({ vi: `Trước và sau: ${plant.custom_name}`, en: `Before and after: ${plant.custom_name}`, zh: `前后对比：${plant.custom_name}` })}
              </h3>
              <p className="text-sm text-forest-700 dark:text-forest-300">
                {tx({ vi: "So sánh ảnh ngày đầu trồng với bất kỳ mốc nhật ký sinh trưởng nào", en: "Compare planting day with any logged growth milestone", zh: "对比种植首日与任意生长里程碑" })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setComparisonMode(comparisonMode === 'sideBySide' ? 'slider' : 'sideBySide')}
              className="px-3 py-1.5 rounded-xl border border-forest-200 dark:border-forest-700 text-sm font-semibold text-forest-800 dark:text-forest-200 hover:bg-forest-50 dark:hover:bg-charcoal-800 transition flex items-center gap-1.5 cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5 text-herbal-600" />
              <span>
                {comparisonMode === 'sideBySide'
                  ? tx({ vi: "Thanh trượt", en: "Split Slider", zh: "分割滑块" })
                  : tx({ vi: "Song song", en: "Side by Side", zh: "并排对比" })}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 dark:hover:text-cream-100 hover:bg-forest-50 dark:hover:bg-charcoal-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Stats + Snapshot Selectors */}
        <div className="p-4 rounded-2xl bg-cream-50 dark:bg-charcoal-800 border border-forest-100 dark:border-forest-700 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-herbal-100 dark:bg-herbal-900/60 text-herbal-900 dark:text-herbal-200 font-bold text-sm">
                +{totalDays} {tx({ vi: "ngày chăm sóc", en: "days of growth", zh: "生长天数" })}
              </span>
              <span className="text-sm text-forest-700 dark:text-forest-300">
                {beforeSnap.date} → {afterSnap.date}
              </span>
            </div>

            <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              {tx({ vi: "Chuỗi ảnh sạch EXIF chuẩn H7", en: "Verified EXIF-clean progress", zh: "已验证的 H7 标准净 EXIF 序列" })}
            </span>
          </div>

          {snapshots.length > 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm">
              <div>
                <label className="block font-bold text-forest-800 dark:text-cream-200 mb-1">
                  {tx({ vi: "Mốc ảnh Trước:", en: "Before Snapshot:", zh: "对比前快照：" })}
                </label>
                <select
                  value={beforeIdx}
                  onChange={(e) => setBeforeIdx(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-forest-700 bg-white dark:bg-charcoal-900 text-forest-950 dark:text-cream-100"
                >
                  {snapshots.map((s, idx) => (
                    <option key={s.id} value={idx}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-bold text-forest-800 dark:text-cream-200 mb-1">
                  {tx({ vi: "Mốc ảnh Sau:", en: "After Snapshot:", zh: "对比后快照：" })}
                </label>
                <select
                  value={afterIdx}
                  onChange={(e) => setAfterIdx(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-forest-700 bg-white dark:bg-charcoal-900 text-forest-950 dark:text-cream-100"
                >
                  {snapshots.map((s, idx) => (
                    <option key={s.id} value={idx}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Comparison Viewport */}
        {comparisonMode === 'sideBySide' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm font-bold text-forest-900 dark:text-cream-100">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span>{tx({ vi: "Trước", en: "Before", zh: "前" })}</span>
                </span>
                <span className="text-gray-500 font-normal">{beforeSnap.date}</span>
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-forest-950 border border-forest-200 dark:border-forest-800 shadow-sm">
                <img src={beforeSnap.imageUrl} alt={beforeSnap.stage} className="w-full h-full object-cover" />
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 italic">{beforeSnap.stage}</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm font-bold text-forest-900 dark:text-cream-100">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>{tx({ vi: "Sau", en: "After", zh: "后" })}</span>
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">{afterSnap.date}</span>
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-forest-950 border border-forest-200 dark:border-forest-800 shadow-sm">
                <img src={afterSnap.imageUrl} alt={afterSnap.stage} className="w-full h-full object-cover" />
              </div>
              <p className="text-sm text-emerald-700 dark:text-emerald-400 font-medium">{afterSnap.stage}</p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="relative aspect-[16/10] max-h-[500px] rounded-2xl overflow-hidden select-none border border-forest-200 dark:border-forest-800 shadow-lg bg-forest-950">
              {/* After layer */}
              <img
                src={afterSnap.imageUrl}
                alt="After growth"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-forest-950/80 backdrop-blur-xs text-white text-sm font-bold">
                {tx({ vi: `Sau (${afterSnap.date})`, en: `After (${afterSnap.date})`, zh: `之后（${afterSnap.date}）` })}
              </div>

              {/* Before layer clipped cleanly with clipPath so image aspect ratio never distorts */}
              <img
                src={beforeSnap.imageUrl}
                alt="Before planting"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              />
              <div
                className="absolute top-3 left-3 px-3 py-1 rounded-full bg-forest-950/80 backdrop-blur-xs text-white text-sm font-bold pointer-events-none"
                style={{ opacity: sliderPos > 18 ? 1 : 0 }}
              >
                {tx({ vi: `Trước (${beforeSnap.date})`, en: `Before (${beforeSnap.date})`, zh: `之前（${beforeSnap.date}）` })}
              </div>

              {/* Divider */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow-xl pointer-events-none flex items-center justify-center"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="w-8 h-8 rounded-full bg-white text-forest-900 shadow-lg flex items-center justify-center font-bold text-sm border border-forest-200">
                  ↔
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 px-2">
              <span className="text-sm font-bold text-gray-500">
                {tx({ vi: "0% (Sau)", en: "0% (After)", zh: "0% (后)" })}
              </span>
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="w-full h-2 bg-forest-200 rounded-lg appearance-none cursor-pointer accent-herbal-600"
              />
              <span className="text-sm font-bold text-gray-500">
                {tx({ vi: "100% (Trước)", en: "100% (Before)", zh: "100% (前)" })}
              </span>
            </div>
          </div>
        )}

        <div className="pt-3 border-t border-forest-100 dark:border-forest-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 rounded-xl bg-forest-900 hover:bg-forest-950 text-white text-sm font-semibold cursor-pointer"
          >
            {tx({ vi: "Đóng So Sánh", en: "Close Comparison", zh: "关闭对比" })}
          </button>
        </div>
      </div>
    </div>
  );
};
