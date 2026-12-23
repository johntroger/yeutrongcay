import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Leaf, X, Search, Upload, Loader2, Check, Sparkles } from 'lucide-react';
import type { GardenPlant, PlantGrowthStatus } from '../../types/index.ts';
import type { GardenZoneId } from '../../engines/garden/gardenStudioEngine.ts';
import { zoneLabel, zoneSun, GARDEN_ZONES, normalizeVietnameseText } from '../../engines/garden/gardenStudioEngine.ts';
import { SEED_PLANTS } from '../../data/plants.ts';
import { localizePlant } from '../../i18n/plantTranslationsLazy.ts';
import { applyWatermarkAndStripExif } from '../../utils/watermark.ts';
import { uploadPlantImage } from '../../services/apiService.ts';
import { dayKey } from '../../utils/dayKey.ts';
import { tx } from '../../utils/localeUtils.ts';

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

const POT_PRESETS_ZH = ['35cm自吸水塑料盆', '30cm陶盆', '50升屋顶泡沫箱', '25cm阳台吊盆', '18cm桌面瓷盆'];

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
  const [plantedDate, setPlantedDate] = useState(dayKey());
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
      setPlantedDate(editingPlant.planted_date || dayKey());
      setPotType(editingPlant.pot_type || (tx({ vi: "Chậu nhựa thông minh 35cm", en: "Smart Planter 35cm", zh: "35cm 智能种植盆" })));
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
      setPlantedDate(dayKey());
      setPotType(tx({ vi: "Chậu nhựa thông minh 35cm", en: "Smart Planter 35cm", zh: "35cm 智能种植盆" }));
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
        authorName: gardenName || (tx({ vi: "Vườn Phố", en: "Urban Garden", zh: "都市花园" })),
        brandText: 'yeutrongcay.com'
      });
      const res = await uploadPlantImage(cleanFile);
      if (res.success && res.url) {
        setCoverUrl(res.url);
      } else if (onNotify) {
        onNotify(tx({ vi: "Tải ảnh đại diện thất bại.", en: "Image upload failed.", zh: "图片上传失败。" }));
      }
    } catch (err) {
      console.warn('Upload plant cover error:', err);
      if (onNotify) {
        onNotify(tx({ vi: "Không thể xử lý ảnh đại diện.", en: "Failed to process cover image.", zh: "无法处理封面图片。" }));
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) {
      if (onNotify) {
        onNotify(tx({ vi: "Vui lòng nhập tên cho chậu cây.", en: "Please enter a name for your plant.", zh: "请输入植物名称。" }));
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
        pot_type: potType.trim() || (tx({ vi: "Chậu nhựa thông minh 35cm", en: "Smart Planter 35cm", zh: "35cm 智能种植盆" })),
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
                ? tx({ vi: "Chỉnh Sửa Hồ Sơ Chậu Cây", en: "Edit Potted Plant", zh: "编辑盆栽档案" })
                : tx({ vi: "Thêm Cây Mới Vào Vườn", en: "Add New Plant to Garden", zh: "添加新植物到花园" })}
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

        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          {/* Searchable Species Picker */}
          <div className="p-3.5 rounded-2xl bg-cream-50 dark:bg-charcoal-800/80 border border-forest-100 dark:border-forest-700 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label className="font-bold text-forest-900 dark:text-cream-100 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>
                  {tx({ vi: "Gắn với Danh Mục Chuẩn Hóa (Tự điền chu kỳ)", en: "Link to Botanical Catalog (Auto-fills care cycle)", zh: "关联植物图鉴（自动填充护理周期）" })}
                </span>
              </label>
              {selectedSeedId && (
                <button
                  type="button"
                  onClick={() => setSelectedSeedId('')}
                  className="text-sm text-rose-600 dark:text-rose-400 font-semibold hover:underline cursor-pointer"
                >
                  {tx({ vi: "Bỏ liên kết", en: "Clear match", zh: "清除匹配" })}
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
                  tx({ vi: "Tìm tên cây không dấu hoặc tên khoa học (VD: oi le, hung chanh, dau tay)...", en: "Search plant name or scientific name (e.g. guava, basil, rose)...", zh: "搜索植物名或学名（例如：番石榴、罗勒、玫瑰）..." })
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
                    className={`px-2.5 py-1 rounded-xl text-sm font-semibold transition flex items-center gap-1.5 cursor-pointer border ${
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
                {tx({ vi: "Tên chậu cây của bạn *", en: "Your Plant Name *", zh: "您的植物名称 *" })}
              </label>
              <input
                type="text"
                required
                placeholder={tx({ vi: "VD: Chậu Ổi Lê Ban Công", en: "e.g. Balcony Guava Tree", zh: "例如：阳台番石榴树" })}
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-sm text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              />
            </div>

            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {tx({ vi: "Tên khoa học (nếu có)", en: "Species / Scientific Name", zh: "品种 / 学名" })}
              </label>
              <input
                type="text"
                placeholder="VD: Psidium guajava"
                value={speciesName}
                onChange={(e) => setSpeciesName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-sm italic text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              />
            </div>
          </div>

          {/* Micro-Zone & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {tx({ vi: "Vị trí tiểu khí hậu trong vườn", en: "Balcony Micro-Zone", zh: "阳台小气候区域" })}
              </label>
              <select
                value={zoneId}
                onChange={(e) => setZoneId(e.target.value as GardenZoneId)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-sm text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              >
                {(Object.values(GARDEN_ZONES) as Array<(typeof GARDEN_ZONES)[GardenZoneId]>).map((z) => (
                  <option key={z.id} value={z.id}>
                    {`${zoneLabel(z)}, ${zoneSun(z)}`}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {tx({ vi: "Trạng thái sinh trưởng", en: "Current Growth Status", zh: "当前生长状态" })}
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PlantGrowthStatus)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-sm text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              >
                <option value="healthy">{tx({ vi: "Xanh tốt ổn định", en: "Healthy & Thriving", zh: "健康茂盛" })}</option>
                <option value="flowering">{tx({ vi: "Đang trổ hoa", en: "Flowering", zh: "开花中" })}</option>
                <option value="fruiting">{tx({ vi: "Đang đậu quả", en: "Fruiting", zh: "结果中" })}</option>
                <option value="recovering">{tx({ vi: "Đang hồi sức", en: "Recovering", zh: "恢复中" })}</option>
                <option value="dormant">{tx({ vi: "Nghỉ / Ngủ đông", en: "Dormant", zh: "休眠中" })}</option>
              </select>
            </div>
          </div>

          {/* Planted Date & Pot Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {tx({ vi: "Ngày bắt đầu trồng", en: "Date Planted", zh: "种植日期" })}
              </label>
              <input
                type="date"
                value={plantedDate}
                onChange={(e) => setPlantedDate(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-sm text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              />
            </div>

            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {tx({ vi: "Loại chậu / giá thể", en: "Container / Pot Type", zh: "花盆 / 基质类型" })}
              </label>
              <input
                type="text"
                value={potType}
                onChange={(e) => setPotType(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-sm text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              />
              <div className="flex flex-wrap gap-1 mt-1.5">
                {tx({ vi: POT_PRESETS_VI, en: POT_PRESETS_EN, zh: POT_PRESETS_ZH }).slice(0, 3).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setPotType(preset)}
                    className="px-2 py-0.5 rounded-md bg-cream-100 dark:bg-charcoal-800 text-sm text-forest-700 dark:text-forest-300 hover:bg-emerald-50 cursor-pointer"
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
                {tx({ vi: "Chu kỳ tưới (ngày/lần)", en: "Watering Cycle (days)", zh: "浇水周期 (天)" })}
              </label>
              <select
                value={wateringInterval}
                onChange={(e) => setWateringInterval(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-sm text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              >
                <option value={1}>{tx({ vi: "Mỗi ngày (1 ngày)", en: "Every day (1d)", zh: "每天 (1天)" })}</option>
                <option value={2}>{tx({ vi: "2 ngày / lần", en: "Every 2 days", zh: "每 2 天" })}</option>
                <option value={3}>{tx({ vi: "3 ngày / lần", en: "Every 3 days", zh: "每 3 天" })}</option>
                <option value={5}>{tx({ vi: "5 ngày / lần (Chịu hạn)", en: "Every 5 days (Drought-tolerant)", zh: "每 5 天 (耐旱)" })}</option>
                <option value={7}>{tx({ vi: "7 ngày / lần", en: "Weekly (7 days)", zh: "每周 (7天)" })}</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {tx({ vi: "Chu kỳ bón phân (ngày/lần)", en: "Fertilizing Cycle (days)", zh: "施肥周期 (天)" })}
              </label>
              <select
                value={fertilizingInterval}
                onChange={(e) => setFertilizingInterval(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-sm text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              >
                <option value={7}>{tx({ vi: "7 ngày / lần", en: "Every 7 days", zh: "每 7 天" })}</option>
                <option value={10}>{tx({ vi: "10 ngày / lần", en: "Every 10 days", zh: "每 10 天" })}</option>
                <option value={14}>{tx({ vi: "14 ngày / lần", en: "Every 14 days", zh: "每 14 天" })}</option>
                <option value={21}>{tx({ vi: "21 ngày / lần", en: "Every 21 days", zh: "每 21 天" })}</option>
                <option value={30}>{tx({ vi: "30 ngày / lần", en: "Monthly (30 days)", zh: "每月 (30天)" })}</option>
              </select>
            </div>
          </div>

          {/* Cover Upload + Live Preview */}
          <div>
            <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
              {tx({ vi: "Ảnh đại diện cây (Tự tẩy EXIF & đóng dấu H7)", en: "Plant Photo (Auto EXIF Strip & Watermark H7)", zh: "植物照片 (自动清除 EXIF 并添加 H7 水印)" })}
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
                className="px-4 py-2 rounded-xl bg-forest-50 dark:bg-charcoal-800 hover:bg-forest-100 dark:hover:bg-charcoal-700 border border-forest-200 dark:border-forest-700 text-forest-800 dark:text-forest-200 text-sm font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                {isUploading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-herbal-600" />
                ) : (
                  <Upload className="w-3.5 h-3.5 text-herbal-600" />
                )}
                <span>{tx({ vi: "Tải ảnh thật từ vườn", en: "Upload Photo", zh: "上传花园实拍" })}</span>
              </button>

              {coverUrl && (
                <div className="flex items-center gap-2">
                  <img
                    src={coverUrl}
                    alt="Cover preview"
                    className="w-10 h-10 rounded-xl object-cover border border-forest-200 dark:border-forest-700"
                  />
                  <span className="text-sm text-emerald-600 font-semibold flex items-center gap-1">
                    <Check className="w-3 h-3" /> {tx({ vi: "Ảnh sẵn sàng", en: "Ready", zh: "就绪" })}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
              {tx({ vi: "Ghi chú giống & công thức giá thể", en: "Care Notes & Substrate Mix", zh: "养护笔记与配土方案" })}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                tx({ vi: "VD: Chiết từ cây mẹ, trộn giá thể xơ dừa + đá bọt + phân trùn quế...", en: "e.g. Air-layered cutting, coco coir + perlite + worm castings...", zh: "例如：高压条插，椰糠 + 珍珠岩 + 蚯蚓粪..." })
              }
              className="w-full px-3.5 py-2 rounded-xl border border-forest-200 dark:border-forest-700 text-sm text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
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
              disabled={isSaving || !customName.trim()}
              className="px-6 py-2.5 rounded-xl bg-forest-900 hover:bg-forest-950 dark:bg-emerald-600 dark:hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-bold shadow-md cursor-pointer"
            >
              {isSaving
                ? tx({ vi: "Đang lưu...", en: "Saving...", zh: "正在保存..." })
                : isEdit
                ? tx({ vi: "Lưu Thay Đổi", en: "Save Changes", zh: "保存更改" })
                : tx({ vi: "Lưu Vào Vườn", en: "Save to Garden", zh: "保存到花园" })}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
