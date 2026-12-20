import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Coins, Building2, CalendarDays } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.tsx';
import type { EcosystemCategoryConfig } from '../../config/ecosystemRegistry.ts';
import { tx } from '../../utils/localeUtils.ts';

interface HomeCategoryGridProps {
  categories: EcosystemCategoryConfig[];
  countByCategory: Record<string, number>;
}

const HUBS = [
  {
    to: '/kiem-tien-tu-vuon',
    icon: Coins,
    vi: 'Kinh Tế Xanh',
    en: 'Green Economy',
    zh: '绿色经济',
    descVi: 'Vườn ươm, chế biến dược liệu, setup ban công, rau mầm, nông nghiệp thông minh.',
    descEn: 'Nurseries, herbal processing, balcony setups, microgreens, smart farming.',
    descZh: '苗圃育苗、草药加工、阳台设计、微菜种植与智慧农业。',
  },
  {
    to: '/bds-da-dung',
    icon: Building2,
    vi: 'BĐS Đa Dụng',
    en: 'Multi-use Estates',
    zh: '多用途生态地产',
    descVi: 'Pháp lý đất vườn, mô hình khai thác, kiến trúc sinh thái và tài chính.',
    descEn: 'Garden land law, operating models, eco-architecture and finance.',
    descZh: '农地法规、运营模式、生态建筑与财务评估。',
  },
  {
    to: '/lich-nong-vu',
    icon: CalendarDays,
    vi: 'Lịch Nông Vụ',
    en: 'Seasonal Calendar',
    zh: '农事历',
    descVi: 'Lịch gieo trồng 12 tháng cho ba miền Bắc, Trung, Nam.',
    descEn: '12-month planting calendar for northern, central and southern Vietnam.',
    descZh: '越南北部、中部、南部 12 个月种植农事历。',
  },
];

export const HomeCategoryGrid: React.FC<HomeCategoryGridProps> = ({ categories, countByCategory }) => {
  const { isEn } = useLanguage();

  return (
    <section aria-labelledby="home-categories-title" className="space-y-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="home-categories-title" className="font-serif text-2xl font-bold text-forest-950 dark:text-cream-50 sm:text-3xl">
            {tx({ vi: "Khám phá theo chuyên mục", en: "Explore by topic", zh: "按主题探索" })}
          </h2>
          <p className="mt-1 text-sm text-forest-700 dark:text-forest-300">
            {tx({
              vi: `${categories.length} chuyên mục bách khoa và 3 chuyên trang chuyên sâu.`,
              en: `${categories.length} encyclopedia categories and 3 in-depth hubs.`,
              zh: `${categories.length} 个百科分类与 3 大专题中心。`,
            })}
          </p>
        </div>
      </div>

      <ul className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 xl:grid-cols-5">
        {categories.map((cat) => {
          const count = countByCategory[cat.id] || 0;
          return (
            <li key={cat.id}>
              <Link
                to={cat.dedicatedPath}
                className="group flex h-full flex-col rounded-2xl border border-forest-100 bg-white p-3 sm:p-4 transition hover:-translate-y-0.5 hover:border-forest-300 hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-herbal-500/40 dark:border-forest-800 dark:bg-charcoal-900 dark:hover:border-forest-600"
              >
                <span className="flex items-center justify-between">
                  <span className="text-xl sm:text-2xl" aria-hidden="true">{cat.icon}</span>
                  <span className="rounded-full bg-forest-50 px-2 py-0.5 text-xs font-semibold text-forest-700 dark:bg-charcoal-800 dark:text-forest-300">
                    {count} {tx({ vi: "bài", en: "profiles", zh: "篇文章" })}
                  </span>
                </span>
                <span className="mt-2 sm:mt-3 font-serif text-sm sm:text-base font-bold leading-snug text-forest-950 group-hover:text-forest-700 dark:text-cream-50 dark:group-hover:text-herbal-500">
                  {isEn ? cat.labelEn : cat.labelVi}
                </span>
                <span className="mt-1 hidden sm:block line-clamp-2 text-[13px] leading-relaxed text-forest-700 dark:text-forest-300">
                  {isEn ? cat.summaryEn || cat.descriptionEn : cat.summaryVi || cat.descriptionVi}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {HUBS.map((hub) => {
          const Icon = hub.icon;
          return (
            <li key={hub.to}>
              <Link
                to={hub.to}
                className="group flex h-full items-start gap-3 rounded-2xl border border-forest-100 bg-forest-900 p-4 text-white transition hover:bg-forest-950 focus:outline-none focus-visible:ring-4 focus-visible:ring-herbal-500/40 dark:border-forest-800"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <Icon className="h-5 w-5 text-herbal-500" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 font-serif text-base font-bold">
                    {tx({ vi: hub.vi, en: hub.en, zh: hub.zh })}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-relaxed text-forest-100/85">
                    {tx({ vi: hub.descVi, en: hub.descEn, zh: hub.descZh })}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
