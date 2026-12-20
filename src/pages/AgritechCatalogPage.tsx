import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  Filter,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  RotateCcw,
  SlidersHorizontal,
  X,
  Check,
  Sparkles,
  Cpu,
  Handshake,
  MapPin,
  Globe2,
  Users,
  Link2,
  Coins,
  Sprout,
} from 'lucide-react';
import { AgritechCard } from '../components/agritech/AgritechCard.tsx';
import { agritechCompanies, agritechCategories } from '../data/agritech/index.ts';
import { useSEO } from '../utils/useSEO.ts';
import { matchAgritechCompany } from '../utils/agritechSearch.ts';
import {
  AgritechCompany,
  AgritechCompanySize,
  AgritechCompanyType,
  AgritechRegion,
} from '../types/agritech.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { tx } from '../utils/localeUtils.ts';
import { overlayZhAgritechCategory, overlayZhAgritechCompany } from '../services/zhContentService.ts';

const REGION_OPTIONS: AgritechRegion[] = [
  'TP.HCM & Đông Nam Bộ',
  'Hà Nội & ĐB Sông Hồng',
  'Tây Nguyên & Lâm Đồng',
  'ĐB Sông Cửu Long',
  'Miền Trung',
  'Toàn quốc',
];

const TYPE_OPTIONS: AgritechCompanyType[] = [
  'Tập đoàn Nông nghiệp CNC',
  'Startup Agritech',
  'Giải pháp & Thiết bị',
  'Đa quốc gia tại VN',
];

const SIZE_OPTIONS: AgritechCompanySize[] = [
  'Large (200+)',
  'Mid-size (50–200)',
  'Startup / SME (< 50)',
];

const SORT_OPTIONS = ['featured', 'name', 'oldest', 'size'] as const;
type SortKey = (typeof SORT_OPTIONS)[number];
type FlagKey = 'featured' | 'transfer';
type GroupKey = 'cat' | 'region' | 'type' | 'size' | FlagKey;

interface Filters {
  q: string;
  cat: string[];
  region: string[];
  type: string[];
  size: string[];
  featured: boolean;
  transfer: boolean;
}

const splitParam = (v: string | null) =>
  v
    ? v
        .split(',')
        .map((x) => x.trim())
        .filter(Boolean)
    : [];

const sizeRank = (s: AgritechCompanySize) =>
  s === 'Large (200+)' ? 0 : s === 'Mid-size (50–200)' ? 1 : 2;

function companyHasCategory(c: AgritechCompany, catSlug: string): boolean {
  return (
    c.categorySlug === catSlug ||
    Boolean(c.secondaryCategories?.includes(catSlug as AgritechCompany['categorySlug']))
  );
}

function matchesFilters(
  c: AgritechCompany,
  filters: Filters,
  searchOk: boolean,
  skip?: GroupKey,
): boolean {
  if (!searchOk) return false;
  if (skip !== 'cat' && filters.cat.length && !filters.cat.some((cat) => companyHasCategory(c, cat))) {
    return false;
  }
  if (
    skip !== 'region' &&
    filters.region.length &&
    !filters.region.some((r) => c.regions.includes(r as AgritechRegion))
  ) {
    return false;
  }
  if (skip !== 'type' && filters.type.length && !filters.type.includes(c.companyType)) {
    return false;
  }
  if (skip !== 'size' && filters.size.length && !filters.size.includes(c.companySize)) {
    return false;
  }
  if (skip !== 'featured' && filters.featured && !c.featured) return false;
  if (skip !== 'transfer' && filters.transfer && !c.transferReady) return false;
  return true;
}

const CheckBox: React.FC<{ on: boolean }> = ({ on }) => (
  <span
    className={`w-3.5 h-3.5 border rounded flex items-center justify-center shrink-0 ${
      on
        ? 'border-herbal-600 bg-herbal-600 text-white'
        : 'border-forest-300 dark:border-forest-700 bg-white dark:bg-charcoal-800'
    }`}
  >
    {on && <Check className="w-2.5 h-2.5 stroke-[3]" />}
  </span>
);

const OptionRow: React.FC<{
  on: boolean;
  label: React.ReactNode;
  count: number;
  onClick: () => void;
  title?: string;
}> = ({ on, label, count, onClick, title }) => {
  const disabled = !on && count === 0;
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={on}
      disabled={disabled}
      title={title}
      onClick={onClick}
      className={`w-full flex items-center gap-2 py-1 px-1.5 rounded text-left transition-colors ${
        on
          ? 'text-herbal-700 dark:text-herbal-300 font-bold bg-herbal-50 dark:bg-emerald-950/60'
          : disabled
            ? 'text-slate-400 dark:text-slate-600 cursor-not-allowed'
            : 'text-slate-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-charcoal-800 hover:text-herbal-700 dark:hover:text-herbal-400'
      }`}
    >
      <CheckBox on={on} />
      <span className="flex-1 min-w-0 truncate">{label}</span>
      <span
        className={`text-[10px] tabular-nums ${
          on ? 'text-herbal-700 dark:text-herbal-300' : 'text-slate-400 dark:text-slate-500'
        }`}
      >
        {count}
      </span>
    </button>
  );
};

const GroupTitle: React.FC<{
  vi: string;
  en: string;
  selected?: number;
  onClear?: () => void;
  isEn: boolean;
}> = ({ vi, en, selected, onClear, isEn }) => (
  <div className="flex items-center justify-between mb-2">
    <h4 className="text-xs font-bold uppercase text-forest-950 dark:text-cream-100">
      {isEn ? en : vi}
      {selected ? <span className="ml-1 text-herbal-600 dark:text-herbal-400">({selected})</span> : null}
    </h4>
    {selected && onClear ? (
      <button
        type="button"
        onClick={onClear}
        className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 hover:text-herbal-700 dark:hover:text-herbal-400"
      >
        {tx({ vi: "Bỏ chọn", en: "Clear", zh: "清除" })}
      </button>
    ) : null}
  </div>
);

export const AgritechCatalogPage: React.FC = () => {
  const { isEn, language, zhContentRev } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [showAllCats, setShowAllCats] = useState(false);
  const [copied, setCopied] = useState(false);
  const itemsPerPage = 24;

  const filters: Filters = useMemo(
    () => ({
      q: searchParams.get('q') || '',
      cat: splitParam(searchParams.get('cat')),
      region: splitParam(searchParams.get('region')),
      type: splitParam(searchParams.get('type')),
      size: splitParam(searchParams.get('size')),
      featured: searchParams.get('featured') === '1',
      transfer: searchParams.get('transfer') === '1',
    }),
    [searchParams],
  );

  const sortParam = searchParams.get('sort') as SortKey | null;
  const sortBy: SortKey = sortParam && SORT_OPTIONS.includes(sortParam) ? sortParam : 'featured';
  const pageParam = parseInt(searchParams.get('page') || '1', 10);

  const [searchInput, setSearchInput] = useState(filters.q);
  useEffect(() => {
    setSearchInput(filters.q);
  }, [filters.q]);

  const updateParams = useCallback(
    (mutate: (p: URLSearchParams) => void, keepPage = false) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          mutate(next);
          if (!keepPage) next.delete('page');
          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  useEffect(() => {
    if (searchInput === filters.q) return;
    const id = window.setTimeout(() => {
      updateParams((p) => {
        if (searchInput.trim()) p.set('q', searchInput);
        else p.delete('q');
      });
    }, 300);
    return () => window.clearTimeout(id);
  }, [searchInput, filters.q, updateParams]);

  const toggleListValue = (key: 'cat' | 'region' | 'type' | 'size', value: string) =>
    updateParams((p) => {
      const cur = splitParam(p.get(key));
      const next = cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value];
      if (next.length) p.set(key, next.join(','));
      else p.delete(key);
    });

  const toggleFlag = (key: FlagKey) =>
    updateParams((p) => {
      if (p.get(key) === '1') p.delete(key);
      else p.set(key, '1');
    });

  const setSort = (s: SortKey) =>
    updateParams((p) => {
      if (s === 'featured') p.delete('sort');
      else p.set('sort', s);
    });

  const setPage = (n: number) => {
    updateParams((p) => {
      if (n <= 1) p.delete('page');
      else p.set('page', String(n));
    }, true);
    window.scrollTo(0, 0);
  };

  const handleClearFilters = () => {
    setSearchInput('');
    setSearchParams(sortBy === 'featured' ? {} : { sort: sortBy }, { replace: true });
  };

  const searchMap = useMemo(() => {
    const map = new Map<number, boolean>();
    for (const c of agritechCompanies) {
      map.set(c.id, matchAgritechCompany(c, filters.q));
    }
    return map;
  }, [filters.q]);

  const localizedCategories = useMemo(
    () => agritechCategories.map((c) => overlayZhAgritechCategory(c, language)),
    [language, zhContentRev],
  );
  const localizedCompanies = useMemo(
    () => agritechCompanies.map((c) => overlayZhAgritechCompany(c, language)),
    [language, zhContentRev],
  );
  const filteredCompanies = useMemo(() => {
    const list = localizedCompanies.filter((c) =>
      matchesFilters(c, filters, Boolean(searchMap.get(c.id))),
    );
    const sorted = [...list];
    if (sortBy === 'name') {
      sorted.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
    } else if (sortBy === 'oldest') {
      sorted.sort((a, b) => (a.foundedYear || 2099) - (b.foundedYear || 2099));
    } else if (sortBy === 'size') {
      sorted.sort(
        (a, b) => sizeRank(a.companySize) - sizeRank(b.companySize) || a.name.localeCompare(b.name, 'vi'),
      );
    } else {
      sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a.id - b.id);
    }
    return sorted;
  }, [filters, searchMap, sortBy, localizedCompanies]);

  const counts = useMemo(() => {
    const cat: Record<string, number> = {};
    const region: Record<string, number> = {};
    const type: Record<string, number> = {};
    const size: Record<string, number> = {};
    let featured = 0;
    let transfer = 0;

    for (const c of agritechCompanies) {
      const sOk = Boolean(searchMap.get(c.id));
      if (matchesFilters(c, filters, sOk, 'cat')) {
        const allCats = new Set<string>([c.categorySlug, ...(c.secondaryCategories || [])]);
        for (const catSlug of allCats) {
          cat[catSlug] = (cat[catSlug] || 0) + 1;
        }
      }
      if (matchesFilters(c, filters, sOk, 'region')) {
        for (const r of c.regions) {
          region[r] = (region[r] || 0) + 1;
        }
      }
      if (matchesFilters(c, filters, sOk, 'type')) {
        type[c.companyType] = (type[c.companyType] || 0) + 1;
      }
      if (matchesFilters(c, filters, sOk, 'size')) {
        size[c.companySize] = (size[c.companySize] || 0) + 1;
      }
      if (matchesFilters(c, filters, sOk, 'featured') && c.featured) featured += 1;
      if (matchesFilters(c, filters, sOk, 'transfer') && c.transferReady) transfer += 1;
    }

    return { cat, region, type, size, featured, transfer };
  }, [filters, searchMap]);

  const totalPages = Math.max(1, Math.ceil(filteredCompanies.length / itemsPerPage));
  const currentPage = Math.min(Math.max(1, Number.isNaN(pageParam) ? 1 : pageParam), totalPages);
  const paginatedCompanies = filteredCompanies.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const regionLabel = (r: AgritechRegion) => {
    if (language === 'vi') return r;
    if (language === 'zh') {
      if (r === 'TP.HCM & Đông Nam Bộ') return '胡志明市与东南部';
      if (r === 'Hà Nội & ĐB Sông Hồng') return '河内与红河三角洲';
      if (r === 'Tây Nguyên & Lâm Đồng') return '西原与林同省';
      if (r === 'ĐB Sông Cửu Long') return '湄公河三角洲';
      if (r === 'Miền Trung') return '越南中部';
      return '越南全国';
    }
    if (r === 'TP.HCM & Đông Nam Bộ') return 'HCMC & Southeast';
    if (r === 'Hà Nội & ĐB Sông Hồng') return 'Hanoi & Red River Delta';
    if (r === 'Tây Nguyên & Lâm Đồng') return 'Central Highlands & Lam Dong';
    if (r === 'ĐB Sông Cửu Long') return 'Mekong Delta';
    if (r === 'Miền Trung') return 'Central Vietnam';
    return 'Nationwide';
  };

  const typeLabel = (t: AgritechCompanyType) => {
    if (language === 'vi') return t;
    if (language === 'zh') {
      if (t === 'Tập đoàn Nông nghiệp CNC') return '高科技农业集团';
      if (t === 'Startup Agritech') return 'Agritech 创企';
      if (t === 'Giải pháp & Thiết bị') return '方案与设备';
      return '在越跨国企业';
    }
    if (t === 'Tập đoàn Nông nghiệp CNC') return 'High-Tech Agri Group';
    if (t === 'Startup Agritech') return 'Agritech Startup';
    if (t === 'Giải pháp & Thiết bị') return 'Solutions & Equipment';
    return 'Multinational in VN';
  };

  const sizeLabel = (s: AgritechCompanySize) => {
    if (language === 'zh') {
      if (s === 'Large (200+)') return '大型企业 (200+ 人)';
      if (s === 'Mid-size (50–200)') return '中型企业 (50–200 人)';
      return '初创/SME (< 50 人)';
    }
    if (isEn) return s;
    if (s === 'Large (200+)') return 'Quy mô lớn (200+ nhân sự)';
    if (s === 'Mid-size (50–200)') return 'Quy mô vừa (50–200 nhân sự)';
    return 'Startup / SME (< 50 nhân sự)';
  };

  const flagMeta: Record<FlagKey, { vi: string; en: string; hint: [string, string]; icon: React.ReactNode }> = {
    featured: {
      vi: 'Doanh nghiệp nổi bật',
      en: 'Featured companies',
      hint: [
        'Các đơn vị tiên phong và tiêu biểu của hệ sinh thái Agritech Việt Nam',
        'Flagship companies shaping Vietnam’s Agritech ecosystem',
      ],
      icon: <Sparkles className="w-3 h-3 text-herbal-600 dark:text-herbal-400 shrink-0" />,
    },
    transfer: {
      vi: 'Hỗ trợ chuyển giao & nhà vườn',
      en: 'Transfer & partner ready',
      hint: [
        'Có dịch vụ cung ứng giải pháp, tư vấn hoặc hợp tác trực tiếp với nhà vườn/HTX',
        'Offers direct solutions, advisory, or partnerships for farms and cooperatives',
      ],
      icon: <Handshake className="w-3 h-3 text-teal-600 dark:text-teal-400 shrink-0" />,
    },
  };

  const catName = (slug: string) => {
    const found = localizedCategories.find((c) => c.slug === slug);
    return found ? (isEn ? found.shortNameEn : found.shortName) : slug;
  };

  const activeChips = [
    ...(filters.q
      ? [
          {
            key: 'q',
            label: `"${filters.q}"`,
            onRemove: () => {
              setSearchInput('');
              updateParams((p) => p.delete('q'));
            },
          },
        ]
      : []),
    ...filters.cat.map((v) => ({ key: `cat-${v}`, label: catName(v), onRemove: () => toggleListValue('cat', v) })),
    ...filters.region.map((v) => ({
      key: `region-${v}`,
      label: regionLabel(v as AgritechRegion),
      onRemove: () => toggleListValue('region', v),
    })),
    ...filters.type.map((v) => ({
      key: `type-${v}`,
      label: typeLabel(v as AgritechCompanyType),
      onRemove: () => toggleListValue('type', v),
    })),
    ...filters.size.map((v) => ({ key: `size-${v}`, label: v, onRemove: () => toggleListValue('size', v) })),
    ...(['featured', 'transfer'] as FlagKey[])
      .filter((k) => filters[k])
      .map((k) => ({ key: k, label: isEn ? flagMeta[k].en : flagMeta[k].vi, onRemove: () => toggleFlag(k) })),
  ];
  const hasActiveFilters = activeChips.length > 0;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore clipboard error */
    }
  };

  const clearGroup = (key: 'cat' | 'region' | 'type' | 'size') => updateParams((p) => p.delete(key));

  const visibleCats = showAllCats
    ? localizedCategories
    : localizedCategories.filter((c, i) => i < 6 || filters.cat.includes(c.slug));

  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: isEn
          ? `Vietnam Agritech & High-Tech Agriculture Directory (${agritechCompanies.length}+)`
          : `Sàn Agritech & Công Ty Nông Nghiệp Công Nghệ Cao Việt Nam (${agritechCompanies.length}+)`,
        description: tx({ vi: "Tổng hợp các công ty Agritech và nông nghiệp công nghệ cao uy tín tại Việt Nam: IoT nông trại thông minh, nhà màng thủy canh, drone nông nghiệp, sinh học, truy xuất nguồn gốc, chuỗi cung ứng B2B và bảo quản sau thu hoạch.", en: "Curated directory of Vietnam’s leading Agritech startups, smart farming IoT firms, greenhouse & irrigation builders, agri-drone providers, biotech companies, traceability platforms, and high-tech farms.", zh: "精选越南领先的 Agritech 初创企业、智慧农业物联网公司、温室与灌溉建设商、农业无人机供应商、生物技术公司、溯源平台及高科技农场目录。" }),
        url: 'https://yeutrongcay.com/san-agritech',
        numberOfItems: agritechCompanies.length,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: tx({ vi: "Trang chủ", en: "Home", zh: "首页" }), item: 'https://yeutrongcay.com/' },
          {
            '@type': 'ListItem',
            position: 2,
            name: tx({ vi: "Sàn Agritech Việt Nam", en: "Agritech Directory", zh: "Agritech 目录" }),
            item: 'https://yeutrongcay.com/san-agritech',
          },
        ],
      },
    ],
    [isEn],
  );

  useSEO({
    title: isEn
      ? `Vietnam Agritech & High-Tech Agriculture Directory (${agritechCompanies.length}+) | Yêu Trồng Cây`
      : `Sàn Agritech Việt Nam (${agritechCompanies.length}+ Công Ty Nông Nghiệp Công Nghệ Cao) | Yêu Trồng Cây`,
    description: isEn
      ? `Discover ${agritechCompanies.length}+ Agritech startups, high-tech farms, IoT, greenhouse, drone, biotech, traceability, and cold-chain companies in Vietnam with official websites.`
      : `Tra cứu ${agritechCompanies.length}+ công ty Agritech, startup nông nghiệp số, tập đoàn nông nghiệp CNC, IoT, nhà màng, drone, truy xuất nguồn gốc và chuỗi cung ứng lạnh uy tín tại Việt Nam kèm link website chính thức.`,
    canonicalUrl: 'https://yeutrongcay.com/san-agritech',
    ogImage: 'https://yeutrongcay.com/yeutrongcay-nong-nghiep-so.jpg',
    jsonLdSchemas: jsonLd,
  });

  const FilterSidebar = (
    <div className="space-y-5 text-forest-900 dark:text-cream-100">
      <div className="flex items-center justify-between pb-3 border-b border-forest-100 dark:border-forest-800">
        <div className="flex items-center gap-2 font-extrabold text-xs uppercase tracking-wider text-forest-950 dark:text-cream-50">
          <Filter className="w-4 h-4 text-herbal-600 dark:text-herbal-400" />
          <span>{tx({ vi: "BỘ LỌC AGRITECH", en: "AGRITECH FILTERS", zh: "AGRITECH 筛选" })}</span>
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleClearFilters}
            className="text-[10px] font-bold text-rose-600 dark:text-rose-400 hover:underline"
          >
            {tx({ vi: "Xóa tất cả", en: "Reset all", zh: "重置全部" })}
          </button>
        )}
      </div>

      {/* Quick flags */}
      <div>
        <GroupTitle isEn={isEn} vi="Ưu Tiên Chọn Lọc" en="Highlights" />
        <div className="space-y-1 text-xs">
          {(['featured', 'transfer'] as FlagKey[]).map((k) => (
            <OptionRow
              key={k}
              on={filters[k]}
              count={counts[k]}
              onClick={() => toggleFlag(k)}
              title={isEn ? flagMeta[k].hint[1] : flagMeta[k].hint[0]}
              label={
                <span className="inline-flex items-center gap-1.5">
                  {flagMeta[k].icon}
                  {isEn ? flagMeta[k].en : flagMeta[k].vi}
                </span>
              }
            />
          ))}
        </div>
      </div>

      {/* Category */}
      <div className="pt-3 border-t border-forest-100 dark:border-forest-800">
        <GroupTitle
          isEn={isEn}
          vi="Lĩnh Vực Công Nghệ"
          en="Tech Category"
          selected={filters.cat.length}
          onClear={() => clearGroup('cat')}
        />
        <div className="space-y-1 text-xs">
          {visibleCats.map((c) => (
            <OptionRow
              key={c.id}
              on={filters.cat.includes(c.slug)}
              count={counts.cat[c.slug] || 0}
              onClick={() => toggleListValue('cat', c.slug)}
              title={isEn ? c.nameEn : c.name}
              label={isEn ? c.nameEn : c.name}
            />
          ))}
          {agritechCategories.length > 6 && (
            <button
              type="button"
              onClick={() => setShowAllCats((v) => !v)}
              className="w-full flex items-center gap-1 px-1.5 py-1 text-[11px] font-semibold text-herbal-700 dark:text-herbal-400 hover:underline"
            >
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${showAllCats ? 'rotate-180' : ''}`}
              />
              {showAllCats
                ? tx({ vi: "Thu gọn", en: "Show less", zh: "收起" })
                : isEn
                  ? `Show all ${agritechCategories.length} categories`
                  : `Xem đủ ${agritechCategories.length} lĩnh vực`}
            </button>
          )}
        </div>
      </div>

      {/* Region */}
      <div className="pt-3 border-t border-forest-100 dark:border-forest-800">
        <GroupTitle
          isEn={isEn}
          vi="Khu Vực Hoạt Động"
          en="Operating Region"
          selected={filters.region.length}
          onClear={() => clearGroup('region')}
        />
        <div className="space-y-1 text-xs">
          {REGION_OPTIONS.map((r) => (
            <OptionRow
              key={r}
              on={filters.region.includes(r)}
              count={counts.region[r] || 0}
              onClick={() => toggleListValue('region', r)}
              label={
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-terracotta-500 shrink-0" />
                  {regionLabel(r)}
                </span>
              }
            />
          ))}
        </div>
      </div>

      {/* Company Type */}
      <div className="pt-3 border-t border-forest-100 dark:border-forest-800">
        <GroupTitle
          isEn={isEn}
          vi="Loại Hình Doanh Nghiệp"
          en="Company Type"
          selected={filters.type.length}
          onClear={() => clearGroup('type')}
        />
        <div className="space-y-1 text-xs">
          {TYPE_OPTIONS.map((t) => (
            <OptionRow
              key={t}
              on={filters.type.includes(t)}
              count={counts.type[t] || 0}
              onClick={() => toggleListValue('type', t)}
              label={typeLabel(t)}
            />
          ))}
        </div>
      </div>

      {/* Company Size */}
      <div className="pt-3 border-t border-forest-100 dark:border-forest-800">
        <GroupTitle
          isEn={isEn}
          vi="Quy Mô Nhân Sự"
          en="Company Size"
          selected={filters.size.length}
          onClear={() => clearGroup('size')}
        />
        <div className="space-y-1 text-xs">
          {SIZE_OPTIONS.map((s) => (
            <OptionRow
              key={s}
              on={filters.size.includes(s)}
              count={counts.size[s] || 0}
              onClick={() => toggleListValue('size', s)}
              label={
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-3 h-3 text-slate-400 shrink-0" />
                  {sizeLabel(s)}
                </span>
              }
            />
          ))}
        </div>
      </div>

      {/* Cross-links */}
      <div className="pt-4 border-t border-forest-100 dark:border-forest-800 space-y-2.5">
        <Link
          to="/nong-nghiep-thong-minh"
          className="block p-3 rounded-xl bg-gradient-to-br from-forest-900 to-forest-700 text-white shadow-sm hover:opacity-95 transition-opacity space-y-1"
        >
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-herbal-300" />
              <span>{tx({ vi: "Nông Nghiệp Thông Minh", en: "Smart Agriculture Hub", zh: "智慧农业" })}</span>
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-white" />
          </div>
          <p className="text-[11px] text-forest-100 leading-snug">
            {tx({ vi: "Cẩm nang chuyên sâu về cảm biến IoT, tưới tự động và tự động hóa vườn.", en: "Hands-on guides on IoT sensors, drip automation, and smart farm setups.", zh: "关于物联网传感器、滴灌自动化和智能农场搭建的实用指南。" })}
          </p>
        </Link>
        <Link
          to="/kiem-tien-tu-vuon"
          className="block p-3 rounded-xl bg-gradient-to-br from-emerald-800 to-teal-700 text-white shadow-sm hover:opacity-95 transition-opacity space-y-1"
        >
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="flex items-center gap-1.5">
              <Coins className="w-3.5 h-3.5 text-amber-300" />
              <span>{tx({ vi: "Kinh Tế Xanh & ROI", en: "Green Economy Studio", zh: "绿色经济与投资回报" })}</span>
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-white" />
          </div>
          <p className="text-[11px] text-emerald-100 leading-snug">
            {tx({ vi: "Công cụ tính lãi, gợi ý mô hình và thư viện cẩm nang kiếm tiền từ vườn.", en: "Model matcher, ROI simulators, and 144+ urban agribusiness guides.", zh: "模型匹配器、ROI 模拟器及 144+ 城市农业指南。" })}
          </p>
        </Link>
      </div>
    </div>
  );

  const sortLabels: Record<SortKey, [string, string]> = {
    featured: ['Nổi bật trước', 'Featured first'],
    name: ['Tên A–Z', 'Name A–Z'],
    oldest: ['Lâu đời nhất', 'Oldest first'],
    size: ['Quy mô lớn nhất', 'Largest first'],
  };

  return (
    <div className="bg-cream-100 dark:bg-charcoal-950 min-h-screen pb-16 text-forest-950 dark:text-cream-100">
      {/* Top Hero Banner */}
      <div className="bg-white dark:bg-charcoal-900 border-b border-forest-100 dark:border-forest-800 py-5 sm:py-7 shadow-sm">
        <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-3"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-herbal-700 dark:hover:text-herbal-400 transition-colors">
              {tx({ vi: "Trang chủ", en: "Home", zh: "首页" })}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold text-forest-950 dark:text-cream-50">
              {tx({ vi: "Sàn Agritech Việt Nam", en: "Vietnam Agritech Directory", zh: "越南 Agritech 目录" })}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-herbal-50 dark:bg-emerald-950/60 border border-herbal-200 dark:border-emerald-800 text-herbal-700 dark:text-herbal-300 text-[11px] font-bold mb-2">
                <Sprout className="w-3.5 h-3.5" />
                <span>
                  {isEn
                    ? `${agritechCompanies.length} Verified Companies • ${agritechCategories.length} Tech Sectors`
                    : `${agritechCompanies.length} Công Ty Uy Tín • ${agritechCategories.length} Lĩnh Vực Công Nghệ`}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-forest-950 dark:text-cream-50 tracking-tight">
                {tx({ vi: "Sàn Agritech & Công Ty Nông Nghiệp Công Nghệ Cao Việt Nam", en: "Vietnam Agritech & High-Tech Agriculture Hub", zh: "越南 Agritech 与高科技农业中心" })}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                {tx({ vi: "Tổng hợp các công ty Agritech và nông nghiệp công nghệ cao hàng đầu tại Việt Nam: IoT nông trại, nhà màng thủy canh, drone nông nghiệp, giống & sinh học, AI truy xuất nguồn gốc, chuỗi cung ứng B2B, trang trại CNC và bảo quản sau thu hoạch.", en: "Explore Vietnam’s leading Agritech startups, IoT & greenhouse providers, agri-drone networks, biotech seed firms, traceability platforms, B2B supply chains, and high-tech producers — complete with summaries and official websites.", zh: "探索越南领先的 Agritech 初创企业、物联网与温室供应商、农业无人机网络、生物种子企业、溯源平台、B2B 供应链及高科技生产商 —— 提供完整摘要与官方网站。" })}
              </p>
            </div>

            {/* Search input */}
            <div className="w-full lg:w-[390px] shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder={
                    tx({ vi: "Tìm tên công ty, giải pháp, cây trồng, vùng...", en: "Search company, tech, crop, region...", zh: "搜索公司、技术、作物、地区..." })
                  }
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 bg-cream-100 dark:bg-charcoal-800 focus:bg-white dark:focus:bg-charcoal-900 focus:border-herbal-600 focus:ring-2 focus:ring-herbal-100 dark:focus:ring-emerald-900 text-xs sm:text-sm text-forest-950 dark:text-cream-50 placeholder:text-slate-400 outline-none transition-all"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchInput('');
                      updateParams((p) => p.delete('q'));
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-forest-900 dark:hover:text-cream-50"
                    aria-label={tx({ vi: "Xóa tìm kiếm", en: "Clear search", zh: "清空搜索" })}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-1.5 mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                <span className="font-semibold">{tx({ vi: "Phổ biến:", en: "Popular:", zh: "热门：" })}</span>
                {['MimosaTEK', 'Dalat Hasfarm', 'AgriDrone', 'Netafim', 'Kamereo', 'Tép Bạc', 'Enfarm'].map(
                  (kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => setSearchInput(kw)}
                      className="px-2 py-0.5 rounded-full bg-forest-50 dark:bg-charcoal-800 hover:bg-herbal-50 dark:hover:bg-emerald-950/60 hover:text-herbal-700 dark:hover:text-herbal-300 font-medium transition-colors"
                    >
                      {kw}
                    </button>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* Horizontal Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-4 mt-4 border-t border-forest-100 dark:border-forest-800">
            <button
              type="button"
              onClick={() => clearGroup('cat')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors border ${
                filters.cat.length === 0
                  ? 'bg-forest-900 dark:bg-herbal-600 text-white border-forest-900 dark:border-herbal-600'
                  : 'bg-white dark:bg-charcoal-800 text-forest-800 dark:text-cream-100 border-forest-200 dark:border-forest-700 hover:border-herbal-500 hover:text-herbal-700 dark:hover:text-herbal-400'
              }`}
            >
              {isEn ? `All (${agritechCompanies.length})` : `Tất cả (${agritechCompanies.length})`}
            </button>
            {agritechCategories.map((c) => {
              const active = filters.cat.includes(c.slug);
              return (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => toggleListValue('cat', c.slug)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors border ${
                    active
                      ? 'bg-herbal-600 text-white border-herbal-600'
                      : 'bg-white dark:bg-charcoal-800 text-forest-800 dark:text-cream-100 border-forest-200 dark:border-forest-700 hover:border-herbal-500 hover:text-herbal-700 dark:hover:text-herbal-400'
                  }`}
                >
                  {isEn ? c.shortNameEn : c.shortName}
                  <span
                    className={`ml-1 text-[10px] ${
                      active ? 'text-herbal-100' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {counts.cat[c.slug] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Layout: Left Sticky Sidebar + Right Grid */}
      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Desktop Left Facet Sidebar (top-32 to clear 2-row desktop header) */}
          <aside className="hidden lg:block w-64 shrink-0 bg-white dark:bg-charcoal-900 border border-forest-200/80 dark:border-forest-800 rounded-2xl p-4 shadow-sm lg:sticky lg:top-32">
            {FilterSidebar}
          </aside>

          {/* Right Results Area */}
          <div className="flex-1 min-w-0 w-full space-y-4">
            {/* Toolbar */}
            <div className="bg-white dark:bg-charcoal-900 border border-forest-200/80 dark:border-forest-800 rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-forest-200 dark:border-forest-700 bg-white dark:bg-charcoal-800 text-xs font-bold text-forest-900 dark:text-cream-100 hover:bg-forest-50"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-herbal-600" />
                  <span>{tx({ vi: "Bộ lọc", en: "Filters", zh: "筛选" })}</span>
                  {activeChips.length > 0 && (
                    <span className="px-1.5 rounded-full bg-herbal-600 text-white text-[10px]">
                      {activeChips.length}
                    </span>
                  )}
                </button>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {tx({ vi: "Hiển thị ", en: "Showing ", zh: "显示 " })}
                  <strong className="text-forest-950 dark:text-cream-50 tabular-nums">
                    {filteredCompanies.length}
                  </strong>
                  {isEn
                    ? ` of ${agritechCompanies.length} companies`
                    : ` / ${agritechCompanies.length} công ty`}
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1 bg-forest-50 dark:bg-charcoal-800 p-1 rounded-lg text-[11px]">
                  {SORT_OPTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSort(s)}
                      className={`px-2.5 py-1 rounded-md font-bold transition-colors ${
                        sortBy === s
                          ? 'bg-white dark:bg-charcoal-900 text-herbal-700 dark:text-herbal-300 shadow-sm'
                          : 'text-slate-600 dark:text-slate-300 hover:text-forest-950 dark:hover:text-cream-50'
                      }`}
                    >
                      {isEn ? sortLabels[s][1] : sortLabels[s][0]}
                    </button>
                  ))}
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={copyLink}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-forest-200 dark:border-forest-700 hover:border-herbal-500 text-[11px] font-semibold text-forest-800 dark:text-cream-100 hover:text-herbal-700 bg-white dark:bg-charcoal-800 transition-colors"
                    title={tx({ vi: "Sao chép đường dẫn bộ lọc", en: "Copy filtered link", zh: "复制筛选链接" })}
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    <span>{copied ? (tx({ vi: "Đã chép!", en: "Copied!", zh: "已复制！" })) : tx({ vi: "Chia sẻ", en: "Share", zh: "分享" })}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Active Filter Chips */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-1.5">
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onRemove}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-herbal-50 dark:bg-emerald-950/60 text-herbal-700 dark:text-herbal-300 border border-herbal-200 dark:border-emerald-800 text-[11px] font-bold hover:bg-herbal-100 dark:hover:bg-emerald-900/60 transition-colors"
                  >
                    <span>{chip.label}</span>
                    <X className="w-3 h-3" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{tx({ vi: "Xóa bộ lọc", en: "Clear all", zh: "清除全部" })}</span>
                </button>
              </div>
            )}

            {/* Cards Grid */}
            {paginatedCompanies.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
                {paginatedCompanies.map((company) => (
                  <AgritechCard key={company.id} company={company} />
                ))}
              </div>
            ) : (
              <div className="bg-white dark:bg-charcoal-900 border border-forest-200/80 dark:border-forest-800 rounded-2xl p-10 text-center space-y-3">
                <Globe2 className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
                <h3 className="text-base font-extrabold text-forest-950 dark:text-cream-50">
                  {tx({ vi: "Không tìm thấy công ty phù hợp", en: "No matching companies found", zh: "未找到匹配的公司" })}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  {tx({ vi: "Hãy thử đổi từ khóa tìm kiếm hoặc bỏ bớt một số bộ lọc ở cột bên trái.", en: "Try broadening your search keywords or clearing some filters.", zh: "请尝试更改搜索关键词或清除部分筛选条件。" })}
                </p>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-herbal-600 hover:bg-herbal-700 text-white text-xs font-bold transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{tx({ vi: "Đặt lại tất cả bộ lọc", en: "Reset all filters", zh: "重置所有筛选" })}</span>
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-4">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage(currentPage - 1)}
                  className="p-2 rounded-lg border border-forest-200 dark:border-forest-700 bg-white dark:bg-charcoal-900 text-forest-800 dark:text-cream-100 hover:border-herbal-500 disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {(() => {
                  const items: Array<number | 'ellipsis-left' | 'ellipsis-right'> = [];
                  if (totalPages <= 7) {
                    for (let p = 1; p <= totalPages; p += 1) items.push(p);
                  } else {
                    items.push(1);
                    const start = Math.max(2, currentPage - 1);
                    const end = Math.min(totalPages - 1, currentPage + 1);
                    if (start > 2) items.push('ellipsis-left');
                    for (let p = start; p <= end; p += 1) items.push(p);
                    if (end < totalPages - 1) items.push('ellipsis-right');
                    items.push(totalPages);
                  }
                  return items.map((item) =>
                    typeof item === 'number' ? (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setPage(item)}
                        aria-current={item === currentPage ? 'page' : undefined}
                        className={`min-w-[36px] h-9 px-2.5 rounded-lg text-xs font-bold border transition-colors ${
                          item === currentPage
                            ? 'bg-herbal-600 text-white border-herbal-600'
                            : 'bg-white dark:bg-charcoal-900 text-forest-800 dark:text-cream-100 border-forest-200 dark:border-forest-700 hover:border-herbal-500'
                        }`}
                      >
                        {item}
                      </button>
                    ) : (
                      <span
                        key={item}
                        className="min-w-[28px] h-9 inline-flex items-center justify-center text-xs font-bold text-slate-400 dark:text-slate-500 select-none"
                        aria-hidden="true"
                      >
                        …
                      </span>
                    ),
                  );
                })()}
                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage(currentPage + 1)}
                  className="p-2 rounded-lg border border-forest-200 dark:border-forest-700 bg-white dark:bg-charcoal-900 text-forest-800 dark:text-cream-100 hover:border-herbal-500 disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Next page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Editorial Disclaimer */}
            <div className="pt-2 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              {tx({ vi: "Lưu ý biên tập: Hồ sơ doanh nghiệp được tổng hợp từ website chính thức công khai nhằm mục đích tham khảo và kết nối tri thức hệ sinh thái. Yêu Trồng Cây không môi giới hay cam kết hiệu quả đầu tư; vui lòng xác minh báo giá, thông số kỹ thuật và hợp đồng trực tiếp với từng đơn vị.", en: "Note: Profiles are curated from publicly available official company websites for reference and ecosystem discovery. Yeu Trong Cay does not act as a broker or endorse commercial guarantees. Please verify current pricing, specifications, and contracts directly with each provider.", zh: "编者注：企业档案收集自公开的官方公司网站，仅供参考和生态系统发现。YeuTrongCay 不担任经纪人或提供商业担保。请直接与各服务商核实当前价格、规格和合同。" })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 bg-forest-950/60 backdrop-blur-xs lg:hidden flex"
          onClick={() => setMobileFilterOpen(false)}
        >
          <div
            className="w-80 max-w-[85vw] bg-white dark:bg-charcoal-900 h-full overflow-y-auto p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-extrabold text-sm text-forest-950 dark:text-cream-50">
                {tx({ vi: "Lọc Công Ty Agritech", en: "Filter Companies", zh: "筛选公司" })}
              </span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="p-1.5 rounded-lg hover:bg-forest-50 dark:hover:bg-charcoal-800 text-slate-600 dark:text-slate-300"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {FilterSidebar}
          </div>
        </div>
      )}
    </div>
  );
};
