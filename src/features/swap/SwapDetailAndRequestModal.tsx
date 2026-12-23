import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  Flag,
  Lock,
  MapPin,
  Package,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  Truck,
  X
} from 'lucide-react';
import type { SwapOffer, UserProfile } from '../../types/index.ts';
import type { SwapRequest } from './types.ts';
import { DEFAULT_SWAP_IMAGE, normalizeSwapImage } from '../../engines/swap/swapEngine.ts';
import { getPlantDetailPath } from '../../config/ecosystemRegistry.ts';
import { BrandHeart } from '../../components/brand/BrandHeart.tsx';
import { tx } from '../../utils/localeUtils.ts';

interface SwapDetailAndRequestModalProps {
  offer: SwapOffer | null;
  currentUser?: UserProfile | null;
  currentUserId: string;
  isOwner: boolean;
  isSaved: boolean;
  existingRequest?: SwapRequest;
  onClose: () => void;
  onToggleSave: (offerId: string) => void;
  onShareOffer: (offer: SwapOffer) => void;
  onReportOffer: (offer: SwapOffer) => void;
  onEditOffer: (offer: SwapOffer) => void;
  onToggleFulfilled: (offer: SwapOffer) => void;
  onGoToMatcher: () => void;
  onGoToMySwaps: () => void;
  onStartQuarantineTracker: (offer: SwapOffer) => void;
  onSubmitRequest: (payload: {
    offer: SwapOffer;
    requester_name: string;
    requester_contact: string;
    offered_in_return: string;
    quantity_requested: number;
    delivery_choice: 'meetup' | 'postal_ship';
    message: string;
  }) => Promise<SwapRequest | null>;
  isEn: boolean;
}

export const SwapDetailAndRequestModal: React.FC<SwapDetailAndRequestModalProps> = ({
  offer,
  currentUser,
  isOwner,
  isSaved,
  existingRequest,
  onClose,
  onToggleSave,
  onShareOffer,
  onReportOffer,
  onEditOffer,
  onToggleFulfilled,
  onGoToMatcher,
  onGoToMySwaps,
  onStartQuarantineTracker,
  onSubmitRequest,
  isEn,
}) => {
  const [requesterName, setRequesterName] = useState(currentUser?.name || '');
  const [requesterContact, setRequesterContact] = useState(currentUser?.email || '');
  const [offeredInReturn, setOfferedInReturn] = useState('');
  const [quantityRequested, setQuantityRequested] = useState(1);
  const [deliveryChoice, setDeliveryChoice] = useState<'meetup' | 'postal_ship'>('meetup');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRequest, setSubmittedRequest] = useState<SwapRequest | null>(null);
  const [copiedContact, setCopiedContact] = useState(false);

  useEffect(() => {
    if (!offer) return;
    setRequesterName(currentUser?.name || '');
    setRequesterContact(currentUser?.email || '');
    setOfferedInReturn('');
    setQuantityRequested(1);
    setDeliveryChoice(offer.delivery_method === 'postal_ship' ? 'postal_ship' : 'meetup');
    setMessage('');
    setSubmitError(null);
    setSubmittedRequest(existingRequest || null);
    setCopiedContact(false);
  }, [offer, currentUser, existingRequest]);

  if (!offer) return null;

  const safeImg = normalizeSwapImage(offer.image_url);
  const isLogo = safeImg.includes('logo.jpg') || safeImg.includes('logo-sharpened.png');
  const qtyTotal = offer.quantity_total ?? 1;
  const qtyAvail = offer.quantity_available ?? 1;
  const isFulfilled = offer.fulfillment_status === 'fulfilled' || qtyAvail <= 0;
  const activeReq = submittedRequest || existingRequest;
  const careGuidePath = offer.linked_plant_slug
    ? getPlantDetailPath(offer.linked_plant_category || 'herb', offer.linked_plant_slug)
    : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!requesterName.trim() || !requesterContact.trim() || !message.trim()) {
      setSubmitError(
        tx({ vi: "Vui lòng nhập tên, thông tin liên hệ và lời nhắn trao đổi.", en: "Please enter your name, contact info, and a short message.", zh: "请输入您的姓名、联系方式简短留言。" })
      );
      return;
    }

    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const created = await onSubmitRequest({
        offer,
        requester_name: requesterName.trim(),
        requester_contact: requesterContact.trim(),
        offered_in_return: offeredInReturn.trim(),
        quantity_requested: quantityRequested,
        delivery_choice: deliveryChoice,
        message: message.trim(),
      });
      if (created) {
        setSubmittedRequest(created);
      }
    } catch (err: any) {
      setSubmitError(err?.message || (tx({ vi: "Gửi yêu cầu thất bại.", en: "Failed to send request.", zh: "发送请求失败。" })));
    } finally {
      setIsSubmitting(false);
    }
  };

  // Liên hệ của chủ tin chỉ được máy chủ trả về cho chủ tin và người đã gửi yêu cầu
  const ownerContact = activeReq?.offer_contact_note || offer.contact_note || '';

  const handleCopyContact = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedContact(true);
      setTimeout(() => setCopiedContact(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-charcoal-950/70 backdrop-blur-xs overflow-y-auto animate-fade-in">
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-forest-100 dark:border-slate-800 relative my-auto">
        {/* Top Hero Image */}
        <div
          className={`relative aspect-[16/9] max-h-64 w-full overflow-hidden ${
            isLogo
              ? 'bg-white flex items-center justify-center p-6 border-b border-forest-100 dark:border-slate-800'
              : 'bg-forest-900'
          }`}
        >
          <img
            src={safeImg}
            alt={offer.plant_name}
            className={`w-full h-full ${isLogo ? 'object-contain' : 'object-cover'}`}
            onError={(e) => {
              (e.target as HTMLImageElement).src = DEFAULT_SWAP_IMAGE;
            }}
          />

          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold shadow-xs ${
                offer.offer_type === 'giveaway'
                  ? 'bg-emerald-600 text-white'
                  : offer.offer_type === 'exchange'
                  ? 'bg-blue-600 text-white'
                  : 'bg-amber-600 text-white'
              }`}
            >
              {offer.offer_type === 'giveaway'
                ? tx({ vi: "🎁 Tặng Miễn Phí (0đ)", en: "🎁 Free Giveaway ($0)", zh: "🎁 免费赠送 (¥0)" })
                : offer.offer_type === 'exchange'
                ? tx({ vi: "🔄 Giao Lưu Đổi Cây", en: "🔄 Direct Swap", zh: "🔄 直接交换" })
                : tx({ vi: "🔍 Cần Tìm Giống", en: "🔍 Seeking Variety", zh: "🔍 寻找品种" })}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/65 text-white backdrop-blur-xs">
              {offer.item_type}
            </span>
          </div>

          <div className="absolute top-3 right-3 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onToggleSave(offer.id)}
              title={tx({ vi: "Lưu tin", en: "Save listing", zh: "收藏列表" })}
              className={`p-2 rounded-full backdrop-blur-xs transition ${
                isSaved ? 'bg-amber-500 text-white' : 'bg-black/50 hover:bg-amber-500 text-white'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={() => onShareOffer(offer)}
              title={tx({ vi: "Chia sẻ link tin", en: "Share deep link", zh: "分享深度链接" })}
              className="p-2 rounded-full bg-black/50 hover:bg-emerald-600 text-white backdrop-blur-xs transition"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onReportOffer(offer)}
              title={tx({ vi: "Báo cáo", en: "Report listing", zh: "举报信息" })}
              className="p-2 rounded-full bg-black/50 hover:bg-rose-600 text-white backdrop-blur-xs transition"
            >
              <Flag className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-xs transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-5 sm:p-6 space-y-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-forest-700 dark:text-emerald-400">
                <MapPin className="w-4 h-4 text-terracotta-600 dark:text-amber-400 shrink-0" />
                <span>{offer.location_name}</span>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <Lock className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                {tx({ vi: "Vị trí làm mờ chuẩn H8", en: "H8 District-level privacy", zh: "H8 级区域隐私模糊" })}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-serif font-bold text-forest-950 dark:text-cream-50">
              {offer.plant_name}
            </h3>
            {offer.scientific_name && (
              <p className="text-xs font-mono italic text-forest-600 dark:text-slate-400 mt-0.5">
                {offer.scientific_name}
              </p>
            )}
          </div>

          {/* Availability Progress & Delivery Meta */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-cream-50 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-forest-800 dark:text-slate-300">
                  {tx({ vi: "Tình trạng suất chia sẻ", en: "Slot Availability", zh: "份额可用状态" })}
                </span>
                <span className={isFulfilled ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'}>
                  {isFulfilled
                    ? tx({ vi: "Đã hết suất (0)", en: "Fulfilled (0 left)", zh: "已无剩余份额 (0)" })
                    : isEn ? `${qtyAvail} / ${qtyTotal} left` : `Còn ${qtyAvail} / ${qtyTotal} suất`}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-forest-100 dark:bg-slate-700 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${isFulfilled ? 'bg-slate-400' : 'bg-emerald-500'}`}
                  style={{ width: `${Math.min(100, Math.round((qtyAvail / Math.max(1, qtyTotal)) * 100))}%` }}
                />
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-cream-50 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {tx({ vi: "Hình thức giao nhận", en: "Delivery Option", zh: "配送方式" })}
                </p>
                <p className="text-xs font-bold text-forest-950 dark:text-cream-50 flex items-center gap-1.5 mt-0.5">
                  <Truck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>
                    {offer.delivery_method === 'both'
                      ? tx({ vi: "Gặp trực tiếp & Ship bưu điện", en: "Local Meetup & Postal Ship", zh: "同城自提与邮寄" })
                      : offer.delivery_method === 'postal_ship'
                      ? tx({ vi: "Gửi bưu điện toàn quốc", en: "Postal Shipping", zh: "全国邮政寄送" })
                      : tx({ vi: "Gặp trực tiếp khu vực", en: "Local Meetup Only", zh: "仅限同城自提" })}
                  </span>
                </p>
              </div>
              {offer.quarantine_pledge && (
                <span className="px-2 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>7d</span>
                </span>
              )}
            </div>
          </div>

          {/* Description & Wanted In Return */}
          <div className="space-y-3">
            <p className="text-xs sm:text-sm text-forest-900 dark:text-slate-200 leading-relaxed whitespace-pre-line">
              {offer.description}
            </p>

            {offer.wanted_in_return && (
              <div className="p-3.5 rounded-2xl bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 text-xs text-blue-950 dark:text-blue-100 flex items-start gap-2.5">
                <Package className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">
                    {offer.offer_type === 'seek'
                      ? tx({ vi: "Sẵn sàng tặng lại / cảm ơn: ", en: "Can share in return: ", zh: "可回赠感谢物：" })
                      : tx({ vi: "Chủ vườn mong muốn đổi lấy: ", en: "Wanted in exchange: ", zh: "期望交换植物：" })}
                  </span>
                  <span>{offer.wanted_in_return}</span>
                </div>
              </div>
            )}

            {careGuidePath && (
              <Link
                to={careGuidePath}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-950/70 transition"
              >
                <BookOpen className="w-4 h-4" />
                <span>{tx({ vi: "Mở Cẩm Nang Trồng & Chăm Sóc Chuẩn Khoa Học →", en: "Open Botanical Care Guide in Encyclopedia →", zh: "在百科中打开植物养护指南 →" })}</span>
              </Link>
            )}
          </div>

          {/* Owner Info Bar */}
          <div className="flex items-center justify-between py-3 px-4 rounded-2xl bg-forest-50/60 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700">
            <div className="flex items-center gap-2.5">
              <img
                src={
                  offer.user_avatar ||
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
                }
                alt={offer.user_name}
                className="w-8 h-8 rounded-full object-cover border border-white dark:border-slate-700"
              />
              <div>
                <p className="text-xs font-bold text-forest-950 dark:text-cream-50">{offer.user_name}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {offer.created_at} • {offer.interest_count ?? 0}{' '}
                  {tx({ vi: "lượt quan tâm", en: "requests", zh: "关注次数" })}
                </p>
              </div>
            </div>
          </div>

          {/* Handshake / Owner Management Section */}
          {isOwner ? (
            <div className="p-4 rounded-2xl bg-forest-50 dark:bg-charcoal-800 border border-forest-200 dark:border-slate-700 space-y-3">
              <p className="text-xs font-bold text-forest-950 dark:text-cream-50">
                {tx({ vi: "Đây là tin đăng của bạn", en: "You own this listing", zh: "这是您的发布" })}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onEditOffer(offer);
                  }}
                  className="px-4 py-2 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-200 dark:border-slate-700 text-xs font-semibold text-forest-900 dark:text-cream-100 flex items-center gap-1.5"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{tx({ vi: "Chỉnh sửa tin", en: "Edit Listing", zh: "编辑信息" })}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleFulfilled(offer)}
                  className="px-4 py-2 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>
                    {isFulfilled
                      ? tx({ vi: "Mở lại tin", en: "Reopen Listing", zh: "重新上架" })
                      : tx({ vi: "Đánh dấu đã hết suất", en: "Mark as Fulfilled", zh: "标记为已满额" })}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToMySwaps();
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold"
                >
                  {tx({ vi: "Quản lý yêu cầu nhận giống →", en: "Manage Requests →", zh: "管理领取请求 →" })}
                </button>
              </div>
            </div>
          ) : activeReq ? (
            <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-3">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-emerald-950 dark:text-emerald-100">
                    {tx({ vi: "Đã Gửi Yêu Cầu! Thông Tin Hẹn Giao Nhận Đã Mở Khóa", en: "Request Sent! Owner Contact Details Unlocked", zh: "请求已发送！交接联系方式已解锁" })}
                  </h4>
                  <p className="text-xs text-emerald-800 dark:text-emerald-300 mt-0.5">
                    {tx({ vi: "Trạng thái hiện tại:", en: "Current status:", zh: "当前状态：" })}{' '}
                    <strong className="uppercase">{activeReq.status}</strong> •{' '}
                    {isEn ? `Requested ${activeReq.quantity_requested} slot(s)` : `Đăng ký ${activeReq.quantity_requested} suất`}
                  </p>
                </div>
              </div>

              {ownerContact && (
                <div className="p-3 rounded-xl bg-white dark:bg-charcoal-900 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-2">
                  <div className="text-xs text-forest-950 dark:text-cream-50">
                    <span className="font-bold text-emerald-700 dark:text-emerald-400 block text-[11px]">
                      {tx({ vi: "Ghi chú liên hệ chủ vườn:", en: "Pickup / Zalo Note:", zh: "自提与备注：" })}
                    </span>
                    <span>{ownerContact}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyContact(ownerContact)}
                    className="px-2.5 py-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-100 text-[11px] font-semibold flex items-center gap-1 shrink-0"
                  >
                    {copiedContact ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedContact ? (tx({ vi: "Đã chép", en: "Copied", zh: "已复制" })) : (tx({ vi: "Chép", en: "Copy", zh: "复制" }))}</span>
                  </button>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onStartQuarantineTracker(offer);
                    onClose();
                  }}
                  className="px-3.5 py-2 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{tx({ vi: "Theo dõi Cách Ly 7 Ngày cho cây này", en: "Start 7-Day Quarantine Tracker", zh: "启动 7 天隔离观察期" })}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToMySwaps();
                  }}
                  className="px-3.5 py-2 rounded-xl bg-white dark:bg-charcoal-900 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 text-xs font-semibold"
                >
                  {tx({ vi: "Theo dõi tại Tin Của Tôi →", en: "Track in My Swaps →", zh: "在我的交换中查看 →" })}
                </button>
              </div>
            </div>
          ) : isFulfilled ? (
            <div className="p-4 rounded-2xl bg-slate-100 dark:bg-charcoal-800 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {tx({ vi: "Tin này đã tặng / trao đổi hết suất.", en: "This listing has been fulfilled.", zh: "此信息已全数送出/交换完毕。" })}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  {tx({ vi: "Hãy xem mục Khớp Cặp Đổi Cây để tìm các nhà vườn khác có giống tương tự.", en: "Check Smart Matcher to find other gardens sharing similar varieties.", zh: "查看智能匹配以寻找分享相似品种的其他花园。" })}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToMatcher();
                }}
                className="px-4 py-2 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1.5 shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{tx({ vi: "Tìm cặp thay thế", en: "Open Smart Matcher", zh: "打开智能匹配" })}</span>
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-4 sm:p-5 rounded-2xl bg-cream-50/90 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 space-y-3"
            >
              <div className="flex items-center gap-2">
                <BrandHeart className="w-4 h-4" />
                <h4 className="text-sm font-serif font-bold text-forest-950 dark:text-cream-50">
                  {offer.offer_type === 'seek'
                    ? tx({ vi: "Ngỏ Ý Chia Sẻ Giống Cho Người Tìm", en: "Offer Your Plant / Contact Seeker", zh: "提供您的植物 / 联系求租者" })
                    : tx({ vi: "Gửi Yêu Cầu Nhận Giống / Đề Xuất Đổi Cây", en: "Send Swap / Seedling Request", zh: "发送交换 / 幼苗请求" })}
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-forest-900 dark:text-slate-200 mb-1">
                    {tx({ vi: "Tên của bạn *", en: "Your Name *", zh: "您的姓名 *" })}
                  </label>
                  <input
                    type="text"
                    required
                    value={requesterName}
                    onChange={(e) => setRequesterName(e.target.value)}
                    placeholder={tx({ vi: "Ví dụ: Minh (Vườn Quận 3)", en: "e.g., Minh (District 3)", zh: "例如：明 (3郡)" })}
                    className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-900 text-xs text-forest-950 dark:text-cream-50"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-forest-900 dark:text-slate-200 mb-1">
                    {tx({ vi: "Zalo / SĐT / Email liên hệ *", en: "Your Zalo / Phone / Email *", zh: "Zalo / 电话 / 邮箱 *" })}
                  </label>
                  <input
                    type="text"
                    required
                    value={requesterContact}
                    onChange={(e) => setRequesterContact(e.target.value)}
                    placeholder={tx({ vi: "Zalo 090x... hoặc email", en: "Zalo 090x... or email", zh: "Zalo 090x... 或邮箱" })}
                    className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-900 text-xs text-forest-950 dark:text-cream-50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-forest-900 dark:text-slate-200 mb-1">
                    {tx({ vi: "Số suất muốn nhận", en: "Quantity Requested", zh: "请求份额数量" })}
                  </label>
                  <select
                    value={quantityRequested}
                    onChange={(e) => setQuantityRequested(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-900 text-xs text-forest-950 dark:text-cream-50"
                  >
                    {Array.from({ length: Math.min(5, Math.max(1, qtyAvail)) }, (_, i) => i + 1).map(
                      (n) => (
                        <option key={n} value={n}>
                          {n} {tx({ vi: "suất", en: "slot(s)", zh: "个名额" })}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-forest-900 dark:text-slate-200 mb-1">
                    {tx({ vi: "Hình thức nhận", en: "Preferred Handoff", zh: "首选交接方式" })}
                  </label>
                  <select
                    value={deliveryChoice}
                    onChange={(e) => setDeliveryChoice(e.target.value as 'meetup' | 'postal_ship')}
                    className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-900 text-xs text-forest-950 dark:text-cream-50"
                  >
                    {(offer.delivery_method !== 'postal_ship') && (
                      <option value="meetup">{tx({ vi: "Gặp trực tiếp", en: "Local Meetup", zh: "同城自提" })}</option>
                    )}
                    {(offer.delivery_method === 'postal_ship' || offer.delivery_method === 'both') && (
                      <option value="postal_ship">{tx({ vi: "Gửi bưu điện", en: "Postal Shipping", zh: "邮政寄送" })}</option>
                    )}
                  </select>
                </div>
              </div>

              {offer.offer_type === 'exchange' && (
                <div>
                  <label className="block text-[11px] font-bold text-forest-900 dark:text-slate-200 mb-1">
                    {tx({ vi: "Giống cây bạn đề xuất đổi lại", en: "Plant / Cutting You Offer in Return", zh: "您回赠的植物 / 插条" })}
                  </label>
                  <input
                    type="text"
                    value={offeredInReturn}
                    onChange={(e) => setOfferedInReturn(e.target.value)}
                    placeholder={
                      tx({ vi: "Ví dụ: 1 bầu Cóc Thái lùn hoặc cành Bạc Hà Âu khỏe", en: "e.g., 1 rooted pot of Dwarf Ambarella", zh: "例如：1 盆矮生人面果或健康薄荷枝条" })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-900 text-xs text-forest-950 dark:text-cream-50"
                  />
                </div>
              )}

              <div>
                <label className="block text-[11px] font-bold text-forest-900 dark:text-slate-200 mb-1">
                  {tx({ vi: "Lời nhắn & thời gian hẹn phù hợp *", en: "Message & Preferred Schedule *", zh: "留言与合适时间 *" })}
                </label>
                <textarea
                  rows={2}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    tx({ vi: "Chào bạn, mình muốn xin/đổi 1 suất vào cuối tuần và sẽ cách ly đủ 7 ngày theo chuẩn vườn...", en: "Hi! I would love to pick up a cutting this weekend and follow the 7-day quarantine...", zh: "您好！我想在这个周末领取一份并遵循 7 天隔离期..." })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-900 text-xs text-forest-950 dark:text-cream-50"
                />
              </div>

              {submitError && (
                <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">{submitError}</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 rounded-xl bg-forest-900 hover:bg-forest-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-2 transition shadow-sm disabled:opacity-60"
              >
                <Send className="w-3.5 h-3.5" />
                <span>
                  {isSubmitting
                    ? tx({ vi: "Đang gửi yêu cầu...", en: "Sending Request...", zh: "正在发送请求..." })
                    : tx({ vi: "Gửi Yêu Cầu & Mở Khóa Liên Hệ", en: "Send Request & Unlock Contact", zh: "发送请求并解锁联系方式" })}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
