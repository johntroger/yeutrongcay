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
        isEn
          ? 'Please enter your name, contact info, and a short message.'
          : 'Vui lòng nhập tên, thông tin liên hệ và lời nhắn trao đổi.'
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
      setSubmitError(err?.message || (isEn ? 'Failed to send request.' : 'Gửi yêu cầu thất bại.'));
    } finally {
      setIsSubmitting(false);
    }
  };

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
                ? isEn ? '🎁 Free Giveaway (0đ)' : '🎁 Tặng Miễn Phí (0đ)'
                : offer.offer_type === 'exchange'
                ? isEn ? '🔄 Direct Swap' : '🔄 Giao Lưu Đổi Cây'
                : isEn ? '🔍 Seeking Variety' : '🔍 Cần Tìm Giống'}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/65 text-white backdrop-blur-xs">
              {offer.item_type}
            </span>
          </div>

          <div className="absolute top-3 right-3 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onToggleSave(offer.id)}
              title={isEn ? 'Save listing' : 'Lưu tin'}
              className={`p-2 rounded-full backdrop-blur-xs transition ${
                isSaved ? 'bg-amber-500 text-white' : 'bg-black/50 hover:bg-amber-500 text-white'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={() => onShareOffer(offer)}
              title={isEn ? 'Share deep link' : 'Chia sẻ link tin'}
              className="p-2 rounded-full bg-black/50 hover:bg-emerald-600 text-white backdrop-blur-xs transition"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onReportOffer(offer)}
              title={isEn ? 'Report listing' : 'Báo cáo'}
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
                {isEn ? 'H8 District-level privacy' : 'Vị trí làm mờ chuẩn H8'}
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
                  {isEn ? 'Slot Availability' : 'Tình trạng suất chia sẻ'}
                </span>
                <span className={isFulfilled ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'}>
                  {isFulfilled
                    ? isEn ? 'Fulfilled (0 left)' : 'Đã hết suất (0)'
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
                  {isEn ? 'Delivery Option' : 'Hình thức giao nhận'}
                </p>
                <p className="text-xs font-bold text-forest-950 dark:text-cream-50 flex items-center gap-1.5 mt-0.5">
                  <Truck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>
                    {offer.delivery_method === 'both'
                      ? isEn ? 'Local Meetup & Postal Ship' : 'Gặp trực tiếp & Ship bưu điện'
                      : offer.delivery_method === 'postal_ship'
                      ? isEn ? 'Postal Shipping' : 'Gửi bưu điện toàn quốc'
                      : isEn ? 'Local Meetup Only' : 'Gặp trực tiếp khu vực'}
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
                      ? isEn ? 'Can share in return: ' : 'Sẵn sàng tặng lại / cảm ơn: '
                      : isEn ? 'Wanted in exchange: ' : 'Chủ vườn mong muốn đổi lấy: '}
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
                <span>{isEn ? 'Open Botanical Care Guide in Encyclopedia →' : 'Mở Cẩm Nang Trồng & Chăm Sóc Chuẩn Khoa Học →'}</span>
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
                  {isEn ? 'requests' : 'lượt quan tâm'}
                </p>
              </div>
            </div>
          </div>

          {/* Handshake / Owner Management Section */}
          {isOwner ? (
            <div className="p-4 rounded-2xl bg-forest-50 dark:bg-charcoal-800 border border-forest-200 dark:border-slate-700 space-y-3">
              <p className="text-xs font-bold text-forest-950 dark:text-cream-50">
                {isEn ? 'You own this listing' : 'Đây là tin đăng của bạn'}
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
                  <span>{isEn ? 'Edit Listing' : 'Chỉnh sửa tin'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleFulfilled(offer)}
                  className="px-4 py-2 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>
                    {isFulfilled
                      ? isEn ? 'Reopen Listing' : 'Mở lại tin'
                      : isEn ? 'Mark as Fulfilled' : 'Đánh dấu đã hết suất'}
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
                  {isEn ? 'Manage Requests →' : 'Quản lý yêu cầu nhận giống →'}
                </button>
              </div>
            </div>
          ) : activeReq ? (
            <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-3">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-emerald-950 dark:text-emerald-100">
                    {isEn
                      ? 'Request Sent! Owner Contact Details Unlocked'
                      : 'Đã Gửi Yêu Cầu! Thông Tin Hẹn Giao Nhận Đã Mở Khóa'}
                  </h4>
                  <p className="text-xs text-emerald-800 dark:text-emerald-300 mt-0.5">
                    {isEn ? 'Current status:' : 'Trạng thái hiện tại:'}{' '}
                    <strong className="uppercase">{activeReq.status}</strong> •{' '}
                    {isEn ? `Requested ${activeReq.quantity_requested} slot(s)` : `Đăng ký ${activeReq.quantity_requested} suất`}
                  </p>
                </div>
              </div>

              {offer.contact_note && (
                <div className="p-3 rounded-xl bg-white dark:bg-charcoal-900 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-2">
                  <div className="text-xs text-forest-950 dark:text-cream-50">
                    <span className="font-bold text-emerald-700 dark:text-emerald-400 block text-[11px]">
                      {isEn ? 'Pickup / Zalo Note:' : 'Ghi chú liên hệ chủ vườn:'}
                    </span>
                    <span>{offer.contact_note}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyContact(offer.contact_note || '')}
                    className="px-2.5 py-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-100 text-[11px] font-semibold flex items-center gap-1 shrink-0"
                  >
                    {copiedContact ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedContact ? (isEn ? 'Copied' : 'Đã chép') : (isEn ? 'Copy' : 'Chép')}</span>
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
                  <span>{isEn ? 'Start 7-Day Quarantine Tracker' : 'Theo dõi Cách Ly 7 Ngày cho cây này'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToMySwaps();
                  }}
                  className="px-3.5 py-2 rounded-xl bg-white dark:bg-charcoal-900 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 text-xs font-semibold"
                >
                  {isEn ? 'Track in My Swaps →' : 'Theo dõi tại Tin Của Tôi →'}
                </button>
              </div>
            </div>
          ) : isFulfilled ? (
            <div className="p-4 rounded-2xl bg-slate-100 dark:bg-charcoal-800 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {isEn ? 'This listing has been fulfilled.' : 'Tin này đã tặng / trao đổi hết suất.'}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  {isEn
                    ? 'Check Smart Matcher to find other gardens sharing similar varieties.'
                    : 'Hãy xem mục Khớp Cặp Đổi Cây để tìm các nhà vườn khác có giống tương tự.'}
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
                <span>{isEn ? 'Open Smart Matcher' : 'Tìm cặp thay thế'}</span>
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
                    ? isEn ? 'Offer Your Plant / Contact Seeker' : 'Ngỏ Ý Chia Sẻ Giống Cho Người Tìm'
                    : isEn ? 'Send Swap / Seedling Request' : 'Gửi Yêu Cầu Nhận Giống / Đề Xuất Đổi Cây'}
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-forest-900 dark:text-slate-200 mb-1">
                    {isEn ? 'Your Name *' : 'Tên của bạn *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={requesterName}
                    onChange={(e) => setRequesterName(e.target.value)}
                    placeholder={isEn ? 'e.g., Minh (District 3)' : 'Ví dụ: Minh (Vườn Quận 3)'}
                    className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-900 text-xs text-forest-950 dark:text-cream-50"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-forest-900 dark:text-slate-200 mb-1">
                    {isEn ? 'Your Zalo / Phone / Email *' : 'Zalo / SĐT / Email liên hệ *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={requesterContact}
                    onChange={(e) => setRequesterContact(e.target.value)}
                    placeholder={isEn ? 'Zalo 090x... or email' : 'Zalo 090x... hoặc email'}
                    className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-900 text-xs text-forest-950 dark:text-cream-50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-forest-900 dark:text-slate-200 mb-1">
                    {isEn ? 'Quantity Requested' : 'Số suất muốn nhận'}
                  </label>
                  <select
                    value={quantityRequested}
                    onChange={(e) => setQuantityRequested(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-900 text-xs text-forest-950 dark:text-cream-50"
                  >
                    {Array.from({ length: Math.min(5, Math.max(1, qtyAvail)) }, (_, i) => i + 1).map(
                      (n) => (
                        <option key={n} value={n}>
                          {n} {isEn ? 'slot(s)' : 'suất'}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-forest-900 dark:text-slate-200 mb-1">
                    {isEn ? 'Preferred Handoff' : 'Hình thức nhận'}
                  </label>
                  <select
                    value={deliveryChoice}
                    onChange={(e) => setDeliveryChoice(e.target.value as 'meetup' | 'postal_ship')}
                    className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-900 text-xs text-forest-950 dark:text-cream-50"
                  >
                    {(offer.delivery_method !== 'postal_ship') && (
                      <option value="meetup">{isEn ? 'Local Meetup' : 'Gặp trực tiếp'}</option>
                    )}
                    {(offer.delivery_method === 'postal_ship' || offer.delivery_method === 'both') && (
                      <option value="postal_ship">{isEn ? 'Postal Shipping' : 'Gửi bưu điện'}</option>
                    )}
                  </select>
                </div>
              </div>

              {offer.offer_type === 'exchange' && (
                <div>
                  <label className="block text-[11px] font-bold text-forest-900 dark:text-slate-200 mb-1">
                    {isEn ? 'Plant / Cutting You Offer in Return' : 'Giống cây bạn đề xuất đổi lại'}
                  </label>
                  <input
                    type="text"
                    value={offeredInReturn}
                    onChange={(e) => setOfferedInReturn(e.target.value)}
                    placeholder={
                      isEn
                        ? 'e.g., 1 rooted pot of Dwarf Ambarella'
                        : 'Ví dụ: 1 bầu Cóc Thái lùn hoặc cành Bạc Hà Âu khỏe'
                    }
                    className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-slate-700 bg-white dark:bg-charcoal-900 text-xs text-forest-950 dark:text-cream-50"
                  />
                </div>
              )}

              <div>
                <label className="block text-[11px] font-bold text-forest-900 dark:text-slate-200 mb-1">
                  {isEn ? 'Message & Preferred Schedule *' : 'Lời nhắn & thời gian hẹn phù hợp *'}
                </label>
                <textarea
                  rows={2}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    isEn
                      ? 'Hi! I would love to pick up a cutting this weekend and follow the 7-day quarantine...'
                      : 'Chào bạn, mình muốn xin/đổi 1 suất vào cuối tuần và sẽ cách ly đủ 7 ngày theo chuẩn vườn...'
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
                    ? isEn ? 'Sending Request...' : 'Đang gửi yêu cầu...'
                    : isEn ? 'Send Request & Unlock Contact' : 'Gửi Yêu Cầu & Mở Khóa Liên Hệ'}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
