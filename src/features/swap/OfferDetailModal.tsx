import React, { useEffect, useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Flag, Loader2, Share2 } from 'lucide-react';
import type { SwapOffer } from '../../types/index.ts';
import type { SwapRequest } from './types.ts';
import { getPlantDetailPath } from '../../config/ecosystemRegistry.ts';
import { DEFAULT_SWAP_IMAGE, isOpenOffer, normalizeItemFormat } from '../../engines/swap/swapEngine.ts';
import { getSwapProfile, saveSwapProfile } from '../../services/swapStoreService.ts';
import type { SwapRequestInput } from '../../services/swapApi.ts';
import { BTN_PRIMARY, BTN_SECONDARY, FOCUS, MUTED } from '../calendar/shared.tsx';
import { INPUT, LABEL, ModalShell } from '../garden/careUi.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { ageText, Badge, ContactBox, deliveryLabel, formatLabel, OfferImage, placeText, quantityText, STATUS_TONE, statusLabel, TypeBadge } from './shared.tsx';
import { SWAP_TAB_PATHS } from './SwapHeader.tsx';

interface Props {
  offer: SwapOffer;
  request?: SwapRequest;
  saved: boolean;
  defaultName: string;
  onClose: () => void;
  onToggleSave: () => void;
  onShare: () => void;
  onReport: () => void;
  onEdit: () => void;
  onSend: (input: SwapRequestInput) => Promise<void>;
}

export const OfferDetailModal: React.FC<Props> = ({ offer, request, saved, defaultName, onClose, onToggleSave, onShare, onReport, onEdit, onSend }) => {
  const seek = offer.offer_type === 'seek';
  const open = isOpenOffer(offer);
  const chip = `inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3 text-sm font-bold text-forest-900 hover:bg-forest-50 dark:text-cream-100 dark:hover:bg-white/10 ${FOCUS}`;
  const facts: [string, React.ReactNode][] = [
    [tx({ vi: 'Nơi trao cây', en: 'Place', zh: '交接地点' }), placeText(offer)],
    [tx({ vi: 'Dạng giống', en: 'Form', zh: '形态' }), `${formatLabel(normalizeItemFormat(offer.item_type, offer.item_format))} · ${quantityText(offer)}`],
    [tx({ vi: 'Cách trao', en: 'Handover', zh: '交接方式' }), deliveryLabel(offer.delivery_method)],
    ...(offer.wanted_in_return ? [[seek ? tx({ vi: 'Có thể đổi', en: 'Can offer', zh: '可提供' }) : tx({ vi: 'Muốn nhận', en: 'Wants', zh: '希望换取' }), offer.wanted_in_return] as [string, string]] : []),
    [tx({ vi: 'Người đăng', en: 'Posted by', zh: '发布者' }), [offer.user_name, ageText(offer.age_seconds)].filter(Boolean).join(' · ')],
  ];

  return (
    <ModalShell title={offer.plant_name} label={offer.plant_name} onClose={onClose} wide>
      <div className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-[16rem_1fr]">
          <OfferImage offer={offer} className={`h-56 w-full rounded-2xl sm:h-64 ${offer.image_url && offer.image_url !== DEFAULT_SWAP_IMAGE ? '' : 'max-sm:hidden'}`} />
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <TypeBadge type={offer.offer_type} />
              {offer.is_expired && <Badge tone="bg-gray-100 text-gray-800 dark:bg-white/10 dark:text-gray-300">{tx({ vi: 'Tin đã quá 90 ngày', en: 'Over 90 days old', zh: '已超过 90 天' })}</Badge>}
            </div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-base">
              {facts.map(([k, v]) => (
                <React.Fragment key={k}>
                  <dt className={MUTED}>{k}</dt>
                  <dd className="min-w-0 break-words font-semibold text-forest-950 dark:text-cream-50">{v}</dd>
                </React.Fragment>
              ))}
            </dl>
          </div>
        </div>

        {offer.scientific_name && <p className={`text-base italic ${MUTED}`}>{offer.scientific_name}</p>}
        <p className="whitespace-pre-line break-words text-base leading-relaxed text-forest-950 dark:text-cream-50">{offer.description}</p>

        <div className="-ml-3 flex flex-wrap gap-x-1">
          {offer.linked_plant_slug && (
            <Link to={getPlantDetailPath(offer.linked_plant_category, offer.linked_plant_slug)} className={`${chip} underline underline-offset-4`}>
              {tx({ vi: 'Xem cách trồng cây này', en: 'How to grow this plant', zh: '查看种植方法' })}
            </Link>
          )}
          <button type="button" onClick={onToggleSave} aria-pressed={saved} className={chip}>
            <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} aria-hidden />
            {saved ? tx({ vi: 'Đã lưu', en: 'Saved', zh: '已收藏' }) : tx({ vi: 'Lưu tin', en: 'Save', zh: '收藏' })}
          </button>
          <button type="button" onClick={onShare} className={chip}>
            <Share2 className="h-4 w-4" aria-hidden />
            {tx({ vi: 'Chia sẻ', en: 'Share', zh: '分享' })}
          </button>
          {!offer.is_mine && (
            <button type="button" onClick={onReport} className={chip}>
              <Flag className="h-4 w-4" aria-hidden />
              {tx({ vi: 'Báo tin xấu', en: 'Report', zh: '举报' })}
            </button>
          )}
        </div>

        <div className="border-t border-forest-100 pt-6 dark:border-white/10">
          {offer.is_mine ? (
            <div className="flex flex-wrap items-center gap-3">
              <p className="mr-auto text-base font-semibold text-forest-950 dark:text-cream-50">{tx({ vi: 'Đây là tin của bạn.', en: 'This is your listing.', zh: '这是您的信息。' })}</p>
              <button type="button" onClick={onEdit} className={BTN_SECONDARY}>
                {tx({ vi: 'Sửa tin', en: 'Edit', zh: '编辑' })}
              </button>
              <Link to={SWAP_TAB_PATHS.my_swaps} className={BTN_PRIMARY}>
                {tx({ vi: 'Xem yêu cầu nhận được', en: 'See requests', zh: '查看收到的申请' })}
              </Link>
            </div>
          ) : request ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-serif text-xl font-bold text-forest-950 dark:text-cream-50">{tx({ vi: 'Bạn đã gửi yêu cầu', en: 'You sent a request', zh: '您已发送申请' })}</h3>
                <Badge tone={STATUS_TONE[request.status]}>{statusLabel(request.status)}</Badge>
              </div>
              <ContactBox title={tx({ vi: 'Liên hệ của chủ tin', en: 'Contact for the owner', zh: '发布者的联系方式' })} text={request.offer_contact_note || ''} />
              <p className={`text-base leading-relaxed ${MUTED}`}>
                {tx({
                  vi: 'Hãy nhắn trực tiếp để hẹn ngày. Lần đầu gặp nên chọn nơi đông người và không chuyển tiền trước.',
                  en: 'Message them directly to arrange a day. For a first meeting pick a public place, and never send money in advance.',
                  zh: '请直接联系约定时间。首次见面请选择公共场所，切勿提前转账。',
                })}
              </p>
              <Link to={SWAP_TAB_PATHS.my_swaps} className={BTN_SECONDARY}>
                {tx({ vi: 'Theo dõi trong Tin của tôi', en: 'Follow it in My swaps', zh: '在“我的交换”中跟进' })}
              </Link>
            </div>
          ) : !open || offer.is_expired ? (
            <p className="text-base text-forest-950 dark:text-cream-50">
              {open
                ? tx({ vi: 'Tin này đã quá 90 ngày mà chủ tin chưa xác nhận cây còn, nên tạm không nhận yêu cầu.', en: 'The owner has not confirmed this listing for over 90 days, so it is not taking requests.', zh: '发布者超过 90 天未确认该信息，暂不接受申请。' })
                : tx({ vi: 'Tin này đã hết suất.', en: 'There are none left.', zh: '该信息已无剩余份额。' })}
            </p>
          ) : (
            <RequestForm offer={offer} seek={seek} defaultName={defaultName} onSend={onSend} />
          )}
        </div>
      </div>
    </ModalShell>
  );
};

const RequestForm: React.FC<{ offer: SwapOffer; seek: boolean; defaultName: string; onSend: Props['onSend'] }> = ({ offer, seek, defaultName, onSend }) => {
  const id = useId();
  const [profile] = useState(getSwapProfile);
  const [name, setName] = useState(profile.name || defaultName);
  const [contact, setContact] = useState(profile.contact);
  const [qty, setQty] = useState(1);
  const [delivery, setDelivery] = useState<'meetup' | 'postal_ship'>(offer.delivery_method === 'postal_ship' ? 'postal_ship' : 'meetup');
  const [inReturn, setInReturn] = useState('');
  const [message, setMessage] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [missing, setMissing] = useState<string[]>([]);
  const [sending, setSending] = useState(false);
  const max = Math.min(20, offer.quantity_available ?? 1);
  useEffect(() => setQty((q) => Math.min(q, max)), [max]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const empty = [!contact.trim() && 'contact', !message.trim() && 'message'].filter(Boolean) as string[];
    setMissing(empty);
    if (empty.length) return document.getElementById(`${id}-${empty[0]}`)?.focus();
    setSending(true);
    setError('');
    try {
      await onSend({ offer_id: offer.id, requester_name: name.trim(), requester_contact: contact.trim(), offered_in_return: inReturn.trim(), quantity_requested: qty, delivery_choice: delivery, message: message.trim() });
      if (remember) saveSwapProfile({ name: name.trim(), contact: contact.trim() });
    } catch (err) {
      setError((err as Error).message);
      setSending(false);
    }
  };
  const need = (key: string) =>
    missing.includes(key) && (
      <p id={`${id}-${key}-err`} className="mt-1.5 text-sm font-semibold text-terracotta-700 dark:text-terracotta-500">
        {tx({ vi: 'Vui lòng điền ô này.', en: 'Please fill this in.', zh: '请填写此项。' })}
      </p>
    );

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div>
        <h3 className="font-serif text-xl font-bold text-forest-950 dark:text-cream-50">
          {seek ? tx({ vi: 'Tôi có cây này', en: 'I have this plant', zh: '我有这种植物' }) : offer.offer_type === 'exchange' ? tx({ vi: 'Đề nghị đổi cây', en: 'Offer a swap', zh: '提出交换' }) : tx({ vi: 'Xin nhận cây', en: 'Ask for this plant', zh: '申请领取' })}
        </h3>
        <p className={`mt-1 text-base ${MUTED}`}>{tx({ vi: 'Gửi xong, hai bên thấy liên hệ của nhau để tự hẹn.', en: 'After you send this, you both see each other’s contact and can arrange the rest.', zh: '发送后双方可看到彼此的联系方式，自行约定。' })}</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={LABEL}>{tx({ vi: 'Tên của bạn', en: 'Your name', zh: '您的称呼' })}</label>
          <input id={`${id}-name`} value={name} maxLength={80} autoComplete="nickname" onChange={(e) => setName(e.target.value)} className={INPUT} />
        </div>
        <div>
          <label htmlFor={`${id}-contact`} className={LABEL}>{tx({ vi: 'Zalo, điện thoại hoặc email', en: 'Zalo, phone or email', zh: 'Zalo、电话或邮箱' })}</label>
          <input id={`${id}-contact`} value={contact} maxLength={200} aria-invalid={missing.includes('contact') || undefined} aria-describedby={missing.includes('contact') ? `${id}-contact-err` : undefined} onChange={(e) => setContact(e.target.value)} className={INPUT} />
          {need('contact')}
        </div>
        {max > 1 && (
          <div>
            <label htmlFor={`${id}-qty`} className={LABEL}>{seek ? tx({ vi: 'Bạn có mấy suất', en: 'How many you can give', zh: '可提供几份' }) : tx({ vi: 'Xin mấy suất', en: 'How many you would like', zh: '想要几份' })}</label>
            <select id={`${id}-qty`} value={qty} onChange={(e) => setQty(Number(e.target.value))} className={INPUT}>
              {Array.from({ length: max }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
            </select>
          </div>
        )}
        {offer.delivery_method === 'both' && (
          <div>
            <label htmlFor={`${id}-delivery`} className={LABEL}>{tx({ vi: 'Cách trao cây', en: 'Handover', zh: '交接方式' })}</label>
            <select id={`${id}-delivery`} value={delivery} onChange={(e) => setDelivery(e.target.value as 'meetup' | 'postal_ship')} className={INPUT}>
              <option value="meetup">{tx({ vi: 'Gặp nhau', en: 'Meet up', zh: '当面' })}</option>
              <option value="postal_ship">{tx({ vi: 'Gửi bưu điện', en: 'By post', zh: '邮寄' })}</option>
            </select>
          </div>
        )}
      </div>
      {offer.offer_type === 'exchange' && (
        <div>
          <label htmlFor={`${id}-return`} className={LABEL}>{tx({ vi: 'Bạn có cây gì để đổi', en: 'What you can swap', zh: '您可以用什么交换' })}</label>
          <input id={`${id}-return`} value={inReturn} maxLength={200} onChange={(e) => setInReturn(e.target.value)} className={INPUT} />
        </div>
      )}
      <div>
        <label htmlFor={`${id}-message`} className={LABEL}>{tx({ vi: 'Lời nhắn', en: 'Message', zh: '留言' })}</label>
        <textarea
          id={`${id}-message`}
          rows={3}
          maxLength={1000}
          value={message}
          aria-invalid={missing.includes('message') || undefined}
          aria-describedby={missing.includes('message') ? `${id}-message-err` : undefined}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={tx({ vi: 'Mình ở đâu, tiện nhận cây lúc nào', en: 'Where you are and when you could meet', zh: '您在哪里，什么时间方便' })}
          className={`${INPUT} py-3`}
        />
        {need('message')}
      </div>
      <label className="flex min-h-[44px] items-center gap-3 text-base text-forest-950 dark:text-cream-50">
        <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-5 w-5 accent-forest-900 dark:accent-herbal-600" />
        {tx({ vi: 'Nhớ tên và liên hệ trên máy này', en: 'Remember my name and contact on this device', zh: '在此设备上记住称呼和联系方式' })}
      </label>
      {error && <p role="alert" className="rounded-2xl bg-terracotta-50 p-4 text-base font-semibold text-terracotta-700 dark:bg-terracotta-700/30 dark:text-cream-50">{error}</p>}
      <button type="submit" disabled={sending} className={`${BTN_PRIMARY} w-full px-6 disabled:opacity-60 sm:w-auto`}>
        {sending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
        {tx({ vi: 'Gửi yêu cầu', en: 'Send request', zh: '发送申请' })}
      </button>
    </form>
  );
};
