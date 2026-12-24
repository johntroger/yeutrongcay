import React, { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUp, Calculator, ChevronRight, Home, Minus, Sparkles } from 'lucide-react';
import { BULLETIN_BASE, MARKET_PATHS, MARKET_TABS, PRICE_SOURCE } from '../../data/marketContent.ts';
import { SIM_PATHS, SIM_ROOT, SIM_TABS } from '../../data/simulationMenu.ts';
import type { MarketData, PriceChange, PricePoint } from '../../engines/market/priceEngine.ts';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { tx, withLocalePrefix } from '../../utils/localeUtils.ts';
import { CARD, FOCUS, L, MUTED, Section, formatDate, fromInputDate } from '../calendar/shared.tsx';
import type { L10n } from '../../data/cropCalendar.ts';
import { num, perKg } from '../simulation/format.ts';
import { DeepReport } from '../report/DeepReport.tsx';
import type { ReportFacts } from '../../engines/report/deepReport.ts';
import type { AlgoSpec } from '../../engines/report/algo/kit.ts';
import { useSEO } from '../../utils/useSEO.ts';

export const day = (iso: string, withYear = false): string => {
  const d = fromInputDate(iso);
  return d ? formatDate(d, withYear) : iso;
};

export const range = (p: Pick<PricePoint, 'lo' | 'hi'>): string => (p.lo === p.hi ? num(p.lo) : `${num(p.lo)} - ${num(p.hi)}`);
export { num, perKg };

export interface PriceFormat {
  day: (iso: string, withYear?: boolean) => string;
  num: (n: number) => string;
  range: (p: Pick<PricePoint, 'lo' | 'hi'>) => string;
  unit: () => string;
}
export const DAILY_VND: PriceFormat = { day, num, range, unit: perKg };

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

/** Một nhóm trang có chung khung, ví dụ Thị Trường hay Mô Phỏng */
export interface PageNav {
  root: L10n;
  label: L10n;
  paths: Record<string, string>;
  tabs: Record<string, L10n>;
}
const MARKET_NAV: PageNav = {
  root: { vi: 'Thị trường', en: 'Market', zh: '市场' },
  label: { vi: 'Các trang thị trường', en: 'Market pages', zh: '市场页面' },
  paths: MARKET_PATHS,
  tabs: MARKET_TABS,
};
export const SIM_NAV: PageNav = {
  root: SIM_ROOT,
  label: { vi: 'Các trang mô phỏng', en: 'Simulator pages', zh: '模拟页面' },
  paths: SIM_PATHS,
  tabs: SIM_TABS,
};

export const MarketHeader: React.FC<{ nav?: PageNav; page: string; title: string; intro: string }> = ({ nav = MARKET_NAV, page, title, intro }) => {
  const tabs = useRef<HTMLElement>(null);
  // Màn hình hẹp: kéo tab đang mở vào giữa, không cuộn cả trang
  useEffect(() => {
    const el = tabs.current;
    const on = el?.querySelector<HTMLElement>('[aria-current]');
    if (el && on) el.scrollLeft = on.offsetLeft - el.offsetLeft - (el.clientWidth - on.offsetWidth) / 2;
  }, [page]);
  return (
  <div className="space-y-6">
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400">
      <Link to="/" className="flex items-center gap-1 hover:text-forest-950 dark:hover:text-cream-100">
        <Home className="h-4 w-4" aria-hidden="true" />
        {tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' })}
      </Link>
      <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{L(nav.root)}</span>
      <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span aria-current="page" className="font-bold text-forest-950 dark:text-cream-50">
        {L(nav.tabs[page])}
      </span>
    </nav>
    <div className="max-w-3xl space-y-3">
      <h1 className="text-balance font-serif text-3xl font-bold text-forest-950 dark:text-cream-50 sm:text-5xl">{title}</h1>
      <p className={`text-base leading-relaxed sm:text-lg ${MUTED}`}>{intro}</p>
      <button type="button" onClick={() => document.getElementById('bao-cao')?.scrollIntoView()} className={`inline-flex min-h-[44px] items-center gap-2 text-base font-bold text-forest-900 underline underline-offset-4 dark:text-cream-100 ${FOCUS}`}>
        {nav === SIM_NAV ? <Calculator className="h-4 w-4" aria-hidden="true" /> : <Sparkles className="h-4 w-4" aria-hidden="true" />}
        {nav === SIM_NAV
          ? tx({ vi: 'Phân tích rủi ro và tải báo cáo', en: 'Analyse the risk and download a report', zh: '分析风险并下载报告' })
          : tx({ vi: 'Báo cáo chuyên sâu bằng AI', en: 'In-depth AI report', zh: 'AI 深度报告' })}
      </button>
    </div>
    {Object.keys(nav.paths).length > 1 && (
    <nav ref={tabs} aria-label={L(nav.label)} className="flex gap-6 overflow-x-auto border-b border-forest-900/15 dark:border-white/15">
      {Object.keys(nav.paths).map((k) => (
        <Link
          key={k}
          to={nav.paths[k]}
          aria-current={k === page ? 'page' : undefined}
          className={`-mb-px flex min-h-[44px] items-center whitespace-nowrap border-b-2 text-sm font-bold sm:text-base ${FOCUS} ${
            k === page
              ? 'border-herbal-700 text-forest-950 dark:border-herbal-500 dark:text-cream-50'
              : 'border-transparent text-gray-600 hover:text-forest-950 dark:text-gray-400 dark:hover:text-cream-50'
          }`}
        >
          {L(nav.tabs[k])}
        </Link>
      ))}
    </nav>
    )}
  </div>
  );
};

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
export function useMarketSchemas(page: string, title: string, description: string, faqs?: { q: string; a: string }[], nav: PageNav = MARKET_NAV): Record<string, unknown>[] {
  const { language } = useLanguage();
  const abs = (p: string) => `https://yeutrongcay.com${withLocalePrefix(p, language)}`;
  const inLanguage = language === 'zh' ? 'zh-Hans' : language;
  return [
    { '@context': 'https://schema.org', '@type': 'WebPage', name: title.split(' | ')[0], description, url: abs(nav.paths[page]), inLanguage },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' }), item: abs('/') },
        { '@type': 'ListItem', position: 2, name: L(nav.tabs[page]), item: abs(nav.paths[page]) },
      ],
    },
    ...(faqs
      ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage, mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }]
      : []),
  ];
}

/** Khung chung: SEO, đầu trang có tab, nội dung và câu hỏi thường gặp */
export const MarketPage: React.FC<{
  nav?: PageNav;
  page: string;
  seo: { title: L10n; description: L10n };
  title: string;
  intro: string;
  faqs: { q: L10n; a: L10n }[];
  /** Những gì người dùng đang xem và đã nhập, để gửi cho AI viết báo cáo */
  facts: ReportFacts;
  /** Trang mô phỏng: phép tính cho báo cáo bằng thuật toán */
  algorithm?: AlgoSpec;
  children: React.ReactNode;
}> = ({ nav, page, seo, title, intro, faqs, facts, algorithm, children }) => {
  const seoTitle = L(seo.title);
  const description = L(seo.description);
  // Chuỗi JSON giữ nguyên thì không đổi tham chiếu, tránh ghi lại thẻ SEO mỗi lần vẽ
  const key = JSON.stringify(useMarketSchemas(page, seoTitle, description, faqs.map((f) => ({ q: L(f.q), a: L(f.a) })), nav));
  const jsonLdSchemas = useMemo(() => JSON.parse(key), [key]);
  useSEO({ title: seoTitle, description, jsonLdSchemas });

  return (
    <div className="min-h-screen bg-cream-100 transition-colors dark:bg-charcoal-900">
      <div className="mx-auto w-full max-w-[1280px] space-y-14 px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        <MarketHeader nav={nav} page={page} title={title} intro={intro} />
        {children}
        <DeepReport topic={title} facts={facts} algorithm={algorithm} />
        <Section id="hoi-dap" title={tx({ vi: 'Câu hỏi thường gặp', en: 'Frequently asked questions', zh: '常见问题' })}>
          <div className={`${CARD} divide-y divide-forest-100 px-5 dark:divide-white/10 sm:px-7`}>
            {faqs.map((f) => (
              <details key={f.q.en}>
                <summary className={`cursor-pointer py-4 text-base font-bold text-forest-950 dark:text-cream-50 ${FOCUS}`}>{L(f.q)}</summary>
                <p className="max-w-3xl pb-5 text-base leading-relaxed text-gray-700 dark:text-gray-300">{L(f.a)}</p>
              </details>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
};
