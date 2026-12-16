import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight, Stethoscope, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import type { UserProfile } from '../types/index.ts';
import { PlantClinicSection } from '../components/PlantClinicSection.tsx';
import { useSEO } from '../utils/useSEO.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { PLANT_DISEASES } from '../data/plantDiseases.ts';

interface ClinicPageProps {
  currentUser?: UserProfile | null;
}

export const ClinicPage: React.FC<ClinicPageProps> = ({ currentUser }) => {
  const { t, isEn } = useLanguage();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const clinicFaqs = useMemo(
    () =>
      isEn
        ? [
            {
              q: 'Do I need an API key to use the Urban Plant Doctor Clinic?',
              a: `No. Our built-in ${PLANT_DISEASES.length}-disorder agronomic engine works 100% free and instantaneously with no API key required. If you want Vision AI to inspect up to 3 leaf photos directly, you can optionally connect your own free Google Gemini 2.5 Flash key.`,
            },
            {
              q: 'Are the recommended remedies safe for edible herbs and balcony fruit trees?',
              a: 'Yes. Every treatment strictly follows Yêu Trồng Cây H15 Biosecurity standards using organic remedies such as emulsified Neem oil, Garlic-Chili-Ginger extract, baking soda, potassium soap, and Trichoderma—never toxic synthetic pesticides.',
            },
            {
              q: 'Are my uploaded plant photos stripped of GPS location data?',
              a: 'Yes. Before uploading, the browser strips all EXIF metadata (including home GPS coordinates), converts photos to WebP, and adds a protective watermark.',
            },
            {
              q: 'How do I measure the exact ml of Neem oil or Trichoderma for my sprayer?',
              a: 'Open the "Atlas & H15 Mixer" tab or click any linked recipe button on your diagnosis card to enter your sprayer volume (0.5L to 50L) and get exact ml/gram amounts.',
            },
          ]
        : [
            {
              q: 'Tôi có cần API Key mới khám được bệnh cây không?',
              a: `Không bắt buộc. Động cơ Nông học ${PLANT_DISEASES.length} bệnh tích hợp sẵn chạy hoàn toàn miễn phí ngay lập tức. Nếu muốn AI Thị Giác đọc trực tiếp tối đa 3 ảnh chụp lá/gốc, bạn có thể tùy chọn gắn Google Gemini 2.5 Flash Key miễn phí của cá nhân.`,
            },
            {
              q: 'Phác đồ điều trị có an toàn cho rau thơm, cây ăn quả ban công không?',
              a: 'Có. Mọi phác đồ đều tuân thủ chuẩn Sinh học H15 (Dầu Neem nhũ hóa, Dịch Tỏi-Ớt-Gừng, Baking Soda thực phẩm, Xà phòng Kali, nấm Trichoderma), tuyệt đối không gợi ý hóa chất bảo vệ thực vật độc hại hay thuốc bị cấm.',
            },
            {
              q: 'Ảnh chụp sân thượng/ban công tải lên có bị lộ tọa độ GPS nhà riêng không?',
              a: 'Không. Ngay tại trình duyệt của bạn, hệ thống tự động tẩy sạch toàn bộ dữ liệu EXIF GPS, chuyển sang định dạng WebP nhẹ và gắn dấu bản quyền bảo vệ trước khi lưu.',
            },
            {
              q: 'Làm sao để chia liều pha Dầu Neem hay Trichoderma đúng với dung tích bình xịt?',
              a: 'Hãy chuyển sang tab "Kho Bệnh & Pha Chế" hoặc bấm nút công thức ngay trong kết quả chẩn đoán, chọn dung tích bình (0.5L – 50L) để máy tính quy đổi chính xác số ml/gam và thời gian cách ly thu hoạch.',
            },
          ],
    [isEn]
  );

  const jsonLdSchemas = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: isEn
          ? 'Urban Plant Doctor Clinic (AI & H15 Organic)'
          : 'Bác Sĩ Cây Trồng Đô Thị (AI & Hữu Cơ H15)',
        url: 'https://yeutrongcay.com/bac-si-cay-trong',
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'All',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'VND',
        },
        description: isEn
          ? `Diagnose ${PLANT_DISEASES.length} urban balcony & rooftop plant diseases with differential diagnosis, H15 organic dosage calculator, and 14-day recovery tracking.`
          : `Chẩn đoán ${PLANT_DISEASES.length} bệnh cây ban công & sân thượng với chẩn đoán phân biệt, máy tính pha chế phẩm hữu cơ H15 và sổ theo dõi hồi phục 14 ngày.`,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isEn ? 'Home' : 'Trang chủ',
            item: 'https://yeutrongcay.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isEn ? 'Urban Plant Doctor Clinic' : 'Bác Sĩ Cây Trồng Đô Thị',
            item: 'https://yeutrongcay.com/bac-si-cay-trong',
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: clinicFaqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
    [clinicFaqs, isEn]
  );

  useSEO({
    title: isEn
      ? 'Urban Plant Doctor Clinic - 32+ Disease Diagnostics & H15 Organic Remedies | Yeu Trong Cay'
      : 'Bác Sĩ Cây Trồng AI & Phác Đồ Hữu Cơ H15 (32+ Bệnh) | Yêu Trồng Cây',
    description: isEn
      ? 'Free instant urban plant diagnostics across 32+ diseases, multi-photo Gemini 2.5 Vision AI, H15 organic dosage calculator, and 14-day recovery tracker.'
      : 'Chẩn đoán miễn phí 32+ bệnh cây ban công sân thượng tức thì: AI Thị Giác đa góc (Gemini 2.5), máy tính liều pha chế phẩm hữu cơ H15, sổ theo dõi 14 ngày & Hội Quán nhà vườn.',
    canonicalUrl: 'https://yeutrongcay.com/bac-si-cay-trong',
    jsonLdSchemas,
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
            <Stethoscope className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
            <span>{isEn ? 'Urban Plant Doctor Clinic' : 'Bác Sĩ Cây Trồng Đô Thị'}</span>
          </span>
        </nav>
      </div>

      {/* Main Dedicated Content */}
      <main className="flex-1">
        <PlantClinicSection currentUser={currentUser} />

        {/* AEO / SEO FAQ Section */}
        <section className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 pb-12 print:hidden">
          <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-5 sm:p-7 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-herbal-600 dark:text-emerald-400" />
              <h2 className="font-serif font-bold text-lg sm:text-xl text-forest-950 dark:text-cream-50">
                {isEn
                  ? 'Frequently Asked Questions — Urban Plant Clinic'
                  : 'Câu Hỏi Thường Gặp Về Bác Sĩ Cây Trồng'}
              </h2>
            </div>

            <div className="divide-y divide-forest-100 dark:divide-slate-800">
              {clinicFaqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={idx} className="py-3 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-bold text-forest-950 dark:text-cream-100 hover:text-herbal-700 dark:hover:text-emerald-400 transition"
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
