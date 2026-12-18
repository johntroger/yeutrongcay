import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MonetizationSection } from '../components/MonetizationSection.tsx';
import { useSEO } from '../utils/useSEO.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { Home, ChevronRight, Coins, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export const MonetizationPage: React.FC = () => {
  const { t, isEn } = useLanguage();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const hubFaqs = useMemo(
    () =>
      isEn
        ? [
            {
              q: 'Does Yêu Trồng Cây guarantee income or profits from the balcony farming simulator?',
              a: 'No. Every projection on /kiem-tien-tu-vuon is a hypothetical reference model showing explicit starter costs, spoilage buffers, and weekly labor hours. Always run a tiny 1–2 cycle pilot first to measure real local demand and losses.'
            },
            {
              q: 'Does a 62–65° Brix reading alone mean a homemade herbal syrup is shelf-stable and food-safe?',
              a: 'No. Brix only estimates dissolved sugar solids. Real food safety depends on raw ingredient cleanliness, bottle sterilization, pH, water activity, hygiene during cooling, and storage temperature. Also remember honey must never be given to infants under 12 months.'
            },
            {
              q: 'How should apartment residents verify balcony structural weight and condo rules?',
              a: 'Never rely on a generic universal floor load number. Inspect your building structural documents and condo management bylaws, keep all pots inside railings, use lightweight pumice/perlite media, and route tray drainage cleanly to your balcony floor drain.'
            },
            {
              q: 'What seeds are safe for starting microgreens or sprouts at home?',
              a: 'Only purchase untreated seeds specifically labeled for sprouting or microgreens. Never use chemically treated agricultural seeds coated with fungicides or dyes meant for field planting.'
            },
            {
              q: 'Are there any affiliate links or sponsored product recommendations here?',
              a: 'No. Zero affiliate links or commissions are used anywhere across the Green Economy hub and its 6 specialized silos.'
            }
          ]
        : [
            {
              q: 'Các con số trong Bộ Mô Phỏng Chi Phí có phải cam kết lợi nhuận không?',
              a: 'Không. Toàn bộ số liệu trên /kiem-tien-tu-vuon là mô hình giả định tham khảo có ghi rõ vốn khởi tạo, tỷ lệ hao hụt và giờ công hàng tuần. Bạn nên chạy một lô thử nghiệm nhỏ trước để đo chi phí, hao hụt và nhu cầu thực tế quanh nhà.'
            },
            {
              q: 'Độ ngọt 62–65° Brix có đủ để kết luận siro thảo mộc tự làm an toàn thực phẩm không?',
              a: 'Không. Độ Brix chỉ ước tính nồng độ chất khô hòa tan, không thay thế kiểm soát vệ sinh nguyên liệu, tiệt trùng chai lọ, pH, độ ẩm và bảo quản lạnh. Lưu ý thêm: mật ong tuyệt đối không dùng cho trẻ dưới 12 tháng tuổi.'
            },
            {
              q: 'Làm sao kiểm tra an toàn tải trọng và nội quy khi trồng cây trên ban công chung cư?',
              a: 'Không suy ra tải trọng an toàn từ một con số chung; mỗi tòa nhà có hồ sơ kết cấu và quy định ban quản lý riêng. Luôn đặt chậu bên trong lan can, ưu tiên giá thể nhẹ (đá bọt, Perlite, xơ dừa) và gom nước thoát sạch vào phễu sàn.'
            },
            {
              q: 'Trồng rau mầm hoặc microgreens tại nhà cần lưu ý gì về hạt giống?',
              a: 'Chỉ dùng hạt giống chuyên cho rau mầm/microgreens chưa xử lý thuốc bảo quản. Tuyệt đối không dùng hạt giống nông nghiệp thông thường có nhuộm màu hoặc tẩm thuốc diệt nấm.'
            },
            {
              q: 'Trang Kinh Tế Xanh có gắn link tiếp thị liên kết (Affiliate) không?',
              a: 'Không. Hệ thống hoạt động với 0% tiếp thị liên kết, tập trung hoàn toàn vào kiến thức thực hành, công cụ tính toán độc lập và nguồn tham khảo minh bạch.'
            }
          ],
    [isEn]
  );

  const jsonLdSchemas = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: isEn
          ? 'Urban Green Economy & Circular Agriculture Studio'
          : 'Kinh Tế Xanh & Nông Nghiệp Đô Thị Tuần Hoàn',
        url: 'https://yeutrongcay.com/kiem-tien-tu-vuon',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'All',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'VND'
        },
        description: isEn
          ? 'Balcony track matcher, hypothetical pilot cost and 12-month break-even simulator, 6 interactive urban agriculture tools, and 144+ source-backed field guides across 6 independent silos.'
          : 'Bộ gợi ý mô hình theo ban công, mô phỏng chi phí thử nghiệm & dòng tiền 12 tháng theo giả định minh bạch, 6 công cụ tương tác và thư viện 144+ cẩm nang nông nghiệp đô thị.'
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isEn ? 'Home' : 'Trang chủ',
            item: 'https://yeutrongcay.com/'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isEn ? 'Green Economy Studio' : 'Kinh Tế Xanh & Nông Nghiệp Đô Thị',
            item: 'https://yeutrongcay.com/kiem-tien-tu-vuon'
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: isEn ? 'Urban Green Economy Hub' : 'Cổng Kinh Tế Xanh & Nông Nghiệp Đô Thị',
        description: isEn
          ? '6 independent specialized silos, 30 topics, 144+ field guides, and 6 interactive calculators.'
          : '6 chuyên mục độc lập cấp 1, 30 chủ đề thực hành, 144+ cẩm nang và 6 công cụ tính toán tương tác.',
        url: 'https://yeutrongcay.com/kiem-tien-tu-vuon'
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: hubFaqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a
          }
        }))
      }
    ],
    [hubFaqs, isEn]
  );

  useSEO({
    title: isEn
      ? 'Urban Green Economy & Circular Bio-Agriculture Studio | Yeu Trong Cay'
      : 'Kinh Tế Xanh & Nông Nghiệp Đô Thị Tuần Hoàn (144+ Cẩm Nang & 6 Công Cụ) | Yêu Trồng Cây',
    description: isEn
      ? 'Match balcony light and weekly hours to 6 independent eco-agriculture silos, simulate pilot batch costs with spoilage buffers, and browse 144+ field guides.'
      : 'Cổng tri thức & công cụ nông nghiệp đô thị: gợi ý mô hình theo nắng/diện tích, mô phỏng chi phí thử nghiệm có hao hụt, 6 công cụ kỹ thuật và 144+ bài hướng dẫn thực tế.',
    canonicalUrl: 'https://yeutrongcay.com/kiem-tien-tu-vuon',
    ogImage: 'https://yeutrongcay.com/yeutrongcay-nong-nghiep-so.jpg',
    ogType: 'website',
    jsonLdSchemas
  });

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-charcoal-950 flex flex-col transition-colors duration-200">
      {/* Breadcrumb Navigation */}
      <div className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 pt-6 w-full print:hidden">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-forest-700 dark:text-slate-300"
        >
          <Link
            to="/"
            className="hover:text-forest-950 dark:hover:text-white flex items-center gap-1 transition"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{t('plantDetail.breadcrumbHome')}</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          <span className="font-bold text-forest-950 dark:text-cream-50 flex items-center gap-1">
            <Coins className="w-3.5 h-3.5 text-terracotta-600 dark:text-terracotta-400" />
            <span>{isEn ? 'Green Economy Studio' : 'Kinh Tế Xanh & Nông Nghiệp Đô Thị'}</span>
          </span>
        </nav>
      </div>

      {/* Main Studio Content */}
      <main className="flex-1">
        <MonetizationSection />

        {/* AEO / SEO FAQ Section */}
        <section className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 pb-12 print:hidden">
          <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-5 sm:p-7 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-herbal-600 dark:text-emerald-400" />
              <h2 className="font-serif font-bold text-lg sm:text-xl text-forest-950 dark:text-cream-50">
                {isEn
                  ? 'Frequently Asked Questions — Urban Green Economy'
                  : 'Câu Hỏi Thường Gặp Về Kinh Tế Vườn Đô Thị'}
              </h2>
            </div>

            <div className="space-y-2.5">
              {hubFaqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-2xl border border-forest-100 dark:border-slate-800 bg-cream-50/70 dark:bg-charcoal-800/60 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-forest-950 dark:text-cream-50"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-3.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-forest-100/70 dark:border-slate-800 pt-2.5">
                        {faq.a}
                      </div>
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
