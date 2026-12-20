import React, { useState } from 'react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  Inbox,
  MapPin,
  Plus,
  Send,
  Trash2,
  XCircle,
} from 'lucide-react';
import type { SwapOffer } from '../../types/index.ts';
import type { SwapRequest, SwapRequestStatus } from './types.ts';
import { normalizeSwapImage } from '../../engines/swap/swapEngine.ts';
import { tx } from '../../utils/localeUtils.ts';

interface MySwapsTabProps {
  offers: SwapOffer[];
  requests: SwapRequest[];
  savedOfferIds: string[];
  currentUserId: string;
  isOfferOwner: (offer: SwapOffer) => boolean;
  onOpenOfferDetail: (offer: SwapOffer) => void;
  onEditOffer: (offer: SwapOffer) => void;
  onDeleteOffer: (offer: SwapOffer) => void;
  onToggleFulfilled: (offer: SwapOffer) => void;
  onToggleSave: (offerId: string) => void;
  onUpdateRequestStatus: (req: SwapRequest, nextStatus: SwapRequestStatus) => void;
  onOpenCreate: () => void;
  isEn: boolean;
}

export const MySwapsTab: React.FC<MySwapsTabProps> = ({
  offers,
  requests,
  savedOfferIds,
  currentUserId,
  isOfferOwner,
  onOpenOfferDetail,
  onEditOffer,
  onDeleteOffer,
  onToggleFulfilled,
  onToggleSave,
  onUpdateRequestStatus,
  onOpenCreate,
  isEn,
}) => {
  const [subTab, setSubTab] = useState<'my_offers' | 'requests' | 'saved'>('my_offers');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const myOffers = offers.filter((o) => isOfferOwner(o));
  const savedOffers = offers.filter((o) => savedOfferIds.includes(o.id));
  const myOfferIds = new Set(myOffers.map((o) => o.id));

  const incomingRequests = requests.filter(
    (r) => myOfferIds.has(r.offer_id) || r.offer_owner_id === currentUserId
  );
  const outgoingRequests = requests.filter((r) => r.requester_id === currentUserId);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  };

  const renderStatusBadge = (status: SwapRequestStatus) => {
    const map: Record<SwapRequestStatus, { cls: string; vi: string; en: string }> = {
      pending: {
        cls: 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300',
        vi: 'Đang chờ duyệt',
        en: 'Pending',
      },
      accepted: {
        cls: 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300',
        vi: 'Đã chấp nhận',
        en: 'Accepted',
      },
      completed: {
        cls: 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300',
        vi: 'Đã trao đổi xong',
        en: 'Completed',
      },
      declined: {
        cls: 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300',
        vi: 'Đã từ chối',
        en: 'Declined',
      },
      cancelled: {
        cls: 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300',
        vi: 'Đã hủy',
        en: 'Cancelled',
      },
    };
    const cfg = map[status] || map.pending;
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${cfg.cls}`}>
        {isEn ? cfg.en : cfg.vi}
      </span>
    );
  };

  return (
    <div className="space-y-5">
      {/* Sub-navigation */}
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-4 border border-forest-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setSubTab('my_offers')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 ${
              subTab === 'my_offers'
                ? 'bg-forest-900 dark:bg-emerald-600 text-white'
                : 'bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-slate-300'
            }`}
          >
            <span>{tx({ vi: "Tin Tôi Đã Đăng", en: "My Posted Offers", zh: "我发布的植物" })}</span>
            <span className="px-1.5 py-0.2 rounded-full bg-black/15 text-[10px]">
              {myOffers.length}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('requests')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 ${
              subTab === 'requests'
                ? 'bg-forest-900 dark:bg-emerald-600 text-white'
                : 'bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-slate-300'
            }`}
          >
            <span>{tx({ vi: "Yêu Cầu Trao Đổi", en: "Swap Requests", zh: "交换请求" })}</span>
            <span className="px-1.5 py-0.2 rounded-full bg-black/15 text-[10px]">
              {incomingRequests.length + outgoingRequests.length}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('saved')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 ${
              subTab === 'saved'
                ? 'bg-forest-900 dark:bg-emerald-600 text-white'
                : 'bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-slate-300'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{tx({ vi: "Tin Đã Lưu", en: "Saved Listings", zh: "已收藏的列表" })}</span>
            <span className="px-1.5 py-0.2 rounded-full bg-black/15 text-[10px]">
              {savedOffers.length}
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenCreate}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{tx({ vi: "Đăng tin mới", en: "New Listing", zh: "发布新信息" })}</span>
        </button>
      </div>

      {/* Sub-tab 1: My Offers */}
      {subTab === 'my_offers' && (
        <div className="space-y-4">
          {myOffers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myOffers.map((offer) => {
                const img = normalizeSwapImage(offer.image_url);
                const isLogo = img.includes('logo.jpg');
                const qtyAvail = offer.quantity_available ?? 1;
                const qtyTotal = offer.quantity_total ?? 1;
                const isFulfilled = offer.fulfillment_status === 'fulfilled' || qtyAvail <= 0;

                return (
                  <div
                    key={offer.id}
                    className="bg-white dark:bg-charcoal-900 rounded-3xl p-4 border border-forest-100 dark:border-slate-800 shadow-xs flex gap-4 items-start"
                  >
                    <div
                      onClick={() => onOpenOfferDetail(offer)}
                      className={`w-24 h-24 rounded-2xl overflow-hidden shrink-0 cursor-pointer border border-forest-100 dark:border-slate-700 ${
                        isLogo ? 'bg-white p-2 flex items-center justify-center' : 'bg-forest-900'
                      }`}
                    >
                      <img
                        src={img}
                        alt={offer.plant_name}
                        className={`w-full h-full ${isLogo ? 'object-contain' : 'object-cover'}`}
                      />
                    </div>
                    <div className="flex-1 min-w-0 space-y-2">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              isFulfilled
                                ? 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                                : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                            }`}
                          >
                            {isFulfilled
                              ? tx({ vi: "Đã hết suất", en: "Fulfilled", zh: "已兑完" })
                              : isEn ? `${qtyAvail}/${qtyTotal} slots` : `Còn ${qtyAvail}/${qtyTotal} suất`}
                          </span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            {offer.created_at}
                          </span>
                        </div>
                        <h4
                          onClick={() => onOpenOfferDetail(offer)}
                          className="text-sm font-serif font-bold text-forest-950 dark:text-cream-50 mt-1 cursor-pointer hover:underline"
                        >
                          {offer.plant_name}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1 truncate">
                          <MapPin className="w-3 h-3 shrink-0" />
                          <span>{offer.location_name}</span>
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onEditOffer(offer)}
                          className="px-2.5 py-1.5 rounded-lg bg-forest-50 dark:bg-charcoal-800 border border-forest-200 dark:border-slate-700 text-[11px] font-semibold text-forest-900 dark:text-cream-100 flex items-center gap-1"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>{tx({ vi: "Sửa", en: "Edit", zh: "编辑" })}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleFulfilled(offer)}
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-1"
                        >
                          <Check className="w-3 h-3" />
                          <span>{isFulfilled ? (tx({ vi: "Mở lại", en: "Reopen", zh: "重新开放" })) : (tx({ vi: "Hết suất", en: "Mark Fulfilled", zh: "标为已满" }))}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteOffer(offer)}
                          className="px-2.5 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-[11px] font-semibold text-rose-700 dark:text-rose-300 flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>{tx({ vi: "Gỡ tin", en: "Remove", zh: "删除信息" })}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-slate-800 p-6">
              <p className="text-sm font-bold text-forest-950 dark:text-cream-50 mb-1">
                {tx({ vi: "Bạn chưa đăng tin tặng/đổi giống nào", en: "You have not posted any swap offers yet", zh: "您尚未发布任何植物赠送或交换信息" })}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                {tx({ vi: "Chia sẻ cành giâm hoặc hạt giống dư để nhận ngay +15 điểm Karma cộng đồng!", en: "Share surplus cuttings or heirloom seeds to earn +15 Karma points!", zh: "分享多余的枝条或传家宝种子即可赚取 +15 Karma 积分！" })}
              </p>
              <button
                type="button"
                onClick={onOpenCreate}
                className="px-4 py-2 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-semibold"
              >
                {tx({ vi: "+ Đăng Tin Đầu Tiên", en: "+ Post Your First Listing", zh: "+ 发布您的第一条信息" })}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Sub-tab 2: Requests (Incoming & Outgoing) */}
      {subTab === 'requests' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Incoming */}
          <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-5 border border-forest-100 dark:border-slate-800 space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-forest-50 dark:border-slate-800">
              <Inbox className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-sm font-serif font-bold text-forest-950 dark:text-cream-50">
                {tx({ vi: "Yêu Cầu Nhận Giống Gửi Tới Bạn", en: "Incoming Requests for Your Plants", zh: "针对您植物的收到的请求" })} ({incomingRequests.length})
              </h3>
            </div>

            {incomingRequests.length > 0 ? (
              <div className="space-y-3">
                {incomingRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-3.5 rounded-2xl bg-cream-50 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-forest-950 dark:text-cream-50">
                        {req.offer_plant_name}
                      </span>
                      {renderStatusBadge(req.status)}
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300">
                      <strong>{req.requester_name}</strong> • {req.quantity_requested} {tx({ vi: "suất", en: "slot(s)", zh: "个名额" })} •{' '}
                      {req.delivery_choice === 'postal_ship'
                        ? tx({ vi: "Ship bưu điện", en: "Postal", zh: "邮寄" })
                        : tx({ vi: "Gặp trực tiếp", en: "Meetup", zh: "当面自提" })}
                    </p>
                    {req.offered_in_return && (
                      <p className="text-[11px] text-blue-700 dark:text-blue-300">
                        {tx({ vi: "Đề xuất đổi lại:", en: "Offers in return:", zh: "回赠交换：" })} {req.offered_in_return}
                      </p>
                    )}
                    <p className="text-xs italic text-slate-600 dark:text-slate-400">"{req.message}"</p>
                    <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 flex items-center justify-between bg-white dark:bg-charcoal-900 px-2.5 py-1.5 rounded-lg border border-emerald-100 dark:border-slate-700">
                      <span>{tx({ vi: "Liên hệ:", en: "Contact:", zh: "联系方式：" })} {req.requester_contact}</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(req.id, req.requester_contact)}
                        className="text-forest-800 dark:text-cream-100 flex items-center gap-1"
                      >
                        {copiedId === req.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>

                    {req.status === 'pending' && (
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => onUpdateRequestStatus(req, 'accepted')}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold flex items-center gap-1"
                        >
                          <Check className="w-3 h-3" />
                          <span>{tx({ vi: "Chấp nhận & Giữ suất", en: "Accept & Reserve", zh: "接受并保留名额" })}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateRequestStatus(req, 'declined')}
                          className="px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-[11px] font-semibold flex items-center gap-1"
                        >
                          <XCircle className="w-3 h-3" />
                          <span>{tx({ vi: "Từ chối", en: "Decline", zh: "拒绝" })}</span>
                        </button>
                      </div>
                    )}

                    {req.status === 'accepted' && (
                      <button
                        type="button"
                        onClick={() => onUpdateRequestStatus(req, 'completed')}
                        className="px-3 py-1.5 rounded-lg bg-forest-900 dark:bg-emerald-600 text-white text-[11px] font-semibold flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{tx({ vi: "Xác nhận Đã Giao Xong (+10 Karma)", en: "Mark Completed (+10 Karma)", zh: "标为已完成 (+10 Karma)" })}</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400 py-6 text-center">
                {tx({ vi: "Chưa có ai gửi yêu cầu nhận giống cho tin của bạn.", en: "No incoming requests yet.", zh: "暂无收到任何索取请求。" })}
              </p>
            )}
          </div>

          {/* Outgoing */}
          <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-5 border border-forest-100 dark:border-slate-800 space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-forest-50 dark:border-slate-800">
              <Send className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <h3 className="text-sm font-serif font-bold text-forest-950 dark:text-cream-50">
                {tx({ vi: "Yêu Cầu Bạn Đã Gửi", en: "Requests You Sent", zh: "您发出的请求" })} ({outgoingRequests.length})
              </h3>
            </div>

            {outgoingRequests.length > 0 ? (
              <div className="space-y-3">
                {outgoingRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-3.5 rounded-2xl bg-cream-50 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-forest-950 dark:text-cream-50">
                        {req.offer_plant_name}
                      </span>
                      {renderStatusBadge(req.status)}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400">
                      {tx({ vi: "Chủ vườn:", en: "Host:", zh: "主理人：" })} <strong>{req.offer_owner_name}</strong> •{' '}
                      {req.quantity_requested} {tx({ vi: "suất", en: "slot(s)", zh: "个名额" })}
                    </p>
                    {req.offer_contact_note && (
                      <div className="text-[11px] text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-2">
                        <span className="truncate">{req.offer_contact_note}</span>
                        <button
                          type="button"
                          onClick={() => handleCopy(req.id, req.offer_contact_note || '')}
                          className="shrink-0"
                        >
                          {copiedId === req.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        </button>
                      </div>
                    )}
                    {req.status === 'pending' && (
                      <button
                        type="button"
                        onClick={() => onUpdateRequestStatus(req, 'cancelled')}
                        className="px-3 py-1 rounded-lg bg-white dark:bg-charcoal-900 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-300"
                      >
                        {tx({ vi: "Hủy yêu cầu", en: "Cancel Request", zh: "取消请求" })}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400 py-6 text-center">
                {tx({ vi: "Bạn chưa gửi yêu cầu nhận giống nào.", en: "You have not sent any swap requests yet.", zh: "您尚未发送任何植物索取请求。" })}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Sub-tab 3: Saved Listings */}
      {subTab === 'saved' && (
        <div>
          {savedOffers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedOffers.map((offer) => {
                const img = normalizeSwapImage(offer.image_url);
                const isLogo = img.includes('logo.jpg');
                return (
                  <div
                    key={offer.id}
                    className="bg-white dark:bg-charcoal-900 rounded-3xl overflow-hidden border border-forest-100 dark:border-slate-800 shadow-xs flex flex-col"
                  >
                    <div
                      onClick={() => onOpenOfferDetail(offer)}
                      className={`aspect-[16/9] cursor-pointer overflow-hidden ${
                        isLogo ? 'bg-white p-5 flex items-center justify-center' : 'bg-forest-900'
                      }`}
                    >
                      <img
                        src={img}
                        alt={offer.plant_name}
                        className={`w-full h-full ${isLogo ? 'object-contain' : 'object-cover'}`}
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <h4
                          onClick={() => onOpenOfferDetail(offer)}
                          className="text-sm font-serif font-bold text-forest-950 dark:text-cream-50 cursor-pointer hover:underline"
                        >
                          {offer.plant_name}
                        </h4>
                        <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-1 flex items-center gap-1">
                          <MapPin className="w-3 h-3 shrink-0" />
                          <span className="truncate">{offer.location_name}</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenOfferDetail(offer)}
                          className="flex-1 py-2 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-semibold"
                        >
                          {tx({ vi: "Xem chi tiết", en: "View Details", zh: "查看详情" })}
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleSave(offer.id)}
                          className="px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-xs font-semibold"
                        >
                          {tx({ vi: "Bỏ lưu", en: "Unsave", zh: "取消收藏" })}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-slate-800 p-6">
              <Bookmark className="w-9 h-9 text-amber-500 mx-auto mb-2" />
              <p className="text-sm font-bold text-forest-950 dark:text-cream-50">
                {tx({ vi: "Chưa có tin nào được lưu", en: "No saved listings yet", zh: "暂无收藏的列表" })}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {tx({ vi: "Bấm biểu tượng đánh dấu trên từng thẻ cây để lưu lại theo dõi.", en: "Tap the bookmark icon on any plant card to keep it here for quick access.", zh: "点击任意植物卡片上的书签图标可在此处快速访问。" })}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
