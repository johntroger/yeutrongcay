import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronRight, Home, Mail } from 'lucide-react';
import siteStats from '../../api/site_stats.json';
import { getAllEcosystemCategories } from '../config/ecosystemRegistry.ts';
import { ABOUT_FAQS, ABOUT_HERO, ABOUT_SEO, ABOUT_STORY, DATA_SOURCES, PRINCIPLES, SITE_GROUPS } from '../data/aboutContent.ts';
import type { L10n } from '../data/cropCalendar.ts';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, FOCUS, L, MUTED } from '../features/calendar/shared.tsx';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useSEO } from '../utils/useSEO.ts';
import { tx } from '../utils/localeUtils.ts';

const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });

const SISTER_SITES: { name: string; url: string; desc: L10n }[] = [
  { name: 'VNEconomics', url: 'https://vneconomics.com/', desc: t('Nghiên cứu kinh tế số, tài sản số, AI và Digital Marketing', 'Research on the digital economy, digital assets, AI and digital marketing', '数字经济、数字资产、AI 与数字营销研究') },
  { name: 'Marketing2Student', url: 'https://marketing2student.com/', desc: t('Thư viện marketing và dự án thực hành cho sinh viên', 'Marketing library and practice projects for students', '面向学生的营销知识库与实践项目') },
  { name: 'VNEconomics Store', url: 'https://store.vneconomics.com/', desc: t('Tài liệu chuyên ngành, khóa học và ấn phẩm nghiên cứu', 'Specialist materials, courses and research publications', '专业资料、课程与研究出版物') },
  { name: 'VNEconomics Staging Store', url: 'https://staging-store.vneconomics.com/', desc: t('Nơi thử tính năng cửa hàng trước khi phát hành', 'Where store features are tested before release', '商店新功能发布前的测试环境') },
  { name: 'IELTS Practice Vietnamese', url: 'https://ielts-practice-vietnamese.vercel.app/', desc: t('Luyện thi IELTS có trợ lý AI cho người Việt', 'IELTS practice with an AI assistant for Vietnamese learners', '面向越南学习者的 AI 辅助雅思练习') },
  { name: 'VNResearch Dictionary', url: 'https://vnresearch-dictionary.vercel.app/', desc: t('Từ điển thuật ngữ nghiên cứu khoa học', 'Dictionary of academic research terms', '学术研究术语词典') },
];

const SOCIALS = [
  { name: 'Facebook', url: 'https://www.facebook.com/yeutrongcay' },
  { name: 'YouTube', url: 'https://www.youtube.com/@yeutrongcay' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@yeutrongcay_com' },
];

const H2 = 'text-balance font-serif text-2xl font-bold text-forest-950 dark:text-cream-50 sm:text-4xl';
const WRAP = 'mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8';
const BODY = 'text-base leading-relaxed text-charcoal-800 dark:text-cream-200';
const TEXT_LINK = `font-bold text-forest-900 underline underline-offset-4 hover:text-herbal-700 dark:text-cream-100 dark:hover:text-herbal-500 ${FOCUS}`;

export const AboutPage: React.FC = () => {
  const { isEn, language, zhContentRev } = useLanguage();
  const categories = useMemo(() => getAllEcosystemCategories([]), [zhContentRev]);
  const counts: Record<string, number> = siteStats.plantsByCategory;
  const title = L(ABOUT_SEO.title);
  const description = L(ABOUT_SEO.description);

  const jsonLdSchemas = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' }), item: 'https://yeutrongcay.com/' },
          { '@type': 'ListItem', position: 2, name: tx({ vi: 'Giới thiệu', en: 'About', zh: '关于' }), item: 'https://yeutrongcay.com/about' },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: title,
        description,
        url: 'https://yeutrongcay.com/about',
        inLanguage: tx({ vi: 'vi-VN', en: 'en', zh: 'zh-CN' }),
        mainEntity: {
          '@type': 'Organization',
          name: 'Yêu Trồng Cây',
          alternateName: 'Yeu Trong Cay - Design your life',
          url: 'https://yeutrongcay.com/',
          logo: 'https://yeutrongcay.com/logo.jpg',
          email: 'yeutrongcay@gmail.com',
          areaServed: 'VN',
          founder: { '@type': 'Person', name: 'Trần Thanh Tùng', url: 'https://yeutrongcay.com/founder' },
          sameAs: [...SOCIALS.map((s) => s.url), 'https://vneconomics.com/'],
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: ABOUT_FAQS.map((f) => ({ '@type': 'Question', name: L(f.q), acceptedAnswer: { '@type': 'Answer', text: L(f.a) } })),
      },
    ],
    [title, description, language],
  );

  useSEO({
    title,
    description,
    canonicalUrl: 'https://yeutrongcay.com/about',
    ogImage: 'https://yeutrongcay.com/yeutrongcay-nong-nghiep-so.jpg',
    ogType: 'website',
    jsonLdSchemas,
  });

  const stats = [
    { value: siteStats.plants, label: tx({ vi: 'hồ sơ cây trồng', en: 'plant profiles', zh: '份植物档案' }) },
    { value: siteStats.articles, label: tx({ vi: 'bài hướng dẫn', en: 'in-depth guides', zh: '篇深度指南' }) },
    { value: SITE_GROUPS[1].links.length + SITE_GROUPS[2].links.length, label: tx({ vi: 'trang giá và mô phỏng', en: 'price and simulator pages', zh: '个价格与模拟页面' }) },
    { value: 3, label: tx({ vi: 'ngôn ngữ', en: 'languages', zh: '种语言' }) },
  ];

  return (
    <div className="bg-cream-100 pb-16 dark:bg-charcoal-950 lg:pb-24">
      <div className={`${WRAP} pt-6`}>
        <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-sm ${MUTED}`}>
          <Link to="/" className={`flex items-center gap-1 hover:text-forest-950 dark:hover:text-cream-100 ${FOCUS}`}>
            <Home className="h-4 w-4" aria-hidden="true" />
            {tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' })}
          </Link>
          <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span aria-current="page" className="font-bold text-forest-950 dark:text-cream-50">
            {tx({ vi: 'Giới thiệu', en: 'About', zh: '关于' })}
          </span>
        </nav>

        <header className="grid items-center gap-8 py-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:py-12">
          <div className="space-y-6">
            <h1 className="text-balance font-serif text-[2rem] font-bold leading-tight text-forest-950 dark:text-cream-50 sm:text-5xl sm:leading-[1.12]">{L(ABOUT_HERO.title)}</h1>
            <p className="max-w-xl text-lg leading-relaxed text-charcoal-800 dark:text-cream-200">{L(ABOUT_HERO.intro)}</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/" className={BTN_PRIMARY}>
                {tx({ vi: 'Tra cứu cây trồng', en: 'Look up a plant', zh: '查询植物' })}
              </Link>
              <a href="#nguon-so-lieu" className={BTN_SECONDARY}>
                {tx({ vi: 'Số liệu lấy từ đâu?', en: 'Where the data comes from', zh: '数据来自哪里？' })}
              </a>
            </div>
          </div>
          <figure>
            <img
              src="/images/editorial/quan-sat-rep-nhen-cay-ban-cong/cover.webp"
              alt={tx({ vi: 'Người trồng cây dùng kính lúp soi lá trên ban công, bên cạnh là sổ ghi chép', en: 'A gardener on a balcony checks a leaf with a magnifying glass, notebook at hand', zh: '种植者在阳台用放大镜观察叶片，旁边放着笔记本' })}
              width={1440}
              height={960}
              className="aspect-[3/2] w-full rounded-3xl object-cover"
            />
            <figcaption className={`mt-2 text-sm ${MUTED}`}>{tx({ vi: 'Ảnh minh họa AI', en: 'AI-generated illustration', zh: 'AI 生成插图' })}</figcaption>
          </figure>
        </header>

        <dl className="grid grid-cols-2 gap-y-6 border-y border-forest-900/15 py-6 dark:border-white/15 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className={`text-sm sm:text-base ${MUTED}`}>{s.label}</dt>
              <dd className="font-serif text-3xl font-bold tabular-nums text-forest-950 dark:text-cream-50 sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={`${WRAP} mt-14 space-y-16 lg:mt-20 lg:space-y-24`}>
        <section aria-labelledby="lam-gi-title">
          <h2 id="lam-gi-title" className={H2}>
            {tx({ vi: 'Bạn làm được gì ở đây?', en: 'What can you do here?', zh: '您可以在这里做什么？' })}
          </h2>
          <div className="mt-6 divide-y divide-forest-900/15 border-t border-forest-900/15 dark:divide-white/15 dark:border-white/15">
            <div className="grid gap-5 py-8 lg:grid-cols-[1fr_2.2fr] lg:gap-10">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-forest-950 dark:text-cream-50">{tx({ vi: 'Tra cứu cây', en: 'Look up plants', zh: '查询植物' })}</h3>
                <p className={`text-base leading-relaxed ${MUTED}`}>
                  {tx({ vi: 'Công dụng, cách trồng, cảnh báo an toàn và nguồn tham khảo cho từng cây.', en: 'Uses, growing notes, safety warnings and references for each plant.', zh: '每种植物的用途、种法、安全提示与参考资料。' })}
                </p>
              </div>
              <ul className="flex flex-wrap content-start gap-2">
                {categories.map((c) => (
                  <li key={c.id}>
                    <Link
                      to={c.dedicatedPath}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-forest-900/15 bg-white px-3.5 text-[15px] font-bold text-forest-950 transition-colors hover:border-forest-700 dark:border-white/15 dark:bg-charcoal-800 dark:text-cream-50 dark:hover:border-white/50 ${FOCUS}`}
                    >
                      {isEn ? c.labelEn : c.labelVi}
                      {counts[c.id] ? <span className={`font-normal tabular-nums ${MUTED}`}>{counts[c.id]}</span> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {SITE_GROUPS.map((g) => (
              <div key={g.id} className="grid gap-5 py-8 lg:grid-cols-[1fr_2.2fr] lg:gap-10">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-forest-950 dark:text-cream-50">{L(g.title)}</h3>
                  <p className={`text-base leading-relaxed ${MUTED}`}>{L(g.intro)}</p>
                </div>
                <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                  {g.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className={`group block ${FOCUS}`}>
                        <span className="flex items-center gap-1.5 text-base font-bold text-forest-950 group-hover:underline group-hover:underline-offset-4 dark:text-cream-50">
                          {L(l.name)}
                          <ArrowRight className="h-4 w-4 text-herbal-700 dark:text-herbal-500" aria-hidden="true" />
                        </span>
                        <span className={`mt-0.5 block text-[15px] leading-relaxed ${MUTED}`}>{L(l.desc)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className={`border-t border-forest-900/15 pt-6 text-base dark:border-white/15 ${MUTED}`}>
            {tx({ vi: 'Muốn thử blockchain? ', en: 'Curious about blockchain? ', zh: '想了解区块链？' })}
            <Link to="/web3-sandbox" className={TEXT_LINK}>
              {tx({ vi: 'Hộ Chiếu Cây', en: 'Plant Passport', zh: '植物护照' })}
            </Link>
            {tx({ vi: ' là khu thực hành trên mạng thử nghiệm, không dùng tiền thật.', en: ' is a practice area on test networks, with no real money involved.', zh: '是测试网络上的练习区，不涉及真实资金。' })}
          </p>
        </section>

        <section id="nguon-so-lieu" aria-labelledby="nguon-title" className="scroll-mt-40">
          <div className="max-w-3xl space-y-3">
            <h2 id="nguon-title" className={H2}>
              {tx({ vi: 'Số liệu lấy từ đâu?', en: 'Where does the data come from?', zh: '数据来自哪里？' })}
            </h2>
            <p className={BODY}>
              {tx({ vi: 'Mỗi loại số liệu có nguồn và nhịp cập nhật riêng. Hãy xem ngày ghi cạnh con số trước khi dùng để quyết định.', en: 'Each kind of data has its own source and update schedule. Check the date beside a figure before you base a decision on it.', zh: '每类数据都有各自的来源和更新频率。做决定前，请先查看数字旁的日期。' })}
            </p>
          </div>
          <dl className={`${CARD} mt-6 divide-y divide-forest-100 px-5 dark:divide-white/10 sm:px-7`}>
            {DATA_SOURCES.map((d) => (
              <div key={d.what.en} className="grid gap-1 py-5 md:grid-cols-[1.1fr_1.6fr_1.1fr] md:gap-8">
                <dt className="text-base font-bold text-forest-950 dark:text-cream-50">{L(d.what)}</dt>
                <dd className={BODY}>
                  {d.url ? (
                    <a href={d.url} target="_blank" rel="noopener noreferrer" className={`underline underline-offset-4 hover:text-herbal-700 dark:hover:text-herbal-500 ${FOCUS}`}>
                      {L(d.source)}
                    </a>
                  ) : (
                    L(d.source)
                  )}
                </dd>
                <dd className={`text-[15px] leading-relaxed ${MUTED}`}>{L(d.freshness)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="vi-sao-title" className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <h2 id="vi-sao-title" className={H2}>{L(ABOUT_STORY.title)}</h2>
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-charcoal-800 dark:text-cream-200">
            {ABOUT_STORY.body.map((b) => (
              <p key={b.en}>{L(b)}</p>
            ))}
          </div>
        </section>
      </div>

      <section aria-labelledby="nguyen-tac-title" className="mt-16 bg-forest-900 py-14 text-white lg:mt-24 lg:py-20">
        <div className={WRAP}>
          <h2 id="nguyen-tac-title" className="text-balance font-serif text-2xl font-bold sm:text-4xl">
            {tx({ vi: 'Nguyên tắc của chúng tôi', en: 'Our principles', zh: '我们的原则' })}
          </h2>
          <dl className="mt-8 grid gap-x-14 gap-y-8 md:grid-cols-2">
            {PRINCIPLES.map((x) => (
              <div key={x.title.en} className="border-t border-white/25 pt-4">
                <dt className="text-lg font-bold">{L(x.title)}</dt>
                <dd className="mt-2 text-base leading-relaxed text-forest-100">{L(x.body)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className={`${WRAP} mt-16 space-y-16 lg:mt-24 lg:space-y-24`}>
        <section aria-labelledby="nguoi-lam-title" className="grid items-center gap-6 sm:grid-cols-[auto_1fr] sm:gap-10">
          <img
            src="/images/founder/tran-thanh-tung.jpg"
            alt={tx({ vi: 'Chân dung ThS. Trần Thanh Tùng', en: 'Portrait of Tran Thanh Tung, MBA', zh: 'Tran Thanh Tung, MBA 肖像' })}
            loading="lazy"
            className="h-44 w-44 rounded-3xl object-cover object-top sm:h-56 sm:w-56"
          />
          <div className="max-w-2xl space-y-3">
            <h2 id="nguoi-lam-title" className={H2}>
              {tx({ vi: 'Ai đứng sau Yêu Trồng Cây?', en: 'Who runs Yeu Trong Cay?', zh: '谁在运营 YeuTrongCay？' })}
            </h2>
            <p className={`${BODY} sm:text-lg`}>
              {tx({
                vi: 'Trang do ThS. Trần Thanh Tùng sáng lập và quản trị. Công việc chính là giảng dạy tại Trường Đại học Nguyễn Tất Thành, với vai trò Phó Trưởng Bộ môn Kinh tế số, và điều hành nền tảng VNEconomics.',
                en: 'The site was founded and is run by Tran Thanh Tung, MBA, a lecturer and Deputy Head of the Digital Economics Department at Nguyen Tat Thanh University, and founder of VNEconomics.',
                zh: '本站由 Tran Thanh Tung, MBA 创办并管理，现任阮必成大学 (Nguyen Tat Thanh University) 讲师、数字经济系副主任，同时也是 VNEconomics 创始人。',
              })}
            </p>
            <Link to="/founder" className={`inline-flex min-h-[44px] items-center gap-1.5 text-base ${TEXT_LINK}`}>
              {tx({ vi: 'Xem hồ sơ đầy đủ', en: 'See the full profile', zh: '查看完整简介' })}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section aria-labelledby="hoi-dap-title" className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <div className="space-y-5">
            <h2 id="hoi-dap-title" className={H2}>
              {tx({ vi: 'Câu hỏi thường gặp', en: 'Common questions', zh: '常见问题' })}
            </h2>
            <div className="space-y-3">
              <p className={BODY}>{tx({ vi: 'Chưa thấy câu trả lời? Viết cho chúng tôi.', en: 'Cannot find your answer? Write to us.', zh: '没找到答案？请写信给我们。' })}</p>
              <a href="mailto:yeutrongcay@gmail.com" className={`inline-flex min-h-[44px] items-center gap-2 text-base ${TEXT_LINK}`}>
                <Mail className="h-4 w-4" aria-hidden="true" />
                yeutrongcay@gmail.com
              </a>
              <div>
                <Link to="/lien-he" className={BTN_PRIMARY}>
                  {tx({ vi: 'Liên hệ và góp ý', en: 'Contact and feedback', zh: '联系与反馈' })}
                </Link>
              </div>
              <ul className="flex flex-wrap gap-x-5 pt-1">
                {SOCIALS.map((s) => (
                  <li key={s.name}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-[44px] items-center text-base ${TEXT_LINK}`}>
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="divide-y divide-forest-900/15 border-y border-forest-900/15 dark:divide-white/15 dark:border-white/15">
            {ABOUT_FAQS.map((f, i) => (
              <details key={f.q.en} open={i === 0} className="group">
                <summary className={`flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-bold text-forest-950 dark:text-cream-50 sm:text-lg [&::-webkit-details-marker]:hidden ${FOCUS}`}>
                  {L(f.q)}
                  <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className={`pb-5 pr-8 ${BODY}`}>{L(f.a)}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="vneconomics-title">
          <h2 id="vneconomics-title" className={H2}>
            {tx({ vi: 'Cùng hệ sinh thái VNEconomics', en: 'Part of the VNEconomics network', zh: '同属 VNEconomics 生态' })}
          </h2>
          <ul className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {SISTER_SITES.map((s) => (
              <li key={s.url} className="border-t border-forest-900/15 pt-4 dark:border-white/15">
                <a href={s.url} target="_blank" rel="noopener noreferrer" className={`group block ${FOCUS}`}>
                  <span className="flex items-center gap-1 text-base font-bold text-forest-950 group-hover:underline group-hover:underline-offset-4 dark:text-cream-50">
                    {s.name}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className={`mt-0.5 block text-[15px] leading-relaxed ${MUTED}`}>{L(s.desc)}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};
