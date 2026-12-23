import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Stethoscope, Leaf, Sprout, LineChart, Calculator, Apple } from 'lucide-react';
import { tx } from '../../utils/localeUtils.ts';

interface HomeHeroProps {
  plantCount: number;
  categoryCount: number;
  onExploreCatalog: () => void;
}

const START_PATHS = [
  {
    to: '/thao-duoc',
    icon: Leaf,
    label: { vi: 'Trồng cây thuốc nam tại nhà', en: 'Grow native medicinal herbs', zh: '在家种植本土草药' },
    hint: { vi: 'Công dụng, lưu ý an toàn, cách trồng', en: 'Uses, safety notes, how to grow', zh: '用途、安全提示、种植方法' },
  },
  {
    to: '/cay-an-trai',
    icon: Apple,
    label: { vi: 'Cây ăn trái cho ban công, sân thượng', en: 'Fruit trees for balconies and rooftops', zh: '适合阳台和屋顶的果树' },
    hint: { vi: 'Chọn giống, chậu và giá thể', en: 'Choosing varieties, pots and substrates', zh: '选择品种、花盆和基质' },
  },
  {
    to: '/bac-si-cay-trong',
    icon: Stethoscope,
    label: { vi: 'Cây vàng lá, sâu bệnh?', en: 'Yellow leaves or pests?', zh: '叶子发黄、有病虫害？' },
    hint: { vi: 'Hỏi Bác Sĩ Cây và tra cứu bệnh thường gặp', en: 'Ask the Plant Doctor, browse common disorders', zh: '咨询植物医生，查询常见病害' },
  },
  {
    to: '/thi-truong',
    icon: LineChart,
    label: { vi: 'Giá nông sản hôm nay', en: 'Farm prices today', zh: '今日农产品价格' },
    hint: { vi: 'Cà phê, hồ tiêu, sầu riêng, phân bón', en: 'Coffee, pepper, durian and fertilizer', zh: '咖啡、胡椒、榴莲与化肥' },
  },
  {
    to: '/mo-phong',
    icon: Calculator,
    label: { vi: 'Vụ này trồng có lãi không?', en: 'Will this season pay off?', zh: '这一季能赚钱吗？' },
    hint: { vi: 'Nhập chi phí và giá, xem điểm hòa vốn', en: 'Enter costs and price to see your break-even', zh: '输入成本和价格，查看保本价' },
  },
];

export const HomeHero: React.FC<HomeHeroProps> = ({ plantCount, categoryCount, onExploreCatalog }) => {
  const roundedCount = Math.max(10, Math.floor(plantCount / 10) * 10);

  const stats = [
    { value: plantCount.toLocaleString(tx({ vi: "vi-VN", en: "en-US", zh: "zh-CN" })), label: tx({ vi: "hồ sơ cây trồng", en: "plant profiles", zh: "植物档案" }) },
    { value: String(categoryCount), label: tx({ vi: "chuyên mục bách khoa", en: "knowledge categories", zh: "知识分类" }) },
    { value: '3', label: tx({ vi: 'ngôn ngữ', en: 'languages', zh: '种语言' }) },
  ];

  return (
    <section
      aria-labelledby="home-hero-title"
      className="relative overflow-hidden rounded-[28px] border border-forest-100 dark:border-forest-800 bg-gradient-to-br from-forest-50 via-white to-herbal-50 dark:from-charcoal-900 dark:via-charcoal-950 dark:to-forest-950"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-herbal-100/70 blur-3xl dark:bg-forest-800/30"
      />
      <div className="relative grid gap-8 lg:grid-cols-[1.15fr_1fr] p-5 sm:p-10 lg:p-12">
        <div className="flex flex-col justify-center">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-forest-200 dark:border-forest-700 bg-white/80 dark:bg-charcoal-800 px-3 py-1 text-xs font-semibold text-forest-800 dark:text-cream-100">
            <Sprout className="h-3.5 w-3.5 text-herbal-600" aria-hidden="true" />
            {tx({ vi: "Yêu Trồng Cây · Bách khoa cây trồng Việt Nam", en: "Yeu Trong Cay · Vietnamese plant encyclopedia", zh: "YeuTrongCay · 越南植物百科全书" })}
          </p>

          <h1
            id="home-hero-title"
            className="mt-4 text-balance font-serif text-[1.75rem] font-bold leading-tight tracking-tight text-forest-950 dark:text-cream-50 sm:text-4xl lg:text-5xl"
          >
            {tx({ vi: "Cẩm nang cây bản địa và làm vườn đô thị cho người Việt", en: "Native plants & urban gardening, explained for Vietnamese homes", zh: "本土植物与城市园艺，为越南家庭量身解读" })}
          </h1>

          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-forest-800 dark:text-forest-100 sm:text-lg">
            {tx({
              vi: `Tra cứu ${roundedCount}+ hồ sơ cây thuốc, cây ăn trái, cây cảnh và cây đặc hữu. Xem lịch gieo trồng, giá nông sản và tính thử lãi lỗ trước khi xuống giống.`,
              en: `Look up ${roundedCount}+ profiles of herbs, fruit trees, ornamentals and endemic plants. Check sowing times, farm prices and your break-even point before planting.`,
              zh: `查询 ${roundedCount}+ 份草药、果树、观赏植物与特有植物档案。种植前查看播种时间、农产品价格并测算盈亏。`,
            })}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onExploreCatalog}
              className="inline-flex items-center gap-2 rounded-2xl bg-forest-900 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-forest-950 focus:outline-none focus-visible:ring-4 focus-visible:ring-herbal-500/40 dark:bg-herbal-700 dark:hover:bg-herbal-600"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              {tx({ vi: "Khám phá bách khoa cây", en: "Browse the plant encyclopedia", zh: "浏览植物百科" })}
            </button>
            <Link
              to="/bac-si-cay-trong"
              className="inline-flex items-center gap-2 rounded-2xl border border-forest-200 bg-white px-5 py-3 text-sm font-semibold text-forest-900 transition hover:border-forest-400 focus:outline-none focus-visible:ring-4 focus-visible:ring-herbal-500/40 dark:border-forest-700 dark:bg-charcoal-900 dark:text-cream-100"
            >
              <Stethoscope className="h-4 w-4 text-rose-600" aria-hidden="true" />
              {tx({ vi: "Hỏi Bác Sĩ Cây", en: "Ask the Plant Doctor", zh: "咨询植物医生" })}
            </Link>
          </div>

          <dl className="mt-6 sm:mt-8 grid max-w-lg grid-cols-3 gap-3 sm:gap-4 border-t border-forest-100 pt-5 dark:border-forest-800">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-serif text-xl sm:text-2xl font-bold text-forest-900 dark:text-cream-50">{s.value}</dd>
                <dd className="mt-0.5 text-xs text-forest-700 dark:text-gray-400">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <nav
          aria-label={tx({ vi: "Bắt đầu từ đâu", en: "Where to start", zh: "从哪里开始" })}
          className="rounded-3xl border border-forest-100 bg-white/90 p-2.5 sm:p-5 shadow-sm backdrop-blur dark:border-forest-800 dark:bg-charcoal-900/90"
        >
          <p className="px-2 pt-2 sm:pt-0 pb-2 sm:pb-3 text-sm font-semibold text-forest-900 dark:text-cream-100">
            {tx({ vi: "Bạn muốn bắt đầu từ đâu?", en: "Where would you like to start?", zh: "您想从哪里开始？" })}
          </p>
          <ul className="space-y-1 sm:space-y-2">
            {START_PATHS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group flex items-center gap-3 rounded-2xl border border-transparent p-3 transition hover:border-forest-200 hover:bg-forest-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-herbal-500/40 dark:hover:border-forest-700 dark:hover:bg-charcoal-800"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-700 dark:bg-charcoal-800 dark:text-herbal-500">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-forest-950 dark:text-cream-50">{tx(item.label)}</span>
                      <span className="block text-xs text-forest-700 dark:text-gray-400">{tx(item.hint)}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-forest-400 transition group-hover:translate-x-0.5 group-hover:text-forest-800 dark:group-hover:text-cream-100" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </section>
  );
};
