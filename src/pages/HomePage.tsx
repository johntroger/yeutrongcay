import React, { useMemo, useState, useEffect, useDeferredValue, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Plant, PlantCategory } from '../types/index.ts';
import { SEED_PLANTS } from '../data/plants.ts';
import { getPlants } from '../services/apiService.ts';
import { useSEO } from '../utils/useSEO.ts';
import { MedicalDisclaimer } from '../components/MedicalDisclaimer.tsx';
import { PlantCard } from '../components/PlantCard.tsx';
import { PlantListItem } from '../components/PlantListItem.tsx';
import { PlantFilterBar, FilterState, ActiveFilterPills, MobileFilterDrawer } from '../components/PlantFilterBar.tsx';
import { useLanguage } from '../context/LanguageContext.tsx';
import { getPlantEnglishData } from '../i18n/plantTranslationsLazy.ts';
import { getPlantSubcategory, getPlantsForCollection } from '../data/collections.ts';
import { matchPlantSearch, calculateRelevance } from '../utils/searchUtils.ts';
import { interleaveMarketplaceItems, getCategoryConfig, getAllEcosystemCategories } from '../config/ecosystemRegistry.ts';
import { plantReviewService } from '../services/plantReviewService.ts';
import { HomeHero } from '../components/home/HomeHero.tsx';
import { HomeCategoryGrid } from '../components/home/HomeCategoryGrid.tsx';
import { HomeLatestArticles } from '../components/home/HomeLatestArticles.tsx';
import { HomeAgritechNews } from '../components/home/HomeAgritechNews.tsx';
import {
  Filter,
  Sparkles,
  MapPin,
  Stethoscope,
  Coins,
  MessageCircle,
  ArrowUpRight,
  Calendar,
  ShieldCheck,
  RotateCcw,
  ChevronDown,
  Check,
  ArrowUpDown,
  LayoutGrid,
  List,
  X
} from 'lucide-react';
import { BrandHeart } from '../components/brand/BrandHeart.tsx';
import { tx } from '../utils/localeUtils.ts';

export type SortOption = 'default' | 'hearts' | 'easy' | 'name_asc' | 'drought' | 'newest';

const SORT_OPTIONS: { id: SortOption; labelVi: string; labelEn: string; icon: React.ReactNode }[] = [
  { id: 'default', labelVi: 'Mặc định (Tuyển chọn)', labelEn: 'Curated (Default)', icon: '⚡' },
  { id: 'hearts', labelVi: 'Được yêu thích nhất', labelEn: 'Most Loved (Hearts)', icon: <BrandHeart className="inline-block w-3.5 h-3.5 align-[-2px]" /> },
  { id: 'easy', labelVi: 'Dễ trồng nhất (1/5 sao)', labelEn: 'Easiest to Grow (1/5)', icon: '🌱' },
  { id: 'name_asc', labelVi: 'Tên thực vật A → Z', labelEn: 'Name (A → Z)', icon: '🔤' },
  { id: 'drought', labelVi: 'Ít tốn công tưới (Chịu hạn)', labelEn: 'Drought Tolerant', icon: '💧' },
  { id: 'newest', labelVi: 'Mới cập nhật gần đây', labelEn: 'Recently Added', icon: '⏱️' },
];

interface UtilityFeatureItem {
  id: string;
  titleVi: string;
  titleEn: string;
  descVi: string;
  descEn: string;
  icon?: React.ComponentType<{ className?: string }>;
  emoji?: string;
  badge?: string;
  path: string;
  bgIcon: string;
  hoverBorder: string;
}

const UTILITY_FEATURES: UtilityFeatureItem[] = [
  {
    id: 'calendar',
    titleVi: 'Lịch Nông Vụ',
    titleEn: 'Seasonal Calendar',
    descVi: 'Lịch gieo trồng 12 tháng 3 miền',
    descEn: '12-month farming timetable',
    icon: Calendar,
    path: '/lich-nong-vu',
    bgIcon: 'bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 border-teal-200/60 dark:border-teal-800/60',
    hoverBorder: 'hover:border-teal-400 dark:hover:border-teal-500',
  },
  {
    id: 'garden',
    titleVi: 'Vườn Của Tôi',
    titleEn: 'My Garden',
    descVi: 'Quản lý chậu cây & ảnh lớn lên',
    descEn: 'Manage balcony pots & milestones',
    emoji: '🏡',
    path: '/vuon-cua-toi',
    bgIcon: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border-emerald-200/60 dark:border-emerald-800/60',
    hoverBorder: 'hover:border-emerald-400 dark:hover:border-emerald-500',
  },
  {
    id: 'clinic',
    titleVi: 'Bác Sĩ Cây (3s)',
    titleEn: 'AI Plant Clinic',
    descVi: 'Chẩn đoán sâu bệnh qua ảnh lá',
    descEn: 'Instant 3s leaf diagnosis',
    icon: Stethoscope,
    path: '/bac-si-cay-trong',
    bgIcon: 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border-rose-200/60 dark:border-rose-800/60',
    hoverBorder: 'hover:border-rose-400 dark:hover:border-rose-500',
  },
  {
    id: 'swap',
    titleVi: 'Trạm Đổi Cây',
    titleEn: 'Plant Swap',
    descVi: 'Tặng hạt giống, đổi cành giâm',
    descEn: 'Share seeds & cuttings safely',
    icon: MapPin,
    path: '/trao-doi-cay',
    bgIcon: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border-emerald-200/60 dark:border-emerald-800/60',
    hoverBorder: 'hover:border-emerald-400 dark:hover:border-emerald-500',
  },
  {
    id: 'web3',
    titleVi: 'Hộ Chiếu Cây',
    titleEn: 'Plant Passport',
    badge: 'MS8',
    descVi: 'Đúc hộ chiếu số, bảo vệ nguồn gen',
    descEn: 'Digital passport on Testnet',
    icon: ShieldCheck,
    path: '/web3-sandbox',
    bgIcon: 'bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 border-orange-200/60 dark:border-orange-800/60',
    hoverBorder: 'hover:border-orange-400 dark:hover:border-orange-500',
  },
  {
    id: 'monetization',
    titleVi: 'Kinh Tế Xanh',
    titleEn: 'Green Economy',
    descVi: 'Thu nhập từ vườn ban công',
    descEn: 'Monetize urban gardening',
    icon: Coins,
    path: '/kiem-tien-tu-vuon',
    bgIcon: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border-amber-200/60 dark:border-amber-800/60',
    hoverBorder: 'hover:border-amber-400 dark:hover:border-amber-500',
  },
  {
    id: 'contact',
    titleVi: 'Liên Hệ & Hợp Tác',
    titleEn: 'Contact Hub',
    descVi: 'Gửi góp ý, đăng ký đối tác',
    descEn: 'Feedback & nursery partnership',
    icon: MessageCircle,
    path: '/lien-he',
    bgIcon: 'bg-forest-50 dark:bg-charcoal-800 text-forest-600 dark:text-forest-300 border-forest-200/60 dark:border-forest-700/60',
    hoverBorder: 'hover:border-forest-400 dark:hover:border-forest-400',
  },
];

interface HomePageProps {
  activeMode: PlantCategory;
  onModeChange?: (mode: PlantCategory) => void;
  searchQuery: string;
  onClearSearch: () => void;
  onScrollToSection?: (id: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  activeMode,
  onModeChange,
  searchQuery,
  onClearSearch,
}) => {
  const { t, isEn, zhContentRev } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [allPlants, setAllPlants] = useState<Plant[]>(SEED_PLANTS);
  const [visibleCount, setVisibleCount] = useState(9);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const observerTarget = useRef<HTMLDivElement>(null);

  // Bộ lọc đa tiêu chí đồng bộ URL (Mặc định 'all' cho sàn thương mại điện tử 7 ngành hàng)
  const [filters, setFilters] = useState<FilterState>(() => {
    const urlCat = searchParams.get('cat') as PlantCategory | null;
    return {
      category: urlCat || 'all',
      subcategory: searchParams.get('subcat') || undefined,
      tag: searchParams.get('tag') || undefined,
      collection: searchParams.get('collection') || undefined,
      sunlight: (searchParams.get('sunlight') as any) || 'all',
      watering: (searchParams.get('watering') as any) || 'all',
      difficulty: (searchParams.get('difficulty') as any) || 'all',
    };
  });

  // Khách vào bằng liên kết lọc sẵn (?cat=, ?tag=...) thì đưa thẳng tới kho tra cứu, không hiện phần giới thiệu
  const [isDeepLink] = useState(() =>
    ['cat', 'subcat', 'tag', 'collection', 'sunlight', 'watering', 'difficulty'].some((k) => searchParams.has(k))
  );
  const showIntro = !isDeepLink && !searchQuery.trim();

  const scrollToCatalog = () => {
    document.getElementById('bach-khoa')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>(() => {
    try {
      return (localStorage.getItem('ytc_plant_view_mode') as 'grid' | 'list') || 'grid';
    } catch {
      return 'grid';
    }
  });

  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);
  const categoryDropdownRef = useRef<HTMLDivElement>(null);
  const sortDropdownRef = useRef<HTMLDivElement>(null);

  const handleViewModeChange = (mode: 'grid' | 'list') => {
    setViewMode(mode);
    try {
      localStorage.setItem('ytc_plant_view_mode', mode);
    } catch {}
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(e.target as Node)) {
        setIsCategoryDropdownOpen(false);
      }
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(e.target as Node)) {
        setIsSortDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Sidebar phản hồi tức thì; lưới sản phẩm lọc ở mức ưu tiên thấp để không bị giật
  const deferredFilters = useDeferredValue(filters);
  const isGridStale = deferredFilters !== filters;

  // Reset phân trang hiển thị khi thay đổi bộ lọc hoặc từ khóa tìm kiếm
  useEffect(() => {
    setVisibleCount(9);
  }, [filters, searchQuery]);

  // Đồng bộ URL khi filters thay đổi
  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    const params = new URLSearchParams();
    if (newFilters.category !== 'all') params.set('cat', newFilters.category);
    if (newFilters.subcategory) params.set('subcat', newFilters.subcategory);
    if (newFilters.tag) params.set('tag', newFilters.tag);
    if (newFilters.collection) params.set('collection', newFilters.collection);
    if (newFilters.sunlight !== 'all') params.set('sunlight', newFilters.sunlight);
    if (newFilters.watering !== 'all') params.set('watering', newFilters.watering);
    if (newFilters.difficulty !== 'all') params.set('difficulty', newFilters.difficulty);
    setSearchParams(params, { replace: true });

    if (newFilters.category !== 'all' && newFilters.category !== activeMode) {
      onModeChange?.(newFilters.category);
    }
  };

  // Đồng bộ khi activeMode đổi từ Navbar (bỏ qua lần mount đầu để trang chủ mặc định hiển thị Tất cả)
  const isFirstModeSync = useRef(true);
  useEffect(() => {
    if (isFirstModeSync.current) {
      isFirstModeSync.current = false;
      return;
    }
    setFilters((prev) => (prev.category === activeMode ? prev : { ...prev, category: activeMode }));
    setVisibleCount(9);
  }, [activeMode]);

  // Đọc params từ URL khi mount hoặc điều hướng
  useEffect(() => {
    const tag = searchParams.get('tag') || undefined;
    const collection = searchParams.get('collection') || undefined;
    const subcat = searchParams.get('subcat') || undefined;
    if (tag || collection || subcat) {
      setFilters((prev) => ({
        ...prev,
        tag: tag ?? prev.tag,
        collection: collection ?? prev.collection,
        subcategory: subcat ?? prev.subcategory,
      }));
    }
  }, [searchParams]);

  // Tải dữ liệu cây thực tế từ MySQL qua Cloudflare Edge API
  useEffect(() => {
    let isMounted = true;
    getPlants().then(({ plants }) => {
      if (isMounted && plants && plants.length > 0) {
        setAllPlants(plants);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // Danh sách chuyên mục hệ sinh thái động (Tự động mở rộng khi có category mới)
  const [extraCategoryRevision, setExtraCategoryRevision] = useState(0);

  useEffect(() => {
    const handleCategoryUpdate = () => {
      setExtraCategoryRevision((prev) => prev + 1);
    };
    window.addEventListener('ytc_ecosystem_categories_updated', handleCategoryUpdate);
    return () => {
      window.removeEventListener('ytc_ecosystem_categories_updated', handleCategoryUpdate);
    };
  }, []);

  const ecosystemCategories = useMemo(() => {
    return getAllEcosystemCategories(allPlants);
  }, [allPlants, extraCategoryRevision, zhContentRev]);

  const horizontalFilterCategories = useMemo(() => {
    return [
      {
        id: 'all',
        label: tx({ vi: `Tất Cả ${ecosystemCategories.length} Ngành Hàng`, en: `All Categories (${ecosystemCategories.length})`, zh: `全部分类 (${ecosystemCategories.length})` }),
        icon: '🌿',
        count: allPlants.length,
      },
      ...ecosystemCategories.map((cat) => ({
        id: cat.id,
        label: isEn ? (cat.shortLabelEn || cat.labelEn) : (cat.shortLabelVi || cat.labelVi),
        icon: cat.icon,
        count: allPlants.filter((p) => p.category === cat.id).length,
      })),
    ];
  }, [ecosystemCategories, allPlants, isEn]);

  // Lọc cây đa chiều: Category, Subcategory, Collection, Tag, Điều kiện sinh trưởng, Tìm kiếm
  const filteredPlants = useMemo(() => {
    const hasSearchQuery = Boolean(searchQuery.trim());
    const collectionPlantIds = deferredFilters.collection
      ? new Set(getPlantsForCollection(deferredFilters.collection, allPlants).map((cp) => cp.id))
      : null;

    const matched = allPlants.filter((plant) => {
      // 1. Lọc theo từ khóa tìm kiếm (Khi người dùng gõ tìm kiếm, tìm thông minh xuyên suốt toàn bộ kho cây)
      if (hasSearchQuery) {
        if (!matchPlantSearch(plant, searchQuery)) {
          return false;
        }
      } else {
        // Khi KHÔNG có từ khóa tìm kiếm, lọc theo Category được chọn
        if (deferredFilters.category !== 'all' && plant.category !== deferredFilters.category) {
          return false;
        }
      }

      // 2. Lọc theo Subcategory
      if (deferredFilters.subcategory) {
        const sub = getPlantSubcategory(plant.id);
        if (sub?.id !== deferredFilters.subcategory) {
          return false;
        }
      }

      // 3. Lọc theo Collection (Bộ sưu tập) - tra cứu O(1)
      if (collectionPlantIds && !collectionPlantIds.has(plant.id)) {
        return false;
      }

      // 4. Lọc theo Thẻ Tag
      if (deferredFilters.tag) {
        const targetTag = deferredFilters.tag.toLowerCase();
        const enData = getPlantEnglishData(plant.id);
        const enTags = enData?.tags.map((t) => t.toLowerCase()) || [];
        const viTags = plant.tags.map((t) => t.toLowerCase());
        const hasTag = viTags.includes(targetTag) || enTags.includes(targetTag);
        if (!hasTag) return false;
      }

      // 5. Lọc theo Ánh sáng
      if (deferredFilters.sunlight !== 'all' && plant.sunlight !== deferredFilters.sunlight) {
        return false;
      }

      // 6. Lọc theo Lịch tưới
      if (deferredFilters.watering !== 'all' && plant.watering !== deferredFilters.watering) {
        return false;
      }

      // 7. Lọc theo Độ khó
      if (deferredFilters.difficulty !== 'all') {
        if (deferredFilters.difficulty === 'easy' && plant.propagation_difficulty > 1) return false;
        if (deferredFilters.difficulty === 'medium' && (plant.propagation_difficulty < 2 || plant.propagation_difficulty > 3)) return false;
        if (deferredFilters.difficulty === 'hard' && plant.propagation_difficulty < 4) return false;
      }

      return true;
    });

    // Sắp xếp và phân bổ kết quả
    if (hasSearchQuery) {
      matched.sort((a, b) => calculateRelevance(b, searchQuery) - calculateRelevance(a, searchQuery));
      return matched;
    }

    // Lọc theo độ yêu thích (Trái Tim Đỏ cao nhất lên đầu)
    if (sortBy === 'hearts') {
      matched.sort((a, b) => {
        const sa = plantReviewService.getCachedSummary(a.slug);
        const sb = plantReviewService.getCachedSummary(b.slug);
        const scoreA = sa.total_reviews > 0 ? sa.average_hearts * 100 + sa.total_reviews : 0;
        const scoreB = sb.total_reviews > 0 ? sb.average_hearts * 100 + sb.total_reviews : 0;
        return scoreB - scoreA;
      });
      return matched;
    }

    // Dễ trồng nhất (Độ khó 1/5 sao lên đầu)
    if (sortBy === 'easy') {
      matched.sort((a, b) => {
        const diffA = a.propagation_difficulty || 1;
        const diffB = b.propagation_difficulty || 1;
        return diffA - diffB;
      });
      return matched;
    }

    // Tên thực vật A -> Z
    if (sortBy === 'name_asc') {
      matched.sort((a, b) => {
        const nameA = isEn ? (a.common_name_en || a.common_name) : a.common_name;
        const nameB = isEn ? (b.common_name_en || b.common_name) : b.common_name;
        return nameA.localeCompare(nameB, tx({ vi: "vi", en: "en", zh: "zh" }));
      });
      return matched;
    }

    // Ít tốn công tưới nước (Chịu hạn tốt)
    if (sortBy === 'drought') {
      const waterScore = (w: string) => (w === 'drought_tolerant' ? 1 : w === 'moderate' ? 2 : 3);
      matched.sort((a, b) => waterScore(a.watering) - waterScore(b.watering));
      return matched;
    }

    // Mới cập nhật gần đây
    if (sortBy === 'newest') {
      matched.sort((a, b) => b.id.localeCompare(a.id, undefined, { numeric: true }));
      return matched;
    }

    // Khi duyệt Tất Cả: Áp dụng thuật toán Smart Marketplace Interleaving trộn đều 7 ngành hàng
    if (deferredFilters.category === 'all') {
      return interleaveMarketplaceItems(matched);
    }

    return matched;
  }, [allPlants, deferredFilters, searchQuery, sortBy, isEn]);

  // Danh sách tags có sẵn kèm số lượng bài viết
  const availableTags = useMemo(() => {
    const counts: Record<string, number> = {};
    const relevantPlants = filters.category === 'all'
      ? allPlants
      : allPlants.filter((p) => p.category === filters.category);

    for (const p of relevantPlants) {
      for (const t of p.tags || []) {
        counts[t] = (counts[t] || 0) + 1;
      }
    }
    return Object.entries(counts)
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count);
  }, [allPlants, filters.category]);

  const handleResetFilters = () => {
    handleFilterChange({
      category: 'all',
      subcategory: undefined,
      tag: undefined,
      collection: undefined,
      sunlight: 'all',
      watering: 'all',
      difficulty: 'all',
    });
    onClearSearch();
  };

  // Danh sách hiển thị
  const displayedPlants = useMemo(() => {
    if (searchQuery.trim()) {
      return filteredPlants;
    }
    return filteredPlants.slice(0, visibleCount);
  }, [filteredPlants, searchQuery, visibleCount]);

  // Tự động kích hoạt nạp thêm cây mượt mà khi người dùng cuộn tới cuối danh sách (Infinite Windowing)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + 6, filteredPlants.length));
        }
      },
      { threshold: 0.1, rootMargin: '300px' }
    );
    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }
    return () => observer.disconnect();
  }, [filteredPlants.length]);

  const categoryInfoMap: Record<PlantCategory, { path: string; name: string }> = {
    herb: {
      path: '/thao-duoc',
      name: tx({ vi: "Tủ Thuốc Xanh (Thảo Dược Bản Địa)", en: "Green Pharmacy (Native Medicinal Herbs)", zh: "绿色药房 (本土药用草药)" }),
    },
    fruit: {
      path: '/cay-an-trai',
      name: tx({ vi: "Trái Ngọt Phố (Cây Ăn Quả Đô Thị)", en: "Balcony Fruits (Urban Orchards)", zh: "阳台果树 (都市果园)" }),
    },
    ornamental: {
      path: '/cay-canh',
      name: tx({ vi: "Cây Cảnh & Không Gian Thư Thái", en: "Bonsai & Calming Living Spaces", zh: "观赏植物与盆景 & 舒缓生活空间" }),
    },
    space: {
      path: '/khong-gian-xanh',
      name: tx({ vi: "Không Gian Trồng Phố", en: "Urban Growing Spaces", zh: "都市种植空间" }),
    },
    recycle: {
      path: '/sang-che-tai-che',
      name: tx({ vi: "Tái Chế Làm Vườn", en: "Upcycled Garden DIY", zh: "废旧改造园艺DIY" }),
    },
    culinary: {
      path: '/am-thuc-duoc-thien',
      name: tx({ vi: "Ẩm Thực & Đồ Uống Xanh", en: "Herbal Kitchen & Drinks", zh: "草本厨房与饮品" }),
    },
    forest: {
      path: '/vuon-quoc-gia',
      name: tx({ vi: "Rừng & Khu Sinh Thái", en: "Natural Forests & Eco-Zones", zh: "自然森林与生态区" }),
    },
    multipurpose: {
      path: '/cay-da-dung',
      name: tx({ vi: "Cây Đa Dụng & Nông Lâm Sinh Thái (MPTS)", en: "Multipurpose Trees & Shrubs (MPTS)", zh: "多用途树木 (MPTS)" }),
    },
    endemic: {
      path: '/dac-huu-viet-nam',
      name: tx({ vi: "Thực Vật Đặc Hữu Việt Nam (Chỉ có tại Việt Nam)", en: "Endemic Flora of Vietnam (100% Native)", zh: "越南特有植物 (100% 本土)" }),
    },
    preservation: {
      path: '/bao-quan-rau-cu-qua',
      name: tx({ vi: "Bảo Quản Rau - Củ - Quả Sau Thu Hoạch", en: "Post-Harvest Produce Preservation & Storage", zh: "蔬果采后保鲜与存储" }),
    },
  };

  const currentSortOption = useMemo(() => {
    return SORT_OPTIONS.find((s) => s.id === sortBy) || SORT_OPTIONS[0];
  }, [sortBy]);

  const activeCategoryItem = useMemo(() => {
    if (filters.category === 'all') {
      return {
        id: 'all',
        label: tx({ vi: "Tất Cả Chuyên Mục", en: "All Categories", zh: "所有分类" }),
        icon: '🌿',
        count: allPlants.length,
      };
    }
    const found = horizontalFilterCategories.find((c) => c.id === filters.category);
    if (found) return found;
    const cfg = getCategoryConfig(filters.category as PlantCategory);
    return {
      id: filters.category,
      label: isEn ? cfg.labelEn : cfg.labelVi,
      icon: cfg.icon,
      count: allPlants.filter((p) => p.category === filters.category).length,
    };
  }, [filters.category, horizontalFilterCategories, allPlants, isEn]);

  const hasActiveFilters = Boolean(
    filters.category !== 'all' ||
    filters.difficulty !== 'all' ||
    filters.sunlight !== 'all' ||
    filters.watering !== 'all' ||
    filters.tag ||
    filters.subcategory ||
    filters.collection ||
    sortBy !== 'default' ||
    searchQuery.trim()
  );

  const countByCategory = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of allPlants) counts[p.category] = (counts[p.category] || 0) + 1;
    return counts;
  }, [allPlants]);

  const roundedPlantCount = Math.max(10, Math.floor(allPlants.length / 10) * 10);

  const homeJsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: tx({ vi: "Chuyên mục bách khoa cây trồng", en: "Plant encyclopedia categories", zh: "植物百科分类" }),
        itemListElement: ecosystemCategories.map((cat, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: isEn ? cat.labelEn : cat.labelVi,
          url: `https://yeutrongcay.com${cat.dedicatedPath}`,
        })),
      },
    ],
    [ecosystemCategories, isEn]
  );

  useSEO({
    title: tx({ vi: "Yêu Trồng Cây: Cẩm Nang Cây Bản Địa & Làm Vườn Đô Thị", en: "Yeu Trong Cay: Vietnamese Native Plants & Urban Gardening Guide", zh: "YeuTrongCay：越南本土植物与城市园艺指南" }),
    description: isEn
      ? `Look up ${roundedPlantCount}+ Vietnamese medicinal herbs, fruit trees, ornamentals and endemic plants, with balcony growing guides, a plant doctor and green-economy guides.`
      : `Tra cứu ${roundedPlantCount}+ loài cây thuốc nam, cây ăn trái, cây cảnh, thực vật đặc hữu Việt Nam; hướng dẫn trồng ban công, bác sĩ cây và kinh tế vườn có dẫn nguồn.`,
    canonicalUrl: 'https://yeutrongcay.com/',
    ogImage: 'https://yeutrongcay.com/og-home.jpg',
    jsonLdSchemas: homeJsonLd,
  });

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-charcoal-950 text-charcoal-900 dark:text-cream-100 flex flex-col transition-colors duration-200">
      {/* Plants Catalog Grid with Smart Filter */}
      <main className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 pt-5 sm:pt-6 pb-8 sm:pb-10 flex-1 w-full space-y-6">
        {showIntro && (
          <div className="space-y-10 sm:space-y-12 pb-4">
            <HomeHero
              plantCount={allPlants.length}
              categoryCount={ecosystemCategories.length}
              onExploreCatalog={scrollToCatalog}
            />
            <HomeCategoryGrid categories={ecosystemCategories} countByCategory={countByCategory} />
            <HomeLatestArticles />
            <HomeAgritechNews />
          </div>
        )}

        {/* Hệ Sinh Thái Tiện Ích Chuyên Sâu (Compact Quick Ribbon) */}
        <section aria-label={tx({ vi: "Tiện ích chuyên sâu", en: "Quick Ecosystem Tools", zh: "核心生态工具" })} className="w-full">
          <div className="flex items-center justify-between mb-2.5 px-0.5">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-forest-900 dark:text-cream-100 flex items-center gap-1.5 font-serif">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>{tx({ vi: "Công Cụ Làm Vườn", en: "Garden Tools", zh: "园艺工具" })}</span>
              </h2>
              <span className="hidden sm:inline text-xs text-forest-600 dark:text-forest-400 font-normal">
                • {tx({ vi: "7 công cụ miễn phí cho người làm vườn", en: "7 free garden tools", zh: "7款免费园艺工具" })}
              </span>
            </div>
          </div>

          <div className="flex sm:grid gap-2 sm:gap-2.5 overflow-x-auto pb-2 sm:pb-0 scrollbar-none snap-x sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {UTILITY_FEATURES.map((feat) => {
              const IconComponent = feat.icon;
              return (
                <Link
                  key={feat.id}
                  to={feat.path}
                  className={`group relative p-2.5 sm:p-3 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100/90 dark:border-forest-800/80 shadow-2xs hover:shadow-md ${feat.hoverBorder} hover:scale-[1.01] transition-all duration-200 flex flex-col justify-between w-[150px] sm:w-auto shrink-0 snap-start`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs border ${feat.bgIcon}`}>
                      {feat.emoji ? (
                        <span>{feat.emoji}</span>
                      ) : IconComponent ? (
                        <IconComponent className="w-3.5 h-3.5" />
                      ) : null}
                    </div>
                    <div className="flex items-center gap-1">
                      {feat.badge && (
                        <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-orange-600 text-white">
                          {feat.badge}
                        </span>
                      )}
                      <ArrowUpRight className="w-3.5 h-3.5 text-forest-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                    </div>
                  </div>

                  <div>
                    <h4 className="font-serif font-bold text-xs sm:text-[13px] text-forest-950 dark:text-cream-50 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                      {isEn ? feat.titleEn : feat.titleVi}
                    </h4>
                    <p className="text-[10px] sm:text-[11px] text-forest-600/80 dark:text-forest-400/80 line-clamp-1 mt-0.5 leading-tight">
                      {isEn ? feat.descEn : feat.descVi}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <div id="bach-khoa" className="scroll-mt-24" aria-hidden="true" />

        {/* Nút Mở Bộ Lọc Cho Màn Hình Di Động (< lg) */}
        <div className="lg:hidden flex items-center justify-between gap-3 p-3 bg-white dark:bg-charcoal-900 rounded-2xl border border-forest-100 dark:border-forest-800 shadow-2xs">
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-forest-900 text-white dark:bg-herbal-700 text-xs font-semibold shadow-xs hover:bg-forest-950 transition"
          >
            <Filter className="w-4 h-4" />
            <span>{tx({ vi: "Mở Bộ Lọc Cây Trồng", en: "Open Filter Sidebar", zh: "打开筛选侧边栏" })}</span>
            <span className="ml-1 px-2 py-0.5 rounded-full bg-white/20 text-[11px]">
              {filteredPlants.length} {tx({ vi: "cây", en: "plants", zh: "株植物" })}
            </span>
          </button>
        </div>

        {/* Mobile Slide-Over Drawer */}
        <MobileFilterDrawer
          isOpen={isMobileFilterOpen}
          onClose={() => setIsMobileFilterOpen(false)}
          filteredCount={filteredPlants.length}
        >
          <PlantFilterBar
            filters={filters}
            onFilterChange={handleFilterChange}
            totalCount={allPlants.length}
            plants={allPlants}
            filteredCount={filteredPlants.length}
            onReset={handleResetFilters}
            availableTags={availableTags}
          />
        </MobileFilterDrawer>

        {/* Horizontal Category Shelf (Cơ Chế Động Theo Hệ Thống Chuyên Mục) */}
        <div className="mb-6 -mt-2">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {horizontalFilterCategories.map((catItem) => {
              const isSelected = filters.category === catItem.id;
              return (
                <button
                  key={catItem.id}
                  type="button"
                  onClick={() => handleFilterChange({ ...filters, category: catItem.id as any, subcategory: undefined })}
                  className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-forest-900 text-white dark:bg-emerald-600 border-forest-900 dark:border-emerald-500 shadow-sm scale-102'
                      : 'bg-white dark:bg-charcoal-900 text-forest-800 dark:text-forest-200 border-forest-100 dark:border-forest-800 hover:border-forest-300 dark:hover:border-forest-700'
                  }`}
                >
                  <span>{catItem.icon}</span>
                  <span>{catItem.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isSelected ? 'bg-white/20 text-white' : 'bg-forest-100 dark:bg-charcoal-800 text-forest-600 dark:text-forest-400'}`}>
                    {catItem.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* GIAO DIỆN 2 CỘT CHUẨN THƯƠNG MẠI ĐIỆN TỬ: TRÁI LÀ BỘ LỌC, PHẢI LÀ NỘI DUNG */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* CỘT TRÁI: BỘ LỌC SIDEBAR CỐ ĐỊNH (DESKTOP STICKY) */}
          <aside className="hidden lg:block w-72 xl:w-80 shrink-0 sticky top-24 self-start max-h-[calc(100vh-7rem)] overflow-y-auto overscroll-contain pr-1">
            <PlantFilterBar
              filters={filters}
              onFilterChange={handleFilterChange}
              totalCount={allPlants.length}
            plants={allPlants}
              filteredCount={filteredPlants.length}
              onReset={handleResetFilters}
              availableTags={availableTags}
            />
          </aside>

          {/* CỘT PHẢI: NỘI DUNG SẢN PHẨM & BÁCH KHOA CÂY TRỒNG */}
          <div id="search-results" className="flex-1 min-w-0 space-y-6 w-full scroll-mt-24">
            {/* Tiêu đề & Thống kê kết quả lọc */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-forest-100 dark:border-forest-800">
              <div>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-forest-900 dark:text-cream-50 tracking-tight">
                  {filters.category === 'all'
                    ? tx({ vi: `Bách Khoa Cây Trồng (${allPlants.length} hồ sơ)`, en: `Plant Encyclopedia (${allPlants.length} profiles)`, zh: `植物百科全书 (${allPlants.length} 份档案)` })
                    : (() => {
                        const c = getCategoryConfig(filters.category as PlantCategory);
                        const count = allPlants.filter(p => p.category === filters.category).length;
                        return isEn ? `${c.headingEn} (${count})` : `${c.headingVi} (${count})`;
                      })()}
                </h2>
                <p className="text-xs sm:text-sm text-forest-700 dark:text-forest-300 mt-1">
                  {searchQuery
                    ? isEn
                      ? `Found ${filteredPlants.length} plants matching "${searchQuery}"`
                      : `Tìm thấy ${filteredPlants.length} cây phù hợp từ khóa "${searchQuery}"`
                    : isEn
                    ? `Showing ${displayedPlants.length} of ${filteredPlants.length} curated publications matching active filters`
                    : `Hiển thị ${displayedPlants.length} / ${filteredPlants.length} ấn phẩm tuyển chọn phù hợp bộ lọc hiện tại`}
                </p>
              </div>

              {/* Toolbar điều khiển: Chuyên mục nhanh, Sắp xếp thông minh, Chuyển Grid/List */}
              <div className="self-start sm:self-auto flex items-center gap-2 flex-wrap">
                {/* 1. Interactive Category Dropdown */}
                <div ref={categoryDropdownRef} className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      setIsCategoryDropdownOpen((prev) => !prev);
                      setIsSortDropdownOpen(false);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer border shadow-2xs ${
                      isCategoryDropdownOpen || filters.category !== 'all'
                        ? 'bg-forest-900 text-white dark:bg-emerald-700 border-forest-900 dark:border-emerald-600'
                        : 'bg-white dark:bg-charcoal-900 text-forest-800 dark:text-cream-100 border-forest-100 dark:border-forest-800 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                    }`}
                    title={tx({ vi: "Chọn chuyên mục tra cứu", en: "Filter by category", zh: "按分类筛选" })}
                  >
                    <Filter className="w-3.5 h-3.5 text-herbal-400 shrink-0" />
                    <span className="hidden md:inline text-forest-300 dark:text-forest-200 font-normal">
                      {t('common.category')}:
                    </span>
                    <span className="flex items-center gap-1 font-bold">
                      <span>{activeCategoryItem.icon}</span>
                      <span className="truncate max-w-[120px] sm:max-w-none">{activeCategoryItem.label}</span>
                      <span className="text-[10px] opacity-80">({activeCategoryItem.count})</span>
                    </span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isCategoryDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isCategoryDropdownOpen && (
                    <div className="absolute left-0 sm:left-auto sm:right-0 top-full mt-2 w-72 max-w-[calc(100vw-2rem)] max-h-96 overflow-y-auto bg-white dark:bg-charcoal-900 rounded-2xl shadow-xl border border-forest-100 dark:border-forest-800 py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                      <div className="px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-forest-500 dark:text-forest-400 border-b border-forest-100 dark:border-forest-800 flex items-center justify-between">
                        <span>{tx({ vi: "Chuyên Mục Hệ Sinh Thái", en: "Categories", zh: "生态系统分类" })}</span>
                        <span className="text-[10px] lowercase font-normal">{allPlants.length} {tx({ vi: "loài cây", en: "plants", zh: "种植物" })}</span>
                      </div>
                      {horizontalFilterCategories.map((cat) => {
                        const isSelected = filters.category === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => {
                              handleFilterChange({ ...filters, category: cat.id as any, subcategory: undefined });
                              setIsCategoryDropdownOpen(false);
                            }}
                            className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition cursor-pointer ${
                              isSelected
                                ? 'bg-forest-50 dark:bg-charcoal-800 font-bold text-forest-950 dark:text-cream-50'
                                : 'text-forest-800 dark:text-cream-200 hover:bg-forest-50/70 dark:hover:bg-charcoal-800/70'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span className="text-base">{cat.icon}</span>
                              <span>{cat.label}</span>
                            </span>
                            <span className="flex items-center gap-2">
                              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-forest-100 dark:bg-charcoal-700 text-forest-700 dark:text-forest-300 font-mono">
                                {cat.count}
                              </span>
                              {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 2. Interactive Sort Dropdown */}
                <div ref={sortDropdownRef} className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSortDropdownOpen((prev) => !prev);
                      setIsCategoryDropdownOpen(false);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer border shadow-2xs ${
                      sortBy !== 'default'
                        ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800 font-bold'
                        : 'bg-white dark:bg-charcoal-900 text-forest-800 dark:text-cream-100 border-forest-100 dark:border-forest-800 hover:bg-forest-50'
                    }`}
                    title={tx({ vi: "Sắp xếp danh sách cây", en: "Sort plants", zh: "植物排序" })}
                  >
                    <ArrowUpDown className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                    <span className="hidden md:inline text-forest-400 dark:text-forest-300 font-normal">
                      {tx({ vi: "Sắp xếp:", en: "Sort:", zh: "排序：" })}
                    </span>
                    <span className="truncate max-w-[130px] sm:max-w-none">{currentSortOption.icon} {isEn ? currentSortOption.labelEn : currentSortOption.labelVi}</span>
                    <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${isSortDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isSortDropdownOpen && (
                    <div className="absolute left-0 sm:left-auto sm:right-0 top-full mt-2 w-64 max-w-[calc(100vw-2rem)] bg-white dark:bg-charcoal-900 rounded-2xl shadow-xl border border-forest-100 dark:border-forest-800 py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                      <div className="px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-forest-500 dark:text-forest-400 border-b border-forest-100 dark:border-forest-800">
                        {tx({ vi: "Tiêu Chí Sắp Xếp", en: "Sort Publications By", zh: "文章排序方式" })}
                      </div>
                      {SORT_OPTIONS.map((opt) => {
                        const isSelected = sortBy === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              setSortBy(opt.id);
                              setIsSortDropdownOpen(false);
                            }}
                            className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition cursor-pointer ${
                              isSelected
                                ? 'bg-rose-50 dark:bg-rose-950/50 font-bold text-rose-700 dark:text-rose-300'
                                : 'text-forest-800 dark:text-cream-200 hover:bg-forest-50/70 dark:hover:bg-charcoal-800/70'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span>{opt.icon}</span>
                              <span>{isEn ? opt.labelEn : opt.labelVi}</span>
                            </span>
                            {isSelected && <Check className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 3. View Mode Switcher: Grid vs List */}
                <div className="flex items-center bg-forest-100/70 dark:bg-charcoal-800 p-0.5 rounded-xl border border-forest-200/80 dark:border-forest-700">
                  <button
                    type="button"
                    onClick={() => handleViewModeChange('grid')}
                    className={`p-1.5 rounded-lg transition cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-white dark:bg-charcoal-900 text-forest-950 dark:text-cream-50 shadow-2xs font-bold'
                        : 'text-forest-600 dark:text-forest-400 hover:text-forest-900'
                    }`}
                    title={tx({ vi: "Xem dạng lưới thẻ", en: "Grid view", zh: "网格视图" })}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleViewModeChange('list')}
                    className={`p-1.5 rounded-lg transition cursor-pointer ${
                      viewMode === 'list'
                        ? 'bg-white dark:bg-charcoal-900 text-forest-950 dark:text-cream-50 shadow-2xs font-bold'
                        : 'text-forest-600 dark:text-forest-400 hover:text-forest-900'
                    }`}
                    title={tx({ vi: "Xem dạng danh sách tra cứu", en: "List view", zh: "列表视图" })}
                  >
                    <List className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Thanh phím lọc nhanh 1-Click (Quick Filter Chips) */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs -mt-2">
              <span className="text-[11px] font-semibold text-forest-600 dark:text-forest-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500" />
                <span>{tx({ vi: "Lọc nhanh:", en: "Quick filters:", zh: "快速筛选：" })}</span>
              </span>

              {/* Chip 1: Dễ trồng nhất (1/5) */}
              <button
                type="button"
                onClick={() => handleFilterChange({
                  ...filters,
                  difficulty: filters.difficulty === 'easy' ? 'all' : 'easy'
                })}
                className={`shrink-0 px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition border cursor-pointer ${
                  filters.difficulty === 'easy'
                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-2xs'
                    : 'bg-white dark:bg-charcoal-900 text-forest-800 dark:text-forest-200 border-forest-200 dark:border-forest-800 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                }`}
              >
                <span>🌱</span>
                <span>{tx({ vi: "Dễ trồng (1/5)", en: "Easy (1/5)", zh: "容易 (1/5)" })}</span>
                {filters.difficulty === 'easy' && <X className="w-3 h-3" />}
              </button>

              {/* Chip 2: Ưa râm / Trong nhà */}
              <button
                type="button"
                onClick={() => handleFilterChange({
                  ...filters,
                  sunlight: filters.sunlight === 'partial_shade' ? 'all' : 'partial_shade'
                })}
                className={`shrink-0 px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition border cursor-pointer ${
                  filters.sunlight === 'partial_shade'
                    ? 'bg-amber-600 text-white border-amber-700 shadow-2xs'
                    : 'bg-white dark:bg-charcoal-900 text-forest-800 dark:text-forest-200 border-forest-200 dark:border-forest-800 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                }`}
              >
                <span>🌤️</span>
                <span>{tx({ vi: "Ưa râm / Bán râm", en: "Shade / Indoor", zh: "耐阴 / 室内" })}</span>
                {filters.sunlight === 'partial_shade' && <X className="w-3 h-3" />}
              </button>

              {/* Chip 3: Chịu hạn / Ít tưới */}
              <button
                type="button"
                onClick={() => handleFilterChange({
                  ...filters,
                  watering: filters.watering === 'drought_tolerant' ? 'all' : 'drought_tolerant'
                })}
                className={`shrink-0 px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition border cursor-pointer ${
                  filters.watering === 'drought_tolerant'
                    ? 'bg-cyan-600 text-white border-cyan-700 shadow-2xs'
                    : 'bg-white dark:bg-charcoal-900 text-forest-800 dark:text-forest-200 border-forest-200 dark:border-forest-800 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                }`}
              >
                <span>💧</span>
                <span>{tx({ vi: "Chịu hạn tốt", en: "Low Water", zh: "耐旱" })}</span>
                {filters.watering === 'drought_tolerant' && <X className="w-3 h-3" />}
              </button>

              {/* Chip 4: Đã cấp Hộ Chiếu NFT */}
              <button
                type="button"
                onClick={() => handleFilterChange({
                  ...filters,
                  tag: filters.tag === 'Hộ Chiếu NFT' ? undefined : 'Hộ Chiếu NFT'
                })}
                className={`shrink-0 px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition border cursor-pointer ${
                  filters.tag === 'Hộ Chiếu NFT'
                    ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white border-amber-800 shadow-2xs'
                    : 'bg-white dark:bg-charcoal-900 text-forest-800 dark:text-forest-200 border-forest-200 dark:border-forest-800 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                }`}
              >
                <span>🛡️</span>
                <span>{tx({ vi: "Có Hộ Chiếu NFT", en: "NFT Passport", zh: "NFT 护照" })}</span>
                {filters.tag === 'Hộ Chiếu NFT' && <X className="w-3 h-3" />}
              </button>

              {/* Nút đặt lại nhanh nếu có bộ lọc nào đang bật */}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="shrink-0 px-2.5 py-1 rounded-lg text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition flex items-center gap-1 cursor-pointer ml-auto"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{tx({ vi: "Đặt lại", en: "Reset all", zh: "重置全部" })}</span>
                </button>
              )}
            </div>

            {/* Thanh hiển thị các điều kiện đang lọc (Active filter chips kiểu Shopee/Tiki) */}
            <ActiveFilterPills
              filters={filters}
              onFilterChange={handleFilterChange}
              onReset={handleResetFilters}
            />

            {/* Grid hoặc Danh Sách hiển thị sản phẩm cây trồng */}
            {displayedPlants.length > 0 ? (
              <>
                {viewMode === 'grid' ? (
                  <div className={`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 min-h-[50vh] content-start transition-opacity duration-200 ${isGridStale ? 'opacity-60' : 'opacity-100'}`}>
                    {displayedPlants.map((plant) => (
                      <PlantCard
                        key={plant.id}
                        plant={plant}
                        onTagClick={(tag) => handleFilterChange({ ...filters, tag })}
                      />
                    ))}
                  </div>
                ) : (
                  <div className={`space-y-3 min-h-[50vh] transition-opacity duration-200 ${isGridStale ? 'opacity-60' : 'opacity-100'}`}>
                    {displayedPlants.map((plant) => (
                      <PlantListItem
                        key={plant.id}
                        plant={plant}
                        onTagClick={(tag) => handleFilterChange({ ...filters, tag })}
                        isEn={isEn}
                      />
                    ))}
                  </div>
                )}

                {/* Thanh điều hướng xem thêm & mở toàn bộ bách khoa sang tab mới */}
                {!searchQuery && (
                  <div className="mt-8 p-6 rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-900 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="inline-block w-2 h-2 rounded-full bg-herbal-500 animate-pulse"></span>
                        <p className="text-xs uppercase tracking-wider font-bold text-herbal-800 dark:text-herbal-400">
                          {tx({ vi: "Bách Khoa Chuyên Sâu", en: "In-Depth Botanical Guide", zh: "深度植物学指南" })}
                        </p>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-forest-900 dark:text-cream-100 mt-0.5">
                        {isEn
                          ? `Displaying ${displayedPlants.length} of ${filteredPlants.length} curated botanical varieties. Explore more below or open the full catalog.`
                          : `Đang hiển thị ${displayedPlants.length} / ${filteredPlants.length} giống cây tuyển chọn. Bạn có thể xem thêm hoặc mở chuyên mục đầy đủ trong tab mới.`}
                      </p>
                    </div>

                    <div ref={observerTarget} className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
                      {visibleCount < filteredPlants.length && (
                        <button
                          onClick={() => setVisibleCount((prev) => Math.min(prev + 6, filteredPlants.length))}
                          className="flex-1 sm:flex-initial px-5 py-2.5 rounded-2xl bg-forest-50 dark:bg-charcoal-800 hover:bg-forest-100 dark:hover:bg-charcoal-700 text-forest-900 dark:text-cream-100 text-xs font-semibold border border-forest-200 dark:border-forest-700 transition text-center"
                        >
                          {isEn
                            ? `Show 6 More Plants (${filteredPlants.length - visibleCount} remaining)`
                            : `Xem Thêm 6 Cây (${filteredPlants.length - visibleCount} cây còn lại)`}
                        </button>
                      )}

                      {filters.category !== 'all' && (
                        <Link
                          to={categoryInfoMap[filters.category].path}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 sm:flex-initial px-5 py-2.5 rounded-2xl bg-forest-900 hover:bg-forest-950 text-white text-xs font-semibold shadow-md hover:shadow-lg transition flex items-center justify-center gap-1.5"
                        >
                          <span>{tx({ vi: "Mở Toàn Bộ Chuyên Mục (Tab Mới)", en: "Open Full Category (New Tab)", zh: "打开完整分类 (新标签页)" })}</span>
                          <ArrowUpRight className="w-4 h-4 text-herbal-400" />
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-16 bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-forest-800 p-8 max-w-md mx-auto shadow-sm">
                <Sparkles className="w-10 h-10 text-herbal-600 dark:text-herbal-400 mx-auto mb-3" />
                <h3 className="text-base font-bold text-forest-900 dark:text-cream-50 mb-1">
                  {tx({ vi: "Không tìm thấy cây phù hợp bộ lọc", en: "No matching plants found", zh: "未找到匹配的植物" })}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                  {tx({ vi: "Thử bỏ bớt một số điều kiện lọc hoặc đặt lại bộ lọc để xem toàn bộ danh mục.", en: "Try removing some filter conditions or resetting the tags.", zh: "请尝试减少筛选条件或重置标签。" })}
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-4 py-2 bg-forest-900 dark:bg-herbal-700 text-white rounded-xl text-xs font-medium hover:bg-forest-950 transition flex items-center gap-1.5 mx-auto"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{tx({ vi: "Đặt lại toàn bộ bộ lọc", en: "Reset all filters", zh: "重置所有筛选" })}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* 2. Tuyên Bố Miễn Trừ Y Tế & An Toàn Thảo Dược Bản Địa (Dưới Cùng Trang Chủ) */}
      <div className="py-2">
        <MedicalDisclaimer />
      </div>
    </div>
  );
};
