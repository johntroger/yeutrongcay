import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, GitCompare, Newspaper, Plus, ShieldCheck } from 'lucide-react';
import type { SwapTabId } from './types.ts';
import { BTN_PRIMARY, FOCUS, MUTED } from '../calendar/shared.tsx';
import { tx } from '../../utils/localeUtils.ts';

export const SWAP_TAB_PATHS: Record<SwapTabId, string> = {
  marketplace: '/trao-doi-cay',
  matcher: '/trao-doi-cay/khop-cap-doi-cay',
  my_swaps: '/trao-doi-cay/tin-cua-toi',
  biosecurity: '/trao-doi-cay/cach-ly-dong-goi',
};

interface Props {
  tab: SwapTabId;
  onCreate: () => void;
  openCount: number;
  provinceCount: number;
  /** Số yêu cầu đang chờ chủ tin trả lời */
  waiting: number;
}

export const SwapHeader: React.FC<Props> = ({ tab, onCreate, openCount, provinceCount, waiting }) => {
  const tabs = [
    { id: 'marketplace' as const, icon: Newspaper, label: tx({ vi: 'Bảng tin', en: 'Listings', zh: '信息板' }) },
    { id: 'matcher' as const, icon: GitCompare, label: tx({ vi: 'Gợi ý cho bạn', en: 'Suggestions', zh: '为您推荐' }) },
    { id: 'my_swaps' as const, icon: Bookmark, label: tx({ vi: 'Tin của tôi', en: 'My swaps', zh: '我的交换' }) },
    { id: 'biosecurity' as const, icon: ShieldCheck, label: tx({ vi: 'Cách ly, đóng gói', en: 'Quarantine and packing', zh: '隔离与打包' }) },
  ];
  const heading = {
    marketplace: tx({ vi: 'Trao đổi cây và hạt giống', en: 'Swap plants and seeds', zh: '交换植物与种子' }),
    matcher: tx({ vi: 'Cây bạn tìm, người đang có', en: 'Who has the plant you want', zh: '谁有您想要的植物' }),
    my_swaps: tx({ vi: 'Tin và yêu cầu của tôi', en: 'My listings and requests', zh: '我的信息与申请' }),
    biosecurity: tx({ vi: 'Cách ly cây mới, đóng gói gửi xa', en: 'Quarantine new plants, pack for the post', zh: '隔离新植物，打包邮寄' }),
  }[tab];
  const intro = {
    marketplace: tx({
      vi: 'Vườn nhà dư cành giâm, cây con hay hạt giống thì tặng lại hoặc đổi lấy cây mình thích. Không mua bán, không thu phí.',
      en: 'Give away spare cuttings, seedlings and seeds, or swap them for something you would like to grow. No selling, no fees.',
      zh: '把多余的插条、幼苗和种子送给别人，或换来自己想种的植物。不买卖，不收费。',
    }),
    matcher: tx({
      vi: 'Ghi tên cây bạn đang tìm. Trang sẽ đối chiếu với các tin đang mở mỗi khi bạn ghé lại.',
      en: 'List the plants you are looking for. Each time you visit, they are checked against open listings.',
      zh: '写下您想找的植物，每次访问时会自动与当前信息比对。',
    }),
    my_swaps: tx({
      vi: 'Trả lời người muốn nhận cây, theo dõi yêu cầu đã gửi và sửa tin của bạn.',
      en: 'Answer people who want your plants, follow the requests you sent and edit your listings.',
      zh: '回复想要植物的人，跟进已发送的申请，并编辑您的信息。',
    }),
    biosecurity: tx({
      vi: 'Cây khỏe nhìn bề ngoài vẫn có thể mang rệp hoặc trứng sâu. Để riêng hai đến ba tuần rồi mới cho vào vườn.',
      en: 'A plant can look healthy and still carry scale or insect eggs. Keep it apart for two to three weeks first.',
      zh: '看似健康的植物也可能带有介壳虫或虫卵，请先单独放置两到三周再入园。',
    }),
  }[tab];

  return (
    <header className="space-y-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl space-y-3">
          <h1 className="text-balance font-serif text-3xl font-bold leading-tight text-forest-950 dark:text-cream-50 sm:text-4xl">{heading}</h1>
          <p className={`text-base leading-relaxed sm:text-lg ${MUTED}`}>{intro}</p>
          {tab === 'marketplace' && openCount > 0 && (
            <p className="text-base font-semibold text-forest-950 dark:text-cream-100">
              {tx({
                vi: `Đang có ${openCount} tin mở${provinceCount ? ` ở ${provinceCount} tỉnh, thành phố` : ''}.`,
                en: `${openCount} open ${openCount === 1 ? 'listing' : 'listings'}${provinceCount ? ` in ${provinceCount} ${provinceCount === 1 ? 'province or city' : 'provinces and cities'}` : ''}.`,
                zh: `目前有 ${openCount} 条开放信息${provinceCount ? `，分布在 ${provinceCount} 个省市` : ''}。`,
              })}
            </p>
          )}
        </div>
        {tab !== 'biosecurity' && (
          <button type="button" onClick={onCreate} className={`${BTN_PRIMARY} w-full shrink-0 px-6 sm:w-auto`}>
            <Plus className="h-5 w-5" aria-hidden />
            {tx({ vi: 'Đăng tin', en: 'Post a listing', zh: '发布信息' })}
          </button>
        )}
      </div>

      <nav aria-label={tx({ vi: 'Các mục trao đổi cây', en: 'Plant swap sections', zh: '植物交换栏目' })} className="grid grid-cols-2 gap-1 rounded-2xl bg-forest-50 p-1 dark:bg-charcoal-900 lg:flex lg:w-fit">
        {tabs.map(({ id, icon: Icon, label }) => (
          <Link
            key={id}
            to={SWAP_TAB_PATHS[id]}
            aria-current={tab === id ? 'page' : undefined}
            className={`flex min-h-[44px] items-center gap-2 rounded-xl px-3 text-sm font-bold transition-colors lg:px-4 ${FOCUS} ${
              tab === id ? 'bg-forest-900 text-white dark:bg-herbal-700' : 'text-forest-900 hover:bg-white dark:text-cream-100 dark:hover:bg-white/10'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden />
            <span>{label}</span>
            {id === 'my_swaps' && waiting > 0 && (
              <span className="ml-auto grid h-6 min-w-6 place-items-center rounded-full bg-terracotta-600 px-1.5 text-xs text-white" aria-label={tx({ vi: `${waiting} yêu cầu chờ trả lời`, en: `${waiting} requests waiting`, zh: `${waiting} 条申请待回复` })}>
                {waiting}
              </span>
            )}
          </Link>
        ))}
      </nav>
    </header>
  );
};
