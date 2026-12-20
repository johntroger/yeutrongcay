import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ExternalLink,
  MapPin,
  Handshake,
  Users,
  Globe2,
  Building2,
  Cpu,
  Wrench,
} from 'lucide-react';
import { AgritechCompany, AgritechCompanyType } from '../../types/agritech.ts';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { overlayZhAgritechCompany } from '../../services/zhContentService.ts';

interface AgritechCardProps {
  company: AgritechCompany;
}

const typeBadgeColors: Record<AgritechCompanyType, string> = {
  'Tập đoàn Nông nghiệp CNC':
    'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  'Startup Agritech':
    'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800',
  'Giải pháp & Thiết bị':
    'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800',
  'Đa quốc gia tại VN':
    'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
};

const typeEnMap: Record<AgritechCompanyType, string> = {
  'Tập đoàn Nông nghiệp CNC': 'High-Tech Group',
  'Startup Agritech': 'Agritech Startup',
  'Giải pháp & Thiết bị': 'Tech & Equipment',
  'Đa quốc gia tại VN': 'Global in VN',
};

const typeZhMap: Record<AgritechCompanyType, string> = {
  'Tập đoàn Nông nghiệp CNC': '高科技农业集团',
  'Startup Agritech': 'Agritech 创企',
  'Giải pháp & Thiết bị': '方案与设备',
  'Đa quốc gia tại VN': '在越跨国企业',
};

const monogramColors = [
  'bg-forest-700',
  'bg-emerald-600',
  'bg-teal-600',
  'bg-herbal-700',
  'bg-sky-700',
  'bg-amber-600',
  'bg-indigo-600',
  'bg-terracotta-600',
];

const hashSlug = (s: string) =>
  s.split('').reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

const getHost = (url: string) => {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
};

export const AgritechLogo: React.FC<{
  name: string;
  slug: string;
  url: string;
  size?: 'sm' | 'lg';
}> = ({ name, slug, url, size = 'sm' }) => {
  const [failed, setFailed] = useState(false);
  const host = getHost(url);
  const initials = name
    .replace(/\(.*?\)/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  const boxClass =
    size === 'lg' ? 'w-14 h-14 rounded-2xl text-lg' : 'w-10 h-10 rounded-lg text-sm';
  const imgClass = size === 'lg' ? 'w-8 h-8' : 'w-6 h-6';

  if (!host || failed) {
    return (
      <span
        aria-hidden="true"
        className={`${boxClass} shrink-0 ${monogramColors[hashSlug(slug) % monogramColors.length]} text-white font-black flex items-center justify-center shadow-sm`}
      >
        {initials || 'AT'}
      </span>
    );
  }

  return (
    <span
      className={`${boxClass} shrink-0 bg-white border border-forest-200/80 dark:border-forest-700 flex items-center justify-center overflow-hidden shadow-sm`}
    >
      <img
        src={`https://www.google.com/s2/favicons?domain=${host}&sz=64`}
        alt=""
        width={size === 'lg' ? 32 : 24}
        height={size === 'lg' ? 32 : 24}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className={`${imgClass} object-contain`}
      />
    </span>
  );
};

export const AgritechCard: React.FC<AgritechCardProps> = ({ company: rawCompany }) => {
  const { isEn, language, zhContentRev: _zhRev } = useLanguage();
  const company = overlayZhAgritechCompany(rawCompany, language);
  const detailPath = `/san-agritech/${company.slug}`;
  const categoryLabel = isEn ? company.categoryEn : company.category;
  const excerptText = isEn ? company.excerptEn : company.excerpt;
  const solutionsList = isEn ? company.solutionsEn : company.solutions;
  const host = getHost(company.officialUrl).replace(/^www\./, '');
  const typeLabel = language === 'zh' ? typeZhMap[company.companyType] : isEn ? typeEnMap[company.companyType] : company.companyType;

  const TypeIcon =
    company.companyType === 'Đa quốc gia tại VN'
      ? Globe2
      : company.companyType === 'Startup Agritech'
        ? Cpu
        : company.companyType === 'Giải pháp & Thiết bị'
          ? Wrench
          : Building2;

  return (
    <article className="group relative bg-white dark:bg-charcoal-900 border border-forest-200/80 dark:border-forest-800 hover:border-herbal-600 dark:hover:border-herbal-500 focus-within:border-herbal-600 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-150 flex flex-col p-3.5 gap-2.5">
      {/* Header: logo + name */}
      <div className="flex items-start gap-2.5">
        <AgritechLogo name={company.name} slug={company.slug} url={company.officialUrl} />
        <div className="min-w-0 flex-1">
          <h3 className="text-xs sm:text-sm font-extrabold text-forest-950 dark:text-cream-50 leading-snug line-clamp-2 group-hover:text-herbal-700 dark:group-hover:text-herbal-400 transition-colors">
            <Link
              to={detailPath}
              className="after:absolute after:inset-0 after:rounded-xl focus:outline-none"
              title={company.name}
            >
              {company.name}
            </Link>
          </h3>
          <p
            className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 truncate mt-0.5"
            title={categoryLabel}
          >
            {categoryLabel}
          </p>
        </div>
      </div>

      {/* Concise summary */}
      <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed flex-1">
        {excerptText}
      </p>

      {/* Top solutions pills (2 max) */}
      <div className="flex flex-wrap gap-1">
        {solutionsList.slice(0, 2).map((sol) => (
          <span
            key={sol}
            className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-forest-50 dark:bg-charcoal-800 text-forest-800 dark:text-cream-100 border border-forest-100 dark:border-forest-800 truncate max-w-[160px]"
          >
            {sol}
          </span>
        ))}
        {solutionsList.length > 2 && (
          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-cream-200 dark:bg-charcoal-800 text-slate-500 dark:text-slate-400">
            +{solutionsList.length - 2}
          </span>
        )}
      </div>

      {/* Signals / Badges */}
      <div className="flex flex-wrap gap-1 text-[9px] font-bold uppercase tracking-wide">
        {company.featured && (
          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-herbal-600 text-white">
            <Sparkles className="w-2.5 h-2.5" />
            {tx({ vi: "Nổi bật", en: "Featured", zh: "精选" })}
          </span>
        )}
        <span
          className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border ${typeBadgeColors[company.companyType]}`}
        >
          <TypeIcon className="w-2.5 h-2.5" />
          {typeLabel}
        </span>
        {company.transferReady && (
          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-forest-50 text-forest-800 border border-forest-200 dark:bg-forest-900/50 dark:text-herbal-300 dark:border-forest-700">
            <Handshake className="w-2.5 h-2.5" />
            {tx({ vi: "Chuyển giao", en: "Partner-ready", zh: "可转让" })}
          </span>
        )}
      </div>

      {/* Footer: Region + Size + Direct Official Website Link */}
      <div className="pt-2.5 border-t border-forest-100 dark:border-forest-800 flex items-center justify-between gap-2 text-[10px]">
        <div className="flex items-center gap-2 min-w-0 text-slate-500 dark:text-slate-400 font-medium">
          <span
            className="inline-flex items-center gap-1 truncate"
            title={company.regions.join(', ')}
          >
            <MapPin className="w-3 h-3 text-terracotta-500 shrink-0" />
            <span className="truncate">{company.headquarters}</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-0.5 text-slate-400 dark:text-slate-500 shrink-0">
            <Users className="w-3 h-3" />
            <span>{company.companySize.split(' ')[0]}</span>
          </span>
        </div>

        <a
          href={company.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="relative z-10 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-herbal-50 hover:bg-herbal-600 text-herbal-700 hover:text-white border border-herbal-200 hover:border-herbal-600 dark:bg-emerald-950/60 dark:hover:bg-herbal-600 dark:text-herbal-300 dark:hover:text-white dark:border-emerald-800 font-bold transition-colors shrink-0"
          title={`${tx({ vi: "Truy cập website chính thức", en: "Visit official website", zh: "访问官方网站" })}: ${host}`}
        >
          <span>Website</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </article>
  );
};
