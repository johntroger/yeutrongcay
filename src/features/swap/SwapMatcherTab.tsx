import React, { useId, useMemo, useState } from 'react';
import { Plus, X } from 'lucide-react';
import type { SwapOffer } from '../../types/index.ts';
import type { SwapMatchResult } from './types.ts';
import { computeSwapMatches, isOpenOffer, matchesForOffer, offersForWish } from '../../engines/swap/swapEngine.ts';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, FOCUS, L, MUTED, Section } from '../calendar/shared.tsx';
import { INPUT } from '../garden/careUi.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { EmptyState, OfferCard, placeText, TypeBadge } from './shared.tsx';

interface Props {
  offers: SwapOffer[];
  myOffers: SwapOffer[];
  wishes: string[];
  onWishes: (wishes: string[]) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpen: (offer: SwapOffer) => void;
  onCreate: (start?: Partial<SwapOffer>) => void;
}

const reasonsText = (m: SwapMatchResult): string => m.reasons.map(L).join(' · ');

export const SwapMatcherTab: React.FC<Props> = ({ offers, myOffers, wishes, onWishes, savedIds, onToggleSave, onOpen, onCreate }) => {
  const [text, setText] = useState('');
  const id = useId();
  const others = useMemo(() => offers.filter((o) => !o.is_mine), [offers]);
  const byWish = useMemo(() => wishes.map((w) => ({ wish: w, found: offersForWish(w, others) })), [wishes, others]);
  const byOffer = useMemo(() => myOffers.filter((o) => isOpenOffer(o) && !o.is_expired).map((offer) => ({ offer, found: matchesForOffer(offer, others) })), [myOffers, others]);
  const pairs = useMemo(() => computeSwapMatches(others), [others]);

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const names = text.split(',').map((x) => x.trim()).filter((x) => x && !wishes.some((w) => w.toLowerCase() === x.toLowerCase()));
    if (names.length) onWishes([...wishes, ...names].slice(0, 30));
    setText('');
  };
  const grid = 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';

  return (
    <div className="space-y-12">
      <Section id="cay-dang-tim" title={tx({ vi: 'Cây tôi đang tìm', en: 'Plants I am looking for', zh: '我想找的植物' })} intro={tx({ vi: 'Danh sách này lưu trên máy bạn, người khác không thấy.', en: 'This list stays on your device. Nobody else sees it.', zh: '此清单保存在您的设备上，他人看不到。' })}>
        <form onSubmit={add} className="flex max-w-2xl flex-col gap-3 sm:flex-row">
          <label htmlFor={`${id}-wish`} className="sr-only">
            {tx({ vi: 'Tên cây', en: 'Plant name', zh: '植物名称' })}
          </label>
          <input id={`${id}-wish`} value={text} maxLength={120} onChange={(e) => setText(e.target.value)} placeholder={tx({ vi: 'Húng chanh, hoa giấy...', en: 'Indian borage, bougainvillea...', zh: '到手香、三角梅……' })} className={INPUT} />
          <button type="submit" className={`${BTN_PRIMARY} shrink-0`}>
            <Plus className="h-4 w-4" aria-hidden />
            {tx({ vi: 'Thêm cây', en: 'Add plant', zh: '添加' })}
          </button>
        </form>
        {byWish.map(({ wish, found }) => (
          <div key={wish} className="space-y-4 border-t border-forest-100 pt-5 dark:border-white/10">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h3 className="font-serif text-lg font-bold text-forest-950 dark:text-cream-50">{wish}</h3>
              <span className={`text-base ${MUTED}`}>
                {found.length ? tx({ vi: `${found.length} tin đang có`, en: `${found.length} available`, zh: `${found.length} 条可选` }) : tx({ vi: 'chưa ai đăng', en: 'nobody has posted it yet', zh: '暂无人发布' })}
              </span>
              <div className="ml-auto flex items-center">
                {!found.length && (
                  <button type="button" onClick={() => onCreate({ offer_type: 'seek', plant_name: wish })} className={BTN_SECONDARY}>
                    {tx({ vi: 'Đăng tin cần tìm', en: 'Post a wanted listing', zh: '发布求购' })}
                  </button>
                )}
                <button type="button" onClick={() => onWishes(wishes.filter((w) => w !== wish))} aria-label={tx({ vi: `Bỏ ${wish}`, en: `Remove ${wish}`, zh: `移除 ${wish}` })} className={`grid h-11 w-11 place-items-center rounded-xl text-forest-900 hover:bg-forest-50 dark:text-cream-100 dark:hover:bg-white/10 ${FOCUS}`}>
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </div>
            </div>
            {found.length > 0 && (
              <div className={grid}>
                {found.map((o) => (
                  <OfferCard key={o.id} offer={o} saved={savedIds.includes(o.id)} onOpen={() => onOpen(o)} onToggleSave={() => onToggleSave(o.id)} />
                ))}
              </div>
            )}
          </div>
        ))}
      </Section>

      {byOffer.length > 0 && (
        <Section id="hop-voi-tin-cua-toi" title={tx({ vi: 'Hợp với tin tôi đã đăng', en: 'Matches for my listings', zh: '与我的信息匹配' })}>
          {byOffer.map(({ offer, found }) => (
            <div key={offer.id} className="space-y-4 border-t border-forest-100 pt-5 dark:border-white/10">
              <div className="flex flex-wrap items-center gap-3">
                <TypeBadge type={offer.offer_type} />
                <h3 className="font-serif text-lg font-bold text-forest-950 dark:text-cream-50">{offer.plant_name}</h3>
                {!found.length && <span className={`text-base ${MUTED}`}>{tx({ vi: 'chưa có tin nào hợp', en: 'no match yet', zh: '暂无匹配' })}</span>}
              </div>
              {found.length > 0 && (
                <div className={grid}>
                  {found.map((m) => (
                    <OfferCard key={m.id} offer={m.other} saved={savedIds.includes(m.other.id)} onOpen={() => onOpen(m.other)} onToggleSave={() => onToggleSave(m.other.id)} note={<p className="text-sm font-bold text-herbal-700 dark:text-herbal-500">{reasonsText(m)}</p>} />
                  ))}
                </div>
              )}
            </div>
          ))}
        </Section>
      )}

      {pairs.length > 0 && (
        <Section id="cap-tin-hop-nhau" title={tx({ vi: 'Những tin hợp nhau trên bảng', en: 'Listings that fit together', zh: '互相匹配的信息' })} intro={tx({ vi: 'Biết chủ của một trong hai tin? Hãy báo cho họ.', en: 'Know someone behind one of these? Let them know.', zh: '认识其中一方？不妨告诉他们。' })}>
          <ul className="grid gap-5 lg:grid-cols-2">
            {pairs.map((m) => (
              <li key={m.id} className={`${CARD} space-y-3 p-5`}>
                <p className="text-sm font-bold text-herbal-700 dark:text-herbal-500">{reasonsText(m)}</p>
                {[m.offer, m.other].map((o) => (
                  <button key={o.id} type="button" onClick={() => onOpen(o)} className={`flex w-full items-start gap-3 rounded-2xl bg-forest-50 p-3 text-left hover:bg-forest-100 dark:bg-white/5 dark:hover:bg-white/10 ${FOCUS}`}>
                    <TypeBadge type={o.offer_type} />
                    <span className="min-w-0">
                      <span className="block font-bold text-forest-950 dark:text-cream-50">{o.plant_name}</span>
                      <span className={`block text-sm ${MUTED}`}>{placeText(o)}</span>
                    </span>
                  </button>
                ))}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {!wishes.length && !byOffer.length && !pairs.length && (
        <EmptyState
          title={tx({ vi: 'Chưa có gì để gợi ý', en: 'Nothing to suggest yet', zh: '暂无推荐' })}
          text={tx({ vi: 'Thêm tên cây bạn đang tìm ở trên, hoặc đăng một tin. Càng nhiều tin thì càng dễ gặp người hợp.', en: 'Add a plant you are looking for above, or post a listing. The more listings there are, the easier it is to find a match.', zh: '在上方添加想找的植物，或发布一条信息。信息越多，越容易找到合适的人。' })}
        />
      )}
    </div>
  );
};
