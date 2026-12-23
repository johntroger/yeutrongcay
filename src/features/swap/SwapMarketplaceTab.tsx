import React, { lazy, Suspense, useId, useMemo, useState } from 'react';
import { List, Map as MapIcon, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import type { SwapOffer } from '../../types/index.ts';
import type { SwapFilterState } from './types.ts';
import { PROVINCES } from '../../data/provinces.ts';
import { SEED_SWAP_OFFERS } from '../../data/swapOffers.ts';
import { localizeSwapOffer } from '../../i18n/clinicSwapTranslations.ts';
import { filterAndSortSwapOffers, isOpenOffer, offerProvince } from '../../engines/swap/swapEngine.ts';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, FOCUS, MUTED, Section, Segmented } from '../calendar/shared.tsx';
import { INPUT } from '../garden/careUi.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { CATEGORIES, categoryLabel, EmptyState, formatLabel, FORMATS, OfferCard, provinceName, TYPE_UI, TypeBadge } from './shared.tsx';

const SwapMap = lazy(() => import('./SwapMap.tsx'));

export const DEFAULT_FILTERS: SwapFilterState = {
  searchQuery: '',
  region: 'all',
  province: 'all',
  offerType: 'all',
  plantCategory: 'all',
  itemFormat: 'all',
  deliveryMethod: 'all',
  onlyAvailable: true,
  sortBy: 'newest',
};

const REGION_LABEL = {
  north: () => tx({ vi: 'Miền Bắc', en: 'North', zh: '北部' }),
  central: () => tx({ vi: 'Miền Trung và Tây Nguyên', en: 'Central and Central Highlands', zh: '中部与西原' }),
  south: () => tx({ vi: 'Miền Nam', en: 'South', zh: '南部' }),
};

interface Props {
  offers: SwapOffer[];
  status: 'loading' | 'ready' | 'error';
  filters: SwapFilterState;
  onFilters: (f: SwapFilterState) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpen: (offer: SwapOffer) => void;
  onCreate: (start?: Partial<SwapOffer>) => void;
  onAddWish: (name: string) => void;
  onRetry: () => void;
}

/** Ba tin mẫu, mỗi loại một tin, để người mới thấy một tin rõ ràng trông thế nào */
const SAMPLES = SEED_SWAP_OFFERS.filter((o) => ['swap-01', 'swap-02', 'swap-07'].includes(o.id));

export const SwapMarketplaceTab: React.FC<Props> = ({ offers, status, filters, onFilters, savedIds, onToggleSave, onOpen, onCreate, onAddWish, onRetry }) => {
  const { language, zhContentRev } = useLanguage();
  const [view, setView] = useState<'list' | 'map'>('list');
  const [moreOpen, setMoreOpen] = useState(false);
  const id = useId();
  const set = (patch: Partial<SwapFilterState>) => onFilters({ ...filters, ...patch });

  const shown = useMemo(() => filterAndSortSwapOffers(offers, filters), [offers, filters]);
  const counts = useMemo(() => {
    const m = new Map<string, number>();
    for (const o of offers.filter(isOpenOffer)) {
      const p = offerProvince(o);
      if (p) m.set(p.en, (m.get(p.en) || 0) + 1);
    }
    return m;
  }, [offers]);
  const samples = useMemo(() => SAMPLES.map((o) => localizeSwapOffer(o, language)), [language, zhContentRev]);

  const extra = [filters.plantCategory !== 'all', filters.itemFormat !== 'all', filters.deliveryMethod !== 'all', !filters.onlyAvailable].filter(Boolean).length;
  const filtered = extra > 0 || filters.searchQuery.trim() !== '' || filters.province !== 'all' || filters.offerType !== 'all';
  const query = filters.searchQuery.trim();

  const select = (label: string, value: string, onChange: (v: string) => void, options: React.ReactNode) => (
    <label className="block space-y-1.5 text-sm font-bold text-forest-950 dark:text-cream-50">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={`${INPUT} font-normal`}>
        {options}
      </select>
    </label>
  );
  const any = <option value="all">{tx({ vi: 'Tất cả', en: 'All', zh: '全部' })}</option>;

  return (
    <div className="space-y-10">
      <section aria-label={tx({ vi: 'Tìm tin', en: 'Find listings', zh: '查找信息' })} className="space-y-5">
        <div className={`${CARD} space-y-4 p-4 sm:p-5`}>
          <div className="grid gap-3 md:grid-cols-[1fr_16rem_auto]">
            <div className="relative">
              <label htmlFor={`${id}-q`} className="sr-only">
                {tx({ vi: 'Tìm theo tên cây hoặc địa điểm', en: 'Search by plant or place', zh: '按植物或地点搜索' })}
              </label>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" aria-hidden />
              <input
                id={`${id}-q`}
                type="search"
                value={filters.searchQuery}
                onChange={(e) => set({ searchQuery: e.target.value })}
                placeholder={tx({ vi: 'Bạc hà, ổi, hạt rau...', en: 'Mint, guava, vegetable seeds...', zh: '薄荷、番石榴、菜籽……' })}
                className={`${INPUT} pl-11`}
              />
            </div>
            <div>
              <label htmlFor={`${id}-p`} className="sr-only">
                {tx({ vi: 'Tỉnh, thành phố', en: 'Province or city', zh: '省市' })}
              </label>
              <select id={`${id}-p`} value={filters.province} onChange={(e) => set({ province: e.target.value })} className={INPUT}>
                <option value="all">{tx({ vi: 'Cả nước', en: 'All of Vietnam', zh: '全越南' })}</option>
                {(['north', 'central', 'south'] as const).map((r) => (
                  <optgroup key={r} label={REGION_LABEL[r]()}>
                    {PROVINCES.filter((p) => p.region === r).map((p) => (
                      <option key={p.en} value={p.en}>
                        {provinceName(p)}
                        {counts.get(p.en) ? ` (${counts.get(p.en)})` : ''}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
            <button type="button" aria-expanded={moreOpen} aria-controls={`${id}-more`} onClick={() => setMoreOpen(!moreOpen)} className={BTN_SECONDARY}>
              <SlidersHorizontal className="h-4 w-4" aria-hidden />
              {tx({ vi: 'Lọc thêm', en: 'More filters', zh: '更多筛选' })}
              {extra > 0 && ` (${extra})`}
            </button>
          </div>

          {moreOpen && (
            <div id={`${id}-more`} className="grid gap-4 border-t border-forest-100 pt-4 dark:border-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {select(tx({ vi: 'Nhóm cây', en: 'Plant group', zh: '植物类别' }), filters.plantCategory, (v) => set({ plantCategory: v as SwapFilterState['plantCategory'] }), <>{any}{CATEGORIES.map((c) => <option key={c} value={c}>{categoryLabel(c)}</option>)}</>)}
              {select(tx({ vi: 'Dạng giống', en: 'Form', zh: '形态' }), filters.itemFormat, (v) => set({ itemFormat: v as SwapFilterState['itemFormat'] }), <>{any}{FORMATS.map((f) => <option key={f} value={f}>{formatLabel(f)}</option>)}</>)}
              {select(
                tx({ vi: 'Cách nhận', en: 'Handover', zh: '交接方式' }),
                filters.deliveryMethod,
                (v) => set({ deliveryMethod: v as SwapFilterState['deliveryMethod'] }),
                <>
                  {any}
                  <option value="meetup">{tx({ vi: 'Gặp nhau', en: 'Meet up', zh: '当面' })}</option>
                  <option value="postal_ship">{tx({ vi: 'Gửi bưu điện', en: 'By post', zh: '邮寄' })}</option>
                </>
              )}
              {select(
                tx({ vi: 'Sắp xếp', en: 'Sort by', zh: '排序' }),
                filters.sortBy,
                (v) => set({ sortBy: v as SwapFilterState['sortBy'] }),
                <>
                  <option value="newest">{tx({ vi: 'Mới nhất', en: 'Newest', zh: '最新' })}</option>
                  <option value="most_available">{tx({ vi: 'Còn nhiều suất', en: 'Most available', zh: '剩余最多' })}</option>
                  <option value="most_interested">{tx({ vi: 'Nhiều người hỏi', en: 'Most requested', zh: '申请最多' })}</option>
                </>
              )}
              <label className="flex min-h-[44px] items-center gap-3 text-base text-forest-950 dark:text-cream-50 sm:col-span-2">
                <input type="checkbox" checked={!filters.onlyAvailable} onChange={(e) => set({ onlyAvailable: !e.target.checked })} className="h-5 w-5 accent-forest-900 dark:accent-herbal-600" />
                {tx({ vi: 'Hiện cả tin đã hết suất', en: 'Include listings with none left', zh: '包括已无剩余的信息' })}
              </label>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Segmented
            label={tx({ vi: 'Loại tin', en: 'Listing type', zh: '信息类型' })}
            value={filters.offerType}
            onChange={(offerType) => set({ offerType })}
            options={[
              { value: 'all', label: tx({ vi: 'Tất cả', en: 'All', zh: '全部' }) },
              ...(['giveaway', 'exchange', 'seek'] as const).map((value) => ({ value, label: TYPE_UI[value].label() })),
            ]}
          />
          <div role="group" aria-label={tx({ vi: 'Cách xem', en: 'View', zh: '显示方式' })} className="flex gap-1 rounded-2xl bg-forest-50 p-1 dark:bg-charcoal-900">
            {([['list', List, tx({ vi: 'Danh sách', en: 'List', zh: '列表' })], ['map', MapIcon, tx({ vi: 'Bản đồ', en: 'Map', zh: '地图' })]] as const).map(([v, Icon, label]) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => setView(v)}
                className={`flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 text-sm font-bold ${FOCUS} ${view === v ? 'bg-forest-900 text-white dark:bg-herbal-700' : 'text-forest-900 hover:bg-white dark:text-cream-100 dark:hover:bg-white/10'}`}
              >
                <Icon className="h-4 w-4" aria-hidden />
                {label}
              </button>
            ))}
          </div>
        </div>

        {status === 'ready' && filtered && (
          <div className="flex flex-wrap items-center gap-3">
            <p role="status" className={`text-base ${MUTED}`}>
              {tx({ vi: `${shown.length} tin phù hợp`, en: `${shown.length} matching`, zh: `${shown.length} 条符合` })}
            </p>
            <button type="button" onClick={() => onFilters(DEFAULT_FILTERS)} className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-2 text-sm font-bold text-forest-900 underline underline-offset-4 dark:text-herbal-500 ${FOCUS}`}>
              <RotateCcw className="h-4 w-4" aria-hidden />
              {tx({ vi: 'Bỏ lọc', en: 'Clear filters', zh: '清除筛选' })}
            </button>
          </div>
        )}

        {status === 'loading' && (
          <div role="status" aria-label={tx({ vi: 'Đang tải tin', en: 'Loading listings', zh: '正在加载' })} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={`${CARD} h-80 motion-safe:animate-pulse`} />
            ))}
          </div>
        )}

        {status === 'error' && (
          <EmptyState
            title={tx({ vi: 'Chưa tải được bảng tin', en: 'Listings could not be loaded', zh: '无法加载信息' })}
            text={tx({ vi: 'Máy chủ hoặc mạng đang gặp trục trặc. Tin của bạn vẫn còn nguyên.', en: 'The server or your connection has a problem. Your own listings are safe.', zh: '服务器或网络出现问题，您的信息不会丢失。' })}
          >
            <button type="button" onClick={onRetry} className={BTN_PRIMARY}>
              {tx({ vi: 'Tải lại', en: 'Try again', zh: '重试' })}
            </button>
          </EmptyState>
        )}

        {status === 'ready' && view === 'map' && (
          <Suspense fallback={<div className={`${CARD} h-[420px] motion-safe:animate-pulse sm:h-[520px]`} />}>
            <SwapMap offers={shown} onOpen={onOpen} />
          </Suspense>
        )}

        {status === 'ready' && view === 'list' && shown.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {shown.map((o) => (
              <OfferCard key={o.id} offer={o} saved={savedIds.includes(o.id)} onOpen={() => onOpen(o)} onToggleSave={() => onToggleSave(o.id)} />
            ))}
          </div>
        )}

        {status === 'ready' && shown.length === 0 && view === 'list' && (
          <EmptyState
            title={filtered ? tx({ vi: 'Chưa có tin nào khớp', en: 'Nothing matches yet', zh: '暂无符合的信息' }) : tx({ vi: 'Bảng tin đang trống', en: 'No listings right now', zh: '目前没有信息' })}
            text={tx({
              vi: 'Hãy đăng tin cần tìm để người có cây thấy bạn, hoặc lưu tên cây lại để trang đối chiếu vào lần sau.',
              en: 'Post what you are looking for so people who have it can find you, or save the plant name to be checked on your next visit.',
              zh: '发布求购信息让有该植物的人找到您，或保存植物名称以便下次访问时比对。',
            })}
          >
            <button type="button" onClick={() => onCreate({ offer_type: 'seek', plant_name: query })} className={BTN_PRIMARY}>
              {tx({ vi: 'Đăng tin cần tìm', en: 'Post a wanted listing', zh: '发布求购信息' })}
            </button>
            {query && (
              <button type="button" onClick={() => onAddWish(query)} className={BTN_SECONDARY}>
                {tx({ vi: `Lưu "${query}" vào cây đang tìm`, en: `Save "${query}" to my wish list`, zh: `把“${query}”加入心愿单` })}
              </button>
            )}
          </EmptyState>
        )}
      </section>

      <Section id="cach-trao-doi" title={tx({ vi: 'Trao đổi diễn ra thế nào', en: 'How a swap works', zh: '交换如何进行' })}>
        <ol className="grid gap-x-8 gap-y-6 md:grid-cols-3">
          {[
            [
              tx({ vi: 'Đăng tin hoặc chọn một tin', en: 'Post or pick a listing', zh: '发布或选择信息' }),
              tx({ vi: 'Ghi tên cây, số suất và tỉnh bạn ở. Không cần tài khoản, không cần địa chỉ nhà.', en: 'Give the plant, how many and your province. No account and no home address needed.', zh: '写明植物、份数和所在省市。无需账号，也不用填写住址。' }),
            ],
            [
              tx({ vi: 'Gửi lời nhắn, nhận cách liên hệ', en: 'Send a message, get the contact', zh: '发送留言，获得联系方式' }),
              tx({ vi: 'Người gửi yêu cầu thấy ngay liên hệ của chủ tin và ngược lại. Hai bên tự hẹn ngày trao cây.', en: 'Once a request is sent, both sides see each other’s contact and arrange the handover themselves.', zh: '申请发出后，双方即可看到彼此的联系方式，自行约定交接。' }),
            ],
            [
              tx({ vi: 'Nhận cây rồi để riêng', en: 'Receive it, then keep it apart', zh: '收到后先隔离' }),
              tx({ vi: 'Thêm cây vào sổ cách ly để nhớ soi sâu bệnh trong hai đến ba tuần đầu.', en: 'Add it to the quarantine log and check for pests over the first two to three weeks.', zh: '加入隔离记录，在最初两到三周内检查病虫害。' }),
            ],
          ].map(([title, text], i) => (
            <li key={title} className="border-t-2 border-forest-900 pt-4 dark:border-herbal-600">
              <p className="font-serif text-lg font-bold text-forest-950 dark:text-cream-50">
                {i + 1}. {title}
              </p>
              <p className={`mt-1.5 text-base leading-relaxed ${MUTED}`}>{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="tin-mau"
        title={tx({ vi: 'Chưa biết viết tin thế nào?', en: 'Not sure what to write?', zh: '不知道怎么写？' })}
        intro={tx({
          vi: 'Ba tin mẫu do trang soạn, không phải tin của người thật. Bấm để lấy làm khung rồi sửa theo cây của bạn.',
          en: 'Three examples written by this site, not real listings. Use one as a starting point and edit it.',
          zh: '以下三条为本站撰写的示例，并非真实信息。可作为模板修改使用。',
        })}
      >
        <div className="grid gap-5 md:grid-cols-3">
          {samples.map((o) => (
            <div key={o.id} className="flex flex-col gap-3 rounded-3xl border border-dashed border-forest-900/25 p-5 dark:border-white/20">
              <div className="flex items-center gap-2">
                <TypeBadge type={o.offer_type} />
                <span className={`text-sm font-semibold ${MUTED}`}>{tx({ vi: 'Tin mẫu', en: 'Example', zh: '示例' })}</span>
              </div>
              <p className="font-serif text-lg font-bold text-forest-950 dark:text-cream-50">{o.plant_name}</p>
              <p className={`text-base leading-relaxed ${MUTED}`}>{o.description}</p>
              <button type="button" onClick={() => onCreate({ offer_type: o.offer_type, plant_name: o.plant_name, description: o.description, wanted_in_return: o.wanted_in_return, item_format: o.item_format, plant_category: o.plant_category, scientific_name: o.scientific_name })} className={`${BTN_SECONDARY} mt-auto`}>
                {tx({ vi: 'Dùng làm khung', en: 'Use as a template', zh: '用作模板' })}
              </button>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};
