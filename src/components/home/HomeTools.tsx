import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, LineChart, Sprout, type LucideIcon } from 'lucide-react';
import { SITE_GROUPS, type SiteGroupId } from '../../data/aboutContent.ts';
import { tx } from '../../utils/localeUtils.ts';

const HomeToday = lazy(() => import('./HomeToday.tsx').then((m) => ({ default: m.HomeToday })));

// Kinh Tế Xanh và BĐS đã có ở phần chuyên mục ngay bên dưới
const ICONS: Partial<Record<SiteGroupId, LucideIcon>> = { care: Sprout, market: LineChart, simulate: Calculator };

export const HomeTools: React.FC = () => (
  <section aria-labelledby="home-tools-title" className="space-y-5">
    <div>
      <h2 id="home-tools-title" className="font-serif text-2xl font-bold text-forest-950 dark:text-cream-50 sm:text-3xl">
        {tx({ vi: 'Hôm nay trong vườn và ngoài chợ', en: 'Today in the garden and the market', zh: '今日园中事与市场行情' })}
      </h2>
      <p className="mt-1 text-base text-forest-700 dark:text-gray-400">
        {tx({ vi: 'Công cụ miễn phí, dùng ngay không cần tài khoản.', en: 'Free tools you can use without an account.', zh: '免费工具，无需账号即可使用。' })}
      </p>
    </div>
    <Suspense fallback={<div className="min-h-[420px] animate-pulse rounded-3xl border border-forest-100 bg-white dark:border-white/10 dark:bg-charcoal-800" aria-hidden="true" />}>
      <HomeToday />
    </Suspense>
    <div className="grid gap-x-10 gap-y-8 pt-4 md:grid-cols-3">
      {SITE_GROUPS.map((group) => {
        const Icon = ICONS[group.id];
        if (!Icon) return null;
        return (
          <nav key={group.id} aria-labelledby={`home-tools-${group.id}`}>
            <h3 id={`home-tools-${group.id}`} className="flex items-center gap-2 border-b border-forest-900/15 pb-3 text-lg font-bold text-forest-950 dark:border-white/15 dark:text-cream-50">
              <Icon className="h-5 w-5 text-herbal-700 dark:text-herbal-500" aria-hidden="true" />
              {tx(group.title)}
            </h3>
            <ul className="pt-1">
              {group.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="group block rounded-lg py-2.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-herbal-500/40">
                    <span className="block text-base font-bold text-forest-950 group-hover:underline group-hover:underline-offset-4 dark:text-cream-50">{tx(l.name)}</span>
                    <span className="block text-sm leading-relaxed text-forest-700 dark:text-gray-400">{tx(l.desc)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        );
      })}
    </div>
  </section>
);
