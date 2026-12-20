import React, { useState, useRef, useMemo } from 'react';
import {
  MapPin,
  Search,
  Sprout,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Check,
  Upload,
  Camera,
  Loader2,
  X as CloseIcon,
  Sparkles,
  Send,
  AlertCircle,
  Cloud,
  Key,
  Cpu,
  Lock,
} from 'lucide-react';
import type { GardenPlant, Plant } from '../../types/index.ts';
import type {
  AffectedPart,
  ClinicCloudflareQuota,
  ClinicRegion,
  ClinicScanMode,
  GrowingSpace,
  SunlightLevel,
  WateringHabit,
} from './types.ts';
import {
  AFFECTED_PARTS_OPTIONS,
  CLINIC_SYMPTOMS,
  SPACE_OPTIONS,
  SUNLIGHT_OPTIONS,
  WATERING_OPTIONS,
} from '../../engines/clinic/diagnosticEngine.ts';
import { searchPlantsList } from '../../utils/searchUtils.ts';
import { tx } from '../../utils/localeUtils.ts';

export interface UploadedClinicPhoto {
  id: string;
  previewUrl: string;
  serverUrl?: string;
  file: File;
  cleanFile?: File;
  isUploading: boolean;
  uploadFailed?: boolean;
}

interface DiagnosticIntakeFormProps {
  region: ClinicRegion;
  onRegionChange: (r: ClinicRegion) => void;
  plantHint: string;
  onPlantHintChange: (val: string) => void;
  affectedParts: AffectedPart[];
  onToggleAffectedPart: (part: AffectedPart) => void;
  selectedSymptomIds: string[];
  onToggleSymptomId: (id: string) => void;
  onClearSymptoms: () => void;
  wateringHabit: WateringHabit;
  onWateringChange: (w: WateringHabit) => void;
  sunlightLevel: SunlightLevel;
  onSunlightChange: (s: SunlightLevel) => void;
  growingSpace: GrowingSpace;
  onSpaceChange: (sp: GrowingSpace) => void;
  description: string;
  onDescriptionChange: (val: string) => void;
  draftSaved: boolean;
  photos: UploadedClinicPhoto[];
  onAddPhotos: (files: File[]) => void;
  onRemovePhoto: (id: string) => void;
  uploadError: string | null;
  isScanning: boolean;
  isSubmittingCommunity: boolean;
  hasVisionKey: boolean;
  scanMode: ClinicScanMode;
  onScanModeChange: (mode: ClinicScanMode) => void;
  cloudflareQuota: ClinicCloudflareQuota | null;
  isAuthenticated: boolean;
  onOpenKeyModal: () => void;
  onRunDiagnosis: () => void;
  onSubmitToCommunity: () => void;
  catalogPlants: Plant[];
  gardenPlants: GardenPlant[];
  isEn: boolean;
}

export const DiagnosticIntakeForm: React.FC<DiagnosticIntakeFormProps> = ({
  region,
  onRegionChange,
  plantHint,
  onPlantHintChange,
  affectedParts,
  onToggleAffectedPart,
  selectedSymptomIds,
  onToggleSymptomId,
  onClearSymptoms,
  wateringHabit,
  onWateringChange,
  sunlightLevel,
  onSunlightChange,
  growingSpace,
  onSpaceChange,
  description,
  onDescriptionChange,
  draftSaved,
  photos,
  onAddPhotos,
  onRemovePhoto,
  uploadError,
  isScanning,
  isSubmittingCommunity,
  hasVisionKey,
  scanMode,
  onScanModeChange,
  cloudflareQuota,
  isAuthenticated,
  onOpenKeyModal,
  onRunDiagnosis,
  onSubmitToCommunity,
  catalogPlants,
  gardenPlants,
  isEn,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [showContextPanel, setShowContextPanel] = useState(true);
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const autocompleteMatches = useMemo(() => {
    if (!plantHint.trim() || plantHint.trim().length < 1) return [];
    return searchPlantsList(catalogPlants, plantHint, 5);
  }, [catalogPlants, plantHint]);

  const canDiagnose =
    photos.length > 0 ||
    selectedSymptomIds.length > 0 ||
    affectedParts.length > 0 ||
    description.trim().length > 0 ||
    plantHint.trim().length > 0;

  const handleFilesSelected = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const validFiles = Array.from(fileList).filter((f) => f.type.startsWith('image/'));
    if (validFiles.length > 0) {
      onAddPhotos(validFiles);
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    const pastedImages: File[] = [];
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.startsWith('image/')) {
        const blobFile = items[i].getAsFile();
        if (blobFile) pastedImages.push(blobFile);
      }
    }
    if (pastedImages.length > 0) {
      e.preventDefault();
      onAddPhotos(pastedImages);
    }
  };

  return (
    <div
      onPaste={handlePaste}
      className="bg-white dark:bg-charcoal-900 rounded-3xl p-4 sm:p-6 border border-forest-100 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4"
    >
      <div className="space-y-4">
        {/* Step 1: Region & Plant Identity */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-5">
            <label className="block font-bold text-forest-900 dark:text-cream-100 text-xs mb-1.5 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
              <span>{tx({ vi: "1. Khu vực khí hậu:", en: "1. Climate Region:", zh: "1. 气候区域：" })}</span>
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'north' as const, label: tx({ vi: "Miền Bắc", en: "North", zh: "越南北部" }) },
                { id: 'central' as const, label: tx({ vi: "Miền Trung", en: "Central", zh: "越南中部" }) },
                { id: 'south' as const, label: tx({ vi: "Miền Nam", en: "South", zh: "越南南部" }) },
              ].map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => onRegionChange(r.id)}
                  className={`py-2 px-1.5 text-xs rounded-xl font-semibold transition text-center ${
                    region === r.id
                      ? 'bg-forest-900 text-white dark:bg-emerald-600 shadow-sm'
                      : 'bg-cream-100 dark:bg-charcoal-800 text-forest-900 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-slate-800 border border-forest-100 dark:border-slate-700'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div className="sm:col-span-7 relative">
            <label className="block font-bold text-forest-900 dark:text-cream-100 text-xs mb-1.5 flex items-center gap-1">
              <Search className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
              <span>{tx({ vi: "2. Tên cây trồng (gợi ý từ kho):", en: "2. Plant Species (Autocomplete):", zh: "2. 植物品种（自动完成）：" })}</span>
            </label>
            <input
              type="text"
              value={plantHint}
              onFocus={() => setShowAutocomplete(true)}
              onBlur={() => setTimeout(() => setShowAutocomplete(false), 180)}
              onChange={(e) => {
                onPlantHintChange(e.target.value);
                setShowAutocomplete(true);
              }}
              placeholder={
                tx({ vi: "VD: Ổi lê, Cà chua bi, Hoa hồng, Đinh lăng...", en: "e.g. Tomato, Guava, Rose, Ming Aralia...", zh: "例如：番茄、番石榴、月季、南洋杉..." })
              }
              className="w-full px-3.5 py-2 bg-cream-100/70 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 text-forest-950 dark:text-cream-100 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-herbal-500"
            />

            {/* Autocomplete Dropdown */}
            {showAutocomplete && autocompleteMatches.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1 z-30 bg-white dark:bg-charcoal-800 rounded-2xl border border-forest-100 dark:border-slate-700 shadow-lg overflow-hidden">
                {autocompleteMatches.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      onPlantHintChange(p.common_name);
                      setShowAutocomplete(false);
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-forest-50 dark:hover:bg-slate-700 flex items-center gap-2.5 border-b last:border-b-0 border-forest-50 dark:border-slate-700/60"
                  >
                    <img
                      src={p.image_url || '/logo.jpg'}
                      alt={p.common_name}
                      className="w-7 h-7 rounded-lg object-cover shrink-0 bg-forest-50"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-forest-950 dark:text-cream-50 truncate">
                        {p.common_name}
                      </p>
                      <p className="text-[10px] italic text-slate-500 dark:text-slate-400 truncate">
                        {p.scientific_name}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick-Pick from My Digital Garden */}
        {gardenPlants.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1 mr-1">
              <Sprout className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
              {tx({ vi: "Chọn nhanh từ Vườn của tôi:", en: "From My Garden:", zh: "来自我的花园：" })}
            </span>
            {gardenPlants.slice(0, 5).map((gp) => (
              <button
                key={gp.id}
                type="button"
                onClick={() => onPlantHintChange(gp.custom_name)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition border ${
                  plantHint === gp.custom_name
                    ? 'bg-herbal-600 text-white border-herbal-600'
                    : 'bg-forest-50 dark:bg-charcoal-800 text-forest-800 dark:text-slate-200 border-forest-100 dark:border-slate-700 hover:border-herbal-500'
                }`}
              >
                {gp.custom_name}
              </button>
            ))}
          </div>
        )}

        {/* Step 2: Affected Plant Parts + Growing Context */}
        <div className="rounded-2xl bg-cream-100/80 dark:bg-charcoal-800/70 border border-forest-100 dark:border-slate-700/80 p-3 space-y-2.5">
          <button
            type="button"
            onClick={() => setShowContextPanel((v) => !v)}
            className="w-full flex items-center justify-between text-xs font-bold text-forest-900 dark:text-cream-100"
          >
            <span className="flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
              <span>
                {tx({ vi: "3. Bộ phận bị bệnh & Ngữ cảnh tưới/nắng", en: "3. Affected Plant Part & Growing Context", zh: "3. 受影响的植物部分与生长环境" })}
              </span>
            </span>
            {showContextPanel ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {showContextPanel && (
            <div className="space-y-3 pt-1">
              {/* Affected Parts */}
              <div>
                <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                  {tx({ vi: "Vị trí biểu hiện (chọn nhiều):", en: "Where do symptoms appear?", zh: "症状出现在哪里？" })}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {AFFECTED_PARTS_OPTIONS.map((part) => {
                    const active = affectedParts.includes(part.id);
                    return (
                      <button
                        key={part.id}
                        type="button"
                        onClick={() => onToggleAffectedPart(part.id)}
                        className={`px-2.5 py-1 rounded-xl text-[11px] font-medium transition border ${
                          active
                            ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-900 dark:border-emerald-600'
                            : 'bg-white dark:bg-charcoal-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-herbal-500'
                        }`}
                      >
                        {isEn ? part.labelEn : part.labelVi}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Compact Selects for Watering / Sunlight / Space */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    {tx({ vi: "Thói quen tưới", en: "Watering", zh: "浇水习惯" })}
                  </label>
                  <select
                    value={wateringHabit}
                    onChange={(e) => onWateringChange(e.target.value as WateringHabit)}
                    className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-charcoal-900 border border-slate-200 dark:border-slate-700 text-[11px] text-forest-950 dark:text-cream-100 focus:outline-none focus:ring-2 focus:ring-herbal-500"
                  >
                    {WATERING_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {isEn ? opt.labelEn : opt.labelVi}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    {tx({ vi: "Ánh sáng", en: "Sunlight", zh: "光照" })}
                  </label>
                  <select
                    value={sunlightLevel}
                    onChange={(e) => onSunlightChange(e.target.value as SunlightLevel)}
                    className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-charcoal-900 border border-slate-200 dark:border-slate-700 text-[11px] text-forest-950 dark:text-cream-100 focus:outline-none focus:ring-2 focus:ring-herbal-500"
                  >
                    {SUNLIGHT_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {isEn ? opt.labelEn : opt.labelVi}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    {tx({ vi: "Không gian", en: "Location", zh: "空间位置" })}
                  </label>
                  <select
                    value={growingSpace}
                    onChange={(e) => onSpaceChange(e.target.value as GrowingSpace)}
                    className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-charcoal-900 border border-slate-200 dark:border-slate-700 text-[11px] text-forest-950 dark:text-cream-100 focus:outline-none focus:ring-2 focus:ring-herbal-500"
                  >
                    <option value="unknown">{tx({ vi: "Chưa rõ", en: "Unsure", zh: "不确定" })}</option>
                    {SPACE_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {isEn ? opt.labelEn : opt.labelVi}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Step 3: Visual Symptom Checklist */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block font-bold text-forest-900 dark:text-cream-100 text-xs">
              {tx({ vi: "4. Triệu chứng quan sát được:", en: "4. Observed Symptoms:", zh: "4. 观察到的症状：" })}
            </label>
            {selectedSymptomIds.length > 0 && (
              <button
                type="button"
                onClick={onClearSymptoms}
                className="text-[11px] text-slate-500 hover:text-rose-600 font-medium"
              >
                {isEn ? `Clear (${selectedSymptomIds.length})` : `Bỏ chọn (${selectedSymptomIds.length})`}
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-56 overflow-y-auto pr-1">
            {CLINIC_SYMPTOMS.map((sym) => {
              const selected = selectedSymptomIds.includes(sym.id);
              return (
                <button
                  key={sym.id}
                  type="button"
                  onClick={() => onToggleSymptomId(sym.id)}
                  className={`px-2.5 py-2 rounded-xl text-[11px] font-medium text-left transition flex items-center justify-between gap-2 border ${
                    selected
                      ? 'bg-herbal-50 dark:bg-emerald-950/60 text-herbal-700 dark:text-emerald-300 border-herbal-500 dark:border-emerald-600 font-semibold'
                      : 'bg-white dark:bg-charcoal-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-forest-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="leading-snug">{isEn ? sym.labelEn : sym.labelVi}</span>
                  {selected && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 4: Detailed Description */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block font-bold text-forest-900 dark:text-cream-100 text-xs">
              {tx({ vi: "5. Mô tả thêm (giá thể, phân mới bón, thời gian bị):", en: "5. Additional Notes (potting mix, recent feeds, timing):", zh: "5. 补充描述（基质、近期追肥、发病时间）：" })}
            </label>
            {draftSaved && (
              <span className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <Check className="w-3 h-3" /> {tx({ vi: "Đã lưu nháp", en: "Draft saved", zh: "草稿已保存" })}
              </span>
            )}
          </div>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => onDescriptionChange(e.target.value)}
            placeholder={
              tx({ vi: "VD: Lá tầng dưới vàng rũ sau mưa, chạm đất thấy sũng nước hoặc mới bón phân tuần trước...", en: "e.g. Lower leaves turned yellow after heavy rain; soil feels soggy and smells sour...", zh: "例：大雨后下部叶片黄化下垂，土壤积水且有酸味..." })
            }
            className="w-full px-3.5 py-2 bg-cream-100/70 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 text-forest-950 dark:text-cream-100 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-herbal-500"
          />
        </div>

        {/* Step 5: Multi-Angle Leaf Photos (up to 3) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="block font-bold text-forest-900 dark:text-cream-100 text-xs flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
              <span>
                {isEn
                  ? `6. Multi-Angle Photos (${photos.length}/3 — optional, drag/paste supported)`
                  : `6. Ảnh lá / gốc nhiều góc (${photos.length}/3 — kéo thả hoặc Ctrl+V)`}
              </span>
            </label>
            {photos.length > 0 && photos.length < 3 && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-[11px] font-semibold text-herbal-600 dark:text-emerald-400 hover:underline"
              >
                + {tx({ vi: "Thêm góc ảnh", en: "Add angle", zh: "添加角度" })}
              </button>
            )}
          </div>

          <input
            type="file"
            ref={fileInputRef}
            accept="image/jpeg,image/png,image/webp"
            multiple
            className="hidden"
            onChange={(e) => {
              handleFilesSelected(e.target.files);
              e.target.value = '';
            }}
          />

          {photos.length === 0 ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingOver(true);
              }}
              onDragLeave={() => setIsDraggingOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDraggingOver(false);
                handleFilesSelected(e.dataTransfer.files);
              }}
              className={`border-2 border-dashed rounded-2xl p-4 text-center transition cursor-pointer flex flex-col items-center justify-center min-h-[105px] ${
                isDraggingOver
                  ? 'border-herbal-500 bg-herbal-50 dark:bg-emerald-950/30'
                  : 'border-slate-200 dark:border-slate-700 bg-cream-100/50 dark:bg-charcoal-800/60 hover:border-herbal-500 hover:bg-forest-50/40 dark:hover:bg-charcoal-800'
              }`}
            >
              <Upload className="w-6 h-6 text-slate-400 dark:text-slate-500 mb-1" />
              <p className="text-xs font-bold text-forest-900 dark:text-cream-100">
                {tx({ vi: "Chạm, kéo thả hoặc dán tối đa 3 ảnh (mặt trên, mặt dưới lá, cổ rễ)", en: "Upload, drop, or paste up to 3 photos (leaf top, underside, soil collar)", zh: "点击、拖放或粘贴最多3张照片（叶面、叶背、根颈）" })}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                {tx({ vi: "Tự động tẩy tọa độ GPS bảo mật • Chuyển WebP • Tối đa 5MB/ảnh", en: "Auto EXIF GPS strip • Watermarked WebP • Max 5MB/photo", zh: "自动清除 GPS 定位隐私 • WebP 转换 • 单张最大 5MB" })}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2.5">
              {photos.map((photo, idx) => (
                <div
                  key={photo.id}
                  className="relative rounded-2xl overflow-hidden border border-forest-100 dark:border-slate-700 bg-cream-100 dark:bg-charcoal-800 aspect-[4/3] group"
                >
                  <img
                    src={photo.previewUrl}
                    alt={`Plant angle ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                  {photo.isUploading && (
                    <div className="absolute inset-0 bg-charcoal-900/50 flex items-center justify-center">
                      <Loader2 className="w-5 h-5 text-white animate-spin" />
                    </div>
                  )}
                  <span className="absolute left-1.5 bottom-1.5 px-1.5 py-0.5 rounded-md bg-charcoal-900/75 text-white text-[9px] font-semibold">
                    {idx === 0
                      ? tx({ vi: "Góc 1", en: "Angle 1", zh: "角度 1" })
                      : idx === 1
                      ? tx({ vi: "Góc 2", en: "Angle 2", zh: "角度 2" })
                      : tx({ vi: "Góc 3", en: "Angle 3", zh: "角度 3" })}
                    {photo.uploadFailed ? (tx({ vi: " (Cục bộ)", en: " (Local)", zh: "（本地）" })) : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemovePhoto(photo.id)}
                    aria-label={tx({ vi: "Xóa ảnh", en: "Remove photo", zh: "删除照片" })}
                    className="absolute right-1.5 top-1.5 p-1 rounded-full bg-charcoal-900/75 hover:bg-rose-600 text-white transition"
                  >
                    <CloseIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
              {photos.length < 3 && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-herbal-500 flex flex-col items-center justify-center aspect-[4/3] text-slate-500 dark:text-slate-400 hover:text-herbal-600 transition text-[11px] font-semibold gap-1"
                >
                  <Upload className="w-4 h-4" />
                  <span>{tx({ vi: "Thêm ảnh", en: "Add Photo", zh: "添加照片" })}</span>
                </button>
              )}
            </div>
          )}

          {uploadError && (
            <p className="text-[11px] text-amber-700 dark:text-amber-300 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{uploadError}</span>
            </p>
          )}
        </div>
      </div>

      {/* Scan Mode Selector (3 Tiers: Standard / Cloudflare Member / BYOK Pro) */}
      <div className="pt-3 border-t border-forest-100 dark:border-slate-800 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-forest-900 dark:text-cream-100">
            {tx({
              vi: '6. Chế độ phân tích chẩn đoán:',
              en: '6. Diagnostic Analysis Mode:',
              zh: '6. 诊断分析模式：',
            })}
          </span>
          <span className="text-[10px] text-slate-500 dark:text-slate-400">
            {tx({
              vi: 'Tất cả đều qua lớp Thuật toán 32 bệnh',
              en: 'All modes grounded by 32-Disorder Engine',
              zh: '所有模式均经过 32 种病害引擎初筛',
            })}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {/* Mode 1: Standard */}
          <button
            type="button"
            onClick={() => onScanModeChange('standard')}
            className={`p-2.5 rounded-2xl border text-left transition space-y-1 ${
              scanMode === 'standard'
                ? 'border-herbal-600 bg-herbal-50/70 dark:bg-emerald-950/40 dark:border-emerald-500 ring-1 ring-herbal-500/30'
                : 'border-forest-100 dark:border-slate-700 bg-cream-50/60 dark:bg-charcoal-800/60 hover:border-herbal-400'
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-forest-950 dark:text-cream-50">
                <Cpu className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
                {tx({ vi: 'Bình thường', en: 'Standard', zh: '标准模式' })}
              </span>
              <span className="px-1.5 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 text-[9px] font-bold">
                {tx({ vi: 'Miễn phí', en: 'Free', zh: '免费' })}
              </span>
            </div>
            <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-snug">
              {tx({
                vi: 'Thuật toán 32 bệnh + Quét sắc độ lá tức thì (<30ms). Dùng tham khảo không giới hạn.',
                en: '32-disease rules + instant leaf color scan (<30ms). Unlimited reference use.',
                zh: '32 种病害算法 + 即时叶色扫描（<30ms），无限次参考。',
              })}
            </p>
          </button>

          {/* Mode 2: Cloudflare Community Vision AI */}
          <button
            type="button"
            onClick={() => onScanModeChange('cloudflare')}
            className={`p-2.5 rounded-2xl border text-left transition space-y-1 ${
              scanMode === 'cloudflare'
                ? 'border-sky-600 bg-sky-50/80 dark:bg-sky-950/40 dark:border-sky-500 ring-1 ring-sky-500/30'
                : 'border-forest-100 dark:border-slate-700 bg-cream-50/60 dark:bg-charcoal-800/60 hover:border-sky-400'
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-forest-950 dark:text-cream-50">
                <Cloud className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                {tx({ vi: 'AI Cộng Đồng', en: 'Community AI', zh: '社区视觉 AI' })}
              </span>
              {!isAuthenticated ? (
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-[9px] font-bold">
                  <Lock className="w-2.5 h-2.5" />
                  {tx({ vi: 'Thành viên', en: 'Members', zh: '会员' })}
                </span>
              ) : (
                <span className="px-1.5 py-0.5 rounded-md bg-sky-100 dark:bg-sky-900/60 text-sky-800 dark:text-sky-300 text-[9px] font-bold">
                  {cloudflareQuota
                    ? `${cloudflareQuota.remainingToday}/${cloudflareQuota.dailyLimit}`
                    : '2/2'}
                </span>
              )}
            </div>
            <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-snug">
              {!isAuthenticated
                ? tx({
                    vi: 'Cloudflare Vision AI. Đăng nhập để nhận 2–10 lượt/ngày theo điểm Trái Tim.',
                    en: 'Cloudflare Vision AI. Sign in for 2–10 daily scans by Hearts tier.',
                    zh: 'Cloudflare 视觉 AI。登录按爱心等级享每日 2–10 次额度。',
                  })
                : tx({
                    vi: `Cloudflare AI • Hạng ${cloudflareQuota?.badgeTitle || 'Trái Tim Yêu Vườn'} (${cloudflareQuota?.remainingToday ?? 2}/${cloudflareQuota?.dailyLimit ?? 2} lượt hôm nay).`,
                    en: `Cloudflare AI • Tier ${cloudflareQuota?.tier ?? 2} (${cloudflareQuota?.remainingToday ?? 2}/${cloudflareQuota?.dailyLimit ?? 2} scans left today).`,
                    zh: `Cloudflare AI • 等级 ${cloudflareQuota?.tier ?? 2}（今日剩余 ${cloudflareQuota?.remainingToday ?? 2}/${cloudflareQuota?.dailyLimit ?? 2} 次）。`,
                  })}
            </p>
          </button>

          {/* Mode 3: BYOK Pro */}
          <button
            type="button"
            onClick={() => onScanModeChange('byok')}
            className={`p-2.5 rounded-2xl border text-left transition space-y-1 ${
              scanMode === 'byok'
                ? 'border-amber-600 bg-amber-50/80 dark:bg-amber-950/40 dark:border-amber-500 ring-1 ring-amber-500/30'
                : 'border-forest-100 dark:border-slate-700 bg-cream-50/60 dark:bg-charcoal-800/60 hover:border-amber-400'
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-forest-950 dark:text-cream-50">
                <Key className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                {tx({ vi: 'Chuyên sâu', en: 'Pro BYOK', zh: '专业密钥' })}
              </span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[9px] font-bold ${
                  hasVisionKey
                    ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300'
                    : 'bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300'
                }`}
              >
                {hasVisionKey
                  ? tx({ vi: 'Đã gắn Key', en: 'Ready', zh: '已配置' })
                  : tx({ vi: 'Cần Key', en: 'Setup', zh: '需密钥' })}
              </span>
            </div>
            <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-snug">
              {tx({
                vi: 'Gemini 2.5 / GPT-4o cá nhân kết hợp Hồ sơ Sơ khám, soi tới 3 ảnh sắc nét.',
                en: 'Personal Gemini 2.5 / GPT-4o grounded with Evidence Pack, up to 3 HD photos.',
                zh: '个人 Gemini 2.5 / GPT-4o 结合初筛档案，支持 3 张高清叶照。',
              })}
            </p>
          </button>
        </div>

        {scanMode === 'byok' && !hasVisionKey && (
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-900 dark:text-amber-200">
            <span>
              {tx({
                vi: 'Bạn chưa nhập Gemini / OpenAI API Key cho chế độ Chuyên sâu.',
                en: 'Connect your free Gemini or OpenAI API key to run Pro BYOK Vision.',
                zh: '您尚未绑定 Gemini 或 OpenAI API 密钥。',
              })}
            </span>
            <button
              type="button"
              onClick={onOpenKeyModal}
              className="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-[10px] shrink-0"
            >
              {tx({ vi: 'Cài Key ngay', en: 'Setup Key', zh: '立即配置' })}
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={onRunDiagnosis}
          disabled={isScanning || !canDiagnose}
          className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-forest-900 via-forest-800 to-herbal-700 dark:from-emerald-600 dark:to-teal-600 hover:opacity-95 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition disabled:opacity-40"
        >
          {isScanning ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>
                {tx({ vi: "Đang Phân Tích Bệnh Lý Cây Trồng...", en: "Analyzing Symptoms & Pathology...", zh: "正在分析作物病理..." })}
              </span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>
                {scanMode === 'byok' && hasVisionKey
                  ? tx({
                      vi: `Chẩn Đoán Chuyên Sâu BYOK${photos.length > 0 ? ` (${photos.length} ảnh)` : ''}`,
                      en: `Run Grounded BYOK Diagnosis${photos.length > 0 ? ` (${photos.length} photo${photos.length > 1 ? 's' : ''})` : ''}`,
                      zh: `运行专业 BYOK 诊断${photos.length > 0 ? `（${photos.length} 张图）` : ''}`,
                    })
                  : scanMode === 'cloudflare'
                  ? tx({
                      vi: 'Khám AI Thị Giác Cộng Đồng (Cloudflare)',
                      en: 'Run Community Vision AI (Cloudflare)',
                      zh: '运行社区视觉 AI 诊断（Cloudflare）',
                    })
                  : tx({
                      vi: 'Chẩn Đoán Tham Khảo (Miễn Phí Tức Thì)',
                      en: 'Run Instant Reference Diagnosis (Free)',
                      zh: '立即免费参考诊断',
                    })}
              </span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onSubmitToCommunity}
          disabled={isSubmittingCommunity || !description.trim()}
          className="w-full py-2 px-3 rounded-xl bg-forest-50 dark:bg-charcoal-800 hover:bg-forest-100 dark:hover:bg-slate-800 text-forest-900 dark:text-cream-100 border border-forest-100 dark:border-slate-700 font-semibold text-xs flex items-center justify-center gap-1.5 transition disabled:opacity-40"
        >
          {isSubmittingCommunity ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Send className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
          )}
          <span>
            {tx({ vi: "Đăng Ca Bệnh Hỏi Thêm Cộng Đồng Nhà Vườn", en: "Post Case to Community Gardeners Club", zh: "发布案例至园丁社群求助" })}
          </span>
        </button>
      </div>
    </div>
  );
};
