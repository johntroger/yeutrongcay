import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MonetizationSection } from '../components/MonetizationSection.tsx';
import { useSEO } from '../utils/useSEO.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { Home, ChevronRight, Coins, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { tx } from '../utils/localeUtils.ts';

export const MonetizationPage: React.FC = () => {
  const { t, isEn, language } = useLanguage();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const hubFaqs = useMemo(
    () =>
      language === 'zh'
        ? [
            {
              q: '阳台种植模拟器的收入或利润数字是否是收益承诺？',
              a: '不是。/kiem-tien-tu-vuon 上的所有预测均为参考假设模型，明确列示初始成本、损耗缓冲和每周工时。请先进行 1–2 个小规模试点周期以测量当地真实需求与损耗。'
            },
            {
              q: '仅靠 62–65° Brix 读数能否说明自制草药糖浆具有货架期稳定性且符合食品安全？',
              a: '不能。Brix 仅估算可溶性糖固形物含量。真正的食品安全取决于原料清洁度、瓶罐灭菌、pH 值、水分活度、冷却卫生及储存温度。另请注意：严禁给 12 个月以下婴儿食用蜂蜜。'
            },
            {
              q: '公寓住户应如何核查阳台结构承重和物业规定？',
              a: '切勿依赖单一通用承重数值。请查阅建筑结构图纸与物业管理规定，将所有花盆置于护栏内侧，优先使用轻质浮石/珍珠岩基质，并将托盘排水干净引流至阳台地漏。'
            },
            {
              q: '在家培育微菜或芽苗菜应选择什么种子？',
              a: '仅购买专门标明用于发芽或微菜种植的未处理种子。严禁使用涂有杀菌剂或染料的普通大田农业种子。'
            },
            {
              q: '这里是否包含联盟营销链接或赞助产品推荐？',
              a: '没有。绿色经济中心及全部 6 个专业栏目均保持 0% 联盟营销链接与佣金，专注实用知识、独立计算工具与透明参考来源。'
            }
          ]
        : isEn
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
    [isEn, language]
  );

  const jsonLdSchemas = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: tx({ vi: "Kinh Tế Xanh & Nông Nghiệp Đô Thị Tuần Hoàn", en: "Urban Green Economy & Circular Agriculture Studio", zh: "城市绿色经济与循环农业工作室" }),
        url: 'https://yeutrongcay.com/kiem-tien-tu-vuon',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'All',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'VND'
        },
        description: tx({ vi: "Bộ gợi ý mô hình theo ban công, mô phỏng chi phí thử nghiệm & dòng tiền 12 tháng theo giả định minh bạch, 6 công cụ tương tác và thư viện 144+ cẩm nang nông nghiệp đô thị.", en: "Balcony track matcher, hypothetical pilot cost and 12-month break-even simulator, 6 interactive urban agriculture tools, and 144+ source-backed field guides across 6 independent silos.", zh: "阳台作物匹配器、假设试点成本与12个月盈亏平衡模拟器、6个互动城市农业工具，以及横跨6个独立栏目的144多篇溯源实地指南。" })
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: tx({ vi: "Trang chủ", en: "Home", zh: "首页" }),
            item: 'https://yeutrongcay.com/'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: tx({ vi: "Kinh Tế Xanh & Nông Nghiệp Đô Thị", en: "Green Economy Studio", zh: "绿色经济工作室" }),
            item: 'https://yeutrongcay.com/kiem-tien-tu-vuon'
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: tx({ vi: "Cổng Kinh Tế Xanh & Nông Nghiệp Đô Thị", en: "Urban Green Economy Hub", zh: "城市绿色经济中心" }),
        description: tx({ vi: "6 chuyên mục độc lập cấp 1, 30 chủ đề thực hành, 144+ cẩm nang và 6 công cụ tính toán tương tác.", en: "6 independent specialized silos, 30 topics, 144+ field guides, and 6 interactive calculators.", zh: "6个独立专业栏目、30个主题、144多篇实地指南以及6个互动计算器。" }),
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
    [hubFaqs, isEn, language]
  );

  useSEO({
    title: tx({ vi: "Kinh Tế Xanh & Nông Nghiệp Đô Thị Tuần Hoàn (144+ Cẩm Nang & 6 Công Cụ) | Yêu Trồng Cây", en: "Urban Green Economy & Circular Bio-Agriculture Studio | Yeu Trong Cay", zh: "城市绿色经济与循环生物农业工作室 | YeuTrongCay" }),
    description: tx({ vi: "Cổng tri thức & công cụ nông nghiệp đô thị: gợi ý mô hình theo nắng/diện tích, mô phỏng chi phí thử nghiệm có hao hụt, 6 công cụ kỹ thuật và 144+ bài hướng dẫn thực tế.", en: "Match balcony light and weekly hours to 6 independent eco-agriculture silos, simulate pilot batch costs with spoilage buffers, and browse 144+ field guides.", zh: "将阳台光照和每周工时匹配至6个独立生态农业栏目，模拟损耗缓冲的试点批次成本，并浏览144多篇实地指南。" }),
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
            <span>{tx({ vi: "Kinh Tế Xanh & Nông Nghiệp Đô Thị", en: "Green Economy Studio", zh: "绿色经济工作室" })}</span>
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
                {tx({ vi: "Câu Hỏi Thường Gặp Về Kinh Tế Vườn Đô Thị", en: "Frequently Asked Questions — Urban Green Economy", zh: "常见问题 — 城市绿色经济" })}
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
