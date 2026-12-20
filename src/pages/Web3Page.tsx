import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  ShieldCheck,
  HelpCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Web3SandboxSection } from '../components/Web3SandboxSection.tsx';
import { useSEO } from '../utils/useSEO.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { tx } from '../utils/localeUtils.ts';

export const Web3Page: React.FC = () => {
  const { t, isEn } = useLanguage();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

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
              a: 'Yes. Tab 1 (Academy & Safety Quiz), Tab 4 (Verify & SHA-256 Lab), Tab 5 (7-Day Escrow Simulator), and Practice Mode in Tab 6 (Agri-DeFi & DAO) work 100% without a browser wallet.'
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
              q: 'Does Yêu Trồng Cây ever ask for my 12-word Seed Phrase or Private Key?',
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
              a: 'Có. Bạn có thể học & làm bài kiểm tra bảo mật ở Tab 1, kiểm tra mã SHA-256 và tra cứu `ownerOf` trên sổ cái ở Tab 4, thực hành hợp đồng Escrow 7 ngày ở Tab 5 và chạy thử Agri-DeFi/DAO ở Tab 6 mà không cần cài ví.'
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
        name: tx({ vi: "Phòng Lab Web3 Thực Vật & Hộ Chiếu Cây Trồng Số", en: "Botanical Web3 Studio & Digital Plant Passport Lab", zh: "植物学 Web3 工作室与数字植物护照实验室" }),
        url: 'https://yeutrongcay.com/web3-sandbox',
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'All',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'VND'
        },
        description: tx({ vi: "Môi trường thực hành Web3 thực vật 0đ trên Testnet: trắc nghiệm chống lừa đảo, vòi Faucet 5 mạng, đúc Hộ Chiếu Cây Dynamic NFT ERC-721, tra cứu SHA-256 không cần ví, mô phỏng Escrow 7 ngày và Agri-DeFi ReFi DAO.", en: "$0 Testnet Web3 botanical sandbox: security quiz, 5-chain faucets, Dynamic ERC-721 Plant Passports, wallet-free SHA-256 verifier, 7-day biosecurity Escrow simulator, and Agri-DeFi & ReFi DAO.", zh: "¥0 Testnet Web3植物沙盒：安全测试、5链水龙头、动态ERC-721植物护照、免钱包SHA-256验证器、7天生物安全托管模拟器及Agri-DeFi与ReFi DAO。" })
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
            name: tx({ vi: "Hộ Chiếu Cây Trồng & Web3 Sandbox", en: "Botanical Web3 Studio", zh: "植物Web3工作室" }),
            item: 'https://yeutrongcay.com/web3-sandbox'
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'LearningResource',
        name: tx({ vi: "Học Viện Web3 & Hộ Chiếu Thực Vật Số (100% Testnet)", en: "Web3 & Digital Plant Passport Academy (100% Testnet)", zh: "Web3与数字植物护照学院 (100% Testnet)" }),
        educationalLevel: 'Beginner',
        isAccessibleForFree: true,
        inLanguage: tx({ vi: "vi", en: "en", zh: "zh" }),
        url: 'https://yeutrongcay.com/web3-sandbox'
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
    [isEn, web3Faqs]
  );

  useSEO({
    title: tx({ vi: "Phòng Lab Web3 Thực Vật & Hộ Chiếu Cây Trồng Số (100% Testnet) | Yêu Trồng Cây", en: "Botanical Web3 Studio & Digital Plant Passport (100% Testnet) | Yeu Trong Cay", zh: "植物Web3工作室与数字植物护照 (100% Testnet) | YeuTrongCay" }),
    description: tx({ vi: "Thực hành Web3 0đ tiền thật: kiểm chứng vân tay SHA-256 không cần ví, trạm Faucet 5 mạng Testnet, đúc Hộ Chiếu Cây Dynamic NFT ERC-721, mô phỏng Escrow 7 ngày và Agri-DeFi DAO.", en: "Learn Web3 safely at 0 cost: verify SHA-256 plant DNA without a wallet, claim 5-chain testnet faucets, mint Dynamic ERC-721 Plant Passports, and simulate 7-day Escrow & Agri-DeFi.", zh: "零成本安全学习Web3：无需钱包验证SHA-256植物DNA、领取5条Testnet水龙头、铸造动态ERC-721植物护照，以及模拟7天托管与Agri-DeFi。" }),
    canonicalUrl: 'https://yeutrongcay.com/web3-sandbox',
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
          className="flex items-center gap-1.5 text-xs text-forest-700 dark:text-forest-300"
        >
          <Link
            to="/"
            className="hover:text-forest-950 dark:hover:text-white flex items-center gap-1 transition"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{t('plantDetail.breadcrumbHome')}</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-forest-400 dark:text-forest-500 shrink-0" />
          <span className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>
              {tx({ vi: "Phòng Lab Web3 & Hộ Chiếu Cây Trồng Số", en: "Botanical Web3 Studio & Plant Passport", zh: "植物Web3工作室与植物护照" })}
            </span>
          </span>
        </nav>
      </div>

      {/* Main Dedicated Content */}
      <main className="flex-1 flex flex-col">
        <Web3SandboxSection />

        {/* AEO / SEO FAQ Section */}
        <section className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 pb-12 pt-4 w-full print:hidden">
          <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-5 sm:p-7 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-herbal-600 dark:text-emerald-400" />
              <h2 className="font-serif font-bold text-lg sm:text-xl text-forest-950 dark:text-cream-50">
                {tx({ vi: "Câu Hỏi Thường Gặp Về Web3 Sandbox & Hộ Chiếu Cây Số", en: "Frequently Asked Questions — Botanical Web3 Studio", zh: "常见问题 — 植物Web3工作室" })}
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
