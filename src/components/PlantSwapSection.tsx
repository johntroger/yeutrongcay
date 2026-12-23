import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, X } from 'lucide-react';
import type { PlantCategory, SwapOffer, SwapOfferType, UserProfile } from '../types/index.ts';
import type {
  QuarantineTrackerEntry,
  SwapDeliveryMethod,
  SwapFilterState,
  SwapItemFormat,
  SwapPlantCategory,
  SwapRequest,
  SwapRequestStatus,
  SwapTabId,
} from '../features/swap/types.ts';
import { SEED_SWAP_OFFERS } from '../data/swapOffers.ts';
import { localizeSwapOffer } from '../i18n/clinicSwapTranslations.ts';
import {
  deleteSwapOffer,
  getSwapOffers,
  getSwapRequests,
  submitSwapOffer,
  submitSwapRequest,
  updateSwapOffer,
  updateSwapRequestStatus,
} from '../services/apiService.ts';
import {
  generateOwnerToken,
  getLocalSwapRequests,
  getLocalUserOffers,
  getOrCreateGuestSwapUserId,
  getOwnerTokensMap,
  getQuarantineTracker,
  getSavedOfferIds,
  saveLocalSwapRequests,
  saveLocalUserOffers,
  saveOwnerToken,
  saveQuarantineTracker,
  toggleSavedOfferId,
} from '../services/swapStoreService.ts';
import {
  computeSmartSwapMatches,
  normalizeSwapImage,
} from '../engines/swap/swapEngine.ts';
import { notifySaveError, saveErrorText } from '../services/authFetch.ts';
import { checkCommunityModeration } from '../utils/moderation.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useKarma } from '../context/KarmaContext.tsx';
import { SwapHeader, SWAP_TAB_PATHS } from '../features/swap/SwapHeader.tsx';
import { SwapMarketplaceTab } from '../features/swap/SwapMarketplaceTab.tsx';
import { SwapMatcherTab } from '../features/swap/SwapMatcherTab.tsx';
import { MySwapsTab } from '../features/swap/MySwapsTab.tsx';
import { BiosecurityAndPackingTab } from '../features/swap/BiosecurityAndPackingTab.tsx';
import { CreateEditOfferModal } from '../features/swap/CreateEditOfferModal.tsx';
import { SwapDetailAndRequestModal } from '../features/swap/SwapDetailAndRequestModal.tsx';
import { ReportModal } from './ReportModal.tsx';
import { tx } from '../utils/localeUtils.ts';

interface PlantSwapSectionProps {
  currentUser?: UserProfile | null;
  initialTab?: SwapTabId;
}

const DEFAULT_FILTERS: SwapFilterState = {
  searchQuery: '',
  region: 'all',
  province: 'all',
  offerType: 'all',
  plantCategory: 'all',
  itemFormat: 'all',
  deliveryMethod: 'all',
  onlyAvailable: false,
  onlyQuarantine: false,
  sortBy: 'newest',
};

export const PlantSwapSection: React.FC<PlantSwapSectionProps> = ({
  currentUser,
  initialTab = 'marketplace',
}) => {
  const { language, isEn, zhContentRev } = useLanguage();
  const { awardKarma } = useKarma();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const currentUserId = useMemo(
    () => currentUser?.id || getOrCreateGuestSwapUserId(),
    [currentUser?.id]
  );

  const [activeTab, setActiveTab] = useState<SwapTabId>(() => {
    const t = searchParams.get('tab');
    if (t === 'matcher' || t === 'my_swaps' || t === 'biosecurity') return t;
    return initialTab;
  });

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const [offers, setOffers] = useState<SwapOffer[]>(() => {
    const localOffers = getLocalUserOffers();
    const localIds = new Set(localOffers.map((o) => o.id));
    return [...localOffers, ...SEED_SWAP_OFFERS.filter((s) => !localIds.has(s.id))];
  });
  const [isLiveBackend, setIsLiveBackend] = useState(false);

  const [requests, setRequests] = useState<SwapRequest[]>(() => getLocalSwapRequests());
  const [savedOfferIds, setSavedOfferIds] = useState<string[]>(() => getSavedOfferIds());
  const [ownerTokens, setOwnerTokens] = useState<Record<string, string>>(() => getOwnerTokensMap());
  const [trackerEntries, setTrackerEntries] = useState<QuarantineTrackerEntry[]>(() =>
    getQuarantineTracker()
  );

  const [filters, setFilters] = useState<SwapFilterState>(DEFAULT_FILTERS);
  const [selectedOfferId, setSelectedOfferId] = useState<string | null>(() =>
    searchParams.get('offer')
  );
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [defaultCreateOfferType, setDefaultCreateOfferType] = useState<SwapOfferType>('giveaway');
  const [editingOffer, setEditingOffer] = useState<SwapOffer | null>(null);
  const [reportTarget, setReportTarget] = useState<{ id: string; title: string } | null>(null);
  const [moderationAlert, setModerationAlert] = useState<{
    title: string;
    reason: string;
    suggestion: string;
  } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3600);
  }, []);

  // Load live offers & requests from MySQL
  useEffect(() => {
    let mounted = true;
    getSwapOffers().then(({ offers: liveOffers, isLive }) => {
      if (!mounted) return;
      setIsLiveBackend(isLive);
      if (liveOffers && liveOffers.length > 0) {
        const localOffers = getLocalUserOffers();
        const mergedMap = new Map<string, SwapOffer>();
        for (const o of liveOffers) mergedMap.set(o.id, o);
        for (const lo of localOffers) {
          const live = mergedMap.get(lo.id);
          if (!live) mergedMap.set(lo.id, lo);
          // Danh sách công khai không kèm liên hệ: giữ ghi chú của chính mình để sửa tin
          else if (!live.contact_note && lo.contact_note) mergedMap.set(lo.id, { ...live, contact_note: lo.contact_note });
        }
        setOffers(Array.from(mergedMap.values()));
      }
    });

    getSwapRequests().then(({ requests: liveReqs, isLive }) => {
      if (!mounted || !isLive) return;
      if (liveReqs && liveReqs.length > 0) {
        const localReqs = getLocalSwapRequests();
        const merged = new Map<string, SwapRequest>();
        for (const r of liveReqs) merged.set(r.id, r);
        for (const lr of localReqs) {
          if (!merged.has(lr.id)) merged.set(lr.id, lr);
        }
        const finalList = Array.from(merged.values());
        setRequests(finalList);
        saveLocalSwapRequests(finalList);
      }
    });

    return () => {
      mounted = false;
    };
  }, [currentUserId]);

  // Sync deep-linked ?offer= param
  useEffect(() => {
    const paramOffer = searchParams.get('offer');
    if (paramOffer) {
      setSelectedOfferId(paramOffer);
    }
  }, [searchParams]);

  const localizedOffers = useMemo(
    () => offers.map((o) => localizeSwapOffer(o, language)),
    [offers, language, zhContentRev]
  );

  const selectedOffer = useMemo(
    () => localizedOffers.find((o) => o.id === selectedOfferId) || null,
    [localizedOffers, selectedOfferId]
  );

  const isOfferOwner = useCallback(
    (offer: SwapOffer): boolean => {
      if (offer.user_id && offer.user_id === currentUserId) return true;
      if (ownerTokens[offer.id]) return true;
      return false;
    },
    [currentUserId, ownerTokens]
  );

  const smartMatches = useMemo(
    () => computeSmartSwapMatches(localizedOffers),
    [localizedOffers]
  );

  const stats = useMemo(() => {
    const giveaways = localizedOffers.filter((o) => o.offer_type === 'giveaway').length;
    const exchanges = localizedOffers.filter((o) => o.offer_type === 'exchange').length;
    const myItemsCount =
      localizedOffers.filter((o) => isOfferOwner(o)).length + savedOfferIds.length;
    return {
      total: localizedOffers.length,
      giveaways,
      exchanges,
      myItemsCount,
    };
  }, [localizedOffers, isOfferOwner, savedOfferIds.length]);

  const handleTabChange = (tab: SwapTabId) => {
    setActiveTab(tab);
    const targetPath = SWAP_TAB_PATHS[tab];
    const offerParam = searchParams.get('offer');
    navigate(offerParam ? `${targetPath}?offer=${encodeURIComponent(offerParam)}` : targetPath);
  };

  const handleOpenOfferDetail = (offer: SwapOffer) => {
    setSelectedOfferId(offer.id);
    const next = new URLSearchParams(searchParams);
    next.set('offer', offer.id);
    setSearchParams(next, { replace: true });
  };

  const handleCloseOfferDetail = () => {
    setSelectedOfferId(null);
    const next = new URLSearchParams(searchParams);
    next.delete('offer');
    setSearchParams(next, { replace: true });
  };

  const handleToggleSave = (offerId: string) => {
    const next = toggleSavedOfferId(offerId);
    setSavedOfferIds(next);
    const savedNow = next.includes(offerId);
    showToast(
      savedNow
        ? tx({ vi: "Đã lưu tin vào mục Tin Của Tôi.", en: "Saved listing to My Swaps.", zh: "已保存至我的交换列表。" })
        : tx({ vi: "Đã bỏ lưu tin.", en: "Removed from saved listings.", zh: "已取消保存。" })
    );
  };

  const handleShareOffer = async (offer: SwapOffer) => {
    const shareUrl = `${window.location.origin}/trao-doi-cay?offer=${encodeURIComponent(offer.id)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast(
        tx({ vi: "Đã sao chép đường dẫn chia sẻ tin!", en: "Copied share link to clipboard!", zh: "分享链接已复制到剪贴板！" })
      );
    } catch {
      showToast(shareUrl);
    }
  };

  const persistLocalOfferChange = (updatedList: SwapOffer[]) => {
    const localOnly = updatedList.filter((o) => isOfferOwner(o) || o.id.startsWith('usr-swap-'));
    saveLocalUserOffers(localOnly);
  };

  const handleSaveOffer = async (payload: {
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
  }) => {
    const combinedInput = `${payload.plant_name} ${payload.location_name} ${payload.description} ${payload.wanted_in_return} ${payload.contact_note}`;
    const modCheck = checkCommunityModeration(combinedInput);
    if (modCheck.isBlocked) {
      setModerationAlert({
        title: tx({ vi: "Cảnh Báo Sách Đỏ & Loài Cấm (H6, H15)", en: "Biosecurity & Red Book Warning", zh: "生物安全与红皮书警告 (H6, H15)" }),
        reason:
          modCheck.reason ||
          (tx({ vi: "Loài thực vật thuộc danh mục bảo tồn cấm trao đổi hoặc xâm hại.", en: "Species restricted under conservation regulations.", zh: "受保护物种，禁止交易或侵害。" })),
        suggestion:
          modCheck.suggestion ||
          (tx({ vi: "Vui lòng kiểm tra lại thông tin.", en: "Please review community guidelines.", zh: "请检查社区准则。" })),
      });
      return;
    }

    // Update existing offer
    if (payload.id) {
      const token = ownerTokens[payload.id];
      const existing = offers.find((o) => o.id === payload.id);
      const nextAvail = Math.min(
        payload.quantity_total,
        existing?.quantity_available ?? payload.quantity_total
      );
      const res = await updateSwapOffer({
        ...payload,
        id: payload.id,
        quantity_available: nextAvail,
        user_id: currentUserId,
        owner_token: token,
      });
      if (!res.success) {
        notifySaveError(saveErrorText(res.message));
        return;
      }

      const updatedItem: SwapOffer = res.data || {
        ...(existing || ({} as SwapOffer)),
        ...payload,
        id: payload.id,
        user_id: existing?.user_id || currentUserId,
        quantity_available: nextAvail,
        fulfillment_status: nextAvail > 0 ? 'open' : 'fulfilled',
        image_url: normalizeSwapImage(payload.image_url),
        status: 'visible',
        created_at: existing?.created_at || (tx({ vi: "Vừa cập nhật", en: "Updated just now", zh: "刚刚更新" })),
      };

      const nextOffers = offers.map((o) => (o.id === payload.id ? updatedItem : o));
      setOffers(nextOffers);
      persistLocalOfferChange(nextOffers);
      setIsCreateModalOpen(false);
      setEditingOffer(null);
      showToast(tx({ vi: "Đã cập nhật tin đăng!", en: "Listing updated!", zh: "信息已更新！" }));
      return;
    }

    // Create new offer
    const newToken = generateOwnerToken();
    const res = await submitSwapOffer({
      ...payload,
      user_id: currentUserId,
      owner_token: newToken,
      quantity_available: payload.quantity_total,
    });

    if (!res.success || !res.data) {
      // Giữ biểu mẫu đang mở để người dùng gửi lại, không giả vờ đã đăng
      notifySaveError(saveErrorText(res.message));
      return;
    }
    const createdOffer: SwapOffer = {
      ...res.data,
      image_url: normalizeSwapImage(res.data.image_url),
      contact_note: res.data.contact_note || payload.contact_note,
    };

    saveOwnerToken(createdOffer.id, newToken);
    setOwnerTokens((prev) => ({ ...prev, [createdOffer.id]: newToken }));

    const nextOffers = [createdOffer, ...offers];
    setOffers(nextOffers);
    persistLocalOfferChange(nextOffers);
    setIsCreateModalOpen(false);
    setEditingOffer(null);

    if (res.points_awarded) {
      awardKarma(
        res.points_awarded,
        `Chia sẻ mầm xanh "${createdOffer.plant_name}" tại Trạm Đổi Cây`,
        `Shared "${createdOffer.plant_name}" on Plant Swap Station`
      );
    }
    showToast(
      res.points_awarded
        ? tx({ vi: "Đã đăng tin chia sẻ giống thành công! (+15 điểm Karma)", en: "Offer published! (+15 Karma awarded)", zh: "发布成功！(+15 Karma 积分)" })
        : tx({ vi: "Đã đăng tin chia sẻ giống thành công!", en: "Offer published!", zh: "发布成功！" })
    );
  };

  const handleToggleFulfilled = async (offer: SwapOffer) => {
    const currentlyFulfilled =
      offer.fulfillment_status === 'fulfilled' || (offer.quantity_available ?? 1) <= 0;
    const nextFulfilled = !currentlyFulfilled;
    const nextAvail = nextFulfilled ? 0 : Math.max(1, offer.quantity_total ?? 1);
    const nextStatus = nextFulfilled ? 'fulfilled' : 'open';

    const res = await updateSwapOffer({
      id: offer.id,
      user_id: currentUserId,
      owner_token: ownerTokens[offer.id],
      quantity_available: nextAvail,
      fulfillment_status: nextStatus,
    });
    if (!res.success) {
      notifySaveError(saveErrorText(res.message));
      return;
    }

    const nextOffers = offers.map((o) =>
      o.id === offer.id
        ? { ...o, quantity_available: nextAvail, fulfillment_status: nextStatus as 'open' | 'fulfilled' }
        : o
    );
    setOffers(nextOffers);
    persistLocalOfferChange(nextOffers);
    showToast(
      nextFulfilled
        ? tx({ vi: "Đã đánh dấu tin đã hết suất.", en: "Marked listing as fulfilled.", zh: "已标记为已完成。" })
        : tx({ vi: "Đã mở lại tin nhận giống!", en: "Reopened listing!", zh: "已重新开放信息！" })
    );
  };

  const handleDeleteOffer = async (offer: SwapOffer) => {
    // Tin mã "usr-swap-" chỉ từng lưu trên máy này nên không cần gọi máy chủ
    if (!offer.id.startsWith('usr-swap-')) {
      const res = await deleteSwapOffer(offer.id, currentUserId, ownerTokens[offer.id]);
      if (!res.success) {
        notifySaveError(saveErrorText(res.message));
        return;
      }
    }
    const nextOffers = offers.filter((o) => o.id !== offer.id);
    setOffers(nextOffers);
    persistLocalOfferChange(nextOffers);
    showToast(tx({ vi: "Đã gỡ tin đăng.", en: "Listing removed.", zh: "信息已移除。" }));
  };

  const handleSubmitRequest = async (payload: {
    offer: SwapOffer;
    requester_name: string;
    requester_contact: string;
    offered_in_return: string;
    quantity_requested: number;
    delivery_choice: 'meetup' | 'postal_ship';
    message: string;
  }): Promise<SwapRequest | null> => {
    const modCheck = checkCommunityModeration(`${payload.offered_in_return} ${payload.message}`);
    if (modCheck.isBlocked) {
      throw new Error(modCheck.reason || 'Blocked content');
    }

    if (SEED_SWAP_OFFERS.some((s) => s.id === payload.offer.id)) {
      throw new Error(
        tx({
          vi: 'Đây là tin mẫu để minh họa nên chưa có chủ vườn nhận yêu cầu. Bạn hãy chọn tin do thành viên đăng hoặc đăng tin cần tìm.',
          en: 'This is a sample listing, so there is no owner to receive a request. Please choose a listing posted by a member, or post what you are looking for.',
          zh: '这是示例信息，没有园主可接收请求。请选择会员发布的信息，或发布您的求购信息。',
        })
      );
    }

    const res = await submitSwapRequest({
      offer_id: payload.offer.id,
      offer_plant_name: payload.offer.plant_name,
      offer_owner_id: payload.offer.user_id,
      offer_owner_name: payload.offer.user_name,
      offer_contact_note: payload.offer.contact_note,
      requester_id: currentUserId,
      requester_name: payload.requester_name,
      requester_contact: payload.requester_contact,
      offered_in_return: payload.offered_in_return,
      quantity_requested: payload.quantity_requested,
      delivery_choice: payload.delivery_choice,
      message: payload.message,
    });

    if (!res.success || !res.data) {
      throw new Error(saveErrorText(res.message));
    }
    const createdReq: SwapRequest = res.data;

    const nextReqs = [createdReq, ...requests];
    setRequests(nextReqs);
    saveLocalSwapRequests(nextReqs);

    setOffers((prev) =>
      prev.map((o) =>
        o.id === payload.offer.id
          ? { ...o, interest_count: (o.interest_count ?? 0) + 1 }
          : o
      )
    );

    showToast(
      tx({ vi: "Đã gửi yêu cầu nhận giống! Thông tin liên hệ đã mở.", en: "Request sent! Contact details unlocked.", zh: "请求已发送！联系方式已解锁。" })
    );
    return createdReq;
  };

  const handleUpdateRequestStatus = async (req: SwapRequest, nextStatus: SwapRequestStatus) => {
    const res = await updateSwapRequestStatus({
      request_id: req.id,
      status: nextStatus,
      actor_user_id: currentUserId,
      owner_token: ownerTokens[req.offer_id],
    });
    if (!res.success) {
      notifySaveError(saveErrorText(res.message));
      return;
    }

    const prevStatus = req.status;
    const nextReqs = requests.map((r) => (r.id === req.id ? { ...r, status: nextStatus } : r));
    setRequests(nextReqs);
    saveLocalSwapRequests(nextReqs);

    if (res.updated_offer) {
      setOffers((prev) =>
        prev.map((o) => (o.id === res.updated_offer!.id ? res.updated_offer! : o))
      );
    } else if (
      prevStatus === 'pending' &&
      (nextStatus === 'accepted' || nextStatus === 'completed')
    ) {
      const nextOffers = offers.map((o) => {
        if (o.id !== req.offer_id) return o;
        const nextAvail = Math.max(0, (o.quantity_available ?? 1) - req.quantity_requested);
        return {
          ...o,
          quantity_available: nextAvail,
          fulfillment_status: (nextAvail <= 0 ? 'fulfilled' : 'open') as 'open' | 'fulfilled',
        };
      });
      setOffers(nextOffers);
      persistLocalOfferChange(nextOffers);
    }

    if (nextStatus === 'completed' && prevStatus !== 'completed') {
      if (res.points_awarded) {
        awardKarma(
          res.points_awarded,
          `Hoàn tất trao đổi giống "${req.offer_plant_name}"`,
          `Completed swap for "${req.offer_plant_name}"`
        );
      }
      showToast(
        !res.points_awarded
          ? tx({ vi: "Hoàn tất trao đổi!", en: "Swap completed!", zh: "交换完成！" })
          : tx({ vi: "Hoàn tất trao đổi! (+10 điểm Karma)", en: "Swap completed! (+10 Karma awarded)", zh: "交换完成！(+10 Karma 积分)" })
      );
    } else {
      showToast(tx({ vi: "Đã cập nhật trạng thái yêu cầu.", en: "Request status updated.", zh: "请求状态已更新。" }));
    }
  };

  const handleStartQuarantineTracker = (offer: SwapOffer) => {
    const today = new Date().toISOString().slice(0, 10);
    const entry: QuarantineTrackerEntry = {
      id: `qt-${Date.now()}`,
      plant_name: offer.plant_name,
      source_offer_id: offer.id,
      received_date: today,
      completed_days: [],
    };
    const next = [entry, ...trackerEntries];
    setTrackerEntries(next);
    saveQuarantineTracker(next);
    handleTabChange('biosecurity');
    showToast(
      tx({ vi: "Đã thêm vào Sổ Theo Dõi Cách Ly 7 Ngày!", en: "Added to 7-Day Quarantine Tracker!", zh: "已加入 7 天隔离观察追踪器！" })
    );
  };

  const handleAddManualTracker = (plantName: string) => {
    const today = new Date().toISOString().slice(0, 10);
    const entry: QuarantineTrackerEntry = {
      id: `qt-${Date.now()}`,
      plant_name: plantName,
      received_date: today,
      completed_days: [],
    };
    const next = [entry, ...trackerEntries];
    setTrackerEntries(next);
    saveQuarantineTracker(next);
  };

  const handleToggleTrackerDay = (entryId: string, day: number) => {
    const next = trackerEntries.map((entry) => {
      if (entry.id !== entryId) return entry;
      const exists = entry.completed_days.includes(day);
      return {
        ...entry,
        completed_days: exists
          ? entry.completed_days.filter((d) => d !== day)
          : [...entry.completed_days, day].sort((a, b) => a - b),
      };
    });
    setTrackerEntries(next);
    saveQuarantineTracker(next);
  };

  const handleRemoveTrackerEntry = (entryId: string) => {
    const next = trackerEntries.filter((e) => e.id !== entryId);
    setTrackerEntries(next);
    saveQuarantineTracker(next);
  };

  const existingRequestForSelected = useMemo(() => {
    if (!selectedOffer) return undefined;
    return requests.find(
      (r) =>
        r.offer_id === selectedOffer.id &&
        r.requester_id === currentUserId &&
        r.status !== 'cancelled' &&
        r.status !== 'declined'
    );
  }, [selectedOffer, requests, currentUserId]);

  return (
    <section
      id="swap-map"
      className="py-6 sm:py-8 bg-cream-100 dark:bg-charcoal-950 transition-colors"
    >
      <div className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8">
        {/* Toast Banner */}
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-forest-950 dark:bg-emerald-700 text-white px-4 py-3 rounded-2xl shadow-xl border border-emerald-500/40 flex items-center gap-2.5 text-xs font-semibold animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              className="ml-auto text-white/70 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <SwapHeader
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onOpenCreate={() => {
            setEditingOffer(null);
            setDefaultCreateOfferType('giveaway');
            setIsCreateModalOpen(true);
          }}
          totalOffers={stats.total}
          giveawayCount={stats.giveaways}
          exchangeCount={stats.exchanges}
          matchCount={smartMatches.length}
          myItemsCount={stats.myItemsCount}
          isLiveBackend={isLiveBackend}
          isEn={isEn}
        />

        {activeTab === 'marketplace' && (
          <SwapMarketplaceTab
            offers={localizedOffers}
            filters={filters}
            onChangeFilters={setFilters}
            onResetFilters={() => setFilters(DEFAULT_FILTERS)}
            savedOfferIds={savedOfferIds}
            onToggleSave={handleToggleSave}
            onOpenOfferDetail={handleOpenOfferDetail}
            onEditOffer={(offer) => {
              setEditingOffer(offer);
              setIsCreateModalOpen(true);
            }}
            onToggleFulfilled={handleToggleFulfilled}
            onShareOffer={handleShareOffer}
            onReportOffer={(offer) =>
              setReportTarget({
                id: offer.id,
                title: `${offer.plant_name} (${offer.location_name})`,
              })
            }
            onOpenCreate={() => {
              setEditingOffer(null);
              setDefaultCreateOfferType('giveaway');
              setIsCreateModalOpen(true);
            }}
            isOfferOwner={isOfferOwner}
            isEn={isEn}
          />
        )}

        {activeTab === 'matcher' && (
          <SwapMatcherTab
            offers={localizedOffers}
            onOpenOfferDetail={handleOpenOfferDetail}
            onOpenCreateSeek={() => {
              setEditingOffer(null);
              setDefaultCreateOfferType('seek');
              setIsCreateModalOpen(true);
            }}
            isEn={isEn}
          />
        )}

        {activeTab === 'my_swaps' && (
          <MySwapsTab
            offers={localizedOffers}
            requests={requests}
            savedOfferIds={savedOfferIds}
            currentUserId={currentUserId}
            isOfferOwner={isOfferOwner}
            onOpenOfferDetail={handleOpenOfferDetail}
            onEditOffer={(offer) => {
              setEditingOffer(offer);
              setIsCreateModalOpen(true);
            }}
            onDeleteOffer={handleDeleteOffer}
            onToggleFulfilled={handleToggleFulfilled}
            onToggleSave={handleToggleSave}
            onUpdateRequestStatus={handleUpdateRequestStatus}
            onOpenCreate={() => {
              setEditingOffer(null);
              setDefaultCreateOfferType('giveaway');
              setIsCreateModalOpen(true);
            }}
            isEn={isEn}
          />
        )}

        {activeTab === 'biosecurity' && (
          <BiosecurityAndPackingTab
            trackerEntries={trackerEntries}
            onAddTrackerEntry={handleAddManualTracker}
            onToggleTrackerDay={handleToggleTrackerDay}
            onRemoveTrackerEntry={handleRemoveTrackerEntry}
            isEn={isEn}
          />
        )}
      </div>

      {/* Create / Edit Offer Modal */}
      <CreateEditOfferModal
        isOpen={isCreateModalOpen}
        initialOffer={editingOffer}
        defaultOfferType={defaultCreateOfferType}
        currentUser={currentUser}
        onClose={() => {
          setIsCreateModalOpen(false);
          setEditingOffer(null);
        }}
        onSave={handleSaveOffer}
        isEn={isEn}
      />

      {/* Detail & Swap Handshake Modal */}
      <SwapDetailAndRequestModal
        offer={selectedOffer}
        currentUser={currentUser}
        currentUserId={currentUserId}
        isOwner={selectedOffer ? isOfferOwner(selectedOffer) : false}
        isSaved={selectedOffer ? savedOfferIds.includes(selectedOffer.id) : false}
        existingRequest={existingRequestForSelected}
        onClose={handleCloseOfferDetail}
        onToggleSave={handleToggleSave}
        onShareOffer={handleShareOffer}
        onReportOffer={(offer) =>
          setReportTarget({
            id: offer.id,
            title: `${offer.plant_name} (${offer.location_name})`,
          })
        }
        onEditOffer={(offer) => {
          setEditingOffer(offer);
          setIsCreateModalOpen(true);
        }}
        onToggleFulfilled={handleToggleFulfilled}
        onGoToMatcher={() => handleTabChange('matcher')}
        onGoToMySwaps={() => handleTabChange('my_swaps')}
        onStartQuarantineTracker={handleStartQuarantineTracker}
        onSubmitRequest={handleSubmitRequest}
        isEn={isEn}
      />

      {/* Report Modal */}
      {reportTarget && (
        <ReportModal
          isOpen={true}
          onClose={() => setReportTarget(null)}
          targetType="swap_offer"
          targetId={reportTarget.id}
          targetTitle={reportTarget.title}
        />
      )}

      {/* Moderation Block Modal */}
      {moderationAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/70 backdrop-blur-xs">
          <div className="bg-white dark:bg-charcoal-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-rose-200 dark:border-rose-800 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-bold text-rose-950 dark:text-rose-100">
                  {moderationAlert.title}
                </h4>
                <p className="text-xs text-rose-700 dark:text-rose-300">
                  {tx({ vi: "Hệ thống lọc an toàn sinh học", en: "Auto Biosecurity Filter", zh: "自动生物安全过滤" })}
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-700 dark:text-slate-300 leading-relaxed bg-rose-50/70 dark:bg-rose-950/30 p-3 rounded-xl border border-rose-100 dark:border-rose-900">
              <strong>{tx({ vi: "Lý do:", en: "Reason:", zh: "原因:" })}</strong> {moderationAlert.reason}
            </p>
            <p className="text-xs text-forest-800 dark:text-emerald-300 leading-relaxed bg-forest-50 dark:bg-emerald-950/30 p-3 rounded-xl border border-forest-100 dark:border-emerald-900">
              <strong>{tx({ vi: "Hướng dẫn:", en: "Guidance:", zh: "指导:" })}</strong> {moderationAlert.suggestion}
            </p>
            <button
              type="button"
              onClick={() => setModerationAlert(null)}
              className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition"
            >
              {tx({ vi: "Đã hiểu, tôi sẽ điều chỉnh", en: "Understood, I will update", zh: "明白了，我会调整" })}
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
