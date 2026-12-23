import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import type { SwapOffer, UserProfile } from '../types/index.ts';
import type { QuarantineTrackerEntry, SwapFilterState, SwapOfferDraft, SwapRequest, SwapRequestStatus, SwapTabId } from '../features/swap/types.ts';
import { isSampleOfferId } from '../data/swapOffers.ts';
import { isOpenOffer, offerProvince } from '../engines/swap/swapEngine.ts';
import { DEFAULT_QUARANTINE_DAYS, recordCheck } from '../engines/swap/quarantine.ts';
import * as api from '../services/swapApi.ts';
import * as store from '../services/swapStoreService.ts';
import { notifySaveError } from '../services/authFetch.ts';
import { useKarma } from '../context/KarmaContext.tsx';
import { SwapHeader, SWAP_TAB_PATHS } from '../features/swap/SwapHeader.tsx';
import { DEFAULT_FILTERS, SwapMarketplaceTab } from '../features/swap/SwapMarketplaceTab.tsx';
import { SwapMatcherTab } from '../features/swap/SwapMatcherTab.tsx';
import { MySwapsTab } from '../features/swap/MySwapsTab.tsx';
import { QuarantineTab } from '../features/swap/QuarantineTab.tsx';
import { OfferDetailModal } from '../features/swap/OfferDetailModal.tsx';
import { OfferFormModal } from '../features/swap/OfferFormModal.tsx';
import { ReportModal } from './ReportModal.tsx';
import { withLocalePrefix, detectPathnameLanguage, tx } from '../utils/localeUtils.ts';
import { dayKey } from '../utils/dayKey.ts';

interface Props {
  currentUser?: UserProfile | null;
  tab: SwapTabId;
}

type Status = 'loading' | 'ready' | 'error';

export const PlantSwapSection: React.FC<Props> = ({ currentUser, tab }) => {
  const { awardKarma } = useKarma();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const openId = params.get('offer');

  const [offers, setOffers] = useState<SwapOffer[]>([]);
  const [mine, setMine] = useState<SwapOffer[]>([]);
  const [requests, setRequests] = useState<SwapRequest[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [mineStatus, setMineStatus] = useState<Status>('loading');
  const [linked, setLinked] = useState<SwapOffer | null>(null);
  const [savedIds, setSavedIds] = useState(store.getSavedOfferIds);
  const [wishes, setWishes] = useState(store.getWishes);
  const [entries, setEntries] = useState(store.getQuarantineTracker);
  const [filters, setFilters] = useState<SwapFilterState>(DEFAULT_FILTERS);
  const [form, setForm] = useState<Partial<SwapOffer> | null>(null);
  const [report, setReport] = useState<SwapOffer | null>(null);
  const [toast, setToast] = useState('');
  const timer = useRef(0);

  const say = useCallback((text: string) => {
    window.clearTimeout(timer.current);
    setToast(text);
    timer.current = window.setTimeout(() => setToast(''), 5000);
  }, []);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const loadOffers = useCallback(async () => {
    setStatus('loading');
    try {
      setOffers(await api.fetchSwapOffers());
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, []);
  const loadMine = useCallback(async () => {
    try {
      const [o, r] = await Promise.all([api.fetchMyOffers(), api.fetchSwapRequests()]);
      setMine(o);
      setRequests(r);
      setMineStatus('ready');
    } catch {
      setMineStatus('error');
    }
  }, []);
  // Đăng nhập hoặc đăng xuất thì tin của mình đổi theo
  useEffect(() => {
    void loadOffers();
    void loadMine();
  }, [loadOffers, loadMine, currentUser?.id]);

  // Khách nhận ra tin của mình qua mã bí mật, còn danh sách công khai thì không biết
  const board = useMemo(() => {
    const own = new Map(mine.map((o) => [o.id, o]));
    return offers.map((o) => own.get(o.id) || o);
  }, [offers, mine]);

  const openOffer = useMemo(() => (openId ? board.find((o) => o.id === openId) || mine.find((o) => o.id === openId) || (linked?.id === openId ? linked : null) : null), [openId, board, mine, linked]);
  // Đường dẫn chia sẻ tới tin không nằm trên bảng (đã quá hạn, đã gỡ)
  const missing = Boolean(openId) && status === 'ready' && mineStatus !== 'loading' && !openOffer;
  const showOffer = useCallback(
    (id: string | null) => {
      setParams(
        (cur) => {
          const next = new URLSearchParams(cur);
          if (id) next.set('offer', id);
          else next.delete('offer');
          return next;
        },
        { replace: true }
      );
    },
    [setParams]
  );
  useEffect(() => {
    if (!missing || !openId) return;
    const gone = () => {
      showOffer(null);
      say(tx({ vi: 'Tin này không còn trên bảng tin.', en: 'That listing is no longer available.', zh: '该信息已不存在。' }));
    };
    if (isSampleOfferId(openId)) return gone();
    let active = true;
    api
      .fetchSwapOffers(openId)
      .then(([o]) => active && (o ? setLinked(o) : gone()))
      .catch(() => active && gone());
    return () => {
      active = false;
    };
  }, [missing, openId, showOffer, say]);

  // Từ Vườn của tôi bấm "Chia sẻ cành": mở sẵn mẫu đăng tin với tên cây đó
  const plantParam = params.get('plant');
  useEffect(() => {
    if (!plantParam) return;
    setForm({ plant_name: plantParam.slice(0, 120) });
    setParams(
      (cur) => {
        const next = new URLSearchParams(cur);
        next.delete('plant');
        return next;
      },
      { replace: true }
    );
  }, [plantParam, setParams]);

  const patch = (o: SwapOffer) => {
    setOffers((cur) => cur.map((x) => (x.id === o.id ? { ...x, ...o } : x)));
    setMine((cur) => cur.map((x) => (x.id === o.id ? { ...x, ...o } : x)));
  };
  /** Thao tác một chạm: lỗi thì báo, không làm hỏng màn hình */
  const attempt = async (fn: () => Promise<void>) => {
    try {
      await fn();
    } catch (e) {
      notifySaveError((e as Error).message);
      if (e instanceof api.SwapApiError && e.code !== 'network') void loadMine();
    }
  };
  const reward = (points: number, vi: string, en: string) => points > 0 && awardKarma(points, vi, en);

  const save = async (draft: SwapOfferDraft) => {
    if (form?.id) {
      const updated = await api.updateOffer(form.id, draft);
      patch(updated);
      say(tx({ vi: 'Đã lưu thay đổi.', en: 'Changes saved.', zh: '修改已保存。' }));
    } else {
      const token = store.generateOwnerToken();
      const { offer, points } = await api.createOffer({ ...draft, user_avatar: currentUser?.avatar_url }, token);
      store.saveOwnerToken(offer.id, token);
      setMine((cur) => [offer, ...cur]);
      if (offer.status === 'visible') setOffers((cur) => [offer, ...cur]);
      reward(points, `Đăng tin "${offer.plant_name}"`, `Posted "${offer.plant_name}"`);
      say(
        offer.status === 'visible'
          ? tx({ vi: 'Tin đã lên bảng.', en: 'Your listing is live.', zh: '信息已发布。' })
          : tx({ vi: 'Đã nhận tin. Quản trị viên sẽ xem trước khi tin hiện trên bảng.', en: 'Received. A moderator will review it before it appears.', zh: '已收到，管理员审核后将显示。' })
      );
      navigate(SWAP_TAB_PATHS.my_swaps);
    }
    setForm(null);
  };

  const changeStatus = (req: SwapRequest, next: SwapRequestStatus) =>
    attempt(async () => {
      const { offer, points } = await api.setRequestStatus(req, next);
      setRequests((cur) => cur.map((r) => (r.id === req.id ? { ...r, status: next } : r)));
      if (offer) patch(offer);
      reward(points, `Trao xong "${req.offer_plant_name}"`, `Completed "${req.offer_plant_name}"`);
      say(
        next === 'accepted'
          ? tx({ vi: 'Đã đồng ý và giữ suất. Hãy nhắn cho họ để hẹn ngày.', en: 'Accepted and reserved. Message them to arrange a day.', zh: '已同意并预留，请联系对方约定时间。' })
          : next === 'completed'
          ? tx({ vi: 'Cảm ơn bạn đã chia sẻ cây.', en: 'Thank you for sharing your plants.', zh: '感谢您分享植物。' })
          : tx({ vi: 'Đã cập nhật yêu cầu.', en: 'Request updated.', zh: '申请已更新。' })
      );
    });

  const share = async (o: SwapOffer) => {
    const url = `${window.location.origin}${withLocalePrefix('/trao-doi-cay', detectPathnameLanguage())}?offer=${encodeURIComponent(o.id)}`;
    try {
      if (navigator.share && window.matchMedia('(pointer: coarse)').matches) await navigator.share({ title: o.plant_name, url });
      else {
        await navigator.clipboard.writeText(url);
        say(tx({ vi: 'Đã chép đường dẫn.', en: 'Link copied.', zh: '链接已复制。' }));
      }
    } catch (e) {
      if ((e as Error).name !== 'AbortError') say(url);
    }
  };

  const saveEntries = (next: QuarantineTrackerEntry[]) => {
    setEntries(next);
    store.saveQuarantineTracker(next);
  };
  const quarantine = (plant_name: string, received_date: string, target_days: number, source_offer_id?: string) =>
    saveEntries([{ id: `qt-${Date.now()}`, plant_name, received_date, target_days, source_offer_id, completed_days: [] }, ...entries]);
  const updateWishes = (next: string[]) => {
    setWishes(next);
    store.saveWishes(next);
  };

  const openCount = board.filter(isOpenOffer);
  const request = openOffer && requests.find((r) => r.offer_id === openOffer.id && r.role === 'sent' && (r.status === 'pending' || r.status === 'accepted'));
  const create = (start: Partial<SwapOffer> = {}) => setForm(start);
  const toggleSave = (id: string) => setSavedIds(store.toggleSavedOfferId(id));
  const saved = board.filter((o) => savedIds.includes(o.id));

  return (
    <div className="space-y-8 lg:space-y-10">
      <SwapHeader
        tab={tab}
        onCreate={() => create()}
        openCount={status === 'ready' ? openCount.length : 0}
        provinceCount={new Set(openCount.map((o) => offerProvince(o)?.en).filter(Boolean)).size}
        waiting={requests.filter((r) => r.role === 'received' && r.status === 'pending').length}
      />

      {tab === 'marketplace' && (
        <SwapMarketplaceTab
          offers={board}
          status={status}
          filters={filters}
          onFilters={setFilters}
          savedIds={savedIds}
          onToggleSave={toggleSave}
          onOpen={(o) => showOffer(o.id)}
          onCreate={create}
          onAddWish={(name) => {
            if (!wishes.includes(name)) updateWishes([...wishes, name]);
            navigate(SWAP_TAB_PATHS.matcher);
          }}
          onRetry={() => void loadOffers()}
        />
      )}
      {tab === 'matcher' && <SwapMatcherTab offers={board} myOffers={mine} wishes={wishes} onWishes={updateWishes} savedIds={savedIds} onToggleSave={toggleSave} onOpen={(o) => showOffer(o.id)} onCreate={create} />}
      {tab === 'my_swaps' && (
        <MySwapsTab
          myOffers={mine}
          requests={requests}
          savedOffers={saved}
          goneCount={status === 'ready' ? savedIds.length - saved.length : 0}
          status={mineStatus}
          isMember={Boolean(currentUser)}
          onRetry={() => {
            setMineStatus('loading');
            void loadMine();
          }}
          onOpen={(o) => showOffer(o.id)}
          onCreate={() => create()}
          onEdit={(o) => setForm(o)}
          onShare={(o) => void share(o)}
          onSetOpen={(o, open) => attempt(async () => patch(await api.updateOffer(o.id, open ? { quantity_available: Math.max(1, o.quantity_available ?? 1), fulfillment_status: 'open' } : { fulfillment_status: 'fulfilled' })))}
          onRenew={(o) =>
            attempt(async () => {
              const fresh = await api.renewOffer(o.id);
              patch(fresh);
              if (!offers.some((x) => x.id === fresh.id)) void loadOffers();
              say(tx({ vi: 'Tin đã được làm mới, hiện thêm 90 ngày.', en: 'Refreshed. It stays up for another 90 days.', zh: '已刷新，将继续显示 90 天。' }));
            })
          }
          onDelete={(o) =>
            attempt(async () => {
              await api.deleteOffer(o.id);
              setOffers((cur) => cur.filter((x) => x.id !== o.id));
              setMine((cur) => cur.filter((x) => x.id !== o.id));
              void loadMine();
              say(tx({ vi: 'Đã gỡ tin.', en: 'Listing removed.', zh: '信息已移除。' }));
            })
          }
          onStatus={changeStatus}
          onToggleSave={toggleSave}
          onQuarantine={(name, offerId) => {
            if (!entries.some((e) => e.source_offer_id === offerId)) quarantine(name, dayKey(), DEFAULT_QUARANTINE_DAYS, offerId);
            navigate(SWAP_TAB_PATHS.biosecurity);
          }}
        />
      )}
      {tab === 'biosecurity' && (
        <QuarantineTab
          entries={entries}
          onAdd={quarantine}
          onCheck={(id, clean) => saveEntries(entries.map((e) => (e.id === id ? recordCheck(e, dayKey(), clean) : e)))}
          onRemove={(id) => saveEntries(entries.filter((e) => e.id !== id))}
        />
      )}

      {openOffer && !form && (
        <OfferDetailModal
          key={openOffer.id}
          offer={openOffer}
          request={request || undefined}
          saved={savedIds.includes(openOffer.id)}
          defaultName={currentUser?.name || ''}
          onClose={() => showOffer(null)}
          onToggleSave={() => toggleSave(openOffer.id)}
          onShare={() => void share(openOffer)}
          onReport={() => setReport(openOffer)}
          onEdit={() => setForm(openOffer)}
          onSend={async (input) => {
            const sent = await api.sendRequest(input);
            setRequests((cur) => [sent, ...cur]);
            patch({ ...openOffer, interest_count: (openOffer.interest_count ?? 0) + 1 });
          }}
        />
      )}
      {form && <OfferFormModal key={form.id || 'new'} start={form} defaultName={currentUser?.name || ''} onClose={() => setForm(null)} onSave={save} />}
      {report && <ReportModal isOpen onClose={() => setReport(null)} targetType="swap_offer" targetId={report.id} targetTitle={report.plant_name} />}

      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-24 z-[60] flex justify-center lg:bottom-8">
        {toast && (
          <p className="pointer-events-auto flex max-w-md items-center gap-3 rounded-2xl bg-forest-950 px-5 py-3.5 text-base font-semibold text-white shadow-xl dark:border dark:border-white/20">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-herbal-500" aria-hidden />
            <span className="min-w-0 break-words">{toast}</span>
          </p>
        )}
      </div>
    </div>
  );
};
