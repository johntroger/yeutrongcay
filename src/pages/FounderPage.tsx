import React from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  ExternalLink,
  ArrowUpRight,
  Globe,
  Sparkles,
  Building2,
  FileText,
  Mail,
  Sprout,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useSEO } from '../utils/useSEO.ts';
import { tx } from '../utils/localeUtils.ts';

interface TimelineItem {
  periodVi: string;
  periodEn: string;
  roleVi: string;
  roleEn: string;
  orgVi: string;
  orgEn: string;
  deptVi?: string;
  deptEn?: string;
  locationVi: string;
  locationEn: string;
  isCurrent?: boolean;
}

const ACADEMIC_AND_LEADERSHIP: TimelineItem[] = [
  {
    periodVi: '10/2025 – Hiện tại',
    periodEn: 'Oct 2025 – Present',
    roleVi: 'Phó Trưởng Bộ môn Kinh tế số',
    roleEn: 'Deputy Head of Digital Economics Department',
    orgVi: 'Trường Đại học Nguyễn Tất Thành (NTTU)',
    orgEn: 'Nguyen Tat Thanh University (NTTU)',
    deptVi: 'Khoa Quản trị Kinh doanh',
    deptEn: 'Faculty of Business Administration',
    locationVi: 'TP. Hồ Chí Minh, Việt Nam',
    locationEn: 'Ho Chi Minh City, Vietnam',
    isCurrent: true,
  },
  {
    periodVi: '08/2022 – Hiện tại',
    periodEn: 'Aug 2022 – Present',
    roleVi: 'Giảng viên cơ hữu ngành Digital Marketing',
    roleEn: 'Full-time Lecturer in Digital Marketing',
    orgVi: 'Trường Đại học Nguyễn Tất Thành (NTTU)',
    orgEn: 'Nguyen Tat Thanh University (NTTU)',
    deptVi: 'Khoa Quản trị Kinh doanh',
    deptEn: 'Faculty of Business Administration',
    locationVi: 'TP. Hồ Chí Minh, Việt Nam',
    locationEn: 'Ho Chi Minh City, Vietnam',
    isCurrent: true,
  },
  {
    periodVi: '02/2021 – Hiện tại',
    periodEn: 'Feb 2021 – Present',
    roleVi: 'Nhà sáng lập & Biên tập viên',
    roleEn: 'Founder & Editor',
    orgVi: 'VNEconomics (vneconomics.com)',
    orgEn: 'VNEconomics (vneconomics.com)',
    deptVi: 'Nền tảng nghiên cứu & giáo dục mở về Kinh tế số',
    deptEn: 'Open Research & Educational Platform on Digital Economics',
    locationVi: 'TP. Hồ Chí Minh, Việt Nam',
    locationEn: 'Ho Chi Minh City, Vietnam',
    isCurrent: true,
  },
];

const INDUSTRY_EXPERIENCE: TimelineItem[] = [
  {
    periodVi: '11/2021 – 06/2022',
    periodEn: 'Nov 2021 – Jun 2022',
    roleVi: 'Senior Digital Marketing Specialist',
    roleEn: 'Senior Digital Marketing Specialist',
    orgVi: 'KPMG Việt Nam',
    orgEn: 'KPMG Vietnam',
    deptVi: 'Marketing & Communications',
    deptEn: 'Marketing & Communications',
    locationVi: 'TP. Hồ Chí Minh, Việt Nam',
    locationEn: 'Ho Chi Minh City, Vietnam',
  },
  {
    periodVi: '11/2020 – 11/2021',
    periodEn: 'Nov 2020 – Nov 2021',
    roleVi: 'Digital Marketing & Association Specialist',
    roleEn: 'Digital Marketing & Association Specialist',
    orgVi: 'Công ty Cổ phần VeXeRe',
    orgEn: 'VeXeRe Joint Stock Company',
    deptVi: 'Marketing Department (SaaS & Platform)',
    deptEn: 'Marketing Department (SaaS & Platform)',
    locationVi: 'TP. Hồ Chí Minh, Việt Nam',
    locationEn: 'Ho Chi Minh City, Vietnam',
  },
  {
    periodVi: '10/2017 – 04/2020',
    periodEn: 'Oct 2017 – Apr 2020',
    roleVi: 'Senior Digital Planning Officer',
    roleEn: 'Senior Digital Planning Officer',
    orgVi: 'Công ty Cho thuê Tài chính Quốc tế Chailease',
    orgEn: 'Chailease International Leasing Co., Ltd.',
    deptVi: 'Marketing & Planning Department',
    deptEn: 'Marketing & Planning Department',
    locationVi: 'TP. Hồ Chí Minh, Việt Nam',
    locationEn: 'Ho Chi Minh City, Vietnam',
  },
  {
    periodVi: '12/2016 – 09/2017',
    periodEn: 'Dec 2016 – Sep 2017',
    roleVi: 'Marketing Executive',
    roleEn: 'Marketing Executive',
    orgVi: 'Prime Group',
    orgEn: 'Prime Group',
    deptVi: 'Marketing Department',
    deptEn: 'Marketing Department',
    locationVi: 'TP. Hồ Chí Minh, Việt Nam',
    locationEn: 'Ho Chi Minh City, Vietnam',
  },
];

const EDUCATION_ITEMS = [
  {
    period: '2014 – 2017',
    degreeVi: 'Thạc sĩ Quản trị Kinh doanh (MBA)',
    degreeEn: 'Master of Business Administration (MBA) in Business Administration & Management',
    schoolVi: 'Đại học Kinh tế TP. Hồ Chí Minh (UEH)',
    schoolEn: 'University of Economics Ho Chi Minh City (UEH)',
    deptVi: 'Khoa Quản trị Kinh doanh',
    deptEn: 'School of Business Administration',
  },
  {
    period: '2010 – 2014',
    degreeVi: 'Cử nhân Quản trị Kinh doanh',
    degreeEn: 'Bachelor of Business Administration & Management',
    schoolVi: 'Đại học Kinh tế TP. Hồ Chí Minh (UEH)',
    schoolEn: 'University of Economics Ho Chi Minh City (UEH)',
    deptVi: 'Khoa Quản trị Kinh doanh',
    deptEn: 'School of Business Administration',
  },
];

const PUBLICATIONS = [
  {
    year: '2026',
    typeVi: 'Sách chuyên khảo',
    typeEn: 'Book',
    title: 'Thập kỷ Tài sản số Việt Nam: Pháp lý, Quản trị, Giáo dục, Marketing',
    venueVi: 'VNEconomics Publishing',
    venueEn: 'VNEconomics Publishing',
    url: 'https://vneconomics.com/product/thap-ky-tai-san-so-viet-nam-phap-ly-quan-tri-giao-duc-marketing/',
  },
  {
    year: '2023',
    typeVi: 'Chương sách giáo trình',
    typeEn: 'Book Chapter',
    title: 'Chapter 9: Digital Marketing',
    venueVi: 'Giáo trình Nguyên lý Marketing (Principles of Marketing)',
    venueEn: 'Principles of Marketing',
  },
  {
    year: '2022',
    typeVi: 'Bài báo khoa học',
    typeEn: 'Journal Article',
    title: 'Ứng dụng mạng xã hội trong việc định hướng dư luận sinh viên tại các trường đại học ở Việt Nam',
    venueVi: 'Tạp chí Khoa học và Công nghệ - Trường Đại học Nguyễn Tất Thành',
    venueEn: 'Journal of Science and Technology - Nguyen Tat Thanh University',
    doi: '10.55401/75z0j675',
    url: 'https://jst.ntt.edu.vn/index.php/jst/article/view/80',
  },
];

const RESEARCH_KEYWORDS = [
  'Digital Marketing',
  'Digital Economy',
  'E-Commerce',
  'Consumer Behavior',
  'Social Media Marketing',
  'Search Engine Optimization (SEO)',
  'Blockchain & Digital Assets',
  'AI & Marketing Automation',
  'Higher Education Accreditation',
];

const EXTERNAL_PROFILES = [
  {
    label: 'ORCID',
    sublabel: '0009-0003-9206-916X',
    url: 'https://orcid.org/0009-0003-9206-916X',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
  },
  {
    label: 'Google Scholar',
    sublabel: 'Citations & Publications',
    url: 'https://scholar.google.com/citations?user=e-69HSYAAAAJ&hl=en',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800',
  },
  {
    label: 'LinkedIn',
    sublabel: 'in/tranthanhtung37',
    url: 'https://www.linkedin.com/in/tranthanhtung37/',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800',
  },
  {
    label: 'VNEconomics',
    sublabel: 'vneconomics.com',
    url: 'https://vneconomics.com',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800',
  },
  {
    label: 'NTTU — Bộ môn Kinh tế số',
    sublabel: 'fba.ntt.edu.vn/kinh-te-so',
    url: 'https://fba.ntt.edu.vn/kinh-te-so/',
    badgeClass: 'bg-forest-50 text-forest-800 border-forest-200 dark:bg-charcoal-800 dark:text-cream-100 dark:border-forest-700',
  },
];

export const FounderPage: React.FC = () => {
  const { isEn, language } = useLanguage();

  useSEO({
    title: tx({ vi: "ThS. Trần Thanh Tùng — Nhà Sáng Lập & Quản Trị | Yêu Trồng Cây", en: "Tran Thanh Tung, MBA — Founder & Admin | Yeu Trong Cay", zh: "Tran Thanh Tung, MBA — 创始人兼管理员 | YeuTrongCay" }),
    description: tx({ vi: "Hồ sơ ThS. Trần Thanh Tùng — Nhà sáng lập & Quản trị viên Yêu Trồng Cây (yeutrongcay.com), Phó Trưởng Bộ môn Kinh tế số (ĐH Nguyễn Tất Thành) và Nhà sáng lập VNEconomics.", en: "Profile of Tran Thanh Tung, MBA — Founder & Admin of Yeu Trong Cay (yeutrongcay.com), Deputy Head of Digital Economics Department at Nguyen Tat Thanh University, and Founder of VNEconomics.", zh: "Tran Thanh Tung, MBA 的个人资料 — YeuTrongCay (yeutrongcay.com) 创始人兼管理员、阮惠大学数字经济系副主任及 VNEconomics 创始人。" }),
    canonicalUrl: 'https://yeutrongcay.com/founder',
    ogImage: 'https://yeutrongcay.com/images/founder/tran-thanh-tung.jpg',
    keywords: RESEARCH_KEYWORDS,
    jsonLdSchemas: [{
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Trần Thanh Tùng',
      alternateName: ['Tran Thanh Tung', 'Tung Thanh Tran', 'Tung Tran'],
      honorificPrefix: 'MBA',
      url: 'https://yeutrongcay.com/founder',
      image: 'https://yeutrongcay.com/images/founder/tran-thanh-tung.jpg',
      jobTitle: 'Deputy Head of Digital Economics Department & Founder of Yêu Trồng Cây',
      worksFor: [
        {
          '@type': 'Organization',
          name: 'Nguyen Tat Thanh University',
          url: 'https://fba.ntt.edu.vn/kinh-te-so/',
        },
        {
          '@type': 'Organization',
          name: 'Yêu Trồng Cây',
          url: 'https://yeutrongcay.com/',
        },
        {
          '@type': 'Organization',
          name: 'VNEconomics',
          url: 'https://vneconomics.com/',
        },
      ],
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'University of Economics Ho Chi Minh City (UEH)',
      },
      sameAs: [
        'https://orcid.org/0009-0003-9206-916X',
        'https://scholar.google.com/citations?user=e-69HSYAAAAJ&hl=en',
        'https://www.linkedin.com/in/tranthanhtung37/',
        'https://vneconomics.com',
        'https://fba.ntt.edu.vn/kinh-te-so/',
      ],
    }],
  });

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-charcoal-950 text-charcoal-900 dark:text-cream-100 pb-20 transition-colors">
      {/* Breadcrumb */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-forest-700 dark:text-forest-300">
          <Link to="/" className="hover:text-forest-950 dark:hover:text-white flex items-center gap-1 transition">
            <Home className="w-3.5 h-3.5" />
            <span>{tx({ vi: "Trang chủ", en: "Home", zh: "首页" })}</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-forest-400" />
          <span className="font-bold text-forest-950 dark:text-cream-50">
            {tx({ vi: "Nhà sáng lập & Admin", en: "Founder & Admin", zh: "创始人兼管理员" })}
          </span>
        </nav>
      </div>

      {/* Hero Profile Card */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
        <div className="bg-gradient-to-br from-forest-950 via-forest-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-forest-800 relative overflow-hidden">
          <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row items-center md:items-start gap-7 relative z-10">
            {/* Portrait */}
            <div className="shrink-0">
              <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl overflow-hidden border-2 border-emerald-400/50 shadow-2xl bg-forest-900">
                <img
                  src="/images/founder/tran-thanh-tung.jpg"
                  alt={tx({ vi: "ThS. Trần Thanh Tùng — Nhà sáng lập & Quản trị viên Yêu Trồng Cây", en: "Tran Thanh Tung, MBA — Founder & Admin of Yeu Trong Cay", zh: "Tran Thanh Tung, MBA — YeuTrongCay 创始人兼管理员" })}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Identity & Summary */}
            <div className="flex-1 text-center md:text-left space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                <Sprout className="w-3.5 h-3.5" />
                <span>{tx({ vi: "Nhà Sáng Lập & Quản Trị Viên — Yêu Trồng Cây", en: "Founder & Administrator — Yeu Trong Cay", zh: "创始人兼管理员 — YeuTrongCay" })}</span>
              </div>

              <div>
                <h1 className="text-2xl sm:text-4xl font-serif font-bold tracking-tight text-white">
                  {tx({ vi: "ThS. Trần Thanh Tùng", en: "Tran Thanh Tung, MBA", zh: "陈清松，工商管理硕士" })}
                </h1>
                <p className="text-xs sm:text-sm text-emerald-200/90 mt-1 font-medium">
                  {tx({ vi: "Phó Trưởng Bộ môn Kinh tế số · Giảng viên cơ hữu Khoa Quản trị Kinh doanh, ĐH Nguyễn Tất Thành (NTTU)", en: "Deputy Head of Digital Economics Department & Full-time Lecturer at Nguyen Tat Thanh University (NTTU)", zh: "阮达培大学数字经济系副主任兼全职讲师" })}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1">
                <a
                  href="https://orcid.org/0009-0003-9206-916X"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-mono text-emerald-200 transition"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>ORCID: 0009-0003-9206-916X</span>
                  <ExternalLink className="w-3 h-3 opacity-75" />
                </a>

                <a
                  href="mailto:yeutrongcay@gmail.com"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs text-forest-100 transition"
                >
                  <Mail className="w-3.5 h-3.5 text-emerald-400" />
                  <span>yeutrongcay@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Biography */}
        <section className="bg-white dark:bg-charcoal-900 rounded-3xl p-6 sm:p-8 border border-forest-100 dark:border-forest-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5 border-b border-forest-100 dark:border-forest-800 pb-3">
            <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-lg sm:text-xl font-serif font-bold text-forest-950 dark:text-cream-50">
              {tx({ vi: "Tiểu Sử Học Thuật & Kinh Nghiệm", en: "Academic & Industry Biography", zh: "学术与行业传记" })}
            </h2>
          </div>

          <div className="space-y-3 text-sm text-forest-800 dark:text-forest-200 leading-relaxed">
            {language === 'zh' ? (
              <>
                <p>
                  <strong>Tran Thanh Tung, MBA</strong>，现任越南胡志明市<strong>阮必成大学 (Nguyen Tat Thanh University, NTTU)</strong> 工商管理学院数字经济系副主任及全职讲师。他拥有<strong>胡志明市经济大学 (UEH)</strong> 工商管理硕士 (MBA) 及工商管理学士学位。
                </p>
                <p>
                  在投身高校教学与学术研究之前，他在跨国企业与科技公司积累了十余年的数字营销、营销战略与客户数据分析 (CRM/Analytics) 管理经验，曾任职于 <strong>KPMG Vietnam</strong>、<strong>Chailease International Leasing</strong>、<strong>VeXeRe</strong> 与 <strong>Prime Group</strong>。
                </p>
                <p>
                  在 NTTU，他负责数字经济专业课程体系设计，并积极参与高等教育质量保障与专业认证工作（依据越南教育培训部第 04、17 号通告及 UPM 标准）。他同时是面向数字经济与新兴技术的开放教育平台 <strong>VNEconomics</strong> (vneconomics.com) 的创始人，以及 <strong>YeuTrongCay</strong> (yeutrongcay.com) 的创始人兼管理员，致力于将数字技术与结构化知识体系应用于都市农业与本土植物保护。
                </p>
              </>
            ) : isEn ? (
              <>
                <p>
                  <strong>Tran Thanh Tung, MBA</strong>, is the Deputy Head of the Digital Economics Department and a full-time Lecturer in the Faculty of Business Administration at <strong>Nguyen Tat Thanh University (NTTU)</strong>, Ho Chi Minh City, Vietnam. He holds a Master of Business Administration (MBA) and a Bachelor of Business Administration from the <strong>University of Economics Ho Chi Minh City (UEH)</strong>.
                </p>
                <p>
                  Prior to his academic career, he accumulated over a decade of industry leadership experience in digital marketing, marketing strategy, and CRM/analytics at leading multinational and technology enterprises, including <strong>KPMG Vietnam</strong>, <strong>Chailease International Leasing</strong>, <strong>VeXeRe</strong>, and <strong>Prime Group</strong>.
                </p>
                <p>
                  At NTTU, he leads curriculum design for the Digital Economy program and actively contributes to higher education quality assurance and program accreditations (MOET Circulars 04 &amp; 17, and UPM standards). He is the Founder of <strong>VNEconomics</strong> (vneconomics.com), an open educational platform dedicated to digital economics and emerging technologies, and the Founder &amp; Administrator of <strong>Yêu Trồng Cây</strong> (yeutrongcay.com), applying digital technology and structured knowledge architecture to urban agriculture and native plant conservation.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>ThS. Trần Thanh Tùng (Tran Thanh Tung, MBA)</strong> hiện là Phó Trưởng Bộ môn Kinh tế số và Giảng viên cơ hữu tại Khoa Quản trị Kinh doanh, <strong>Trường Đại học Nguyễn Tất Thành (NTTU)</strong>, TP. Hồ Chí Minh. Ông tốt nghiệp Thạc sĩ Quản trị Kinh doanh (MBA) và Cử nhân Quản trị Kinh doanh tại <strong>Đại học Kinh tế TP. Hồ Chí Minh (UEH)</strong>.
                </p>
                <p>
                  Trước khi gắn bó với sự nghiệp giảng dạy và nghiên cứu học thuật, ông có hơn 10 năm kinh nghiệm điều hành và triển khai chuyên sâu trong lĩnh vực Digital Marketing, chiến lược tiếp thị và phân tích dữ liệu khách hàng (CRM/Analytics) tại các tập đoàn đa quốc gia và doanh nghiệp công nghệ hàng đầu như <strong>KPMG Việt Nam</strong>, <strong>Chailease International Leasing</strong>, <strong>VeXeRe</strong> và <strong>Prime Group</strong>.
                </p>
                <p>
                  Tại NTTU, ông phụ trách thiết kế chương trình đào tạo ngành Kinh tế số và tham gia công tác đảm bảo chất lượng, kiểm định chương trình đào tạo đại học (theo Thông tư 04, Thông tư 17 của Bộ GD&amp;ĐT và chuẩn UPM). Ông đồng thời là Nhà sáng lập <strong>VNEconomics</strong> (vneconomics.com) — nền tảng giáo dục mở về kinh tế số và công nghệ mới — và Nhà sáng lập, Quản trị viên <strong>Yêu Trồng Cây</strong> (yeutrongcay.com) nhằm ứng dụng công nghệ số và tri thức chuẩn hóa vào nông nghiệp đô thị, bảo tồn thực vật bản địa.
                </p>
              </>
            )}
          </div>
        </section>

        {/* Academic & Leadership + Industry Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Academic & Platform Leadership */}
          <section className="bg-white dark:bg-charcoal-900 rounded-3xl p-6 sm:p-7 border border-forest-100 dark:border-forest-800 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5 border-b border-forest-100 dark:border-forest-800 pb-3">
              <Building2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-lg font-serif font-bold text-forest-950 dark:text-cream-50">
                {tx({ vi: "Công Tác Học Thuật & Sáng Lập", en: "Academic & Founder Roles", zh: "学术与创始人职务" })}
              </h2>
            </div>

            <div className="space-y-4">
              {ACADEMIC_AND_LEADERSHIP.map((item, idx) => (
                <div key={idx} className="relative pl-5 border-l-2 border-emerald-500/40 space-y-1">
                  <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                    {isEn ? item.periodEn : item.periodVi}
                  </span>
                  <h3 className="text-sm font-bold text-forest-950 dark:text-cream-50">
                    {isEn ? item.roleEn : item.roleVi}
                  </h3>
                  <p className="text-xs font-semibold text-forest-700 dark:text-forest-300">
                    {isEn ? item.orgEn : item.orgVi}
                  </p>
                  {item.deptVi && (
                    <p className="text-xs text-forest-600/80 dark:text-forest-400">
                      {isEn ? item.deptEn : item.deptVi} · {isEn ? item.locationEn : item.locationVi}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Prior Industry Experience */}
          <section className="bg-white dark:bg-charcoal-900 rounded-3xl p-6 sm:p-7 border border-forest-100 dark:border-forest-800 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5 border-b border-forest-100 dark:border-forest-800 pb-3">
              <Briefcase className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <h2 className="text-lg font-serif font-bold text-forest-950 dark:text-cream-50">
                {tx({ vi: "Kinh Nghiệm Doanh Nghiệp", en: "Industry Experience", zh: "行业经验" })}
              </h2>
            </div>

            <div className="space-y-4">
              {INDUSTRY_EXPERIENCE.map((item, idx) => (
                <div key={idx} className="relative pl-5 border-l-2 border-forest-200 dark:border-forest-700 space-y-1">
                  <span className="inline-block text-[11px] font-semibold text-forest-600 dark:text-forest-400">
                    {isEn ? item.periodEn : item.periodVi}
                  </span>
                  <h3 className="text-sm font-bold text-forest-950 dark:text-cream-50">
                    {isEn ? item.roleEn : item.roleVi}
                  </h3>
                  <p className="text-xs font-semibold text-forest-700 dark:text-forest-300">
                    {isEn ? item.orgEn : item.orgVi}
                  </p>
                  {item.deptVi && (
                    <p className="text-xs text-forest-600/80 dark:text-forest-400">
                      {isEn ? item.deptEn : item.deptVi}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Education & Research Interests */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Education */}
          <section className="bg-white dark:bg-charcoal-900 rounded-3xl p-6 sm:p-7 border border-forest-100 dark:border-forest-800 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5 border-b border-forest-100 dark:border-forest-800 pb-3">
              <GraduationCap className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-lg font-serif font-bold text-forest-950 dark:text-cream-50">
                {tx({ vi: "Quá Trình Đào Tạo", en: "Education", zh: "教育背景" })}
              </h2>
            </div>

            <div className="space-y-4">
              {EDUCATION_ITEMS.map((edu, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-cream-50 dark:bg-charcoal-800/70 border border-forest-100 dark:border-forest-800 space-y-1">
                  <span className="text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                    {edu.period}
                  </span>
                  <h3 className="text-sm font-bold text-forest-950 dark:text-cream-50">
                    {isEn ? edu.degreeEn : edu.degreeVi}
                  </h3>
                  <p className="text-xs font-semibold text-forest-800 dark:text-forest-200">
                    {isEn ? edu.schoolEn : edu.schoolVi}
                  </p>
                  <p className="text-xs text-forest-600 dark:text-forest-400">
                    {isEn ? edu.deptEn : edu.deptVi}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Research Keywords */}
          <section className="bg-white dark:bg-charcoal-900 rounded-3xl p-6 sm:p-7 border border-forest-100 dark:border-forest-800 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5 border-b border-forest-100 dark:border-forest-800 pb-3">
              <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-lg font-serif font-bold text-forest-950 dark:text-cream-50">
                {tx({ vi: "Lĩnh Vực Giảng Dạy & Nghiên Cứu", en: "Teaching & Research Interests", zh: "教学与研究方向" })}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {RESEARCH_KEYWORDS.map((kw) => (
                <span
                  key={kw}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-forest-50 dark:bg-charcoal-800 text-forest-800 dark:text-forest-200 border border-forest-100 dark:border-forest-700"
                >
                  {kw}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Selected Publications */}
        <section className="bg-white dark:bg-charcoal-900 rounded-3xl p-6 sm:p-8 border border-forest-100 dark:border-forest-800 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5 border-b border-forest-100 dark:border-forest-800 pb-3">
            <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-lg sm:text-xl font-serif font-bold text-forest-950 dark:text-cream-50">
              {tx({ vi: "Công Trình & Ấn Phẩm Tiêu Biểu (ORCID)", en: "Selected Works & Publications (ORCID)", zh: "精选著作与出版物 (ORCID)" })}
            </h2>
          </div>

          <div className="space-y-3">
            {PUBLICATIONS.map((pub, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-cream-50 dark:bg-charcoal-800/60 border border-forest-100 dark:border-forest-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="font-mono font-bold px-2 py-0.5 rounded-md bg-forest-900 text-white dark:bg-emerald-700">
                      {pub.year}
                    </span>
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                      {isEn ? pub.typeEn : pub.typeVi}
                    </span>
                    {pub.doi && (
                      <span className="font-mono text-forest-600 dark:text-forest-400">
                        DOI: {pub.doi}
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-forest-950 dark:text-cream-50">
                    {pub.title}
                  </h3>
                  <p className="text-xs text-forest-700 dark:text-forest-300 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-forest-400 shrink-0" />
                    <span>{isEn ? pub.venueEn : pub.venueVi}</span>
                  </p>
                </div>

                {pub.url && (
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-200 dark:border-forest-700 text-xs font-semibold text-forest-900 dark:text-cream-100 hover:border-emerald-500 transition self-start sm:self-center"
                  >
                    <span>{tx({ vi: "Xem nguồn", en: "View", zh: "查看来源" })}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Verified Academic & Professional Profiles */}
        <section className="bg-white dark:bg-charcoal-900 rounded-3xl p-6 sm:p-8 border border-forest-100 dark:border-forest-800 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5 border-b border-forest-100 dark:border-forest-800 pb-3">
            <Globe className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-lg sm:text-xl font-serif font-bold text-forest-950 dark:text-cream-50">
              {tx({ vi: "Liên Kết Học Thuật & Kênh Chính Thức", en: "Verified Academic & Official Links", zh: "学术认证与官方链接" })}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {EXTERNAL_PROFILES.map((prof) => (
              <a
                key={prof.label}
                href={prof.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3.5 rounded-2xl border flex items-center justify-between gap-2 transition hover:shadow-sm ${prof.badgeClass}`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold truncate">{prof.label}</div>
                  <div className="text-[11px] opacity-80 truncate font-mono">{prof.sublabel}</div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-forest-900 hover:bg-forest-950 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-semibold transition"
            >
              <span>{tx({ vi: "Giới thiệu dự án Yêu Trồng Cây", en: "About Yeu Trong Cay Project", zh: "关于 YeuTrongCay 项目" })}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/lien-he"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-cream-200 hover:bg-forest-100 dark:bg-charcoal-800 dark:hover:bg-charcoal-700 text-forest-900 dark:text-cream-100 text-xs font-semibold transition border border-forest-200 dark:border-forest-700"
            >
              <span>{tx({ vi: "Liên hệ & Hợp tác", en: "Contact & Collaboration", zh: "联系与合作" })}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};
