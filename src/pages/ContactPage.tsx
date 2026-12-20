import React from 'react';
import { Link } from 'react-router-dom';
import { ContactSection } from '../components/ContactSection.tsx';
import { useSEO } from '../utils/useSEO.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { Home, ChevronRight, MessageCircle } from 'lucide-react';
import { tx } from '../utils/localeUtils.ts';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();

  useSEO({
    title: tx({ vi: "Liên Hệ & Đóng Góp Tri Thức Thực Vật | Yêu Trồng Cây", en: "Contact & Botanical Knowledge Contribution | Yeu Trong Cay", zh: "联系与植物学知识贡献 | YeuTrongCay" }),
    description: tx({ vi: "Kênh liên hệ chính thức của cộng đồng Yêu Trồng Cây. Góp ý chuyên môn dược học, đề xuất bảo tồn nguồn gen bản địa hoặc kết nối hợp tác.", en: "Official contact channel for Yeu Trong Cay community. Botanical feedback, indigenous genetic conservation, and nursery partnerships.", zh: "YeuTrongCay 社区官方联系渠道。植物学专业反馈、本土基因库保护及苗圃合作。" }),
  });

  return (
    <div className="min-h-screen bg-cream-100 flex flex-col">
      {/* Breadcrumb Navigation */}
      <div className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 pt-6 w-full">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-forest-700">
          <Link to="/" target="_blank" rel="noopener noreferrer" className="hover:text-forest-950 flex items-center gap-1 transition">
            <Home className="w-3.5 h-3.5" />
            <span>{t('plantDetail.breadcrumbHome')}</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-forest-400 shrink-0" />
          <span className="font-bold text-forest-950 flex items-center gap-1">
            <MessageCircle className="w-3.5 h-3.5 text-forest-700" />
            <span>{tx({ vi: "Liên Hệ & Hợp Tác", en: "Contact & Collaboration", zh: "联系与合作" })}</span>
          </span>
        </nav>
      </div>

      {/* Main Dedicated Content */}
      <main className="flex-1">
        <ContactSection />
      </main>
    </div>
  );
};
