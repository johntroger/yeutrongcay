import React, { useMemo, useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { Home, ChevronRight, Stethoscope, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import type { UserProfile } from '../types/index.ts';
import { PlantClinicSection } from '../components/PlantClinicSection.tsx';
import { CLINIC_TAB_PATHS, type ClinicTabId } from '../features/clinic/ClinicHeader.tsx';
import { useSEO } from '../utils/useSEO.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { PLANT_DISEASES } from '../data/plantDiseases.ts';
import { tx } from '../utils/localeUtils.ts';

interface ClinicPageProps {
  currentUser?: UserProfile | null;
  initialTab?: ClinicTabId;
}

export const ClinicPage: React.FC<ClinicPageProps> = ({ currentUser, initialTab = 'studio' }) => {
  const { t, isEn } = useLanguage();
  const [searchParams] = useSearchParams();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Backwards compatibility: redirect old ?tab= links to dedicated URLs
  const legacyTabParam = searchParams.get('tab');
  if (legacyTabParam === 'encyclopedia') {
    return <Navigate to={CLINIC_TAB_PATHS.encyclopedia} replace />;
  }
  if (legacyTabParam === 'history') {
    return <Navigate to={CLINIC_TAB_PATHS.history} replace />;
  }
  if (legacyTabParam === 'community') {
    return <Navigate to={CLINIC_TAB_PATHS.community} replace />;
  }

  const tabMeta = useMemo(() => {
    const map: Record<
      ClinicTabId,
      {
        titleVi: string;
        titleEn: string;
        descVi: string;
        descEn: string;
        crumbVi: string;
        crumbEn: string;
        canonical: string;
      }
    > = {
      studio: {
        titleVi: `Phòng Khám AI — Bác Sĩ Cây Trồng Đô Thị (${PLANT_DISEASES.length}+ Bệnh) | Yêu Trồng Cây`,
        titleEn: `AI Plant Clinic Studio — ${PLANT_DISEASES.length}+ Disease Diagnostics | Yeu Trong Cay`,
        descVi:
          `Chẩn đoán miễn phí ${PLANT_DISEASES.length}+ bệnh cây ban công sân thượng tức thì: hỗ trợ AI Thị Giác đa góc (Cloudflare / Gemini 2.5), chẩn đoán phân biệt Top 3 và phác đồ hữu cơ chuẩn H15.`,
        descEn:
          `Free instant urban plant diagnostics across ${PLANT_DISEASES.length}+ diseases with optional Cloudflare / Gemini 2.5 multi-photo Vision AI, differential diagnosis, and H15 organic protocols.`,
        crumbVi: 'Phòng Khám AI',
        crumbEn: 'AI Clinic Studio',
        canonical: `https://yeutrongcay.com${CLINIC_TAB_PATHS.studio}`,
      },
      encyclopedia: {
        titleVi: 'Kho Bệnh Cây & Máy Tính Pha Chế Phẩm Hữu Cơ H15 | Yêu Trồng Cây',
        titleEn: 'Plant Disease Atlas & H15 Organic Dosage Calculator | Yeu Trong Cay',
        descVi:
          `Tra cứu ${PLANT_DISEASES.length} hồ sơ sâu bệnh, nấm hại, thiếu dinh dưỡng & rối loạn môi trường kèm ảnh thật/minh họa chuẩn, bộ lọc sidebar TMĐT và máy tính chia liều 6 chế phẩm hữu cơ H15.`,
        descEn:
          `Browse ${PLANT_DISEASES.length} urban plant disease profiles with e-commerce sidebar filters, real/AI reference covers, and an interactive H15 organic remedy dosage calculator.`,
        crumbVi: 'Kho Bệnh & Pha Chế',
        crumbEn: 'Disease Atlas & H15 Mixer',
        canonical: `https://yeutrongcay.com${CLINIC_TAB_PATHS.encyclopedia}`,
      },
      history: {
        titleVi: 'Sổ Khám Bệnh Cây & Lộ Trình Hồi Phục 14 Ngày | Yêu Trồng Cây',
        titleEn: 'Plant Health Log & 14-Day Recovery Tracker | Yeu Trong Cay',
        descVi:
          'Lưu trữ hồ sơ khám bệnh cây ban công cục bộ, tích chọn tiến độ điều trị từng mốc Ngày 1–14, in phiếu khám và đồng bộ sang Nhật Ký Vườn Số.',
        descEn:
          'Save plant diagnosis records locally, check off 14-day organic recovery milestones, print prescription cards, and log updates to your Digital Garden.',
        crumbVi: 'Sổ Khám Bệnh',
        crumbEn: 'Health Log',
        canonical: `https://yeutrongcay.com${CLINIC_TAB_PATHS.history}`,
      },
      community: {
        titleVi: 'Hội Quán Nhà Vườn — Hỏi Đáp Ca Bệnh Thực Tế | Yêu Trồng Cây',
        titleEn: 'Community Gardeners Clinic Club — Real Cases & Remedies | Yeu Trong Cay',
        descVi:
          'Cộng đồng chia sẻ ca bệnh cây trồng thực tế 3 miền: lọc theo vùng miền/trạng thái đã kiểm chứng, phóng to ảnh lá bệnh và thảo luận kinh nghiệm hữu cơ an toàn.',
        descEn:
          'Real-world balcony & rooftop plant cases across Vietnam with regional/verified filters, zoomable leaf photos, and community-tested organic remedies.',
        crumbVi: 'Hội Quán Nhà Vườn',
        crumbEn: 'Community Club',
        canonical: `https://yeutrongcay.com${CLINIC_TAB_PATHS.community}`,
      },
    };
    return map[initialTab];
  }, [initialTab]);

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
              a: 'Open the "Atlas & H15 Mixer" page (/bac-si-cay-trong/kho-benh-pha-che) or click any linked recipe button on your diagnosis card to enter your sprayer volume (0.5L to 50L) and get exact ml/gram amounts.',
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
              a: 'Hãy mở mục "Kho Bệnh & Pha Chế" (/bac-si-cay-trong/kho-benh-pha-che) hoặc bấm nút công thức ngay trong kết quả chẩn đoán, chọn dung tích bình (0.5L – 50L) để máy tính quy đổi chính xác số ml/gam và thời gian cách ly thu hoạch.',
            },
          ],
    [isEn]
  );

  const jsonLdSchemas = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: isEn ? tabMeta.crumbEn : tabMeta.crumbVi,
        url: tabMeta.canonical,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'All',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'VND',
        },
        description: isEn ? tabMeta.descEn : tabMeta.descVi,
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
            name: tx({ vi: "Bác Sĩ Cây Trồng", en: "Urban Plant Doctor Clinic", zh: "都市植物医生诊所" }),
            item: 'https://yeutrongcay.com/bac-si-cay-trong',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: isEn ? tabMeta.crumbEn : tabMeta.crumbVi,
            item: tabMeta.canonical,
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
    [clinicFaqs, isEn, tabMeta]
  );

  useSEO({
    title: isEn ? tabMeta.titleEn : tabMeta.titleVi,
    description: isEn ? tabMeta.descEn : tabMeta.descVi,
    canonicalUrl: tabMeta.canonical,
    jsonLdSchemas,
  });

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-charcoal-950 flex flex-col transition-colors duration-200">
      {/* Breadcrumb Navigation */}
      <div className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 pt-6 w-full print:hidden">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-forest-700 dark:text-slate-300"
        >
          <Link
            to="/"
            className="hover:text-forest-950 dark:hover:text-white flex items-center gap-1 transition"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{t('plantDetail.breadcrumbHome')}</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          <Link
            to="/bac-si-cay-trong"
            className="hover:text-forest-950 dark:hover:text-white flex items-center gap-1 transition"
          >
            <Stethoscope className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
            <span>{tx({ vi: "Bác Sĩ Cây Trồng", en: "Urban Plant Doctor", zh: "植物医生" })}</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          <span className="font-bold text-forest-950 dark:text-cream-50">
            {isEn ? tabMeta.crumbEn : tabMeta.crumbVi}
          </span>
        </nav>
      </div>

      {/* Main Dedicated Content */}
      <main className="flex-1">
        <PlantClinicSection currentUser={currentUser} activeTabOverride={initialTab} />

        {/* AEO / SEO FAQ Section */}
        <section className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 pb-12 print:hidden">
          <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-5 sm:p-7 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-herbal-600 dark:text-emerald-400" />
              <h2 className="font-serif font-bold text-lg sm:text-xl text-forest-950 dark:text-cream-50">
                {tx({ vi: "Câu Hỏi Thường Gặp Về Bác Sĩ Cây Trồng", en: "Frequently Asked Questions — Urban Plant Clinic", zh: "常见问题 — 植物医生诊所" })}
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
