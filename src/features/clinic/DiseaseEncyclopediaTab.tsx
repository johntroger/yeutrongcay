import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Beaker,
  BookOpen,
  Bug,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Droplets,
  Filter,
  Flame,
  LayoutGrid,
  Leaf,
  List,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  X as CloseIcon,
} from 'lucide-react';
import { ORGANIC_RECIPES } from '../../data/organicRecipes.ts';
import { PLANT_DISEASES } from '../../data/plantDiseases.ts';
import {
  AFFECTED_PARTS_OPTIONS,
  calculateOrganicDosage,
} from '../../engines/clinic/diagnosticEngine.ts';
import { normalizeVietnamese } from '../../utils/searchUtils.ts';
import type { AffectedPart, DiseaseCategory, PlantDiseaseEntry } from './types.ts';

interface DiseaseEncyclopediaTabProps {
  selectedRecipeId: string;
  onSelectRecipeId: (id: string) => void;
  calculatorOpenTrigger?: number;
  onUseDiseaseInStudio: (disease: PlantDiseaseEntry) => void;
  isEn: boolean;
}

type SeverityFilter = 'all' | 'high' | 'medium' | 'low';
type ContagiousFilter = 'all' | 'contagious' | 'non_contagious';
type SortOption = 'default' | 'severity_desc' | 'contagious_first' | 'name_asc';

const SEVERITY_WEIGHT: Record<'high' | 'medium' | 'low', number> = {
  high: 3,
  medium: 2,
  low: 1,
};

export const DiseaseEncyclopediaTab: React.FC<DiseaseEncyclopediaTabProps> = ({
  selectedRecipeId,
  onSelectRecipeId,
  calculatorOpenTrigger = 0,
  onUseDiseaseInStudio,
  isEn,
}) => {
  const calculatorRef = useRef<HTMLDivElement>(null);

  // H15 Calculator state
  const [showCalculator, setShowCalculator] = useState(false);
  const [volumeLiters, setVolumeLiters] = useState<number>(1);

  // Marketplace Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<DiseaseCategory | 'all'>('all');
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>('all');
  const [contagiousFilter, setContagiousFilter] = useState<ContagiousFilter>('all');
  const [selectedParts, setSelectedParts] = useState<AffectedPart[]>([]);
  const [recipeFilter, setRecipeFilter] = useState<string>('all');
  const [hostFilter, setHostFilter] = useState<string>('all');

  // Marketplace Display Controls
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [activeDisease, setActiveDisease] = useState<PlantDiseaseEntry | null>(null);

  // Sidebar collapsible sections
  const [openSections, setOpenSections] = useState({
    category: true,
    severity: true,
    contagious: true,
    parts: true,
    recipe: true,
    hosts: true,
  });

  useEffect(() => {
    if (calculatorOpenTrigger > 0) {
      setShowCalculator(true);
      setTimeout(() => {
        calculatorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, [calculatorOpenTrigger]);

  const dosageResult = useMemo(
    () => calculateOrganicDosage(selectedRecipeId, volumeLiters),
    [selectedRecipeId, volumeLiters]
  );

  // Extract top common hosts dynamically for sidebar facet
  const popularHosts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const d of PLANT_DISEASES) {
      for (const rawHost of d.commonHosts) {
        const host = rawHost.split('/')[0].trim();
        if (host.length < 2) continue;
        counts.set(host, (counts.get(host) || 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([name, count]) => ({ name, count }));
  }, []);

  // Category counts
  const categoryCounts = useMemo(() => {
    const map: Record<DiseaseCategory, number> = {
      pest: 0,
      fungal: 0,
      bacterial_viral: 0,
      nutrient: 0,
      environmental: 0,
    };
    for (const d of PLANT_DISEASES) {
      map[d.category]++;
    }
    return map;
  }, []);

  const severityCounts = useMemo(() => {
    return {
      high: PLANT_DISEASES.filter((d) => d.severity === 'high').length,
      medium: PLANT_DISEASES.filter((d) => d.severity === 'medium').length,
      low: PLANT_DISEASES.filter((d) => d.severity === 'low').length,
    };
  }, []);

  const contagiousCounts = useMemo(() => {
    return {
      contagious: PLANT_DISEASES.filter((d) => d.contagious).length,
      non_contagious: PLANT_DISEASES.filter((d) => !d.contagious).length,
    };
  }, []);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (categoryFilter !== 'all') count++;
    if (severityFilter !== 'all') count++;
    if (contagiousFilter !== 'all') count++;
    if (selectedParts.length > 0) count += selectedParts.length;
    if (recipeFilter !== 'all') count++;
    if (hostFilter !== 'all') count++;
    return count;
  }, [categoryFilter, severityFilter, contagiousFilter, selectedParts, recipeFilter, hostFilter]);

  const resetAllFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setSeverityFilter('all');
    setContagiousFilter('all');
    setSelectedParts([]);
    setRecipeFilter('all');
    setHostFilter('all');
  };

  const togglePartFilter = (part: AffectedPart) => {
    setSelectedParts((prev) =>
      prev.includes(part) ? prev.filter((p) => p !== part) : [...prev, part]
    );
  };

  const filteredDiseases = useMemo(() => {
    const qNorm = normalizeVietnamese(searchQuery);
    const hostNorm = hostFilter !== 'all' ? normalizeVietnamese(hostFilter) : '';

    const matched = PLANT_DISEASES.filter((d) => {
      if (categoryFilter !== 'all' && d.category !== categoryFilter) return false;
      if (severityFilter !== 'all' && d.severity !== severityFilter) return false;
      if (contagiousFilter === 'contagious' && !d.contagious) return false;
      if (contagiousFilter === 'non_contagious' && d.contagious) return false;
      if (
        selectedParts.length > 0 &&
        !selectedParts.some((part) => d.affectedParts.includes(part))
      ) {
        return false;
      }
      if (recipeFilter !== 'all' && !d.recommendedRecipeIds.includes(recipeFilter)) {
        return false;
      }
      if (hostNorm) {
        const hasHost = d.commonHosts.some((h) => normalizeVietnamese(h).includes(hostNorm));
        if (!hasHost) return false;
      }
      if (qNorm) {
        const haystack = normalizeVietnamese(
          [
            d.nameVi,
            d.nameEn,
            d.scientificName,
            ...d.keywords,
            ...d.commonHosts,
            ...d.visualSignsVi,
            ...d.visualSignsEn,
          ].join(' ')
        );
        if (!haystack.includes(qNorm)) return false;
      }
      return true;
    });

    if (sortBy === 'severity_desc') {
      return [...matched].sort(
        (a, b) => SEVERITY_WEIGHT[b.severity] - SEVERITY_WEIGHT[a.severity]
      );
    }
    if (sortBy === 'contagious_first') {
      return [...matched].sort((a, b) => Number(b.contagious) - Number(a.contagious));
    }
    if (sortBy === 'name_asc') {
      return [...matched].sort((a, b) =>
        (isEn ? a.nameEn : a.nameVi).localeCompare(isEn ? b.nameEn : b.nameVi, isEn ? 'en' : 'vi')
      );
    }
    return matched;
  }, [
    categoryFilter,
    severityFilter,
    contagiousFilter,
    selectedParts,
    recipeFilter,
    hostFilter,
    searchQuery,
    sortBy,
    isEn,
  ]);

  const getCategoryMeta = (cat: DiseaseCategory) => {
    switch (cat) {
      case 'pest':
        return {
          label: isEn ? 'Pests & Insects' : 'Sâu & Chích hút',
          short: isEn ? 'Pest' : 'Sâu hại',
          icon: <Bug className="w-4 h-4" />,
          headerBg:
            'from-amber-50 via-orange-50/60 to-cream-50 dark:from-amber-950/50 dark:via-charcoal-900 dark:to-charcoal-900',
          badge:
            'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300 border-amber-200 dark:border-amber-800',
        };
      case 'fungal':
        return {
          label: isEn ? 'Fungal Diseases' : 'Nấm bệnh',
          short: isEn ? 'Fungal' : 'Nấm bệnh',
          icon: <Sparkles className="w-4 h-4" />,
          headerBg:
            'from-emerald-50 via-teal-50/60 to-cream-50 dark:from-emerald-950/50 dark:via-charcoal-900 dark:to-charcoal-900',
          badge:
            'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
        };
      case 'bacterial_viral':
        return {
          label: isEn ? 'Bacteria & Virus' : 'Vi khuẩn & Virus',
          short: isEn ? 'Bacteria/Virus' : 'Vi khuẩn/Virus',
          icon: <ShieldAlert className="w-4 h-4" />,
          headerBg:
            'from-rose-50 via-pink-50/50 to-cream-50 dark:from-rose-950/50 dark:via-charcoal-900 dark:to-charcoal-900',
          badge:
            'bg-rose-100 text-rose-900 dark:bg-rose-950/70 dark:text-rose-300 border-rose-200 dark:border-rose-800',
        };
      case 'nutrient':
        return {
          label: isEn ? 'Nutrient Deficiency' : 'Thiếu dinh dưỡng',
          short: isEn ? 'Nutrient' : 'Dinh dưỡng',
          icon: <Leaf className="w-4 h-4" />,
          headerBg:
            'from-sky-50 via-cyan-50/50 to-cream-50 dark:from-sky-950/50 dark:via-charcoal-900 dark:to-charcoal-900',
          badge:
            'bg-sky-100 text-sky-900 dark:bg-sky-950/70 dark:text-sky-300 border-sky-200 dark:border-sky-800',
        };
      case 'environmental':
        return {
          label: isEn ? 'Environmental Stress' : 'Môi trường & Sinh lý',
          short: isEn ? 'Environment' : 'Môi trường',
          icon: <Sun className="w-4 h-4" />,
          headerBg:
            'from-terracotta-50 via-amber-50/40 to-cream-50 dark:from-slate-800 dark:via-charcoal-900 dark:to-charcoal-900',
          badge:
            'bg-terracotta-100 text-terracotta-700 dark:bg-slate-800 dark:text-amber-300 border-terracotta-500/30 dark:border-slate-700',
        };
    }
  };

  const openRecipeInCalculator = (recipeId: string) => {
    onSelectRecipeId(recipeId);
    setShowCalculator(true);
    setTimeout(() => {
      calculatorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const toggleSection = (key: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderSidebarContent = () => (
    <div className="space-y-4">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between pb-3 border-b border-forest-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-herbal-600 dark:text-emerald-400" />
          <h3 className="font-serif font-bold text-sm text-forest-950 dark:text-cream-50">
            {isEn ? 'Atlas Filters' : 'Bộ Lọc Kho Bệnh'}
          </h3>
          {activeFilterCount > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-herbal-600 text-white text-[10px] font-bold">
              {activeFilterCount}
            </span>
          )}
        </div>
        {(activeFilterCount > 0 || searchQuery.trim() !== '') && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 hover:underline flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{isEn ? 'Reset' : 'Đặt lại'}</span>
          </button>
        )}
      </div>

      {/* Group 1: Category */}
      <div className="border-b border-forest-100 dark:border-slate-800 pb-3">
        <button
          type="button"
          onClick={() => toggleSection('category')}
          className="w-full flex items-center justify-between text-xs font-bold text-forest-950 dark:text-cream-100 mb-2"
        >
          <span>{isEn ? 'Disorder Group' : 'Nhóm Bệnh Lý'}</span>
          {openSections.category ? (
            <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          )}
        </button>
        {openSections.category && (
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`w-full px-2.5 py-1.5 rounded-xl text-xs flex items-center justify-between transition ${
                categoryFilter === 'all'
                  ? 'bg-forest-900 dark:bg-emerald-600 text-white font-semibold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-charcoal-800'
              }`}
            >
              <span>{isEn ? 'All Disorders' : 'Tất cả bệnh lý'}</span>
              <span className="text-[10px] font-mono opacity-80">{PLANT_DISEASES.length}</span>
            </button>
            {(['pest', 'fungal', 'bacterial_viral', 'nutrient', 'environmental'] as DiseaseCategory[]).map(
              (cat) => {
                const meta = getCategoryMeta(cat);
                const active = categoryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`w-full px-2.5 py-1.5 rounded-xl text-xs flex items-center justify-between transition ${
                      active
                        ? 'bg-forest-900 dark:bg-emerald-600 text-white font-semibold'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span className={active ? 'text-white' : 'text-herbal-600 dark:text-emerald-400'}>
                        {meta.icon}
                      </span>
                      <span className="truncate">{meta.label}</span>
                    </span>
                    <span className="text-[10px] font-mono opacity-80">{categoryCounts[cat]}</span>
                  </button>
                );
              }
            )}
          </div>
        )}
      </div>

      {/* Group 2: Severity */}
      <div className="border-b border-forest-100 dark:border-slate-800 pb-3">
        <button
          type="button"
          onClick={() => toggleSection('severity')}
          className="w-full flex items-center justify-between text-xs font-bold text-forest-950 dark:text-cream-100 mb-2"
        >
          <span>{isEn ? 'Risk Severity' : 'Mức Độ Nguy Hại'}</span>
          {openSections.severity ? (
            <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          )}
        </button>
        {openSections.severity && (
          <div className="space-y-1">
            {[
              { id: 'all' as const, label: isEn ? 'All levels' : 'Tất cả mức độ', count: PLANT_DISEASES.length, dot: 'bg-slate-400' },
              { id: 'high' as const, label: isEn ? 'High Risk (Urgent)' : 'Nguy cơ cao (Cấp tốc)', count: severityCounts.high, dot: 'bg-rose-500' },
              { id: 'medium' as const, label: isEn ? 'Moderate Risk' : 'Mức độ trung bình', count: severityCounts.medium, dot: 'bg-amber-500' },
              { id: 'low' as const, label: isEn ? 'Mild / Manageable' : 'Mức độ nhẹ', count: severityCounts.low, dot: 'bg-sky-500' },
            ].map((item) => {
              const active = severityFilter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSeverityFilter(item.id)}
                  className={`w-full px-2.5 py-1.5 rounded-xl text-xs flex items-center justify-between transition ${
                    active
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 font-semibold border border-emerald-300 dark:border-emerald-700'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${item.dot}`} />
                    <span>{item.label}</span>
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                    {item.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Group 3: Contagious / Quarantine */}
      <div className="border-b border-forest-100 dark:border-slate-800 pb-3">
        <button
          type="button"
          onClick={() => toggleSection('contagious')}
          className="w-full flex items-center justify-between text-xs font-bold text-forest-950 dark:text-cream-100 mb-2"
        >
          <span>{isEn ? 'Spread & Quarantine' : 'Khả Năng Lây Lan'}</span>
          {openSections.contagious ? (
            <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          )}
        </button>
        {openSections.contagious && (
          <div className="grid grid-cols-1 gap-1">
            {[
              { id: 'all' as const, label: isEn ? 'All' : 'Tất cả', count: PLANT_DISEASES.length },
              {
                id: 'contagious' as const,
                label: isEn ? 'Contagious (Isolate)' : 'Có lây lan (Cần cách ly)',
                count: contagiousCounts.contagious,
              },
              {
                id: 'non_contagious' as const,
                label: isEn ? 'Non-contagious' : 'Không lây (Sinh lý/Dinh dưỡng)',
                count: contagiousCounts.non_contagious,
              },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setContagiousFilter(opt.id)}
                className={`w-full px-2.5 py-1.5 rounded-xl text-xs flex items-center justify-between transition ${
                  contagiousFilter === opt.id
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 font-semibold border border-emerald-300 dark:border-emerald-700'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                  {opt.count}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Group 4: Affected Plant Parts (Multi-select Checkboxes) */}
      <div className="border-b border-forest-100 dark:border-slate-800 pb-3">
        <button
          type="button"
          onClick={() => toggleSection('parts')}
          className="w-full flex items-center justify-between text-xs font-bold text-forest-950 dark:text-cream-100 mb-2"
        >
          <span>{isEn ? 'Affected Plant Part' : 'Vị Trí Trên Cây'}</span>
          {openSections.parts ? (
            <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          )}
        </button>
        {openSections.parts && (
          <div className="space-y-1">
            {AFFECTED_PARTS_OPTIONS.map((part) => {
              const checked = selectedParts.includes(part.id);
              const count = PLANT_DISEASES.filter((d) => d.affectedParts.includes(part.id)).length;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => togglePartFilter(part.id)}
                  className={`w-full px-2.5 py-1.5 rounded-xl text-xs flex items-center justify-between transition ${
                    checked
                      ? 'bg-herbal-50 dark:bg-emerald-950/50 text-herbal-700 dark:text-emerald-300 font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                        checked
                          ? 'bg-herbal-600 border-herbal-600 text-white'
                          : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-charcoal-900'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" />}
                    </span>
                    <span>{isEn ? part.labelEn : part.labelVi}</span>
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Group 5: H15 Organic Remedies */}
      <div className="border-b border-forest-100 dark:border-slate-800 pb-3">
        <button
          type="button"
          onClick={() => toggleSection('recipe')}
          className="w-full flex items-center justify-between text-xs font-bold text-forest-950 dark:text-cream-100 mb-2"
        >
          <span>{isEn ? 'H15 Organic Remedy' : 'Chế Phẩm Hữu Cơ H15'}</span>
          {openSections.recipe ? (
            <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          )}
        </button>
        {openSections.recipe && (
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => setRecipeFilter('all')}
              className={`w-full px-2.5 py-1.5 rounded-xl text-xs text-left transition ${
                recipeFilter === 'all'
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 font-semibold border border-emerald-300 dark:border-emerald-700'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-charcoal-800'
              }`}
            >
              {isEn ? 'All remedies' : 'Tất cả chế phẩm'}
            </button>
            {ORGANIC_RECIPES.map((rec) => {
              const active = recipeFilter === rec.id;
              const count = PLANT_DISEASES.filter((d) =>
                d.recommendedRecipeIds.includes(rec.id)
              ).length;
              return (
                <button
                  key={rec.id}
                  type="button"
                  onClick={() => setRecipeFilter(rec.id)}
                  className={`w-full px-2.5 py-1.5 rounded-xl text-xs flex items-center justify-between gap-2 transition ${
                    active
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 font-semibold border border-emerald-300 dark:border-emerald-700'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                  }`}
                >
                  <span className="truncate">{isEn ? rec.nameEn : rec.nameVi}</span>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 shrink-0">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Group 6: Popular Host Plants */}
      <div>
        <button
          type="button"
          onClick={() => toggleSection('hosts')}
          className="w-full flex items-center justify-between text-xs font-bold text-forest-950 dark:text-cream-100 mb-2"
        >
          <span>{isEn ? 'Common Host Plants' : 'Cây Trồng Thường Gặp'}</span>
          {openSections.hosts ? (
            <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          )}
        </button>
        {openSections.hosts && (
          <div className="flex flex-wrap gap-1.5">
            {popularHosts.map((host) => {
              const active = hostFilter === host.name;
              return (
                <button
                  key={host.name}
                  type="button"
                  onClick={() => setHostFilter(active ? 'all' : host.name)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition border ${
                    active
                      ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-900 dark:border-emerald-600'
                      : 'bg-cream-100 dark:bg-charcoal-800 text-slate-700 dark:text-slate-300 border-forest-100 dark:border-slate-700 hover:border-herbal-500'
                  }`}
                >
                  {host.name} <span className="opacity-70">({host.count})</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      {/* Collapsible H15 Organic Dosage Calculator Bar */}
      <div
        ref={calculatorRef}
        className="bg-white dark:bg-charcoal-900 rounded-3xl border border-emerald-200 dark:border-emerald-800/70 shadow-sm overflow-hidden"
      >
        <button
          type="button"
          onClick={() => setShowCalculator((v) => !v)}
          className="w-full p-4 sm:px-6 flex items-center justify-between gap-3 bg-gradient-to-r from-emerald-50/90 via-cream-50 to-white dark:from-emerald-950/40 dark:via-charcoal-900 dark:to-charcoal-900 text-left hover:opacity-95 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Beaker className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-serif font-bold text-base sm:text-lg text-forest-950 dark:text-cream-50">
                  {isEn
                    ? 'H15 Organic Remedy Dosage Calculator (6 Formulas)'
                    : 'Máy Tính Pha Chế Phẩm Hữu Cơ H15 (6 Công Thức Chuẩn)'}
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold">
                  {isEn ? '0.5L – 50L' : 'Chia liều 0.5L – 50L'}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {isEn
                  ? 'Neem Oil, Garlic-Chili-Ginger, Baking Soda, Trichoderma, Potassium Soap, Clarified Lime Water.'
                  : 'Dầu Neem, Tỏi-Ớt-Gừng, Baking Soda, Trichoderma, Xà phòng Kali, Nước vôi trong — tự động tính ml/gam & ngày cách ly.'}
              </p>
            </div>
          </div>

          <span className="px-3 py-1.5 rounded-xl bg-white dark:bg-charcoal-800 border border-emerald-200 dark:border-slate-700 text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-1 shrink-0">
            <span>{showCalculator ? (isEn ? 'Hide' : 'Thu gọn') : isEn ? 'Open Mixer' : 'Mở máy tính'}</span>
            {showCalculator ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </span>
        </button>

        {showCalculator && (
          <div className="p-4 sm:p-6 pt-3 border-t border-emerald-100 dark:border-slate-800 space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {ORGANIC_RECIPES.map((rec) => {
                const active = rec.id === selectedRecipeId;
                return (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => onSelectRecipeId(rec.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold transition border ${
                      active
                        ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-900 dark:border-emerald-600 shadow-sm'
                        : 'bg-cream-100 dark:bg-charcoal-800 text-forest-900 dark:text-slate-200 border-forest-100 dark:border-slate-700 hover:border-herbal-500'
                    }`}
                  >
                    {isEn ? rec.nameEn : rec.nameVi}
                  </button>
                );
              })}
            </div>

            {dosageResult && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-6 space-y-3">
                  {/* Recipe Cover Visual + Attribution */}
                  <div className="rounded-2xl overflow-hidden border border-forest-100 dark:border-slate-700 bg-cream-100 dark:bg-charcoal-800">
                    <img
                      src={dosageResult.recipe.imageUrl}
                      alt={isEn ? dosageResult.recipe.imageAltEn : dosageResult.recipe.imageAltVi}
                      className="w-full h-44 sm:h-52 object-cover"
                    />
                    <div className="px-3 py-1.5 bg-white dark:bg-charcoal-900 border-t border-forest-100 dark:border-slate-700 flex items-center justify-between gap-2 text-[10px] text-slate-500 dark:text-slate-400">
                      <span className="truncate">{dosageResult.recipe.imageCredit}</span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 font-semibold shrink-0">
                        {dosageResult.recipe.imageLicense}
                      </span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <label className="text-xs font-bold text-forest-950 dark:text-cream-50 flex items-center gap-1.5">
                        <Droplets className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                        <span>
                          {isEn ? 'Sprayer Volume (Liters):' : 'Dung tích bình pha (Lít):'}
                        </span>
                      </label>
                      <div className="flex items-center gap-1.5">
                        {[0.5, 1, 2, 5, 10].map((v) => (
                          <button
                            key={v}
                            type="button"
                            onClick={() => setVolumeLiters(v)}
                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-bold transition border ${
                              volumeLiters === v
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-white dark:bg-charcoal-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                            }`}
                          >
                            {v}L
                          </button>
                        ))}
                        <input
                          type="number"
                          min={0.25}
                          max={50}
                          step={0.25}
                          value={volumeLiters}
                          onChange={(e) => setVolumeLiters(parseFloat(e.target.value) || 1)}
                          className="w-16 px-2 py-1 rounded-lg bg-white dark:bg-charcoal-900 border border-slate-300 dark:border-slate-600 text-xs font-mono text-center text-forest-950 dark:text-cream-50"
                        />
                      </div>
                    </div>

                    <div className="divide-y divide-forest-100 dark:divide-slate-700 bg-white dark:bg-charcoal-900 rounded-xl border border-forest-100 dark:border-slate-700">
                      {dosageResult.ingredients.map((ing, idx) => (
                        <div
                          key={idx}
                          className="px-3 py-2.5 flex items-center justify-between gap-3 text-xs"
                        >
                          <span className="text-slate-800 dark:text-slate-200 font-medium">
                            {isEn ? ing.nameEn : ing.nameVi}
                          </span>
                          <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 shrink-0 text-sm">
                            {ing.totalAmount} {isEn ? ing.unitEn : ing.unitVi}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-[11px] text-amber-900 dark:text-amber-200 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>{isEn ? 'Safety Caution: ' : 'Lưu ý an toàn: '}</strong>
                      {isEn ? dosageResult.recipe.warningsEn : dosageResult.recipe.warningsVi}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-6 p-4 rounded-2xl bg-emerald-50/50 dark:bg-charcoal-800 border border-emerald-200/80 dark:border-slate-700 space-y-3 text-xs">
                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                    {isEn ? dosageResult.recipe.summaryEn : dosageResult.recipe.summaryVi}
                  </p>
                  <div>
                    <p className="font-bold text-forest-950 dark:text-cream-50 mb-1">
                      {isEn ? 'Preparation Steps:' : 'Cách pha chế chuẩn:'}
                    </p>
                    <ol className="list-decimal list-inside space-y-1 text-slate-700 dark:text-slate-300">
                      {(isEn
                        ? dosageResult.recipe.prepStepsEn
                        : dosageResult.recipe.prepStepsVi
                      ).map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-emerald-200/70 dark:border-slate-700 text-[11px]">
                    <div className="p-2 rounded-xl bg-white dark:bg-charcoal-900 border border-emerald-100 dark:border-slate-700">
                      <span className="font-bold text-emerald-700 dark:text-emerald-400 block">
                        {isEn ? 'Spray Time' : 'Giờ phun'}
                      </span>
                      <span className="text-slate-700 dark:text-slate-300">
                        {isEn
                          ? dosageResult.recipe.applicationTimingEn
                          : dosageResult.recipe.applicationTimingVi}
                      </span>
                    </div>
                    <div className="p-2 rounded-xl bg-white dark:bg-charcoal-900 border border-emerald-100 dark:border-slate-700">
                      <span className="font-bold text-emerald-700 dark:text-emerald-400 block">
                        {isEn ? 'Frequency' : 'Tần suất'}
                      </span>
                      <span className="text-slate-700 dark:text-slate-300">
                        {isEn ? dosageResult.recipe.frequencyEn : dosageResult.recipe.frequencyVi}
                      </span>
                    </div>
                    <div className="p-2 rounded-xl bg-white dark:bg-charcoal-900 border border-emerald-100 dark:border-slate-700">
                      <span className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {isEn ? 'Harvest Wait (PHI)' : 'Cách ly thu hoạch'}
                      </span>
                      <span className="text-slate-700 dark:text-slate-300 font-semibold">
                        {dosageResult.recipe.phiDays === 0
                          ? isEn
                            ? '0 days (after rinse)'
                            : '0 ngày (rửa sạch)'
                          : isEn
                          ? `${dosageResult.recipe.phiDays} day(s)`
                          : `${dosageResult.recipe.phiDays} ngày`}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* E-Commerce Marketplace Layout: Left Sticky Sidebar + Right Product Catalog */}
      <div className="flex flex-col lg:flex-row gap-5 items-start">
        {/* Desktop Sticky Left Filter Sidebar */}
        <aside className="hidden lg:block w-[280px] xl:w-[296px] shrink-0 lg:sticky lg:top-32 bg-white dark:bg-charcoal-900 rounded-3xl p-5 border border-forest-100 dark:border-slate-800 shadow-sm max-h-[calc(100vh-9rem)] overflow-y-auto">
          {renderSidebarContent()}
        </aside>

        {/* Right Marketplace Main Column */}
        <div className="flex-1 min-w-0 w-full space-y-4">
          {/* Top Marketplace Search & Sort Toolbar */}
          <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-4 border border-forest-100 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex flex-col md:flex-row md:items-center gap-2.5">
              {/* Mobile Filter Trigger */}
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(true)}
                className="lg:hidden px-3.5 py-2 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shrink-0"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{isEn ? 'Filters' : 'Bộ lọc'}</span>
                {activeFilterCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-white/25 text-[10px] font-bold">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {/* Search Input */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isEn
                      ? 'Search disease, scientific name, host (rose, tomato), or symptom...'
                      : 'Tìm tên bệnh, cây chủ (hoa hồng, cà chua, ổi), triệu chứng...'
                  }
                  className="w-full pl-10 pr-8 py-2 rounded-xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 text-xs text-forest-950 dark:text-cream-100 focus:outline-none focus:ring-2 focus:ring-herbal-500"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={isEn ? 'Clear search' : 'Xóa tìm kiếm'}
                    className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-700"
                  >
                    <CloseIcon className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Sort & View Switcher */}
              <div className="flex items-center gap-2 shrink-0">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-3 py-2 rounded-xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 text-xs text-forest-950 dark:text-cream-100 font-medium focus:outline-none focus:ring-2 focus:ring-herbal-500"
                >
                  <option value="default">{isEn ? 'Sort: Featured' : 'Sắp xếp: Mặc định'}</option>
                  <option value="severity_desc">
                    {isEn ? 'Risk: High → Low' : 'Nguy cơ: Cao → Nhẹ'}
                  </option>
                  <option value="contagious_first">
                    {isEn ? 'Contagious First' : 'Ưu tiên bệnh lây lan'}
                  </option>
                  <option value="name_asc">{isEn ? 'Name: A → Z' : 'Tên bệnh: A → Z'}</option>
                </select>

                <div className="bg-cream-200 dark:bg-charcoal-800 p-1 rounded-xl border border-forest-100 dark:border-slate-700 flex items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label={isEn ? 'Grid view' : 'Dạng lưới'}
                    className={`p-1.5 rounded-lg transition ${
                      viewMode === 'grid'
                        ? 'bg-white dark:bg-charcoal-900 text-forest-900 dark:text-emerald-400 shadow-sm'
                        : 'text-slate-500 hover:text-forest-900 dark:hover:text-white'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-label={isEn ? 'List view' : 'Dạng danh sách'}
                    className={`p-1.5 rounded-lg transition ${
                      viewMode === 'list'
                        ? 'bg-white dark:bg-charcoal-900 text-forest-900 dark:text-emerald-400 shadow-sm'
                        : 'text-slate-500 hover:text-forest-900 dark:hover:text-white'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Result Counter & Active Filter Chips */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-forest-100 dark:border-slate-800 text-xs">
              <p className="text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
                <span>
                  {isEn ? 'Showing ' : 'Hiển thị '}
                  <strong className="text-forest-950 dark:text-cream-50">
                    {filteredDiseases.length} / {PLANT_DISEASES.length}
                  </strong>
                  {isEn ? ' urban plant disorders' : ' hồ sơ sâu bệnh & sinh lý'}
                </span>
              </p>

              {activeFilterCount > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {categoryFilter !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setCategoryFilter('all')}
                      className="px-2 py-0.5 rounded-full bg-forest-100 dark:bg-charcoal-800 text-forest-900 dark:text-cream-100 text-[11px] font-semibold flex items-center gap-1"
                    >
                      <span>{getCategoryMeta(categoryFilter).short}</span>
                      <CloseIcon className="w-3 h-3" />
                    </button>
                  )}
                  {severityFilter !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setSeverityFilter('all')}
                      className="px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 text-[11px] font-semibold flex items-center gap-1"
                    >
                      <span>
                        {severityFilter === 'high'
                          ? isEn
                            ? 'High Risk'
                            : 'Nguy cơ cao'
                          : severityFilter === 'medium'
                          ? isEn
                            ? 'Moderate'
                            : 'Trung bình'
                          : isEn
                          ? 'Mild'
                          : 'Nhẹ'}
                      </span>
                      <CloseIcon className="w-3 h-3" />
                    </button>
                  )}
                  {contagiousFilter !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setContagiousFilter('all')}
                      className="px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 text-[11px] font-semibold flex items-center gap-1"
                    >
                      <span>
                        {contagiousFilter === 'contagious'
                          ? isEn
                            ? 'Contagious'
                            : 'Lây lan'
                          : isEn
                          ? 'Non-contagious'
                          : 'Không lây'}
                      </span>
                      <CloseIcon className="w-3 h-3" />
                    </button>
                  )}
                  {recipeFilter !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setRecipeFilter('all')}
                      className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 text-[11px] font-semibold flex items-center gap-1"
                    >
                      <span>
                        {ORGANIC_RECIPES.find((r) => r.id === recipeFilter)?.[
                          isEn ? 'nameEn' : 'nameVi'
                        ] || recipeFilter}
                      </span>
                      <CloseIcon className="w-3 h-3" />
                    </button>
                  )}
                  {hostFilter !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setHostFilter('all')}
                      className="px-2 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-300 text-[11px] font-semibold flex items-center gap-1"
                    >
                      <span>{hostFilter}</span>
                      <CloseIcon className="w-3 h-3" />
                    </button>
                  )}
                  {selectedParts.map((part) => {
                    const pOpt = AFFECTED_PARTS_OPTIONS.find((o) => o.id === part);
                    return (
                      <button
                        key={part}
                        type="button"
                        onClick={() => togglePartFilter(part)}
                        className="px-2 py-0.5 rounded-full bg-forest-100 dark:bg-charcoal-800 text-forest-900 dark:text-cream-100 text-[11px] font-semibold flex items-center gap-1"
                      >
                        <span>{pOpt ? (isEn ? pOpt.labelEn : pOpt.labelVi) : part}</span>
                        <CloseIcon className="w-3 h-3" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Empty State */}
          {filteredDiseases.length === 0 ? (
            <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-10 border border-forest-100 dark:border-slate-800 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-forest-50 dark:bg-charcoal-800 text-slate-400 flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <p className="font-serif font-bold text-base text-forest-950 dark:text-cream-50">
                {isEn
                  ? 'No plant disorders match your selected filters.'
                  : 'Không có hồ sơ bệnh nào khớp với bộ lọc hiện tại.'}
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-4 py-2 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isEn ? 'Reset All Filters' : 'Đặt Lại Toàn Bộ Bộ Lọc'}</span>
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            /* E-Commerce Product Card Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredDiseases.map((disease) => {
                const meta = getCategoryMeta(disease.category);
                const firstRecipe = ORGANIC_RECIPES.find(
                  (r) => r.id === disease.recommendedRecipeIds[0]
                );
                const isAiImage = disease.imageLicense.toLowerCase().includes('ai-generated');
                return (
                  <article
                    key={disease.id}
                    className="group bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-slate-800 hover:border-herbal-500 dark:hover:border-emerald-600 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      {/* E-Commerce Photo Cover Header */}
                      <Link
                        to={`/bac-si-cay-trong/${disease.slug}`}
                        className="block relative aspect-[3/2] bg-charcoal-900 overflow-hidden"
                      >
                        <img
                          src={disease.imageUrl}
                          alt={isEn ? disease.imageAltEn : disease.imageAltVi}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/75 via-transparent to-charcoal-950/20" />

                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border shadow-sm ${meta.badge}`}
                          >
                            {meta.icon}
                            <span>{meta.short}</span>
                          </span>

                          <div className="flex items-center gap-1">
                            {disease.contagious && (
                              <span
                                title={isEn ? 'Contagious — quarantine pot' : 'Có lây lan — cần cách ly'}
                                className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-600 text-white flex items-center gap-0.5 shadow-sm"
                              >
                                <Flame className="w-2.5 h-2.5" />
                                <span>{isEn ? 'Isolate' : 'Cách ly'}</span>
                              </span>
                            )}
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold shadow-sm ${
                                disease.severity === 'high'
                                  ? 'bg-rose-100 text-rose-800'
                                  : disease.severity === 'medium'
                                  ? 'bg-amber-100 text-amber-900'
                                  : 'bg-sky-100 text-sky-800'
                              }`}
                            >
                              {disease.severity === 'high'
                                ? isEn
                                  ? 'High'
                                  : 'Cao'
                                : disease.severity === 'medium'
                                ? isEn
                                  ? 'Medium'
                                  : 'TB'
                                : isEn
                                ? 'Mild'
                                : 'Nhẹ'}
                            </span>
                          </div>
                        </div>

                        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-charcoal-950/70 text-[10px] text-white/90 font-medium backdrop-blur-sm">
                            {isAiImage
                              ? isEn
                                ? 'AI Illustration'
                                : 'Minh họa AI'
                              : isEn
                              ? 'Real Photo'
                              : 'Ảnh thực tế'}
                          </span>
                          <span className="text-[10px] text-emerald-200 font-semibold">
                            {disease.organicProtocolVi.length} {isEn ? 'H15 steps' : 'bước H15'}
                          </span>
                        </div>
                      </Link>

                      {/* Card Body */}
                      <div className="p-4 space-y-2.5">
                        <Link to={`/bac-si-cay-trong/${disease.slug}`} className="block">
                          <h3 className="font-serif font-bold text-base text-forest-950 dark:text-cream-50 group-hover:text-herbal-700 dark:group-hover:text-emerald-400 transition leading-snug">
                            {isEn ? disease.nameEn : disease.nameVi}
                          </h3>
                          <p className="text-[11px] italic text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            {disease.scientificName}
                          </p>
                        </Link>

                        <p className="text-xs text-slate-700 dark:text-slate-300 line-clamp-2 leading-relaxed">
                          {isEn ? disease.visualSignsEn[0] : disease.visualSignsVi[0]}
                        </p>

                        {/* Common Host Tags */}
                        <div className="flex flex-wrap gap-1">
                          {disease.commonHosts.slice(0, 3).map((host) => (
                            <span
                              key={host}
                              className="px-2 py-0.5 rounded-md bg-cream-100 dark:bg-charcoal-800 text-slate-600 dark:text-slate-300 border border-forest-100 dark:border-slate-700 text-[10px] font-medium"
                            >
                              {host}
                            </span>
                          ))}
                          {disease.commonHosts.length > 3 && (
                            <span className="px-1.5 py-0.5 text-[10px] text-slate-400">
                              +{disease.commonHosts.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="px-4 pb-4 pt-2 border-t border-forest-50 dark:border-slate-800 space-y-2">
                      {firstRecipe && (
                        <button
                          type="button"
                          onClick={() => openRecipeInCalculator(firstRecipe.id)}
                          className="w-full px-2.5 py-1.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-semibold flex items-center justify-between transition"
                        >
                          <span className="flex items-center gap-1.5 truncate">
                            <Beaker className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">
                              {isEn ? firstRecipe.nameEn : firstRecipe.nameVi}
                            </span>
                          </span>
                          <span className="text-[10px] font-bold shrink-0 ml-1">
                            {isEn ? 'Mix' : 'Pha'} →
                          </span>
                        </button>
                      )}

                      <div className="flex items-center gap-1.5">
                        <Link
                          to={`/bac-si-cay-trong/${disease.slug}`}
                          className="flex-1 py-2 px-3 rounded-xl bg-forest-900 dark:bg-emerald-600 hover:opacity-95 text-white text-xs font-semibold flex items-center justify-center gap-1 transition"
                        >
                          <span>{isEn ? 'View Guide' : 'Xem chi tiết'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => onUseDiseaseInStudio(disease)}
                          title={isEn ? 'Test in Clinic Studio' : 'Đưa vào Phòng Khám'}
                          className="py-2 px-2.5 rounded-xl bg-cream-100 dark:bg-charcoal-800 hover:bg-forest-100 dark:hover:bg-slate-700 text-forest-900 dark:text-cream-100 border border-forest-100 dark:border-slate-700 text-xs font-semibold transition"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            /* Compact E-Commerce List View */
            <div className="space-y-3">
              {filteredDiseases.map((disease) => {
                const meta = getCategoryMeta(disease.category);
                const firstRecipe = ORGANIC_RECIPES.find(
                  (r) => r.id === disease.recommendedRecipeIds[0]
                );
                return (
                  <article
                    key={disease.id}
                    className="bg-white dark:bg-charcoal-900 rounded-2xl p-3.5 border border-forest-100 dark:border-slate-800 hover:border-herbal-500 shadow-sm transition flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5 flex-1 min-w-0">
                      <Link
                        to={`/bac-si-cay-trong/${disease.slug}`}
                        className="w-24 sm:w-32 aspect-[3/2] rounded-xl overflow-hidden shrink-0 bg-charcoal-900"
                      >
                        <img
                          src={disease.imageUrl}
                          alt={isEn ? disease.imageAltEn : disease.imageAltVi}
                          loading="lazy"
                          className="w-full h-full object-cover hover:scale-105 transition duration-300"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${meta.badge}`}
                          >
                            {meta.icon}
                            <span>{meta.short}</span>
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              disease.severity === 'high'
                                ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300'
                                : disease.severity === 'medium'
                                ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300'
                                : 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300'
                            }`}
                          >
                            {disease.severity === 'high'
                              ? isEn
                                ? 'High Risk'
                                : 'Nguy cơ cao'
                              : disease.severity === 'medium'
                              ? isEn
                                ? 'Moderate'
                                : 'Trung bình'
                              : isEn
                              ? 'Mild'
                              : 'Mức nhẹ'}
                          </span>
                          {disease.contagious && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-600 text-white">
                              {isEn ? 'Quarantine' : 'Cần cách ly'}
                            </span>
                          )}
                        </div>

                        <Link to={`/bac-si-cay-trong/${disease.slug}`} className="block">
                          <h3 className="font-serif font-bold text-base text-forest-950 dark:text-cream-50 hover:text-herbal-700 dark:hover:text-emerald-400">
                            {isEn ? disease.nameEn : disease.nameVi}{' '}
                            <span className="font-sans font-normal italic text-xs text-slate-500 dark:text-slate-400">
                              ({disease.scientificName})
                            </span>
                          </h3>
                        </Link>

                        <p className="text-xs text-slate-700 dark:text-slate-300 line-clamp-2">
                          {isEn ? disease.visualSignsEn[0] : disease.visualSignsVi[0]}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap md:flex-col items-center md:items-end gap-2 shrink-0">
                      {firstRecipe && (
                        <button
                          type="button"
                          onClick={() => openRecipeInCalculator(firstRecipe.id)}
                          className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-semibold flex items-center gap-1"
                        >
                          <Beaker className="w-3.5 h-3.5" />
                          <span>{isEn ? 'Calculate Mix' : 'Tính liều pha'}</span>
                        </button>
                      )}
                      <Link
                        to={`/bac-si-cay-trong/${disease.slug}`}
                        className="px-4 py-2 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1"
                      >
                        <span>{isEn ? 'View Guide' : 'Xem chi tiết'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Slide-Over Filter Drawer */}
      {isMobileFilterOpen && (
        <div
          onClick={() => setIsMobileFilterOpen(false)}
          className="fixed inset-0 z-50 bg-charcoal-950/60 backdrop-blur-sm flex justify-start lg:hidden"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-[86%] max-w-sm h-full bg-white dark:bg-charcoal-900 p-5 overflow-y-auto shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                aria-label={isEn ? 'Close filters' : 'Đóng bộ lọc'}
                className="p-1.5 rounded-full text-slate-500 hover:bg-forest-50 dark:hover:bg-charcoal-800"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>
            {renderSidebarContent()}
            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(false)}
              className="w-full py-2.5 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-bold"
            >
              {isEn
                ? `View ${filteredDiseases.length} Results`
                : `Xem ${filteredDiseases.length} Kết Quả`}
            </button>
          </div>
        </div>
      )}

      {/* Disease Detail Modal */}
      {activeDisease && (
        <div
          onClick={() => setActiveDisease(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-charcoal-900 rounded-3xl max-w-2xl w-full p-5 sm:p-7 shadow-2xl border border-forest-100 dark:border-slate-700 max-h-[90vh] overflow-y-auto space-y-4 relative"
          >
            <button
              type="button"
              onClick={() => setActiveDisease(null)}
              aria-label={isEn ? 'Close' : 'Đóng'}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-cream-100 hover:bg-forest-50 dark:hover:bg-charcoal-800"
            >
              <CloseIcon className="w-5 h-5" />
            </button>

            <div className="pr-8">
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                  {getCategoryMeta(activeDisease.category).label}
                </span>
                {activeDisease.contagious && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300">
                    {isEn ? 'Contagious — Isolate' : 'Lây lan — Cần cách ly'}
                  </span>
                )}
              </div>
              <h3 className="font-serif font-bold text-xl text-forest-950 dark:text-cream-50">
                {isEn ? activeDisease.nameEn : activeDisease.nameVi}
              </h3>
              <p className="text-xs italic text-slate-500 dark:text-slate-400">
                {activeDisease.scientificName} • {isEn ? 'Common hosts: ' : 'Hay gặp trên: '}
                {activeDisease.commonHosts.join(', ')}
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <p className="font-bold text-forest-950 dark:text-cream-50 mb-1">
                  {isEn ? 'Visual Signs:' : 'Dấu hiệu nhận biết:'}
                </p>
                <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300">
                  {(isEn ? activeDisease.visualSignsEn : activeDisease.visualSignsVi).map(
                    (v, i) => (
                      <li key={i}>{v}</li>
                    )
                  )}
                </ul>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-1.5">
                <p className="font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{isEn ? 'H15 Organic Protocol:' : 'Phác Đồ Điều Trị Hữu Cơ H15:'}</span>
                </p>
                <ol className="list-decimal list-inside space-y-1 text-slate-800 dark:text-slate-200">
                  {(isEn ? activeDisease.organicProtocolEn : activeDisease.organicProtocolVi).map(
                    (step, i) => (
                      <li key={i}>{step}</li>
                    )
                  )}
                </ol>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeDisease.recoveryTimeline.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700"
                  >
                    <span className="font-bold text-herbal-700 dark:text-emerald-400 text-[10px] uppercase">
                      {isEn ? m.dayLabelEn : m.dayLabelVi}
                    </span>
                    <p className="text-[11px] text-slate-700 dark:text-slate-200 mt-0.5">
                      {isEn ? m.actionEn : m.actionVi}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-slate-700 dark:text-slate-300">
                <strong>{isEn ? 'Safety Note: ' : 'Lưu ý an toàn: '}</strong>
                {isEn ? activeDisease.safetyNoteEn : activeDisease.safetyNoteVi}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-forest-100 dark:border-slate-800">
              {activeDisease.recommendedRecipeIds[0] ? (
                <button
                  type="button"
                  onClick={() => {
                    openRecipeInCalculator(activeDisease.recommendedRecipeIds[0]);
                    setActiveDisease(null);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 text-xs font-semibold flex items-center gap-1.5"
                >
                  <Beaker className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Open Dosage Calculator' : 'Mở Máy Tính Pha Chế'}</span>
                </button>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={() => {
                  onUseDiseaseInStudio(activeDisease);
                  setActiveDisease(null);
                }}
                className="px-4 py-2 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1.5"
              >
                <span>{isEn ? 'Load Into Clinic Studio' : 'Đưa Vào Phòng Khám'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
