import React, { Suspense, lazy, useState, useEffect, useMemo, useRef } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  Leaf,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';
import type {
  UserGarden,
  GardenPlant,
  PlantDiaryEntry,
  UserProfile,
  GardenCareItemType,
  GardenCareLog,
  GardenCareLogType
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
  deleteGardenPlant,
  deletePlantDiary,
  buyGardenEcoItem,
  sellGardenSeedsAction,
  syncGuestGardenDataAction,
  careGamifiedPlantAction,
  batchCarePlantsAction,
  harvestPlantCropAction,
  claimDailyDewAction,
  claimSeasonalTaskAction,
  isSamplePlant,
  readCareLogs,
  writeCareLogs,
  saveCareLogs,
  deleteCareLogEntry
} from '../services/apiService.ts';
import { getKarmaState } from '../services/karmaService.ts';
import { getClinicHistory } from '../services/clinicHistoryService.ts';
import {
  getPlantZonesMap,
  setPlantZone,
  savePlantZonesMap,
  getHarvestLogs,
  appendHarvestLog,
  saveHarvestLogs
} from '../services/gardenStudioStoreService.ts';
import {
  GARDEN_ZONES,
  build7DayCareForecast,
  filterAndSortGardenPlants,
  buildGardenCareIcs,
  createGardenBackupPayload,
  parseGardenBackupPayload,
  evaluatePlantCareStatus,
  inferPlantZone,
  zoneLabel,
  zoneShort,
  type GardenZoneId,
  type GardenPlantSortOption,
  type GardenPlantStatusFilter,
  type HarvestLogRecord
} from '../engines/garden/gardenStudioEngine.ts';
import {
  applyCareToPlant,
  dueTasks,
  estimateHarvest,
  previousCareDate,
  revertCareOnPlant,
  snoozeKey,
  sortCareLogs,
  summarizeLedger,
  type CareTask,
  type DueType,
  type SnoozeMap
} from '../engines/garden/gardenCareEngine.ts';
import { findWeatherPlace, weatherTips, type GardenWeather } from '../engines/garden/gardenWeatherEngine.ts';
import { loadGardenWeather } from '../services/gardenWeatherService.ts';
import { dayKey } from '../utils/dayKey.ts';
import { CARE_UI, gardenCity, gardenTitle, tomorrowKey } from '../features/garden/careUi.tsx';
import { monthName, regionName } from '../components/garden/GardenTasksTab.tsx';
import {
  GardenHeader,
  GardenTodayTab,
  GardenPlantsTab,
  GardenPlayTab,
  PlantProfileModal,
  CareLogModal,
  PlantFormModal,
  EditGardenProfileModal,
  AddDiaryModal,
  BeforeAfterCompareModal,
  ConfirmActionModal,
  type CareLogDraft,
  type GardenProfileForm,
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
const PlantOnChainMintModal = lazy(() =>
  import('../components/garden/PlantOnChainMintModal.tsx').then((m) => ({ default: m.PlantOnChainMintModal }))
);
const GardenLedgerTab = lazy(() =>
  import('../features/garden/GardenLedgerTab.tsx').then((m) => ({ default: m.GardenLedgerTab }))
);

export interface GardenPageProps {
  currentUser?: UserProfile | null;
  onSignIn?: () => void;
}

const SNOOZE_KEY = 'ytc_garden_snoozed_v1';
const readSnoozed = (): SnoozeMap => {
  try {
    const raw = JSON.parse(localStorage.getItem(SNOOZE_KEY) || '{}') as SnoozeMap;
    const today = dayKey();
    return Object.fromEntries(Object.entries(raw).filter(([, until]) => typeof until === 'string' && until > today));
  } catch {
    return {};
  }
};

function downloadText(text: string, type: string, name: string): void {
  const url = URL.createObjectURL(new Blob([text], { type: `${type};charset=utf-8` }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const VALID_TABS: GardenTabId[] = ['today', 'plants', 'tasks', 'timeline', 'analytics', 'nft_gallery'];

export const GardenPage: React.FC<GardenPageProps> = ({ currentUser: propUser, onSignIn }) => {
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
    tabFromUrl && VALID_TABS.includes(tabFromUrl) ? tabFromUrl : 'today'
  );

  useEffect(() => {
    setActiveTab(tabFromUrl && VALID_TABS.includes(tabFromUrl) ? tabFromUrl : 'today');
  }, [tabFromUrl]);

  const handleTabChange = (tab: GardenTabId) => {
    setActiveTab(tab);
    const nextParams = new URLSearchParams(searchParams);
    if (tab === 'today') {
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
  const [careLogs, setCareLogs] = useState<GardenCareLog[]>(() => readCareLogs());
  const [isLoaded, setIsLoaded] = useState(false);
  const [snoozed, setSnoozed] = useState<SnoozeMap>(readSnoozed);
  const [weather, setWeather] = useState<GardenWeather | null | undefined>(undefined);
  const [today, setToday] = useState(dayKey);
  const [profileId, setProfileId] = useState<string | null>(null);
  const [logForm, setLogForm] = useState<{ type: GardenCareLogType; plantId?: string } | null>(null);
  const [selectedPlantId, setSelectedPlantId] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  // Studio Store Data
  const [zonesMap, setZonesMap] = useState<Record<string, GardenZoneId>>(() => getPlantZonesMap());
  const [harvestLogs, setHarvestLogs] = useState<HarvestLogRecord[]>(() => getHarvestLogs());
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
  const getTodayKey = () => dayKey();
  const [dailyQuests, setDailyQuests] = useState<DailyQuestsState>(() => {
    const todayKey = dayKey();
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

  const plantsRef = useRef(plants);
  plantsRef.current = plants;

  const triggerNotice = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => {
      setActionNotice((prev) => (prev === msg ? null : prev));
    }, 4200);
  };

  // SEO & Schema.org JSON-LD
  const gardenFaqs = useMemo(
    () => [
      {
        q: tx({ vi: 'Dữ liệu vườn của tôi lưu ở đâu?', en: 'Where is my garden data stored?', zh: '我的花园数据保存在哪里？' }),
        a: tx({
          vi: 'Khi chưa đăng nhập, dữ liệu nằm trong trình duyệt trên máy bạn. Sau khi đăng nhập, cây, nhật ký ảnh và sổ vườn được gửi lên máy chủ để xem trên máy khác. Bạn cũng có thể tải bản sao lưu trong tab Sổ vườn.',
          en: 'Before you sign in, data stays in the browser on your device. After you sign in, your plants, photo diary and garden log are sent to our server so you can open them elsewhere. You can also download a backup in the Garden log tab.',
          zh: '未登录时，数据保存在您设备的浏览器中。登录后，植物、照片日记和花园账本会上传到服务器，可在其他设备查看。您也可以在“花园账本”中下载备份。'
        })
      },
      {
        q: tx({ vi: 'Lịch tưới và bón được tính thế nào?', en: 'How is the watering and feeding schedule worked out?', zh: '浇水和施肥计划如何计算？' }),
        a: tx({
          vi: 'Lấy ngày bạn tưới hoặc bón gần nhất cộng với chu kỳ đặt cho từng chậu. Đây là lời nhắc, không phải phép đo độ ẩm, nên hãy thử đất bằng ngón tay trước khi tưới.',
          en: 'It takes the last date you watered or fed a pot and adds the interval you set for it. It is a reminder, not a moisture reading, so check the soil with a finger before watering.',
          zh: '以您最近一次浇水或施肥的日期，加上为每盆设置的间隔天数。这只是提醒，并非湿度测量，浇水前请先用手指检查土壤。'
        })
      },
      {
        q: tx({ vi: 'Dự báo thời tiết lấy từ đâu?', en: 'Where does the weather forecast come from?', zh: '天气预报来自哪里？' }),
        a: tx({
          vi: 'Từ Viện Khí tượng Na Uy (MET Norway), theo trung tâm tỉnh bạn chọn cho vườn. Trang không dùng vị trí của điện thoại.',
          en: 'From the Norwegian Meteorological Institute (MET Norway), for the centre of the province you chose. This page does not use your phone location.',
          zh: '来自挪威气象研究所（MET Norway），按您为花园选择的省市中心获取。本页不使用手机定位。'
        })
      },
      {
        q: tx({ vi: 'Ngày thu hoạch dự kiến có chính xác không?', en: 'How accurate are the harvest dates?', zh: '预计采收日期准确吗？' }),
        a: tx({
          vi: 'Đó là ước tính từ ngày trồng và số ngày thu hoạch thường gặp của loại cây trong Lịch Nông Vụ. Giống, nắng và thời tiết có thể làm lệch vài tuần. Cây lâu năm không được ước tính.',
          en: 'They are estimates from the planting date and the usual days to harvest in our seasonal calendar. Variety, sunlight and weather can shift them by weeks. Perennials are not estimated.',
          zh: '这是根据种植日期和农事历中该作物的常见采收天数估算的。品种、光照和天气可能造成数周偏差。多年生植物不作估算。'
        })
      },
      {
        q: tx({ vi: 'Ảnh tải lên có lộ vị trí nhà tôi không?', en: 'Can uploaded photos reveal where I live?', zh: '上传的照片会暴露我的住址吗？' }),
        a: tx({
          vi: 'Ảnh được mã hóa lại ngay trên máy bạn trước khi gửi, nên tọa độ GPS và thông tin máy ảnh không còn trong tệp. Những gì nhìn thấy trong ảnh thì vẫn còn, hãy tránh chụp số nhà.',
          en: 'Photos are re-encoded on your device before upload, which removes GPS coordinates and camera details. Anything visible in the picture stays, so avoid house numbers.',
          zh: '照片在上传前会在您的设备上重新编码，从而去除GPS坐标和相机信息。但画面中可见的内容仍会保留，请避免拍到门牌号。'
        })
      }
    ],
    [language]
  );

  const jsonLdSchemas = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: tx({ vi: 'Vườn Của Tôi', en: 'My Garden', zh: '我的花园' }),
        url: 'https://yeutrongcay.com/vuon-cua-toi',
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'All',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'VND'
        },
        description: tx({
          vi: 'Mỗi ngày biết chậu nào cần tưới, cần bón, thời tiết ra sao và khi nào hái được. Ghi sổ thu hoạch, chi phí và nhật ký ảnh cho vườn ban công, sân thượng.',
          en: 'See each day which pots need water or feed, the local forecast and when you can harvest. Log harvests, costs and photos for a balcony or rooftop garden.',
          zh: '每天了解哪些盆栽需要浇水施肥、当地天气以及何时可以采收。为阳台和屋顶花园记录收获、支出和照片。'
        })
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
            name: tx({ vi: 'Vườn Của Tôi', en: 'My Garden', zh: '我的花园' }),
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
    [gardenFaqs]
  );

  useSEO({
    title: tx({ vi: 'Vườn Của Tôi: lịch tưới, thời tiết và sổ thu hoạch | Yêu Trồng Cây', en: 'My Garden: watering plan, weather and harvest log | Yeu Trong Cay', zh: '我的花园：浇水计划、天气与收获记录 | YeuTrongCay' }),
    description: tx({
          vi: 'Mỗi ngày biết chậu nào cần tưới, cần bón, thời tiết ra sao và khi nào hái được. Ghi sổ thu hoạch, chi phí và nhật ký ảnh cho vườn ban công, sân thượng.',
          en: 'See each day which pots need water or feed, the local forecast and when you can harvest. Log harvests, costs and photos for a balcony or rooftop garden.',
          zh: '每天了解哪些盆栽需要浇水施肥、当地天气以及何时可以采收。为阳台和屋顶花园记录收获、支出和照片。'
        }),
    canonicalUrl: 'https://yeutrongcay.com/vuon-cua-toi',
    ogImage: 'https://yeutrongcay.com/yeutrongcay-nong-nghiep-so.jpg',
    ogType: 'website',
    jsonLdSchemas
  });

  const careVersion = useRef(0);

  // Load Garden Data & Sync Listeners
  useEffect(() => {
    let isMounted = true;
    // Túi đồ tích lũy khi còn là khách: giữ lại trước khi dữ liệu máy chủ ghi đè, và chỉ gửi đúng một lần
    const isMember = Boolean(currentUser) && currentUserId !== 'usr-local-me';
    const guestInventory =
      isMember && localStorage.getItem('ytc_inventory_owner') === 'guest' ? getUserInventory() : null;
    if (!isMember) localStorage.setItem('ytc_inventory_owner', 'guest');
    getGardenData(currentUserId).then(({ garden: g, plants: p, diaries: d, careLogs: logs, inventory: inv, total_hearts: th, isLive }) => {
      if (!isMounted) return;
      setGarden(g);
      setPlants(p);
      setDiaries(d);
      setCareLogs(logs);
      setIsLoaded(true);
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
        checkAndNotifyCareTasks(p);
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

    const handleGardenLiveUpdate = () => {
      if (isMounted) {
        const startedAt = careVersion.current;
        getGardenData(currentUserId).then(({ garden: g, plants: p, diaries: d, careLogs: logs }) => {
          // Người dùng vừa ghi thêm việc trong lúc tải: bản vừa tải đã cũ, bỏ qua
          if (isMounted && startedAt === careVersion.current) {
            setGarden(g);
            setPlants(p);
            setDiaries(d);
            setCareLogs(logs);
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

    let lastRefresh = Date.now();
    const handleVisibilityOrFocus = () => {
      if (document.visibilityState !== 'visible') return;
      setToday(dayKey());
      setSnoozed(readSnoozed());
      // Trình duyệt bắn cả focus lẫn visibilitychange khi quay lại trang
      if (Date.now() - lastRefresh < 30000) return;
      lastRefresh = Date.now();
      handleGardenLiveUpdate();
    };
    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);

    return () => {
      isMounted = false;
      window.removeEventListener('ytc_karma_awarded', handleKarmaLiveUpdate);
      window.removeEventListener('ytc_garden_updated', handleGardenLiveUpdate);
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, [currentUserId, isEn]);

  // Computed Studio Metrics, Filtered Plants & Forecast
  const careTasks = useMemo(() => dueTasks(plants, today, snoozed), [plants, today, snoozed]);
  const weatherPlace = useMemo(() => findWeatherPlace(garden?.city || 'TP. Hồ Chí Minh'), [garden?.city]);

  useEffect(() => {
    if (!isLoaded || !weatherPlace) return;
    let alive = true;
    setWeather(undefined);
    loadGardenWeather(weatherPlace.slug).then((w) => {
      if (alive) setWeather(w);
    });
    return () => {
      alive = false;
    };
  }, [isLoaded, weatherPlace?.slug, today]);

  const harvests = useMemo(
    () =>
      plants
        .flatMap((plant) => {
          const estimate = estimateHarvest(plant, today);
          return estimate ? [{ plant, estimate }] : [];
        })
        .sort((a, b) => a.estimate.daysLeft - b.estimate.daysLeft),
    [plants, today]
  );
  const year = Number(today.slice(0, 4));
  const harvestKg = useMemo(() => summarizeLedger(careLogs, year).harvestKg, [careLogs, year]);
  const profilePlant = plants.find((p) => p.id === profileId) || null;
  const zoneOf = (plant: GardenPlant) => GARDEN_ZONES[inferPlantZone(plant, garden?.garden_type, zonesMap)];

  const forecastDays = useMemo(() => build7DayCareForecast(plants), [plants, today]);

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

  // Ghi việc chăm thật: lưu trên máy ngay, rồi mới gửi lên máy chủ
  const persistCare = (nextPlants: GardenPlant[], nextLogs: GardenCareLog[]) => {
    careVersion.current++;
    const sorted = sortCareLogs(nextLogs);
    setPlants(nextPlants);
    setCareLogs(sorted);
    localStorage.setItem('ytc_garden_plants', JSON.stringify(nextPlants));
    writeCareLogs(sorted);
  };

  const recordCare = (drafts: CareLogDraft[]) => {
    const now = new Date();
    let nextPlants = plants;
    let nextLogs = careLogs;
    const added = drafts.map((d, i): GardenCareLog => {
      const plant = nextPlants.find((p) => p.id === d.plant_id);
      const log: GardenCareLog = {
        ...d,
        id: `cl-${now.getTime()}-${i}${Math.random().toString(36).slice(2, 7)}`,
        prev_date: plant ? previousCareDate(plant, d.care_type, d.date, nextLogs) : null,
        created_at: new Date(now.getTime() + i).toISOString(),
        pending_sync: true
      };
      nextLogs = [log, ...nextLogs];
      if (plant) nextPlants = nextPlants.map((p) => (p.id === plant.id ? applyCareToPlant(p, d.care_type, d.date, now) : p));
      return log;
    });
    persistCare(nextPlants, nextLogs);
    const count = (t: GardenCareLogType) => drafts.filter((d) => d.care_type === t && d.date === today).length;
    if (count('water') || count('fertilize')) {
      updateDailyQuests((q) => ({ ...q, waterCount: (q.waterCount || 0) + count('water'), sunOrFertCount: (q.sunOrFertCount || 0) + count('fertilize') }));
    }
    void saveCareLogs(added);
    const what = CARE_UI[drafts[0].care_type].done();
    triggerNotice(drafts.length > 1 ? `${what}: ${tx({ vi: `${drafts.length} chậu`, en: `${drafts.length} plants`, zh: `${drafts.length}盆` })}` : `${what}: ${drafts[0].plant_name}`);
  };

  const quickDraft = (plant: GardenPlant, type: DueType): CareLogDraft => ({
    plant_id: plant.id,
    plant_name: plant.custom_name,
    care_type: type,
    date: dayKey(),
    note: null,
    amount: null,
    unit: null,
    value_vnd: null
  });

  const removeCareLog = async (log: GardenCareLog) => {
    const removed = await deleteCareLogEntry(log.id);
    if (!removed.success) {
      notifySaveError(saveErrorText(removed.message));
      return;
    }
    const current = readCareLogs();
    const remaining = (current.length ? current : careLogs).filter((l) => l.id !== log.id);
    const latest = plantsRef.current;
    persistCare(latest.map((p) => (p.id === log.plant_id ? revertCareOnPlant(p, log, remaining) : p)), remaining);
    triggerNotice(tx({ vi: 'Đã bỏ dòng này khỏi sổ.', en: 'Removed from the log.', zh: '已从账本删除。' }));
  };

  const requestRemoveLog = (log: GardenCareLog) => {
    // Thu hoạch và chi phí là số liệu tự nhập, hỏi lại trước khi xóa
    if (log.care_type !== 'harvest' && log.care_type !== 'expense') {
      void removeCareLog(log);
      return;
    }
    setProfileId(null);
    setConfirmDialog({
      title: tx({ vi: 'Xóa khỏi sổ vườn', en: 'Delete from garden log', zh: '从账本删除' }),
      message: tx({ vi: `Xóa dòng của "${log.plant_name}" ngày ${log.date}? Không lấy lại được.`, en: `Delete the entry for "${log.plant_name}" on ${log.date}? This cannot be undone.`, zh: `删除“${log.plant_name}”${log.date}的记录？此操作无法撤销。` }),
      confirmLabel: tx({ vi: 'Xóa', en: 'Delete', zh: '删除' }),
      tone: 'danger',
      onConfirm: () => void removeCareLog(log)
    });
  };

  const snoozeTask = (task: CareTask) => {
    const next = { ...snoozed, [snoozeKey(task.plant.id, task.type)]: tomorrowKey() };
    setSnoozed(next);
    localStorage.setItem(SNOOZE_KEY, JSON.stringify(next));
    triggerNotice(tx({ vi: `Sẽ nhắc lại ngày mai: ${task.plant.custom_name}`, en: `Will remind you tomorrow: ${task.plant.custom_name}`, zh: `明天再提醒：${task.plant.custom_name}` }));
  };

  const requestClearSamples = () =>
    setConfirmDialog({
      title: tx({ vi: 'Xóa cây mẫu', en: 'Remove sample plants', zh: '删除示例植物' }),
      message: tx({ vi: 'Xóa các cây mẫu cùng ảnh và việc đã ghi cho chúng? Cây của bạn được giữ nguyên.', en: 'Remove the sample plants with their photos and logged tasks? Your own plants stay.', zh: '删除示例植物及其照片和记录？您自己的植物会保留。' }),
      confirmLabel: tx({ vi: 'Xóa cây mẫu', en: 'Remove samples', zh: '删除示例' }),
      tone: 'danger',
      onConfirm: () => {
        const ids = new Set(plants.filter(isSamplePlant).map((p) => p.id));
        const nextDiaries = diaries.filter((d) => !ids.has(d.garden_plant_id));
        setDiaries(nextDiaries);
        localStorage.setItem('ytc_garden_diaries', JSON.stringify(nextDiaries));
        persistCare(plants.filter((p) => !ids.has(p.id)), careLogs.filter((l) => !l.plant_id || !ids.has(l.plant_id)));
      }
    });

  const openAddPlant = (seedId = '') => {
    setEditingPlant(null);
    setQuickSeedId(seedId);
    setIsPlantFormOpen(true);
  };
  const openEditPlant = (p: GardenPlant) => {
    setProfileId(null);
    setEditingPlant(p);
    setQuickSeedId('');
    setIsPlantFormOpen(true);
  };
  const openAddDiary = (plantId?: string) => {
    if (plants.length === 0) {
      triggerNotice(tx({ vi: 'Hãy thêm một chậu cây trước khi lưu ảnh.', en: 'Add a plant before saving a photo.', zh: '请先添加植物，再保存照片。' }));
      openAddPlant();
      return;
    }
    setProfileId(null);
    setDiaryPlantId(plantId || plants[0].id);
    setIsAddDiaryOpen(true);
  };
  const openPrint = (plantId: string | null) => {
    setProfileId(null);
    setPrintTargetPlantId(plantId);
    setIsGardenBookOpen(true);
  };
  const openCompare = (p: GardenPlant) => {
    setProfileId(null);
    setComparisonPlant(p);
  };

  // Handlers: Edit Garden Profile
  const handleSaveGardenProfile = async (patch: GardenProfileForm) => {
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
      const savedEdit = await addGardenPlant({ ...mergedPlant, garden_id: plantPayload.garden_id, user_id: currentUserId }, true);
      if (!savedEdit.success) {
        notifySaveError(saveErrorText(savedEdit.message));
        return;
      }
      triggerNotice(
        tx({ vi: `Đã cập nhật "${mergedPlant.custom_name}".`, en: `Updated "${mergedPlant.custom_name}".`, zh: `已更新“${mergedPlant.custom_name}”。` })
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
    setProfileId(null);
    setConfirmDialog({
      title: tx({ vi: "Xóa Chậu Cây Khỏi Vườn", en: "Remove Plant from Garden", zh: "从花园移除植物" }),
      message: tx({
        vi: `Xóa "${plantName}" cùng ảnh và lịch chăm? Thu hoạch và chi phí đã ghi vẫn còn trong sổ vườn.`,
        en: `Remove "${plantName}" with its photos and care history? Logged harvests and expenses stay in your garden log.`,
        zh: `删除“${plantName}”及其照片和养护记录？已记录的收获和支出仍保留在账本中。`
      }),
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
        setDiaries(updatedDiaries);
        persistCare(
          updatedPlants,
          careLogs
            .filter((l) => l.plant_id !== plantId || l.care_type === 'harvest' || l.care_type === 'expense')
            .map((l) => (l.plant_id === plantId ? { ...l, plant_id: null } : l))
        );
        localStorage.setItem('ytc_garden_diaries', JSON.stringify(updatedDiaries));
        triggerNotice(tx({ vi: `Đã xóa "${plantName}".`, en: `Removed "${plantName}".`, zh: `已删除“${plantName}”。` }));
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
      triggerNotice(tx({ vi: careResult.message_vi, en: careResult.message_en, zh: careResult.message_zh }));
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

    careGamifiedPlantAction(currentUserId, plant.id, action).catch(() => {});

    triggerNotice(tx({ vi: careResult.message_vi, en: careResult.message_en, zh: careResult.message_zh }));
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
      if (actionType === 'water') return (p.moisture_level ?? 80) < 75;
      if (actionType === 'fertilizer') return (p.nutrient_level ?? 75) < 70;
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
      tx({
        vi: `Đã chăm sóc nhanh ${caredCount} chậu bằng ${GARDEN_ECO_ITEMS[actionType].name_vi}!`,
        en: `Batch cared for ${caredCount} plant(s) with ${GARDEN_ECO_ITEMS[actionType].name_en}!`,
        zh: `已用${GARDEN_ECO_ITEMS[actionType].name_zh}养护 ${caredCount} 盆植物！`,
      })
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
            growth_exp: 0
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
      tx({
        vi: `🎉 Thu hoạch "${plant.custom_name}" thành công! Nhận +${seedYield.count} ${seedYield.seed_name_vi} (🌱), +120 Tim (❤️) & +1 Túi Phân (👝)!`,
        en: `🎉 Harvested "${plant.custom_name}"! +${seedYield.count} ${seedYield.seed_name_en} (🌱), +120 Hearts (❤️) & +1 Compost (👝)!`,
        zh: `🎉 “${plant.custom_name}”收获成功！+${seedYield.count} 粒种子（🌱）、+120 爱心（❤️）、+1 袋肥料（👝）！`,
      })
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
          growth_exp: 0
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
      tx({
        vi: `🎉 Thu hoạch hàng loạt ${maturePlants.length} chậu! Nhận +${totalSeeds} Hạt giống, +${maturePlants.length} Túi phân & +${bonusHearts} Tim!`,
        en: `🎉 Batch harvested ${maturePlants.length} crops! +${totalSeeds} Seeds, +${maturePlants.length} Compost & +${bonusHearts} Hearts!`,
        zh: `🎉 批量收获 ${maturePlants.length} 盆！+${totalSeeds} 粒种子、+${maturePlants.length} 袋肥料、+${bonusHearts} 爱心！`,
      })
    );
  };

  // Shop Buy & Seed Sale
  const handleBuyShopItem = async (type: GardenCareItemType, quantity: number) => {
    const currentHearts = karmaData?.total_karma ?? 50;
    const localRes = buyInventoryItem(type, quantity, currentHearts);
    if (!localRes.success) {
      return { success: false, message: tx({ vi: localRes.message_vi, en: localRes.message_en, zh: localRes.message_zh }) };
    }

    setInventory(getUserInventory());
    if (karmaData) {
      setKarmaData({ ...karmaData, total_karma: localRes.newHearts });
      localStorage.setItem('ytc_user_karma', localRes.newHearts.toString());
    }
    buyGardenEcoItem(currentUserId, type, quantity).catch(() => {});
    triggerNotice(tx({ vi: localRes.message_vi, en: localRes.message_en, zh: localRes.message_zh }));
    return { success: true, message: tx({ vi: localRes.message_vi, en: localRes.message_en, zh: localRes.message_zh }) };
  };

  const handleSellSeeds = async (quantity: number, rewardType: 'hearts' | 'exp') => {
    const currentHearts = karmaData?.total_karma ?? 50;
    const res = sellInventorySeeds(quantity, rewardType, currentHearts, totalGardenExp);
    if (!res.success) {
      return { success: false, message: tx({ vi: res.message_vi, en: res.message_en, zh: res.message_zh }) };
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
    triggerNotice(tx({ vi: res.message_vi, en: res.message_en, zh: res.message_zh }));
    return { success: true, message: tx({ vi: res.message_vi, en: res.message_en, zh: res.message_zh }) };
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
  const handleSelectRegion = (r: RegionKey) => {
    setSelectedRegion(r);
    localStorage.setItem('ytc_user_region', r);
    triggerNotice(tx({ vi: `Đang xem nông vụ ${regionName(r)}.`, en: `Showing tasks for the ${regionName(r)}.`, zh: `正在查看${regionName(r)}农事。` }));
  };

  const handleToggleSeasonalTask = (taskIndex: number) => {
    const taskKey = `${selectedMonth}_${selectedRegion}_${taskIndex}`;
    const done = !completedSeasonalTasks[taskKey];
    const newMap = { ...completedSeasonalTasks, [taskKey]: done };
    setCompletedSeasonalTasks(newMap);
    localStorage.setItem('ytc_completed_seasonal_tasks', JSON.stringify(newMap));
    if (!done || claimedSeasonalRewards[taskKey]) return;

    const newClaimed = { ...claimedSeasonalRewards, [taskKey]: true };
    setClaimedSeasonalRewards(newClaimed);
    localStorage.setItem('ytc_claimed_seasonal_rewards', JSON.stringify(newClaimed));
    if (karmaData) {
      const newHearts = karmaData.total_karma + 5;
      setKarmaData({ ...karmaData, total_karma: newHearts });
      localStorage.setItem('ytc_user_karma', newHearts.toString());
    }
    claimSeasonalTaskAction(currentUserId, taskKey).catch(() => {});
    triggerNotice(tx({ vi: `Đã xong một việc ${monthName(selectedMonth).toLowerCase()}, tặng bạn 5 Tim.`, en: `One ${monthName(selectedMonth)} task done. You earned 5 Hearts.`, zh: `完成一项${monthName(selectedMonth)}农事，获得5颗爱心。` }));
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
    downloadText(buildGardenCareIcs(gardenTitle(garden), forecastDays), 'text/calendar', `yeutrongcay-garden-care-${getTodayKey()}.ics`);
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
      harvestLogs,
      careLogs
    });
    downloadText(JSON.stringify(payload, null, 2), 'application/json', `yeutrongcay-garden-backup-${getTodayKey()}.json`);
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
          tx({ vi: 'Tệp này không phải bản sao lưu vườn hợp lệ.', en: 'This file is not a valid garden backup.', zh: '此文件不是有效的花园备份。' })
        );
        return;
      }

      const { payload } = parsed;
      setConfirmDialog({
        title: tx({ vi: "Khôi Phục Dữ Liệu Vườn Từ JSON", en: "Restore Garden from Backup", zh: "从备份恢复花园" }),
        message: tx({
          vi: `Khôi phục "${payload.garden.garden_name}" gồm ${payload.plants.length} cây, ${payload.diaries.length} ảnh và ${payload.careLogs?.length || 0} dòng sổ? Dữ liệu vườn trên máy này sẽ được thay thế.`,
          en: `Restore "${payload.garden.garden_name}" with ${payload.plants.length} plants, ${payload.diaries.length} photos and ${payload.careLogs?.length || 0} log entries? Garden data on this device will be replaced.`,
          zh: `恢复“${payload.garden.garden_name}”（${payload.plants.length}株植物、${payload.diaries.length}张照片、${payload.careLogs?.length || 0}条记录）？此设备上的花园数据将被替换。`
        }),
        confirmLabel: tx({ vi: "Khôi Phục Ngay", en: "Restore Backup", zh: "恢复备份" }),
        tone: 'primary',
        onConfirm: () => {
          setGarden(payload.garden);
          persistCare(payload.plants, (payload.careLogs || []).map((l) => ({ ...l, pending_sync: true })));
          setDiaries(payload.diaries);
          setZonesMap(payload.zonesMap);
          setHarvestLogs(payload.harvestLogs);
          localStorage.setItem('ytc_garden_profile', JSON.stringify(payload.garden));
          localStorage.setItem('ytc_garden_diaries', JSON.stringify(payload.diaries));
          savePlantZonesMap(payload.zonesMap);
          saveHarvestLogs(payload.harvestLogs);
          triggerNotice(
            tx({ vi: `Đã khôi phục ${payload.plants.length} cây.`, en: `Restored ${payload.plants.length} plants.`, zh: `已恢复${payload.plants.length}株植物。` })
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
      tx({
        vi: `🎉 Đúc On-Chain thành công! Hộ Chiếu Token #${tokenId} đã ghi danh trên Ethereum Sepolia.`,
        en: `🎉 On-Chain Minting Verified! Passport Token #${tokenId} stamped on Ethereum Sepolia.`,
        zh: `🎉 链上铸造成功！护照 #${tokenId} 已记录在 Ethereum Sepolia。`,
      })
    );
  };

  const seasonNoteOf = (plant: GardenPlant): string | null => {
    const matched = matchGardenPlantToSeedPlant(plant, SEED_PLANTS);
    const season = matched ? evaluatePlantSeasonality(matched, currentRealMonth, selectedRegion) : null;
    return season ? tx({ vi: season.regionalAdviceVi, en: season.regionalAdviceEn, zh: season.regionalAdviceZh }) : null;
  };
  const detailSeasonalEval = useMemo(() => {
    if (!detailPlantTarget) return null;
    const matched = matchGardenPlantToSeedPlant(detailPlantTarget, SEED_PLANTS);
    return matched ? evaluatePlantSeasonality(matched, currentRealMonth, selectedRegion) : null;
  }, [detailPlantTarget, currentRealMonth, selectedRegion]);

  const tabLoading = <div className="h-48 animate-pulse rounded-3xl bg-white dark:bg-charcoal-800" />;

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-charcoal-950 flex flex-col transition-colors">
      {/* Toast Notification Alert */}
      {actionNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 z-50 bg-forest-900 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2 text-sm font-semibold border border-herbal-500 animate-slide-up max-w-md"
        >
          <CheckCircle2 className="w-4 h-4 text-herbal-500 shrink-0" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Breadcrumb Navigation */}
      <div className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 pt-6 w-full print:hidden">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-sm text-forest-700 dark:text-gray-400"
        >
          <Link
            to="/"
            className="hover:text-forest-950 dark:hover:text-cream-100 flex items-center gap-1 transition"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{tx({ vi: "Trang Chủ", en: "Home", zh: "首页" })}</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-gray-500 shrink-0" />
          <span className="font-bold text-forest-950 dark:text-cream-100 flex items-center gap-1">
            <Leaf className="w-3.5 h-3.5 text-herbal-600 dark:text-herbal-500" />
            <span>{tx({ vi: 'Vườn Của Tôi', en: 'My Garden', zh: '我的花园' })}</span>
          </span>
        </nav>
      </div>

      <main className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 flex-1 w-full space-y-6">
        <GardenHeader
          activeTab={activeTab}
          onTabChange={handleTabChange}
          garden={garden}
          publicProfileUrl={currentUser?.email ? publicProfileUrl : ''}
          dueCount={careTasks.length}
          plantsCount={plants.length}
          harvestSoon={harvests.filter((h) => h.estimate.daysLeft <= 14).length}
          harvestKg={harvestKg}
          year={year}
          reminderActive={reminderActive}
          onAddPlant={() => openAddPlant()}
          onAddDiary={() => openAddDiary()}
          onPrint={() => openPrint(null)}
          onEditGarden={() => setIsEditGardenOpen(true)}
          onToggleReminder={handleToggleCareReminder}
          onCopyProfileUrl={() => {
            navigator.clipboard
              .writeText(publicProfileUrl)
              .then(() => triggerNotice(tx({ vi: 'Đã sao chép link hồ sơ công khai.', en: 'Copied public profile link.', zh: '已复制公开主页链接。' })))
              .catch(() => {});
          }}
        />

        <div id="garden-panel" role="tabpanel" aria-labelledby={`garden-tab-${activeTab}`}>
          {activeTab === 'today' &&
            (isLoaded ? (
              <GardenTodayTab
                plantsCount={plants.length}
                hasSamples={plants.some(isSamplePlant)}
                isGuest={!currentUser}
                city={gardenCity(garden)}
                tasks={careTasks}
                doneToday={careLogs.filter((l) => l.date === today)}
                forecast={forecastDays}
                weather={{
                  status: !weatherPlace ? 'no_place' : weather === undefined ? 'loading' : weather ? 'ready' : 'off',
                  data: (weatherPlace && weather) || undefined,
                  tips: weatherPlace && weather ? weatherTips(weather.days, plants.map((p) => zoneOf(p).id)) : []
                }}
                harvests={harvests}
                onDone={(tasks) => recordCare(tasks.map((t) => quickDraft(t.plant, t.type)))}
                onSnooze={snoozeTask}
                onUndo={requestRemoveLog}
                onOpenPlant={(p) => setProfileId(p.id)}
                onAddPlant={() => openAddPlant()}
                onClearSamples={requestClearSamples}
                onSignIn={() => onSignIn?.()}
                onEditGarden={() => setIsEditGardenOpen(true)}
                onOpenLog={(type, plantId) => setLogForm({ type, plantId })}
                onDownloadIcs={handleDownloadIcs}
              />
            ) : (
              tabLoading
            ))}

          {activeTab === 'plants' &&
            (isLoaded ? (
              <GardenPlantsTab
                plants={plants}
                filteredPlants={filteredPlants}
                zonesMap={zonesMap}
                gardenType={garden?.garden_type}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                statusFilter={plantStatusFilter}
                onStatusFilterChange={setPlantStatusFilter}
                zoneFilter={zoneFilter}
                onZoneFilterChange={setZoneFilter}
                sortBy={sortBy}
                onSortByChange={setSortBy}
                dueWater={plants.filter((p) => evaluatePlantCareStatus(p).needsWater).length}
                dueFertilize={plants.filter((p) => evaluatePlantCareStatus(p).needsFertilize).length}
                recovering={plants.filter((p) => p.current_status === 'recovering').length}
                onOpenAddPlant={() => openAddPlant()}
                onOpenPlant={(p) => setProfileId(p.id)}
                onWatered={(p) => recordCare([quickDraft(p, 'water')])}
              />
            ) : (
              tabLoading
            ))}

          {activeTab === 'tasks' && (
            <GardenTasksTab
              region={selectedRegion}
              onSelectRegion={handleSelectRegion}
              month={selectedMonth}
              currentMonth={currentRealMonth}
              onSelectMonth={setSelectedMonth}
              monthData={currentMonthData}
              completed={completedSeasonalTasks}
              claimed={claimedSeasonalRewards}
              onToggleTask={handleToggleSeasonalTask}
              onAddSeedPlant={openAddPlant}
            />
          )}

          {activeTab === 'timeline' && (
            <GardenTimelineTab
              plants={plants}
              selectedPlantId={selectedPlantId}
              setSelectedPlantId={setSelectedPlantId}
              diaries={diaries}
              handleDeleteDiary={requestDeleteDiary}
              onOpenAddDiary={openAddDiary}
              onComparePlant={openCompare}
            />
          )}

          {activeTab === 'analytics' && (
            <Suspense fallback={tabLoading}>
              <GardenLedgerTab
                logs={careLogs}
                clinicHistory={clinicHistory}
                onOpenLog={(type) => setLogForm({ type })}
                onDeleteLog={requestRemoveLog}
                onExportCsv={(csv) => downloadText(csv, 'text/csv', `yeutrongcay-garden-log-${getTodayKey()}.csv`)}
                onExportBackup={handleExportBackup}
                onImportBackupFile={handleImportBackupFile}
              />
            </Suspense>
          )}

          {activeTab === 'nft_gallery' && (
            <GardenPlayTab
              plants={plants}
              diariesByPlantId={diariesByPlantId}
              inventory={inventory}
              hearts={karmaData?.total_karma ?? 50}
              exp={totalGardenExp}
              quests={dailyQuests}
              matureCount={plants.filter((p) => (p.growth_stage ?? 1) >= 5).length}
              zoneOf={(p) => zoneShort(zoneOf(p))}
              currentUserId={currentUserId}
              userEmail={currentUser?.email}
              isEn={isEn}
              onClaimDew={handleClaimDailyDew}
              onClaimBonus={handleClaimBonusReward}
              onOpenShop={() => setIsShopOpen(true)}
              onCare={handleGamifiedCare}
              onBatchCare={handleBatchCareType}
              onBatchHarvest={handleBatchHarvestMaturePlants}
              onHarvest={handleHarvestPlant}
              onAddDiary={openAddDiary}
              onCompare={openCompare}
              onPrint={openPrint}
              onEdit={openEditPlant}
              onDelete={requestDeletePlant}
              onMint={setMintPlantTarget}
              onOpenSandbox={() => navigate('/web3-sandbox')}
              onNotify={triggerNotice}
            />
          )}
        </div>

        <section aria-labelledby="garden-faq-heading" className="space-y-3 pt-4 print:hidden">
          <h2 id="garden-faq-heading" className="font-serif text-2xl font-bold text-forest-950 dark:text-cream-50">
            {tx({ vi: 'Câu hỏi thường gặp', en: 'Common questions', zh: '常见问题' })}
          </h2>
          <div className="divide-y divide-forest-100 border-y border-forest-100 dark:divide-white/10 dark:border-white/10">
            {gardenFaqs.map((faq) => (
              <details key={faq.q} className="group">
                <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-base font-bold text-forest-950 dark:text-cream-50 [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <p className="max-w-3xl pb-4 text-base leading-relaxed text-gray-600 dark:text-gray-400">{faq.a}</p>
              </details>
            ))}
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
        gardenName={gardenTitle(garden)}
        language={language}
        isEn={isEn}
        onSubmitPlant={handleSubmitPlant}
        onNotify={triggerNotice}
      />

      {isEditGardenOpen && (
        <EditGardenProfileModal garden={garden} region={selectedRegion} onClose={() => setIsEditGardenOpen(false)} onSave={handleSaveGardenProfile} />
      )}

      {profilePlant && (
        <PlantProfileModal
          plant={profilePlant}
          zone={zoneLabel(zoneOf(profilePlant))}
          seasonNote={seasonNoteOf(profilePlant)}
          logs={careLogs.filter((l) => l.plant_id === profilePlant.id)}
          diaries={diaries.filter((d) => d.garden_plant_id === profilePlant.id)}
          onClose={() => setProfileId(null)}
          onCare={(p, type) => recordCare([quickDraft(p, type)])}
          onOpenLog={(type, plantId) => {
            setProfileId(null);
            setLogForm({ type, plantId });
          }}
          onDeleteLog={requestRemoveLog}
          onAddDiary={openAddDiary}
          onOpenDiaries={(plantId) => {
            setProfileId(null);
            setSelectedPlantId(plantId);
            handleTabChange('timeline');
          }}
          onEdit={openEditPlant}
          onCompare={openCompare}
          onPrint={openPrint}
          onPlay={(p) => {
            setProfileId(null);
            setDetailPlantTarget(p);
          }}
          onDelete={requestDeletePlant}
        />
      )}

      {logForm && (
        <CareLogModal
          plants={plants}
          initialType={logForm.type}
          initialPlantId={logForm.plantId}
          onClose={() => setLogForm(null)}
          onSave={(draft) => {
            recordCare([draft]);
            setLogForm(null);
          }}
        />
      )}

      <AddDiaryModal
        isOpen={isAddDiaryOpen}
        onClose={() => setIsAddDiaryOpen(false)}
        plants={plants}
        initialPlantId={diaryPlantId || plants[0]?.id}
        gardenName={gardenTitle(garden)}
        userId={currentUserId}
        onSaveDiary={handleSaveDiary}
        onNotify={triggerNotice}
      />

      <BeforeAfterCompareModal
        plant={comparisonPlant}
        diaries={diaries}
        isEn={isEn}
        onClose={() => setComparisonPlant(null)}
      />


      <GardenSupplyShopModal
        isOpen={isShopOpen}
        onClose={() => setIsShopOpen(false)}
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
        inventory={inventory}
        zoneLabel={detailPlantTarget ? zoneShort(zoneOf(detailPlantTarget)) : undefined}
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
      {/* Đặt cuối để luôn nằm trên các hộp thoại khác */}
      <ConfirmActionModal
        dialog={confirmDialog}
        onClose={() => setConfirmDialog(null)}
      />
    </div>
  );
};
