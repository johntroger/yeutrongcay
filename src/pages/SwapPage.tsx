import React, { useMemo, useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { ChevronDown, ChevronRight, ChevronUp, HelpCircle, Home, MapPin } from 'lucide-react';
import type { UserProfile } from '../types/index.ts';
import { PlantSwapSection } from '../components/PlantSwapSection.tsx';
import { SWAP_TAB_PATHS } from '../features/swap/SwapHeader.tsx';
import type { SwapTabId } from '../features/swap/types.ts';
import { useSEO } from '../utils/useSEO.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { tx } from '../utils/localeUtils.ts';

interface SwapPageProps {
  currentUser?: UserProfile | null;
  initialTab?: SwapTabId;
}

export const SwapPage: React.FC<SwapPageProps> = ({
  currentUser,
  initialTab = 'marketplace',
}) => {
  const { t, isEn } = useLanguage();
  const [searchParams] = useSearchParams();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Backwards compatibility: redirect old ?tab= links to dedicated URLs
  const legacyTabParam = searchParams.get('tab');
  if (legacyTabParam === 'matcher') {
    return <Navigate to={SWAP_TAB_PATHS.matcher} replace />;
  }
  if (legacyTabParam === 'my_swaps') {
    return <Navigate to={SWAP_TAB_PATHS.my_swaps} replace />;
  }
  if (legacyTabParam === 'biosecurity') {
    return <Navigate to={SWAP_TAB_PATHS.biosecurity} replace />;
  }

  const tabMeta = useMemo(() => {
    const map: Record<
      SwapTabId,
      {
        title: string;
        description: string;
        crumb: string;
        canonical: string;
      }
    > = {
      marketplace: {
        title: tx({
          vi: 'Khám Phá & Bản Đồ Trạm Đổi Cây 63 Tỉnh/Thành (Chuẩn H8) | Yêu Trồng Cây',
          en: 'Explore & Map — Plant & Seed Swap Station (63 Provinces, H8) | Yeu Trong Cay',
          zh: '探索与地图 — 社区植物与种子交换站 (63 省市, H8) | YeuTrongCay',
        }),
        description: tx({
          vi: 'Sàn trao đổi và tặng giống cây, cành giâm, hạt giống sạch 63 tỉnh thành: bản đồ làm mờ vị trí H8, bộ lọc chuyên sâu, đặt suất và liên hệ trực tiếp.',
          en: 'Exchange rooted cuttings, potted seedlings, and clean heirloom seeds across 63 provinces with H8 district-fuzzed map and marketplace filters.',
          zh: '在 63 个省市交换带根插条、盆栽苗与洁净传家宝种子，支持 H8 模糊地图与多维筛选。',
        }),
        crumb: tx({ vi: 'Khám Phá & Bản Đồ', en: 'Explore & Map', zh: '探索与地图' }),
        canonical: `https://yeutrongcay.com${SWAP_TAB_PATHS.marketplace}`,
      },
      matcher: {
        title: tx({
          vi: 'Khớp Cặp Đổi Cây Thông Minh — Trạm Trao Đổi Cây | Yêu Trồng Cây',
          en: 'Smart Plant Swap Matcher — Community Exchange | Yeu Trong Cay',
          zh: '智能植物交换匹配 — 社区交换站 | YeuTrongCay',
        }),
        description: tx({
          vi: 'Tự động ghép cặp tin Tặng/Đổi giống với tin Cần Tìm và nhu cầu đổi chéo 2 chiều theo loài cây, khu vực H8 và hỗ trợ gửi bưu điện.',
          en: 'Automatically match Giveaway & Direct Swap listings with Seeking posts and reciprocal wishes by species, region, and shipping.',
          zh: '按物种、区域与邮寄支持自动匹配赠送/交换与求购及双向互换需求。',
        }),
        crumb: tx({ vi: 'Khớp Cặp Đổi Cây', en: 'Smart Matcher', zh: '智能匹配' }),
        canonical: `https://yeutrongcay.com${SWAP_TAB_PATHS.matcher}`,
      },
      my_swaps: {
        title: tx({
          vi: 'Tin Của Tôi, Yêu Cầu & Tin Đã Lưu — Trạm Trao Đổi Cây | Yêu Trồng Cây',
          en: 'My Swaps, Requests & Saved Listings | Yeu Trong Cay',
          zh: '我的交换、申请与收藏 — 植物交换站 | YeuTrongCay',
        }),
        description: tx({
          vi: 'Quản lý tin đăng tặng/đổi giống của bạn, duyệt yêu cầu nhận cây, tự động trừ suất và theo dõi danh sách tin đã lưu.',
          en: 'Manage your posted listings, review incoming/outgoing swap requests, track available slots, and access saved listings.',
          zh: '管理您发布的交换信息、审批收发申请、自动扣减份额并查看收藏列表。',
        }),
        crumb: tx({ vi: 'Tin Của Tôi & Đã Lưu', en: 'My Swaps & Saved', zh: '我的交换与收藏' }),
        canonical: `https://yeutrongcay.com${SWAP_TAB_PATHS.my_swaps}`,
      },
      biosecurity: {
        title: tx({
          vi: 'Cách Ly 7 Ngày, Đóng Gói Gửi Xa & Kiểm Tra Sách Đỏ | Yêu Trồng Cây',
          en: '7-Day Quarantine Tracker, Packing Planner & Red Book Checker | Yeu Trong Cay',
          zh: '7 天隔离追踪、邮寄打包规划与保护植物核查 | YeuTrongCay',
        }),
        description: tx({
          vi: 'Sổ theo dõi cách ly cây mới 7 ngày tương tác, công cụ tính vật liệu đóng gói cành giâm/hạt/bầu đất và bộ kiểm tra loài cấm theo NĐ 06/2019 & TT 35/2018.',
          en: 'Interactive 7-day plant quarantine checklist, transit packing calculator for cuttings/seeds/seedlings, and Red Book/invasive species checker.',
          zh: '互动式 7 天新植隔离清单、插条/种子/幼苗邮寄打包计算器及濒危与入侵物种合规核查工具。',
        }),
        crumb: tx({ vi: 'Cách Ly 7 Ngày & Đóng Gói', en: '7-Day Quarantine & Packing', zh: '7 天隔离与打包' }),
        canonical: `https://yeutrongcay.com${SWAP_TAB_PATHS.biosecurity}`,
      },
    };
    return map[initialTab];
  }, [initialTab]);

  const swapFaqs = useMemo(
    () =>
      isEn
        ? [
            {
              q: tx({
                vi: 'Địa chỉ nhà riêng và tọa độ GPS của tôi có bị lộ trên Bản đồ Đổi cây không?',
                en: 'Is my exact home address or GPS hidden on the Plant Swap Map?',
                zh: '我的确切家庭住址和 GPS 坐标会在交换地图上暴露吗？',
              }),
              a: tx({
                vi: 'Không. Theo tiêu chuẩn bảo mật H8, mọi ảnh tải lên đều được tẩy sạch siêu dữ liệu GPS EXIF ngay tại trình duyệt của bạn, và ghim bản đồ chỉ hiển thị ở mức tâm Quận/Huyện hoặc Tỉnh/Thành phố.',
                en: 'Yes. Following Yeu Trong Cay H8 Privacy Standards, all uploaded photos have EXIF GPS metadata stripped in your browser before upload, and map pins are deterministically fuzzed to district or city centers.',
                zh: '不会。按照 H8 隐私标准，所有上传照片在浏览器本地即清除 EXIF GPS 数据，地图标记仅模糊显示至区/县或城市中心。',
              }),
            },
            {
              q: tx({
                vi: 'Quy trình đặt suất nhận giống và mở khóa thông tin liên hệ hoạt động thế nào?',
                en: 'How does the slot reservation and contact unlock workflow work?',
                zh: '份额预约与联系方式解锁流程如何运作？',
              }),
              a: tx({
                vi: 'Bạn mở chi tiết tin bất kỳ, chọn số suất muốn nhận, hình thức giao nhận (gặp trực tiếp hoặc gửi bưu điện) và gửi yêu cầu. Ngay khi gửi xong, ghi chú liên hệ của chủ vườn được mở khóa và bạn có thể theo dõi trạng thái duyệt trong mục "Tin Của Tôi & Đã Lưu" (/trao-doi-cay/tin-cua-toi).',
                en: 'Open any listing, choose how many slots you want and your handoff preference (local meetup or postal shipping), then submit a request. The owner’s contact note unlocks immediately and your request status can be tracked under "My Swaps & Saved" (/trao-doi-cay/tin-cua-toi).',
                zh: '打开任意条目，选择所需份数及交接方式（自提或邮寄）并提交申请。提交后即刻解锁园主联系备注，并可在“我的交换与收藏”（/trao-doi-cay/tin-cua-toi）追踪审批状态。',
              }),
            },
            {
              q: tx({
                vi: 'Tại sao phải cam kết quy tắc cách ly cây mới 7 ngày?',
                en: 'Why do I have to commit to the 7-day plant quarantine rule?',
                zh: '为什么必须承诺遵守新植 7 天隔离规则？',
              }),
              a: tx({
                vi: 'Việc tách riêng cây/cành mới nhận trong 7 ngày giúp ngăn chặn rệp sáp, nhện đỏ hoặc bào tử nấm bệnh lây chéo sang toàn bộ vườn ban công sẵn có. Bạn có thể dùng Sổ Theo Dõi Cách Ly 7 Ngày tại /trao-doi-cay/cach-ly-dong-goi.',
                en: 'Isolating newly received cuttings or seedlings for 7 days prevents mealybugs, spider mites, and fungal spores from spreading to your existing balcony garden. Use the 7-Day Quarantine Tracker at /trao-doi-cay/cach-ly-dong-goi.',
                zh: '将新收到的插条或幼苗单独隔离 7 天，可防止粉蚧、红蜘蛛和真菌孢子交叉传染现有阳台植物。您可使用 /trao-doi-cay/cach-ly-dong-goi 的 7 天隔离追踪清单。',
              }),
            },
            {
              q: tx({
                vi: 'Những loài cây nào bị cấm trao đổi trên hệ thống?',
                en: 'Which plants are prohibited from exchange on Yeu Trong Cay?',
                zh: '平台禁止交换哪些植物？',
              }),
              a: tx({
                vi: 'Hệ thống tự động chặn các loài thực vật rừng nguy cấp Nhóm IA/IIA khai thác tự nhiên (Nghị định 06/2019/NĐ-CP), các loài ngoại lai xâm hại nguy hiểm như cây Mai dương, Cúc leo gai (Thông tư 35/2018/TT-BTNMT) và mọi nội dung mua bán thương mại/hóa chất cấm.',
                en: 'Wild-harvested Red Book Group IA/IIA species (such as wild Paphiopedilum orchids or wild Anoectochilus) under Decree 06/2019/ND-CP and invasive alien species (such as Mimosa pigra or Lantana camara) under Circular 35/2018/TT-BTNMT are strictly blocked.',
                zh: '系统自动拦截 06/2019/ND-CP 号法令列明的 IA/IIA 组野生濒危植物（如野生兜兰、野生金线莲）以及 35/2018/TT-BTNMT 号通告列明的入侵物种，并严禁商业买卖及违禁农药内容。',
              }),
            },
          ]
        : [
            {
              q: 'Địa chỉ nhà riêng và tọa độ GPS của tôi có bị lộ trên Bản đồ Đổi cây không?',
              a: 'Không. Theo tiêu chuẩn bảo mật H8, mọi ảnh tải lên đều được tẩy sạch siêu dữ liệu GPS EXIF ngay tại trình duyệt của bạn, và ghim bản đồ chỉ hiển thị ở mức tâm Quận/Huyện hoặc Tỉnh/Thành phố.',
            },
            {
              q: 'Quy trình đặt suất nhận giống và mở khóa thông tin liên hệ hoạt động thế nào?',
              a: 'Bạn mở chi tiết tin bất kỳ, chọn số suất muốn nhận, hình thức giao nhận (gặp trực tiếp hoặc gửi bưu điện) và gửi yêu cầu. Ngay khi gửi xong, ghi chú liên hệ của chủ vườn được mở khóa và bạn có thể theo dõi trạng thái duyệt trong mục "Tin Của Tôi & Đã Lưu" (/trao-doi-cay/tin-cua-toi).',
            },
            {
              q: 'Tại sao phải cam kết quy tắc cách ly cây mới 7 ngày?',
              a: 'Việc tách riêng cây/cành mới nhận trong 7 ngày giúp ngăn chặn rệp sáp, nhện đỏ hoặc bào tử nấm bệnh lây chéo sang toàn bộ vườn ban công sẵn có. Bạn có thể dùng Sổ Theo Dõi Cách Ly 7 Ngày tại /trao-doi-cay/cach-ly-dong-goi.',
            },
            {
              q: 'Những loài cây nào bị cấm trao đổi trên hệ thống?',
              a: 'Hệ thống tự động chặn các loài thực vật rừng nguy cấp Nhóm IA/IIA khai thác tự nhiên (Nghị định 06/2019/NĐ-CP), các loài ngoại lai xâm hại nguy hiểm như cây Mai dương, Cúc leo gai (Thông tư 35/2018/TT-BTNMT) và mọi nội dung mua bán thương mại/hóa chất cấm.',
            },
          ],
    [isEn]
  );

  const jsonLdSchemas = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: tabMeta.title,
        url: tabMeta.canonical,
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'All',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'VND',
        },
        description: tabMeta.description,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' }),
            item: 'https://yeutrongcay.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: tx({ vi: 'Trạm Trao Đổi Cây & Hạt Giống', en: 'Plant & Seed Swap Station', zh: '植物与种子交换站' }),
            item: 'https://yeutrongcay.com/trao-doi-cay',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: tabMeta.crumb,
            item: tabMeta.canonical,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: swapFaqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
    [swapFaqs, tabMeta]
  );

  useSEO({
    title: tabMeta.title,
    description: tabMeta.description,
    canonicalUrl: tabMeta.canonical,
    jsonLdSchemas,
  });

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-charcoal-950 text-charcoal-900 dark:text-cream-50 flex flex-col transition-colors duration-200">
      {/* Breadcrumb Navigation */}
      <div className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 pt-6 w-full">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-forest-700 dark:text-slate-300 flex-wrap">
          <Link to="/" className="hover:text-forest-950 dark:hover:text-white flex items-center gap-1 transition">
            <Home className="w-3.5 h-3.5" />
            <span>{t('plantDetail.breadcrumbHome')}</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          <Link to="/trao-doi-cay" className="hover:text-forest-950 dark:hover:text-white flex items-center gap-1 transition">
            <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{t('swap.title')}</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          <span className="font-bold text-forest-950 dark:text-cream-50">
            {tabMeta.crumb}
          </span>
        </nav>
      </div>

      {/* Main Dedicated Content */}
      <main className="flex-1">
        <PlantSwapSection currentUser={currentUser} initialTab={initialTab} />

        {/* AEO / SEO FAQ Section */}
        <section className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-5 sm:p-7 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="font-serif font-bold text-lg sm:text-xl text-forest-950 dark:text-cream-50">
                {tx({ vi: "Câu Hỏi Thường Gặp Về Trạm Trao Đổi Cây & Hạt Giống", en: "Frequently Asked Questions — Plant & Seed Swap Station", zh: "常见问题 — 植物与种子交换站" })}
              </h2>
            </div>

            <div className="divide-y divide-forest-100 dark:divide-slate-800">
              {swapFaqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={idx} className="py-3 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-bold text-forest-950 dark:text-cream-100 hover:text-emerald-700 dark:hover:text-emerald-400 transition"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 shrink-0 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 shrink-0 text-slate-400" />
                      )}
                    </button>
                    {isOpen && (
                      <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
