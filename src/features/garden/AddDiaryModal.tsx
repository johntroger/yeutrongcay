import React, { useState, useEffect, useRef } from 'react';
import { Camera, X, Upload, Loader2, Check } from 'lucide-react';
import type { GardenPlant, PlantDiaryEntry } from '../../types/index.ts';
import { applyWatermarkAndStripExif } from '../../utils/watermark.ts';
import { uploadPlantImage } from '../../services/apiService.ts';
import { dayKey } from '../../utils/dayKey.ts';
import { tx } from '../../utils/localeUtils.ts';

interface AddDiaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  plants: GardenPlant[];
  initialPlantId?: string;
  gardenName: string;
  userId: string;
  onSaveDiary: (payload: Partial<PlantDiaryEntry>) => Promise<void> | void;
  onNotify?: (msg: string) => void;
}

const STAGE_OPTIONS = [
  { vi: 'Mới trồng / Cắm cành', en: 'Freshly Planted / Cutting', zh: '刚种下/扦插' },
  { vi: 'Đâm chồi nảy lộc', en: 'Sprouting New Shoots', zh: '萌发新芽' },
  { vi: 'Bấm ngọn kích nhánh', en: 'Pruning / Branch Pinching', zh: '摘心促分枝' },
  { vi: 'Trổ hoa bói', en: 'First Flowering', zh: '初次开花' },
  { vi: 'Đậu quả non', en: 'Young Fruit Set', zh: '坐果' },
  { vi: 'Thu hoạch đợt 1', en: 'First Harvest', zh: '第一次采收' },
  { vi: 'Hồi sức sau cắt tỉa', en: 'Post-Pruning Recovery', zh: '修剪后恢复' }
];

export const AddDiaryModal: React.FC<AddDiaryModalProps> = ({
  isOpen,
  onClose,
  plants,
  initialPlantId,
  gardenName,
  userId,
  onSaveDiary,
  onNotify
}) => {
  const [plantId, setPlantId] = useState(initialPlantId || plants[0]?.id || '');
  const [entryDate, setEntryDate] = useState(dayKey());
  const [stage, setStage] = useState('Đậu quả non');
  const [note, setNote] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [fruitCount, setFruitCount] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setPlantId(initialPlantId || plants[0]?.id || '');
      setEntryDate(dayKey());
      setNote('');
      setImageUrl('');
      setHeightCm('');
      setFruitCount('');
    }
  }, [isOpen, initialPlantId, plants]);

  if (!isOpen) return null;

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const cleanFile = await applyWatermarkAndStripExif(file, {
        authorName: gardenName || (tx({ vi: "Vườn Phố", en: "Urban Garden", zh: "都市花园" })),
        brandText: 'yeutrongcay.com'
      });
      const res = await uploadPlantImage(cleanFile);
      if (res.success && res.url) {
        setImageUrl(res.url);
      } else if (onNotify) {
        onNotify(tx({ vi: "Tải ảnh thất bại, vui lòng thử lại.", en: "Photo upload failed, please try again.", zh: "照片上传失败，请重试。" }));
      }
    } catch (err) {
      console.warn('Upload diary photo error:', err);
      if (onNotify) {
        onNotify(tx({ vi: "Không thể xử lý ảnh này.", en: "Unable to process image.", zh: "无法处理图像。" }));
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!plantId || !note.trim() || !imageUrl) {
      if (onNotify) {
        onNotify(
          tx({ vi: "Vui lòng chọn cây, tải ảnh tiến triển và nhập ghi chú.", en: "Please select a plant, upload a progress photo, and write a note.", zh: "请选择植物、上传生长照片并填写备注。" })
        );
      }
      return;
    }

    const metrics: PlantDiaryEntry['metrics'] = {};
    const h = Number(heightCm);
    const f = Number(fruitCount);
    if (heightCm.trim() && !Number.isNaN(h) && h >= 0) metrics.height_cm = h;
    if (fruitCount.trim() && !Number.isNaN(f) && f >= 0) metrics.fruit_count = f;

    setIsSaving(true);
    try {
      await onSaveDiary({
        garden_plant_id: plantId,
        user_id: userId,
        entry_date: entryDate,
        stage,
        note: note.trim(),
        image_url: imageUrl,
        metrics: Object.keys(metrics).length > 0 ? metrics : undefined
      });
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-forest-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-charcoal-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-forest-100 dark:border-forest-800 space-y-5 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-forest-100 dark:border-forest-800">
          <h3 className="text-lg font-serif font-bold text-forest-950 dark:text-cream-50 flex items-center gap-2">
            <Camera className="w-5 h-5 text-herbal-600" />
            <span>{tx({ vi: "Ghi Nhật Ký Ảnh Theo Dõi Cây", en: "Log Plant Photo Diary", zh: "记录植物光影日记" })}</span>
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 dark:hover:text-cream-100 hover:bg-forest-50 dark:hover:bg-charcoal-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          <div>
            <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
              {tx({ vi: "Chọn cây theo dõi *", en: "Select Plant to Track *", zh: "选择要追踪的植物 *" })}
            </label>
            <select
              value={plantId}
              onChange={(e) => setPlantId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-sm text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
            >
              {plants.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.custom_name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {tx({ vi: "Ngày ghi nhật ký", en: "Log Date", zh: "记录日期" })}
              </label>
              <input
                type="date"
                value={entryDate}
                onChange={(e) => setEntryDate(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-sm text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              />
            </div>
            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {tx({ vi: "Giai đoạn", en: "Stage", zh: "生长阶段" })}
              </label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-sm text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              >
                {STAGE_OPTIONS.map((stg) => (
                  <option key={stg.vi} value={stg.vi}>
                    {tx(stg)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Photo upload + preview */}
          <div>
            <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
              {tx({ vi: "Ảnh chụp tiến triển *", en: "Progress Photo *", zh: "生长进展照片 *" })}
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="px-4 py-2 rounded-xl bg-forest-50 dark:bg-charcoal-800 hover:bg-forest-100 dark:hover:bg-charcoal-700 border border-forest-200 dark:border-forest-700 text-forest-800 dark:text-forest-200 text-sm font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                {isUploading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-herbal-600" />
                ) : (
                  <Upload className="w-3.5 h-3.5 text-herbal-600" />
                )}
                <span>{tx({ vi: "Tải ảnh lá / quả (Tự tẩy EXIF)", en: "Upload Photo (Auto EXIF Strip)", zh: "上传照片 (自动清除 EXIF)" })}</span>
              </button>
              {imageUrl && (
                <span className="text-sm text-emerald-600 font-medium flex items-center gap-1">
                  <Check className="w-3 h-3" /> {tx({ vi: "Đã tải ảnh lên", en: "Photo uploaded", zh: "照片已上传" })}
                </span>
              )}
            </div>
            {imageUrl && (
              <div className="mt-2.5 w-32 h-24 rounded-xl overflow-hidden border border-forest-200 dark:border-forest-700">
                <img src={imageUrl} alt="Diary preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* Optional quantitative metrics */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {tx({ vi: "Chiều cao (cm, tùy chọn)", en: "Height (cm, optional)", zh: "高度 (厘米，可选)" })}
              </label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                placeholder="VD: 45"
                className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-forest-700 text-sm text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              />
            </div>
            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {tx({ vi: "Số quả / nụ (tùy chọn)", en: "Fruits / Buds (optional)", zh: "果实 / 花苞数 (可选)" })}
              </label>
              <input
                type="number"
                min="0"
                step="1"
                value={fruitCount}
                onChange={(e) => setFruitCount(e.target.value)}
                placeholder="VD: 6"
                className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-forest-700 text-sm text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
              {tx({ vi: "Ghi chú tình trạng & phân bón *", en: "Notes on condition & nutrients *", zh: "状态与养分备注 *" })}
            </label>
            <textarea
              rows={3}
              required
              placeholder={
                tx({ vi: "VD: Cây bật đọt non rất nhanh sau đợt mưa, đã tưới thêm dịch chuối pha loãng 1:20...", en: "e.g. Rapid new shoot emergence after rain, watered with 1:20 diluted compost tea...", zh: "例如：雨后新梢抽生极快，已浇施 1:20 稀释腐熟肥液..." })
              }
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-forest-700 text-sm text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-forest-200 dark:border-forest-700 text-sm font-semibold text-forest-800 dark:text-forest-300 cursor-pointer"
            >
              {tx({ vi: "Hủy", en: "Cancel", zh: "取消" })}
            </button>
            <button
              type="submit"
              disabled={isSaving || !imageUrl || !note.trim()}
              className="px-6 py-2.5 rounded-xl bg-forest-900 hover:bg-forest-950 disabled:opacity-50 text-white text-sm font-bold shadow-md cursor-pointer"
            >
              {isSaving ? (tx({ vi: "Đang lưu...", en: "Saving...", zh: "正在保存..." })) : tx({ vi: "Lưu Nhật Ký", en: "Save Diary Entry", zh: "保存日记" })}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
