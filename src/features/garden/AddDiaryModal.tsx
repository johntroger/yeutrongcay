import React, { useState, useEffect, useRef } from 'react';
import { Camera, X, Upload, Loader2, Check } from 'lucide-react';
import type { GardenPlant, PlantDiaryEntry } from '../../types/index.ts';
import { applyWatermarkAndStripExif } from '../../utils/watermark.ts';
import { uploadPlantImage } from '../../services/apiService.ts';

interface AddDiaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  plants: GardenPlant[];
  initialPlantId?: string;
  gardenName: string;
  userId: string;
  isEn: boolean;
  onSaveDiary: (payload: Partial<PlantDiaryEntry>) => Promise<void> | void;
  onNotify?: (msg: string) => void;
}

const STAGE_OPTIONS = [
  { vi: 'Mới trồng / Cắm cành', en: 'Freshly Planted / Cutting' },
  { vi: 'Đâm chồi nảy lộc', en: 'Sprouting New Shoots' },
  { vi: 'Bấm ngọn kích nhánh', en: 'Pruning / Branch Pinching' },
  { vi: 'Trổ hoa bói', en: 'First Flowering' },
  { vi: 'Đậu quả non', en: 'Young Fruit Set' },
  { vi: 'Thu hoạch đợt 1', en: 'First Harvest' },
  { vi: 'Hồi sức sau cắt tỉa', en: 'Post-Pruning Recovery' }
];

export const AddDiaryModal: React.FC<AddDiaryModalProps> = ({
  isOpen,
  onClose,
  plants,
  initialPlantId,
  gardenName,
  userId,
  isEn,
  onSaveDiary,
  onNotify
}) => {
  const [plantId, setPlantId] = useState(initialPlantId || plants[0]?.id || '');
  const [entryDate, setEntryDate] = useState(new Date().toISOString().split('T')[0]);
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
      setEntryDate(new Date().toISOString().split('T')[0]);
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
        authorName: gardenName || (isEn ? 'Urban Garden' : 'Vườn Phố'),
        brandText: 'yeutrongcay.com'
      });
      const res = await uploadPlantImage(cleanFile);
      if (res.success && res.url) {
        setImageUrl(res.url);
      } else if (onNotify) {
        onNotify(isEn ? 'Photo upload failed, please try again.' : 'Tải ảnh thất bại, vui lòng thử lại.');
      }
    } catch (err) {
      console.warn('Upload diary photo error:', err);
      if (onNotify) {
        onNotify(isEn ? 'Unable to process image.' : 'Không thể xử lý ảnh này.');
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
          isEn
            ? 'Please select a plant, upload a progress photo, and write a note.'
            : 'Vui lòng chọn cây, tải ảnh tiến triển và nhập ghi chú.'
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
            <span>{isEn ? 'Log Plant Photo Diary' : 'Ghi Nhật Ký Ảnh Theo Dõi Cây'}</span>
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 dark:hover:text-cream-100 hover:bg-forest-50 dark:hover:bg-charcoal-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
              {isEn ? 'Select Plant to Track *' : 'Chọn cây theo dõi *'}
            </label>
            <select
              value={plantId}
              onChange={(e) => setPlantId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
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
                {isEn ? 'Log Date' : 'Ngày ghi nhật ký'}
              </label>
              <input
                type="date"
                value={entryDate}
                onChange={(e) => setEntryDate(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              />
            </div>
            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Stage' : 'Giai đoạn'}
              </label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              >
                {STAGE_OPTIONS.map((stg) => (
                  <option key={stg.vi} value={stg.vi}>
                    {isEn ? stg.en : stg.vi}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Photo upload + preview */}
          <div>
            <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
              {isEn ? 'Progress Photo *' : 'Ảnh chụp tiến triển *'}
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
                className="px-4 py-2 rounded-xl bg-forest-50 dark:bg-charcoal-800 hover:bg-forest-100 dark:hover:bg-charcoal-700 border border-forest-200 dark:border-forest-700 text-forest-800 dark:text-forest-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                {isUploading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-herbal-600" />
                ) : (
                  <Upload className="w-3.5 h-3.5 text-herbal-600" />
                )}
                <span>{isEn ? 'Upload Photo (Auto EXIF Strip)' : 'Tải ảnh lá / quả (Tự tẩy EXIF)'}</span>
              </button>
              {imageUrl && (
                <span className="text-[11px] text-emerald-600 font-medium flex items-center gap-1">
                  <Check className="w-3 h-3" /> {isEn ? 'Photo uploaded' : 'Đã tải ảnh lên'}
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
                {isEn ? 'Height (cm, optional)' : 'Chiều cao (cm, tùy chọn)'}
              </label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                placeholder="VD: 45"
                className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              />
            </div>
            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Fruits / Buds (optional)' : 'Số quả / nụ (tùy chọn)'}
              </label>
              <input
                type="number"
                min="0"
                step="1"
                value={fruitCount}
                onChange={(e) => setFruitCount(e.target.value)}
                placeholder="VD: 6"
                className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
              {isEn ? 'Notes on condition & nutrients *' : 'Ghi chú tình trạng & phân bón *'}
            </label>
            <textarea
              rows={3}
              required
              placeholder={
                isEn
                  ? 'e.g. Rapid new shoot emergence after rain, watered with 1:20 diluted compost tea...'
                  : 'VD: Cây bật đọt non rất nhanh sau đợt mưa, đã tưới thêm dịch chuối pha loãng 1:20...'
              }
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-forest-200 dark:border-forest-700 text-xs font-semibold text-forest-800 dark:text-forest-300 cursor-pointer"
            >
              {isEn ? 'Cancel' : 'Hủy'}
            </button>
            <button
              type="submit"
              disabled={isSaving || !imageUrl || !note.trim()}
              className="px-6 py-2.5 rounded-xl bg-forest-900 hover:bg-forest-950 disabled:opacity-50 text-white text-xs font-bold shadow-md cursor-pointer"
            >
              {isSaving ? (isEn ? 'Saving...' : 'Đang lưu...') : isEn ? 'Save Diary Entry' : 'Lưu Nhật Ký'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
