import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ExternalLink,
  ArrowLeft,
  Building2,
  MapPin,
  Users,
  Calendar,
  Globe2,
  CheckCircle2,
  Handshake,
  Sparkles,
  Tag,
  Cpu,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { agritechCompanies, getAgritechCompanyBySlug } from '../data/agritech/index.ts';
import { AgritechCard, AgritechLogo } from '../components/agritech/AgritechCard.tsx';
import { useSEO } from '../utils/useSEO.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { tx } from '../utils/localeUtils.ts';
import { overlayZhAgritechCompany } from '../services/zhContentService.ts';

export const AgritechDetailPage: React.FC = () => {
  const { isEn, language, zhContentRev } = useLanguage();
  const { slug } = useParams<{ slug: string }>();

  const company = useMemo(() => {
    const raw = slug ? getAgritechCompanyBySlug(slug) : undefined;
    return raw ? overlayZhAgritechCompany(raw, language) : undefined;
  }, [slug, language, zhContentRev]);

  const relatedCompanies = useMemo(() => {
    if (!company) return [];
    const samePrimary = agritechCompanies.filter(
      (c) => c.slug !== company.slug && c.categorySlug === company.categorySlug,
    );
    if (samePrimary.length >= 4) return samePrimary.slice(0, 4);
    const sameSecondary = agritechCompanies.filter(
      (c) =>
        c.slug !== company.slug &&
        c.categorySlug !== company.categorySlug &&
        c.secondaryCategories?.includes(company.categorySlug),
    );
    return [...samePrimary, ...sameSecondary].slice(0, 4);
  }, [company]);

  const canonicalUrl = company
    ? `https://yeutrongcay.com/san-agritech/${company.slug}`
    : 'https://yeutrongcay.com/san-agritech';

  const jsonLd = useMemo(() => {
    if (!company) return [];
    const org: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: company.name,
      description: isEn ? company.descriptionEn : company.description,
      url: company.officialUrl,
      mainEntityOfPage: canonicalUrl,
      foundingDate: company.foundedYear ? String(company.foundedYear) : undefined,
      areaServed: 'VN',
      address: {
        '@type': 'PostalAddress',
        addressLocality: isEn ? company.headquartersEn : company.headquarters,
        addressCountry: 'VN',
      },
      knowsAbout: isEn ? company.solutionsEn : company.solutions,
    };

    const breadcrumb = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: tx({ vi: "Trang chủ", en: "Home", zh: "首页" }), item: 'https://yeutrongcay.com/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: tx({ vi: "Sàn Agritech", en: "Agritech Directory", zh: "Agritech 目录" }),
          item: 'https://yeutrongcay.com/san-agritech',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: isEn ? company.categoryEn : company.category,
          item: `https://yeutrongcay.com/san-agritech?cat=${company.categorySlug}`,
        },
        { '@type': 'ListItem', position: 4, name: company.name, item: canonicalUrl },
      ],
    };

    return [org, breadcrumb];
  }, [company, canonicalUrl, isEn]);

  useSEO({
    title: company
      ? isEn
        ? `${company.name} — ${company.categoryEn} in Vietnam | Yêu Trồng Cây`
        : `${company.name} — Giải Pháp, Công Nghệ & Link Website | Sàn Agritech Yêu Trồng Cây`
      : tx({ vi: "Không tìm thấy công ty | Sàn Agritech Yêu Trồng Cây", en: "Company Not Found | Agritech Directory", zh: "未找到公司 | Agritech 目录" }),
    description: company
      ? isEn
        ? `${company.name}: ${company.excerptEn} Explore solutions, strengths, partnership opportunities, and official website.`
        : `${company.name}: ${company.excerpt} Xem giải pháp công nghệ cốt lõi, thế mạnh thị trường, khả năng chuyển giao cho nhà vườn và link website chính thức.`
      : tx({ vi: "Khám phá các công ty Agritech và nông nghiệp công nghệ cao hàng đầu tại Việt Nam.", en: "Explore Vietnam’s leading Agritech and high-tech agriculture companies.", zh: "探索越南领先的 Agritech 和高科技农业公司。" }),
    canonicalUrl,
    ogImage: 'https://yeutrongcay.com/yeutrongcay-nong-nghiep-so.jpg',
    jsonLdSchemas: jsonLd,
  });

  if (!company) {
    return (
      <div className="bg-cream-100 dark:bg-charcoal-950 min-h-[60vh] flex items-center justify-center px-4 py-16">
        <div className="bg-white dark:bg-charcoal-900 border border-forest-200 dark:border-forest-800 rounded-2xl p-8 max-w-md w-full text-center space-y-4 shadow-sm">
          <Building2 className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
          <h1 className="text-xl font-black text-forest-950 dark:text-cream-50">
            {tx({ vi: "Không tìm thấy công ty này", en: "Company Not Found", zh: "未找到公司" })}
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {tx({ vi: "Hồ sơ doanh nghiệp bạn tìm có thể chưa tồn tại hoặc đã thay đổi đường dẫn. Hãy quay lại Sàn Agritech để tra cứu.", en: "This Agritech profile may have been moved or removed. Browse all verified companies in our directory.", zh: "此 Agritech 档案可能已被移动或删除。请在我们的目录中浏览所有已验证的公司。" })}
          </p>
          <Link
            to="/san-agritech"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-herbal-600 hover:bg-herbal-700 text-white text-xs font-bold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{tx({ vi: "Quay lại Sàn Agritech", en: "Back to Agritech Directory", zh: "返回 Agritech 目录" })}</span>
          </Link>
        </div>
      </div>
    );
  }

  const categoryLabel = isEn ? company.categoryEn : company.category;
  const tagline = isEn ? company.taglineEn : company.tagline;
  const description = isEn ? company.descriptionEn : company.description;
  const solutions = isEn ? company.solutionsEn : company.solutions;
  const strengths = isEn ? company.strengthsEn : company.strengths;
  const cooperationOpportunity = isEn
    ? company.cooperationOpportunityEn
    : company.cooperationOpportunity;
  const hq = isEn ? company.headquartersEn : company.headquarters;

  let displayHost = company.officialUrl;
  try {
    displayHost = new URL(company.officialUrl).hostname.replace(/^www\./, '');
  } catch {
    /* keep raw url */
  }

  return (
    <div className="bg-cream-100 dark:bg-charcoal-950 min-h-screen pb-16 text-forest-950 dark:text-cream-100">
      {/* Top Hero Header */}
      <div className="bg-white dark:bg-charcoal-900 border-b border-forest-100 dark:border-forest-800 py-6 sm:py-8 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-herbal-700 dark:hover:text-herbal-400 transition-colors">
              {tx({ vi: "Trang chủ", en: "Home", zh: "首页" })}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link
              to="/san-agritech"
              className="hover:text-herbal-700 dark:hover:text-herbal-400 transition-colors"
            >
              {tx({ vi: "Sàn Agritech", en: "Agritech Directory", zh: "Agritech 目录" })}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link
              to={`/san-agritech?cat=${company.categorySlug}`}
              className="hover:text-herbal-700 dark:hover:text-herbal-400 transition-colors"
            >
              {categoryLabel}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold text-forest-950 dark:text-cream-50">{company.name}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
            <div className="flex items-start gap-4">
              <AgritechLogo
                name={company.name}
                slug={company.slug}
                url={company.officialUrl}
                size="lg"
              />
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Link
                    to={`/san-agritech?cat=${company.categorySlug}`}
                    className="px-2.5 py-0.5 rounded-full bg-herbal-50 dark:bg-emerald-950/60 text-herbal-700 dark:text-herbal-300 border border-herbal-200 dark:border-emerald-800 text-[11px] font-bold hover:bg-herbal-100 transition-colors"
                  >
                    {categoryLabel}
                  </Link>
                  <span className="px-2.5 py-0.5 rounded-full bg-forest-50 dark:bg-charcoal-800 text-forest-800 dark:text-cream-100 text-[11px] font-bold">
                    {company.companyType}
                  </span>
                  {company.featured && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-herbal-600 text-white text-[11px] font-bold">
                      <Sparkles className="w-3 h-3" />
                      {tx({ vi: "Nổi bật", en: "Featured", zh: "精选" })}
                    </span>
                  )}
                  {company.transferReady && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800 text-[11px] font-bold">
                      <Handshake className="w-3 h-3" />
                      {tx({ vi: "Hỗ trợ chuyển giao", en: "Transfer / Partner Ready", zh: "支持技术转让" })}
                    </span>
                  )}
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-forest-950 dark:text-cream-50 tracking-tight">
                  {company.name}
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  {tagline}
                </p>
              </div>
            </div>

            {/* Primary CTA */}
            <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0">
              <a
                href={company.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-herbal-600 hover:bg-herbal-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors"
              >
                <Globe2 className="w-4 h-4" />
                <span>{tx({ vi: "Truy cập Website Chính thức", en: "Visit Official Website", zh: "访问官方网站" })}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 text-center flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{displayHost}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left 2 Columns */}
          <div className="lg:col-span-2 space-y-5">
            <section className="bg-white dark:bg-charcoal-900 border border-forest-200/80 dark:border-forest-800 rounded-2xl p-5 sm:p-6 shadow-sm space-y-3">
              <h2 className="text-base sm:text-lg font-extrabold text-forest-950 dark:text-cream-50 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-herbal-600 dark:text-herbal-400" />
                <span>{isEn ? `About ${company.name}` : `Giới thiệu tổng quan về ${company.name}`}</span>
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{description}</p>
            </section>

            <section className="bg-white dark:bg-charcoal-900 border border-forest-200/80 dark:border-forest-800 rounded-2xl p-5 sm:p-6 shadow-sm space-y-3.5">
              <h2 className="text-base sm:text-lg font-extrabold text-forest-950 dark:text-cream-50 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-herbal-600 dark:text-herbal-400" />
                <span>{tx({ vi: "Giải pháp & Công nghệ Cốt lõi", en: "Core Solutions & Technologies", zh: "核心解决方案与技术" })}</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {solutions.map((sol) => (
                  <span
                    key={sol}
                    className="px-3 py-1.5 rounded-xl bg-herbal-50 dark:bg-emerald-950/60 text-forest-900 dark:text-herbal-200 border border-herbal-200/80 dark:border-emerald-800 text-xs font-bold"
                  >
                    {sol}
                  </span>
                ))}
              </div>
            </section>

            <section className="bg-white dark:bg-charcoal-900 border border-forest-200/80 dark:border-forest-800 rounded-2xl p-5 sm:p-6 shadow-sm space-y-3.5">
              <h2 className="text-base sm:text-lg font-extrabold text-forest-950 dark:text-cream-50 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span>
                  {tx({ vi: "Thế mạnh Nổi bật & Dấu ấn Thị trường", en: "Key Strengths & Market Presence", zh: "核心优势与市场足迹" })}
                </span>
              </h2>
              <ul className="space-y-2.5">
                {strengths.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-gradient-to-br from-forest-50 via-white to-teal-50/70 dark:from-forest-950/60 dark:via-charcoal-900 dark:to-teal-950/40 border border-forest-200/90 dark:border-forest-800 rounded-2xl p-5 sm:p-6 shadow-sm space-y-2.5">
              <h2 className="text-base sm:text-lg font-extrabold text-forest-950 dark:text-cream-50 flex items-center gap-2">
                <Handshake className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                <span>
                  {tx({ vi: "Góc Nhà Vườn & Đối Tác: Ứng dụng & Cơ hội Hợp tác", en: "For Growers & Partners: Application & Collaboration", zh: "种植者与伙伴：应用与合作机会" })}
                </span>
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {cooperationOpportunity}
              </p>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-32">
            <div className="bg-white dark:bg-charcoal-900 border border-forest-200/80 dark:border-forest-800 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-forest-950 dark:text-cream-50 pb-2.5 border-b border-forest-100 dark:border-forest-800">
                {tx({ vi: "Thông Tin Nhanh Doanh Nghiệp", en: "Company Profile Summary", zh: "公司概况摘要" })}
              </h3>

              <dl className="space-y-3 text-xs">
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5 shrink-0">
                    <MapPin className="w-3.5 h-3.5 text-terracotta-500" />
                    <span>{tx({ vi: "Trụ sở chính", en: "Headquarters", zh: "总部" })}</span>
                  </dt>
                  <dd className="font-bold text-forest-950 dark:text-cream-50 text-right">{hq}</dd>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <dt className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5 shrink-0">
                    <Globe2 className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                    <span>{tx({ vi: "Khu vực", en: "Regions", zh: "地区" })}</span>
                  </dt>
                  <dd className="font-bold text-forest-950 dark:text-cream-50 text-right">
                    {company.regions.join(', ')}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <dt className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5 shrink-0">
                    <Users className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>{tx({ vi: "Quy mô", en: "Company Size", zh: "公司规模" })}</span>
                  </dt>
                  <dd className="font-bold text-forest-950 dark:text-cream-50 text-right">
                    {company.companySize}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <dt className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5 shrink-0">
                    <Building2 className="w-3.5 h-3.5 text-herbal-600 dark:text-herbal-400" />
                    <span>{tx({ vi: "Loại hình", en: "Type", zh: "类型" })}</span>
                  </dt>
                  <dd className="font-bold text-forest-950 dark:text-cream-50 text-right">
                    {company.companyType}
                  </dd>
                </div>

                {company.parentGroup && (
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-slate-500 dark:text-slate-400 shrink-0">
                      {tx({ vi: "Tập đoàn mẹ", en: "Parent Group", zh: "母公司" })}
                    </dt>
                    <dd className="font-bold text-forest-950 dark:text-cream-50 text-right">
                      {company.parentGroup}
                    </dd>
                  </div>
                )}

                {company.foundedYear && (
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5 shrink-0">
                      <Calendar className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      <span>{tx({ vi: "Thành lập", en: "Founded", zh: "成立时间" })}</span>
                    </dt>
                    <dd className="font-bold text-forest-950 dark:text-cream-50 text-right">
                      {company.foundedYear}
                    </dd>
                  </div>
                )}
              </dl>

              {company.targetSectors.length > 0 && (
                <div className="pt-3 border-t border-forest-100 dark:border-forest-800 space-y-2">
                  <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-forest-800 dark:text-cream-100">
                    {tx({ vi: "Cây trồng & Ngành hàng phục vụ", en: "Target Crops & Sectors", zh: "目标作物与服务领域" })}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {company.targetSectors.map((sector) => (
                      <span
                        key={sector}
                        className="px-2 py-0.5 rounded-md bg-forest-50 dark:bg-charcoal-800 text-forest-800 dark:text-cream-100 text-[11px] font-semibold"
                      >
                        {sector}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {company.tags.length > 0 && (
                <div className="pt-3 border-t border-forest-100 dark:border-forest-800 space-y-2">
                  <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-forest-800 dark:text-cream-100 flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    <span>Tags</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {company.tags.map((tag) => (
                      <Link
                        key={tag}
                        to={`/san-agritech?q=${encodeURIComponent(tag)}`}
                        className="px-2 py-0.5 rounded-full bg-cream-100 dark:bg-charcoal-800 hover:bg-herbal-50 dark:hover:bg-emerald-950/60 text-slate-600 dark:text-slate-300 hover:text-herbal-700 dark:hover:text-herbal-300 border border-forest-200 dark:border-forest-700 text-[10px] font-semibold transition-colors"
                      >
                        #{tag}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-forest-100 dark:border-forest-800">
                <a
                  href={company.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-forest-900 hover:bg-herbal-600 dark:bg-herbal-600 dark:hover:bg-herbal-500 text-white text-xs font-bold transition-colors"
                >
                  <span>{tx({ vi: "Mở Website Chính thức", en: "Open Official Website", zh: "打开官方网站" })}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <Link
              to="/san-agritech"
              className="flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-200 dark:border-forest-800 hover:border-herbal-500 text-xs font-bold text-forest-800 dark:text-cream-100 hover:text-herbal-700 dark:hover:text-herbal-400 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                {isEn
                  ? `Back to all ${agritechCompanies.length} Companies`
                  : `Xem toàn bộ ${agritechCompanies.length} Công ty`}
              </span>
            </Link>
          </aside>
        </div>

        {/* Related Companies */}
        {relatedCompanies.length > 0 && (
          <section className="mt-10 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-forest-950 dark:text-cream-50">
                {isEn
                  ? `More ${categoryLabel} Companies`
                  : `Các công ty cùng lĩnh vực ${categoryLabel}`}
              </h2>
              <Link
                to={`/san-agritech?cat=${company.categorySlug}`}
                className="text-xs font-bold text-herbal-700 dark:text-herbal-400 hover:underline flex items-center gap-1"
              >
                <span>{tx({ vi: "Xem tất cả", en: "View all", zh: "查看全部" })}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {relatedCompanies.map((rel) => (
                <AgritechCard key={rel.id} company={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
