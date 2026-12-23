import React from 'react';
import { BellRing, Bell, BookOpen, Camera, Copy, ExternalLink, Images, LayoutGrid, MapPin, NotebookText, Pencil, Plus, Printer, Sprout, Sun, Trophy, type LucideIcon } from 'lucide-react';
import type { GardenType, UserGarden } from '../../types/index.ts';
import type { GardenTabId } from './types.ts';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, FOCUS, MUTED } from '../calendar/shared.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { formatNumber, gardenCity, gardenTitle } from './careUi.tsx';

interface Props {
  activeTab: GardenTabId;
  onTabChange: (tab: GardenTabId) => void;
  garden: UserGarden | null;
  publicProfileUrl: string;
  dueCount: number;
  plantsCount: number;
  harvestSoon: number;
  harvestKg: number;
  year: number;
  reminderActive: boolean;
  onAddPlant: () => void;
  onAddDiary: () => void;
  onPrint: () => void;
  onEditGarden: () => void;
  onToggleReminder: () => void;
  onCopyProfileUrl: () => void;
}

export const gardenTypeLabel = (t: GardenType | undefined): string =>
  t === 'rooftop'
    ? tx({ vi: 'Sân thượng', en: 'Rooftop', zh: '屋顶' })
    : t === 'backyard'
    ? tx({ vi: 'Sân vườn', en: 'Courtyard', zh: '庭院' })
    : t === 'indoor_window'
    ? tx({ vi: 'Cửa sổ, trong nhà', en: 'Windowsill, indoors', zh: '室内窗台' })
    : tx({ vi: 'Ban công', en: 'Balcony', zh: '阳台' });

export const GardenHeader: React.FC<Props> = (p) => {
  const tabs: { id: GardenTabId; label: string; icon: LucideIcon; badge?: number }[] = [
    { id: 'today', label: tx({ vi: 'Hôm nay', en: 'Today', zh: '今天' }), icon: Sun, badge: p.dueCount },
    { id: 'plants', label: tx({ vi: 'Cây trong vườn', en: 'Plants', zh: '植物' }), icon: LayoutGrid },
    { id: 'timeline', label: tx({ vi: 'Nhật ký ảnh', en: 'Photo diary', zh: '照片日记' }), icon: Images },
    { id: 'analytics', label: tx({ vi: 'Sổ vườn', en: 'Garden log', zh: '花园账本' }), icon: NotebookText },
    { id: 'tasks', label: tx({ vi: 'Nông vụ', en: 'Seasonal', zh: '农事' }), icon: BookOpen },
    { id: 'nft_gallery', label: tx({ vi: 'Góc chơi & NFT', en: 'Play & NFT', zh: '游戏与NFT' }), icon: Trophy },
  ];
  const stats: { label: string; value: string; tab: GardenTabId }[] = [
    { label: tx({ vi: 'Việc hôm nay', en: 'Tasks today', zh: '今日事项' }), value: String(p.dueCount), tab: 'today' },
    { label: tx({ vi: 'Cây đang trồng', en: 'Plants', zh: '在种植物' }), value: String(p.plantsCount), tab: 'plants' },
    { label: tx({ vi: 'Hái trong 14 ngày', en: 'Harvest in 14 days', zh: '14天内采收' }), value: String(p.harvestSoon), tab: 'today' },
    { label: tx({ vi: `Đã hái năm ${p.year}`, en: `Harvested in ${p.year}`, zh: `${p.year}年已收获` }), value: `${formatNumber(p.harvestKg)} kg`, tab: 'analytics' },
  ];

  return (
    <div className="space-y-5">
      <header className={`${CARD} p-4 sm:p-6`}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 space-y-2">
            <h1 className="flex items-center gap-3 font-serif text-3xl font-bold leading-tight text-forest-950 dark:text-cream-50 sm:text-4xl">
              <Sprout className="h-8 w-8 shrink-0 text-herbal-700 dark:text-herbal-500" aria-hidden />
              <span className="min-w-0 break-words">{gardenTitle(p.garden)}</span>
            </h1>
            <div className={`flex flex-wrap items-center gap-x-2 text-base ${MUTED}`}>
              <MapPin className="h-4 w-4 shrink-0" aria-hidden />
              <span>{gardenCity(p.garden)} · {gardenTypeLabel(p.garden?.garden_type)}</span>
              <button type="button" onClick={p.onEditGarden} className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2 text-sm font-bold text-forest-900 underline-offset-2 hover:underline dark:text-cream-100 ${FOCUS}`}>
                <Pencil className="h-4 w-4" aria-hidden />
                {tx({ vi: 'Sửa', en: 'Edit', zh: '编辑' })}
              </button>
            </div>
            {p.publicProfileUrl && (
              <div className={`flex flex-wrap items-center gap-x-2 text-sm ${MUTED}`}>
                <a href={p.publicProfileUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-[44px] items-center gap-1.5 break-all underline underline-offset-2 ${FOCUS}`}>
                  {p.publicProfileUrl.replace('https://', '')}
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
                </a>
                <button type="button" onClick={p.onCopyProfileUrl} aria-label={tx({ vi: 'Sao chép link hồ sơ công khai', en: 'Copy public profile link', zh: '复制公开主页链接' })} className={`grid h-11 w-11 place-items-center rounded-xl hover:bg-forest-50 dark:hover:bg-white/10 ${FOCUS}`}>
                  <Copy className="h-4 w-4" aria-hidden />
                </button>
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={p.onAddPlant} className={BTN_PRIMARY}><Plus className="h-4 w-4" aria-hidden />{tx({ vi: 'Thêm cây', en: 'Add plant', zh: '添加植物' })}</button>
            <button type="button" onClick={p.onAddDiary} className={BTN_SECONDARY}><Camera className="h-4 w-4" aria-hidden />{tx({ vi: 'Thêm ảnh', en: 'Add photo', zh: '添加照片' })}</button>
            <button type="button" onClick={p.onToggleReminder} aria-pressed={p.reminderActive} className={BTN_SECONDARY}>
              {p.reminderActive ? <BellRing className="h-4 w-4 text-herbal-700 dark:text-herbal-500" aria-hidden /> : <Bell className="h-4 w-4" aria-hidden />}
              {p.reminderActive ? tx({ vi: 'Đang nhắc', en: 'Reminders on', zh: '提醒已开' }) : tx({ vi: 'Nhắc tôi', en: 'Remind me', zh: '提醒我' })}
            </button>
            <button type="button" onClick={p.onPrint} className={BTN_SECONDARY}><Printer className="h-4 w-4" aria-hidden />{tx({ vi: 'In sổ', en: 'Print', zh: '打印' })}</button>
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-forest-100 pt-4 dark:border-white/10 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className={`text-sm ${MUTED}`}>{s.label}</dt>
              <dd>
                <button type="button" onClick={() => p.onTabChange(s.tab)} aria-label={`${s.label}: ${s.value}`} className={`rounded-lg text-2xl font-bold text-forest-950 underline-offset-4 hover:underline dark:text-cream-50 ${FOCUS}`}>{s.value}</button>
              </dd>
            </div>
          ))}
        </dl>
      </header>

      <div role="tablist" aria-label={tx({ vi: 'Các phần của vườn', en: 'Garden sections', zh: '花园栏目' })} className="-mx-3 flex gap-1 overflow-x-auto px-3 pb-1 sm:mx-0 sm:px-0">
        {tabs.map(({ id, label, icon: Icon, badge }) => {
          const on = p.activeTab === id;
          return (
            <button
              key={id}
              id={`garden-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="garden-panel"
              onClick={() => p.onTabChange(id)}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl px-4 text-sm font-bold transition-colors sm:text-base ${FOCUS} ${on ? 'bg-forest-900 text-white dark:bg-herbal-700' : 'text-forest-900 hover:bg-white dark:text-cream-100 dark:hover:bg-white/10'}`}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {label}
              {Boolean(badge) && <span className={`rounded-full px-2 text-sm ${on ? 'bg-white/20' : 'bg-terracotta-600 text-white'}`}>{badge}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};
