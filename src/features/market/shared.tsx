import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUp, ChevronRight, Home, Minus } from 'lucide-react';
import { BULLETIN_BASE, MARKET_PATHS, MARKET_TABS, PRICE_SOURCE } from '../../data/marketContent.ts';
import type { MarketData, PriceChange, PricePoint } from '../../engines/market/priceEngine.ts';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { tx, withLocalePrefix } from '../../utils/localeUtils.ts';
import { FOCUS, L, MUTED, formatDate, fromInputDate } from '../calendar/shared.tsx';

export const day = (iso: string, withYear = false): string => {
  const d = fromInputDate(iso);
  return d ? formatDate(d, withYear) : iso;
};

/** 72.600 trong tiếng Việt, 72,600 trong tiếng Anh và tiếng Trung */
export const num = (n: number): string => Math.round(n).toLocaleString(tx({ vi: 'vi-VN', en: 'en-US', zh: 'en-US' }));
export const range = (p: Pick<PricePoint, 'lo' | 'hi'>): string => (p.lo === p.hi ? num(p.lo) : `${num(p.lo)} - ${num(p.hi)}`);
export const perKg = (): string => tx({ vi: 'đ/kg', en: 'VND/kg', zh: '越南盾/公斤' });
const pct = (n: number): string => Math.abs(n).toLocaleString(tx({ vi: 'vi-VN', en: 'en-US', zh: 'en-US' }), { maximumFractionDigits: 1 });

/** Tăng, giảm hay đứng giá: luôn có biểu tượng và dấu, không chỉ dựa vào màu */
export const Change: React.FC<{ change: PriceChange | null; mode?: 'diff' | 'pct'; className?: string }> = ({ change, mode = 'diff', className = '' }) => {
  if (!change) return <span className={MUTED}>-</span>;
  const { diff } = change;
  if (diff === 0)
    return (
      <span className={`whitespace-nowrap ${MUTED} ${className}`}>
        <Minus className="mr-1 inline h-3.5 w-3.5 align-[-2px]" aria-hidden="true" />
        {tx({ vi: 'Không đổi', en: 'No change', zh: '持平' })}
      </span>
    );
  const Icon = diff > 0 ? ArrowUp : ArrowDown;
  const sign = diff > 0 ? '+' : '-';
  return (
    <span className={`whitespace-nowrap font-bold ${diff > 0 ? 'text-herbal-700 dark:text-herbal-500' : 'text-terracotta-700 dark:text-orange-300'} ${className}`}>
      <Icon className="mr-1 inline h-3.5 w-3.5 align-[-2px]" aria-hidden="true" />
      {mode === 'diff' ? `${sign}${num(Math.abs(diff))}` : `${sign}${pct(change.pct)}%`}
    </span>
  );
};

export const ExtLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={`underline underline-offset-2 hover:text-forest-950 dark:hover:text-cream-50 ${FOCUS}`}>
    {children}
  </a>
);

export const SourceNote: React.FC<{ point: PricePoint }> = ({ point }) => (
  <p className={`text-sm ${MUTED}`}>
    {tx({ vi: 'Nguồn: ', en: 'Source: ', zh: '来源：' })}
    <ExtLink href={BULLETIN_BASE + point.path}>
      {L(PRICE_SOURCE)}, {tx({ vi: `bản tin ${day(point.date, true)}`, en: `bulletin of ${day(point.date, true)}`, zh: `${day(point.date, true)}公告` })}
    </ExtLink>
    {tx({ vi: '. Giá tham khảo.', en: '. Reference prices.', zh: '。仅供参考。' })}
  </p>
);

type PageKey = keyof typeof MARKET_PATHS;

export const MarketHeader: React.FC<{ page: PageKey; title: string; intro: string }> = ({ page, title, intro }) => (
  <div className="space-y-6">
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400">
      <Link to="/" className="flex items-center gap-1 hover:text-forest-950 dark:hover:text-cream-100">
        <Home className="h-4 w-4" aria-hidden="true" />
        {tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' })}
      </Link>
      <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{tx({ vi: 'Thị trường', en: 'Market', zh: '市场' })}</span>
      <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span aria-current="page" className="font-bold text-forest-950 dark:text-cream-50">
        {L(MARKET_TABS[page])}
      </span>
    </nav>
    <div className="max-w-3xl space-y-3">
      <h1 className="text-balance font-serif text-3xl font-bold text-forest-950 dark:text-cream-50 sm:text-5xl">{title}</h1>
      <p className={`text-base leading-relaxed sm:text-lg ${MUTED}`}>{intro}</p>
    </div>
    <nav aria-label={tx({ vi: 'Các trang thị trường', en: 'Market pages', zh: '市场页面' })} className="flex gap-6 overflow-x-auto border-b border-forest-900/15 dark:border-white/15">
      {(Object.keys(MARKET_PATHS) as PageKey[]).map((k) => (
        <Link
          key={k}
          to={MARKET_PATHS[k]}
          aria-current={k === page ? 'page' : undefined}
          className={`-mb-px flex min-h-[44px] items-center whitespace-nowrap border-b-2 text-sm font-bold sm:text-base ${FOCUS} ${
            k === page
              ? 'border-herbal-700 text-forest-950 dark:border-herbal-500 dark:text-cream-50'
              : 'border-transparent text-gray-600 hover:text-forest-950 dark:text-gray-400 dark:hover:text-cream-50'
          }`}
        >
          {L(MARKET_TABS[k])}
        </Link>
      ))}
    </nav>
  </div>
);

export const LoadState: React.FC<{ failed: boolean; retry: () => void }> = ({ failed, retry }) => (
  <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 text-center" role="status">
    <p className={MUTED}>
      {failed
        ? tx({ vi: 'Chưa tải được bảng giá. Hãy kiểm tra kết nối mạng.', en: 'Prices could not be loaded. Please check your connection.', zh: '未能加载价格，请检查网络连接。' })
        : tx({ vi: 'Đang tải bảng giá', en: 'Loading prices', zh: '正在加载价格' })}
    </p>
    {failed && (
      <button type="button" onClick={retry} className={`min-h-[44px] rounded-xl bg-forest-900 px-5 text-sm font-bold text-white hover:bg-forest-800 dark:bg-herbal-700 ${FOCUS}`}>
        {tx({ vi: 'Tải lại', en: 'Try again', zh: '重试' })}
      </button>
    )}
  </div>
);

export const latestDate = (data: MarketData): string => data.days.reduce((m, d) => (d.date > m ? d.date : m), '');

/** Đường dẫn trang chủ và trang hiện tại cho JSON-LD */
export function useMarketSchemas(page: PageKey, title: string, description: string, faqs?: { q: string; a: string }[]): Record<string, unknown>[] {
  const { language } = useLanguage();
  const abs = (p: string) => `https://yeutrongcay.com${withLocalePrefix(p, language)}`;
  const inLanguage = language === 'zh' ? 'zh-Hans' : language;
  return [
    { '@context': 'https://schema.org', '@type': 'WebPage', name: title.split(' | ')[0], description, url: abs(MARKET_PATHS[page]), inLanguage },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' }), item: abs('/') },
        { '@type': 'ListItem', position: 2, name: L(MARKET_TABS[page]), item: abs(MARKET_PATHS[page]) },
      ],
    },
    ...(faqs
      ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage, mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }]
      : []),
  ];
}
