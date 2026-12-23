import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import type { SwapOffer } from '../../types/index.ts';
import type { SwapRequest, SwapRequestStatus } from './types.ts';
import { DEFAULT_SWAP_IMAGE, isOpenOffer } from '../../engines/swap/swapEngine.ts';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, FOCUS, MUTED, Section } from '../calendar/shared.tsx';
import { ModalShell } from '../garden/careUi.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { ageText, Badge, ContactBox, EmptyState, OfferCard, OfferImage, quantityText, STATUS_TONE, statusLabel, TypeBadge } from './shared.tsx';

interface Props {
  myOffers: SwapOffer[];
  requests: SwapRequest[];
  savedOffers: SwapOffer[];
  /** Tin đã lưu nhưng không còn trên bảng */
  goneCount: number;
  status: 'loading' | 'ready' | 'error';
  isMember: boolean;
  onRetry: () => void;
  onOpen: (offer: SwapOffer) => void;
  onCreate: () => void;
  onEdit: (offer: SwapOffer) => void;
  onShare: (offer: SwapOffer) => void;
  onSetOpen: (offer: SwapOffer, open: boolean) => Promise<void>;
  onRenew: (offer: SwapOffer) => Promise<void>;
  onDelete: (offer: SwapOffer) => Promise<void>;
  onStatus: (req: SwapRequest, status: SwapRequestStatus) => Promise<void>;
  onToggleSave: (id: string) => void;
  onQuarantine: (plantName: string, offerId: string) => void;
}

const LINK = `min-h-[44px] rounded-xl px-2 text-sm font-bold text-forest-900 underline underline-offset-4 dark:text-cream-100 disabled:opacity-50 ${FOCUS}`;

export const MySwapsTab: React.FC<Props> = (p) => {
  const [busy, setBusy] = useState('');
  const [confirm, setConfirm] = useState<{ title: string; text: string; action: string; run: () => Promise<void> } | null>(null);
  const run = async (key: string, fn: () => Promise<void>) => {
    setBusy(key);
    try {
      await fn();
    } finally {
      setBusy('');
    }
  };

  const active = (r: SwapRequest) => r.status === 'pending' || r.status === 'accepted';
  const received = p.requests.filter((r) => r.role === 'received' && active(r)).sort((a, b) => Number(b.status === 'pending') - Number(a.status === 'pending'));
  const sent = p.requests.filter((r) => r.role === 'sent' && active(r));
  const past = p.requests.filter((r) => !active(r));

  const card = (r: SwapRequest) => {
    const mine = r.role === 'received';
    const working = busy === r.id;
    const act = (status: SwapRequestStatus) => () => run(r.id, () => p.onStatus(r, status));
    return (
      <li key={r.id} className={`${CARD} flex flex-col gap-4 p-5`}>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="font-serif text-lg font-bold text-forest-950 dark:text-cream-50">{r.offer_plant_name}</h3>
            <p className={`text-sm ${MUTED}`}>
              {mine ? tx({ vi: `${r.requester_name} gửi cho bạn`, en: `From ${r.requester_name}`, zh: `来自 ${r.requester_name}` }) : tx({ vi: `Gửi tới ${r.offer_owner_name}`, en: `To ${r.offer_owner_name}`, zh: `发送给 ${r.offer_owner_name}` })}
              {' · '}
              {ageText(r.age_seconds)}
            </p>
          </div>
          <Badge tone={STATUS_TONE[r.status]}>{statusLabel(r.status)}</Badge>
        </div>
        <p className="whitespace-pre-line break-words text-base leading-relaxed text-forest-950 dark:text-cream-50">{r.message}</p>
        <p className={`text-sm ${MUTED}`}>
          {tx({ vi: `${r.quantity_requested} suất`, en: `Quantity: ${r.quantity_requested}`, zh: `${r.quantity_requested} 份` })}
          {' · '}
          {r.delivery_choice === 'postal_ship' ? tx({ vi: 'gửi bưu điện', en: 'by post', zh: '邮寄' }) : tx({ vi: 'gặp nhau', en: 'meet up', zh: '当面' })}
          {r.offered_in_return && ` · ${tx({ vi: 'đổi bằng', en: 'in return:', zh: '交换物：' })} ${r.offered_in_return}`}
        </p>
        {active(r) && <ContactBox title={tx({ vi: 'Liên hệ', en: 'Contact', zh: '联系方式' })} text={(mine ? r.requester_contact : r.offer_contact_note) || tx({ vi: 'Tin đã được gỡ.', en: 'The listing was removed.', zh: '信息已被移除。' })} />}
        {(active(r) || (!mine && r.status === 'completed')) && (
          <div className="mt-auto flex flex-wrap items-center gap-2">
            {mine && r.status === 'pending' && (
              <>
                <button type="button" disabled={working} onClick={act('accepted')} className={BTN_PRIMARY}>
                  {working && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                  {tx({ vi: 'Đồng ý trao', en: 'Accept', zh: '同意' })}
                </button>
                <button type="button" disabled={working} onClick={act('declined')} className={BTN_SECONDARY}>
                  {tx({ vi: 'Từ chối', en: 'Decline', zh: '婉拒' })}
                </button>
              </>
            )}
            {mine && r.status === 'accepted' && (
              <button type="button" disabled={working} onClick={act('completed')} className={BTN_PRIMARY}>
                {working && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                {tx({ vi: 'Đã trao cây xong', en: 'Handed over', zh: '已交接' })}
              </button>
            )}
            {!mine && r.status !== 'pending' && (
              <button type="button" onClick={() => p.onQuarantine(r.offer_plant_name, r.offer_id)} className={BTN_PRIMARY}>
                {tx({ vi: 'Nhận cây rồi, bắt đầu cách ly', en: 'Received, start quarantine', zh: '已收到，开始隔离' })}
              </button>
            )}
            {active(r) && (!mine || r.status === 'accepted') && (
              <button
                type="button"
                disabled={working}
                onClick={() =>
                  setConfirm({
                    title: tx({ vi: 'Hủy yêu cầu này?', en: 'Cancel this request?', zh: '取消此申请？' }),
                    text: mine
                      ? tx({ vi: 'Số suất đã giữ sẽ được trả lại cho tin. Hãy nhắn cho người kia biết.', en: 'The reserved quantity goes back to the listing. Please let the other person know.', zh: '已预留的份额将退回信息，请告知对方。' })
                      : tx({ vi: 'Chủ tin sẽ thấy yêu cầu đã hủy. Bạn có thể gửi lại sau.', en: 'The owner will see it as cancelled. You can send a new one later.', zh: '发布者会看到申请已取消，之后可重新申请。' }),
                    action: tx({ vi: 'Hủy yêu cầu', en: 'Cancel request', zh: '取消申请' }),
                    run: act('cancelled'),
                  })
                }
                className={LINK}
              >
                {tx({ vi: 'Hủy yêu cầu', en: 'Cancel request', zh: '取消申请' })}
              </button>
            )}
          </div>
        )}
      </li>
    );
  };

  const newPost = (
    <button type="button" onClick={p.onCreate} className={BTN_PRIMARY}>
      {tx({ vi: 'Đăng tin đầu tiên', en: 'Post your first listing', zh: '发布第一条信息' })}
    </button>
  );

  if (p.status === 'loading') return <div role="status" aria-label={tx({ vi: 'Đang tải', en: 'Loading', zh: '正在加载' })} className={`${CARD} h-64 motion-safe:animate-pulse`} />;
  if (p.status === 'error')
    return (
      <EmptyState title={tx({ vi: 'Chưa tải được tin của bạn', en: 'Your listings could not be loaded', zh: '无法加载您的信息' })} text={tx({ vi: 'Máy chủ hoặc mạng đang gặp trục trặc. Vui lòng thử lại.', en: 'The server or your connection has a problem. Please try again.', zh: '服务器或网络出现问题，请重试。' })}>
        <button type="button" onClick={p.onRetry} className={BTN_PRIMARY}>
          {tx({ vi: 'Tải lại', en: 'Try again', zh: '重试' })}
        </button>
      </EmptyState>
    );

  return (
    <div className="space-y-12">
      {!p.isMember && (p.myOffers.length > 0 || p.requests.length > 0) && (
        <p className="rounded-2xl bg-herbal-50 px-4 py-3 text-base text-forest-950 dark:bg-herbal-500/10 dark:text-cream-50">
          {tx({
            vi: 'Bạn chưa đăng nhập nên quyền sửa tin nằm trong trình duyệt này. Xóa dữ liệu trình duyệt sẽ mất quyền đó.',
            en: 'You are not signed in, so the right to edit your listings lives in this browser. Clearing its data removes it.',
            zh: '您尚未登录，编辑权限保存在此浏览器中，清除浏览器数据后将失去权限。',
          })}
        </p>
      )}

      {received.length > 0 && (
        <Section id="yeu-cau-nhan" title={tx({ vi: 'Người muốn nhận cây của bạn', en: 'People who want your plants', zh: '想要您植物的人' })}>
          <ul className="grid gap-5 lg:grid-cols-2">{received.map(card)}</ul>
        </Section>
      )}
      {sent.length > 0 && (
        <Section id="yeu-cau-gui" title={tx({ vi: 'Yêu cầu bạn đã gửi', en: 'Requests you sent', zh: '您发送的申请' })}>
          <ul className="grid gap-5 lg:grid-cols-2">{sent.map(card)}</ul>
        </Section>
      )}

      <Section id="tin-da-dang" title={tx({ vi: 'Tin bạn đã đăng', en: 'Your listings', zh: '您发布的信息' })}>
        {p.myOffers.length === 0 ? (
          <EmptyState title={tx({ vi: 'Bạn chưa đăng tin nào', en: 'You have no listings yet', zh: '您还没有发布信息' })} text={tx({ vi: 'Một nhánh húng dư hay vài hạt mướp cũng có người cần.', en: 'A spare sprig of basil or a few loofah seeds can be just what someone needs.', zh: '一枝多余的罗勒或几粒丝瓜籽，也许正是别人需要的。' })}>
            {newPost}
          </EmptyState>
        ) : (
          <ul className="space-y-4">
            {p.myOffers.map((o) => {
              const open = isOpenOffer(o);
              const old = (o.age_seconds ?? 0) >= 14 * 86400;
              const working = busy === o.id;
              return (
                <li key={o.id} className={`${CARD} flex flex-col gap-4 p-4 sm:flex-row sm:items-center`}>
                  <OfferImage offer={o} className={`w-full shrink-0 rounded-2xl sm:h-24 sm:w-24 ${o.image_url && o.image_url !== DEFAULT_SWAP_IMAGE ? 'h-36' : 'max-sm:hidden'}`} />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <TypeBadge type={o.offer_type} />
                      {o.status === 'pending' && <Badge tone={STATUS_TONE.pending}>{tx({ vi: 'Chờ quản trị viên xem', en: 'Waiting for review', zh: '等待审核' })}</Badge>}
                      {o.is_expired && <Badge tone={STATUS_TONE.declined}>{tx({ vi: 'Đã ẩn vì quá 90 ngày', en: 'Hidden after 90 days', zh: '超过 90 天已隐藏' })}</Badge>}
                    </div>
                    <h3 className="font-serif text-lg font-bold text-forest-950 dark:text-cream-50">
                      <button type="button" onClick={() => p.onOpen(o)} className={`rounded text-left hover:underline ${FOCUS}`}>
                        {o.plant_name}
                      </button>
                    </h3>
                    <p className={`text-sm ${MUTED}`}>
                      {[quantityText(o), tx({ vi: `${o.interest_count ?? 0} lượt hỏi`, en: `${o.interest_count ?? 0} requests`, zh: `${o.interest_count ?? 0} 次申请` }), ageText(o.age_seconds)].join(' · ')}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2">
                    {old && open && (
                      <button type="button" disabled={working} onClick={() => run(o.id, () => p.onRenew(o))} className={BTN_SECONDARY}>
                        {tx({ vi: 'Cây vẫn còn', en: 'Still available', zh: '仍然可用' })}
                      </button>
                    )}
                    <button type="button" onClick={() => p.onEdit(o)} className={LINK}>
                      {tx({ vi: 'Sửa', en: 'Edit', zh: '编辑' })}
                    </button>
                    <button type="button" disabled={working} onClick={() => run(o.id, () => p.onSetOpen(o, !open))} className={LINK}>
                      {open ? tx({ vi: 'Báo hết', en: 'Mark as gone', zh: '标记为已无' }) : tx({ vi: 'Mở lại', en: 'Reopen', zh: '重新开放' })}
                    </button>
                    {o.status === 'visible' && (
                      <button type="button" onClick={() => p.onShare(o)} className={LINK}>
                        {tx({ vi: 'Chia sẻ', en: 'Share', zh: '分享' })}
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={working}
                      onClick={() =>
                        setConfirm({
                          title: tx({ vi: `Gỡ tin "${o.plant_name}"?`, en: `Remove "${o.plant_name}"?`, zh: `移除“${o.plant_name}”？` }),
                          text: tx({ vi: 'Tin biến mất khỏi bảng và các yêu cầu đang chờ sẽ bị từ chối. Bạn không tự khôi phục được.', en: 'It leaves the board and waiting requests are declined. You cannot bring it back yourself.', zh: '信息将从信息板消失，待回复的申请会被婉拒，且无法自行恢复。' }),
                          action: tx({ vi: 'Gỡ tin', en: 'Remove', zh: '移除' }),
                          run: () => run(o.id, () => p.onDelete(o)),
                        })
                      }
                      className={`${LINK} text-terracotta-700 dark:text-terracotta-500`}
                    >
                      {tx({ vi: 'Gỡ', en: 'Remove', zh: '移除' })}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Section>

      {(p.savedOffers.length > 0 || p.goneCount > 0) && (
        <Section id="tin-da-luu" title={tx({ vi: 'Tin đã lưu', en: 'Saved listings', zh: '收藏的信息' })}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {p.savedOffers.map((o) => (
              <OfferCard key={o.id} offer={o} saved onOpen={() => p.onOpen(o)} onToggleSave={() => p.onToggleSave(o.id)} />
            ))}
          </div>
          {p.goneCount > 0 && <p className={`text-base ${MUTED}`}>{tx({ vi: `${p.goneCount} tin bạn lưu không còn trên bảng.`, en: `${p.goneCount} of your saved listings are no longer on the board.`, zh: `${p.goneCount} 条收藏的信息已不在信息板上。` })}</p>}
        </Section>
      )}

      {past.length > 0 && (
        <details className="group">
          <summary className={`w-fit cursor-pointer rounded-xl py-2 font-serif text-xl font-bold text-forest-950 dark:text-cream-50 ${FOCUS}`}>
            {tx({ vi: `Đã xong hoặc đã hủy (${past.length})`, en: `Finished or cancelled (${past.length})`, zh: `已完成或已取消（${past.length}）` })}
          </summary>
          <ul className="mt-4 grid gap-5 lg:grid-cols-2">{past.map(card)}</ul>
        </details>
      )}

      {confirm && (
        <ModalShell title={confirm.title} label={confirm.title} onClose={() => setConfirm(null)}>
          <p className="text-base leading-relaxed text-forest-950 dark:text-cream-50">{confirm.text}</p>
          <div className="mt-5 flex flex-wrap justify-end gap-3">
            <button type="button" onClick={() => setConfirm(null)} className={BTN_SECONDARY}>
              {tx({ vi: 'Giữ lại', en: 'Keep it', zh: '保留' })}
            </button>
            <button
              type="button"
              onClick={() => {
                const { run: go } = confirm;
                setConfirm(null);
                void go();
              }}
              className={`${BTN_PRIMARY} bg-terracotta-700 hover:bg-terracotta-600 dark:bg-terracotta-700 dark:hover:bg-terracotta-600`}
            >
              {confirm.action}
            </button>
          </div>
        </ModalShell>
      )}
    </div>
  );
};
