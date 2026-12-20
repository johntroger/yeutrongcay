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
import { tx } from '../../utils/localeUtils.ts';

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
      setUserName(currentUser?.name || (tx({ vi: "Bạn (Chủ Vườn)", en: "Neighborhood Gardener", zh: "社区园艺师" })));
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
      setUploadError(tx({ vi: "Dung lượng ảnh tối đa 5MB", en: "Maximum image size is 5MB", zh: "图片最大限制为 5MB" }));
      return;
    }

    setUploadError(null);
    setIsUploadingImage(true);
    try {
      const watermarkedFile = await applyWatermarkAndStripExif(file, {
        authorName: userName || (tx({ vi: "Chủ Vườn Trao Đổi", en: "Plant Exchanger", zh: "植物交换者" })),
        brandText: 'yeutrongcay.com',
      });
      const res = await uploadPlantImage(watermarkedFile);
      if (res.success && res.url) {
        setUploadedImageUrl(res.url);
      } else {
        setUploadError(res.error || (tx({ vi: "Lỗi khi tải ảnh lên máy chủ", en: "Failed to upload image", zh: "图片上传服务器失败" })));
      }
    } catch (err: any) {
      setUploadError(err.message || (tx({ vi: "Lỗi khi xử lý hình ảnh", en: "Image processing error", zh: "图片处理错误" })));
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
          scientificName.trim() || (tx({ vi: "Giống nhà vườn bản địa", en: "Homegrown Variety", zh: "本土自培品种" })),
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
        user_name: userName.trim() || (tx({ vi: "Bạn (Chủ Vườn)", en: "Neighborhood Gardener", zh: "社区园艺师" })),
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
                  ? tx({ vi: "Chỉnh Sửa Tin Trao Đổi", en: "Edit Swap Listing", zh: "编辑交换信息" })
                  : tx({ vi: "Đăng Tin Tặng / Đổi Giống Cây", en: "Post Plant / Seed Offer", zh: "发布植物/种子赠送" })}
              </h3>
              <p className="text-xs text-forest-700 dark:text-slate-400">
                {tx({ vi: "Tự động liên kết 160+ cẩm nang cây trồng & tẩy sạch GPS ảnh", en: "Auto-links to 160+ botanical care guides & strips photo GPS", zh: "自动链接 160+ 种植指南并擦除照片 GPS" })}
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
                  {tx({ vi: "Cảnh báo Kiểm duyệt Sách Đỏ / Loài cấm", en: "Biosecurity / Red Book Gatekeeper Alert", zh: "生物安全/红皮书守门人警报" })}
                </p>
                <p className="mt-0.5">{liveModerationWarning.reason}</p>
              </div>
            </div>
          )}

          {/* Plant Name + Species Autocomplete */}
          <div className="relative">
            <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
              {tx({ vi: "Tên Giống Cây / Cành Giâm / Hạt Giống *", en: "Plant / Seed / Cutting Variety Name *", zh: "植物/枝条/种子品种名称 *" })}
            </label>
            <input
              type="text"
              required
              placeholder={
                tx({ vi: "Ví dụ: Húng Chanh, Ổi Lê Đài Loan, Cỏ Ngọt Stevia...", en: "e.g., Indian Borage, Taiwan Guava, Stevia...", zh: "例如：过江藤、台农番石榴、甜叶菊..." })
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
                    {tx({ vi: "Gợi ý khớp Kho Cây Trồng (Điền nhanh):", en: "Link to Encyclopedia Species (Auto-fill):", zh: "链接百科物种 (自动填充):" })}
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
                  {tx({ vi: "Đã liên kết Cẩm nang trồng Yêu Trồng Cây", en: "Linked to Botanical Care Guide", zh: "已关联 YeuTrongCay 种植指南" })}
                </span>
              </div>
            )}
          </div>

          {/* Scientific Name & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
                {tx({ vi: "Tên khoa học (Tùy chọn)", en: "Scientific Name (Optional)", zh: "学名 (可选)" })}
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
                {tx({ vi: "Nhóm cây trồng *", en: "Plant Group *", zh: "植物分类 *" })}
              </label>
              <select
                value={plantCategory}
                onChange={(e) => setPlantCategory(e.target.value as SwapPlantCategory)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
              >
                <option value="herb">{tx({ vi: "Thảo dược & Gia vị", en: "Herbs & Spices", zh: "草本与香料" })}</option>
                <option value="fruit">{tx({ vi: "Cây ăn quả chậu", en: "Balcony Fruit Trees", zh: "阳台果树" })}</option>
                <option value="vegetable">{tx({ vi: "Rau & Dây leo ăn trái", en: "Vegetables & Vines", zh: "蔬菜与藤本" })}</option>
                <option value="ornamental">{tx({ vi: "Cây cảnh & Hoa", en: "Ornamentals & Flowers", zh: "观赏植物与花卉" })}</option>
                <option value="seed">{tx({ vi: "Kho hạt giống", en: "Heirloom Seeds", zh: "传家宝种子库" })}</option>
                <option value="rare">{tx({ vi: "Giống đặc hữu thuần", en: "Cultivated Rare", zh: "纯正特有品种" })}</option>
              </select>
            </div>
          </div>

          {/* Offer Type, Format, Quantity & Delivery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
                {tx({ vi: "Hình thức chia sẻ *", en: "Exchange Format *", zh: "分享形式 *" })}
              </label>
              <select
                value={offerType}
                onChange={(e) => setOfferType(e.target.value as SwapOfferType)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
              >
                <option value="giveaway">{tx({ vi: "🎁 Tặng Miễn Phí (0đ)", en: "🎁 Free Giveaway ($0)", zh: "🎁 免费赠送 (¥0)" })}</option>
                <option value="exchange">{tx({ vi: "🔄 Giao Lưu Đổi Cây", en: "🔄 Direct Plant Swap", zh: "🔄 直接植物交换" })}</option>
                <option value="seek">{tx({ vi: "🔍 Cần Tìm Giống", en: "🔍 Seeking Variety", zh: "🔍 寻找品种" })}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
                {tx({ vi: "Quy cách vật phẩm *", en: "Propagation Format *", zh: "繁殖规格 *" })}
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
                {tx({ vi: "Số suất chia sẻ *", en: "Available Slots *", zh: "分享名额 *" })}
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
                {tx({ vi: "Giao nhận / Vận chuyển *", en: "Handoff / Shipping *", zh: "交接/配送 *" })}
              </label>
              <select
                value={deliveryMethod}
                onChange={(e) => setDeliveryMethod(e.target.value as SwapDeliveryMethod)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
              >
                <option value="both">{tx({ vi: "Gặp trực tiếp & Ship bưu điện", en: "Meetup & Postal Ship", zh: "当面交付与邮寄" })}</option>
                <option value="meetup">{tx({ vi: "Chỉ gặp trực tiếp", en: "Local Meetup Only", zh: "仅限当面交付" })}</option>
                <option value="postal_ship">{tx({ vi: "Chỉ gửi bưu điện", en: "Postal Shipping Only", zh: "仅限邮寄" })}</option>
              </select>
            </div>
          </div>

          {/* Wanted in return */}
          {(offerType === 'exchange' || offerType === 'seek') && (
            <div>
              <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
                {offerType === 'seek'
                  ? tx({ vi: "Bạn có thể tặng lại gì (Tùy chọn)", en: "What You Can Gift Back (Optional)", zh: "你可以回赠什么 (可选)" })
                  : tx({ vi: "Giống cây mong muốn đổi lại *", en: "Plant Wanted in Exchange *", zh: "希望交换的植物 *" })}
              </label>
              <input
                type="text"
                required={offerType === 'exchange'}
                value={wantedInReturn}
                onChange={(e) => setWantedInReturn(e.target.value)}
                placeholder={
                  tx({ vi: "Ví dụ: Cóc Thái lùn, Cành Bạc Hà Âu, hoặc Hạt Mướp Đắng...", en: "e.g., Dwarf Ambarella, Mint cuttings, or Heirloom seeds...", zh: "例如：矮生人面果、欧洲薄荷枝条或苦瓜种子..." })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
              />
            </div>
          )}

          {/* Region & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
                {tx({ vi: "Vùng miền *", en: "Geographic Region *", zh: "地理区域 *" })}
              </label>
              <select
                value={regionZone}
                onChange={(e) => setRegionZone(e.target.value as 'north' | 'central' | 'south')}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
              >
                <option value="north">{tx({ vi: "Hà Nội & Miền Bắc", en: "Northern Vietnam", zh: "河内与越南北部" })}</option>
                <option value="central">{tx({ vi: "Đà Nẵng, Huế & Miền Trung", en: "Central & Highlands", zh: "岘港、顺化与越南中部" })}</option>
                <option value="south">{tx({ vi: "TP.HCM & Miền Nam", en: "Southern Vietnam", zh: "越南南部" })}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
                {tx({ vi: "Quận/Huyện, Tỉnh (Bảo mật H8) *", en: "District & Province (H8 Safe) *", zh: "区/县、省 (H8 安全) *" })}
              </label>
              <input
                type="text"
                required
                placeholder={tx({ vi: "Ví dụ: Q. Cầu Giấy, Hà Nội", en: "e.g., Cau Giay, Hanoi", zh: "例如：纸桥郡，河内" })}
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs text-forest-950 dark:text-cream-50"
              />
              <p className="text-[10px] text-emerald-700 dark:text-emerald-400 mt-1 flex items-center gap-1">
                <Lock className="w-3 h-3" />
                <span>{tx({ vi: "Chỉ ghi Quận/Tỉnh, không ghi số nhà riêng.", en: "Enter district/city only—no home address.", zh: "仅填写区/市，无需填写具体门牌号。" })}</span>
              </p>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
              {tx({ vi: "Mô tả tình trạng cây & điều kiện giao lưu *", en: "Plant Health & Exchange Details *", zh: "植物健康与交换详情 *" })}
            </label>
            <textarea
              required
              rows={3}
              placeholder={
                tx({ vi: "Mô tả cây mẹ khỏe mạnh, rễ đã ra ổn định, chiều cao cây hoặc tỷ lệ nảy mầm...", en: "Describe mother plant health, rooting condition, cutting height...", zh: "描述母株健康状况、根系生长情况、枝条高度..." })
              }
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-800 text-xs sm:text-sm text-forest-950 dark:text-cream-50"
            />
          </div>

          {/* Upload Photo */}
          <div>
            <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
              {tx({ vi: "Ảnh thực tế cành/cây (Tùy chọn)", en: "Actual Photo of Cuttings / Plant (Optional)", zh: "枝条/植物实拍图 (可选)" })}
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
                      {tx({ vi: "Ảnh đã tải lên an toàn", en: "Photo securely uploaded", zh: "图片已安全上传" })}
                    </p>
                    <p className="text-[10px] text-emerald-700 dark:text-emerald-400">
                      {tx({ vi: "Đã tẩy sạch EXIF GPS • Chuẩn WebP", en: "GPS EXIF Stripped • WebP", zh: "已清除 GPS EXIF • WebP 格式" })}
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
                        {tx({ vi: "Đang tẩy EXIF GPS & nén WebP...", en: "Stripping GPS EXIF & converting WebP...", zh: "正在清除 GPS EXIF 并转为 WebP..." })}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2 text-forest-700 dark:text-slate-300 py-1">
                      <Upload className="w-4 h-4" />
                      <span className="text-xs font-medium">
                        {tx({ vi: "Tải ảnh cây (Tự động tẩy GPS, Tối đa 5MB)", en: "Upload plant photo (Auto-stripped GPS, Max 5MB)", zh: "上传植物照片 (自动清除 GPS，最大 5MB)" })}
                      </span>
                    </div>
                  )}
                </div>
                {uploadError && (
                  <p className="text-[10px] text-rose-600 dark:text-rose-400 mt-1 font-medium">{uploadError}</p>
                )}
                <p className="text-[11px] text-forest-600 dark:text-slate-400 mt-1.5">
                  {tx({ vi: "Nếu không tải ảnh lên, hệ thống sẽ tự động dùng logo website Yêu Trồng Cây (/logo.jpg) làm ảnh đại diện.", en: "If no photo is uploaded, the official Yeu Trong Cay logo (/logo.jpg) will be used.", zh: "若未上传照片，将自动使用 YeuTrongCay 官方标志 (/logo.jpg)。" })}
                </p>
              </div>
            )}
          </div>

          {/* Display Name & Contact Note */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-forest-900 dark:text-cream-100 mb-1">
                {tx({ vi: "Tên hiển thị chủ vườn *", en: "Display Name *", zh: "展示名称 *" })}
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
                {tx({ vi: "Thông tin hẹn nhận / Zalo *", en: "Contact Note (Zalo / Pickup) *", zh: "联络备注 (Zalo / 自提) *" })}
              </label>
              <input
                type="text"
                required
                placeholder={tx({ vi: "Ví dụ: Zalo 090x... hoặc hẹn cuối tuần", en: "e.g., Zalo 090x... pickup after 5 PM", zh: "例如：Zalo 090x... 下午 5 点后自提" })}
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
              {tx({ vi: "Tôi cam kết giống cây khỏe mạnh, không thuộc Sách Đỏ / loài xâm hại và tuân thủ quy tắc cách ly kiểm dịch 7 ngày.", en: "I commit that this plant material is pest-free, not on the Red Book / Invasive ban list, and follows 7-day biosecurity quarantine.", zh: "我承诺此植物材料无病虫害，未列入红皮书/入侵植物黑名单，并遵守 7 天生物安全隔离期。" })}
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-forest-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-forest-800 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-charcoal-800 transition"
            >
              {tx({ vi: "Hủy bỏ", en: "Cancel", zh: "取消" })}
            </button>
            <button
              type="submit"
              disabled={isSaving || isUploadingImage}
              className="px-5 py-2.5 rounded-xl bg-forest-900 hover:bg-forest-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition disabled:opacity-60"
            >
              {isSaving
                ? tx({ vi: "Đang lưu...", en: "Saving...", zh: "正在保存..." })
                : initialOffer
                ? tx({ vi: "Lưu Thay Đổi", en: "Save Changes", zh: "保存更改" })
                : tx({ vi: "Đăng Tin Ngay (+15 Karma)", en: "Publish Offer (+15 Karma)", zh: "发布信息 (+15 Karma)" })}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
