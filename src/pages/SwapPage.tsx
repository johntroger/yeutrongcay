import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, ChevronUp, HelpCircle, Home, MapPin } from 'lucide-react';
import type { UserProfile } from '../types/index.ts';
import { PlantSwapSection } from '../components/PlantSwapSection.tsx';
import { useSEO } from '../utils/useSEO.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { tx } from '../utils/localeUtils.ts';

interface SwapPageProps {
  currentUser?: UserProfile | null;
}

export const SwapPage: React.FC<SwapPageProps> = ({ currentUser }) => {
  const { t, isEn } = useLanguage();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const swapFaqs = useMemo(
    () =>
      isEn
        ? [
            {
              q: 'Is my exact home address or GPS hidden on the Plant Swap Map?',
              a: 'Yes. Following Yêu Trồng Cây H8 Privacy Standards, all uploaded photos have EXIF GPS metadata stripped in your browser before upload, and map pins are deterministically fuzzed to district or city centers.',
            },
            {
              q: 'How does the slot reservation and contact unlock workflow work?',
              a: 'Open any listing, choose how many slots you want and your handoff preference (local meetup or postal shipping), then submit a request. The owner’s contact note unlocks immediately and your request status can be tracked under "My Swaps & Saved".',
            },
            {
              q: 'Why do I have to commit to the 7-day plant quarantine rule?',
              a: 'Isolating newly received cuttings or seedlings for 7 days prevents mealybugs, spider mites, and fungal spores from spreading to your existing balcony garden. Use the built-in 7-Day Quarantine Tracker tab to log each milestone.',
            },
            {
              q: 'Which plants are prohibited from exchange on Yêu Trồng Cây?',
              a: 'Wild-harvested Red Book Group IA/IIA species (such as wild Paphiopedilum orchids or wild Anoectochilus) under Decree 06/2019/ND-CP and invasive alien species (such as Mimosa pigra or Lantana camara) under Circular 35/2018/TT-BTNMT are strictly blocked.',
            },
          ]
        : [
            {
              q: 'Địa chỉ nhà riêng và tọa độ GPS của tôi có bị lộ trên Bản đồ Đổi cây không?',
              a: 'Không. Theo tiêu chuẩn bảo mật H8, mọi ảnh tải lên đều được tẩy sạch siêu dữ liệu GPS EXIF ngay tại trình duyệt của bạn, và ghim bản đồ chỉ hiển thị ở mức tâm Quận/Huyện hoặc Tỉnh/Thành phố.',
            },
            {
              q: 'Quy trình đặt suất nhận giống và mở khóa thông tin liên hệ hoạt động thế nào?',
              a: 'Bạn mở chi tiết tin bất kỳ, chọn số suất muốn nhận, hình thức giao nhận (gặp trực tiếp hoặc gửi bưu điện) và gửi yêu cầu. Ngay khi gửi xong, ghi chú liên hệ của chủ vườn được mở khóa và bạn có thể theo dõi trạng thái duyệt trong tab "Tin Của Tôi & Đã Lưu".',
            },
            {
              q: 'Tại sao phải cam kết quy tắc cách ly cây mới 7 ngày?',
              a: 'Việc tách riêng cây/cành mới nhận trong 7 ngày giúp ngăn chặn rệp sáp, nhện đỏ hoặc bào tử nấm bệnh lây chéo sang toàn bộ vườn ban công sẵn có. Bạn có thể dùng Sổ Theo Dõi Cách Ly 7 Ngày tích hợp sẵn ngay trong trang.',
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
        name: tx({ vi: "Trạm Trao Đổi Cây & Hạt Giống Cộng Đồng (Chuẩn H8)", en: "Community Plant & Seed Swap Station (H8 Biosecure)", zh: "社区植物与种子交换站 (H8生物安全标准)" }),
        url: 'https://yeutrongcay.com/trao-doi-cay',
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'All',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'VND',
        },
        description: tx({ vi: "Sàn kết nối trao đổi và tặng miễn phí cành giâm, cây con và hạt giống sạch 63 tỉnh/thành chuẩn bảo mật H8, có khớp cặp thông minh và sổ theo dõi cách ly 7 ngày.", en: "Non-commercial plant and heirloom seed exchange marketplace across 63 Vietnamese provinces with H8 district privacy, smart swap matching, and 7-day biosecurity quarantine tools.", zh: "连接63个省市的非商业植物、枝条和传家宝种子免费交换平台，采用H8区域隐私保护、智能匹配及7天生物安全隔离工具。" }),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: tx({ vi: "Trang chủ", en: "Home", zh: "首页" }),
            item: 'https://yeutrongcay.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: tx({ vi: "Trạm Trao Đổi Cây & Hạt Giống", en: "Plant & Seed Swap Station", zh: "植物与种子交换站" }),
            item: 'https://yeutrongcay.com/trao-doi-cay',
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
    [swapFaqs, isEn]
  );

  useSEO({
    title: tx({ vi: "Trạm Trao Đổi Cây & Hạt Giống 3 Miền (An Toàn Sinh Học H8) | Yêu Trồng Cây", en: "Community Plant & Seed Swap Station (63 Provinces, H8 Biosecure) | Yeu Trong Cay", zh: "社区植物与种子交换站 (全国63省市，H8生物安全) | YeuTrongCay" }),
    description: tx({ vi: "Sàn trao đổi và tặng giống cây, cành giâm, hạt giống sạch 63 tỉnh thành: bản đồ làm mờ vị trí H8, bộ máy khớp cặp đổi cây thông minh, đặt suất & cẩm nang cách ly 7 ngày.", en: "Exchange rooted cuttings, potted seedlings, and clean heirloom seeds across 63 provinces with H8 district privacy, smart pair matcher, and 7-day quarantine planner.", zh: "在63个省市交换带根插条、盆栽苗和洁净传家宝种子：H8区域隐私模糊、智能配对引擎及7天隔离期规划器。" }),
    canonicalUrl: 'https://yeutrongcay.com/trao-doi-cay',
    jsonLdSchemas,
  });

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-charcoal-950 text-charcoal-900 dark:text-cream-50 flex flex-col transition-colors duration-200">
      {/* Breadcrumb Navigation */}
      <div className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 pt-6 w-full">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-forest-700 dark:text-slate-300">
          <Link to="/" className="hover:text-forest-950 dark:hover:text-white flex items-center gap-1 transition">
            <Home className="w-3.5 h-3.5" />
            <span>{t('plantDetail.breadcrumbHome')}</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          <span className="font-bold text-forest-950 dark:text-cream-50 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{t('swap.title')}</span>
          </span>
        </nav>
      </div>

      {/* Main Dedicated Content */}
      <main className="flex-1">
        <PlantSwapSection currentUser={currentUser} />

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
