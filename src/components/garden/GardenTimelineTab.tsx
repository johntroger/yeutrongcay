import React from 'react';
import { Calendar, Trash2, Check, Camera, SplitSquareVertical, Ruler, Sprout } from 'lucide-react';
import { GardenPlant, PlantDiaryEntry } from '../../types/index.ts';
import { tx } from '../../utils/localeUtils.ts';

export interface GardenTimelineTabProps {
  isEn: boolean;
  plants: GardenPlant[];
  selectedPlantId: string | null;
  setSelectedPlantId: (id: string | null) => void;
  diaries: PlantDiaryEntry[];
  handleDeleteDiary: (id: string) => void;
  onOpenAddDiary?: (plantId?: string) => void;
  onComparePlant?: (plant: GardenPlant) => void;
}

export const GardenTimelineTab: React.FC<GardenTimelineTabProps> = ({
  isEn,
  plants,
  selectedPlantId,
  setSelectedPlantId,
  diaries,
  handleDeleteDiary,
  onOpenAddDiary,
  onComparePlant
}) => {
  const filteredDiaries = diaries.filter(
    (d) => !selectedPlantId || d.garden_plant_id === selectedPlantId
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Filter Strip & Quick Action */}
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-4 sm:p-5 border border-forest-100 dark:border-forest-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          <button
            type="button"
            onClick={() => setSelectedPlantId(null)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition cursor-pointer ${
              !selectedPlantId
                ? 'bg-forest-900 dark:bg-emerald-600 text-white'
                : 'bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-forest-200 hover:bg-forest-50 border border-forest-100 dark:border-forest-700'
            }`}
          >
            {isEn ? `All Plants (${diaries.length})` : `Tất cả cây (${diaries.length})`}
          </button>

          {plants.map((plant) => {
            const count = diaries.filter((d) => d.garden_plant_id === plant.id).length;
            const active = selectedPlantId === plant.id;
            return (
              <button
                key={plant.id}
                type="button"
                onClick={() => setSelectedPlantId(active ? null : plant.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? 'bg-forest-900 dark:bg-emerald-600 text-white'
                    : 'bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-forest-200 hover:bg-forest-50 border border-forest-100 dark:border-forest-700'
                }`}
              >
                <span className="max-w-[140px] truncate">{plant.custom_name}</span>
                <span className="opacity-70">({count})</span>
              </button>
            );
          })}
        </div>

        {onOpenAddDiary && plants.length > 0 && (
          <button
            type="button"
            onClick={() => onOpenAddDiary(selectedPlantId || plants[0]?.id)}
            className="px-4 py-2 rounded-2xl bg-forest-900 hover:bg-forest-950 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 transition cursor-pointer shadow-xs"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>{tx({ vi: "Ghi Mốc Nhật Ký Ảnh", en: "Log Photo Milestone", zh: "记录照片里程碑" })}</span>
          </button>
        )}
      </div>

      {/* Empty State */}
      {filteredDiaries.length === 0 ? (
        <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-8 sm:p-12 border border-forest-100 dark:border-forest-800 text-center space-y-3 shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-herbal-50 dark:bg-herbal-950/60 text-herbal-600 dark:text-emerald-400 flex items-center justify-center mx-auto border border-herbal-200 dark:border-herbal-800">
            <Camera className="w-7 h-7" />
          </div>
          <h3 className="text-base sm:text-lg font-serif font-bold text-forest-950 dark:text-cream-50">
            {selectedPlantId
              ? tx({ vi: "Chậu cây này chưa có mốc nhật ký ảnh nào", en: "No photo milestones for this plant yet", zh: "该植物暂无照片里程碑" })
              : tx({ vi: "Dòng thời gian nhật ký ảnh đang trống", en: "Your garden photo timeline is empty", zh: "您的花园照片时间轴为空" })}
          </h3>
          <p className="text-xs sm:text-sm text-forest-700 dark:text-forest-300 max-w-md mx-auto">
            {tx({ vi: "Chụp và lưu các mốc sinh trưởng sạch EXIF (chuẩn H7) để so sánh Before/After và mở khóa Hộ chiếu cây.", en: "Log EXIF-clean progress photos (Standard H7) to unlock Before/After comparisons and Living NFT Passports.", zh: "记录清除 EXIF 的生长照片（标准 H7）以解锁前后对比和活体植物护照。" })}
          </p>
          {onOpenAddDiary && plants.length > 0 && (
            <button
              type="button"
              onClick={() => onOpenAddDiary(selectedPlantId || plants[0]?.id)}
              className="mt-2 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-forest-900 hover:bg-forest-950 text-white text-xs font-bold cursor-pointer transition"
            >
              <Camera className="w-4 h-4" />
              <span>{tx({ vi: "Ghi Mốc Ảnh Đầu Tiên", en: "Log First Photo Entry", zh: "记录第一张照片" })}</span>
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredDiaries.map((entry) => {
            const targetPlant = plants.find((p) => p.id === entry.garden_plant_id);

            return (
              <div
                key={entry.id}
                className="bg-white dark:bg-charcoal-900 rounded-3xl p-5 sm:p-6 border border-forest-100 dark:border-forest-800 shadow-xs flex flex-col md:flex-row gap-5 items-start hover:border-forest-200 transition"
              >
                {/* Photo */}
                <div className="w-full md:w-64 aspect-[4/3] rounded-2xl overflow-hidden bg-forest-900 shrink-0 relative group">
                  <img
                    src={entry.image_url}
                    alt={entry.stage}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <button
                    type="button"
                    onClick={() => handleDeleteDiary(entry.id)}
                    title={tx({ vi: "Xóa mốc nhật ký", en: "Delete entry", zh: "删除条目" })}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-forest-950/80 hover:bg-red-600 text-white transition opacity-90 md:opacity-0 md:group-hover:opacity-100 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-2.5 w-full">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-herbal-100 dark:bg-herbal-950/80 text-herbal-900 dark:text-herbal-300 border border-herbal-200 dark:border-herbal-800">
                        {entry.stage}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {entry.entry_date}
                      </span>
                      {targetPlant && (
                        <button
                          type="button"
                          onClick={() => setSelectedPlantId(targetPlant.id)}
                          className="text-xs font-bold text-forest-900 dark:text-cream-100 bg-forest-50 dark:bg-charcoal-800 px-2.5 py-0.5 rounded-full border border-forest-100 dark:border-forest-800 hover:border-emerald-400 transition cursor-pointer"
                        >
                          {targetPlant.custom_name}
                        </button>
                      )}
                    </div>

                    {targetPlant && onComparePlant && (
                      <button
                        type="button"
                        onClick={() => onComparePlant(targetPlant)}
                        className="px-2.5 py-1 rounded-xl bg-cream-50 dark:bg-charcoal-800 hover:bg-forest-50 border border-forest-100 dark:border-forest-700 text-[11px] font-bold text-forest-800 dark:text-cream-100 flex items-center gap-1 cursor-pointer transition"
                      >
                        <SplitSquareVertical className="w-3 h-3 text-blue-600" />
                        <span>{tx({ vi: "So sánh", en: "Before/After", zh: "前后对比" })}</span>
                      </button>
                    )}
                  </div>

                  <p className="text-sm text-forest-800 dark:text-forest-200 leading-relaxed pt-0.5">
                    {entry.note}
                  </p>

                  {/* Optional Growth Metrics */}
                  {(entry.metrics?.height_cm !== undefined || entry.metrics?.fruit_count !== undefined) && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {entry.metrics?.height_cm !== undefined && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 text-[11px] font-semibold border border-emerald-200 dark:border-emerald-800/60">
                          <Ruler className="w-3 h-3" />
                          <span>{isEn ? `Height: ${entry.metrics.height_cm} cm` : `Chiều cao: ${entry.metrics.height_cm} cm`}</span>
                        </span>
                      )}
                      {entry.metrics?.fruit_count !== undefined && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 text-[11px] font-semibold border border-amber-200 dark:border-amber-800/60">
                          <Sprout className="w-3 h-3" />
                          <span>{isEn ? `Fruits / Buds: ${entry.metrics.fruit_count}` : `Số quả / nụ: ${entry.metrics.fruit_count}`}</span>
                        </span>
                      )}
                    </div>
                  )}

                  <div className="pt-1 text-[11px] text-gray-400 dark:text-gray-500 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>{tx({ vi: "Đã lưu vết ảnh sạch EXIF (Móc nối H7)", en: "Verified clean EXIF data (Standard H7)", zh: "已验证纯净 EXIF 数据（标准 H7）" })}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
