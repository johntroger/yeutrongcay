import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import type { RegionKey } from '../data/seasonalCalendar.ts';
import type { Crop } from '../data/cropCalendar.ts';
import { CALENDAR_FAQS, CALENDAR_SEO } from '../data/cropCalendarContent.ts';
import { REGIONS } from '../engines/calendar/cropCalendarEngine.ts';
import { CalendarHero } from '../features/calendar/CalendarHero.tsx';
import { SowThisMonth } from '../features/calendar/SowThisMonth.tsx';
import { CropMatrix } from '../features/calendar/CropMatrix.tsx';
import { CropDialog } from '../features/calendar/CropDialog.tsx';
import { MonthTasks } from '../features/calendar/MonthTasks.tsx';
import { HarvestPlanner } from '../features/calendar/HarvestPlanner.tsx';
import { SolarTerms } from '../features/calendar/SolarTerms.tsx';
import { MethodAndFaq } from '../features/calendar/MethodAndFaq.tsx';
import { saveCropToGarden } from '../features/calendar/gardenActions.ts';
import { L } from '../features/calendar/shared.tsx';
import { useSEO } from '../utils/useSEO.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { tx, withLocalePrefix } from '../utils/localeUtils.ts';

const GardenThisMonth = lazy(() => import('../features/calendar/GardenThisMonth.tsx'));

const TASKS_KEY = 'ytc_calendar_completed_tasks_v1';
const REGION_KEY = 'ytc_calendar_region_v1';

const asRegion = (v: string | null): RegionKey | null => (REGIONS.includes(v as RegionKey) ? (v as RegionKey) : null);

function read<T>(fn: () => T, fallback: T): T {
  try {
    return fn();
  } catch {
    return fallback;
  }
}

/** Chỉ hiện con khi người đọc cuộn gần tới */
const WhenNear: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (near || !ref.current) return;
    const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && setNear(true), { rootMargin: '300px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [near]);
  return (
    <div ref={ref} className={near ? '' : 'min-h-[600px]'}>
      {near && children}
    </div>
  );
};

export const SeasonalCalendarPage: React.FC = () => {
  const { t, language } = useLanguage();
  const [params, setParams] = useSearchParams();
  const today = useMemo(() => new Date(), []);

  const queryMonth = Number(params.get('month') || params.get('thang'));
  const month = Number.isInteger(queryMonth) && queryMonth >= 1 && queryMonth <= 12 ? queryMonth : today.getMonth() + 1;
  const [savedRegion, setSavedRegion] = useState<RegionKey>(() => asRegion(read(() => localStorage.getItem(REGION_KEY), null)) ?? 'north');
  const region = asRegion(params.get('region') || params.get('mien')) ?? savedRegion;

  const [done, setDone] = useState<Record<string, boolean>>(() => read(() => JSON.parse(localStorage.getItem(TASKS_KEY) || '{}') || {}, {}));
  const [openCrop, setOpenCrop] = useState<Crop | null>(null);
  const [plannerCrop, setPlannerCrop] = useState('cai-ngot');
  const [gardenRevision, setGardenRevision] = useState(0);
  const [notice, setNotice] = useState<{ text: string; garden?: boolean } | null>(null);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 6000);
    return () => clearTimeout(timer);
  }, [notice]);

  const setQuery = (m: number, r: RegionKey) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete('thang');
        next.delete('mien');
        next.set('month', String(m));
        next.set('region', r);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );

  const changeRegion = (r: RegionKey) => {
    setSavedRegion(r);
    read(() => localStorage.setItem(REGION_KEY, r), undefined);
    setQuery(month, r);
  };

  const toggleTask = (key: string) =>
    setDone((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      read(() => localStorage.setItem(TASKS_KEY, JSON.stringify(next)), undefined);
      return next;
    });

  const share = async () => {
    const url = `${window.location.origin}${withLocalePrefix('/lich-nong-vu', language)}?month=${month}&region=${region}`;
    try {
      await navigator.clipboard.writeText(url);
      setNotice({ text: tx({ vi: 'Đã chép liên kết tới tháng và miền này.', en: 'Link to this month and region copied.', zh: '已复制该月份和地区的链接。' }) });
    } catch {
      setNotice({ text: tx({ vi: `Trình duyệt chặn sao chép. Liên kết: ${url}`, en: `Copying was blocked. Link: ${url}`, zh: `浏览器阻止了复制。链接：${url}` }) });
    }
  };

  const onAdded = useCallback((name: string, ok: boolean) => {
    if (ok) setGardenRevision((n) => n + 1);
    setNotice(
      ok
        ? { text: tx({ vi: `Đã thêm ${name} vào vườn.`, en: `${name} added to your garden.`, zh: `已将${name}加入花园。` }), garden: true }
        : { text: tx({ vi: 'Chưa lưu được vì trình duyệt không cho ghi dữ liệu.', en: 'Could not save because the browser blocked storage.', zh: '浏览器禁止存储，未能保存。' }) },
    );
  }, []);

  const addCrop = async (crop: Crop, sow: Date) => {
    setOpenCrop(null);
    onAdded(L(crop.name), await saveCropToGarden(crop, sow));
  };

  const planCrop = (crop: Crop) => {
    setOpenCrop(null);
    setPlannerCrop(crop.id);
    // Đợi hộp thoại đóng rồi mới cuộn, vì đóng dialog sẽ trả tiêu điểm về nút cũ
    requestAnimationFrame(() => document.getElementById('kip-tet')?.scrollIntoView());
  };

  const jsonLdSchemas = useMemo(() => {
    const url = `https://yeutrongcay.com${withLocalePrefix('/lich-nong-vu', language)}`;
    const home = `https://yeutrongcay.com${withLocalePrefix('/', language)}`;
    const inLanguage = language === 'zh' ? 'zh-Hans' : language;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: L(CALENDAR_SEO.title).split(' | ')[0],
        description: L(CALENDAR_SEO.description),
        url,
        inLanguage,
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'Web',
        isAccessibleForFree: true,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage,
        mainEntity: CALENDAR_FAQS.map((f) => ({ '@type': 'Question', name: L(f.q), acceptedAnswer: { '@type': 'Answer', text: L(f.a) } })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' }), item: home },
          { '@type': 'ListItem', position: 2, name: tx({ vi: 'Lịch nông vụ', en: 'Planting calendar', zh: '种植日历' }), item: url },
        ],
      },
    ];
  }, [language]);

  useSEO({ title: L(CALENDAR_SEO.title), description: L(CALENDAR_SEO.description), jsonLdSchemas });

  return (
    <div className="min-h-screen bg-cream-100 transition-colors dark:bg-charcoal-900">
      <div className="mx-auto w-full max-w-[1280px] space-y-14 px-4 pb-20 pt-6 sm:px-6 lg:space-y-20 lg:px-8">
        <div className="space-y-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400">
            <Link to="/" className="flex items-center gap-1 hover:text-forest-950 dark:hover:text-cream-100">
              <Home className="h-4 w-4" aria-hidden="true" />
              {t('plantDetail.breadcrumbHome')}
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span aria-current="page" className="font-bold text-forest-950 dark:text-cream-50">
              {tx({ vi: 'Lịch nông vụ', en: 'Planting calendar', zh: '种植日历' })}
            </span>
          </nav>
          <CalendarHero month={month} region={region} today={today} onMonth={(m) => setQuery(m, region)} onRegion={changeRegion} onShare={share} />
        </div>
        <SowThisMonth month={month} region={region} onOpenCrop={setOpenCrop} />
        <MonthTasks month={month} region={region} today={today} done={done} onToggle={toggleTask} />
        <HarvestPlanner region={region} today={today} cropId={plannerCrop} onCrop={setPlannerCrop} onOpenCrop={setOpenCrop} onAdd={addCrop} />
        <CropMatrix month={month} region={region} onOpenCrop={setOpenCrop} />
        <WhenNear>
          <Suspense fallback={<div className="min-h-[600px]" />}>
            <GardenThisMonth month={month} region={region} revision={gardenRevision} onAdded={onAdded} />
          </Suspense>
        </WhenNear>
        <SolarTerms month={month} today={today} />
        <MethodAndFaq />
      </div>

      <CropDialog crop={openCrop} month={month} region={region} onClose={() => setOpenCrop(null)} onAdd={(c) => addCrop(c, today)} onPlan={planCrop} />

      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-24 z-50 md:bottom-6 flex justify-center">
        {notice && (
          <p className="pointer-events-auto flex max-w-lg flex-wrap items-center gap-x-4 gap-y-1 [overflow-wrap:anywhere] rounded-2xl bg-forest-950 px-5 py-3 text-sm text-white shadow-lg dark:border dark:border-white/20">
            {notice.text}
            {notice.garden && (
              <Link to="/vuon-cua-toi" className="font-bold underline underline-offset-4">
                {tx({ vi: 'Xem vườn', en: 'View garden', zh: '查看花园' })}
              </Link>
            )}
          </p>
        )}
      </div>
    </div>
  );
};
