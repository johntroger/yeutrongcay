import React, { Suspense, lazy, useState, useEffect, useMemo } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  Leaf,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import type {
  UserGarden,
  GardenPlant,
  PlantDiaryEntry,
  PlantGrowthStatus,
  UserProfile,
  GardenCareItemType,
  GardenType
} from '../types/index.ts';
import type { RegionKey } from '../data/seasonalCalendar.ts';
import { SEASONAL_CALENDAR_DATA } from '../data/seasonalCalendar.ts';
import { localizeMonthData } from '../data/seasonalCalendarEn.ts';
import { SEED_PLANTS } from '../data/plants.ts';
import {
  matchGardenPlantToSeedPlant,
  evaluatePlantSeasonality
} from '../utils/gardenSeasonalIntegration.ts';
import {
  GardenTasksTab,
  GardenTimelineTab,
  GardenSupplyShopModal,
  PlantCareDetailModal,
  type DailyQuestsState
} from '../components/garden/index.ts';
import {
  getUserInventory,
  saveUserInventory,
  buyInventoryItem,
  applyCareAction,
  consumeInventoryItem,
  GARDEN_ECO_ITEMS,
  detectRequiredItemForTask,
  calculateHarvestSeedYield,
  sellInventorySeeds,
  playGardenSound
} from '../services/gardenGameService.ts';
import {
  plantPassportRegistryService,
  getUsernameFromEmail
} from '../services/plantPassportRegistryService.ts';
import {
  isNotificationSupported,
  isCareReminderEnabled,
  setCareReminderEnabled,
  requestNotificationPermission,
  sendBotanicalNotification,
  checkAndNotifyCareTasks
} from '../services/notificationService.ts';
import { notifySaveError, saveErrorText } from '../services/authFetch.ts';
import {
  getGardenData,
  updateGardenProfile,
  addGardenPlant,
  addPlantDiaryEntry,
  getUserKarma,
  logCareAction,
  deleteGardenPlant,
  deletePlantDiary,
  buyGardenEcoItem,
  sellGardenSeedsAction,
  syncGuestGardenDataAction,
  careGamifiedPlantAction,
  batchCarePlantsAction,
  harvestPlantCropAction,
  claimDailyDewAction,
  claimSeasonalTaskAction
} from '../services/apiService.ts';
import { getKarmaState } from '../services/karmaService.ts';
import { getClinicHistory } from '../services/clinicHistoryService.ts';
import {
  getPlantZonesMap,
  setPlantZone,
  savePlantZonesMap,
  getHarvestLogs,
  appendHarvestLog,
  saveHarvestLogs,
  getGardenUiPrefs,
  saveGardenUiPrefs
} from '../services/gardenStudioStoreService.ts';
import {
  GARDEN_ZONES,
  computeGardenAnalytics,
  build7DayCareForecast,
  filterAndSortGardenPlants,
  buildGardenCareIcs,
  createGardenBackupPayload,
  parseGardenBackupPayload,
  evaluatePlantCareStatus,
  inferPlantZone,
  type GardenZoneId,
  type GardenPlantSortOption,
  type GardenPlantStatusFilter,
  type HarvestLogRecord
} from '../engines/garden/gardenStudioEngine.ts';
import {
  GardenHeader,
  GardenPlantsTab,
  PlantFormModal,
  EditGardenProfileModal,
  AddDiaryModal,
  BeforeAfterCompareModal,
  ConfirmActionModal,
  type GardenTabId,
  type ConfirmDialogState,
  type GardenKarmaSummary
} from '../features/garden/index.ts';
import { useSEO } from '../utils/useSEO.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { tx } from '../utils/localeUtils.ts';

const GardenBookPrintModal = lazy(() =>
  import('../components/GardenBookPrintModal.tsx').then((m) => ({ default: m.GardenBookPrintModal }))
);
const BotanicalNftGallery = lazy(() =>
  import('../components/BotanicalNftGallery.tsx').then((m) => ({ default: m.BotanicalNftGallery }))
);
const PlantOnChainMintModal = lazy(() =>
  import('../components/garden/PlantOnChainMintModal.tsx').then((m) => ({ default: m.PlantOnChainMintModal }))
);
const GardenAnalyticsTab = lazy(() =>
  import('../features/garden/GardenAnalyticsTab.tsx').then((m) => ({ default: m.GardenAnalyticsTab }))
);

export interface GardenPageProps {
  currentUser?: UserProfile | null;
}

const VALID_TABS: GardenTabId[] = ['plants', 'tasks', 'timeline', 'analytics', 'nft_gallery'];

export const GardenPage: React.FC<GardenPageProps> = ({ currentUser: propUser }) => {
  const { language, isEn } = useLanguage();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    if (propUser) return propUser;
    try {
      const saved = localStorage.getItem('ytc_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (propUser !== undefined) {
      setCurrentUser(propUser);
    }
  }, [propUser]);

  const currentUserId = currentUser?.id || 'usr-local-me';

  const tabFromUrl = searchParams.get('tab') as GardenTabId | null;
  const [activeTab, setActiveTab] = useState<GardenTabId>(
    tabFromUrl && VALID_TABS.includes(tabFromUrl) ? tabFromUrl : 'plants'
  );

  useEffect(() => {
    if (tabFromUrl && VALID_TABS.includes(tabFromUrl)) {
      setActiveTab(tabFromUrl);
    }
  }, [tabFromUrl]);

  const handleTabChange = (tab: GardenTabId) => {
    setActiveTab(tab);
    const nextParams = new URLSearchParams(searchParams);
    if (tab === 'plants') {
      nextParams.delete('tab');
    } else {
      nextParams.set('tab', tab);
    }
    setSearchParams(nextParams, { replace: true });
  };

  // Core Garden Data
  const [garden, setGarden] = useState<UserGarden | null>(null);
  const [plants, setPlants] = useState<GardenPlant[]>([]);
  const [diaries, setDiaries] = useState<PlantDiaryEntry[]>([]);
  const [selectedPlantId, setSelectedPlantId] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  // Studio Store Data
  const [zonesMap, setZonesMap] = useState<Record<string, GardenZoneId>>(() => getPlantZonesMap());
  const [harvestLogs, setHarvestLogs] = useState<HarvestLogRecord[]>(() => getHarvestLogs());
  const [uiPrefs, setUiPrefs] = useState(() => getGardenUiPrefs());
  const [clinicHistory, setClinicHistory] = useState(() => getClinicHistory());

  // Filter / Search / Sort State
  const [searchQuery, setSearchQuery] = useState('');
  const [plantStatusFilter, setPlantStatusFilter] = useState<GardenPlantStatusFilter>('all');
  const [zoneFilter, setZoneFilter] = useState<'all' | GardenZoneId>('all');
  const [sortBy, setSortBy] = useState<GardenPlantSortOption>('urgency');

  // Public Profile & NFT Count
  const rawUserHandle = getUsernameFromEmail(currentUser?.email);
  const userProfileConfig = rawUserHandle
    ? plantPassportRegistryService.getPublicProfile(rawUserHandle)
    : null;
  const userHandle = userProfileConfig?.custom_handle || rawUserHandle;
  const publicProfileUrl = userHandle ? `https://yeutrongcay.com/${userHandle}` : '';

  const [galleryCount, setGalleryCount] = useState<number>(() =>
    currentUser?.email
      ? plantPassportRegistryService.getUserVerifiedGallery(undefined, currentUserId, currentUser?.email).length
      : 0
  );

  // Karma & Garden EXP
  const [karmaData, setKarmaData] = useState<GardenKarmaSummary | null>(null);
  const [bonusGardenExp, setBonusGardenExp] = useState<number>(() => {
    const saved = localStorage.getItem('ytc_bonus_garden_exp');
    return saved ? Number(saved) : 0;
  });
  const totalGardenExp = plants.reduce((sum, p) => sum + (p.growth_exp ?? 0), 0) + bonusGardenExp;

  // Inventory & Eco Shop
  const [inventory, setInventory] = useState<Record<GardenCareItemType, number>>(() => getUserInventory());
  const [isShopOpen, setIsShopOpen] = useState(false);

  // Regional Farming Calendar State
  const [selectedRegion, setSelectedRegion] = useState<RegionKey>(() => {
    const saved = localStorage.getItem('ytc_user_region');
    return saved === 'north' || saved === 'central' || saved === 'south' ? saved : 'south';
  });
  const currentRealMonth = new Date().getMonth() + 1;
  const [selectedMonth, setSelectedMonth] = useState<number>(currentRealMonth);
  const [completedSeasonalTasks, setCompletedSeasonalTasks] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('ytc_completed_seasonal_tasks');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [claimedSeasonalRewards, setClaimedSeasonalRewards] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('ytc_claimed_seasonal_rewards');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  // Daily Garden Quests
  const getTodayKey = () => new Date().toISOString().split('T')[0];
  const [dailyQuests, setDailyQuests] = useState<DailyQuestsState>(() => {
    const todayKey = new Date().toISOString().split('T')[0];
    const dewDateA = localStorage.getItem('ytc_daily_dew_claimed_date');
    const dewDateB = localStorage.getItem('ytc_daily_dew_checkin');
    const dewDoneToday = dewDateA === todayKey || dewDateB === todayKey;

    const savedDate = localStorage.getItem('ytc_daily_quest_date');
    if (savedDate === todayKey) {
      try {
        const saved = localStorage.getItem('ytc_daily_quest_data');
        if (saved) {
          const parsed = JSON.parse(saved) as DailyQuestsState;
          return { ...parsed, dewClaimed: Boolean(parsed.dewClaimed || dewDoneToday) };
        }
      } catch {}
    }
    return { dewClaimed: dewDoneToday, waterCount: 0, sunOrFertCount: 0, bonusClaimed: false };
  });

  const updateDailyQuests = (updater: (prev: DailyQuestsState) => DailyQuestsState) => {
    setDailyQuests((prev) => {
      const updated = updater(prev);
      localStorage.setItem('ytc_daily_quest_date', getTodayKey());
      localStorage.setItem('ytc_daily_quest_data', JSON.stringify(updated));
      return updated;
    });
  };

  // Reminder Bell
  const [reminderActive, setReminderActive] = useState<boolean>(() => isCareReminderEnabled());

  // Modals State
  const [isPlantFormOpen, setIsPlantFormOpen] = useState(false);
  const [editingPlant, setEditingPlant] = useState<GardenPlant | null>(null);
  const [quickSeedId, setQuickSeedId] = useState<string>('');
  const [isEditGardenOpen, setIsEditGardenOpen] = useState(false);
  const [isAddDiaryOpen, setIsAddDiaryOpen] = useState(false);
  const [diaryPlantId, setDiaryPlantId] = useState('');
  const [comparisonPlant, setComparisonPlant] = useState<GardenPlant | null>(null);
  const [isGardenBookOpen, setIsGardenBookOpen] = useState(false);
  const [printTargetPlantId, setPrintTargetPlantId] = useState<string | null>(null);
  const [mintPlantTarget, setMintPlantTarget] = useState<GardenPlant | null>(null);
  const [detailPlantTarget, setDetailPlantTarget] = useState<GardenPlant | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const triggerNotice = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => {
      setActionNotice((prev) => (prev === msg ? null : prev));
    }, 4200);
  };

  // SEO & Schema.org JSON-LD
  const gardenFaqs = useMemo(
    () =>
      isEn
        ? [
            {
              q: 'How does the Digital Garden Studio store my plants and photo diaries?',
              a: 'Your plant list, care intervals, micro-zones, and harvest records work offline-first in browser storage and sync automatically with the Yêu Trồng Cây database when connected. You can also export a complete JSON backup anytime.'
            },
            {
              q: 'How does the EXIF privacy protection (Standard H7) work on uploaded photos?',
              a: 'Every cover or diary image uploaded through the studio is re-encoded client-side via canvas to strip GPS coordinates and camera metadata before upload, protecting your home balcony location.'
            },
            {
              q: 'How are the 7-day care forecast and .ics calendar export calculated?',
              a: 'The studio combines each plant watering and fertilizing interval with its last care date. Overdue pots appear on Today, and the .ics file uses RFC 5545 formatting compatible with Google Calendar and Apple Calendar.'
            },
            {
              q: 'What is required to mint a Living Botanical NFT Passport on Ethereum Sepolia?',
              a: 'A plant must reach Growth Stage 5 (Maturity/Fruiting), accumulate its species target EXP, and have at least 3 EXIF-clean progress photo milestones logged in the diary. Sepolia is a zero-real-money testnet.'
            }
          ]
        : [
            {
              q: 'Vườn Số Của Tôi lưu trữ dữ liệu cây và nhật ký ảnh như thế nào?',
              a: 'Danh sách cây, chu kỳ chăm sóc, tiểu khí hậu và nhật ký thu hoạch hoạt động theo cơ chế Offline-First trên trình duyệt và tự động đồng bộ lên máy chủ Yêu Trồng Cây khi có kết nối. Bạn cũng có thể xuất file sao lưu JSON bất kỳ lúc nào.'
            },
            {
              q: 'Tiêu chuẩn bảo mật ảnh H7 (Tẩy EXIF & Watermark) hoạt động ra sao?',
              a: 'Mỗi ảnh cây hoặc ảnh nhật ký tải lên đều được xử lý xóa siêu dữ liệu GPS/thiết bị ngay trên trình duyệt trước khi gửi lên máy chủ, giúp bảo vệ riêng tư vị trí ban công gia đình bạn.'
            },
            {
              q: 'Dự báo lịch chăm sóc 7 ngày và file lịch .ics được tính như thế nào?',
              a: 'Hệ thống tính dựa trên ngày tưới/bón gần nhất và chu kỳ của từng chậu cây. Các chậu đến hạn hoặc quá hạn được đưa vào cột Hôm nay và có thể xuất thành file .ics chuẩn RFC 5545 cho Google Calendar / Apple Calendar.'
            },
            {
              q: 'Cây cần điều kiện gì để đúc Hộ Chiếu NFT Thực Vật trên Ethereum Sepolia?',
              a: 'Chậu cây cần đạt Giai đoạn 5 (Trưởng thành/Đậu quả), đủ ngưỡng EXP theo loài và có tối thiểu 3 mốc ảnh nhật ký sạch EXIF. Mạng Sepolia là mạng thử nghiệm hoàn toàn miễn phí.'
            }
          ],
    [isEn]
  );

  const jsonLdSchemas = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: tx({ vi: "Vườn Số Của Tôi & Nhật Ký Cây Trồng Đô Thị", en: "My Digital Garden Studio & Urban Plant Diary", zh: "我的数字花园工作室与都市植物日记" }),
        url: 'https://yeutrongcay.com/vuon-cua-toi',
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'All',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'VND'
        },
        description: tx({ vi: "Quản lý khu vườn ban công sân thượng với Chỉ số Sức khỏe Vườn, dự báo lịch chăm sóc 7 ngày (.ics), nông vụ 3 miền, nhật ký ảnh Before/After tẩy EXIF và liên kết Bác Sĩ Cây Trồng.", en: "Manage balcony and rooftop plants with a 0-100 Garden Health Index, 7-day rolling care forecast (.ics), 3-region seasonal tasks, EXIF-clean Before/After diary, and Plant Clinic integration.", zh: "使用 0-100 健康指数管理阳台和屋顶植物，提供 7 天轮换护理预报 (.ics)、3 个气候区的季节性农事、EXIF 清洁的前后对比日记以及植物医生集成。" })
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: tx({ vi: "Trang chủ", en: "Home", zh: "首页" }),
            item: 'https://yeutrongcay.com/'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: tx({ vi: "Vườn Số Của Tôi", en: "My Digital Garden", zh: "我的数字花园" }),
            item: 'https://yeutrongcay.com/vuon-cua-toi'
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: gardenFaqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a
          }
        }))
      }
    ],
    [gardenFaqs, isEn]
  );

  useSEO({
    title: tx({ vi: "Vườn Số Của Tôi & Nhật Ký Cây Trồng Đô Thị | Yêu Trồng Cây", en: "My Digital Garden Studio & Urban Plant Diary | Yeu Trong Cay", zh: "我的数字花园工作室与都市植物日记 | YeuTrongCay" }),
    description: tx({ vi: "Quản lý vườn ban công & sân thượng: chỉ số sức khỏe vườn, dự báo chăm sóc 7 ngày (.ics), nông vụ 3 miền, nhật ký Before/After tẩy EXIF H7 và sao lưu JSON.", en: "Track urban balcony pots with a Garden Health Index, 7-day .ics care forecast, 3-region seasonal tasks, EXIF-clean Before/After photo timelines, and JSON backups.", zh: "追踪都市阳台盆栽：花园健康指数、7 天 .ics 护理预报、3 个气候区的季节性农事、EXIF 清洁的前后对比照片时间线以及 JSON 备份。" }),
    canonicalUrl: 'https://yeutrongcay.com/vuon-cua-toi',
    ogImage: 'https://yeutrongcay.com/yeutrongcay-nong-nghiep-so.jpg',
    ogType: 'website',
    jsonLdSchemas
  });

  // Load Garden Data & Sync Listeners
  useEffect(() => {
    let isMounted = true;
    // Túi đồ tích lũy khi còn là khách: giữ lại trước khi dữ liệu máy chủ ghi đè, và chỉ gửi đúng một lần
    const isMember = Boolean(currentUser) && currentUserId !== 'usr-local-me';
    const guestInventory =
      isMember && localStorage.getItem('ytc_inventory_owner') === 'guest' ? getUserInventory() : null;
    if (!isMember) localStorage.setItem('ytc_inventory_owner', 'guest');
    getGardenData(currentUserId).then(({ garden: g, plants: p, diaries: d, inventory: inv, total_hearts: th, isLive }) => {
      if (!isMounted) return;
      setGarden(g);
      setPlants(p);
      setDiaries(d);
      if (inv) {
        setInventory(inv);
        saveUserInventory(inv);
      }
      if (typeof th === 'number') {
        setKarmaData((prev) => (prev ? { ...prev, total_karma: Math.max(prev.total_karma, th) } : prev));
      }
      if (isMember && isLive) {
        localStorage.setItem('ytc_inventory_owner', currentUserId);
        if (guestInventory) {
          // Cây đã được getGardenData gửi lên riêng nên ở đây chỉ gộp túi đồ
          syncGuestGardenDataAction(currentUserId, guestInventory, []).catch(() => {});
        }
      }
      if (p.length > 0 && !diaryPlantId) {
        setDiaryPlantId(p[0].id);
      }
      if (p.length > 0) {
        checkAndNotifyCareTasks(p, isEn);
      }
    });

    const localKarma = getKarmaState(isEn);
    setKarmaData({
      total_karma: localKarma.total_karma,
      badge: localKarma.badge,
      events: localKarma.events
    });

    getUserKarma(currentUserId).then((k) => {
      if (isMounted && k) {
        const total = Math.max(k.total_karma, localKarma.total_karma);
        setKarmaData({
          ...k,
          total_karma: total,
          badge: localKarma.badge
        });
      }
    });

    const handleKarmaLiveUpdate = () => {
      if (isMounted) {
        const updated = getKarmaState(isEn);
        setKarmaData({
          total_karma: updated.total_karma,
          badge: updated.badge,
          events: updated.events
        });
      }
    };
    window.addEventListener('ytc_karma_awarded', handleKarmaLiveUpdate);

    const handlePassportUpdate = () => {
      if (isMounted) {
        setGalleryCount(
          plantPassportRegistryService.getUserVerifiedGallery(undefined, currentUserId, currentUser?.email).length
        );
      }
    };
    window.addEventListener('ytc_passport_registry_updated', handlePassportUpdate);

    const handleGardenLiveUpdate = () => {
      if (isMounted) {
        getGardenData(currentUserId).then(({ garden: g, plants: p, diaries: d }) => {
          if (isMounted) {
            setGarden(g);
            setPlants(p);
            setDiaries(d);
          }
        });
        setClinicHistory(getClinicHistory());
      }
    };
    window.addEventListener('ytc_garden_updated', handleGardenLiveUpdate);

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'ytc_garden_plants' || e.key === 'ytc_user' || e.key === 'ytc_clinic_history_v1') {
        handleGardenLiveUpdate();
      }
    };
    window.addEventListener('storage', handleStorageChange);

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        handleGardenLiveUpdate();
      }
    };
    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);

    return () => {
      isMounted = false;
      window.removeEventListener('ytc_karma_awarded', handleKarmaLiveUpdate);
      window.removeEventListener('ytc_passport_registry_updated', handlePassportUpdate);
      window.removeEventListener('ytc_garden_updated', handleGardenLiveUpdate);
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, [currentUserId, isEn]);

  // Computed Studio Metrics, Filtered Plants & Forecast
  const careTasks = useMemo(() => {
    return plants.map((p) => {
      const care = evaluatePlantCareStatus(p);
      return {
        plant: p,
        daysSinceWater: care.daysSinceWater,
        daysSinceFertilize: care.daysSinceFertilize,
        needsWater: care.needsWater,
        needsFertilize: care.needsFertilize
      };
    });
  }, [plants]);

  const pendingWaterTasks = useMemo(() => careTasks.filter((t) => t.needsWater), [careTasks]);
  const pendingFertilizeTasks = useMemo(() => careTasks.filter((t) => t.needsFertilize), [careTasks]);
  const totalPendingTasks = pendingWaterTasks.length + pendingFertilizeTasks.length;

  const analytics = useMemo(
    () =>
      computeGardenAnalytics(
        plants,
        diaries,
        clinicHistory,
        currentRealMonth,
        selectedRegion,
        zonesMap,
        garden?.garden_type
      ),
    [plants, diaries, clinicHistory, currentRealMonth, selectedRegion, zonesMap, garden?.garden_type]
  );

  const forecastDays = useMemo(() => build7DayCareForecast(plants), [plants]);

  const filteredPlants = useMemo(
    () =>
      filterAndSortGardenPlants(
        plants,
        {
          searchQuery,
          statusFilter: plantStatusFilter,
          zoneFilter,
          sortBy
        },
        zonesMap,
        garden?.garden_type
      ),
    [plants, searchQuery, plantStatusFilter, zoneFilter, sortBy, zonesMap, garden?.garden_type]
  );

  const diariesByPlantId = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const d of diaries) {
      counts[d.garden_plant_id] = (counts[d.garden_plant_id] || 0) + 1;
    }
    return counts;
  }, [diaries]);

  const attentionCount = useMemo(
    () =>
      plants.filter((p) => {
        const c = evaluatePlantCareStatus(p);
        return c.isStressed || c.isThirsty || c.isHungry || c.needsWater || c.needsFertilize;
      }).length,
    [plants]
  );

  // Handlers: UI Preferences
  const handleToggleEcoPanel = () => {
    const next = { ...uiPrefs, ecoPanelOpen: !uiPrefs.ecoPanelOpen };
    setUiPrefs(next);
    saveGardenUiPrefs(next);
  };

  const handleToggleViewMode = (mode: 'compact' | 'detailed') => {
    const next = { ...uiPrefs, viewMode: mode };
    setUiPrefs(next);
    saveGardenUiPrefs(next);
  };

  // Handlers: Edit Garden Profile
  const handleSaveGardenProfile = async (patch: {
    garden_name: string;
    garden_type: GardenType;
    city: string;
    description: string;
    region: RegionKey;
  }) => {
    const updatedGarden: UserGarden = {
      id: garden?.id || 'gdn-default-01',
      user_id: garden?.user_id || currentUserId,
      user_name: garden?.user_name || currentUser?.name || (tx({ vi: "Chủ Vườn Phố", en: "Urban Gardener", zh: "都市园丁" })),
      garden_name: patch.garden_name,
      garden_type: patch.garden_type,
      city: patch.city,
      description: patch.description,
      created_at: garden?.created_at
    };

    setGarden(updatedGarden);
    localStorage.setItem('ytc_garden_profile', JSON.stringify(updatedGarden));
    setSelectedRegion(patch.region);
    localStorage.setItem('ytc_user_region', patch.region);

    const saved = await updateGardenProfile(updatedGarden);
    if (!saved.success) {
      notifySaveError(saveErrorText(saved.message));
      return;
    }
    triggerNotice(tx({ vi: "Đã cập nhật hồ sơ khu vườn và vùng khí hậu!", en: "Updated garden profile & climate region!", zh: "已更新花园档案与气候区！" }));
  };

  // Handlers: Add or Edit Plant
  const handleSubmitPlant = async (
    payload: Partial<GardenPlant>,
    zoneId: GardenZoneId,
    isEdit: boolean
  ) => {
    const plantPayload: Partial<GardenPlant> & { user_id?: string } = {
      ...payload,
      garden_id: garden?.id || 'gdn-default-01',
      user_id: currentUserId
    };

    if (isEdit && payload.id) {
      const mergedPlant: GardenPlant = {
        ...(plants.find((p) => p.id === payload.id) || (payload as GardenPlant)),
        ...payload
      };
      const updated = plants.map((p) => (p.id === mergedPlant.id ? mergedPlant : p));
      setPlants(updated);
      localStorage.setItem('ytc_garden_plants', JSON.stringify(updated));
      setZonesMap(setPlantZone(mergedPlant.id, zoneId));
      const savedEdit = await addGardenPlant(plantPayload, true);
      if (!savedEdit.success) {
        notifySaveError(saveErrorText(savedEdit.message));
        return;
      }
      triggerNotice(
        isEn
          ? `Updated "${mergedPlant.custom_name}"!`
          : `Đã cập nhật thông tin chậu "${mergedPlant.custom_name}"!`
      );
      return;
    }

    const res = await addGardenPlant(plantPayload);
    if (res.success && res.data) {
      const updated = [res.data, ...plants];
      setPlants(updated);
      localStorage.setItem('ytc_garden_plants', JSON.stringify(updated));
      setZonesMap(setPlantZone(res.data.id, zoneId));
      if (!diaryPlantId) setDiaryPlantId(res.data.id);
      triggerNotice(tx({ vi: "Đã thêm chậu cây mới vào vườn số!", en: "Added new plant to your digital garden!", zh: "已向数字花园添加新植物！" }));
    } else {
      notifySaveError(saveErrorText(res.message));
    }
  };

  // Handlers: Delete Plant & Diary (via ConfirmActionModal)
  const requestDeletePlant = (plantId: string, plantName: string) => {
    setConfirmDialog({
      title: tx({ vi: "Xóa Chậu Cây Khỏi Vườn", en: "Remove Plant from Garden", zh: "从花园移除植物" }),
      message: isEn
        ? `Are you sure you want to remove "${plantName}" and its associated diary entries?`
        : `Bạn có chắc muốn xóa chậu cây "${plantName}" cùng toàn bộ nhật ký liên quan khỏi vườn?`,
      confirmLabel: tx({ vi: "Xóa Chậu Cây", en: "Remove Plant", zh: "移除植物" }),
      tone: 'danger',
      onConfirm: async () => {
        const removed = await deleteGardenPlant(plantId);
        if (!removed.success) {
          notifySaveError(saveErrorText(removed.message));
          return;
        }
        const updatedPlants = plants.filter((p) => p.id !== plantId);
        const updatedDiaries = diaries.filter((d) => d.garden_plant_id !== plantId);
        setPlants(updatedPlants);
        setDiaries(updatedDiaries);
        localStorage.setItem('ytc_garden_plants', JSON.stringify(updatedPlants));
        localStorage.setItem('ytc_garden_diaries', JSON.stringify(updatedDiaries));
        triggerNotice(isEn ? `Removed "${plantName}" from garden.` : `Đã xóa chậu cây "${plantName}".`);
      }
    });
  };

  const requestDeleteDiary = (diaryId: string) => {
    setConfirmDialog({
      title: tx({ vi: "Xóa Mốc Nhật Ký Ảnh", en: "Delete Photo Milestone", zh: "删除照片里程碑" }),
      message: tx({ vi: "Bạn có chắc muốn xóa mốc nhật ký ảnh này?", en: "Are you sure you want to delete this diary entry?", zh: "确定要删除这条日记记录吗？" }),
      confirmLabel: tx({ vi: "Xóa Nhật Ký", en: "Delete Entry", zh: "删除记录" }),
      tone: 'danger',
      onConfirm: async () => {
        const removed = await deletePlantDiary(diaryId);
        if (!removed.success) {
          notifySaveError(saveErrorText(removed.message));
          return;
        }
        const updatedDiaries = diaries.filter((d) => d.id !== diaryId);
        setDiaries(updatedDiaries);
        localStorage.setItem('ytc_garden_diaries', JSON.stringify(updatedDiaries));
        triggerNotice(tx({ vi: "Đã xóa mốc nhật ký.", en: "Deleted photo diary entry.", zh: "已删除照片日记记录。" }));
      }
    });
  };

  // Handlers: Save New Diary
  const handleSaveDiary = async (payload: Partial<PlantDiaryEntry>) => {
    const res = await addPlantDiaryEntry(payload);
    if (res.success && res.data) {
      const mergedEntry: PlantDiaryEntry = {
        ...res.data,
        metrics: res.data.metrics || payload.metrics
      };
      const updated = [mergedEntry, ...diaries];
      setDiaries(updated);
      localStorage.setItem('ytc_garden_diaries', JSON.stringify(updated));
      triggerNotice(tx({ vi: "Đã lưu mốc nhật ký sinh trưởng!", en: "Logged new photo growth milestone!", zh: "已记录新的照片生长里程碑！" }));
    } else {
      notifySaveError(saveErrorText(res.message));
    }
  };

  // Unified Gamified Care Action (for Cards, Detail Modal & Tasks Tab)
  const handleGamifiedCare = (plant: GardenPlant, action: GardenCareItemType) => {
    const currentStock = inventory[action] || 0;
    if (currentStock <= 0) {
      setIsShopOpen(true);
      triggerNotice(
        tx({ vi: "Đã hết vật phẩm! Đã mở Cửa hàng Sinh thái để bạn đổi thêm.", en: "Out of supply! Opened Eco Shop to exchange.", zh: "物资耗尽！已打开生态商店进行兑换。" })
      );
      return;
    }

    const careResult = applyCareAction(plant, action);
    if (!careResult.success) {
      triggerNotice(isEn ? careResult.message_en : careResult.message_vi);
      return;
    }

    consumeInventoryItem(action, 1);
    setInventory(getUserInventory());

    if (action === 'water') {
      updateDailyQuests((q) => ({ ...q, waterCount: (q.waterCount || 0) + 1 }));
    } else if (action === 'fertilizer' || action === 'sunlight') {
      updateDailyQuests((q) => ({ ...q, sunOrFertCount: (q.sunOrFertCount || 0) + 1 }));
    }

    const updated = plants.map((p) => (p.id === plant.id ? careResult.plant : p));
    setPlants(updated);
    localStorage.setItem('ytc_garden_plants', JSON.stringify(updated));

    if (action === 'water' || action === 'fertilizer') {
      const today = new Date().toISOString().split('T')[0];
      logCareAction(plant.id, action === 'fertilizer' ? 'fertilize' : 'water', today).catch(() => {});
    }
    careGamifiedPlantAction(currentUserId, plant.id, action).catch(() => {});

    triggerNotice(isEn ? careResult.message_en : careResult.message_vi);
  };

  // Adapter for GardenTasksTab ('water' | 'fertilize' -> unified engine)
  const handleTaskCareAction = (plant: GardenPlant, type: 'water' | 'fertilize') => {
    const mapped: GardenCareItemType = type === 'fertilize' ? 'fertilizer' : 'water';
    handleGamifiedCare(plant, mapped);
  };

  // Unified Batch Care (Water, Sunlight, Fertilizer) using applyCareAction
  const handleBatchCareType = (actionType: 'water' | 'sunlight' | 'fertilizer') => {
    const stock = inventory[actionType] || 0;
    if (stock <= 0) {
      setIsShopOpen(true);
      triggerNotice(
        tx({ vi: "Túi đồ đã hết vật phẩm! Đang mở Cửa hàng Sinh thái.", en: "No supplies left! Opening the Eco-Supply Shop.", zh: "物资已空！正在打开生态物资商店。" })
      );
      return;
    }

    const needyPlants = plants.filter((p) => {
      const care = evaluatePlantCareStatus(p);
      if (actionType === 'water') return (p.moisture_level ?? 80) < 75 || care.needsWater;
      if (actionType === 'fertilizer') return (p.nutrient_level ?? 75) < 70 || care.needsFertilize;
      return (p.sunlight_level ?? 80) < 75;
    });

    if (needyPlants.length === 0) {
      triggerNotice(
        tx({ vi: "Toàn bộ cây trong vườn đều đang đủ điều kiện!", en: "All plants in the garden are already in great shape!", zh: "花园中的所有植物状态都非常好！" })
      );
      return;
    }

    let caredCount = 0;
    const updatedMap = new Map<string, GardenPlant>();
    for (const plant of needyPlants) {
      if (caredCount >= stock) break;
      const res = applyCareAction(plant, actionType);
      if (res.success) {
        updatedMap.set(plant.id, res.plant);
        caredCount++;
      }
    }

    if (caredCount === 0) {
      triggerNotice(
        tx({ vi: "Đã bỏ qua thao tác hàng loạt để bảo vệ rễ khỏi úng hoặc xót phân.", en: "Skipped batch action to prevent overwatering or root burn.", zh: "已跳过批量操作，以防止过度浇水或根系灼伤。" })
      );
      return;
    }

    consumeInventoryItem(actionType, caredCount);
    setInventory(getUserInventory());

    if (actionType === 'water') {
      updateDailyQuests((q) => ({ ...q, waterCount: (q.waterCount || 0) + caredCount }));
    } else {
      updateDailyQuests((q) => ({ ...q, sunOrFertCount: (q.sunOrFertCount || 0) + caredCount }));
    }

    const updated = plants.map((p) => updatedMap.get(p.id) || p);
    setPlants(updated);
    localStorage.setItem('ytc_garden_plants', JSON.stringify(updated));

    if (actionType === 'water' || actionType === 'sunlight') {
      batchCarePlantsAction(currentUserId, actionType).catch(() => {});
    } else {
      for (const p of updatedMap.values()) {
        careGamifiedPlantAction(currentUserId, p.id, 'fertilizer').catch(() => {});
      }
    }

    playGardenSound(actionType === 'water' ? 'water' : 'fertilizer');
    triggerNotice(
      isEn
        ? `Batch cared for ${caredCount} plant(s) with ${GARDEN_ECO_ITEMS[actionType].name_en}!`
        : `Đã chăm sóc nhanh ${caredCount} chậu bằng ${GARDEN_ECO_ITEMS[actionType].name_vi}!`
    );
  };

  // Harvest Single & Batch
  const handleHarvestPlant = async (plant: GardenPlant) => {
    const stage = plant.growth_stage ?? 1;
    if (stage < 5) {
      triggerNotice(
        tx({ vi: "Cây chưa đạt độ chín muồi (Giai đoạn 5) để thu hoạch!", en: "Plant has not reached maturity yet (Stage 5)!", zh: "植物尚未成熟（阶段 5）！" })
      );
      return;
    }

    const seedYield = calculateHarvestSeedYield(plant.custom_name, plant.plant_id);
    const currentHearts = karmaData?.total_karma ?? 50;
    const newHearts = currentHearts + 120;
    if (karmaData) {
      setKarmaData({ ...karmaData, total_karma: newHearts });
      localStorage.setItem('ytc_user_karma', newHearts.toString());
    }

    const inv = getUserInventory();
    inv.seeds = (inv.seeds || 0) + seedYield.count;
    inv.fertilizer = (inv.fertilizer || 0) + 1;
    saveUserInventory(inv);
    setInventory(inv);

    const updated = plants.map((p) =>
      p.id === plant.id
        ? {
            ...p,
            total_harvests: (p.total_harvests || 0) + 1,
            growth_stage: 1,
            growth_exp: 0,
            current_status: 'healthy' as PlantGrowthStatus
          }
        : p
    );

    setPlants(updated);
    localStorage.setItem('ytc_garden_plants', JSON.stringify(updated));

    const updatedLogs = appendHarvestLog({
      id: `harv-${Date.now()}`,
      plantId: plant.id,
      plantName: plant.custom_name,
      date: getTodayKey(),
      seedCount: seedYield.count,
      seedNameVi: seedYield.seed_name_vi,
      seedNameEn: seedYield.seed_name_en,
      heartsEarned: 120
    });
    setHarvestLogs(updatedLogs);

    playGardenSound('harvest');
    harvestPlantCropAction(currentUserId, plant.id).catch(() => {});

    triggerNotice(
      isEn
        ? `🎉 Harvested "${plant.custom_name}"! +${seedYield.count} ${seedYield.seed_name_en} (🌱), +120 Hearts (❤️) & +1 Compost (👝)!`
        : `🎉 Thu hoạch "${plant.custom_name}" thành công! Nhận +${seedYield.count} ${seedYield.seed_name_vi} (🌱), +120 Tim (❤️) & +1 Túi Phân (👝)!`
    );
  };

  const handleBatchHarvestMaturePlants = () => {
    const maturePlants = plants.filter((p) => (p.growth_stage ?? 1) >= 5);
    if (maturePlants.length === 0) {
      triggerNotice(
        tx({ vi: "Chưa có cây nào đạt độ chín muồi (Cấp 5) để thu hoạch!", en: "No mature plants ready for harvest!", zh: "没有达到成熟可收割状态的植物！" })
      );
      return;
    }

    let totalSeeds = 0;
    let latestLogs = [...harvestLogs];
    const updated = plants.map((p) => {
      if ((p.growth_stage ?? 1) >= 5) {
        const y = calculateHarvestSeedYield(p.custom_name, p.plant_id);
        totalSeeds += y.count;
        latestLogs = appendHarvestLog({
          id: `harv-${Date.now()}-${p.id}`,
          plantId: p.id,
          plantName: p.custom_name,
          date: getTodayKey(),
          seedCount: y.count,
          seedNameVi: y.seed_name_vi,
          seedNameEn: y.seed_name_en,
          heartsEarned: 120
        });
        harvestPlantCropAction(currentUserId, p.id).catch(() => {});
        return {
          ...p,
          total_harvests: (p.total_harvests || 0) + 1,
          growth_stage: 1,
          growth_exp: 0,
          current_status: 'healthy' as PlantGrowthStatus
        };
      }
      return p;
    });

    setPlants(updated);
    setHarvestLogs(latestLogs);
    localStorage.setItem('ytc_garden_plants', JSON.stringify(updated));

    const inv = getUserInventory();
    inv.seeds = (inv.seeds || 0) + totalSeeds;
    inv.fertilizer = (inv.fertilizer || 0) + maturePlants.length;
    saveUserInventory(inv);
    setInventory(inv);

    const bonusHearts = maturePlants.length * 120;
    const currentHearts = karmaData?.total_karma ?? 50;
    const newHearts = currentHearts + bonusHearts;
    if (karmaData) {
      setKarmaData({ ...karmaData, total_karma: newHearts });
      localStorage.setItem('ytc_user_karma', newHearts.toString());
    }

    playGardenSound('harvest');
    triggerNotice(
      isEn
        ? `🎉 Batch harvested ${maturePlants.length} crops! +${totalSeeds} Seeds, +${maturePlants.length} Compost & +${bonusHearts} Hearts!`
        : `🎉 Thu hoạch hàng loạt ${maturePlants.length} chậu! Nhận +${totalSeeds} Hạt giống, +${maturePlants.length} Túi phân & +${bonusHearts} Tim!`
    );
  };

  // Shop Buy & Seed Sale
  const handleBuyShopItem = async (type: GardenCareItemType, quantity: number) => {
    const currentHearts = karmaData?.total_karma ?? 50;
    const localRes = buyInventoryItem(type, quantity, currentHearts);
    if (!localRes.success) {
      return { success: false, message: isEn ? localRes.message_en : localRes.message_vi };
    }

    setInventory(getUserInventory());
    if (karmaData) {
      setKarmaData({ ...karmaData, total_karma: localRes.newHearts });
      localStorage.setItem('ytc_user_karma', localRes.newHearts.toString());
    }
    buyGardenEcoItem(currentUserId, type, quantity).catch(() => {});
    triggerNotice(isEn ? localRes.message_en : localRes.message_vi);
    return { success: true, message: isEn ? localRes.message_en : localRes.message_vi };
  };

  const handleSellSeeds = async (quantity: number, rewardType: 'hearts' | 'exp') => {
    const currentHearts = karmaData?.total_karma ?? 50;
    const res = sellInventorySeeds(quantity, rewardType, currentHearts, totalGardenExp);
    if (!res.success) {
      return { success: false, message: isEn ? res.message_en : res.message_vi };
    }

    setInventory(getUserInventory());
    if (rewardType === 'hearts') {
      if (karmaData) {
        setKarmaData({ ...karmaData, total_karma: res.newHearts });
        localStorage.setItem('ytc_user_karma', res.newHearts.toString());
      }
    } else {
      const nextBonus = bonusGardenExp + res.rewardAmount;
      setBonusGardenExp(nextBonus);
      localStorage.setItem('ytc_bonus_garden_exp', nextBonus.toString());
    }

    sellGardenSeedsAction(currentUserId, quantity, rewardType).catch(() => {});
    triggerNotice(isEn ? res.message_en : res.message_vi);
    return { success: true, message: isEn ? res.message_en : res.message_vi };
  };

  // Unified Daily Dew & Quest Bonus
  const handleClaimDailyDew = () => {
    const todayKey = getTodayKey();
    const lastClaimedA = localStorage.getItem('ytc_daily_dew_claimed_date');
    const lastClaimedB = localStorage.getItem('ytc_daily_dew_checkin');

    if (dailyQuests.dewClaimed || lastClaimedA === todayKey || lastClaimedB === todayKey) {
      triggerNotice(
        tx({ vi: "Hôm nay bạn đã nhận giọt sương mai rồi! Hãy quay lại vào sáng mai nhé.", en: "You have already claimed your morning dew today! Please come back tomorrow.", zh: "您今天已经领取过晨露了！请明天再来。" })
      );
      return;
    }

    localStorage.setItem('ytc_daily_dew_claimed_date', todayKey);
    localStorage.setItem('ytc_daily_dew_checkin', todayKey);
    updateDailyQuests((q) => ({ ...q, dewClaimed: true }));

    const currentHearts = karmaData?.total_karma ?? 50;
    const newHearts = currentHearts + 15;
    if (karmaData) {
      setKarmaData({ ...karmaData, total_karma: newHearts });
      localStorage.setItem('ytc_user_karma', newHearts.toString());
    }

    claimDailyDewAction(currentUserId).catch(() => {});
    triggerNotice(tx({ vi: "Đã nhận giọt sương mai: +15 Tim! 💧", en: "Claimed morning dew: +15 Hearts! 💧", zh: "已领取晨露：+15 园艺爱心值！ 💧" }));
  };

  const handleClaimBonusReward = () => {
    if (dailyQuests.bonusClaimed) {
      triggerNotice(tx({ vi: "Bạn đã nhận quà thưởng ngày hôm nay rồi!", en: "Daily bonus reward already claimed today!", zh: "今天的每日奖励已经领取过了！" }));
      return;
    }

    updateDailyQuests((q) => ({ ...q, bonusClaimed: true }));
    setInventory((prev) => {
      const next = { ...prev, fertilizer: (prev.fertilizer || 0) + 1 };
      saveUserInventory(next);
      return next;
    });
    triggerNotice(
      tx({ vi: "🎁 Đã nhận quà nhiệm vụ ngày: +1 Túi Phân Trùn Quế vi sinh (👝) vào túi đồ!", en: "🎁 Daily Bonus Claimed! +1 Organic Fertilizer Pouch (👝) added to your backpack!", zh: "🎁 每日奖励已领取！+1 有机肥料袋 (👝) 已加入您的背包！" })
    );
  };

  // Seasonal Calendar Task Handlers
  const currentMonthData = localizeMonthData(
    SEASONAL_CALENDAR_DATA[selectedMonth] ||
      SEASONAL_CALENDAR_DATA[currentRealMonth] ||
      SEASONAL_CALENDAR_DATA[1],
    language
  );
  const currentRegionalGuide = currentMonthData.regions[selectedRegion];
  const seasonalTasksCount = currentRegionalGuide?.tasks?.length || 0;
  const completedSeasonalCount =
    currentRegionalGuide?.tasks?.filter((_, idx) => completedSeasonalTasks[`${selectedMonth}_${selectedRegion}_${idx}`])
      .length || 0;

  const handleSelectRegion = (r: RegionKey) => {
    setSelectedRegion(r);
    localStorage.setItem('ytc_user_region', r);
    triggerNotice(
      isEn
        ? `Switched regional farming calendar to: ${r === 'north' ? 'North' : r === 'central' ? 'Central' : 'South'}`
        : `Đã chuyển lịch nông vụ sang: ${r === 'north' ? 'Miền Bắc' : r === 'central' ? 'Miền Trung' : 'Miền Nam'}`
    );
  };

  const handleToggleSeasonalTask = (taskIndex: number, taskText: string) => {
    const taskKey = `${selectedMonth}_${selectedRegion}_${taskIndex}`;
    const isCurrentlyDone = !!completedSeasonalTasks[taskKey];
    const newDoneState = !isCurrentlyDone;

    if (newDoneState) {
      const requiredItem = detectRequiredItemForTask(taskText);
      if (requiredItem) {
        const stock = inventory[requiredItem] || 0;
        if (stock <= 0) {
          const itemDef = GARDEN_ECO_ITEMS[requiredItem];
          setIsShopOpen(true);
          triggerNotice(
            isEn
              ? `⚠️ You need 1 ${itemDef.name_en} (${itemDef.icon}) in your inventory to perform this task! Opening Eco Shop...`
              : `⚠️ Bạn cần có ít nhất 1 ${itemDef.name_vi} (${itemDef.icon}) trong túi đồ để làm nhiệm vụ này! Đang mở Cửa Hàng Sinh Thái...`
          );
          return;
        }
        consumeInventoryItem(requiredItem, 1);
        setInventory(getUserInventory());
        if (requiredItem === 'water') {
          updateDailyQuests((q) => ({ ...q, waterCount: (q.waterCount || 0) + 1 }));
        } else if (requiredItem === 'fertilizer' || requiredItem === 'sunlight') {
          updateDailyQuests((q) => ({ ...q, sunOrFertCount: (q.sunOrFertCount || 0) + 1 }));
        }
      }

      const newMap = { ...completedSeasonalTasks, [taskKey]: true };
      setCompletedSeasonalTasks(newMap);
      localStorage.setItem('ytc_completed_seasonal_tasks', JSON.stringify(newMap));

      if (!claimedSeasonalRewards[taskKey]) {
        const newClaimed = { ...claimedSeasonalRewards, [taskKey]: true };
        setClaimedSeasonalRewards(newClaimed);
        localStorage.setItem('ytc_claimed_seasonal_rewards', JSON.stringify(newClaimed));

        const currentHearts = karmaData?.total_karma ?? 50;
        const newHearts = currentHearts + 5;
        if (karmaData) {
          setKarmaData({ ...karmaData, total_karma: newHearts });
          localStorage.setItem('ytc_user_karma', newHearts.toString());
        }
        claimSeasonalTaskAction(currentUserId, taskKey).catch(() => {});

        const itemDef = requiredItem ? GARDEN_ECO_ITEMS[requiredItem] : null;
        const usedNotice = itemDef ? ` (-1 ${itemDef.icon})` : '';
        triggerNotice(
          isEn
            ? `Completed seasonal task: "${taskText.slice(0, 32)}..." (+5 Hearts ❤️ earned!${usedNotice})`
            : `Đã hoàn thành nông vụ: "${taskText.slice(0, 32)}..." (+5 Trái Tim ❤️ đã cộng!${usedNotice})`
        );
      } else {
        triggerNotice(
          isEn
            ? `Marked as done: "${taskText.slice(0, 32)}..." (Reward already claimed previously)`
            : `Đánh dấu đã làm: "${taskText.slice(0, 32)}..." (Nhiệm vụ này đã nhận 5 Tim trước đó rồi)`
        );
      }
    } else {
      const newMap = { ...completedSeasonalTasks, [taskKey]: false };
      setCompletedSeasonalTasks(newMap);
      localStorage.setItem('ytc_completed_seasonal_tasks', JSON.stringify(newMap));
      triggerNotice(isEn ? `Unchecked: "${taskText.slice(0, 32)}..."` : `Đã bỏ đánh dấu: "${taskText.slice(0, 32)}..."`);
    }
  };

  // Care Reminders
  const handleToggleCareReminder = async () => {
    if (!isNotificationSupported()) {
      triggerNotice(
        tx({ vi: "Trình duyệt của bạn hiện chưa hỗ trợ tính năng thông báo Notification API.", en: "Your browser does not support Web Notifications.", zh: "您的浏览器不支持 Web 通知。" })
      );
      return;
    }

    if (reminderActive) {
      setCareReminderEnabled(false);
      setReminderActive(false);
      triggerNotice(tx({ vi: "Đã tắt chuông nhắc lịch chăm cây hàng ngày.", en: "Turned off daily plant care reminders.", zh: "已关闭每日植物护理提醒。" }));
    } else {
      const granted = await requestNotificationPermission();
      if (granted) {
        setCareReminderEnabled(true);
        setReminderActive(true);
        sendBotanicalNotification(
          tx({ vi: "🌱 Yêu Trồng Cây: Đã Kích Hoạt Nhắc Lịch Tưới Cây!", en: "🌱 Yeu Trong Cay: Care Reminders Active!", zh: "🌱 YeuTrongCay：护理提醒已激活！" }),
          {
            body: tx({ vi: "Bạn sẽ nhận được thông báo nhắc nhở mỗi sáng khi các chậu cây đến hạn tưới nước hoặc bón phân.", en: "You will receive gentle morning reminders when your plants need hydration or fertilizing.", zh: "当您的植物需要浇水或施肥时，您将在每天早晨收到温馨提醒。" }),
            onClickUrl: '/vuon-cua-toi'
          }
        );
        triggerNotice(tx({ vi: "Đã kích hoạt chuông nhắc lịch chăm sóc cây! 🔔", en: "Activated daily plant care reminders! 🔔", zh: "已激活每日植物护理提醒！ 🔔" }));
      } else {
        triggerNotice(
          tx({ vi: "Quyền thông báo đang bị chặn. Vui lòng cho phép thông báo cho yeutrongcay.com trong cài đặt trình duyệt.", en: "Notification permission was denied. Please allow notifications in browser site settings.", zh: "通知权限被拒绝。请在浏览器网站设置中允许通知。" })
        );
      }
    }
  };

  // Export .ics 7-Day Care Calendar
  const handleDownloadIcs = () => {
    const ics = buildGardenCareIcs(
      garden?.garden_name || (tx({ vi: "Vườn Số Của Tôi", en: "My Digital Garden", zh: "我的数字花园" })),
      forecastDays,
      isEn
    );
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `yeutrongcay-garden-care-${getTodayKey()}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    triggerNotice(
      tx({ vi: "Đã tải xuống lịch chăm sóc 7 ngày (.ics)!", en: "Downloaded 7-day care schedule (.ics) for your calendar app!", zh: "已为您的日历应用下载 7 天护理日程 (.ics)！" })
    );
  };

  // Export & Import JSON Backup
  const handleExportBackup = () => {
    if (!garden) return;
    const payload = createGardenBackupPayload({
      garden,
      plants,
      diaries,
      zonesMap,
      harvestLogs
    });
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `yeutrongcay-garden-backup-${getTodayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    triggerNotice(
      tx({ vi: "Đã xuất file sao lưu toàn bộ khu vườn (.json)!", en: "Exported full garden backup (.json)!", zh: "已导出完整花园备份 (.json)！" })
    );
  };

  const handleImportBackupFile = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = parseGardenBackupPayload(text);
      if (!parsed.ok) {
        triggerNotice(
          isEn ? `Backup import failed: ${parsed.error}` : `File sao lưu không hợp lệ: ${parsed.error}`
        );
        return;
      }

      const { payload } = parsed;
      setConfirmDialog({
        title: tx({ vi: "Khôi Phục Dữ Liệu Vườn Từ JSON", en: "Restore Garden from Backup", zh: "从备份恢复花园" }),
        message: isEn
          ? `Restore "${payload.garden.garden_name}" with ${payload.plants.length} plants and ${payload.diaries.length} diary entries? Current local garden data will be replaced.`
          : `Khôi phục vườn "${payload.garden.garden_name}" gồm ${payload.plants.length} chậu cây và ${payload.diaries.length} mốc nhật ký? Dữ liệu vườn cục bộ hiện tại sẽ được thay thế.`,
        confirmLabel: tx({ vi: "Khôi Phục Ngay", en: "Restore Backup", zh: "恢复备份" }),
        tone: 'primary',
        onConfirm: () => {
          setGarden(payload.garden);
          setPlants(payload.plants);
          setDiaries(payload.diaries);
          setZonesMap(payload.zonesMap);
          setHarvestLogs(payload.harvestLogs);
          localStorage.setItem('ytc_garden_profile', JSON.stringify(payload.garden));
          localStorage.setItem('ytc_garden_plants', JSON.stringify(payload.plants));
          localStorage.setItem('ytc_garden_diaries', JSON.stringify(payload.diaries));
          savePlantZonesMap(payload.zonesMap);
          saveHarvestLogs(payload.harvestLogs);
          triggerNotice(
            isEn
              ? `Restored ${payload.plants.length} plants from backup!`
              : `Đã khôi phục thành công ${payload.plants.length} chậu cây từ bản sao lưu!`
          );
        }
      });
    } catch {
      triggerNotice(tx({ vi: "Không thể đọc tệp sao lưu.", en: "Unable to read backup file.", zh: "无法读取备份文件。" }));
    }
  };

  // NFT Mint Success
  const handleMintSuccess = (updatedPlant: GardenPlant, _txHash: string, tokenId: string) => {
    setPlants((prev) => {
      const next = prev.map((p) => (p.id === updatedPlant.id ? updatedPlant : p));
      localStorage.setItem('ytc_garden_plants', JSON.stringify(next));
      return next;
    });
    setMintPlantTarget(null);
    triggerNotice(
      isEn
        ? `🎉 On-Chain Minting Verified! Passport Token #${tokenId} stamped on Ethereum Sepolia.`
        : `🎉 Đúc On-Chain thành công! Hộ Chiếu Token #${tokenId} đã ghi danh trên Ethereum Sepolia.`
    );
  };

  const detailZoneId = detailPlantTarget
    ? inferPlantZone(detailPlantTarget, garden?.garden_type, zonesMap)
    : 'balcony_sunny';
  const detailZoneMeta = GARDEN_ZONES[detailZoneId];
  const detailSeasonalEval = useMemo(() => {
    if (!detailPlantTarget) return null;
    const matched = matchGardenPlantToSeedPlant(detailPlantTarget, SEED_PLANTS);
    return matched ? evaluatePlantSeasonality(matched, currentRealMonth, selectedRegion) : null;
  }, [detailPlantTarget, currentRealMonth, selectedRegion]);

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-charcoal-950 flex flex-col transition-colors">
      {/* Toast Notification Alert */}
      {actionNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 z-50 bg-forest-900 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-semibold border border-herbal-400 animate-slide-up max-w-md"
        >
          <CheckCircle2 className="w-4 h-4 text-herbal-400 shrink-0" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Breadcrumb Navigation */}
      <div className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 pt-6 w-full print:hidden">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-forest-700 dark:text-forest-400"
        >
          <Link
            to="/"
            className="hover:text-forest-950 dark:hover:text-cream-100 flex items-center gap-1 transition"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{tx({ vi: "Trang Chủ", en: "Home", zh: "首页" })}</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-forest-400 shrink-0" />
          <span className="font-bold text-forest-950 dark:text-cream-100 flex items-center gap-1">
            <Leaf className="w-3.5 h-3.5 text-herbal-600 dark:text-herbal-400" />
            <span>{tx({ vi: "Vườn Số Của Tôi", en: "My Digital Garden", zh: "我的数字花园" })}</span>
          </span>
        </nav>
      </div>

      <main className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 flex-1 w-full space-y-6">
        <GardenHeader
          activeTab={activeTab}
          onTabChange={handleTabChange}
          garden={garden}
          currentUser={currentUser}
          userHandle={userHandle}
          userDisplayName={userProfileConfig?.display_name || currentUser?.name || ''}
          userAvatarUrl={userProfileConfig?.avatar_url || currentUser?.avatar_url || '/logo.jpg'}
          userBadge={userProfileConfig?.specialty_tag || currentUser?.badge || ''}
          publicProfileUrl={publicProfileUrl}
          region={selectedRegion}
          analytics={analytics}
          totalPendingTasks={totalPendingTasks}
          totalGardenExp={totalGardenExp}
          karmaData={karmaData}
          inventory={inventory}
          dailyQuests={dailyQuests}
          ecoPanelOpen={uiPrefs.ecoPanelOpen}
          onToggleEcoPanel={handleToggleEcoPanel}
          reminderActive={reminderActive}
          galleryCount={galleryCount}
          isEn={isEn}
          onOpenAddPlant={() => {
            setEditingPlant(null);
            setQuickSeedId('');
            setIsPlantFormOpen(true);
          }}
          onOpenAddDiary={() => {
            if (plants.length === 0) {
              triggerNotice(
                tx({ vi: "Hãy thêm ít nhất 1 chậu cây trước khi ghi nhật ký ảnh.", en: "Add a plant first before logging a photo diary.", zh: "记录照片日记前请先添加一株植物。" })
              );
              setIsPlantFormOpen(true);
              return;
            }
            setDiaryPlantId(plants[0]?.id || '');
            setIsAddDiaryOpen(true);
          }}
          onOpenGardenBook={() => {
            setPrintTargetPlantId(null);
            setIsGardenBookOpen(true);
          }}
          onOpenEditGarden={() => setIsEditGardenOpen(true)}
          onToggleReminder={handleToggleCareReminder}
          onOpenShop={() => setIsShopOpen(true)}
          onClaimDailyDew={handleClaimDailyDew}
          onClaimBonusReward={handleClaimBonusReward}
          onCopyProfileUrl={() => {
            if (publicProfileUrl) {
              navigator.clipboard.writeText(publicProfileUrl);
              triggerNotice(tx({ vi: "Đã sao chép link hồ sơ công khai!", en: "Copied public profile link!", zh: "已复制公开主页链接！" }));
            }
          }}
        />

        {/* Tab 1: My Plants */}
        {activeTab === 'plants' && (
          <GardenPlantsTab
            plants={plants}
            filteredPlants={filteredPlants}
            diariesByPlantId={diariesByPlantId}
            zonesMap={zonesMap}
            gardenType={garden?.garden_type}
            inventory={inventory}
            region={selectedRegion}
            currentRealMonth={currentRealMonth}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            statusFilter={plantStatusFilter}
            onStatusFilterChange={setPlantStatusFilter}
            zoneFilter={zoneFilter}
            onZoneFilterChange={setZoneFilter}
            sortBy={sortBy}
            onSortByChange={setSortBy}
            viewMode={uiPrefs.viewMode}
            onViewModeChange={handleToggleViewMode}
            pendingWaterCount={pendingWaterTasks.length}
            pendingFertilizeCount={pendingFertilizeTasks.length}
            thirstyCount={analytics.thirstyCount}
            hungryCount={analytics.hungryCount}
            matureCount={analytics.matureCount}
            attentionCount={attentionCount}
            galleryCount={galleryCount}
            isEn={isEn}
            onOpenAddPlant={() => {
              setEditingPlant(null);
              setQuickSeedId('');
              setIsPlantFormOpen(true);
            }}
            onOpenDetail={(p) => setDetailPlantTarget(p)}
            onEditPlant={(p) => {
              setEditingPlant(p);
              setQuickSeedId('');
              setIsPlantFormOpen(true);
            }}
            onDeletePlant={requestDeletePlant}
            onCareAction={handleGamifiedCare}
            onBatchCare={(actionType) => handleBatchCareType(actionType)}
            onBatchFertilize={() => handleBatchCareType('fertilizer')}
            onBatchHarvest={handleBatchHarvestMaturePlants}
            onHarvestCrop={handleHarvestPlant}
            onOpenAddDiary={(pid) => {
              setDiaryPlantId(pid);
              setIsAddDiaryOpen(true);
            }}
            onComparePlant={(p) => setComparisonPlant(p)}
            onOpenPrintBook={(pid) => {
              setPrintTargetPlantId(pid);
              setIsGardenBookOpen(true);
            }}
            onMintNft={(targetPlant) => setMintPlantTarget(targetPlant)}
            onOpenShop={() => setIsShopOpen(true)}
            onOpenNftTab={() => handleTabChange('nft_gallery')}
            onNotify={triggerNotice}
          />
        )}

        {/* Tab 2: Smart Care Schedule & 3-Region Farming Calendar */}
        {activeTab === 'tasks' && (
          <GardenTasksTab
            isEn={isEn}
            plants={plants}
            selectedRegion={selectedRegion}
            handleSelectRegion={handleSelectRegion}
            selectedMonth={selectedMonth}
            setSelectedMonth={setSelectedMonth}
            currentRealMonth={currentRealMonth}
            currentMonthData={currentMonthData as any}
            currentRegionalGuide={currentRegionalGuide}
            completedSeasonalTasks={completedSeasonalTasks}
            claimedSeasonalRewards={claimedSeasonalRewards}
            handleToggleSeasonalTask={handleToggleSeasonalTask}
            completedSeasonalCount={completedSeasonalCount}
            seasonalTasksCount={seasonalTasksCount}
            handleQuickAddSeedPlant={(seedId) => {
              setEditingPlant(null);
              setQuickSeedId(seedId);
              setIsPlantFormOpen(true);
            }}
            pendingWaterTasks={pendingWaterTasks}
            pendingFertilizeTasks={pendingFertilizeTasks}
            handleBatchWaterAll={() => handleBatchCareType('water')}
            handleBatchFertilizeAll={() => handleBatchCareType('fertilizer')}
            careTasks={careTasks}
            handleCareAction={handleTaskCareAction}
            onOpenAddDiary={(plantId) => {
              setDiaryPlantId(plantId);
              setIsAddDiaryOpen(true);
            }}
            onComparePlant={(plant) => setComparisonPlant(plant)}
            inventory={inventory}
            onOpenShop={() => setIsShopOpen(true)}
          />
        )}

        {/* Tab 3: Chronological Photo Diary */}
        {activeTab === 'timeline' && (
          <GardenTimelineTab
            isEn={isEn}
            plants={plants}
            selectedPlantId={selectedPlantId}
            setSelectedPlantId={setSelectedPlantId}
            diaries={diaries}
            handleDeleteDiary={requestDeleteDiary}
            onOpenAddDiary={(pid) => {
              setDiaryPlantId(pid || plants[0]?.id || '');
              setIsAddDiaryOpen(true);
            }}
            onComparePlant={(p) => setComparisonPlant(p)}
          />
        )}

        {/* Tab 4: Garden Health, 7-Day Forecast & JSON Backup (Lazy) */}
        {activeTab === 'analytics' && (
          <Suspense
            fallback={
              <div className="rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 p-8 animate-pulse space-y-4">
                <div className="h-6 w-56 bg-forest-100 dark:bg-slate-800 rounded-xl" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="h-32 bg-forest-50 dark:bg-slate-800 rounded-2xl" />
                  <div className="h-32 bg-forest-50 dark:bg-slate-800 rounded-2xl" />
                  <div className="h-32 bg-forest-50 dark:bg-slate-800 rounded-2xl" />
                </div>
              </div>
            }
          >
            <GardenAnalyticsTab
              analytics={analytics}
              forecastDays={forecastDays}
              clinicHistory={clinicHistory}
              harvestLogs={harvestLogs}
              isEn={isEn}
              onNavigateTab={handleTabChange}
              onDownloadIcs={handleDownloadIcs}
              onExportBackup={handleExportBackup}
              onImportBackupFile={handleImportBackupFile}
            />
          </Suspense>
        )}

        {/* Tab 5: Living Botanical NFT Gallery (Lazy) */}
        {activeTab === 'nft_gallery' && (
          <Suspense
            fallback={
              <div className="rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 p-8 animate-pulse">
                <div className="h-48 bg-forest-50 dark:bg-slate-800 rounded-2xl" />
              </div>
            }
          >
            <div className="animate-fade-in">
              <BotanicalNftGallery
                currentUserId={currentUserId}
                userEmail={currentUser?.email}
                isEn={isEn}
                onNavigateToMint={() => navigate('/web3-sandbox')}
              />
            </div>
          </Suspense>
        )}

        {/* Collapsible Garden Studio FAQ (for Users & AEO) */}
        <section
          aria-labelledby="garden-faq-heading"
          className="rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 p-5 sm:p-6 shadow-xs print:hidden"
        >
          <div className="flex items-center gap-2 mb-4">
            <HelpCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2
              id="garden-faq-heading"
              className="text-base sm:text-lg font-serif font-bold text-forest-950 dark:text-cream-50"
            >
              {tx({ vi: "Câu Hỏi Thường Gặp Về Vườn Số", en: "Digital Garden Studio FAQ", zh: "数字花园工作室常见问题" })}
            </h2>
          </div>

          <div className="space-y-2">
            {gardenFaqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-forest-100 dark:border-slate-800 bg-cream-50/40 dark:bg-charcoal-800/40 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-forest-950 dark:text-cream-100 cursor-pointer hover:bg-forest-50/60 dark:hover:bg-charcoal-800 transition"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-forest-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-3.5 text-xs sm:text-sm text-forest-700 dark:text-slate-300 leading-relaxed border-t border-forest-100/70 dark:border-slate-800 pt-2.5">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Modals */}
      <PlantFormModal
        isOpen={isPlantFormOpen}
        onClose={() => {
          setIsPlantFormOpen(false);
          setEditingPlant(null);
          setQuickSeedId('');
        }}
        editingPlant={editingPlant}
        initialZone={
          editingPlant
            ? inferPlantZone(editingPlant, garden?.garden_type, zonesMap)
            : 'balcony_sunny'
        }
        initialSeedId={quickSeedId}
        gardenName={garden?.garden_name || (tx({ vi: "Vườn Phố", en: "Urban Garden", zh: "都市花园" }))}
        language={language}
        isEn={isEn}
        onSubmitPlant={handleSubmitPlant}
        onNotify={triggerNotice}
      />

      <EditGardenProfileModal
        isOpen={isEditGardenOpen}
        onClose={() => setIsEditGardenOpen(false)}
        garden={garden}
        region={selectedRegion}
        isEn={isEn}
        onSave={handleSaveGardenProfile}
      />

      <AddDiaryModal
        isOpen={isAddDiaryOpen}
        onClose={() => setIsAddDiaryOpen(false)}
        plants={plants}
        initialPlantId={diaryPlantId || plants[0]?.id}
        gardenName={garden?.garden_name || (tx({ vi: "Vườn Phố", en: "Urban Garden", zh: "都市花园" }))}
        userId={currentUserId}
        isEn={isEn}
        onSaveDiary={handleSaveDiary}
        onNotify={triggerNotice}
      />

      <BeforeAfterCompareModal
        plant={comparisonPlant}
        diaries={diaries}
        isEn={isEn}
        onClose={() => setComparisonPlant(null)}
      />

      <ConfirmActionModal
        dialog={confirmDialog}
        onClose={() => setConfirmDialog(null)}
        isEn={isEn}
      />

      <GardenSupplyShopModal
        isOpen={isShopOpen}
        onClose={() => setIsShopOpen(false)}
        isEn={isEn}
        totalHearts={karmaData?.total_karma ?? 50}
        totalExp={totalGardenExp}
        inventory={inventory}
        onBuyItem={handleBuyShopItem}
        onSellSeeds={handleSellSeeds}
      />

      <PlantCareDetailModal
        isOpen={Boolean(detailPlantTarget)}
        plant={detailPlantTarget}
        allPlants={plants}
        onSelectPlant={(p) => setDetailPlantTarget(p)}
        onClose={() => setDetailPlantTarget(null)}
        diariesCount={detailPlantTarget ? diariesByPlantId[detailPlantTarget.id] || 0 : 0}
        isEn={isEn}
        inventory={inventory}
        zoneLabel={
          detailPlantTarget
            ? isEn
              ? detailZoneMeta.shortEn
              : detailZoneMeta.shortVi
            : undefined
        }
        onCareAction={handleGamifiedCare}
        onOpenAddDiary={(pid) => {
          setDiaryPlantId(pid);
          setIsAddDiaryOpen(true);
        }}
        onComparePlant={(p) => setComparisonPlant(p)}
        onOpenPrintBook={(pid) => {
          setPrintTargetPlantId(pid);
          setIsGardenBookOpen(true);
        }}
        onEditPlant={(p) => {
          setEditingPlant(p);
          setIsPlantFormOpen(true);
        }}
        onDeletePlant={requestDeletePlant}
        onHarvestCrop={handleHarvestPlant}
        onMintNft={(targetPlant) => setMintPlantTarget(targetPlant)}
        seasonalEval={detailSeasonalEval}
        onOpenShop={() => setIsShopOpen(true)}
        onNotify={triggerNotice}
      />

      {isGardenBookOpen && (
        <Suspense fallback={null}>
          <GardenBookPrintModal
            isOpen={isGardenBookOpen}
            onClose={() => setIsGardenBookOpen(false)}
            garden={garden}
            plants={plants}
            diaries={diaries}
            initialPlantId={printTargetPlantId}
            region={selectedRegion}
          />
        </Suspense>
      )}

      {Boolean(mintPlantTarget) && (
        <Suspense fallback={null}>
          <PlantOnChainMintModal
            plant={mintPlantTarget}
            isOpen={Boolean(mintPlantTarget)}
            onClose={() => setMintPlantTarget(null)}
            onMintSuccess={handleMintSuccess}
            isEn={isEn}
            currentUserId={currentUser?.id}
          />
        </Suspense>
      )}
    </div>
  );
};
