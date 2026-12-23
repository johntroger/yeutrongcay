import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  ChevronRight,
  Clock,
  Cpu,
  Newspaper,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.tsx';
import {
  CADENCE_META,
  getAgritechNewsList,
  getCadenceLabel,
} from '../../services/agritechNewsService.ts';
import type { NewsCadence } from '../../types/agritechNews.ts';
import { tx } from '../../utils/localeUtils.ts';

/** Khối Tin tức Nông nghiệp Công nghệ cao trên trang chủ. */
export const HomeAgritechNews: React.FC = () => {
  const { language: lang, zhContentRev } = useLanguage();
  const latestNews = useMemo(() => getAgritechNewsList(lang).slice(0, 4), [lang, zhContentRev]);

  return (
    <section
      aria-labelledby="home-agritech-news-title"
      className="bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-forest-800 p-5 sm:p-6 shadow-xs"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-4 border-b border-forest-100 dark:border-forest-800 mb-5 gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-white bg-forest-900 dark:bg-herbal-600 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
              <Newspaper className="w-3 h-3 text-herbal-400 dark:text-white" />
              {tx({ vi: "TIN NÔNG NGHIỆP CNC", en: "AGRITECH NEWS", zh: "AGRITECH 资讯" })}
            </span>
            <h2
              id="home-agritech-news-title"
              className="text-lg sm:text-xl font-serif font-bold text-forest-950 dark:text-cream-100 tracking-tight"
            >
              {tx({ vi: "Bản Tin Nông Nghiệp Công Nghệ Cao — Ngày, Tuần, Tháng, Năm", en: "High-Tech Agriculture Briefings — Daily, Weekly, Monthly & Annual", zh: "高科技农业简报 — 日报、周报、月报与年报" })}
            </h2>
          </div>
          <p className="text-xs text-forest-700 dark:text-slate-400 mt-1">
            {tx({ vi: "Tổng hợp dữ liệu chuẩn hóa kèm biểu đồ tương tác về IoT, nhà màng thủy canh, AI/drone, công nghệ sinh học và chuỗi lạnh.", en: "Standardized data synthesis with interactive SVG charts across IoT, hydroponic greenhouses, AI/drones, biotech, and cold chain.", zh: "整合物联网、水培温室、AI/无人机、生物技术和冷链的标准化数据合成与互动SVG图表。" })}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {(['daily', 'weekly', 'monthly', 'yearly'] as NewsCadence[]).map((cad) => (
            <Link
              key={cad}
              to={CADENCE_META[cad].path}
              className="px-2.5 py-1.5 rounded-lg border border-forest-200 dark:border-forest-700 bg-forest-50 dark:bg-charcoal-800 hover:border-herbal-600 dark:hover:border-herbal-500 hover:text-herbal-700 dark:hover:text-herbal-400 text-[11px] font-bold text-forest-800 dark:text-slate-200 transition-colors"
            >
              {getCadenceLabel(cad, lang)}
            </Link>
          ))}
          <Link
            to="/tin-nong-nghiep-cnc"
            className="inline-flex items-center gap-1 text-xs font-bold text-white bg-forest-900 hover:bg-forest-800 dark:bg-herbal-600 dark:hover:bg-herbal-500 px-3 py-1.5 rounded-lg transition-colors"
          >
            <span>{tx({ vi: "Xem tất cả", en: "View Hub", zh: "查看目录" })}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {latestNews.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {(() => {
            const lead = latestNews[0];
            const rest = latestNews.slice(1);
            return (
              <>
                <Link
                  to={`/tin-nong-nghiep-cnc/${lead.slug}`}
                  className={`${
                    rest.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'
                  } group rounded-2xl border border-forest-100 dark:border-forest-800 bg-forest-50/50 dark:bg-charcoal-800/60 hover:bg-white dark:hover:bg-charcoal-800 hover:border-herbal-600 dark:hover:border-herbal-500 p-5 flex flex-col justify-between gap-4 transition-all`}
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${
                          CADENCE_META[lead.cadence].badgeClass
                        }`}
                      >
                        {getCadenceLabel(lead.cadence, lang, true)} • {lead.period_key}
                      </span>
                      <span className="text-forest-600 dark:text-slate-400 tabular-nums text-[11px]">
                        {lead.published_at.slice(0, 10)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-forest-600 dark:text-slate-400">
                        <Clock className="w-3 h-3" /> {lead.reading_minutes} {tx({ vi: "phút", en: "min", zh: "分钟" })}
                      </span>
                      {lead.chart_count > 0 && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-herbal-700 dark:text-herbal-300 bg-herbal-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                          <BarChart3 className="w-3 h-3" />
                          {lead.chart_count} {tx({ vi: "biểu đồ", en: "charts", zh: "图表" })}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-serif font-bold text-forest-950 dark:text-cream-100 group-hover:text-herbal-700 dark:group-hover:text-herbal-400 leading-snug">
                      {lead.title}
                    </h3>
                    <p className="text-xs text-forest-700 dark:text-slate-300 leading-relaxed line-clamp-2">
                      {lead.tldr || lead.excerpt}
                    </p>
                  </div>

                  {lead.kpi_strip.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-forest-100 dark:border-forest-700/70">
                      {lead.kpi_strip.slice(0, 4).map((kpi) => (
                        <div
                          key={kpi.label}
                          className="min-w-0 p-2 rounded-lg bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800"
                        >
                          <div className="text-[10px] text-forest-600 dark:text-slate-400 truncate">
                            {kpi.label}
                          </div>
                          <div className="font-mono text-xs sm:text-sm font-bold text-forest-950 dark:text-cream-100 tabular-nums">
                            {kpi.value}
                          </div>
                          {kpi.change && (
                            <div
                              className={`text-[10px] font-semibold flex min-w-0 items-center gap-0.5 ${
                                kpi.trend === 'down'
                                  ? 'text-rose-600 dark:text-rose-400'
                                  : kpi.trend === 'up'
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-forest-600 dark:text-slate-400'
                              }`}
                            >
                              {kpi.trend === 'up' && <TrendingUp className="w-2.5 h-2.5 shrink-0" />}
                              {kpi.trend === 'down' && <TrendingDown className="w-2.5 h-2.5 shrink-0" />}
                              <span className="truncate">{kpi.change}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </Link>

                {rest.length > 0 && (
                  <div className="lg:col-span-5 flex flex-col gap-2.5">
                    {rest.map((item) => (
                      <Link
                        key={item.slug}
                        to={`/tin-nong-nghiep-cnc/${item.slug}`}
                        className="flex-1 rounded-xl border border-forest-100 dark:border-forest-800 bg-white dark:bg-charcoal-800/40 hover:border-herbal-600 dark:hover:border-herbal-500 p-3.5 flex flex-col justify-between gap-1.5 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${
                              CADENCE_META[item.cadence].badgeClass
                            }`}
                          >
                            {getCadenceLabel(item.cadence, lang, true)} • {item.period_key}
                          </span>
                          <span className="text-[11px] text-forest-600 dark:text-slate-400 tabular-nums">
                            {item.published_at.slice(0, 10)}
                          </span>
                        </div>
                        <h3 className="text-xs sm:text-sm font-bold text-forest-950 dark:text-cream-100 hover:text-herbal-700 dark:hover:text-herbal-400 line-clamp-2 leading-snug">
                          {item.title}
                        </h3>
                      </Link>
                    ))}
                  </div>
                )}
              </>
            );
          })()}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-forest-200 dark:border-forest-700 bg-forest-50/50 dark:bg-charcoal-800/40 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-start gap-3 text-center sm:text-left">
            <div className="hidden sm:flex w-10 h-10 rounded-xl bg-forest-900 dark:bg-herbal-600 text-white items-center justify-center shrink-0">
              <BarChart3 className="w-5 h-5 text-herbal-400 dark:text-white" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-forest-950 dark:text-cream-100">
                {tx({ vi: "Chuyên mục Tin Nông nghiệp Công nghệ cao đã sẵn sàng xuất bản định kỳ", en: "High-Tech Agriculture News hub is live and ready for scheduled editions", zh: "高科技农业资讯目录已上线，随时发布定期版本" })}
              </h3>
              <p className="text-xs text-forest-700 dark:text-slate-400">
                {tx({ vi: "Các bản tin song ngữ Việt–Anh theo ngày, tuần, tháng, năm kèm biểu đồ tương tác, FAQ và câu hỏi tích điểm Karma sẽ hiển thị tại đây.", en: "Daily, Weekly, Monthly, and Annual bilingual briefings with interactive charts, FAQs, and Karma quizzes will appear here.", zh: "包含互动图表、常见问题和 Karma 积分问答的每日、每周、每月和每年双语简报将在此显示。" })}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              to="/tin-nong-nghiep-cnc"
              className="px-3.5 py-2 rounded-xl bg-forest-900 hover:bg-forest-800 dark:bg-herbal-600 dark:hover:bg-herbal-500 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <Newspaper className="w-3.5 h-3.5" />
              {tx({ vi: "Mở chuyên mục", en: "Open News Hub", zh: "打开资讯目录" })}
            </Link>
            <Link
              to="/san-agritech"
              className="px-3.5 py-2 rounded-xl border border-forest-200 dark:border-forest-700 bg-white dark:bg-charcoal-900 hover:border-herbal-600 text-forest-900 dark:text-cream-100 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <Cpu className="w-3.5 h-3.5 text-herbal-600 dark:text-herbal-400" />
              {tx({ vi: "Sàn Agritech", en: "Agritech Directory", zh: "Agritech 目录" })}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </section>
  );
};
