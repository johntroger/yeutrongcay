import React, { useMemo, useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  ShieldCheck,
  HelpCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Web3SandboxSection } from '../components/Web3SandboxSection.tsx';
import { WEB3_TAB_PATHS } from '../features/web3/Web3StudioHeader.tsx';
import type { Web3StudioTabId } from '../features/web3/types.ts';
import { useSEO } from '../utils/useSEO.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { tx } from '../utils/localeUtils.ts';

interface Web3PageProps {
  initialTab?: Web3StudioTabId;
}

const VALID_TABS: Web3StudioTabId[] = ['learn', 'faucet', 'mint', 'verify', 'escrow', 'defi'];

export const Web3Page: React.FC<Web3PageProps> = ({ initialTab = 'learn' }) => {
  const { t, isEn } = useLanguage();
  const [searchParams] = useSearchParams();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Backwards compatibility: redirect old ?tab= links to dedicated URLs
  const legacyTabParam = searchParams.get('tab') as Web3StudioTabId | null;
  if (legacyTabParam && VALID_TABS.includes(legacyTabParam)) {
    const rest = new URLSearchParams(searchParams);
    rest.delete('tab');
    const qs = rest.toString();
    return <Navigate to={`${WEB3_TAB_PATHS[legacyTabParam]}${qs ? `?${qs}` : ''}`} replace />;
  }

  const tabMeta = useMemo(() => {
    const map: Record<
      Web3StudioTabId,
      {
        title: string;
        description: string;
        crumb: string;
        canonical: string;
      }
    > = {
      learn: {
        title: tx({
          vi: 'Học Viện Web3 & Quiz Chống Lừa Đảo — Hộ Chiếu Cây | Yêu Trồng Cây',
          en: 'Web3 Academy & Safety Quiz — Botanical Passport | Yeu Trong Cay',
          zh: 'Web3 学院与安全测验 — 数字植物护照 | YeuTrongCay'
        }),
        description: tx({
          vi: 'Học Web3 an toàn 0đ tiền thật: lộ trình 6 bước, bài kiểm tra chống lừa đảo Seed Phrase & Mainnet (+15 Trái Tim) và từ điển 12 thuật ngữ nhà vườn.',
          en: 'Learn Web3 safely at $0: 6-step roadmap, anti-phishing safety quiz (+15 Hearts), and 12-term botanical glossary.',
          zh: '零成本安全学习 Web3：6 步路线图、防钓鱼安全测验（+15 爱心）与 12 个园艺 Web3 术语词典。'
        }),
        crumb: tx({ vi: 'Học Viện & Quiz', en: 'Academy & Quiz', zh: '学院与测验' }),
        canonical: `https://yeutrongcay.com${WEB3_TAB_PATHS.learn}`
      },
      faucet: {
        title: tx({
          vi: 'Trạm Gas 0đ & Vòi Faucet 5 Mạng Testnet — Hộ Chiếu Cây | Yêu Trồng Cây',
          en: 'Free Gas Faucets (5 Testnets) — Botanical Web3 | Yeu Trong Cay',
          zh: '免费 Gas 水龙头（5 条测试网）— 植物 Web3 | YeuTrongCay'
        }),
        description: tx({
          vi: 'Nhận ETH, BaseETH, tBNB, POL, ArbETH miễn phí 0đ trên 5 mạng Testnet từ Google Cloud, Coinbase, Alchemy, Chainlink và kiểm tra mức gas khả dụng.',
          en: 'Claim free testnet gas across Ethereum Sepolia, Base Sepolia, BNB Testnet, Polygon Amoy, and Arbitrum Sepolia.',
          zh: '免费领取 Ethereum Sepolia、Base Sepolia、BNB Testnet、Polygon Amoy 与 Arbitrum Sepolia 测试网 Gas。'
        }),
        crumb: tx({ vi: 'Trạm Gas 0đ', en: 'Free Gas Faucets', zh: '免费 Gas 水龙头' }),
        canonical: `https://yeutrongcay.com${WEB3_TAB_PATHS.faucet}`
      },
      mint: {
        title: tx({
          vi: 'Đúc Hộ Chiếu Cây Dynamic NFT ERC-721 — Yêu Trồng Cây',
          en: 'Mint Dynamic ERC-721 Plant Passport — Yeu Trong Cay',
          zh: '铸造动态 ERC-721 植物护照 — YeuTrongCay'
        }),
        description: tx({
          vi: 'Ký số EIP-191 0đ gas hoặc đúc NFT ERC-721 on-chain cho cây trồng, bản vẽ ban công, sáng chế xanh, bí phương và lô rừng 10.000 m².',
          en: 'Sign gasless EIP-191 proofs or mint on-chain ERC-721 Plant Passports for 5 botanical asset classes with live exclusivity checks.',
          zh: '免 Gas 签署 EIP-191 证明或铸造 5 类资产的链上 ERC-721 动态植物护照。'
        }),
        crumb: tx({ vi: 'Đúc Hộ Chiếu NFT', en: 'Mint Passport', zh: '铸造植物护照' }),
        canonical: `https://yeutrongcay.com${WEB3_TAB_PATHS.mint}`
      },
      verify: {
        title: tx({
          vi: 'Tra Cứu Sổ Cái & Kiểm Chứng SHA-256 (Không Cần Ví) | Yêu Trồng Cây',
          en: 'Registry Explorer & SHA-256 Verifier (No Wallet) | Yeu Trong Cay',
          zh: '护照浏览器与 SHA-256 验证器（免钱包）| YeuTrongCay'
        }),
        description: tx({
          vi: 'Băm ảnh/dữ liệu SHA-256 trực tiếp trên trình duyệt, đo hiệu ứng tuyết lở (Avalanche Effect), tra cứu sổ cái hộ chiếu và gọi RPC ownerOf không cần cài ví.',
          en: 'Hash plant photos with SHA-256 client-side, measure avalanche bit flips, search the community registry, and verify on-chain ownerOf without a wallet.',
          zh: '在浏览器本地计算 SHA-256 指纹、测量雪崩效应、检索社区护照库并免钱包调用 ownerOf。'
        }),
        crumb: tx({ vi: 'Tra Cứu & SHA-256', en: 'Verify & SHA-256', zh: '验证与 SHA-256' }),
        canonical: `https://yeutrongcay.com${WEB3_TAB_PATHS.verify}`
      },
      escrow: {
        title: tx({
          vi: 'Mô Phỏng Escrow Đổi Cây & Cách Ly 7 Ngày — Hộ Chiếu Cây | Yêu Trồng Cây',
          en: '7-Day Biosecurity Swap Escrow Simulator | Yeu Trong Cay',
          zh: '7 天生物安全植物交换托管模拟器 | YeuTrongCay'
        }),
        description: tx({
          vi: 'Thực hành hợp đồng thông minh ký quỹ Escrow khi trao đổi cây giống: khóa cọc, checklist cách ly 7 ngày, nghiệm thu hoàn cọc và xử lý tranh chấp rệp sáp.',
          en: 'Practice smart contract escrow for plant swaps: deposit locking, 7-day quarantine checklist, clean release, and SHA-256 pest dispute resolution.',
          zh: '练习植物交换智能合约托管：锁定押金、7 天隔离清单、验收释放与基于 SHA-256 的争议仲裁。'
        }),
        crumb: tx({ vi: 'Escrow Đổi Cây', en: 'Swap Escrow', zh: '交换托管合约' }),
        canonical: `https://yeutrongcay.com${WEB3_TAB_PATHS.escrow}`
      },
      defi: {
        title: tx({
          vi: 'Agri-DeFi, Staking Hạt Giống & ReFi DAO — Hộ Chiếu Cây | Yêu Trồng Cây',
          en: 'Agri-DeFi Seed Staking, Forest ReFi & DAO | Yeu Trong Cay',
          zh: 'Agri-DeFi 种子质押、森林 ReFi 与 DAO | YeuTrongCay'
        }),
        description: tx({
          vi: 'Mô phỏng Staking hạt giống APY 12.5%, biểu đồ lãi kép 12 tháng, ước tính bù trừ CO₂ tại 4 khu rừng Việt Nam và biểu quyết 3 đề xuất DAO cộng đồng.',
          en: 'Explore seed staking yield curves (12.5% APY simulation), forest carbon ReFi benchmarks across 4 Vietnamese reserves, and 3 community DAO proposals.',
          zh: '探索种子质押收益曲线（模拟 APY 12.5%）、4 大越南森林碳汇估算与 3 项社区 DAO 提案投票。'
        }),
        crumb: tx({ vi: 'Agri-DeFi & DAO', en: 'Agri-DeFi & DAO', zh: 'Agri-DeFi 与 DAO' }),
        canonical: `https://yeutrongcay.com${WEB3_TAB_PATHS.defi}`
      }
    };
    return map[initialTab];
  }, [initialTab]);

  const web3Faqs = useMemo(
    () =>
      isEn
        ? [
            {
              q: 'Does using the Web3 Sandbox or minting a Plant Passport cost any real money?',
              a: 'No. Everything on /web3-sandbox runs exclusively on Testnet networks (Ethereum Sepolia, Base Sepolia, BNB Testnet, Polygon Amoy, Arbitrum Sepolia) or in wallet-free Sandbox Practice mode. Mainnet real-money networks are strictly blocked.'
            },
            {
              q: 'Can I verify plant passports and SHA-256 hashes without installing MetaMask?',
              a: 'Yes. Academy & Safety Quiz, Verify & SHA-256 Lab, 7-Day Escrow Simulator, and Practice Mode in Agri-DeFi & DAO work 100% without a browser wallet.'
            },
            {
              q: 'What is the difference between On-Chain ERC-721 Minting and EIP-191 Gasless Signing?',
              a: 'ERC-721 On-Chain Minting calls the `mintPassport` function on the Testnet smart contract and creates a public Blockscout/Etherscan record (requiring free Testnet gas). EIP-191 Signing creates a cryptographic proof with your wallet at 0 gas.'
            },
            {
              q: 'How does the Exclusivity Shield prevent duplicate plant passports?',
              a: 'Before minting, the registry checks 3 layers: (1) 24-hour Burn-to-Reincarnate grace lock, (2) image SHA-256 fingerprint, and (3) normalized botanical key + fuzzy similarity (>=85%). Geo-Forest NFTs allocate unique 10,000 m² (1 ha) lots verified by GPS.'
            },
            {
              q: 'Does Yeu Trong Cay ever ask for my 12-word Seed Phrase or Private Key?',
              a: 'Never. Any website asking for your 12-word Seed Phrase or Private Key is a phishing scam. Only your public 0x... wallet address and explicit wallet confirmation popups are ever used.'
            },
            {
              q: 'Are the Agri-DeFi APY yields and forest CO₂ numbers financial or carbon-market guarantees?',
              a: 'No. Both the 12.5% Seed Staking APY and per-hectare forest CO₂ figures are educational Testnet simulations designed to explain DeFi and ReFi concepts transparently.'
            }
          ]
        : [
            {
              q: 'Thực hành trên Web3 Sandbox hoặc đúc Hộ Chiếu Cây có tốn tiền thật không?',
              a: 'Hoàn toàn không (0đ tiền thật). Mọi giao dịch trên /web3-sandbox chỉ chạy trên các mạng Testnet (Ethereum Sepolia, Base Sepolia, BNB Testnet, Polygon Amoy, Arbitrum Sepolia) hoặc chế độ Thực Hành Không Cần Ví. Hệ thống tự động chặn nếu phát hiện ví đang ở mạng Mainnet tiền thật.'
            },
            {
              q: 'Tôi chưa cài ví MetaMask/Rabby thì có dùng được trang này không?',
              a: 'Có. Bạn có thể học & làm bài kiểm tra bảo mật ở mục Học Viện & Quiz, kiểm tra mã SHA-256 và tra cứu `ownerOf` trên sổ cái ở mục Tra Cứu & SHA-256, thực hành hợp đồng Escrow 7 ngày và chạy thử Agri-DeFi/DAO mà không cần cài ví.'
            },
            {
              q: 'Đúc On-Chain ERC-721 và Ký Số EIP-191 0đ Gas khác nhau thế nào?',
              a: 'Đúc On-Chain gửi giao dịch gọi hàm `mintPassport` lên Smart Contract Testnet để tra cứu trực tiếp trên Etherscan/Blockscout (cần một ít coin Testnet miễn phí từ Faucet). Ký số EIP-191 xác thực bằng chữ ký mật mã của ví và không tốn bất kỳ gas nào.'
            },
            {
              q: 'Cơ chế Độc Bản chống đúc trùng lặp hộ chiếu cây hoạt động ra sao?',
              a: 'Hệ thống kiểm tra 3 tầng: (1) Thời hạn ân hạn 24 giờ sau khi hóa vàng tái sinh, (2) Mã băm ảnh SHA-256, và (3) Khóa định danh chuẩn hóa kèm thuật toán Fuzzy Matching (>=85%). Riêng lớp Rừng Sinh Thái phân lô độc lập theo từng 10.000 m² (1 ha) xác thực GPS.'
            },
            {
              q: 'Yêu Trồng Cây có bao giờ hỏi 12 từ khóa khôi phục (Seed Phrase) hay Private Key không?',
              a: 'Tuyệt đối không bao giờ. Bất kỳ trang web nào yêu cầu nhập 12 từ khóa khôi phục đều là giả mạo. Trang chỉ dùng địa chỉ công khai 0x... và cửa sổ xác nhận chính thức của ví.'
            },
            {
              q: 'Lãi suất Staking 12.5% APY và số liệu tấn CO₂ rừng có phải cam kết tài chính hay tín chỉ thương mại?',
              a: 'Không. Toàn bộ tỷ suất APY 12.5% và mức hấp thụ CO₂ theo hecta đều là số liệu giả định phục vụ giáo dục DeFi & ReFi trên Testnet.'
            }
          ],
    [isEn]
  );

  const jsonLdSchemas = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: tabMeta.title,
        url: tabMeta.canonical,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'All',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'VND'
        },
        description: tabMeta.description
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' }),
            item: 'https://yeutrongcay.com/'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: tx({ vi: 'Hộ Chiếu Cây', en: 'Plant Passport', zh: '植物护照' }),
            item: 'https://yeutrongcay.com/web3-sandbox'
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: tabMeta.crumb,
            item: tabMeta.canonical
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'LearningResource',
        name: tx({
          vi: 'Học Viện Web3 & Hộ Chiếu Thực Vật Số (100% Testnet)',
          en: 'Web3 & Digital Plant Passport Academy (100% Testnet)',
          zh: 'Web3 与数字植物护照学院 (100% Testnet)'
        }),
        educationalLevel: 'Beginner',
        isAccessibleForFree: true,
        inLanguage: tx({ vi: 'vi', en: 'en', zh: 'zh' }),
        url: tabMeta.canonical
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: web3Faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a
          }
        }))
      }
    ],
    [tabMeta, web3Faqs]
  );

  useSEO({
    title: tabMeta.title,
    description: tabMeta.description,
    canonicalUrl: tabMeta.canonical,
    ogImage: 'https://yeutrongcay.com/yeutrongcay-nong-nghiep-so.jpg',
    ogType: 'website',
    jsonLdSchemas
  });

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-forest-950 text-charcoal-900 dark:text-cream-100 flex flex-col transition-colors duration-200">
      {/* Breadcrumb Navigation */}
      <div className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 pt-3 pb-1 w-full print:hidden">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-forest-700 dark:text-forest-300 flex-wrap"
        >
          <Link
            to="/"
            className="hover:text-forest-950 dark:hover:text-white flex items-center gap-1 transition"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{t('plantDetail.breadcrumbHome')}</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-forest-400 dark:text-forest-500 shrink-0" />
          <Link
            to="/web3-sandbox"
            className="hover:text-forest-950 dark:hover:text-white flex items-center gap-1 transition"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>
              {tx({ vi: 'Hộ Chiếu Cây', en: 'Plant Passport', zh: '植物护照' })}
            </span>
          </Link>
          <ChevronRight className="w-3 h-3 text-forest-400 dark:text-forest-500 shrink-0" />
          <span className="font-bold text-emerald-700 dark:text-emerald-400">
            {tabMeta.crumb}
          </span>
        </nav>
      </div>

      {/* Main Dedicated Content */}
      <main className="flex-1 flex flex-col">
        <Web3SandboxSection initialTab={initialTab} />

        {/* AEO / SEO FAQ Section */}
        <section className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 pb-12 pt-4 w-full print:hidden">
          <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-5 sm:p-7 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-herbal-600 dark:text-emerald-400" />
              <h2 className="font-serif font-bold text-lg sm:text-xl text-forest-950 dark:text-cream-50">
                {tx({
                  vi: 'Câu Hỏi Thường Gặp Về Web3 Sandbox & Hộ Chiếu Cây Số',
                  en: 'Frequently Asked Questions — Botanical Web3 Studio',
                  zh: '常见问题 — 植物 Web3 工作室'
                })}
              </h2>
            </div>

            <div className="space-y-2.5">
              {web3Faqs.map((faq, idx) => {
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
                      className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-forest-950 dark:text-cream-50 cursor-pointer"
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
