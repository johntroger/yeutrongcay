import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, LayoutGrid } from 'lucide-react';

export interface SidebarNavItem {
  id: string;
  to?: string;
  onClick?: () => void;
  title: string;
  accentColor: string;
  active?: boolean;
  count?: number;
}

export interface SidebarNavGroup {
  label: string;
  items: SidebarNavItem[];
}

interface AgritechNewsSidebarShellProps {
  sidebarTitle: string;
  groups: SidebarNavGroup[];
  topBanner?: React.ReactNode;
  children: React.ReactNode;
}

export const AgritechNewsSidebarShell: React.FC<AgritechNewsSidebarShellProps> = ({
  sidebarTitle,
  groups,
  topBanner,
  children,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      {topBanner}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Sticky Left Category & Cadence Sidebar (accounts for ~108px 2-row desktop header) */}
        <aside className="w-full lg:w-64 xl:w-72 shrink-0 lg:sticky lg:top-32 rounded-2xl border border-forest-100 dark:border-forest-800 bg-white dark:bg-charcoal-900 overflow-hidden shadow-xs">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="w-full px-4 py-3.5 flex items-center justify-between border-b border-forest-100 dark:border-forest-800 lg:cursor-default"
          >
            <span className="font-extrabold text-sm text-forest-950 dark:text-cream-100 inline-flex items-center gap-2">
              <LayoutGrid className="w-4 h-4 text-herbal-600 dark:text-herbal-400" />
              {sidebarTitle}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-forest-600 dark:text-slate-400 lg:hidden transition-transform ${
                mobileOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          <nav
            aria-label={sidebarTitle}
            className={`${
              mobileOpen ? 'block' : 'hidden'
            } lg:block p-2.5 space-y-4 max-h-[calc(100vh-10rem)] overflow-y-auto`}
          >
            {groups.map((group) => (
              <div key={group.label} className="space-y-1">
                <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-forest-600 dark:text-slate-400">
                  {group.label}
                </div>
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const cls = `w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs transition-colors ${
                      item.active
                        ? 'bg-herbal-50 dark:bg-emerald-950/60 text-herbal-700 dark:text-herbal-400 font-bold border-l-4 border-herbal-600'
                        : 'text-forest-800 dark:text-slate-200 hover:bg-forest-50 dark:hover:bg-charcoal-800 font-medium'
                    }`;
                    const inner = (
                      <>
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: item.accentColor }}
                          />
                          <span className="truncate">{item.title}</span>
                        </span>
                        {typeof item.count === 'number' && (
                          <span className="text-[10px] font-mono tabular-nums text-forest-600 dark:text-slate-400 shrink-0">
                            {item.count}
                          </span>
                        )}
                      </>
                    );

                    if (item.onClick) {
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            item.onClick?.();
                            setMobileOpen(false);
                          }}
                          className={cls}
                        >
                          {inner}
                        </button>
                      );
                    }

                    return (
                      <Link
                        key={item.id}
                        to={item.to || '#'}
                        onClick={() => setMobileOpen(false)}
                        className={cls}
                      >
                        {inner}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 min-w-0 w-full space-y-6">{children}</div>
      </div>
    </div>
  );
};
