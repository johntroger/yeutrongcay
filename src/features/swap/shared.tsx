import React, { useState } from 'react';
import { ArrowLeftRight, Bookmark, Check, Gift, Leaf, MapPin, Search, type LucideIcon } from 'lucide-react';
import type { SwapOffer, SwapOfferType } from '../../types/index.ts';
import type { SwapDeliveryMethod, SwapItemFormat, SwapPlantCategory, SwapRequestStatus } from './types.ts';
import { DEFAULT_SWAP_IMAGE, isOpenOffer, normalizeItemFormat, offerProvince } from '../../engines/swap/swapEngine.ts';
import type { Province } from '../../data/provinces.ts';
import { tx } from '../../utils/localeUtils.ts';
import { CARD, FOCUS, MUTED } from '../calendar/shared.tsx';

export const TYPE_UI: Record<SwapOfferType, { icon: LucideIcon; badge: string; pin: string; label: () => string }> = {
  giveaway: {
    icon: Gift,
    badge: 'bg-herbal-100 text-forest-900 dark:bg-herbal-700 dark:text-white',
    pin: '#15803d',
    label: () => tx({ vi: 'Tặng', en: 'Free', zh: '赠送' }),
  },
  exchange: {
    icon: ArrowLeftRight,
    badge: 'bg-sky-100 text-sky-900 dark:bg-sky-800 dark:text-white',
    pin: '#0369a1',
    label: () => tx({ vi: 'Đổi cây', en: 'Swap', zh: '交换' }),
  },
  seek: {
    icon: Search,
    badge: 'bg-amber-100 text-amber-900 dark:bg-amber-800 dark:text-white',
    pin: '#b45309',
    label: () => tx({ vi: 'Cần tìm', en: 'Wanted', zh: '求购' }),
  },
};

export const FORMATS: SwapItemFormat[] = ['cutting', 'seedling', 'seed', 'bulb', 'potted'];
export const formatLabel = (f: SwapItemFormat): string =>
  ({
    cutting: tx({ vi: 'Cành giâm', en: 'Cuttings', zh: '插条' }),
    seedling: tx({ vi: 'Cây con', en: 'Seedlings', zh: '幼苗' }),
    seed: tx({ vi: 'Hạt giống', en: 'Seeds', zh: '种子' }),
    bulb: tx({ vi: 'Củ, thân rễ', en: 'Bulbs or rhizomes', zh: '球茎、根茎' }),
    potted: tx({ vi: 'Cây trong chậu', en: 'Potted plant', zh: '盆栽' }),
  })[f];

export const CATEGORIES: SwapPlantCategory[] = ['herb', 'vegetable', 'fruit', 'ornamental', 'rare', 'seed'];
export const categoryLabel = (c: SwapPlantCategory): string =>
  ({
    herb: tx({ vi: 'Rau thơm, cây thuốc', en: 'Herbs and medicinal plants', zh: '香草与药用植物' }),
    vegetable: tx({ vi: 'Rau, củ', en: 'Vegetables', zh: '蔬菜' }),
    fruit: tx({ vi: 'Cây ăn quả', en: 'Fruit', zh: '果树' }),
    ornamental: tx({ vi: 'Hoa, cây cảnh', en: 'Flowers and ornamentals', zh: '花卉与观赏植物' }),
    seed: tx({ vi: 'Hạt nhiều loại', en: 'Mixed seeds', zh: '混合种子' }),
    rare: tx({ vi: 'Giống bản địa, ít gặp', en: 'Local or uncommon varieties', zh: '本地或少见品种' }),
  })[c];

export const deliveryLabel = (d: SwapDeliveryMethod | undefined): string =>
  d === 'both'
    ? tx({ vi: 'Gặp nhau hoặc gửi bưu điện', en: 'Meet up or post', zh: '当面或邮寄' })
    : d === 'postal_ship'
    ? tx({ vi: 'Gửi bưu điện', en: 'By post', zh: '邮寄' })
    : tx({ vi: 'Gặp nhau trao cây', en: 'Meet up', zh: '当面交接' });

export const statusLabel = (s: SwapRequestStatus): string =>
  ({
    pending: tx({ vi: 'Chờ trả lời', en: 'Waiting for a reply', zh: '等待回复' }),
    accepted: tx({ vi: 'Đã đồng ý', en: 'Accepted', zh: '已同意' }),
    completed: tx({ vi: 'Đã trao cây', en: 'Done', zh: '已完成' }),
    declined: tx({ vi: 'Đã từ chối', en: 'Declined', zh: '已婉拒' }),
    cancelled: tx({ vi: 'Đã hủy', en: 'Cancelled', zh: '已取消' }),
  })[s];

export const STATUS_TONE: Record<SwapRequestStatus, string> = {
  pending: 'bg-amber-100 text-amber-900 dark:bg-amber-800 dark:text-white',
  accepted: 'bg-herbal-100 text-forest-900 dark:bg-herbal-700 dark:text-white',
  completed: 'bg-forest-50 text-forest-900 dark:bg-white/10 dark:text-cream-50',
  declined: 'bg-gray-100 text-gray-800 dark:bg-white/10 dark:text-gray-300',
  cancelled: 'bg-gray-100 text-gray-800 dark:bg-white/10 dark:text-gray-300',
};

export const provinceName = (p: Province): string => tx({ vi: p.vi, en: p.en, zh: p.zh });

/** Tiếng Việt giữ nguyên chữ người đăng ghi. EN và ZH hiện tên tỉnh đã dịch, kèm phần quận huyện nếu có */
export function placeText(offer: SwapOffer): string {
  const p = offerProvince(offer);
  if (!p) return offer.location_name;
  const area = areaOf(offer.location_name);
  return tx({ vi: offer.location_name, en: area ? `${area}, ${p.en}` : p.en, zh: area ? `${p.zh}，${area}` : p.zh });
}

/** "Lâm Đồng - Đà Lạt" thành "Đà Lạt" */
export const areaOf = (location: string): string => (location.includes(' - ') ? location.slice(location.indexOf(' - ') + 3).trim() : '');

export function ageText(seconds: number | undefined): string {
  if (seconds === undefined) return '';
  const days = Math.floor(seconds / 86400);
  if (seconds < 3600) return tx({ vi: 'Vừa xong', en: 'Just now', zh: '刚刚' });
  if (days < 1) {
    const h = Math.floor(seconds / 3600);
    return tx({ vi: `${h} giờ trước`, en: `${h} h ago`, zh: `${h} 小时前` });
  }
  if (days < 30) return tx({ vi: `${days} ngày trước`, en: days === 1 ? '1 day ago' : `${days} days ago`, zh: `${days} 天前` });
  const m = Math.floor(days / 30);
  return tx({ vi: `${m} tháng trước`, en: m === 1 ? '1 month ago' : `${m} months ago`, zh: `${m} 个月前` });
}

export const quantityText = (o: SwapOffer): string => {
  if (!isOpenOffer(o)) return tx({ vi: 'Đã hết', en: 'None left', zh: '已无剩余' });
  const n = o.quantity_available ?? 1;
  return o.offer_type === 'seek'
    ? tx({ vi: `Cần ${n} suất`, en: `Needs ${n}`, zh: `需要 ${n} 份` })
    : tx({ vi: `Còn ${n} suất`, en: `${n} left`, zh: `剩 ${n} 份` });
};

export const Badge: React.FC<{ tone: string; children: React.ReactNode }> = ({ tone, children }) => (
  <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${tone}`}>{children}</span>
);

export const TypeBadge: React.FC<{ type: SwapOfferType }> = ({ type }) => {
  const { icon: Icon, badge, label } = TYPE_UI[type];
  return (
    <Badge tone={badge}>
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {label()}
    </Badge>
  );
};

export const OfferImage: React.FC<{ offer: SwapOffer; className?: string }> = ({ offer, className = '' }) => {
  const [broken, setBroken] = useState(false);
  if (broken || !offer.image_url || offer.image_url === DEFAULT_SWAP_IMAGE) {
    return (
      <div className={`grid place-items-center bg-forest-50 dark:bg-charcoal-900 ${className}`}>
        <Leaf className="h-10 w-10 text-forest-500/50 dark:text-herbal-500/50" aria-hidden />
      </div>
    );
  }
  return <img src={offer.image_url} alt={offer.plant_name} loading="lazy" onError={() => setBroken(true)} className={`object-cover ${className}`} />;
};

interface OfferCardProps {
  offer: SwapOffer;
  saved?: boolean;
  onOpen: () => void;
  onToggleSave?: () => void;
  note?: React.ReactNode;
}

export const OfferCard: React.FC<OfferCardProps> = ({ offer, saved, onOpen, onToggleSave, note }) => {
  const open = isOpenOffer(offer);
  return (
    <article className={`group relative flex flex-col overflow-hidden ${CARD} transition-shadow hover:shadow-md focus-within:shadow-md`}>
      <div className="relative">
        <OfferImage offer={offer} className={`w-full ${offer.image_url && offer.image_url !== DEFAULT_SWAP_IMAGE ? 'h-44' : 'h-24 sm:h-44'} ${open ? '' : 'grayscale opacity-60'}`} />
        <div className="absolute left-3 top-3">
          <TypeBadge type={offer.offer_type} />
        </div>
        {onToggleSave && (
          <button
            type="button"
            onClick={onToggleSave}
            aria-pressed={saved}
            aria-label={tx({ vi: `Lưu tin ${offer.plant_name}`, en: `Save ${offer.plant_name}`, zh: `收藏 ${offer.plant_name}` })}
            className={`absolute right-2 top-2 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/95 text-forest-900 shadow-sm hover:bg-white dark:bg-charcoal-900/90 dark:text-cream-50 ${FOCUS}`}
          >
            <Bookmark className={`h-5 w-5 ${saved ? 'fill-current' : ''}`} aria-hidden />
          </button>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-serif text-lg font-bold leading-snug text-forest-950 dark:text-cream-50">
          <button type="button" onClick={onOpen} className="text-left after:absolute after:inset-0 after:rounded-3xl focus:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-herbal-600">
            {offer.plant_name}
          </button>
        </h3>
        <p className={`flex items-start gap-1.5 text-sm ${MUTED}`}>
          <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {placeText(offer)}
        </p>
        <p className="text-sm font-semibold text-forest-950 dark:text-cream-100">
          {formatLabel(normalizeItemFormat(offer.item_type, offer.item_format))} · {quantityText(offer)}
        </p>
        {offer.wanted_in_return && (
          <p className={`text-sm ${MUTED}`}>
            <span className="font-semibold">{offer.offer_type === 'seek' ? tx({ vi: 'Có thể đổi:', en: 'Can offer:', zh: '可提供：' }) : tx({ vi: 'Muốn nhận:', en: 'Wants:', zh: '希望换取：' })}</span> {offer.wanted_in_return}
          </p>
        )}
        {note}
        <p className={`mt-auto flex flex-wrap items-center gap-x-2 pt-2 text-sm ${MUTED}`}>
          {ageText(offer.age_seconds)}
          {offer.is_mine && (
            <span className="inline-flex items-center gap-1 font-bold text-herbal-700 dark:text-herbal-500">
              <Check className="h-4 w-4" aria-hidden />
              {tx({ vi: 'Tin của bạn', en: 'Your listing', zh: '您的信息' })}
            </span>
          )}
        </p>
      </div>
    </article>
  );
};

export const EmptyState: React.FC<{ title: string; text: string; children?: React.ReactNode }> = ({ title, text, children }) => (
  <div className={`${CARD} flex flex-col items-center gap-3 px-5 py-10 text-center`}>
    <Leaf className="h-9 w-9 text-herbal-600" aria-hidden />
    <h3 className="font-serif text-xl font-bold text-forest-950 dark:text-cream-50">{title}</h3>
    <p className={`max-w-xl text-base leading-relaxed ${MUTED}`}>{text}</p>
    {children && <div className="mt-1 flex flex-wrap justify-center gap-2">{children}</div>}
  </div>
);

/** Số điện thoại Việt Nam trong ghi chú liên hệ, để bấm gọi hoặc mở Zalo */
export function phoneIn(text: string | undefined): string | null {
  const m = /(?:\+?84|0)(?:[\s.-]?\d){9}(?!\d)/.exec(text || '');
  return m ? m[0].replace(/\D/g, '').replace(/^84/, '0') : null;
}

export const ContactBox: React.FC<{ title: string; text: string }> = ({ title, text }) => {
  const phone = phoneIn(text);
  const link = `inline-flex min-h-[44px] items-center rounded-xl px-3 text-sm font-bold text-forest-900 underline underline-offset-4 dark:text-herbal-500 ${FOCUS}`;
  return (
    <div className="rounded-2xl bg-herbal-50 p-4 dark:bg-herbal-500/10">
      <p className="text-sm font-bold text-forest-950 dark:text-cream-50">{title}</p>
      <p className="mt-1 whitespace-pre-line break-words text-base text-forest-950 dark:text-cream-50">{text}</p>
      {phone && (
        <div className="-ml-3 flex flex-wrap">
          <a className={link} href={`tel:${phone}`}>
            {tx({ vi: 'Gọi điện', en: 'Call', zh: '拨打电话' })}
          </a>
          <a className={link} href={`https://zalo.me/${phone}`} target="_blank" rel="noopener noreferrer">
            {tx({ vi: 'Mở Zalo', en: 'Open Zalo', zh: '打开 Zalo' })}
          </a>
        </div>
      )}
    </div>
  );
};
