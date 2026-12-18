import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Loader2,
  Lock,
  Sparkles,
  Upload,
  X,
  X as CloseIcon,
} from 'lucide-react';
import type { PlantCategory, SwapOffer, SwapOfferType, UserProfile } from '../../types/index.ts';
import type { SwapDeliveryMethod, SwapItemFormat, SwapPlantCategory } from './types.ts';
import { SEED_PLANTS } from '../../data/plants.ts';
import {
  DEFAULT_SWAP_IMAGE,
  extractProvinceLabel,
  inferPlantCategory,
  inferPlantMatchFromCatalog,
  normalizeItemFormat,
} from '../../engines/swap/swapEngine.ts';
import { checkCommunityModeration } from '../../utils/moderation.ts';
import { applyWatermarkAndStripExif } from '../../utils/watermark.ts';
import { uploadPlantImage } from '../../services/apiService.ts';

interface CreateEditOfferModalProps {
  isOpen: boolean;
  initialOffer?: SwapOffer | null;
  defaultOfferType?: SwapOfferType;
  currentUser?: UserProfile | null;
  onClose: () => void;
  onSave: (payload: {
    id?: string;
    plant_name: string;
    scientific_name: string;
    offer_type: SwapOfferType;
    item_type: string;
    item_format: SwapItemFormat;
    plant_category: SwapPlantCategory;
    delivery_method: SwapDeliveryMethod;
    quantity_total: number;
    wanted_in_return: string;
    linked_plant_slug?: string;
    linked_plant_category?: PlantCategory;
    region_zone: 'north' | 'central' | 'south';
    location_name: string;
    province_name: string;
    description: string;
    contact_note: string;
    user_name: string;
    user_avatar: string;
    image_url: string;
    quarantine_pledge: boolean;
  }) => Promise<void>;
  isEn: boolean;
}

const FORMAT_LABELS: Record<SwapItemFormat, { vi: string; en: string }> = {
  cutting: { vi: 'Cành giâm khỏe rễ', en: 'Rooted stem cuttings' },
  seedling: { vi: 'Cây con bầu đất', en: 'Potted young seedling' },
  seed: { vi: 'Hạt giống sấy khô tự nhiên', en: 'Sun-dried seeds' },
  bulb: { vi: 'Củ / Rễ giống', en: 'Bulb / Rhizome' },
  potted: { vi: 'Cây chậu thuần khỏe', en: 'Healthy potted plant' },
};

export const CreateEditOfferModal: React.FC<CreateEditOfferModalProps> = ({
  isOpen,
  initialOffer,
  defaultOfferType = 'giveaway',
  currentUser,
  onClose,
  onSave,
  isEn,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [plantName, setPlantName] = useState('');
  const [scientificName, setScientificName] = useState('');
  const [offerType, setOfferType] = useState<SwapOfferType>('giveaway');
  const [itemFormat, setItemFormat] = useState<SwapItemFormat>('cutting');
  const [plantCategory, setPlantCategory] = useState<SwapPlantCategory>('herb');
  const [deliveryMethod, setDeliveryMethod] = useState<SwapDeliveryMethod>('both');
  const [quantityTotal, setQuantityTotal] = useState<number>(3);
  const [wantedInReturn, setWantedInReturn] = useState('');
  const [linkedSlug, setLinkedSlug] = useState<string | undefined>(undefined);
  const [linkedCategory, setLinkedCategory] = useState<PlantCategory | undefined>(undefined);
  const [regionZone, setRegionZone] = useState<'north' | 'central' | 'south'>('north');
  const [locationName, setLocationName] = useState('');
  const [description, setDescription] = useState('');
  const [contactNote, setContactNote] = useState('');
  const [userName, setUserName] = useState('');
  const [pledgedQuarantine, setPledgedQuarantine] = useState(true);

  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (initialOffer) {
      setPlantName(initialOffer.plant_name);
      setScientificName(initialOffer.scientific_name || '');
      setOfferType(initialOffer.offer_type);
      setItemFormat(normalizeItemFormat(initialOffer.item_type, initialOffer.item_format));
      setPlantCategory(
        inferPlantCategory(
          initialOffer.plant_name,
          initialOffer.plant_category,
          initialOffer.linked_plant_category
        )
      );
      setDeliveryMethod(initialOffer.delivery_method || 'meetup');
      setQuantityTotal(initialOffer.quantity_total ?? 1);
      setWantedInReturn(initialOffer.wanted_in_return || '');
      setLinkedSlug(initialOffer.linked_plant_slug);
      setLinkedCategory(initialOffer.linked_plant_category);
      setRegionZone(initialOffer.region_zone);
      setLocationName(initialOffer.location_name);
      setDescription(initialOffer.description);
      setContactNote(initialOffer.contact_note || '');
      setUserName(initialOffer.user_name);
      setPledgedQuarantine(initialOffer.quarantine_pledge);
      setUploadedImageUrl(
        initialOffer.image_url && !initialOffer.image_url.includes('logo.jpg')
          ? initialOffer.image_url
          : null
      );
    } else {
      setPlantName('');
      setScientificName('');
      setOfferType(defaultOfferType || 'giveaway');
      setItemFormat('cutting');
      setPlantCategory('herb');
      setDeliveryMethod('both');
      setQuantityTotal(3);
      setWantedInReturn('');
      setLinkedSlug(undefined);
      setLinkedCategory(undefined);
      setRegionZone('north');
      setLocationName('');
      setDescription('');
      setContactNote('');
      setUserName(currentUser?.name || (isEn ? 'Neighborhood Gardener' : 'Bạn (Chủ Vườn)'));
      setPledgedQuarantine(true);
      setUploadedImageUrl(null);
    }
    setUploadError(null);
    setShowSuggestions(false);
  }, [isOpen, initialOffer, defaultOfferType, currentUser, isEn]);

  const catalogMatches = useMemo(
    () => inferPlantMatchFromCatalog(plantName, SEED_PLANTS, 5),
    [plantName]
  );

  const liveModerationWarning = useMemo(() => {
    const combined = `${plantName} ${description} ${wantedInReturn} ${contactNote}`;
    const res = checkCommunityModeration(combined);
    return res.isFlagged ? res : null;
  }, [plantName, description, wantedInReturn, contactNote]);

  if (!isOpen) return null;

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setUploadError(isEn ? 'Maximum image size is 5MB' : 'Dung lượng ảnh tối đa 5MB');
      return;
    }

    setUploadError(null);
    setIsUploadingImage(true);
    try {
      const watermarkedFile = await applyWatermarkAndStripExif(file, {
        authorName: userName || (isEn ? 'Plant Exchanger' : 'Chủ Vườn Trao Đổi'),
        brandText: 'yeutrongcay.com',
      });
      const res = await uploadPlantImage(watermarkedFile);
      if (res.success && res.url) {
        setUploadedImageUrl(res.url);
      } else {
        setUploadError(res.error || (isEn ? 'Failed to upload image' : 'Lỗi khi tải ảnh lên máy chủ'));
      }
    } catch (err: any) {
      setUploadError(err.message || (isEn ? 'Image processing error' : 'Lỗi khi xử lý hình ảnh'));
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!plantName.trim() || !locationName.trim() || !description.trim() || !contactNote.trim()) {
      return;
    }

    setIsSaving(true);
    try {
      const label = FORMAT_LABELS[itemFormat];
      await onSave({
        id: initialOffer?.id,
        plant_name: plantName.trim(),
        scientific_name:
          scientificName.trim() || (isEn ? 'Homegrown Variety' : 'Giống nhà vườn bản địa'),
        offer_type: offerType,
        item_type: isEn ? label.en : label.vi,
        item_format: itemFormat,
        plant_category: plantCategory,
        delivery_method: deliveryMethod,
        quantity_total: Math.max(1, quantityTotal),
        wanted_in_return: wantedInReturn.trim(),
        linked_plant_slug: linkedSlug,
        linked_plant_category: linkedCategory,
        region_zone: regionZone,
        location_name: locationName.trim(),
        province_name: extractProvinceLabel(locationName.trim(), regionZone, isEn),
        description: description.trim(),
        contact_note: contactNote.trim(),
        user_name: userName.trim() || (isEn ? 'Neighborhood Gardener' : 'Bạn (Chủ Vườn)'),
        user_avatar:
          currentUser?.avatar_url ||
          initialOffer?.user_avatar ||
          'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
        image_url: uploadedImageUrl || DEFAULT_SWAP_IMAGE,
        quarantine_pledge: pledgedQuarantine,
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-charcoal-950/70 backdrop-blur-xs overflow-y-auto animate-fade-in">
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-forest-100 dark:border-slate-800 p-5 sm:p-6 relative my-auto">
        <div className="flex items-center justify-between pb-4 border-b border-forest-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold">
              🌱
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-forest-950 dark:text-cream-50">
                {initialOffer
                  ? isEn ? 'Edit Swap Listing' : 'Chỉnh Sửa Tin Trao Đổi'
                  : isEn ? 'Post Plant / Seed Offer' : 'Đăng Tin Tặng / Đổi Giống Cây'}
              </h3>
              <p className="text-xs text-forest-700 dark:text-slate-400">
                {isEn
                  ? 'Auto-links to 160+ botanical care guides & strips photo GPS'
                  : 'Tự động liên kết 160+ cẩm nang cây trồng & tẩy sạch GPS ảnh'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-forest-50 dark:bg-charcoal-800 hover:bg-forest-100 dark:hover:bg-slate-700 text-forest-800 dark:text-cream-100 flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          {/* Live Moderation Banner */}
          {liveModerationWarning && (
            <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs text-rose-900 dark:text-rose-200 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">
                  {isEn ? 'Biosecurity / Red Book Gatekeeper Alert' : 'Cảnh báo Kiểm duyệt Sách Đỏ / Loài cấm'}
                </p>
                <p className="mt-0.5">{liveModerationWarning.reason}</p>
              </div>
            </div>
          )}

          {/* Plant Name + Species Autocomplete */}
          <div className="relative">
            <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
              {isEn ? 'Plant / Seed / Cutting Variety Name *' : 'Tên Giống Cây / Cành Giâm / Hạt Giống *'}
            </label>
            <input
              type="text"
              required
              placeholder={
                isEn
                  ? 'e.g., Indian Borage, Taiwan Guava, Stevia...'
                  : 'Ví dụ: Húng Chanh, Ổi Lê Đài Loan, Cỏ Ngọt Stevia...'
              }
              value={plantName}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                setPlantName(e.target.value);
                setShowSuggestions(true);
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs sm:text-sm text-forest-950 dark:text-cream-50 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
            />

            {showSuggestions && catalogMatches.length > 0 && (
              <div className="mt-1.5 rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-charcoal-800 shadow-lg overflow-hidden z-20">
                <div className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/60 text-[10px] font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>
                    {isEn ? 'Link to Encyclopedia Species (Auto-fill):' : 'Gợi ý khớp Kho Cây Trồng (Điền nhanh):'}
                  </span>
                </div>
                {catalogMatches.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setPlantName(m.common_name);
                      setScientificName(m.scientific_name);
                      setLinkedSlug(m.slug);
                      setLinkedCategory(m.category);
                      setPlantCategory(inferPlantCategory(m.common_name, undefined, m.category));
                      setShowSuggestions(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-emerald-50/70 dark:hover:bg-charcoal-700 flex items-center justify-between border-t border-forest-50 dark:border-slate-700"
                  >
                    <div>
                      <span className="font-bold text-forest-950 dark:text-cream-50">{m.common_name}</span>
                      <span className="ml-2 text-[11px] font-mono italic text-slate-500 dark:text-slate-400">
                        {m.scientific_name}
                      </span>
                    </div>
                    <BookOpen className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  </button>
                ))}
              </div>
            )}

            {linkedSlug && (
              <div className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-3 h-3" />
                <span>
                  {isEn ? 'Linked to Botanical Care Guide' : 'Đã liên kết Cẩm nang trồng Yêu Trồng Cây'}
                </span>
              </div>
            )}
          </div>

          {/* Scientific Name & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Scientific Name (Optional)' : 'Tên khoa học (Tùy chọn)'}
              </label>
              <input
                type="text"
                value={scientificName}
                onChange={(e) => setScientificName(e.target.value)}
                placeholder="e.g., Plectranthus amboinicus"
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Plant Group *' : 'Nhóm cây trồng *'}
              </label>
              <select
                value={plantCategory}
                onChange={(e) => setPlantCategory(e.target.value as SwapPlantCategory)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
              >
                <option value="herb">{isEn ? 'Herbs & Spices' : 'Thảo dược & Gia vị'}</option>
                <option value="fruit">{isEn ? 'Balcony Fruit Trees' : 'Cây ăn quả chậu'}</option>
                <option value="vegetable">{isEn ? 'Vegetables & Vines' : 'Rau & Dây leo ăn trái'}</option>
                <option value="ornamental">{isEn ? 'Ornamentals & Flowers' : 'Cây cảnh & Hoa'}</option>
                <option value="seed">{isEn ? 'Heirloom Seeds' : 'Kho hạt giống'}</option>
                <option value="rare">{isEn ? 'Cultivated Rare' : 'Giống đặc hữu thuần'}</option>
              </select>
            </div>
          </div>

          {/* Offer Type, Format, Quantity & Delivery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Exchange Format *' : 'Hình thức chia sẻ *'}
              </label>
              <select
                value={offerType}
                onChange={(e) => setOfferType(e.target.value as SwapOfferType)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
              >
                <option value="giveaway">{isEn ? '🎁 Free Giveaway (0đ)' : '🎁 Tặng Miễn Phí (0đ)'}</option>
                <option value="exchange">{isEn ? '🔄 Direct Plant Swap' : '🔄 Giao Lưu Đổi Cây'}</option>
                <option value="seek">{isEn ? '🔍 Seeking Variety' : '🔍 Cần Tìm Giống'}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Propagation Format *' : 'Quy cách vật phẩm *'}
              </label>
              <select
                value={itemFormat}
                onChange={(e) => setItemFormat(e.target.value as SwapItemFormat)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
              >
                {(Object.keys(FORMAT_LABELS) as SwapItemFormat[]).map((key) => (
                  <option key={key} value={key}>
                    {isEn ? FORMAT_LABELS[key].en : FORMAT_LABELS[key].vi}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Available Slots *' : 'Số suất chia sẻ *'}
              </label>
              <input
                type="number"
                min={1}
                max={100}
                required
                value={quantityTotal}
                onChange={(e) => setQuantityTotal(Math.max(1, Number(e.target.value) || 1))}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Handoff / Shipping *' : 'Giao nhận / Vận chuyển *'}
              </label>
              <select
                value={deliveryMethod}
                onChange={(e) => setDeliveryMethod(e.target.value as SwapDeliveryMethod)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
              >
                <option value="both">{isEn ? 'Meetup & Postal Ship' : 'Gặp trực tiếp & Ship bưu điện'}</option>
                <option value="meetup">{isEn ? 'Local Meetup Only' : 'Chỉ gặp trực tiếp'}</option>
                <option value="postal_ship">{isEn ? 'Postal Shipping Only' : 'Chỉ gửi bưu điện'}</option>
              </select>
            </div>
          </div>

          {/* Wanted in return */}
          {(offerType === 'exchange' || offerType === 'seek') && (
            <div>
              <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
                {offerType === 'seek'
                  ? isEn ? 'What You Can Gift Back (Optional)' : 'Bạn có thể tặng lại gì (Tùy chọn)'
                  : isEn ? 'Plant Wanted in Exchange *' : 'Giống cây mong muốn đổi lại *'}
              </label>
              <input
                type="text"
                required={offerType === 'exchange'}
                value={wantedInReturn}
                onChange={(e) => setWantedInReturn(e.target.value)}
                placeholder={
                  isEn
                    ? 'e.g., Dwarf Ambarella, Mint cuttings, or Heirloom seeds...'
                    : 'Ví dụ: Cóc Thái lùn, Cành Bạc Hà Âu, hoặc Hạt Mướp Đắng...'
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
              />
            </div>
          )}

          {/* Region & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Geographic Region *' : 'Vùng miền *'}
              </label>
              <select
                value={regionZone}
                onChange={(e) => setRegionZone(e.target.value as 'north' | 'central' | 'south')}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
              >
                <option value="north">{isEn ? 'Northern Vietnam' : 'Hà Nội & Miền Bắc'}</option>
                <option value="central">{isEn ? 'Central & Highlands' : 'Đà Nẵng, Huế & Miền Trung'}</option>
                <option value="south">{isEn ? 'Southern Vietnam' : 'TP.HCM & Miền Nam'}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'District & Province (H8 Safe) *' : 'Quận/Huyện, Tỉnh (Bảo mật H8) *'}
              </label>
              <input
                type="text"
                required
                placeholder={isEn ? 'e.g., Cau Giay, Hanoi' : 'Ví dụ: Q. Cầu Giấy, Hà Nội'}
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
              />
              <p className="text-[10px] text-emerald-700 dark:text-emerald-400 mt-1 flex items-center gap-1">
                <Lock className="w-3 h-3" />
                <span>{isEn ? 'Enter district/city only—no home address.' : 'Chỉ ghi Quận/Tỉnh, không ghi số nhà riêng.'}</span>
              </p>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
              {isEn ? 'Plant Health & Exchange Details *' : 'Mô tả tình trạng cây & điều kiện giao lưu *'}
            </label>
            <textarea
              required
              rows={3}
              placeholder={
                isEn
                  ? 'Describe mother plant health, rooting condition, cutting height...'
                  : 'Mô tả cây mẹ khỏe mạnh, rễ đã ra ổn định, chiều cao cây hoặc tỷ lệ nảy mầm...'
              }
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs sm:text-sm text-forest-950 dark:text-cream-50"
            />
          </div>

          {/* Upload Photo */}
          <div>
            <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
              {isEn ? 'Actual Photo of Cuttings / Plant (Optional)' : 'Ảnh thực tế cành/cây (Tùy chọn)'}
            </label>
            <input
              type="file"
              ref={fileInputRef}
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={handleImageFileChange}
            />

            {uploadedImageUrl ? (
              <div className="relative rounded-2xl overflow-hidden border border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/30 p-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={uploadedImageUrl}
                    alt="Uploaded plant"
                    className="w-12 h-12 object-cover rounded-xl border border-white shrink-0 shadow-xs"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-emerald-900 dark:text-emerald-200 truncate">
                      {isEn ? 'Photo securely uploaded' : 'Ảnh đã tải lên an toàn'}
                    </p>
                    <p className="text-[10px] text-emerald-700 dark:text-emerald-400">
                      {isEn ? 'GPS EXIF Stripped • WebP' : 'Đã tẩy sạch EXIF GPS • Chuẩn WebP'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setUploadedImageUrl(null)}
                  className="p-1.5 rounded-full hover:bg-white dark:hover:bg-charcoal-800 text-gray-500 hover:text-rose-600 transition"
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className={`border border-dashed rounded-xl p-3 text-center transition cursor-pointer ${
                    isUploadingImage
                      ? 'border-emerald-400 bg-emerald-50/30 dark:bg-emerald-950/30'
                      : 'border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 hover:border-emerald-500'
                  }`}
                >
                  {isUploadingImage ? (
                    <div className="flex items-center justify-center gap-2 text-emerald-700 dark:text-emerald-300 py-1">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span className="text-xs font-semibold">
                        {isEn ? 'Stripping GPS EXIF & converting WebP...' : 'Đang tẩy EXIF GPS & nén WebP...'}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2 text-forest-700 dark:text-slate-300 py-1">
                      <Upload className="w-4 h-4" />
                      <span className="text-xs font-medium">
                        {isEn ? 'Upload plant photo (Auto-stripped GPS, Max 5MB)' : 'Tải ảnh cây (Tự động tẩy GPS, Tối đa 5MB)'}
                      </span>
                    </div>
                  )}
                </div>
                {uploadError && (
                  <p className="text-[10px] text-rose-600 dark:text-rose-400 mt-1 font-medium">{uploadError}</p>
                )}
                <p className="text-[11px] text-forest-600 dark:text-slate-400 mt-1.5">
                  {isEn
                    ? 'If no photo is uploaded, the official Yêu Trồng Cây logo (/logo.jpg) will be used.'
                    : 'Nếu không tải ảnh lên, hệ thống sẽ tự động dùng logo website Yêu Trồng Cây (/logo.jpg) làm ảnh đại diện.'}
                </p>
              </div>
            )}
          </div>

          {/* Display Name & Contact Note */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Display Name *' : 'Tên hiển thị chủ vườn *'}
              </label>
              <input
                type="text"
                required
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Contact Note (Zalo / Pickup) *' : 'Thông tin hẹn nhận / Zalo *'}
              </label>
              <input
                type="text"
                required
                placeholder={isEn ? 'e.g., Zalo 090x... pickup after 5 PM' : 'Ví dụ: Zalo 090x... hoặc hẹn cuối tuần'}
                value={contactNote}
                onChange={(e) => setContactNote(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
              />
            </div>
          </div>

          {/* 7-Day Quarantine Pledge */}
          <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-start gap-3">
            <input
              type="checkbox"
              id="quarantine_pledge_modal"
              required
              checked={pledgedQuarantine}
              onChange={(e) => setPledgedQuarantine(e.target.checked)}
              className="mt-0.5 w-4 h-4 text-emerald-600 rounded-sm focus:ring-emerald-500 border-gray-300"
            />
            <label
              htmlFor="quarantine_pledge_modal"
              className="text-xs text-emerald-950 dark:text-emerald-100 leading-relaxed font-medium"
            >
              {isEn
                ? 'I commit that this plant material is pest-free, not on the Red Book / Invasive ban list, and follows 7-day biosecurity quarantine.'
                : 'Tôi cam kết giống cây khỏe mạnh, không thuộc Sách Đỏ / loài xâm hại và tuân thủ quy tắc cách ly kiểm dịch 7 ngày.'}
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-forest-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-forest-800 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-charcoal-800 transition"
            >
              {isEn ? 'Cancel' : 'Hủy bỏ'}
            </button>
            <button
              type="submit"
              disabled={isSaving || isUploadingImage}
              className="px-5 py-2.5 rounded-xl bg-forest-900 hover:bg-forest-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition disabled:opacity-60"
            >
              {isSaving
                ? isEn ? 'Saving...' : 'Đang lưu...'
                : initialOffer
                ? isEn ? 'Save Changes' : 'Lưu Thay Đổi'
                : isEn ? 'Publish Offer (+15 Karma)' : 'Đăng Tin Ngay (+15 Karma)'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
