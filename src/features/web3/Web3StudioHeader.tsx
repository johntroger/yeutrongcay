import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Sparkles,
  Wallet,
  Copy,
  Check,
  RefreshCw,
  LogOut,
  AlertCircle,
  BookOpen,
  Droplets,
  Award,
  SearchCheck,
  FileCheck2,
  Coins,
  History,
  Compass
} from 'lucide-react';
import type { WalletState } from '../../services/web3WalletService.ts';
import {
  TESTNET_NETWORK_CATALOG,
  computeMissionProgress,
  evaluateGasReadiness,
  type Web3MissionId
} from '../../engines/web3/web3SandboxEngine.ts';
import type { Web3StudioTabId } from './types.ts';
import { BrandHeart } from '../../components/brand/BrandHeart.tsx';
import { tx } from '../../utils/localeUtils.ts';

interface Web3StudioHeaderProps {
  isEn: boolean;
  activeTab: Web3StudioTabId;
  onTabChange: (tab: Web3StudioTabId) => void;
  wallet: WalletState | null;
  isConnecting: boolean;
  hasInstalledWallet: boolean;
  copiedAddress: boolean;
  onConnectWallet: () => void;
  onDisconnectWallet: () => void;
  onSwitchToSafeTestnet: () => void;
  onSwitchToSpecificNetwork: (chainIdHex: string) => void;
  onRefreshBalance: () => void;
  onCopyAddress: () => void;
  karmaTotal: number;
  karmaBadgeIcon?: string;
  completedMissions: Web3MissionId[];
  registryCount: number;
  txCount: number;
  onOpenActivityDrawer: () => void;
}

export const WEB3_TAB_PATHS: Record<Web3StudioTabId, string> = {
  learn: '/web3-sandbox/hoc-vien-quiz',
  faucet: '/web3-sandbox/tram-gas-0d',
  mint: '/web3-sandbox/duc-ho-chieu-nft',
  verify: '/web3-sandbox/tra-cuu-sha256',
  escrow: '/web3-sandbox/escrow-doi-cay',
  defi: '/web3-sandbox/agri-defi-dao',
};

const STUDIO_TABS: Array<{
  id: Web3StudioTabId;
  labelVi: string;
  labelEn: string;
  labelZh: string;
  badgeVi: string;
  badgeEn: string;
  badgeZh: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'learn',
    labelVi: '1. Học Viện & Quiz',
    labelEn: '1. Academy & Quiz',
    labelZh: '1. 学院与测验',
    badgeVi: '+15 ❤️',
    badgeEn: '+15 ❤️',
    badgeZh: '+15 ❤️',
    icon: BookOpen
  },
  {
    id: 'faucet',
    labelVi: '2. Trạm Gas 0đ',
    labelEn: '2. Free Gas Faucets',
    labelZh: '2. 免费 Gas 水龙头',
    badgeVi: '5 Mạng',
    badgeEn: '5 Chains',
    badgeZh: '5 条链',
    icon: Droplets
  },
  {
    id: 'mint',
    labelVi: '3. Đúc Hộ Chiếu NFT',
    labelEn: '3. Mint Passport',
    labelZh: '3. 铸造植物护照',
    badgeVi: 'ERC-721',
    badgeEn: 'ERC-721',
    badgeZh: 'ERC-721',
    icon: Award
  },
  {
    id: 'verify',
    labelVi: '4. Tra Cứu & SHA-256',
    labelEn: '4. Verify & SHA-256',
    labelZh: '4. 验证与 SHA-256',
    badgeVi: 'Không cần ví',
    badgeEn: 'No Wallet',
    badgeZh: '免钱包',
    icon: SearchCheck
  },
  {
    id: 'escrow',
    labelVi: '5. Escrow Đổi Cây',
    labelEn: '5. Swap Escrow',
    labelZh: '5. 交换托管合约',
    badgeVi: 'Cách ly 7d',
    badgeEn: '7d Safe',
    badgeZh: '7 天隔离',
    icon: FileCheck2
  },
  {
    id: 'defi',
    labelVi: '6. Agri-DeFi & DAO',
    labelEn: '6. Agri-DeFi & DAO',
    labelZh: '6. Agri-DeFi 与 DAO',
    badgeVi: 'APY 12.5%',
    badgeEn: '12.5% APY',
    badgeZh: 'APY 12.5%',
    icon: Coins
  }
];

export const Web3StudioHeader: React.FC<Web3StudioHeaderProps> = ({
  isEn,
  activeTab,
  onTabChange,
  wallet,
  isConnecting,
  hasInstalledWallet,
  copiedAddress,
  onConnectWallet,
  onDisconnectWallet,
  onSwitchToSafeTestnet,
  onSwitchToSpecificNetwork,
  onRefreshBalance,
  onCopyAddress,
  karmaTotal,
  karmaBadgeIcon,
  completedMissions,
  registryCount,
  txCount,
  onOpenActivityDrawer
}) => {
  const missionProgress = computeMissionProgress(completedMissions);
  const gasStatus = wallet?.isConnected
    ? evaluateGasReadiness(wallet.balanceEth, wallet.chainId)
    : null;

  return (
    <div className="space-y-4">
      {/* Main Verdant Clarity Studio Card */}
      <div className="rounded-3xl bg-gradient-to-br from-cream-50 via-forest-50/70 to-emerald-50/70 dark:from-charcoal-900 dark:via-charcoal-900 dark:to-emerald-950/30 border border-forest-100 dark:border-slate-800 p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          {/* Left Identity & Value Proposition */}
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-forest-900 dark:bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl lg:text-[28px] font-serif font-bold text-forest-950 dark:text-cream-50 tracking-tight">
                  {tx({ vi: "Phòng Lab Web3 Thực Vật & Hộ Chiếu Cây Trồng Số", en: "Botanical Web3 Studio & Digital Plant Passport Lab", zh: "植物学 Web3 工作室与数字植物护照实验室" })}
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[11px] font-semibold border border-emerald-200 dark:border-emerald-800">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{tx({ vi: "100% Testnet · 0đ Tiền Thật", en: "100% Testnet · $0 Real Money", zh: "100% Testnet · ¥0 真金白银" })}</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
                {tx({ vi: "Thực hành Web3 an toàn 0đ tiền thật: kiểm chứng vân tay SHA-256 không cần ví, đúc Hộ Chiếu Cây Dynamic NFT ERC-721, thử hợp đồng Escrow cách ly 7 ngày và trải nghiệm Agri-DeFi & ReFi DAO.", en: "Practice Web3 safely without risking real money: verify SHA-256 plant DNA without a wallet, mint evolving ERC-721 passports, test 7-day biosecurity Escrow swaps, and explore Agri-DeFi & ReFi DAO.", zh: "安全练习 Web3 零风险：验证免钱包 SHA-256 植物 DNA，铸造演进式 ERC-721 护照，测试 7 天生物安全托管交换，并探索 Agri-DeFi 与 ReFi DAO。" })}
              </p>
            </div>
          </div>

          {/* Right Wallet Controls & Hearts */}
          <div className="flex items-center gap-2 flex-wrap shrink-0">
            {/* Garden Hearts Pill */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/90 dark:bg-charcoal-800/90 border border-rose-200 dark:border-rose-900/60 text-xs shadow-xs">
              {karmaBadgeIcon ? <span className="text-base leading-none">{karmaBadgeIcon}</span> : <BrandHeart className="w-4 h-4" />}
              <div>
                <span className="text-[10px] text-rose-700 dark:text-rose-300 font-medium block leading-none">
                  {tx({ vi: "Trái Tim Yêu Vườn", en: "Garden Hearts", zh: "园艺爱心值" })}
                </span>
                <span className="font-bold text-rose-600 dark:text-rose-400 font-mono text-xs leading-tight">
                  +{karmaTotal} ❤️
                </span>
              </div>
            </div>

            {wallet?.isConnected ? (
              <div className="flex items-center gap-2 flex-wrap">
                {wallet.isMainnetDanger && (
                  <div className="px-3 py-1.5 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span className="font-bold">{tx({ vi: "CẢNH BÁO TIỀN THẬT", en: "MAINNET BLOCKED", zh: "主网已阻止" })}</span>
                    <button
                      type="button"
                      onClick={onSwitchToSafeTestnet}
                      className="ml-1 px-2 py-0.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-[10px] cursor-pointer"
                    >
                      {tx({ vi: "Đổi Testnet 0đ", en: "Switch Testnet", zh: "切换 Testnet ¥0" })}
                    </button>
                  </div>
                )}

                {/* Address + Copy */}
                <div className="px-3 py-2 rounded-2xl bg-white/90 dark:bg-charcoal-800/90 border border-forest-200 dark:border-slate-700 flex items-center gap-2 text-xs shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono font-bold text-forest-900 dark:text-emerald-300">
                    {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
                  </span>
                  <button
                    type="button"
                    onClick={onCopyAddress}
                    className="text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-300 transition cursor-pointer"
                    title={tx({ vi: "Sao chép địa chỉ ví", en: "Copy wallet address", zh: "复制钱包地址" })}
                    aria-label={tx({ vi: "Sao chép địa chỉ ví", en: "Copy wallet address", zh: "复制钱包地址" })}
                  >
                    {copiedAddress ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Balance with real currencySymbol */}
                <div className="px-3 py-2 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-mono font-bold flex items-center gap-1.5 shadow-xs">
                  <span>{wallet.balanceEth} {wallet.currencySymbol}</span>
                  <button
                    type="button"
                    onClick={onRefreshBalance}
                    className="text-emerald-600 dark:text-emerald-400 hover:rotate-180 transition duration-300 cursor-pointer"
                    title={tx({ vi: "Làm mới số dư", en: "Refresh balance", zh: "刷新余额" })}
                    aria-label={tx({ vi: "Làm mới số dư", en: "Refresh balance", zh: "刷新余额" })}
                  >
                    <RefreshCw className="w-3 h-3" />
                  </button>
                </div>

                {/* 5-Chain Testnet Selector */}
                <select
                  aria-label={tx({ vi: "Chọn mạng Testnet", en: "Select Testnet Network", zh: "选择 Testnet 网络" })}
                  value={
                    TESTNET_NETWORK_CATALOG.find(
                      (n) =>
                        n.chainIdHex.toLowerCase() === wallet.chainId.toLowerCase() ||
                        String(n.chainIdDecimal) === wallet.chainId.toLowerCase()
                    )?.chainIdHex || ''
                  }
                  onChange={(e) => {
                    if (e.target.value) onSwitchToSpecificNetwork(e.target.value);
                  }}
                  className="px-3 py-2 rounded-2xl bg-white dark:bg-charcoal-800 text-forest-900 dark:text-emerald-300 border border-forest-200 dark:border-slate-700 text-xs font-semibold cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {!wallet.isCorrectNetwork && (
                    <option value="">{tx({ vi: "Mạng chưa hỗ trợ", en: "Unsupported Network", zh: "不支持的网络" })}</option>
                  )}
                  {TESTNET_NETWORK_CATALOG.map((net) => (
                    <option key={net.id} value={net.chainIdHex}>
                      {net.shortName} ({tx({ vi: "0đ", en: "Free", zh: "免费" })})
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={onDisconnectWallet}
                  className="p-2 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900 border border-rose-200 dark:border-rose-900 transition cursor-pointer"
                  title={tx({ vi: "Ngắt kết nối ví", en: "Disconnect wallet", zh: "断开钱包" })}
                  aria-label={tx({ vi: "Ngắt kết nối ví", en: "Disconnect wallet", zh: "断开钱包" })}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => onTabChange('verify')}
                  className="px-3.5 py-2 rounded-2xl bg-white dark:bg-charcoal-800 hover:bg-forest-50 dark:hover:bg-slate-800 text-forest-900 dark:text-cream-100 border border-forest-200 dark:border-slate-700 font-semibold text-xs flex items-center gap-1.5 shadow-xs transition cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
                  <span>{tx({ vi: "Khám Phá Không Cần Ví", en: "Explore Without Wallet", zh: "免钱包探索" })}</span>
                </button>

                <button
                  type="button"
                  onClick={onConnectWallet}
                  disabled={isConnecting}
                  className="px-4 py-2 rounded-2xl bg-forest-900 hover:bg-forest-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-sm active:scale-95 transition cursor-pointer"
                >
                  <Wallet className="w-4 h-4" />
                  <span>
                    {isConnecting
                      ? tx({ vi: "Đang Kết Nối...", en: "Connecting...", zh: "连接中..." })
                      : hasInstalledWallet
                      ? tx({ vi: "Kết Nối Ví Web3 (0đ)", en: "Connect Wallet ($0)", zh: "连接钱包 (¥0)" })
                      : tx({ vi: "Kết Nối Ví Thật", en: "Connect Wallet", zh: "连接钱包" })}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 4 Live Studio KPI Mini-Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mt-5 pt-4 border-t border-forest-100/80 dark:border-slate-800">
          {/* KPI 1: Web3 Learning Roadmap */}
          <div className="rounded-2xl bg-white/85 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 px-3.5 py-2.5">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <span>{tx({ vi: "Lộ Trình Web3", en: "Studio Roadmap", zh: "工作室路线图" })}</span>
              <span className="font-mono font-bold text-herbal-700 dark:text-emerald-400">
                {missionProgress.completedCount}/{missionProgress.totalCount}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-forest-950 dark:text-cream-50 mt-0.5 truncate">
              {isEn ? missionProgress.rankEn : missionProgress.rankVi}
            </p>
            <div className="w-full h-1.5 rounded-full bg-forest-100 dark:bg-charcoal-950 mt-1.5 overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${missionProgress.percent}%` }}
              />
            </div>
          </div>

          {/* KPI 2: Registry Passports */}
          <button
            type="button"
            onClick={() => onTabChange('verify')}
            className="text-left rounded-2xl bg-white/85 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 hover:border-emerald-400 px-3.5 py-2.5 transition cursor-pointer"
          >
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {tx({ vi: "Hộ Chiếu Độc Bản Cộng Đồng", en: "Verified Plant Passports", zh: "已验证植物护照" })}
            </p>
            <p className="text-lg sm:text-xl font-bold text-forest-950 dark:text-cream-50">
              {registryCount}{' '}
              <span className="text-xs font-normal text-herbal-700 dark:text-emerald-400">
                {tx({ vi: "tài sản hợp lệ", en: "active NFTs", zh: "活跃 NFT" })}
              </span>
            </p>
          </button>

          {/* KPI 3: Gas & Execution Readiness */}
          <div className="rounded-2xl bg-white/85 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {tx({ vi: "Trạng Thái Thực Hành", en: "Sandbox Mode & Gas", zh: "沙盒模式与 Gas" })}
            </p>
            {wallet?.isConnected && gasStatus ? (
              <p className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400 mt-0.5 line-clamp-2">
                {isEn ? gasStatus.labelEn : gasStatus.labelVi}
              </p>
            ) : (
              <p className="text-xs sm:text-sm font-bold text-forest-800 dark:text-cream-100 mt-0.5">
                {tx({ vi: "Sẵn Sàng Học Không Cần Ví", en: "Wallet-Free Practice Ready", zh: "免钱包练习就绪" })}
              </p>
            )}
          </div>

          {/* KPI 4: Session Activity Ledger */}
          <button
            type="button"
            onClick={onOpenActivityDrawer}
            className="text-left rounded-2xl bg-white/85 dark:bg-charcoal-800/80 border border-forest-100 dark:border-slate-700 hover:border-emerald-400 px-3.5 py-2.5 transition cursor-pointer flex items-center justify-between gap-2"
          >
            <div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {tx({ vi: "Nhật Ký Giao Dịch", en: "Activity Ledger", zh: "活动账本" })}
              </p>
              <p className="text-lg sm:text-xl font-bold text-terracotta-600 dark:text-terracotta-400">
                {txCount}{' '}
                <span className="text-xs font-normal text-slate-500">
                  {tx({ vi: "bản ghi", en: "records", zh: "条记录" })}
                </span>
              </p>
            </div>
            <div className="w-9 h-9 rounded-xl bg-forest-50 dark:bg-charcoal-900 border border-forest-100 dark:border-slate-700 flex items-center justify-center text-forest-700 dark:text-emerald-400 shrink-0">
              <History className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>

      {/* Horizontal Accessible 6-Tab Strip */}
      <div
        role="tablist"
        aria-label={tx({ vi: "Các khu vực thực hành Web3", en: "Web3 Sandbox Studio Tabs", zh: "Web3 沙盒工作室标签页" })}
        className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none"
      >
        {STUDIO_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <Link
              key={tab.id}
              to={WEB3_TAB_PATHS[tab.id]}
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.id)}
              className={`shrink-0 px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 border transition cursor-pointer ${
                isActive
                  ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-950 dark:border-emerald-500 shadow-sm'
                  : 'bg-white dark:bg-charcoal-900 text-forest-800 dark:text-slate-300 border-forest-100 dark:border-slate-800 hover:bg-forest-50 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tx({ vi: tab.labelVi, en: tab.labelEn, zh: tab.labelZh })}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                }`}
              >
                {tx({ vi: tab.badgeVi, en: tab.badgeEn, zh: tab.badgeZh })}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
