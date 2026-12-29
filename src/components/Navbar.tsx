import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Calculator,
  Scale,
  CloudSun,
  Umbrella,
  Layers,
  LineChart,
  Package,
  TriangleAlert,
  Search,
  ShieldCheck,
  HeartHandshake,
  Mic,
  MicOff,
  User,
  MapPin,
  MessageCircle,
  Leaf,
  Globe,
  Sun,
  Moon,
  Menu,
  X,
  Sparkles,
  Stethoscope,
  ChevronRight,
  Calendar,
  ChevronDown,
  LogOut,
  Settings,
  Coins,
  Home,
  Landmark,
  Coffee,
  BookOpen,
  Flower2,
  Sprout,
  FlaskConical,
  Hammer,
  Recycle,
  Wheat,
  Cpu,
  Newspaper,
  ClipboardList,
  MessageSquare,
  Compass,
  GitCompare,
  Bookmark,
  Droplets,
  Award,
  SearchCheck,
  FileCheck2
} from 'lucide-react';
import { MARKET_PATHS, MARKET_TABS } from '../data/marketMenu.ts';
import { SIM_PATHS, SIM_ROOT, SIM_TABS } from '../data/simulationMenu.ts';
import { PlantCategory, UserProfile, Plant } from '../types/index.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useTheme } from '../context/ThemeContext.tsx';
import { getUsernameFromEmail } from '../services/plantPassportRegistryService.ts';
import { searchPlantsList } from '../utils/searchUtils.ts';
import { getCategoryConfig, getPlantDetailPath, ECOSYSTEM_CATEGORIES, CATEGORY_ZH_LABELS } from '../config/ecosystemRegistry.ts';
import { MONETIZATION_CATEGORIES } from '../data/monetization/categories.ts';
import { overlayZhMonetizationCategory } from '../services/zhContentService.ts';
import { BrandHeart } from './brand/BrandHeart.tsx';
import { CADENCE_META, getCadenceLabel } from '../services/agritechNewsService.ts';
import type { NewsCadence } from '../types/agritechNews.ts';

// Thứ tự danh mục trong menu "Thư viện cây" (hàng 2 header desktop)
// Icon cho 6 chuyên mục Kinh Tế Xanh (khớp trường icon trong categories.ts)
const GREEN_ECONOMY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Sprout,
  FlaskConical,
  Hammer,
  Recycle,
  Wheat,
  Cpu,
};

const LIBRARY_MENU_ORDER: PlantCategory[] = ['herb', 'fruit', 'ornamental', 'endemic', 'multipurpose', 'forest', 'space', 'culinary', 'preservation', 'recycle'];

interface NavbarProps {
  onModeChange?: (mode: PlantCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenClinic?: () => void;
  onOpenWeb3?: () => void;
  onOpenSwapMap?: () => void;
  onOpenContact?: () => void;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  onLogout?: () => void;
  onOpenMyGarden: () => void;
  fontSize?: 'normal' | 'large' | 'xlarge';
  onToggleFontSize?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onModeChange,
  searchQuery,
  onSearchChange,
  currentUser,
  onOpenAuth,
  onLogout,
  onOpenMyGarden,
}) => {
  void onOpenMyGarden;
  const navigate = useNavigate();
  const location = useLocation();
  const { language, setLanguage, toggleLanguage, t, tx, isEn, isZh, zhContentRev: _zhRev } = useLanguage();
  const { toggleTheme, isDark } = useTheme();
  const [isListening, setIsListening] = useState(false);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const userHandle = currentUser?.email
    ? getUsernameFromEmail(currentUser.email)
    : (currentUser?.id ? currentUser.id.replace(/^usr-/, '') : 'tranthanhtung37');

  const [searchIndexPlants, setSearchIndexPlants] = useState<Plant[]>([]);

  // Tải lười (lazy load) danh mục cây chỉ khi người dùng click vào ô tìm kiếm hoặc bắt đầu gõ
  useEffect(() => {
    if ((isSearchFocused || searchQuery.trim().length > 0) && searchIndexPlants.length === 0) {
      import('../data/plants.ts').then((mod) => {
        setSearchIndexPlants(mod.SEED_PLANTS);
      });
    }
  }, [isSearchFocused, searchQuery, searchIndexPlants.length]);

  const quickMatches = useMemo(() => {
    if (!searchQuery.trim() || searchIndexPlants.length === 0) return [];
    return searchPlantsList(searchIndexPlants, searchQuery, 6);
  }, [searchQuery, searchIndexPlants]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node) &&
        mobileSearchRef.current &&
        !mobileSearchRef.current.contains(event.target as Node)
      ) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  // Tìm kiếm bằng giọng nói thật (Web Speech API - SpeechRecognition)
  const handleVoiceSearch = () => {
    // Nếu đang lắng nghe thì click để dừng lại
    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      setIsListening(false);
      setSpeechNotice(null);
      return;
    }

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechNotice(
        tx({ vi: "Trình duyệt hiện tại chưa hỗ trợ Web Speech API. Vui lòng mở trang trên Google Chrome, Edge, Safari hoặc Cốc Cốc để tìm bằng giọng nói.", en: "Voice search requires Web Speech API. Please open in Chrome, Edge, Safari, or CocCoc.", zh: "语音搜索需要 Web Speech API。请在 Chrome、Edge、Safari 或 CocCoc 中打开。" })
      );
      setTimeout(() => setSpeechNotice(null), 5000);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;

      recognition.lang = language === 'vi' ? 'vi-VN' : language === 'zh' ? 'zh-CN' : 'en-US';
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setSpeechNotice(
          tx({ vi: "Đang lắng nghe... Hãy nói tên cây hoặc bệnh lá (ví dụ: \"Húng chanh\", \"Rệp sáp\")", en: "Listening... Speak a plant name (e.g. \"Indian Borage\", \"Tomato\")", zh: "正在聆听... 请说出植物名称（例如“印度琉璃苣”、“番茄”）" })
        );
      };

      recognition.onresult = (event: any) => {
        let interim = '';
        let final = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            final += event.results[i][0].transcript;
          } else {
            interim += event.results[i][0].transcript;
          }
        }
        const text = (final || interim).trim();
        if (text) {
          onSearchChange(text);
          if (location.pathname !== '/') {
            navigate('/');
          }
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
        if (event.error === 'not-allowed' || event.error === 'permission-denied') {
          setSpeechNotice(
            tx({ vi: "Quyền truy cập Micro bị từ chối. Vui lòng bật cấp quyền Micro trên trình duyệt.", en: "Microphone permission denied. Please allow microphone access in your browser.", zh: "麦克风权限被拒绝。请在浏览器中允许访问麦克风。" })
          );
        } else if (event.error === 'no-speech') {
          setSpeechNotice(
            tx({ vi: "Chưa nghe thấy giọng nói. Vui lòng thử nói lại gần micro hơn.", en: "No speech detected. Please speak closer to your microphone.", zh: "未检测到语音。请靠近麦克风说话。" })
          );
        } else {
          setSpeechNotice(
            tx({ vi: "Không thể nhận diện giọng nói lúc này. Vui lòng thử lại.", en: "Could not recognize speech. Please try again or type keywords.", zh: "无法识别语音。请重试或输入关键词。" })
          );
        }
        setTimeout(() => setSpeechNotice(null), 4500);
      };

      recognition.onend = () => {
        setIsListening(false);
        setTimeout(() => {
          setSpeechNotice((prev) => (prev && prev.includes('Đang lắng nghe') ? null : prev));
        }, 1500);
      };

      recognition.start();
    } catch (err: any) {
      console.warn('SpeechRecognition start failed:', err);
      setIsListening(false);
      setSpeechNotice(
        tx({ vi: "Không thể khởi động micro. Vui lòng kiểm tra quyền thiết bị trên trình duyệt.", en: "Failed to access microphone. Please check your browser permissions.", zh: "无法访问麦克风。请检查浏览器权限。" })
      );
      setTimeout(() => setSpeechNotice(null), 4500);
    }
  };

  // Trạng thái active cho menu desktop
  const isPathActive = (path: string) =>
    location.pathname === path || location.pathname.startsWith(path + '/');
  const isLibraryActive =
    isPathActive('/duoc-lieu-trong-diem-2026-2030') ||
    LIBRARY_MENU_ORDER.some((id) => {
      const cat = ECOSYSTEM_CATEGORIES[id];
      return cat ? isPathActive(cat.dedicatedPath) : false;
    });
  const isGreenEconomyActive =
    isPathActive('/kiem-tien-tu-vuon') ||
    MONETIZATION_CATEGORIES.some((cat) => location.pathname === `/${cat.slug}` || location.pathname.startsWith(`/${cat.slug}/`));
  const isAgritechNewsActive =
    isPathActive('/tin-nong-nghiep-cnc') ||
    isPathActive('/tin-agritech') ||
    isPathActive('/tin-tuc-agritech') ||
    isPathActive('/tin-tuc-nong-nghiep-cnc');
  const isSwapActive =
    isPathActive('/trao-doi-cay') ||
    isPathActive('/doi-cay');
  const swapMenuItems = [
    {
      to: '/trao-doi-cay',
      labelVi: 'Bảng Tin & Bản Đồ',
      labelEn: 'Listings & Map',
      labelZh: '信息板与地图',
      descVi: 'Cây đang tặng, đổi, cần tìm theo tỉnh',
      descEn: 'Giveaways, swaps and wanted by province',
      descZh: '按省市查看赠送、交换与求购',
      icon: Compass,
    },
    {
      to: '/trao-doi-cay/khop-cap-doi-cay',
      labelVi: 'Gợi Ý Cho Bạn',
      labelEn: 'Suggestions',
      labelZh: '为您推荐',
      descVi: 'Ghi cây đang tìm, xem ai đang có',
      descEn: 'List a plant, see who has it',
      descZh: '写下想找的植物，看谁有',
      icon: GitCompare,
    },
    {
      to: '/trao-doi-cay/tin-cua-toi',
      labelVi: 'Tin Của Tôi',
      labelEn: 'My Swaps',
      labelZh: '我的交换',
      descVi: 'Quản lý tin đăng, yêu cầu & tin lưu',
      descEn: 'Manage listings, requests & bookmarks',
      descZh: '管理发布、申请与收藏列表',
      icon: Bookmark,
    },
    {
      to: '/trao-doi-cay/cach-ly-dong-goi',
      labelVi: 'Cách Ly & Đóng Gói',
      labelEn: 'Quarantine & Packing',
      labelZh: '隔离与打包',
      descVi: 'Sổ cách ly, cách gói cây, loài xâm hại',
      descEn: 'Quarantine log, packing, invasive plants',
      descZh: '隔离记录、打包方法、入侵植物',
      icon: ShieldCheck,
    },
  ];
  const isWeb3Active =
    isPathActive('/web3-sandbox') ||
    isPathActive('/web3') ||
    isPathActive('/vuon-uom-web3');
  const web3MenuItems = [
    {
      to: '/web3-sandbox/hoc-vien-quiz',
      labelVi: 'Học Viện & Quiz',
      labelEn: 'Academy & Quiz',
      labelZh: '学院与测验',
      descVi: 'Lộ trình 6 bước & Quiz chống lừa đảo (+15 ❤️)',
      descEn: '6-step roadmap & anti-phishing quiz (+15 ❤️)',
      descZh: '6 步路线图与防钓鱼测验（+15 爱心）',
      icon: BookOpen,
    },
    {
      to: '/web3-sandbox/tram-gas-0d',
      labelVi: 'Trạm Gas 0đ',
      labelEn: 'Free Gas Faucets',
      labelZh: '免费 Gas 水龙头',
      descVi: 'Nhận coin Testnet miễn phí trên 5 mạng EVM',
      descEn: 'Claim free testnet gas on 5 EVM chains',
      descZh: '在 5 条 EVM 测试网领取免费 Gas',
      icon: Droplets,
    },
    {
      to: '/web3-sandbox/duc-ho-chieu-nft',
      labelVi: 'Đúc Hộ Chiếu NFT',
      labelEn: 'Mint Passport NFT',
      labelZh: '铸造植物护照',
      descVi: 'Ký EIP-191 0đ hoặc đúc ERC-721 on-chain',
      descEn: 'Gasless EIP-191 or on-chain ERC-721 mint',
      descZh: '免 Gas EIP-191 或链上 ERC-721 铸造',
      icon: Award,
    },
    {
      to: '/web3-sandbox/tra-cuu-sha256',
      labelVi: 'Tra Cứu & SHA-256',
      labelEn: 'Verify & SHA-256',
      labelZh: '验证与 SHA-256',
      descVi: 'Kiểm chứng ảnh & gọi ownerOf không cần ví',
      descEn: 'Hash check & RPC ownerOf without a wallet',
      descZh: '免钱包哈希校验与链上 ownerOf 查询',
      icon: SearchCheck,
    },
    {
      to: '/web3-sandbox/escrow-doi-cay',
      labelVi: 'Escrow Đổi Cây',
      labelEn: 'Swap Escrow Lab',
      labelZh: '交换托管合约',
      descVi: 'Mô phỏng khóa cọc, cách ly 7 ngày & tranh chấp',
      descEn: 'Deposit lock, 7-day quarantine & disputes',
      descZh: '押金锁定、7 天隔离与争议仲裁模拟',
      icon: FileCheck2,
    },
    {
      to: '/web3-sandbox/agri-defi-dao',
      labelVi: 'Agri-DeFi & DAO',
      labelEn: 'Agri-DeFi & DAO',
      labelZh: 'Agri-DeFi 与 DAO',
      descVi: 'Staking hạt giống 12.5%, ReFi Carbon & DAO',
      descEn: '12.5% APY seed staking, ReFi & DAO voting',
      descZh: '12.5% 年化质押、森林碳汇与 DAO 投票',
      icon: Coins,
    },
  ];
  const isClinicActive =
    isPathActive('/bac-si-cay-trong') ||
    isPathActive('/bac-si-cay') ||
    isPathActive('/benh-cay');
  const clinicMenuItems = [
    {
      to: '/bac-si-cay-trong',
      labelVi: 'Khám Cây',
      labelEn: 'Check a Plant',
      labelZh: '植物检查',
      descVi: 'Chọn dấu hiệu bằng hình, biết cách xử lý',
      descEn: 'Pick picture signs, get a plan',
      descZh: '按图选症状，获取处理方法',
      icon: Stethoscope,
    },
    {
      to: '/bac-si-cay-trong/kho-benh-pha-che',
      labelVi: 'Kho Bệnh và Cách Pha',
      labelEn: 'Problem Library and Mixes',
      labelZh: '病害库与配制',
      descVi: 'Tra bệnh, tính lượng pha theo bình xịt',
      descEn: 'Look up problems, size your spray mix',
      descZh: '查询病害，计算喷剂用量',
      icon: BookOpen,
    },
    {
      to: '/bac-si-cay-trong/so-kham-benh',
      labelVi: 'Sổ Khám',
      labelEn: 'Health Log',
      labelZh: '病历',
      descVi: 'Theo dõi từng ngày xử lý',
      descEn: 'Follow the treatment day by day',
      descZh: '逐日跟进处理进度',
      icon: ClipboardList,
    },
    {
      to: '/bac-si-cay-trong/hoi-quan-nha-vuon',
      labelVi: 'Hỏi Cộng Đồng',
      labelEn: 'Ask the Community',
      labelZh: '社区问答',
      descVi: 'Gửi ảnh cây bệnh để được góp ý',
      descEn: 'Post photos and get advice',
      descZh: '发布照片，获取建议',
      icon: MessageSquare,
    },
  ];
  const marketMenuItems = [
    {
      to: MARKET_PATHS.prices,
      icon: LineChart,
      label: MARKET_TABS.prices,
      desc: { vi: 'Cà phê, hồ tiêu, sầu riêng theo từng vùng', en: 'Coffee, black pepper and durian by region', zh: '咖啡、胡椒、榴莲，按产区' },
    },
    {
      to: MARKET_PATHS.world,
      icon: Globe,
      label: MARKET_TABS.world,
      desc: { vi: 'Cà phê, gạo, cao su, ca cao theo tháng', en: 'Coffee, rice, rubber and cocoa by month', zh: '咖啡、大米、橡胶、可可月度价格' },
    },
    {
      to: MARKET_PATHS.fertilizer,
      icon: Package,
      label: MARKET_TABS.fertilizer,
      desc: { vi: 'So giá đại lý báo với mức tham khảo', en: 'Check a dealer quote against reference prices', zh: '将经销商报价与参考价对比' },
    },
    {
      to: MARKET_PATHS.oversupply,
      icon: TriangleAlert,
      label: MARKET_TABS.oversupply,
      desc: { vi: 'Tự kiểm tra rủi ro trước khi xuống giống', en: 'Check your risk before you plant', zh: '种植前自查风险' },
    },
  ];
  const simMenuItems = [
    {
      to: SIM_PATHS.breakeven,
      icon: Calculator,
      label: SIM_TABS.breakeven,
      desc: { vi: 'Bán giá bao nhiêu thì không lỗ', en: 'The price you need to avoid a loss', zh: '卖多少钱才不亏' },
    },
    {
      to: SIM_PATHS.supply,
      icon: Scale,
      label: SIM_TABS.supply,
      desc: { vi: 'Nhiều người cùng trồng thì giá còn bao nhiêu', en: 'What happens to price when everyone plants', zh: '大家都种时价格还剩多少' },
    },
    {
      to: SIM_PATHS.weather,
      icon: CloudSun,
      label: SIM_TABS.weather,
      desc: { vi: 'Hạn, mặn, nắng nóng làm mất bao nhiêu tiền', en: 'What drought, salt and heat could cost you', zh: '干旱、咸潮、高温会损失多少' },
    },
    {
      to: SIM_PATHS.insurance,
      icon: Umbrella,
      label: SIM_TABS.insurance,
      desc: { vi: 'Đóng phí thì năm mất mùa nhận lại bao nhiêu', en: 'What a premium gives back in a bad year', zh: '交了保费，歉收年能拿回多少' },
    },
    {
      to: SIM_PATHS.diversify,
      icon: Layers,
      label: SIM_TABS.diversify,
      desc: { vi: 'Trồng hai cây, bán nhiều đợt thì đỡ rủi ro ra sao', en: 'How two crops and staggered sales cut risk', zh: '两种作物、分批上市如何降低风险' },
    },
  ];
  const navLinkClass = (active: boolean) =>
    `relative h-11 px-1 min-[1100px]:px-1.5 xl:px-2 inline-flex items-center gap-1 text-[11.5px] xl:text-xs 2xl:text-[12.5px] font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white rounded-md after:absolute after:left-1.5 after:right-1.5 xl:after:left-2 xl:after:right-2 after:bottom-0 after:h-[3px] after:rounded-t-full after:transition-colors ${
      active
        ? 'text-white after:bg-herbal-400'
        : 'text-white/85 hover:text-white after:bg-transparent hover:after:bg-white/40'
    }`;
  const navIconClass = 'hidden 2xl:block w-3.5 h-3.5 text-herbal-400 shrink-0';

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-charcoal-900/90 backdrop-blur-md border-b border-forest-100 dark:border-forest-900 transition-colors duration-200">
      {/* Dải tiện ích mobile/tablet (< lg): Ko-fi, VI/EN, tìm kiếm */}
      <div className="lg:hidden bg-forest-900 dark:bg-forest-950">
        <div className="px-3 sm:px-6 py-2 flex items-center gap-1.5 min-[400px]:gap-2">
          <a
            href="https://ko-fi.com/N0X82CP8UB"
            target="_blank"
            rel="noopener noreferrer"
            title={t('nav.buyCoffeeFull')}
            aria-label={t('nav.buyCoffeeFull')}
            className="shrink-0 pl-1 pr-3 py-1 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-[13px] font-semibold flex items-center gap-1.5 whitespace-nowrap transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span className="w-6 h-6 rounded-full bg-terracotta-500 flex items-center justify-center" aria-hidden="true">
              <Coffee className="w-3.5 h-3.5 text-white" />
            </span>
            <span>{t('nav.buyCoffee')}</span>
          </a>

          <div
            role="group"
            aria-label={tx({ vi: 'Ngôn ngữ', en: 'Language', zh: '切换语言' })}
            className="shrink-0 flex items-center p-0.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold"
          >
            {(['vi', 'en', 'zh'] as const).map((lng) => (
              <button
                key={lng}
                type="button"
                onClick={() => setLanguage(lng)}
                aria-pressed={language === lng}
                title={lng === 'vi' ? 'Tiếng Việt' : lng === 'zh' ? '简体中文' : 'English'}
                className={`px-2 py-1 rounded-full flex items-center gap-1 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  language === lng ? 'bg-white text-forest-900' : 'text-white/80 hover:text-white'
                }`}
              >
                {lng === 'en' && <Globe className="hidden min-[440px]:block w-3 h-3" />}
                {lng === 'zh' ? '中文' : lng.toUpperCase()}
              </button>
            ))}
          </div>

        {/* Mobile Search Bar (< md screens) */}
        <div ref={mobileSearchRef} className="flex md:hidden flex-1 min-w-0 flex-col relative">
          <div className="flex flex-1 items-center relative">
            <Search className="w-4 h-4 text-forest-700 dark:text-forest-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setIsSearchFocused(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (location.pathname !== '/' && e.target.value.trim()) {
                  navigate('/');
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  if (e.nativeEvent.isComposing || e.keyCode === 229) {
                    return;
                  }
                  setIsSearchFocused(false);
                  if (location.pathname !== '/') {
                    navigate('/');
                  }
                  setTimeout(() => {
                    const el = document.getElementById('search-results');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }
              }}
              placeholder={tx({ vi: "Tìm kiếm", en: "Search", zh: "搜索" })}
              className={`w-full pl-9 pr-8 py-2 bg-white dark:bg-charcoal-800 border rounded-full text-[13px] text-charcoal-900 dark:text-cream-100 placeholder:text-forest-700/55 dark:placeholder:text-gray-500 focus:outline-none ${
                isListening
                  ? 'border-red-500 ring-2 ring-red-400/50'
                  : 'border-transparent focus:ring-2 focus:ring-herbal-400'
              }`}
            />
            <button
              type="button"
              onClick={handleVoiceSearch}
              title={isListening ? (tx({ vi: "Dừng nghe", en: "Stop listening", zh: "停止聆听" })) : t('common.voiceSearch')}
              className={`absolute right-1.5 p-1 rounded-full transition ${
                isListening
                  ? 'bg-red-500 text-white animate-pulse shadow-md ring-2 ring-red-300'
                  : 'text-forest-700 dark:text-forest-400 hover:bg-forest-50 dark:hover:bg-charcoal-700'
              }`}
            >
              <Mic className="w-3.5 h-3.5" />
            </button>

            {/* Bảng Gợi Ý Tìm Kiếm Nhanh Autocomplete (Mobile) */}
            {isSearchFocused && searchQuery.trim().length >= 1 && (
              <div className="fixed left-3 right-3 top-[52px] bg-white dark:bg-charcoal-900 rounded-2xl shadow-2xl border border-forest-100 dark:border-forest-800 p-2 z-50 overflow-hidden animate-in fade-in slide-in-from-top-1">
                <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-forest-600 dark:text-forest-400 border-b border-forest-50 dark:border-forest-800 flex items-center justify-between">
                  <span>{tx({ vi: "Gợi ý cây trồng phù hợp", en: "Matching Plants", zh: "匹配植物" })}</span>
                  <span className="text-[9px] text-gray-400 font-normal">
                    {quickMatches.length} {tx({ vi: "kết quả", en: "found", zh: "个结果" })}
                  </span>
                </div>

                {quickMatches.length > 0 ? (
                  <div className="py-1 max-h-56 overflow-y-auto divide-y divide-forest-50 dark:divide-forest-900/40">
                    {quickMatches.map((plant: Plant) => (
                      <Link
                        key={plant.id}
                        to={getPlantDetailPath(plant)}
                        onClick={() => {
                          setIsSearchFocused(false);
                        }}
                        className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-forest-50 dark:hover:bg-charcoal-800 transition"
                      >
                        <img
                          src={plant.image_url}
                          alt={plant.common_name}
                          className="w-8 h-8 rounded-lg object-cover bg-forest-100 dark:bg-charcoal-700 shrink-0 border border-forest-200/60 dark:border-forest-700/60"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-forest-900 dark:text-cream-100 truncate">
                            {plant.common_name}
                          </p>
                          <p className="text-[10px] italic text-forest-600 dark:text-forest-400 truncate">
                            {plant.scientific_name}
                          </p>
                        </div>
                        <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 shrink-0 font-medium capitalize">
                          {plant.category === 'fruit'
                            ? (tx({ vi: "Ăn trái", en: "Fruit", zh: "果树" }))
                            : plant.category === 'herb'
                            ? (tx({ vi: "Thảo dược", en: "Herb", zh: "草药" }))
                            : (tx({ vi: "Cây cảnh", en: "Ornamental", zh: "观赏植物" }))}
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="p-3 text-center text-xs text-gray-500 dark:text-gray-400">
                    <p>{isEn ? `No plants found for "${searchQuery}"` : `Không tìm thấy giống cây nào khớp với "${searchQuery}"`}</p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setIsSearchFocused(false);
                    if (location.pathname !== '/') navigate('/');
                    setTimeout(() => {
                      const el = document.getElementById('search-results');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                  className="w-full mt-1 py-1.5 px-2.5 rounded-xl bg-forest-50 hover:bg-forest-100 dark:bg-charcoal-800 dark:hover:bg-charcoal-700 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 flex items-center justify-between transition"
                >
                  <span>{tx({ vi: `Xem toàn bộ kết quả cho "${searchQuery}"`, en: `View all results for "${searchQuery}"`, zh: `查看 "${searchQuery}" 的全部结果` })}</span>
                  <span className="text-xs font-mono">↵</span>
                </button>
              </div>
            )}
          </div>

          {/* Thông báo trạng thái giọng nói (Mobile) */}
          {speechNotice && (
            <div className="mt-1.5 p-2 rounded-xl bg-forest-950/95 dark:bg-charcoal-950/95 text-white text-[11px] shadow-2xl border border-forest-700/80 backdrop-blur-md z-50 flex items-center justify-between gap-2 animate-in fade-in slide-in-from-top-1">
              <div className="flex items-center gap-1.5 min-w-0">
                {isListening ? (
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping shrink-0" />
                ) : (
                  <MicOff className="w-3 h-3 text-amber-400 shrink-0" />
                )}
                <span className="truncate">{speechNotice}</span>
              </div>
              <button
                type="button"
                onClick={() => setSpeechNotice(null)}
                className="text-gray-400 hover:text-white shrink-0 p-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
        </div>
      </div>
      <div className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-4">
          
          {/* Official Brand Logo & About (/about) Home Icon */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              to="/"
              onClick={() => onModeChange?.('herb')}
              className="flex items-center gap-2 cursor-pointer py-1 shrink-0 group/brand"
              title={t('common.siteName') + ' - ' + t('common.tagline')}
            >
              {/* Biểu tượng trái tim đỏ - xanh lấy từ logo yeutrongcay */}
              <span className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-xl bg-white dark:bg-charcoal-800 border border-forest-100 dark:border-forest-800 flex items-center justify-center shadow-[0_1px_2px_rgba(15,46,30,0.06)]">
                <BrandHeart className="w-6 h-6 sm:w-7 sm:h-7" />
              </span>
              <span className="flex flex-col justify-center min-w-0">
                <span className="font-serif font-bold text-[19px] sm:text-xl leading-[1.1] text-forest-900 dark:text-cream-50 whitespace-nowrap group-hover/brand:text-herbal-700 dark:group-hover/brand:text-herbal-400 transition-colors">
                  Yêu Trồng Cây
                </span>
                <span className="text-[11px] leading-tight text-forest-700/70 dark:text-gray-400 whitespace-nowrap">
                  Design your life
                </span>
              </span>
              <span className="sr-only">{t('common.siteName') + ' - ' + t('common.tagline')}</span>
            </Link>

            <Link
              to="/about"
              aria-label={t('nav.aboutFull')}
              title={t('nav.aboutFull')}
              className={`hidden lg:inline-flex px-2 sm:px-2.5 py-1.5 rounded-full transition items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-herbal-500 ${
                location.pathname === '/about'
                  ? 'bg-forest-900 text-white dark:bg-emerald-600'
                  : 'text-forest-700 dark:text-emerald-300 hover:bg-forest-50 dark:hover:bg-charcoal-800'
              }`}
            >
              <Home className="w-4 h-4 shrink-0" />
              <span className="hidden xl:inline">{t('nav.about')}</span>
            </Link>
          </div>

          {/* Desktop Search Bar with Voice & Quick Autocomplete (md+) */}
          <div ref={searchContainerRef} className="hidden md:flex flex-1 max-w-md lg:max-w-xl xl:max-w-2xl items-center relative">
            <Search className="w-4 h-4 text-forest-700 dark:text-forest-400 absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setIsSearchFocused(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (location.pathname !== '/' && e.target.value.trim()) {
                  navigate('/');
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  if (e.nativeEvent.isComposing || e.keyCode === 229) {
                    return;
                  }
                  setIsSearchFocused(false);
                  if (location.pathname !== '/') {
                    navigate('/');
                  }
                  setTimeout(() => {
                    const el = document.getElementById('search-results');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }
              }}
              placeholder={t('common.searchPlaceholder')}
              className={`w-full pl-10 pr-10 py-2.5 bg-forest-50/70 hover:bg-forest-50 focus:bg-white dark:bg-charcoal-800 dark:focus:bg-charcoal-800 border rounded-full text-sm text-charcoal-900 dark:text-cream-50 placeholder:text-forest-700/50 dark:placeholder:text-gray-500 focus:outline-none transition ${
                isListening
                  ? 'border-red-500 ring-2 ring-red-400/50'
                  : 'border-transparent dark:border-forest-800 focus:border-herbal-500 focus:ring-4 focus:ring-herbal-500/15'
              }`}
            />
            <button
              type="button"
              onClick={handleVoiceSearch}
              title={isListening ? (tx({ vi: "Dừng nghe", en: "Stop listening", zh: "停止聆听" })) : t('common.voiceSearch')}
              className={`absolute right-2.5 p-1.5 rounded-full transition ${
                isListening
                  ? 'bg-red-500 text-white animate-pulse shadow-md ring-2 ring-red-300'
                  : 'text-forest-700 dark:text-forest-400 hover:bg-forest-50 dark:hover:bg-charcoal-700'
              }`}
            >
              <Mic className="w-4 h-4" />
            </button>

            {/* Thông báo trạng thái giọng nói (Desktop) */}
            {speechNotice && (
              <div className="absolute top-full left-0 right-0 mt-1.5 p-2.5 rounded-xl bg-forest-950/95 dark:bg-charcoal-950/95 text-white text-xs shadow-2xl border border-forest-700/80 backdrop-blur-md z-50 flex items-center justify-between gap-2 animate-in fade-in slide-in-from-top-1">
                <div className="flex items-center gap-2 min-w-0">
                  {isListening ? (
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping shrink-0" />
                  ) : (
                    <MicOff className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  )}
                  <span className="truncate">{speechNotice}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSpeechNotice(null)}
                  className="text-gray-400 hover:text-white shrink-0 p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Bảng Gợi Ý Tìm Kiếm Nhanh Autocomplete (Desktop) */}
            {isSearchFocused && searchQuery.trim().length >= 1 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-charcoal-900 rounded-2xl shadow-2xl border border-forest-100 dark:border-forest-800 p-2 z-50 overflow-hidden animate-in fade-in slide-in-from-top-1">
                <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-forest-600 dark:text-forest-400 border-b border-forest-50 dark:border-forest-800 flex items-center justify-between">
                  <span>{tx({ vi: "Gợi ý giống cây phù hợp", en: "Matching Plants", zh: "匹配植物品种" })}</span>
                  <span className="text-[10px] text-gray-400 font-normal">
                    {quickMatches.length} {tx({ vi: "kết quả", en: "found", zh: "个结果" })}
                  </span>
                </div>

                {quickMatches.length > 0 ? (
                  <div className="py-1 max-h-72 overflow-y-auto divide-y divide-forest-50 dark:divide-forest-900/40">
                    {quickMatches.map((plant: Plant) => (
                      <Link
                        key={plant.id}
                        to={getPlantDetailPath(plant)}
                        onClick={() => {
                          setIsSearchFocused(false);
                        }}
                        className="flex items-center gap-3 p-2 rounded-xl hover:bg-forest-50 dark:hover:bg-charcoal-800 transition group"
                      >
                        <img
                          src={plant.image_url}
                          alt={plant.common_name}
                          className="w-10 h-10 rounded-lg object-cover bg-forest-100 dark:bg-charcoal-700 shrink-0 border border-forest-200/60 dark:border-forest-700/60"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-forest-900 dark:text-cream-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 truncate">
                            {plant.common_name}
                          </p>
                          <p className="text-[11px] italic text-forest-600 dark:text-forest-400 truncate">
                            {plant.scientific_name}
                          </p>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 shrink-0 font-medium capitalize">
                          {(() => {
                            const cfg = getCategoryConfig(plant.category);
                            return isEn ? (cfg.shortLabelEn || cfg.labelEn) : (cfg.shortLabelVi || cfg.labelVi);
                          })()}
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-center text-xs text-gray-500 dark:text-gray-400">
                    <p>{isEn ? `No plants found matching "${searchQuery}"` : `Không tìm thấy giống cây nào khớp với "${searchQuery}"`}</p>
                    <p className="text-[10px] mt-1 text-forest-400">{tx({ vi: "Gợi ý: Thử tìm theo tên như \"ổi\", \"chanh\", \"đinh lăng\", \"tía tô\"", en: "Tip: Try common names like \"oi\", \"chanh\", \"dinh lang\"", zh: "提示：尝试通用名称，如“番石榴”、“柠檬”、“福参”、“紫苏”" })}</p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setIsSearchFocused(false);
                    if (location.pathname !== '/') navigate('/');
                    setTimeout(() => {
                      const el = document.getElementById('search-results');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                  className="w-full mt-1 py-2 px-3 rounded-xl bg-forest-50 hover:bg-forest-100 dark:bg-charcoal-800 dark:hover:bg-charcoal-700 text-xs font-semibold text-emerald-700 dark:text-emerald-300 flex items-center justify-between transition"
                >
                  <span>{tx({ vi: `Xem toàn bộ kết quả cho "${searchQuery}"`, en: `Search all plants for "${searchQuery}"`, zh: `搜索全部匹配 "${searchQuery}" 的植物` })}</span>
                  <span className="text-sm font-mono">↵ Enter</span>
                </button>
              </div>
            )}
          </div>

          {/* Desktop Utilities (lg+ screens): Ko-fi, language, theme, account */}
          <div className="hidden lg:flex items-center gap-1 shrink-0 [&>*]:whitespace-nowrap">

            {/* Mời tôi cà phê (Ko-fi) */}
            <a
              href="https://ko-fi.com/N0X82CP8UB"
              target="_blank"
              rel="noopener noreferrer"
              title={t('nav.buyCoffeeFull')}
              aria-label={t('nav.buyCoffeeFull')}
              className="px-3 py-2 rounded-full text-[13px] font-semibold text-terracotta-600 hover:text-terracotta-700 hover:bg-terracotta-50 dark:text-terracotta-500 dark:hover:bg-white/5 flex items-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-500"
            >
              <Coffee className="w-4 h-4 shrink-0" />
              <span className="hidden xl:inline">{t('nav.buyCoffee')}</span>
            </a>

            {/* Language Switcher: segmented VI | EN | 中文 */}
            <div
              role="group"
              aria-label={tx({ vi: 'Ngôn ngữ', en: 'Language', zh: '切换语言' })}
              className="ml-1 flex items-center p-0.5 rounded-full bg-forest-50 dark:bg-charcoal-800 text-[11px] font-bold tracking-wide"
            >
              {(['vi', 'en', 'zh'] as const).map((lng) => (
                <button
                  key={lng}
                  type="button"
                  onClick={() => setLanguage(lng)}
                  aria-pressed={language === lng}
                  title={lng === 'vi' ? 'Tiếng Việt' : lng === 'zh' ? '简体中文' : 'English'}
                  className={`px-2 py-1 rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-herbal-500 ${
                    language === lng
                      ? 'bg-white dark:bg-forest-700 text-forest-950 dark:text-white shadow-sm'
                      : 'text-forest-700/60 dark:text-gray-400 hover:text-forest-900 dark:hover:text-white'
                  }`}
                >
                  {lng === 'zh' ? '中文' : lng.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Theme Toggle Button (Light / Dark) */}
            <button
              onClick={toggleTheme}
              title={isDark ? (tx({ vi: "Chuyển sang Giao diện Sáng", en: "Switch to Light Mode", zh: "切换到浅色模式" })) : (tx({ vi: "Chuyển sang Giao diện Tối", en: "Switch to Dark Mode", zh: "切换到深色模式" }))}
              aria-label="Toggle dark mode"
              className="p-2 rounded-full text-forest-700 dark:text-amber-400 hover:bg-forest-50 dark:hover:bg-charcoal-800 flex items-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-herbal-500"
            >
              {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>

            <span className="w-px h-6 bg-forest-100 dark:bg-forest-800 mx-1.5" aria-hidden="true" />

            {/* CTA duy nhất của header: Vườn Của Tôi, ngay bên trái nút tài khoản */}
            <Link
              to="/vuon-cua-toi"
              className={`mr-1.5 shrink-0 px-3.5 py-2 rounded-full text-[13px] font-semibold flex items-center gap-1.5 whitespace-nowrap shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-herbal-500 dark:focus-visible:ring-offset-charcoal-900 ${
                isPathActive('/vuon-cua-toi')
                  ? 'bg-forest-900 text-white dark:bg-white dark:text-forest-950'
                  : 'bg-herbal-500 hover:bg-herbal-400 text-forest-950'
              }`}
              title={t('nav.myGardenFull')}
              aria-current={isPathActive('/vuon-cua-toi') ? 'page' : undefined}
            >
              <Leaf className="w-4 h-4 shrink-0" />
              <span>{t('nav.myGarden')}</span>
            </Link>

            {/* User Profile / Login */}
            {currentUser ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="pl-1 pr-2.5 py-1 rounded-full text-[13px] font-semibold text-forest-900 dark:text-cream-100 hover:bg-forest-50 dark:hover:bg-charcoal-800 flex items-center gap-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-herbal-500"
                  title={tx({ vi: "Tài khoản của tôi", en: "My Account", zh: "我的账户" })}
                >
                  <img
                    src={currentUser.avatar_url}
                    alt={currentUser.name}
                    className="w-7 h-7 rounded-full object-cover ring-2 ring-white dark:ring-charcoal-900 shadow-sm"
                  />
                  <span className="hidden xl:inline max-w-[120px] truncate">{currentUser.name}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-forest-700/60" />
                </button>

                {/* Dropdown Menu */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="px-4 py-2.5 border-b border-forest-100 dark:border-forest-800">
                      <p className="font-bold text-xs text-forest-950 dark:text-white truncate">{currentUser.name}</p>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 truncate">{currentUser.email || tx({ vi: 'Thành viên Yêu Trồng Cây', en: 'Yeu Trong Cay Member', zh: 'YeuTrongCay 成员' })}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
                        {currentUser.badge}
                      </span>
                    </div>

                    {/* Mục 1: Trang Cá Nhân */}
                    <Link
                      to={`/${userHandle}`}
                      onClick={() => setIsUserMenuOpen(false)}
                      className="w-full text-left px-4 py-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300 hover:bg-forest-50 dark:hover:bg-charcoal-800 flex items-center justify-between transition group"
                    >
                      <div className="flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>Trang Cá Nhân</span>
                      </div>
                      <span className="text-[10px] font-mono text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                        /{userHandle}
                      </span>
                    </Link>

                    {/* Mục 2: Vườn Của Tôi */}
                    <Link
                      to="/vuon-cua-toi"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="w-full text-left px-4 py-2 text-xs text-forest-800 dark:text-forest-200 hover:bg-forest-50 dark:hover:bg-charcoal-800 flex items-center gap-2 transition"
                    >
                      <Leaf className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{t('nav.myGarden')}</span>
                    </Link>

                    {/* Mục 3: Cài Đặt Firebase / Đổi Nick */}
                    <button
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        onOpenAuth();
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-forest-800 dark:text-forest-200 hover:bg-forest-50 dark:hover:bg-charcoal-800 flex items-center gap-2 transition"
                    >
                      <Settings className="w-3.5 h-3.5 text-amber-500" />
                      <span>Cài Đặt Firebase / Đổi Nick</span>
                    </button>

                    {/* Mục 4: Đăng Xuất */}
                    <button
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        onLogout?.();
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 flex items-center gap-2 border-t border-forest-100 dark:border-forest-800 mt-1 transition"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Đăng Xuất</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="px-4 py-2 rounded-full text-[13px] font-semibold text-forest-900 dark:text-cream-100 hover:bg-forest-50 dark:hover:bg-charcoal-800 flex items-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-herbal-500"
              >
                <User className="w-4 h-4" />
                <span>{t('nav.login')}</span>
              </button>
            )}
          </div>

          {/* Mobile & Tablet Compact Action Area (< lg screens) */}
          <div className="flex lg:hidden items-center gap-2">
            
            {/* Quick Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              title={isDark ? 'Light' : 'Dark'}
              aria-label="Toggle dark mode"
              className="w-10 h-10 rounded-xl border border-forest-100 dark:border-forest-800 bg-white dark:bg-charcoal-800 flex items-center justify-center text-forest-700 dark:text-amber-400 hover:bg-forest-50 dark:hover:bg-charcoal-700 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-herbal-500"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-forest-700" />
              )}
            </button>

            {/* User Icon on Mobile */}
            {currentUser ? (
              <Link
                to={`/${userHandle}`}
                className="w-10 h-10 p-0.5 rounded-xl border border-forest-100 dark:border-forest-800 bg-white dark:bg-charcoal-800 flex items-center justify-center hover:bg-forest-50 transition overflow-hidden"
                title="Hồ sơ cá nhân & NFT Gallery của tôi"
              >
                <img
                  src={currentUser.avatar_url}
                  alt={currentUser.name}
                  className="w-full h-full rounded-[9px] object-cover"
                />
              </Link>
            ) : (
              <button
                onClick={onOpenAuth}
                className="w-10 h-10 rounded-xl border border-forest-100 dark:border-forest-800 bg-white dark:bg-charcoal-800 flex items-center justify-center text-forest-800 dark:text-cream-100 hover:bg-forest-50 dark:hover:bg-charcoal-700"
                title={t('nav.login')}
                aria-label={t('nav.login')}
              >
                <User className="w-4 h-4" />
              </button>
            )}

            {/* Dropdown Menu Toggle Button (Hamburger / Dropdown) */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle dropdown menu"
              aria-expanded={isMenuOpen}
              className={`w-10 h-10 rounded-xl border flex items-center justify-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-herbal-500 ${
                isMenuOpen
                  ? 'bg-forest-900 border-forest-900 text-white dark:bg-emerald-600 dark:border-emerald-600'
                  : 'bg-white dark:bg-charcoal-800 border-forest-100 dark:border-forest-800 text-forest-900 dark:text-cream-100 hover:bg-forest-50 dark:hover:bg-charcoal-700'
              }`}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>


        {/* Backdrop Overlay when mobile menu is open */}
        {isMenuOpen && (
          <div
            className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-xs transition-opacity"
            onClick={() => setIsMenuOpen(false)}
          />
        )}

        {/* Responsive Mobile / Tablet Dropdown Menu Container */}
        {isMenuOpen && (
          <div
            ref={menuRef}
            className="lg:hidden absolute top-full left-3 right-3 sm:left-6 sm:right-6 mt-2 bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-200 dark:border-forest-800 shadow-2xl p-4 sm:p-5 space-y-3.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150 max-h-[85vh] overflow-y-auto overscroll-contain"
          >
            {/* Header: Title & Close Button */}
            <div className="flex items-center justify-between pb-2.5 border-b border-forest-100 dark:border-forest-800 text-xs font-bold text-forest-900 dark:text-cream-100">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{tx({ vi: "Menu Chức Năng Yêu Trồng Cây", en: "Features Menu", zh: "YeuTrongCay 功能菜单" })}</span>
              </span>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="w-7 h-7 rounded-full flex items-center justify-center bg-forest-50 dark:bg-charcoal-800 text-forest-600 dark:text-forest-400 hover:text-forest-900 dark:hover:text-cream-100 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Profile Card / Login Banner (Đồng bộ màu sắc nhã nhặn) */}
            {currentUser ? (
              <div className="p-3.5 bg-forest-50/70 dark:bg-charcoal-800/80 rounded-2xl border border-forest-100 dark:border-forest-700/80 space-y-2.5">
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={currentUser.avatar_url}
                      alt={currentUser.name}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-forest-200 dark:ring-forest-700 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-bold text-xs text-forest-950 dark:text-cream-50 truncate">
                        {currentUser.name}
                      </p>
                      <p className="text-[10px] text-forest-600 dark:text-forest-400 truncate">
                        {currentUser.email || tx({ vi: 'Thành viên Yêu Trồng Cây', en: 'Yeu Trong Cay Member', zh: 'YeuTrongCay 成员' })}
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white dark:bg-charcoal-700 text-forest-800 dark:text-cream-100 border border-forest-200 dark:border-forest-600 shrink-0">
                    {currentUser.badge}
                  </span>
                </div>

                {/* 2 Nút hành động tài khoản chia đều 50/50 */}
                <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-forest-200/50 dark:border-forest-700/50">
                  <Link
                    to={`/${userHandle}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="px-3 py-2 rounded-xl bg-forest-900 hover:bg-forest-950 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs transition"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-herbal-400 dark:text-white shrink-0" />
                    <span className="truncate">Trang Cá Nhân</span>
                  </Link>

                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      onLogout?.();
                    }}
                    className="px-3 py-2 rounded-xl bg-white dark:bg-charcoal-900 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 text-xs font-semibold flex items-center justify-center gap-1.5 border border-forest-200 dark:border-forest-700 transition"
                  >
                    <LogOut className="w-3.5 h-3.5 shrink-0" />
                    <span>Đăng Xuất</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-3.5 bg-forest-50/70 dark:bg-charcoal-800/80 rounded-2xl border border-forest-100 dark:border-forest-700/80 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-bold text-xs text-forest-950 dark:text-cream-50 truncate">
                    {tx({ vi: "Cộng Đồng Yêu Trồng Cây", en: "Urban Garden Community", zh: "YeuTrongCay 社区" })}
                  </p>
                  <p className="text-[11px] text-forest-600 dark:text-forest-400 truncate">
                    {tx({ vi: "Đăng nhập để theo dõi vườn & bộ sưu tập", en: "Log in to manage garden & NFT Passports", zh: "登录以管理花园和植物护照" })}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenAuth();
                  }}
                  className="px-4 py-2 rounded-xl bg-forest-900 hover:bg-forest-950 dark:bg-emerald-600 text-white text-xs font-bold shadow-xs shrink-0"
                >
                  {t('nav.login')}
                </button>
              </div>
            )}

            {/* Menu Links List (6 Feature Cards - Tông màu đồng nhất, sang trọng) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              
              {/* Vườn Số Cá Nhân */}
              <Link
                to="/vuon-cua-toi"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="p-3 rounded-2xl bg-forest-50/60 hover:bg-forest-100/80 dark:bg-charcoal-800/80 dark:hover:bg-charcoal-700 border border-forest-100 dark:border-forest-700/60 flex items-center justify-between transition group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-forest-900 text-white dark:bg-emerald-600 flex items-center justify-center shrink-0 shadow-2xs">
                    <Leaf className="w-4 h-4 text-herbal-400 dark:text-white" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-forest-950 dark:text-cream-50 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 truncate">
                        {t('nav.myGardenFull')}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-white dark:bg-charcoal-700 text-forest-800 dark:text-cream-100 border border-forest-200 dark:border-forest-600 shrink-0">MS4</span>
                    </div>
                    <p className="text-[11px] text-forest-600 dark:text-forest-400 truncate">
                      {tx({ vi: "Quản lý chậu, lịch tưới & nhật ký trước/sau", en: "Pots, care tasks & growth comparison", zh: "花盆管理、护理任务与生长对比" })}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-forest-400 group-hover:text-forest-900 dark:group-hover:text-cream-100 shrink-0 ml-2" />
              </Link>

              {/* Bác Sĩ Cây Trồng AI */}
              <div className="rounded-2xl bg-forest-50/60 dark:bg-charcoal-800/80 border border-forest-100 dark:border-forest-700/60 overflow-hidden">
                <Link
                  to="/bac-si-cay-trong"
                  onClick={() => setIsMenuOpen(false)}
                  className="p-3 hover:bg-forest-100/80 dark:hover:bg-charcoal-700 flex items-center justify-between transition group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                      <HeartHandshake className="w-4 h-4 text-white" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-forest-950 dark:text-cream-50 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 truncate">
                          {t('nav.clinicFull')}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-white dark:bg-charcoal-700 text-forest-800 dark:text-cream-100 border border-forest-200 dark:border-forest-600 shrink-0">AI 3s</span>
                      </div>
                      <p className="text-[11px] text-forest-600 dark:text-forest-400 truncate">
                        {tx({ vi: "Chẩn đoán ảnh bệnh & phác đồ hữu cơ H15", en: "Instant vision diagnosis & organic recipes", zh: "即时视觉诊断与有机配方" })}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-forest-400 group-hover:text-forest-900 dark:group-hover:text-cream-100 shrink-0 ml-2" />
                </Link>
                <div className="grid grid-cols-2 gap-1.5 px-3 pb-3 pt-1 border-t border-forest-100/80 dark:border-forest-700/50">
                  {clinicMenuItems.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setIsMenuOpen(false)}
                        className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-700 text-[11px] font-semibold text-forest-900 dark:text-cream-100 hover:border-herbal-500 flex items-center gap-1.5 truncate"
                      >
                        <IconComp className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400 shrink-0" />
                        <span className="truncate">{isZh ? item.labelZh : isEn ? item.labelEn : item.labelVi}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Danh Mục 100 Cây Dược Liệu Trọng Điểm 2026-2030 (QĐ 4009/QĐ-BYT) */}
              <Link
                to="/duoc-lieu-trong-diem-2026-2030"
                onClick={() => setIsMenuOpen(false)}
                className="p-3 rounded-2xl bg-emerald-50/80 hover:bg-emerald-100/80 dark:bg-emerald-950/40 dark:hover:bg-emerald-900/50 border border-emerald-200/80 dark:border-emerald-800/60 flex items-center justify-between transition group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <FileCheck2 className="w-4 h-4 text-white" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-forest-950 dark:text-cream-50 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 truncate">
                        {tx({
                          vi: 'Dược Liệu Trọng Điểm 2026–2030',
                          en: 'Priority Medicinal Plants 2026–2030',
                          zh: '2026–2030年重点药用植物',
                        })}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-white dark:bg-charcoal-700 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-700 shrink-0">
                        100
                      </span>
                    </div>
                    <p className="text-[11px] text-forest-600 dark:text-forest-400 truncate">
                      {tx({
                        vi: 'Danh mục 100 cây dược liệu giá trị y tế & kinh tế cao (QĐ 4009/QĐ-BYT)',
                        en: '100 high-value medicinal & economic plants (Decision 4009/QD-BYT)',
                        zh: '越南卫生部第4009/QD-BYT号决定100种重点药材名录',
                      })}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-forest-400 group-hover:text-forest-900 dark:group-hover:text-cream-100 shrink-0 ml-2" />
              </Link>

              {/* Bất Động Sản Đa Dụng */}
              <Link
                to="/bds-da-dung"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="p-3 rounded-2xl bg-forest-50/60 hover:bg-forest-100/80 dark:bg-charcoal-800/80 dark:hover:bg-charcoal-700 border border-forest-100 dark:border-forest-700/60 flex items-center justify-between transition group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Landmark className="w-4 h-4 text-white" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-forest-950 dark:text-cream-50 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 truncate">
                        {t('nav.multiUseEstate')}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-white dark:bg-charcoal-700 text-forest-800 dark:text-cream-100 border border-forest-200 dark:border-forest-600 shrink-0">Chuyên sâu</span>
                    </div>
                    <p className="text-[11px] text-forest-600 dark:text-forest-400 truncate">
                      {tx({ vi: "Pháp lý Điều 218, farmstay sinh thái & dòng tiền", en: "Multi-purpose land law, eco-farmstay & ROI models", zh: "多用途土地法、生态农庄与投资回报模型" })}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-forest-400 group-hover:text-forest-900 dark:group-hover:text-cream-100 shrink-0 ml-2" />
              </Link>

              {/* Lịch Nông Vụ Đô Thị 3 Miền (H4) */}
              <Link
                to="/lich-nong-vu"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="p-3 rounded-2xl bg-forest-50/60 hover:bg-forest-100/80 dark:bg-charcoal-800/80 dark:hover:bg-charcoal-700 border border-forest-100 dark:border-forest-700/60 flex items-center justify-between transition group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Calendar className="w-4 h-4 text-white" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-forest-950 dark:text-cream-50 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 truncate">
                        {tx({ vi: "Lịch Nông Vụ 3 Miền", en: "Seasonal Calendar", zh: "农事历 3 区域" })}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-white dark:bg-charcoal-700 text-forest-800 dark:text-cream-100 border border-forest-200 dark:border-forest-600 shrink-0">12 Tháng</span>
                    </div>
                    <p className="text-[11px] text-forest-600 dark:text-forest-400 truncate">
                      {tx({ vi: "Thời khóa biểu gieo trồng, tưới nước & phòng sâu bệnh", en: "Monthly sowing schedule, weather & pest alerts", zh: "每月播种排班、天气与病虫害预警" })}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-forest-400 group-hover:text-forest-900 dark:group-hover:text-cream-100 shrink-0 ml-2" />
              </Link>

              {/* Thị Trường và Mô Phỏng */}
              {[...marketMenuItems, ...simMenuItems].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsMenuOpen(false)}
                  className="p-3 rounded-2xl bg-forest-50/60 hover:bg-forest-100/80 dark:bg-charcoal-800/80 dark:hover:bg-white/10 border border-forest-100 dark:border-white/10 flex items-center justify-between transition group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-forest-700 text-white flex items-center justify-center shrink-0 shadow-2xs">
                      <item.icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-bold text-forest-950 dark:text-cream-50 truncate">{tx(item.label)}</span>
                      <p className="text-[11px] text-gray-600 dark:text-gray-400 truncate">{tx(item.desc)}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-forest-500 shrink-0 ml-2" />
                </Link>
              ))}

              {/* Kinh Tế Xanh - Kiếm Tiền Từ Vườn */}
              <Link
                to="/kiem-tien-tu-vuon"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="p-3 rounded-2xl bg-forest-50/60 hover:bg-forest-100/80 dark:bg-charcoal-800/80 dark:hover:bg-charcoal-700 border border-forest-100 dark:border-forest-700/60 flex items-center justify-between transition group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Coins className="w-4 h-4 text-white" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-forest-950 dark:text-cream-50 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 truncate">
                        {t('nav.monetization')}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-white dark:bg-charcoal-700 text-forest-800 dark:text-cream-100 border border-forest-200 dark:border-forest-600 shrink-0">Thu nhập</span>
                    </div>
                    <p className="text-[11px] text-forest-600 dark:text-forest-400 truncate">
                      {tx({ vi: "Mô hình kinh tế vườn, nhân giống & tạo thu nhập", en: "Garden monetization, propagation ROI & urban business models", zh: "花园商业化、繁殖 ROI 与都市商业模式" })}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-forest-400 group-hover:text-forest-900 dark:group-hover:text-cream-100 shrink-0 ml-2" />
              </Link>

              {/* Sàn Agritech & Nông Nghiệp CNC */}
              <Link
                to="/san-agritech"
                onClick={() => setIsMenuOpen(false)}
                className="p-3 rounded-2xl bg-forest-50/60 hover:bg-forest-100/80 dark:bg-charcoal-800/80 dark:hover:bg-charcoal-700 border border-forest-100 dark:border-forest-700/60 flex items-center justify-between transition group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Cpu className="w-4 h-4 text-white" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-forest-950 dark:text-cream-50 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 truncate">
                        {t('nav.agritech')}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-white dark:bg-charcoal-700 text-forest-800 dark:text-cream-100 border border-forest-200 dark:border-forest-600 shrink-0">1000</span>
                    </div>
                    <p className="text-[11px] text-forest-600 dark:text-forest-400 truncate">
                      {tx({ vi: "Danh bạ công ty Agritech & nông nghiệp CNC Việt Nam", en: "Vietnam Agritech & high-tech farm directory", zh: "Agritech 目录与高新农业名录" })}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-forest-400 group-hover:text-forest-900 dark:group-hover:text-cream-100 shrink-0 ml-2" />
              </Link>

              {/* Tin Nông Nghiệp Công Nghệ Cao */}
              <Link
                to="/tin-nong-nghiep-cnc"
                onClick={() => setIsMenuOpen(false)}
                className="p-3 rounded-2xl bg-forest-50/60 hover:bg-forest-100/80 dark:bg-charcoal-800/80 dark:hover:bg-charcoal-700 border border-forest-100 dark:border-forest-700/60 flex items-center justify-between transition group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Newspaper className="w-4 h-4 text-white" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-forest-950 dark:text-cream-50 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 truncate">
                        {t('nav.agritechNews')}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-white dark:bg-charcoal-700 text-forest-800 dark:text-cream-100 border border-forest-200 dark:border-forest-600 shrink-0">
                        {tx({ vi: "4 Kỳ", en: "4 Cadences", zh: "4 周期" })}
                      </span>
                    </div>
                    <p className="text-[11px] text-forest-600 dark:text-forest-400 truncate">
                      {tx({ vi: "Bản tin Agritech Ngày, Tuần, Tháng, Năm kèm biểu đồ", en: "Daily, weekly, monthly & annual Agritech news", zh: "每日、每周、每月与每年 Agritech 资讯及图表" })}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-forest-400 group-hover:text-forest-900 dark:group-hover:text-cream-100 shrink-0 ml-2" />
              </Link>

              {/* Trạm Đổi Cây & Hạt Giống (4 mục riêng) */}
              <div className="rounded-2xl bg-forest-50/60 dark:bg-charcoal-800/80 border border-forest-100 dark:border-forest-700/60 overflow-hidden">
                <Link
                  to="/trao-doi-cay"
                  onClick={() => setIsMenuOpen(false)}
                  className="p-3 hover:bg-forest-100/80 dark:hover:bg-charcoal-700 flex items-center justify-between transition group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-forest-950 dark:text-cream-50 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 truncate">
                          {t('nav.swapFull')}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-white dark:bg-charcoal-700 text-forest-800 dark:text-cream-100 border border-forest-200 dark:border-forest-600 shrink-0">
                          {tx({ vi: 'Bản đồ', en: 'Map', zh: '地图' })}
                        </span>
                      </div>
                      <p className="text-[11px] text-forest-600 dark:text-forest-400 truncate">
                        {tx({ vi: "Tặng, đổi cành giâm và hạt giống", en: "Give away and swap cuttings and seeds", zh: "赠送和交换插条与种子" })}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-forest-400 group-hover:text-forest-900 dark:group-hover:text-cream-100 shrink-0 ml-2" />
                </Link>
                <div className="grid grid-cols-2 gap-1.5 px-3 pb-3 pt-1 border-t border-forest-100/80 dark:border-forest-700/50">
                  {swapMenuItems.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setIsMenuOpen(false)}
                        className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-700 text-[11px] font-semibold text-forest-900 dark:text-cream-100 hover:border-herbal-500 flex items-center gap-1.5 truncate"
                      >
                        <IconComp className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400 shrink-0" />
                        <span className="truncate">{isZh ? item.labelZh : isEn ? item.labelEn : item.labelVi}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Liên Hệ & Trạm Bảo Tồn */}
              <Link
                to="/lien-he"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="p-3 rounded-2xl bg-forest-50/60 hover:bg-forest-100/80 dark:bg-charcoal-800/80 dark:hover:bg-charcoal-700 border border-forest-100 dark:border-forest-700/60 flex items-center justify-between transition group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-forest-700 text-white dark:bg-forest-600 flex items-center justify-center shrink-0 shadow-2xs">
                    <MessageCircle className="w-4 h-4 text-white" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-bold text-forest-950 dark:text-cream-50 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 block truncate">
                      {t('nav.contactFull')}
                    </span>
                    <p className="text-[11px] text-forest-600 dark:text-forest-400 truncate">
                      {tx({ vi: "Liên hệ ban biên tập & trạm bảo tồn cây", en: "Send inquiries to editorial & conservationists", zh: "向编辑部与保护区发送咨询" })}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-forest-400 group-hover:text-forest-900 dark:group-hover:text-cream-100 shrink-0 ml-2" />
              </Link>

              {/* Web3 Sandbox / Hộ Chiếu Cây */}
              <div className="rounded-2xl bg-forest-50/60 dark:bg-charcoal-800/80 border border-forest-100 dark:border-forest-700/60 overflow-hidden">
                <Link
                  to="/web3-sandbox"
                  onClick={() => setIsMenuOpen(false)}
                  className="p-3 hover:bg-forest-100/80 dark:hover:bg-charcoal-700 flex items-center justify-between transition group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-terracotta-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                      <ShieldCheck className="w-4 h-4 text-white" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-bold text-forest-950 dark:text-cream-50 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 block truncate">
                        {t('nav.web3Full')}
                      </span>
                      <p className="text-[11px] text-forest-600 dark:text-forest-400 truncate">
                        {tx({ vi: "Hộ chiếu số & bảo tồn cây bản địa", en: "Digital passport & heritage plant certificate", zh: "植物护照与濒危植物证书" })}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-forest-400 group-hover:text-forest-900 dark:group-hover:text-cream-100 shrink-0 ml-2" />
                </Link>
                <div className="grid grid-cols-2 gap-1.5 px-3 pb-3 pt-1 border-t border-forest-100/80 dark:border-forest-700/50">
                  {web3MenuItems.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setIsMenuOpen(false)}
                        className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-700 text-[11px] font-semibold text-forest-900 dark:text-cream-100 hover:border-herbal-500 flex items-center gap-1.5 truncate"
                      >
                        <IconComp className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400 shrink-0" />
                        <span className="truncate">{isZh ? item.labelZh : isEn ? item.labelEn : item.labelVi}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
              {/* Giới Thiệu Nền Tảng (/about) */}
              <Link
                to="/about"
                onClick={() => setIsMenuOpen(false)}
                className="p-3 rounded-2xl bg-forest-50/60 hover:bg-forest-100/80 dark:bg-charcoal-800/80 dark:hover:bg-charcoal-700 border border-forest-100 dark:border-forest-700/60 flex items-center justify-between transition group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Home className="w-4 h-4 text-white" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-bold text-forest-950 dark:text-cream-50 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 block truncate">
                      {t('nav.aboutFull')}
                    </span>
                    <p className="text-[11px] text-forest-600 dark:text-forest-400 truncate">
                      {tx({ vi: "Sứ mệnh, 7 chuyên mục & kiến trúc nền tảng", en: "Mission, 7 domains & platform architecture", zh: "使命、7 个领域与平台架构" })}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-forest-400 group-hover:text-forest-900 dark:group-hover:text-cream-100 shrink-0 ml-2" />
              </Link>
            </div>
            <div className="pt-2 border-t border-forest-100 dark:border-forest-800 grid grid-cols-2 gap-2">
              <button
                onClick={toggleLanguage}
                className="w-full px-3 py-2 rounded-xl bg-forest-50/70 dark:bg-charcoal-800 hover:bg-forest-100 dark:hover:bg-charcoal-700 text-forest-900 dark:text-cream-100 text-xs font-semibold flex items-center justify-center gap-1.5 border border-forest-200/70 dark:border-forest-700 transition"
              >
                <Globe className="w-3.5 h-3.5 text-forest-700 dark:text-forest-300 shrink-0" />
                <span>{language === 'vi' ? 'Tiếng Việt' : language === 'zh' ? '简体中文' : 'English'}</span>
              </button>

              <button
                onClick={toggleTheme}
                className="w-full px-3 py-2 rounded-xl bg-forest-50/70 dark:bg-charcoal-800 hover:bg-forest-100 dark:hover:bg-charcoal-700 text-forest-900 dark:text-cream-100 text-xs font-semibold flex items-center justify-center gap-1.5 border border-forest-200/70 dark:border-forest-700 transition"
              >
                {isDark ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{tx({ vi: "Giao diện Sáng", en: "Light Mode", zh: "浅色模式" })}</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-forest-700 dark:text-forest-300 shrink-0" />
                    <span>{tx({ vi: "Giao diện Tối", en: "Dark Mode", zh: "深色模式" })}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

      </div>
      {/* Hàng 2: dải điều hướng xanh rừng toàn chiều rộng (lg+) */}
      <div className="hidden lg:block bg-forest-900 dark:bg-forest-950 border-t border-forest-950/40">
        <div className="max-w-[1560px] mx-auto px-3 xl:px-4 2xl:px-5">
          {/* Desktop Navigation Row (lg+ screens): hàng 2 của header */}
          <nav
            aria-label={tx({ vi: 'Điều hướng chính', en: 'Main navigation', zh: '主导航' })}
            className="relative flex items-center justify-between gap-0.5 xl:gap-1 h-11"
          >
            {/* Nhóm 1: tra cứu nội dung */}
            <div className="relative group">
              <button
                type="button"
                aria-haspopup="true"
                className={navLinkClass(isLibraryActive)}
              >
                <BookOpen className={navIconClass} />
                <span>{tx({ vi: 'Thư Viện Cây', en: 'Plant Library', zh: '植物库' })}</span>
                <ChevronDown className="w-3 h-3 shrink-0 opacity-60 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
              </button>
              <div className="absolute left-0 top-full pt-1 z-50 invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition duration-150 motion-reduce:transition-none">
                <div className="w-[600px] p-2 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 shadow-[0_16px_40px_-12px_rgba(15,46,30,0.25)]">
                  <div className="grid grid-cols-2 gap-0.5">
                    {LIBRARY_MENU_ORDER.map((id) => {
                      const cat = ECOSYSTEM_CATEGORIES[id];
                      if (!cat) return null;
                      const active = isPathActive(cat.dedicatedPath);
                      const zhCat = CATEGORY_ZH_LABELS[id];
                      return (
                        <Link
                          key={id}
                          to={cat.dedicatedPath}
                          className={`p-2.5 rounded-xl flex items-start gap-3 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-herbal-500 ${
                            active ? 'bg-forest-50 dark:bg-charcoal-800' : 'hover:bg-forest-50 dark:hover:bg-charcoal-800'
                          }`}
                        >
                          <span className="w-9 h-9 shrink-0 rounded-lg bg-forest-50 dark:bg-charcoal-800 flex items-center justify-center text-lg leading-none" aria-hidden="true">{cat.icon}</span>
                          <span className="min-w-0">
                            <span className="block text-[13px] font-semibold text-forest-950 dark:text-cream-50">{isZh ? zhCat.label : isEn ? cat.labelEn : cat.labelVi}</span>
                            <span className="block text-xs text-forest-700/70 dark:text-gray-400 truncate">{isZh ? zhCat.summary : isEn ? cat.summaryEn : cat.summaryVi}</span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="mt-1.5 pt-1.5 border-t border-forest-100 dark:border-forest-800">
                    <Link
                      to="/duoc-lieu-trong-diem-2026-2030"
                      className={`p-2.5 rounded-xl flex items-center justify-between gap-3 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-herbal-500 ${
                        isPathActive('/duoc-lieu-trong-diem-2026-2030')
                          ? 'bg-emerald-50 dark:bg-emerald-950/50'
                          : 'bg-forest-50/60 hover:bg-emerald-50 dark:bg-charcoal-800/70 dark:hover:bg-charcoal-800'
                      }`}
                    >
                      <span className="flex items-start gap-3 min-w-0">
                        <span className="w-9 h-9 shrink-0 rounded-lg bg-emerald-700 text-white flex items-center justify-center" aria-hidden="true">
                          <FileCheck2 className="w-4 h-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="flex items-center gap-1.5 text-[13px] font-bold text-forest-950 dark:text-cream-50">
                            <span className="truncate">
                              {tx({
                                vi: 'Danh Mục 100 Cây Dược Liệu Trọng Điểm 2026–2030',
                                en: '100 Priority Medicinal Plants 2026–2030',
                                zh: '2026–2030年100种重点药用植物名录',
                              })}
                            </span>
                            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-900/80 text-emerald-800 dark:text-emerald-200 shrink-0">
                              QĐ 4009
                            </span>
                          </span>
                          <span className="block text-xs text-forest-700/75 dark:text-gray-400 truncate">
                            {tx({
                              vi: 'Cây dược liệu có giá trị y tế & kinh tế cao theo Quyết định 4009/QĐ-BYT (Bộ Y tế)',
                              en: 'High-value medicinal & economic plants under MoH Decision 4009/QD-BYT',
                              zh: '越南卫生部第4009/QD-BYT号决定高医疗与经济价值药用植物',
                            })}
                          </span>
                        </span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-forest-400 shrink-0" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link to="/dac-huu-viet-nam" className={navLinkClass(isPathActive('/dac-huu-viet-nam'))} title={tx({ vi: 'Hồ sơ thực vật đặc hữu Việt Nam', en: 'Vietnamese endemic plant profiles', zh: '越南特有植物档案' })}>
              <Flower2 className={navIconClass} />
              <span>{tx({ vi: 'Đặc Hữu VN', en: 'VN Endemics', zh: '越南特有' })}</span>
            </Link>

            <Link to="/lich-nong-vu" className={navLinkClass(isPathActive('/lich-nong-vu'))} title={tx({ vi: 'Lịch nông vụ đô thị 3 miền', en: 'Urban planting calendar for 3 regions', zh: '越南三地区都市农事历' })}>
              <Calendar className={navIconClass} />
              <span>{tx({ vi: 'Lịch Nông Vụ', en: 'Planting Calendar', zh: '农事历' })}</span>
            </Link>

            <span className="hidden xl:block w-px h-5 bg-white/20 mx-0.5 shrink-0" aria-hidden="true" />

            {/* Nhóm 2: công cụ & cộng đồng */}
            {/* Đổi Cây: dropdown 4 mục riêng */}
            <div className="relative group">
              <Link
                to="/trao-doi-cay"
                aria-haspopup="true"
                className={navLinkClass(isSwapActive)}
                title={t('nav.swapFull')}
              >
                <MapPin className={navIconClass} />
                <span>{t('nav.swap')}</span>
                <ChevronDown className="hidden min-[1152px]:block w-3 h-3 shrink-0 opacity-70 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
              </Link>
              <div className="absolute left-0 top-full pt-1 z-50 invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition duration-150 motion-reduce:transition-none">
                <div className="w-72 p-2 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 shadow-[0_16px_40px_-12px_rgba(15,46,30,0.25)] space-y-1">
                  {swapMenuItems.map((item) => {
                    const IconComp = item.icon;
                    const itemActive =
                      location.pathname === item.to ||
                      (item.to === '/trao-doi-cay' &&
                        location.pathname === '/trao-doi-cay/kham-pha-ban-do');
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`flex items-start gap-2.5 p-2.5 rounded-xl transition-colors ${
                          itemActive
                            ? 'bg-herbal-50 dark:bg-emerald-950/60 text-herbal-700 dark:text-herbal-300'
                            : 'hover:bg-forest-50 dark:hover:bg-charcoal-800 text-forest-950 dark:text-cream-100'
                        }`}
                      >
                        <IconComp className="w-4 h-4 text-herbal-600 dark:text-herbal-400 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-xs font-bold">
                            {isZh ? item.labelZh : isEn ? item.labelEn : item.labelVi}
                          </div>
                          <div className="text-[11px] text-forest-600 dark:text-slate-400">
                            {isZh ? item.descZh : isEn ? item.descEn : item.descVi}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bác Sĩ Cây: dropdown 4 mục riêng */}
            <div className="relative group">
              <Link
                to="/bac-si-cay-trong"
                aria-haspopup="true"
                className={navLinkClass(isClinicActive)}
                title={t('nav.clinicFull')}
              >
                <HeartHandshake className={navIconClass} />
                <span className="min-[1600px]:hidden">{t('nav.clinicShort')}</span>
                <span className="hidden min-[1600px]:inline">{t('nav.clinic')}</span>
                <ChevronDown className="hidden min-[1152px]:block w-3 h-3 shrink-0 opacity-70 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
              </Link>
              <div className="absolute left-0 top-full pt-1 z-50 invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition duration-150 motion-reduce:transition-none">
                <div className="w-72 p-2 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 shadow-[0_16px_40px_-12px_rgba(15,46,30,0.25)] space-y-1">
                  {clinicMenuItems.map((item) => {
                    const IconComp = item.icon;
                    const itemActive =
                      location.pathname === item.to ||
                      (item.to === '/bac-si-cay-trong' &&
                        location.pathname === '/bac-si-cay-trong/phong-kham-ai');
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`flex items-start gap-2.5 p-2.5 rounded-xl transition-colors ${
                          itemActive
                            ? 'bg-herbal-50 dark:bg-emerald-950/60 text-herbal-700 dark:text-herbal-300'
                            : 'hover:bg-forest-50 dark:hover:bg-charcoal-800 text-forest-950 dark:text-cream-100'
                        }`}
                      >
                        <IconComp className="w-4 h-4 text-herbal-600 dark:text-herbal-400 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-xs font-bold">
                            {isZh ? item.labelZh : isEn ? item.labelEn : item.labelVi}
                          </div>
                          <div className="text-[11px] text-forest-600 dark:text-slate-400">
                            {isZh ? item.descZh : isEn ? item.descEn : item.descVi}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            <Link to="/bds-da-dung" className={navLinkClass(isPathActive('/bds-da-dung'))} title={t('nav.multiUseEstateFull')}>
              <Landmark className={navIconClass} />
              <span>{t('nav.multiUseEstate')}</span>
            </Link>

            {/* Kinh Tế Xanh: mega menu toàn chiều rộng, 6 chuyên mục x 5 chủ đề */}
            <div className="group">
              <Link
                to="/kiem-tien-tu-vuon"
                aria-haspopup="true"
                className={navLinkClass(isGreenEconomyActive)}
                title={t('nav.monetizationFull')}
              >
                <Coins className={navIconClass} />
                <span>{t('nav.monetization')}</span>
                <ChevronDown className="hidden min-[1152px]:block w-3 h-3 shrink-0 opacity-70 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
              </Link>
              <div className="absolute left-2 right-2 xl:left-3 xl:right-3 top-full pt-1 z-50 invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition duration-150 motion-reduce:transition-none">
                <div className="p-5 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 shadow-[0_20px_48px_-16px_rgba(15,46,30,0.35)]">
                  <div className="grid grid-cols-3 gap-x-6 gap-y-5">
                    {MONETIZATION_CATEGORIES.map((rawCat) => {
                      const cat = overlayZhMonetizationCategory(rawCat, language);
                      const Icon = GREEN_ECONOMY_ICONS[cat.icon] || Coins;
                      const catPath = `/${cat.slug}`;
                      return (
                        <div key={cat.slug} className="min-w-0">
                          <Link
                            to={catPath}
                            className="flex items-start gap-2.5 rounded-lg p-1.5 -m-1.5 group/cat focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-herbal-500"
                          >
                            <span className="w-8 h-8 shrink-0 rounded-lg bg-herbal-100 dark:bg-emerald-800 text-forest-800 dark:text-white flex items-center justify-center">
                              <Icon className="w-4 h-4" />
                            </span>
                            <span className="min-w-0">
                              <span className={`block text-[13px] font-bold leading-snug group-hover/cat:text-herbal-700 dark:group-hover/cat:text-herbal-400 ${isPathActive(catPath) ? 'text-herbal-700 dark:text-herbal-400' : 'text-forest-950 dark:text-cream-50'}`}>
                                {isEn ? cat.titleEn : cat.titleVi}
                              </span>
                            </span>
                          </Link>
                          {cat.subcategories && (
                            <ul className="mt-2 ml-[42px] space-y-0.5">
                              {cat.subcategories.map((sub) => (
                                <li key={sub.slug}>
                                  <Link
                                    to={`${catPath}?topic=${sub.slug}`}
                                    className="block py-0.5 text-[13px] text-forest-800 dark:text-gray-300 hover:text-herbal-700 dark:hover:text-herbal-400 hover:underline underline-offset-2 truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-herbal-500 rounded"
                                  >
                                    {isEn ? sub.titleEn : sub.titleVi}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-5 pt-4 border-t border-forest-100 dark:border-forest-800 flex items-center justify-between gap-4">
                    <p className="text-[13px] text-forest-800 dark:text-gray-300">
                      {tx({ vi: "Công cụ tính lãi, gợi ý mô hình và toàn bộ thư viện hướng dẫn kiếm thu nhập từ vườn.", en: "Calculators, model matcher and the full guide library for growing an income from your garden.", zh: "计算器、模式匹配器和完整的花园收益指南库。" })}
                    </p>
                    <Link
                      to="/kiem-tien-tu-vuon"
                      className="shrink-0 px-3.5 py-1.5 rounded-full text-[13px] font-semibold bg-forest-900 hover:bg-forest-800 text-white dark:bg-emerald-600 dark:hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-herbal-500"
                    >
                      {tx({
                        vi: 'Mở trang Kinh Tế Xanh',
                        en: 'Open Green Economy hub',
                        zh: '打开绿色经济中心',
                      })}
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link to="/san-agritech" className={navLinkClass(isPathActive('/san-agritech'))} title={t('nav.agritechFull')}>
              <Cpu className={navIconClass} />
              <span>{t('nav.agritech')}</span>
            </Link>

            {/* Tin Agritech: dropdown 4 chu kỳ */}
            <div className="relative group">
              <Link
                to="/tin-nong-nghiep-cnc"
                aria-haspopup="true"
                className={navLinkClass(isAgritechNewsActive)}
                title={t('nav.agritechNewsFull')}
              >
                <Newspaper className={navIconClass} />
                <span>{t('nav.agritechNews')}</span>
                <ChevronDown className="hidden min-[1152px]:block w-3 h-3 shrink-0 opacity-70 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
              </Link>
              <div className="absolute right-0 top-full pt-1 z-50 invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition duration-150 motion-reduce:transition-none">
                <div className="w-72 p-2 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 shadow-[0_16px_40px_-12px_rgba(15,46,30,0.25)] space-y-1">
                  <Link
                    to="/tin-nong-nghiep-cnc"
                    className={`flex items-start gap-2.5 p-2.5 rounded-xl transition-colors ${
                      location.pathname === '/tin-nong-nghiep-cnc'
                        ? 'bg-herbal-50 dark:bg-emerald-950/60 text-herbal-700 dark:text-herbal-300'
                        : 'hover:bg-forest-50 dark:hover:bg-charcoal-800 text-forest-950 dark:text-cream-100'
                    }`}
                  >
                    <Newspaper className="w-4 h-4 text-herbal-600 dark:text-herbal-400 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">
                        {tx({ vi: "Tất cả Tin Nông nghiệp CNC", en: "All High-Tech Agri News", zh: "所有高新农业资讯" })}
                      </div>
                      <div className="text-[11px] text-forest-600 dark:text-slate-400">
                        {tx({ vi: "Tổng hợp Ngày – Tuần – Tháng – Năm", en: "Daily, Weekly, Monthly & Annual Charts", zh: "综合日、周、月、年图表" })}
                      </div>
                    </div>
                  </Link>
                  <div className="grid grid-cols-2 gap-1 pt-1 border-t border-forest-100 dark:border-forest-800">
                    {(['daily', 'weekly', 'monthly', 'yearly'] as NewsCadence[]).map((cad) => (
                      <Link
                        key={cad}
                        to={CADENCE_META[cad].path}
                        className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                          location.pathname === CADENCE_META[cad].path
                            ? 'bg-herbal-50 dark:bg-emerald-950/60 text-herbal-700 dark:text-herbal-300'
                            : 'text-forest-800 dark:text-slate-200 hover:bg-forest-50 dark:hover:bg-charcoal-800'
                        }`}
                      >
                        {getCadenceLabel(cad, language)}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Hộ Chiếu Cây: dropdown 6 mục riêng */}
            <div className="relative group">
              <Link
                to="/web3-sandbox"
                aria-haspopup="true"
                className={navLinkClass(isWeb3Active)}
                title={tx({ vi: 'Hộ chiếu cây trồng số & Web3 Sandbox', en: 'Web3 Plant Passport & Genetic Provenance Sandbox', zh: '数字植物护照与 Web3 Sandbox' })}
              >
                <ShieldCheck className={navIconClass} />
                <span>{tx({ vi: 'Hộ Chiếu Cây', en: 'Web3', zh: 'Web3 护照' })}</span>
                <ChevronDown className="hidden min-[1152px]:block w-3 h-3 shrink-0 opacity-70 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
              </Link>
              <div className="absolute right-0 top-full pt-1 z-50 invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition duration-150 motion-reduce:transition-none">
                <div className="w-80 p-2 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 shadow-[0_16px_40px_-12px_rgba(15,46,30,0.25)] space-y-1">
                  {web3MenuItems.map((item) => {
                    const IconComp = item.icon;
                    const itemActive =
                      location.pathname === item.to ||
                      (item.to === '/web3-sandbox/hoc-vien-quiz' &&
                        location.pathname === '/web3-sandbox');
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`flex items-start gap-2.5 p-2.5 rounded-xl transition-colors ${
                          itemActive
                            ? 'bg-herbal-50 dark:bg-emerald-950/60 text-herbal-700 dark:text-herbal-300'
                            : 'hover:bg-forest-50 dark:hover:bg-charcoal-800 text-forest-950 dark:text-cream-100'
                        }`}
                      >
                        <IconComp className="w-4 h-4 text-herbal-600 dark:text-herbal-400 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-xs font-bold">
                            {isZh ? item.labelZh : isEn ? item.labelEn : item.labelVi}
                          </div>
                          <div className="text-[11px] text-forest-600 dark:text-slate-400">
                            {isZh ? item.descZh : isEn ? item.descEn : item.descVi}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Thị Trường và Mô Phỏng */}
            {[
              { to: MARKET_PATHS.prices, icon: LineChart, label: { vi: 'Thị Trường', en: 'Market', zh: '市场' }, items: marketMenuItems },
              { to: SIM_PATHS.breakeven, icon: Calculator, label: SIM_ROOT, items: simMenuItems },
            ].map((group) => (
            <div key={group.to} className="relative group">
              <Link to={group.to} aria-haspopup="true" className={navLinkClass(isPathActive(group.to))} title={tx(group.label)}>
                <group.icon className={navIconClass} />
                <span>{tx(group.label)}</span>
                <ChevronDown className="hidden min-[1152px]:block w-3 h-3 shrink-0 opacity-70 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
              </Link>
              <div className="absolute right-0 top-full pt-1 z-50 invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition duration-150 motion-reduce:transition-none">
                <div className="w-72 p-2 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-white/10 shadow-[0_16px_40px_-12px_rgba(15,46,30,0.25)] space-y-1">
                  {group.items.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`flex items-start gap-2.5 p-2.5 rounded-xl transition-colors ${
                        location.pathname === item.to
                          ? 'bg-herbal-50 dark:bg-emerald-950/60 text-herbal-700 dark:text-herbal-500'
                          : 'hover:bg-forest-50 dark:hover:bg-charcoal-800 text-forest-950 dark:text-cream-100'
                      }`}
                    >
                      <item.icon className="w-4 h-4 text-herbal-600 dark:text-herbal-500 mt-0.5 shrink-0" />
                      <div>
                        <div className="text-xs font-bold">{tx(item.label)}</div>
                        <div className="text-[11px] text-gray-600 dark:text-slate-400">{tx(item.desc)}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            ))}

          </nav>
        </div>
      </div>
    </header>
  );
};

