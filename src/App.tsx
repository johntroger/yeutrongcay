import { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route, useLocation, useNavigate, useParams, Navigate } from 'react-router-dom';
import { Sprout } from 'lucide-react';
import { PlantCategory, UserProfile } from './types/index.ts';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
const HomePage = lazy(() => import('./pages/HomePage.tsx').then((m) => ({ default: m.HomePage })));
import { PrivacyModal } from './components/PrivacyModal.tsx';
import { OfflineBanner } from './components/OfflineBanner.tsx';
import { MobileBottomNav } from './components/MobileBottomNav.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { useLanguage } from './context/LanguageContext';
import { ECOSYSTEM_DETAIL_PATHS } from './config/ecosystemRegistry.ts';
import { tx } from './utils/localeUtils.ts';
import { SaveErrorNotice } from './components/SaveErrorNotice.tsx';

// Code-splitting các trang thứ cấp để giảm bundle khởi tạo và tăng tốc độ tải
const CategoryPage = lazy(() => import('./pages/CategoryPage.tsx').then((m) => ({ default: m.CategoryPage })));
const SwapPage = lazy(() => import('./pages/SwapPage.tsx').then((m) => ({ default: m.SwapPage })));
const ClinicPage = lazy(() => import('./pages/ClinicPage.tsx').then((m) => ({ default: m.ClinicPage })));
const DiseaseDetailPage = lazy(() => import('./pages/DiseaseDetailPage.tsx').then((m) => ({ default: m.DiseaseDetailPage })));
const MonetizationPage = lazy(() => import('./pages/MonetizationPage.tsx').then((m) => ({ default: m.MonetizationPage })));
const Web3Page = lazy(() => import('./pages/Web3Page.tsx').then((m) => ({ default: m.Web3Page })));
const ContactPage = lazy(() => import('./pages/ContactPage.tsx').then((m) => ({ default: m.ContactPage })));
const AboutPage = lazy(() => import('./pages/AboutPage.tsx').then((m) => ({ default: m.AboutPage })));
const FounderPage = lazy(() => import('./pages/FounderPage.tsx').then((m) => ({ default: m.FounderPage })));
const GardenPage = lazy(() => import('./pages/GardenPage.tsx').then((m) => ({ default: m.GardenPage })));
const PlantDetailPage = lazy(() => import('./pages/PlantDetailPage.tsx').then((m) => ({ default: m.PlantDetailPage })));
const AdminPage = lazy(() => import('./pages/AdminPage.tsx').then((m) => ({ default: m.AdminPage })));
const SeasonalCalendarPage = lazy(() => import('./pages/SeasonalCalendarPage.tsx').then((m) => ({ default: m.SeasonalCalendarPage })));
const MarketPricePage = lazy(() => import('./pages/MarketPricePage.tsx').then((m) => ({ default: m.MarketPricePage })));
const MarketWorldPage = lazy(() => import('./pages/MarketWorldPage.tsx').then((m) => ({ default: m.MarketWorldPage })));
const MarketFertilizerPage = lazy(() => import('./pages/MarketFertilizerPage.tsx').then((m) => ({ default: m.MarketFertilizerPage })));
const BreakEvenPage = lazy(() => import('./pages/BreakEvenPage.tsx').then((m) => ({ default: m.BreakEvenPage })));
const SupplyDemandPage = lazy(() => import('./pages/SupplyDemandPage.tsx').then((m) => ({ default: m.SupplyDemandPage })));
const WeatherYieldPage = lazy(() => import('./pages/WeatherYieldPage.tsx').then((m) => ({ default: m.WeatherYieldPage })));
const InsurancePage = lazy(() => import('./pages/InsurancePage.tsx').then((m) => ({ default: m.InsurancePage })));
const DiversifyPage = lazy(() => import('./pages/DiversifyPage.tsx').then((m) => ({ default: m.DiversifyPage })));
const MarketOversupplyPage = lazy(() => import('./pages/MarketOversupplyPage.tsx').then((m) => ({ default: m.MarketOversupplyPage })));
const PublicProfilePage = lazy(() => import('./pages/PublicProfilePage.tsx').then((m) => ({ default: m.PublicProfilePage })));
const MonetizationCategoryPage = lazy(() => import('./pages/monetization/MonetizationCategoryPage.tsx').then((m) => ({ default: m.MonetizationCategoryPage })));
const AuthModal = lazy(() => import('./components/AuthModal.tsx').then((m) => ({ default: m.AuthModal })));
const MyGardenModal = lazy(() => import('./components/MyGardenModal.tsx').then((m) => ({ default: m.MyGardenModal })));
const MonetizationArticlePage = lazy(() => import('./pages/monetization/MonetizationArticlePage.tsx').then((m) => ({ default: m.MonetizationArticlePage })));
const MultiUseEstatePage = lazy(() => import('./pages/MultiUseEstatePage.tsx').then((m) => ({ default: m.MultiUseEstatePage })));
const MultiUseEstateArticlePage = lazy(() => import('./pages/MultiUseEstateArticlePage.tsx').then((m) => ({ default: m.MultiUseEstateArticlePage })));
const AgritechCatalogPage = lazy(() => import('./pages/AgritechCatalogPage.tsx').then((m) => ({ default: m.AgritechCatalogPage })));
const AgritechDetailPage = lazy(() => import('./pages/AgritechDetailPage.tsx').then((m) => ({ default: m.AgritechDetailPage })));
const AgritechNewsPage = lazy(() => import('./pages/AgritechNewsPage.tsx').then((m) => ({ default: m.AgritechNewsPage })));
const AgritechNewsDetailPage = lazy(() => import('./pages/AgritechNewsDetailPage.tsx').then((m) => ({ default: m.AgritechNewsDetailPage })));
const PriorityMedicinalPlantsPage = lazy(() => import('./pages/PriorityMedicinalPlantsPage.tsx').then((m) => ({ default: m.PriorityMedicinalPlantsPage })));

// Loading fallback chuẩn botanical cho Suspense
function PageLoadingFallback({ isEn: _isEn }: { isEn: boolean }) {
  return (
    <div className="min-h-screen flex flex-col items-center pt-[20vh] px-8 pb-8 text-center">
      <div className="relative mb-4">
        <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 animate-pulse">
          <Sprout className="w-7 h-7" />
        </div>
        <div className="absolute inset-0 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin" />
      </div>
      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
        {tx({ vi: "Đang tải dữ liệu thực vật học...", en: "Loading botanical interface...", zh: "正在加载植物学界面..." })}
      </p>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
        {tx({ vi: "Chuẩn bị không gian vườn số", en: "Preparing your digital garden", zh: "正在准备您的数字花园" })}
      </p>
    </div>
  );
}

// Wrapper xử lý danh mục động
function DynamicCategoryWrapper({
  setCategory,
  render,
}: {
  setCategory: (cat: PlantCategory) => void;
  render: (cat: PlantCategory) => JSX.Element;
}) {
  const { cat } = useParams<{ cat: string }>();
  let mode: PlantCategory = 'herb';
  if (cat === 'cay-an-trai' || cat === 'fruit') mode = 'fruit';
  else if (cat === 'cay-canh' || cat === 'ornamental') mode = 'ornamental';
  else if (cat === 'khong-gian-xanh' || cat === 'thiet-ke-khong-gian' || cat === 'space') mode = 'space';
  else if (cat === 'sang-che-tai-che' || cat === 'tai-che' || cat === 'recycle') mode = 'recycle';
  else if (cat === 'am-thuc-duoc-thien' || cat === 'duoc-thien' || cat === 'culinary') mode = 'culinary';
  else if (cat === 'vuon-quoc-gia' || cat === 'rung-viet-nam' || cat === 'forest') mode = 'forest';
  else if (cat === 'cay-da-dung' || cat === 'multipurpose' || cat === 'mpts') mode = 'multipurpose';
  else if (cat === 'dac-huu-viet-nam' || cat === 'thuc-vat-dac-huu' || cat === 'endemic') mode = 'endemic';
  else if (cat === 'bao-quan-rau-cu-qua' || cat === 'bao-quan' || cat === 'preservation') mode = 'preservation';
  else if (cat) mode = cat as PlantCategory;

  useEffect(() => {
    setCategory(mode);
  }, [mode, setCategory]);

  return render(mode);
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isEn } = useLanguage();

  // Xác định activeMode ban đầu dựa trên URL hiện tại
  const [activeMode, setActiveMode] = useState<PlantCategory>(() => {
    const path = window.location.pathname;
    if (path.includes('cay-an-trai') || path.includes('fruit')) return 'fruit';
    if (path.includes('cay-canh') || path.includes('ornamental')) return 'ornamental';
    if (path.includes('khong-gian-xanh') || path.includes('space')) return 'space';
    if (path.includes('sang-che-tai-che') || path.includes('recycle')) return 'recycle';
    if (path.includes('am-thuc-duoc-thien') || path.includes('culinary')) return 'culinary';
    if (path.includes('vuon-quoc-gia') || path.includes('forest')) return 'forest';
    if (path.includes('cay-da-dung') || path.includes('multipurpose')) return 'multipurpose';
    if (path.includes('dac-huu-viet-nam') || path.includes('thuc-vat-dac-huu') || path.includes('endemic')) return 'endemic';
    if (path.includes('bao-quan-rau-cu-qua') || path.includes('bao-quan') || path.includes('preservation')) return 'preservation';
    return 'herb';
  });

  const [searchQuery, setSearchQuery] = useState('');

  // Trạng thái Người Dùng & Vườn Của Tôi (Mặc định null để hiển thị nút Đăng Nhập)
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('ytc_user');
    if (saved) {
      try {
        const u = JSON.parse(saved);
        if (u && u.id && !u.id.includes('demo-01')) {
          return u;
        }
      } catch {
        // Fallback
      }
    }
    return null;
  });

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isMyGardenOpen, setIsMyGardenOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  const handleLogout = async () => {
    try {
      const { logoutFirebase } = await import('./services/firebaseClient.ts');
      await logoutFirebase();
    } catch (err) {
      console.error('Logout error:', err);
    }
    localStorage.removeItem('ytc_user');
    setCurrentUser(null);
  };

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('ytc_user', JSON.stringify(currentUser));
    }
  }, [currentUser]);

  // Lắng nghe phiên đăng nhập Firebase Auth tự động
  useEffect(() => {
    // Nạp Firebase Auth sau khi trang đã hiển thị (idle) để không chặn lần tải đầu
    // Khách chưa từng đăng nhập (không có ytc_user) thì không cần khôi phục phiên: bỏ qua, khỏi tải Firebase.
    // Mọi lần đăng nhập đều đi qua setCurrentUser nên ytc_user luôn được ghi lại.
    let hasStoredSession = false;
    try {
      hasStoredSession = Boolean(localStorage.getItem('ytc_user'));
    } catch {
      hasStoredSession = false;
    }
    if (!hasStoredSession) return;

    let unsubscribe: (() => void) | null = null;
    let cancelled = false;
    const start = () => {
      import('./services/firebaseClient.ts')
        .then(({ subscribeToAuthState }) => {
          if (cancelled) return;
          unsubscribe = subscribeToAuthState((fbUser) => {
            if (fbUser) {
              setCurrentUser(fbUser);
            }
          });
        })
        .catch(() => {});
    };
    const idle = (window as any).requestIdleCallback as ((cb: () => void, opts?: { timeout: number }) => number) | undefined;
    const handle = idle ? idle(start, { timeout: 3000 }) : window.setTimeout(start, 1500);
    return () => {
      cancelled = true;
      if (!idle) window.clearTimeout(handle);
      unsubscribe?.();
    };
  }, []);

  // Đồng bộ activeMode theo URL (document.title và GA4 page_view được quản lý tập trung qua useSEO ở từng trang)
  useEffect(() => {
    const path = location.pathname;
    if (path === '/thao-duoc') {
      setActiveMode('herb');
    } else if (path === '/cay-an-trai') {
      setActiveMode('fruit');
    } else if (path === '/cay-canh') {
      setActiveMode('ornamental');
    }
  }, [location.pathname]);


  return (
    <div className="min-h-screen bg-cream-100 dark:bg-charcoal-950 text-charcoal-900 dark:text-cream-100 flex flex-col font-sans transition-colors duration-200 pb-16 md:pb-0">
      <SaveErrorNotice />
      {/* 1. Header Navigation */}
      <Navbar
        onModeChange={(mode) => {
          setActiveMode(mode);
          setSearchQuery('');
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenClinic={() => {
          navigate('/bac-si-cay-trong');
        }}
        onOpenWeb3={() => {
          navigate('/web3-sandbox');
        }}
        onOpenSwapMap={() => {
          navigate('/trao-doi-cay');
        }}
        onOpenContact={() => {
          navigate('/lien-he');
        }}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        onOpenMyGarden={() => {
          if (currentUser) {
            setIsMyGardenOpen(true);
          } else {
            setIsAuthOpen(true);
          }
        }}
      />

      {/* 2. Main Router Pages với Suspense code-splitting */}
      <div className="flex-1">
        <ErrorBoundary>
        <Suspense fallback={<PageLoadingFallback isEn={isEn} />}>
          <Routes>
            {/* Trang chủ mặc định */}
            <Route
              path="/"
              element={
                <HomePage
                  activeMode={activeMode}
                  onModeChange={setActiveMode}
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />

            {/* 10 URL Chuyên mục riêng biệt (Mỗi category 1 URL độc lập, chuẩn SEO) */}
            <Route
              path="/thao-duoc"
              element={
                <CategoryPage
                  category="herb"
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />
            <Route
              path="/cay-an-trai"
              element={
                <CategoryPage
                  category="fruit"
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />
            <Route
              path="/cay-canh"
              element={
                <CategoryPage
                  category="ornamental"
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />
            <Route
              path="/khong-gian-xanh"
              element={
                <CategoryPage
                  category="space"
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />
            <Route
              path="/thiet-ke-khong-gian"
              element={
                <CategoryPage
                  category="space"
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />
            <Route
              path="/sang-che-tai-che"
              element={
                <CategoryPage
                  category="recycle"
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />
            <Route
              path="/tai-che"
              element={
                <CategoryPage
                  category="recycle"
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />
            <Route
              path="/am-thuc-duoc-thien"
              element={
                <CategoryPage
                  category="culinary"
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />
            <Route
              path="/duoc-thien"
              element={
                <CategoryPage
                  category="culinary"
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />
            <Route
              path="/vuon-quoc-gia"
              element={
                <CategoryPage
                  category="forest"
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />
            <Route
              path="/rung-viet-nam"
              element={
                <CategoryPage
                  category="forest"
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />
            <Route
              path="/cay-da-dung"
              element={
                <CategoryPage
                  category="multipurpose"
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />
            <Route
              path="/mpts"
              element={
                <CategoryPage
                  category="multipurpose"
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />
            <Route
              path="/dac-huu-viet-nam"
              element={
                <CategoryPage
                  category="endemic"
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />
            <Route
              path="/thuc-vat-dac-huu"
              element={
                <CategoryPage
                  category="endemic"
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />
            <Route
              path="/bao-quan-rau-cu-qua"
              element={
                <CategoryPage
                  category="preservation"
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />
            <Route path="/duoc-lieu-trong-diem-2026-2030" element={<PriorityMedicinalPlantsPage />} />
            <Route path="/danh-muc-duoc-lieu-2026-2030" element={<Navigate to="/duoc-lieu-trong-diem-2026-2030" replace />} />
            <Route
              path="/bao-quan"
              element={
                <CategoryPage
                  category="preservation"
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />

            {/* Alias /danh-muc/:cat */}
            <Route
              path="/danh-muc/:cat"
              element={
                <DynamicCategoryWrapper
                  setCategory={setActiveMode}
                  render={(cat) => (
                    <CategoryPage
                      category={cat}
                      searchQuery={searchQuery}
                      onClearSearch={() => setSearchQuery('')}
                    />
                  )}
                />
              }
            />

            {/* URL Riêng Biệt Chuẩn Silo Theo Đúng 10 Chuyên Mục (VD: /thao-duoc/:slug, /bao-quan-rau-cu-qua/:slug) */}
            {ECOSYSTEM_DETAIL_PATHS.map((catPath) => (
              <Route
                key={catPath}
                path={`${catPath}/:slug`}
                element={
                  <PlantDetailPage
                    onOpenMyGarden={() => setIsMyGardenOpen(true)}
                    onAddPlantToGarden={(plant) => {
                      import('./services/apiService.ts').then(({ savePlantToMyGarden }) => savePlantToMyGarden(plant));
                    }}
                  />
                }
              />
            ))}

            {/* Tương thích ngược URL cũ /cay/:slug (PlantDetailPage tự động redirect sang /{chuyen-muc}/{slug}) */}
            <Route
              path="/cay/:slug"
              element={
                <PlantDetailPage
                  onOpenMyGarden={() => setIsMyGardenOpen(true)}
                  onAddPlantToGarden={(plant) => {
                    import('./services/apiService.ts').then(({ savePlantToMyGarden }) => savePlantToMyGarden(plant));
                  }}
                />
              }
            />

            {/* Các Tính Năng Chuyên Sâu Độc Lập - Giải Phóng Cho Trang Chủ */}
            <Route path="/vuon-cua-toi" element={<GardenPage currentUser={currentUser} onSignIn={() => setIsAuthOpen(true)} />} />
            <Route path="/khu-vuon-cua-toi" element={<GardenPage currentUser={currentUser} onSignIn={() => setIsAuthOpen(true)} />} />
            <Route path="/trao-doi-cay" element={<SwapPage currentUser={currentUser} initialTab="marketplace" />} />
            <Route path="/trao-doi-cay/kham-pha-ban-do" element={<SwapPage currentUser={currentUser} initialTab="marketplace" />} />
            <Route path="/trao-doi-cay/khop-cap-doi-cay" element={<SwapPage currentUser={currentUser} initialTab="matcher" />} />
            <Route path="/trao-doi-cay/tin-cua-toi" element={<SwapPage currentUser={currentUser} initialTab="my_swaps" />} />
            <Route path="/trao-doi-cay/cach-ly-dong-goi" element={<SwapPage currentUser={currentUser} initialTab="biosecurity" />} />
            <Route path="/bac-si-cay-trong" element={<ClinicPage currentUser={currentUser} initialTab="studio" onOpenAuth={() => setIsAuthOpen(true)} />} />
            <Route path="/bac-si-cay-trong/phong-kham-ai" element={<ClinicPage currentUser={currentUser} initialTab="studio" onOpenAuth={() => setIsAuthOpen(true)} />} />
            <Route path="/bac-si-cay-trong/kho-benh-pha-che" element={<ClinicPage currentUser={currentUser} initialTab="encyclopedia" />} />
            <Route path="/bac-si-cay-trong/so-kham-benh" element={<ClinicPage currentUser={currentUser} initialTab="history" />} />
            <Route path="/bac-si-cay-trong/hoi-quan-nha-vuon" element={<ClinicPage currentUser={currentUser} initialTab="community" />} />
            <Route path="/bac-si-cay-trong/:slug" element={<DiseaseDetailPage />} />
            <Route path="/benh-cay/:slug" element={<DiseaseDetailPage />} />
            <Route path="/kiem-tien-tu-vuon" element={<MonetizationPage />} />
            <Route path="/bds-da-dung" element={<MultiUseEstatePage />} />
            <Route path="/bds-da-dung/:slug" element={<MultiUseEstateArticlePage />} />
            <Route path="/san-agritech" element={<AgritechCatalogPage />} />
            <Route path="/san-agritech/:slug" element={<AgritechDetailPage />} />
            <Route path="/agritech" element={<Navigate to="/san-agritech" replace />} />
            <Route path="/cong-ty-agritech" element={<Navigate to="/san-agritech" replace />} />
            <Route path="/tin-nong-nghiep-cnc" element={<AgritechNewsPage />} />
            <Route path="/tin-nong-nghiep-cnc/theo-ngay" element={<AgritechNewsPage cadenceFilter="daily" />} />
            <Route path="/tin-nong-nghiep-cnc/theo-tuan" element={<AgritechNewsPage cadenceFilter="weekly" />} />
            <Route path="/tin-nong-nghiep-cnc/theo-thang" element={<AgritechNewsPage cadenceFilter="monthly" />} />
            <Route path="/tin-nong-nghiep-cnc/theo-nam" element={<AgritechNewsPage cadenceFilter="yearly" />} />
            <Route path="/tin-nong-nghiep-cnc/:slug" element={<AgritechNewsDetailPage />} />
            <Route path="/tin-agritech" element={<Navigate to="/tin-nong-nghiep-cnc" replace />} />
            <Route path="/tin-tuc-agritech" element={<Navigate to="/tin-nong-nghiep-cnc" replace />} />
            <Route path="/tin-tuc-nong-nghiep-cnc" element={<Navigate to="/tin-nong-nghiep-cnc" replace />} />
            <Route path="/web3-sandbox" element={<Web3Page initialTab="learn" />} />
            <Route path="/web3-sandbox/hoc-vien-quiz" element={<Web3Page initialTab="learn" />} />
            <Route path="/web3-sandbox/tram-gas-0d" element={<Web3Page initialTab="faucet" />} />
            <Route path="/web3-sandbox/duc-ho-chieu-nft" element={<Web3Page initialTab="mint" />} />
            <Route path="/web3-sandbox/tra-cuu-sha256" element={<Web3Page initialTab="verify" />} />
            <Route path="/web3-sandbox/escrow-doi-cay" element={<Web3Page initialTab="escrow" />} />
            <Route path="/web3-sandbox/agri-defi-dao" element={<Web3Page initialTab="defi" />} />
            <Route path="/lien-he" element={<ContactPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/founder" element={<FounderPage />} />
            <Route path="/nha-sang-lap" element={<Navigate to="/founder" replace />} />
            <Route path="/lich-nong-vu" element={<SeasonalCalendarPage />} />
            <Route path="/thi-truong" element={<MarketPricePage />} />
            <Route path="/thi-truong/gia-the-gioi" element={<MarketWorldPage />} />
            <Route path="/thi-truong/gia-phan-bon" element={<MarketFertilizerPage />} />
            <Route path="/thi-truong/canh-bao-du-cung" element={<MarketOversupplyPage />} />
            <Route path="/mo-phong" element={<BreakEvenPage />} />
            <Route path="/mo-phong/cung-cau-gia" element={<SupplyDemandPage />} />
            <Route path="/mo-phong/thoi-tiet-nang-suat" element={<WeatherYieldPage />} />
            <Route path="/mo-phong/bao-hiem-nong-nghiep" element={<InsurancePage />} />
            <Route path="/mo-phong/da-dang-hoa-rai-vu" element={<DiversifyPage />} />
            <Route path="/admin" element={<AdminPage />} />

            {/* Các Đường Dẫn Rút Gọn & Alias Điều Hướng Thân Thiện (Tránh bị rơi vào Profile) */}
            <Route path="/gioi-thieu" element={<Navigate to="/about" replace />} />
            <Route path="/ve-chung-toi" element={<Navigate to="/about" replace />} />
            <Route path="/benh-cay" element={<Navigate to="/bac-si-cay-trong" replace />} />
            <Route path="/bac-si-cay" element={<Navigate to="/bac-si-cay-trong" replace />} />
            <Route path="/doi-cay" element={<Navigate to="/trao-doi-cay" replace />} />
            <Route path="/web3" element={<Navigate to="/web3-sandbox" replace />} />
            <Route path="/vuon-uom-web3" element={<Navigate to="/web3-sandbox" replace />} />

            {/* 6 Chuyên Mục Kinh Tế Xanh & Nông Nghiệp Đô Thị Độc Lập Cấp 1 */}
            <Route path="/vuon-uom-nhan-giong" element={<MonetizationCategoryPage categorySlug="vuon-uom-nhan-giong" />} />
            <Route path="/che-bien-sau-duoc-lieu" element={<MonetizationCategoryPage categorySlug="che-bien-sau-duoc-lieu" />} />
            <Route path="/dich-vu-setup-ban-cong" element={<MonetizationCategoryPage categorySlug="dich-vu-setup-ban-cong" />} />
            <Route path="/kinh-te-tuan-hoan" element={<MonetizationCategoryPage categorySlug="kinh-te-tuan-hoan" />} />
            <Route path="/canh-tac-sieu-toc" element={<MonetizationCategoryPage categorySlug="canh-tac-sieu-toc" />} />
            <Route path="/nong-nghiep-thong-minh" element={<MonetizationCategoryPage categorySlug="nong-nghiep-thong-minh" />} />

            {/* Toàn bộ 24 Bài Viết Chuyên Sâu (Pillar & Sub-articles) chạy qua Route 2 phân đoạn Silo */}
            <Route path="/:categorySlug/:slug" element={<MonetizationArticlePage />} />

            {/* Hồ Sơ Cá Nhân & Bộ Sưu Tập NFT Công Khai Định Danh Theo Email (VD: /tranthanhtung37) */}
            <Route path="/:username" element={<PublicProfilePage currentUser={currentUser} />} />

            {/* 404 Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
        </ErrorBoundary>
      </div>

      {/* 3. Footer */}
      <Footer
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
        onOpenContact={() => {
          navigate('/lien-he');
        }}
      />

      {/* 4. Auth Modal */}
      {isAuthOpen && (
        <ErrorBoundary>
        <Suspense fallback={null}>
          <AuthModal
            isOpen={isAuthOpen}
            onClose={() => setIsAuthOpen(false)}
            onLoginSuccess={(user) => {
              setCurrentUser(user);
              setIsAuthOpen(false);
            }}
          />
        </Suspense>
        </ErrorBoundary>
      )}

      {/* 5. My Digital Garden Modal */}
      {currentUser && isMyGardenOpen && (
        <ErrorBoundary>
        <Suspense fallback={null}>
          <MyGardenModal
            isOpen={isMyGardenOpen}
            onClose={() => setIsMyGardenOpen(false)}
            user={currentUser}
            onOpenWeb3ForPlant={(plantName) => {
              setIsMyGardenOpen(false);
              navigate('/web3-sandbox');
              console.log('Open Web3 for plant:', plantName);
            }}
          />
        </Suspense>
        </ErrorBoundary>
      )}

      {/* 6. Privacy & Medical Disclaimer Modal (H13) */}
      <PrivacyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />

      {/* 7. Offline-First Network Banner */}
      <OfflineBanner />

      {/* 8. Mobile Bottom Navigation Bar (Thumb Zone) */}
      <MobileBottomNav />
    </div>
  );
}
