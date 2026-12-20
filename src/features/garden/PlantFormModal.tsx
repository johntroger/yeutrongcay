import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Leaf, X, Search, Upload, Loader2, Check, Sparkles } from 'lucide-react';
import type { GardenPlant, PlantGrowthStatus } from '../../types/index.ts';
import type { GardenZoneId } from '../../engines/garden/gardenStudioEngine.ts';
import { GARDEN_ZONES, normalizeVietnameseText } from '../../engines/garden/gardenStudioEngine.ts';
import { SEED_PLANTS } from '../../data/plants.ts';
import { localizePlant } from '../../i18n/plantTranslations.ts';
import { applyWatermarkAndStripExif } from '../../utils/watermark.ts';
import { uploadPlantImage } from '../../services/apiService.ts';

interface PlantFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingPlant?: GardenPlant | null;
  initialZone?: GardenZoneId;
  initialSeedId?: string;
  gardenName: string;
  language: 'vi' | 'en' | 'zh';
  isEn: boolean;
  onSubmitPlant: (
    payload: Partial<GardenPlant>,
    zoneId: GardenZoneId,
    isEdit: boolean
  ) => Promise<void> | void;
  onNotify?: (msg: string) => void;
}

const POT_PRESETS_VI = [
  'Chậu nhựa thông minh 35cm',
  'Chậu đất nung 30cm',
  'Thùng xốp 50L sân thượng',
  'Chậu treo ban công 25cm',
  'Chậu sứ để bàn 18cm'
];

const POT_PRESETS_EN = [
  'Smart Planter 35cm',
  'Terracotta Pot 30cm',
  '50L Rooftop Container',
  'Hanging Basket 25cm',
  'Indoor Ceramic Pot 18cm'
];

export const PlantFormModal: React.FC<PlantFormModalProps> = ({
  isOpen,
  onClose,
  editingPlant = null,
  initialZone = 'balcony_sunny',
  initialSeedId = '',
  gardenName,
  language,
  isEn,
  onSubmitPlant,
  onNotify
}) => {
  const isEdit = Boolean(editingPlant);
  const [speciesSearch, setSpeciesSearch] = useState('');
  const [selectedSeedId, setSelectedSeedId] = useState('');
  const [customName, setCustomName] = useState('');
  const [speciesName, setSpeciesName] = useState('');
  const [zoneId, setZoneId] = useState<GardenZoneId>(initialZone);
  const [plantedDate, setPlantedDate] = useState(new Date().toISOString().split('T')[0]);
  const [potType, setPotType] = useState('Chậu nhựa thông minh 35cm');
  const [status, setStatus] = useState<PlantGrowthStatus>('healthy');
  const [wateringInterval, setWateringInterval] = useState(1);
  const [fertilizingInterval, setFertilizingInterval] = useState(14);
  const [coverUrl, setCoverUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (editingPlant) {
      setSelectedSeedId(editingPlant.plant_id || '');
      setCustomName(editingPlant.custom_name || '');
      setSpeciesName(editingPlant.species_name || '');
      setZoneId(initialZone);
      setPlantedDate(editingPlant.planted_date || new Date().toISOString().split('T')[0]);
      setPotType(editingPlant.pot_type || (isEn ? 'Smart Planter 35cm' : 'Chậu nhựa thông minh 35cm'));
      setStatus(editingPlant.current_status || 'healthy');
      setWateringInterval(editingPlant.watering_interval_days || 1);
      setFertilizingInterval(editingPlant.fertilizing_interval_days || 14);
      setCoverUrl(editingPlant.cover_image_url || '');
      setNotes(editingPlant.notes || '');
      setSpeciesSearch('');
    } else {
      const preseed = initialSeedId ? SEED_PLANTS.find((p) => p.id === initialSeedId) : undefined;
      if (preseed) {
        const loc = localizePlant(preseed, language);
        setSelectedSeedId(preseed.id);
        setCustomName(loc.common_name);
        setSpeciesName(preseed.scientific_name);
        setCoverUrl(preseed.image_url);
        setWateringInterval(preseed.watering === 'daily' ? 1 : preseed.watering === 'moderate' ? 2 : 4);
        setZoneId(
          preseed.sunlight === 'indoor'
            ? 'window_indoor'
            : preseed.sunlight === 'partial_shade'
            ? 'balcony_shaded'
            : initialZone
        );
      } else {
        setSelectedSeedId('');
        setCustomName('');
        setSpeciesName('');
        setCoverUrl('');
        setWateringInterval(1);
        setZoneId(initialZone);
      }
      setPlantedDate(new Date().toISOString().split('T')[0]);
      setPotType(isEn ? 'Smart Planter 35cm' : 'Chậu nhựa thông minh 35cm');
      setStatus('healthy');
      setFertilizingInterval(14);
      setNotes('');
      setSpeciesSearch('');
    }
  }, [isOpen, editingPlant, initialSeedId, initialZone, language, isEn]);

  const filteredSeeds = useMemo(() => {
    const q = normalizeVietnameseText(speciesSearch);
    if (!q) return SEED_PLANTS.slice(0, 12);
    return SEED_PLANTS.filter((p) => {
      const loc = localizePlant(p, language);
      const hay = normalizeVietnameseText(
        `${p.common_name} ${p.common_name_en || ''} ${loc.common_name} ${p.scientific_name} ${p.aliases.join(' ')}`
      );
      return hay.includes(q);
    }).slice(0, 15);
  }, [speciesSearch, language]);

  if (!isOpen) return null;

  const handlePickSeed = (seedId: string) => {
    setSelectedSeedId(seedId);
    const rawPlant = SEED_PLANTS.find((p) => p.id === seedId);
    if (!rawPlant) return;
    const loc = localizePlant(rawPlant, language);
    if (!customName.trim() || !isEdit) {
      setCustomName(loc.common_name);
    }
    setSpeciesName(rawPlant.scientific_name);
    if (!coverUrl || !isEdit) {
      setCoverUrl(rawPlant.image_url);
    }
    setWateringInterval(rawPlant.watering === 'daily' ? 1 : rawPlant.watering === 'moderate' ? 2 : 4);
    if (!isEdit) {
      setZoneId(
        rawPlant.sunlight === 'indoor'
          ? 'window_indoor'
          : rawPlant.sunlight === 'partial_shade'
          ? 'balcony_shaded'
          : 'balcony_sunny'
      );
    }
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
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
        setCoverUrl(res.url);
      } else if (onNotify) {
        onNotify(isEn ? 'Image upload failed.' : 'Tải ảnh đại diện thất bại.');
      }
    } catch (err) {
      console.warn('Upload plant cover error:', err);
      if (onNotify) {
        onNotify(isEn ? 'Failed to process cover image.' : 'Không thể xử lý ảnh đại diện.');
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) {
      if (onNotify) {
        onNotify(isEn ? 'Please enter a name for your plant.' : 'Vui lòng nhập tên cho chậu cây.');
      }
      return;
    }

    setIsSaving(true);
    try {
      const payload: Partial<GardenPlant> = {
        ...(editingPlant || {}),
        plant_id: selectedSeedId || undefined,
        custom_name: customName.trim(),
        species_name: speciesName.trim() || SEED_PLANTS.find((p) => p.id === selectedSeedId)?.scientific_name,
        planted_date: plantedDate,
        pot_type: potType.trim() || (isEn ? 'Smart Planter 35cm' : 'Chậu nhựa thông minh 35cm'),
        current_status: status,
        watering_interval_days: Math.max(1, Number(wateringInterval) || 1),
        fertilizing_interval_days: Math.max(3, Number(fertilizingInterval) || 14),
        last_watered_at: editingPlant?.last_watered_at || plantedDate,
        last_fertilized_at: editingPlant?.last_fertilized_at || plantedDate,
        cover_image_url: coverUrl || '/logo.jpg',
        notes: notes.trim()
      };
      await onSubmitPlant(payload, zoneId, isEdit);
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
        className="bg-white dark:bg-charcoal-900 rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-forest-100 dark:border-forest-800 space-y-5 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-forest-100 dark:border-forest-800">
          <h3 className="text-lg font-serif font-bold text-forest-950 dark:text-cream-50 flex items-center gap-2">
            <Leaf className="w-5 h-5 text-herbal-600" />
            <span>
              {isEdit
                ? isEn ? 'Edit Potted Plant' : 'Chỉnh Sửa Hồ Sơ Chậu Cây'
                : isEn ? 'Add New Plant to Garden' : 'Thêm Cây Mới Vào Vườn'}
            </span>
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
          {/* Searchable Species Picker */}
          <div className="p-3.5 rounded-2xl bg-cream-50 dark:bg-charcoal-800/80 border border-forest-100 dark:border-forest-700 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label className="font-bold text-forest-900 dark:text-cream-100 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>
                  {isEn ? 'Link to Botanical Catalog (Auto-fills care cycle)' : 'Gắn với Danh Mục Chuẩn Hóa (Tự điền chu kỳ)'}
                </span>
              </label>
              {selectedSeedId && (
                <button
                  type="button"
                  onClick={() => setSelectedSeedId('')}
                  className="text-[11px] text-rose-600 dark:text-rose-400 font-semibold hover:underline cursor-pointer"
                >
                  {isEn ? 'Clear match' : 'Bỏ liên kết'}
                </button>
              )}
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-forest-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={speciesSearch}
                onChange={(e) => setSpeciesSearch(e.target.value)}
                placeholder={
                  isEn
                    ? 'Search plant name or scientific name (e.g. guava, basil, rose)...'
                    : 'Tìm tên cây không dấu hoặc tên khoa học (VD: oi le, hung chanh, dau tay)...'
                }
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-forest-200 dark:border-forest-700 bg-white dark:bg-charcoal-900 text-forest-950 dark:text-cream-100"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pt-0.5">
              {filteredSeeds.map((seed) => {
                const loc = localizePlant(seed, language);
                const active = selectedSeedId === seed.id;
                return (
                  <button
                    key={seed.id}
                    type="button"
                    onClick={() => handlePickSeed(seed.id)}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold transition flex items-center gap-1.5 cursor-pointer border ${
                      active
                        ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-900 dark:border-emerald-600'
                        : 'bg-white dark:bg-charcoal-900 text-forest-800 dark:text-cream-100 border-forest-100 dark:border-forest-700 hover:border-emerald-400'
                    }`}
                  >
                    <img
                      src={seed.image_url}
                      alt={loc.common_name}
                      className="w-4 h-4 rounded-full object-cover shrink-0"
                    />
                    <span className="truncate max-w-[140px]">{loc.common_name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Plant Name & Scientific Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Your Plant Name *' : 'Tên chậu cây của bạn *'}
              </label>
              <input
                type="text"
                required
                placeholder={isEn ? 'e.g. Balcony Guava Tree' : 'VD: Chậu Ổi Lê Ban Công'}
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              />
            </div>

            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Species / Scientific Name' : 'Tên khoa học (nếu có)'}
              </label>
              <input
                type="text"
                placeholder="VD: Psidium guajava"
                value={speciesName}
                onChange={(e) => setSpeciesName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-xs italic text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              />
            </div>
          </div>

          {/* Micro-Zone & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Balcony Micro-Zone' : 'Vị trí tiểu khí hậu trong vườn'}
              </label>
              <select
                value={zoneId}
                onChange={(e) => setZoneId(e.target.value as GardenZoneId)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              >
                {(Object.values(GARDEN_ZONES) as Array<(typeof GARDEN_ZONES)[GardenZoneId]>).map((z) => (
                  <option key={z.id} value={z.id}>
                    {isEn ? `${z.labelEn} (${z.sunProfileEn})` : `${z.labelVi} (${z.sunProfileVi})`}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Current Growth Status' : 'Trạng thái sinh trưởng'}
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PlantGrowthStatus)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              >
                <option value="healthy">{isEn ? 'Healthy & Thriving' : 'Xanh tốt ổn định'}</option>
                <option value="flowering">{isEn ? 'Flowering' : 'Đang trổ hoa'}</option>
                <option value="fruiting">{isEn ? 'Fruiting' : 'Đang đậu quả'}</option>
                <option value="recovering">{isEn ? 'Recovering' : 'Đang hồi sức'}</option>
                <option value="dormant">{isEn ? 'Dormant' : 'Nghỉ / Ngủ đông'}</option>
              </select>
            </div>
          </div>

          {/* Planted Date & Pot Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Date Planted' : 'Ngày bắt đầu trồng'}
              </label>
              <input
                type="date"
                value={plantedDate}
                onChange={(e) => setPlantedDate(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              />
            </div>

            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Container / Pot Type' : 'Loại chậu / giá thể'}
              </label>
              <input
                type="text"
                value={potType}
                onChange={(e) => setPotType(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              />
              <div className="flex flex-wrap gap-1 mt-1.5">
                {(isEn ? POT_PRESETS_EN : POT_PRESETS_VI).slice(0, 3).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setPotType(preset)}
                    className="px-2 py-0.5 rounded-md bg-cream-100 dark:bg-charcoal-800 text-[10px] text-forest-700 dark:text-forest-300 hover:bg-emerald-50 cursor-pointer"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Watering & Fertilizing Intervals */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Watering Cycle (days)' : 'Chu kỳ tưới (ngày/lần)'}
              </label>
              <select
                value={wateringInterval}
                onChange={(e) => setWateringInterval(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              >
                <option value={1}>{isEn ? 'Every day (1d)' : 'Mỗi ngày (1 ngày)'}</option>
                <option value={2}>{isEn ? 'Every 2 days' : '2 ngày / lần'}</option>
                <option value={3}>{isEn ? 'Every 3 days' : '3 ngày / lần'}</option>
                <option value={5}>{isEn ? 'Every 5 days (Drought-tolerant)' : '5 ngày / lần (Chịu hạn)'}</option>
                <option value={7}>{isEn ? 'Weekly (7 days)' : '7 ngày / lần'}</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Fertilizing Cycle (days)' : 'Chu kỳ bón phân (ngày/lần)'}
              </label>
              <select
                value={fertilizingInterval}
                onChange={(e) => setFertilizingInterval(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              >
                <option value={7}>{isEn ? 'Every 7 days' : '7 ngày / lần'}</option>
                <option value={10}>{isEn ? 'Every 10 days' : '10 ngày / lần'}</option>
                <option value={14}>{isEn ? 'Every 14 days' : '14 ngày / lần'}</option>
                <option value={21}>{isEn ? 'Every 21 days' : '21 ngày / lần'}</option>
                <option value={30}>{isEn ? 'Monthly (30 days)' : '30 ngày / lần'}</option>
              </select>
            </div>
          </div>

          {/* Cover Upload + Live Preview */}
          <div>
            <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
              {isEn ? 'Plant Photo (Auto EXIF Strip & Watermark H7)' : 'Ảnh đại diện cây (Tự tẩy EXIF & đóng dấu H7)'}
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleCoverUpload}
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
                <span>{isEn ? 'Upload Photo' : 'Tải ảnh thật từ vườn'}</span>
              </button>

              {coverUrl && (
                <div className="flex items-center gap-2">
                  <img
                    src={coverUrl}
                    alt="Cover preview"
                    className="w-10 h-10 rounded-xl object-cover border border-forest-200 dark:border-forest-700"
                  />
                  <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                    <Check className="w-3 h-3" /> {isEn ? 'Ready' : 'Ảnh sẵn sàng'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
              {isEn ? 'Care Notes & Substrate Mix' : 'Ghi chú giống & công thức giá thể'}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                isEn
                  ? 'e.g. Air-layered cutting, coco coir + perlite + worm castings...'
                  : 'VD: Chiết từ cây mẹ, trộn giá thể xơ dừa + đá bọt + phân trùn quế...'
              }
              className="w-full px-3.5 py-2 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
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
              disabled={isSaving || !customName.trim()}
              className="px-6 py-2.5 rounded-xl bg-forest-900 hover:bg-forest-950 dark:bg-emerald-600 dark:hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold shadow-md cursor-pointer"
            >
              {isSaving
                ? isEn ? 'Saving...' : 'Đang lưu...'
                : isEdit
                ? isEn ? 'Save Changes' : 'Lưu Thay Đổi'
                : isEn ? 'Save to Garden' : 'Lưu Vào Vườn'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
