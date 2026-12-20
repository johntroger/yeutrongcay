import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Coins,
  Wallet,
  Check,
  Sparkles,
  TrendingUp,
  RefreshCw,
  Leaf,
  Landmark,
  Vote,
  X,
  ExternalLink,
  Sprout,
  Beaker
} from 'lucide-react';
import { WalletState, web3WalletService } from '../../services/web3WalletService.ts';
import {
  FOREST_REFI_LOTS,
  DAO_PROPOSALS,
  simulateSeedStakingProjection,
  estimateForestCarbonOffset
} from '../../engines/web3/web3SandboxEngine.ts';
import { tx } from '../../utils/localeUtils.ts';

interface Web3DeFiTabProps {
  isEn: boolean;
  wallet: WalletState | null;
  handleConnectWallet: () => void;
  latestDeFiTx: {
    hash: string;
    chainId: string;
    title: string;
    timestamp: string;
  } | null;
  stakingNotice: string | null;
  setStakingNotice: (n: string | null) => void;
  availableSeeds: number;
  stakedBalance: number;
  accumulatedYield: number;
  liveYieldSeeds?: number;
  liveYieldFertilizer?: number;
  stakeAmount: number;
  setStakeAmount: (n: number) => void;
  handleStakeSeeds: (sandboxMode?: boolean) => void;
  handleUnstakeSeeds?: (amount?: number, sandboxMode?: boolean) => void;
  handleClaimYield: (sandboxMode?: boolean) => void;
  isStakingRunning: boolean;
  carbonOffsetCount: number;
  handleOffsetCarbonOnChain: (lotId: string, hectares: number, sandboxMode?: boolean) => void;
  isCarbonRetiring: boolean;
  daoYesCount: number;
  daoNoCount: number;
  daoVoteChoice: 'yes' | 'no' | null;
  isDaoVoting: boolean;
  handleVoteDao: (choice: 'yes' | 'no', proposalId?: number, sandboxMode?: boolean) => void;
  daoSandboxVotes?: Record<number, 'yes' | 'no'>;
}

export const Web3DeFiTab: React.FC<Web3DeFiTabProps> = ({
  isEn,
  wallet,
  handleConnectWallet,
  latestDeFiTx,
  stakingNotice,
  setStakingNotice,
  availableSeeds,
  stakedBalance,
  accumulatedYield,
  liveYieldSeeds = 0,
  liveYieldFertilizer = 0,
  stakeAmount,
  setStakeAmount,
  handleStakeSeeds,
  handleUnstakeSeeds,
  handleClaimYield,
  isStakingRunning,
  carbonOffsetCount,
  handleOffsetCarbonOnChain,
  isCarbonRetiring,
  daoYesCount,
  daoNoCount,
  daoVoteChoice,
  isDaoVoting,
  handleVoteDao,
  daoSandboxVotes = {}
}) => {
  const [executionMode, setExecutionMode] = useState<'onchain' | 'sandbox'>(() =>
    wallet?.isConnected ? 'onchain' : 'sandbox'
  );
  const [selectedLotId, setSelectedLotId] = useState<string>(FOREST_REFI_LOTS[0].id);
  const [carbonHectares, setCarbonHectares] = useState<number>(1);
  const [projectionPrincipal, setProjectionPrincipal] = useState<number>(() =>
    Math.max(50, stakedBalance || 100)
  );

  const isSandbox = executionMode === 'sandbox';

  const projection = useMemo(
    () =>
      simulateSeedStakingProjection({
        principalSeeds: projectionPrincipal,
        apyPercent: 12.5,
        months: 12
      }),
    [projectionPrincipal]
  );

  const carbonEstimate = useMemo(
    () => estimateForestCarbonOffset(selectedLotId, carbonHectares),
    [selectedLotId, carbonHectares]
  );

  // SVG Chart geometry for 12-month simple vs compound yield
  const chartSvg = useMemo(() => {
    const w = 520;
    const h = 160;
    const padX = 28;
    const padY = 18;
    const maxVal = Math.max(1, ...projection.points.map((p) => p.compoundSeeds));
    const minVal = Math.max(0, projection.principalSeeds * 0.98);
    const span = Math.max(1, maxVal - minVal);

    const toX = (idx: number) =>
      padX + (idx / Math.max(1, projection.points.length - 1)) * (w - padX * 2);
    const toY = (val: number) => h - padY - ((val - minVal) / span) * (h - padY * 2);

    const simplePath = projection.points
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(idx).toFixed(1)} ${toY(p.simpleSeeds).toFixed(1)}`)
      .join(' ');
    const compoundPath = projection.points
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(idx).toFixed(1)} ${toY(p.compoundSeeds).toFixed(1)}`)
      .join(' ');

    return { w, h, simplePath, compoundPath };
  }, [projection]);

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Header Banner */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-emerald-950 via-forest-900 to-teal-950 border border-emerald-500/40 text-white shadow-sm space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Coins className="w-3.5 h-3.5" />
            <span>
              {tx({ vi: "Vườn Ươm Agri-DeFi & Tài Chính Tái Tạo (ReFi) · 100% Testnet", en: "Agri-DeFi & Regenerative Finance (ReFi) Sandbox", zh: "Agri-DeFi 与再生金融 (ReFi) 沙盒 · 100% Testnet" })}
            </span>
          </span>
          <span className="text-[11px] font-mono text-amber-300 bg-amber-950/60 px-3 py-0.5 rounded-full border border-amber-600/60">
            {tx({ vi: "Mô Phỏng Giáo Dục · 0đ Tiền Thật", en: "Educational Simulation · $0 Real Money", zh: "教育模拟 · ¥0 真金白银" })}
          </span>
        </div>

        <h2 className="text-lg sm:text-xl font-bold font-serif text-white">
          {tx({ vi: "Kho Gửi Hạt Giống Sinh Lời, Tín Chỉ Carbon Rừng & Biểu Quyết DAO", en: "Seed Staking Vault, Forest Carbon ReFi & Gardener DAO Governance", zh: "种子质押金库、森林碳汇 ReFi 与园艺师 DAO 治理" })}
        </h2>

        <p className="text-xs sm:text-sm text-forest-200/90 leading-relaxed max-w-4xl">
          {tx({ vi: "Bạn có thể chọn chế độ On-Chain Testnet (ký thật trên MetaMask/Rabby) hoặc chế độ Thực Hành Sandbox (0đ, không cần ví) để hiểu rõ cơ chế lãi suất APY, bù trừ Carbon rừng và bỏ phiếu DAO.", en: "Choose Real Testnet On-Chain mode (with MetaMask/Rabby) or Wallet-Free Practice Sandbox mode to understand APY compounding, forest carbon retirement, and transparent DAO voting.", zh: "选择真实 On-Chain Testnet 模式（使用 MetaMask/Rabby）或免钱包练习沙盒模式，了解 APY 复利、森林碳汇抵消和透明的 DAO 投票。" })}
        </p>
      </div>

      {/* Mode Switcher & Wallet Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-2 p-1 rounded-2xl bg-cream-50 dark:bg-charcoal-950 border border-forest-100 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setExecutionMode('onchain')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
              executionMode === 'onchain'
                ? 'bg-forest-900 dark:bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Wallet className="w-3.5 h-3.5" />
            <span>{tx({ vi: "Giao Dịch On-Chain Testnet", en: "Real Testnet On-Chain", zh: "真实 On-Chain Testnet" })}</span>
          </button>
          <button
            type="button"
            onClick={() => setExecutionMode('sandbox')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
              executionMode === 'sandbox'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Beaker className="w-3.5 h-3.5" />
            <span>{tx({ vi: "Thực Hành Không Cần Ví", en: "Practice Sandbox (No Wallet)", zh: "练习沙盒（免钱包）" })}</span>
          </button>
        </div>

        {executionMode === 'onchain' ? (
          wallet?.isConnected ? (
            <div className="text-xs flex items-center gap-2 flex-wrap">
              <span className="font-mono text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800 font-bold">
                ✓ {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)} · {wallet.networkName} ({wallet.balanceEth} {wallet.currencySymbol})
              </span>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleConnectWallet}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition cursor-pointer self-start lg:self-auto"
            >
              <Wallet className="w-4 h-4" />
              <span>{tx({ vi: "Kết Nối Ví Để Gửi On-Chain", en: "Connect Wallet for On-Chain", zh: "连接钱包进行 On-Chain" })}</span>
            </button>
          )
        ) : (
          <span className="text-xs font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/50 px-3 py-1.5 rounded-xl border border-sky-200 dark:border-sky-800">
            {tx({ vi: "Đang bật Thực Hành Sandbox — Chạy tức thì, 0đ gas, không cần cài ví", en: "Sandbox Mode Active — Instant simulation with zero gas & no wallet needed", zh: "沙盒模式已激活 — 零 gas 费、无需钱包，即时模拟" })}
          </span>
        )}
      </div>

      {/* Latest DeFi Tx */}
      {latestDeFiTx && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/60 dark:to-teal-950/60 border border-emerald-300 dark:border-emerald-700 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Check className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-emerald-950 dark:text-emerald-200 block">
                {latestDeFiTx.title}
              </span>
              <span className="text-[11px] font-mono text-emerald-800 dark:text-emerald-300">
                {latestDeFiTx.hash.slice(0, 14)}...{latestDeFiTx.hash.slice(-6)} • {latestDeFiTx.timestamp}
              </span>
            </div>
          </div>

          {latestDeFiTx.hash.startsWith('0x') && latestDeFiTx.hash.length === 66 && (
            <a
              href={web3WalletService.getExplorerTxUrlByNetwork(latestDeFiTx.hash, latestDeFiTx.chainId)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-white dark:bg-charcoal-900 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 font-bold text-xs flex items-center gap-1.5 shrink-0"
            >
              <span>{tx({ vi: "Xem Block Explorer", en: "Block Explorer", zh: "查看区块浏览器" })}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      )}

      {stakingNotice && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/90 border border-emerald-400 text-xs text-emerald-900 dark:text-emerald-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{stakingNotice}</span>
          </div>
          <button type="button" onClick={() => setStakingNotice(null)} className="font-bold cursor-pointer">
            ✕
          </button>
        </div>
      )}

      {/* SECTION 1: SEED STAKING VAULT + 12-MONTH SVG PROJECTION */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 shadow-sm space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-forest-100 dark:border-slate-800 flex-wrap gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            <span>
              {tx({ vi: "1. Kho Gửi Hạt Giống Sinh Lời (Mô Phỏng APY 12.5%)", en: "1. Green Seed Staking Vault (Simulated 12.5% APY)", zh: "1. 绿色种子质押金库（模拟 12.5% APY）" })}
            </span>
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            {isSandbox ? (tx({ vi: "Thực Hành Sandbox", en: "Sandbox Practice", zh: "沙盒练习" })) : tx({ vi: "On-chain Testnet", en: "On-Chain Testnet", zh: "On-chain Testnet" })}
          </span>
        </div>

        {/* 3 KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-2xl bg-cream-50/70 dark:bg-charcoal-950/60 border border-forest-100 dark:border-slate-800">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
              {tx({ vi: "Hạt Giống Đang Gửi", en: "Total Staked Seeds", zh: "总质押种子" })}
            </span>
            <div className="text-xl font-bold font-mono text-emerald-700 dark:text-emerald-300 mt-1">
              {stakedBalance}{' '}
              <span className="text-xs font-sans font-normal text-slate-500">
                {tx({ vi: "hạt testnet", en: "test seeds", zh: "测试种子" })}
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-cream-50/70 dark:bg-charcoal-950/60 border border-forest-100 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {tx({ vi: "Lãi Đang Sinh Lời", en: "Live Yield Ticker", zh: "实时收益播报" })}
              </span>
              {stakedBalance > 0 && (
                <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300">
                  ● LIVE
                </span>
              )}
            </div>
            <div className="text-lg font-bold font-mono text-amber-600 dark:text-amber-400 mt-1 flex items-baseline gap-1.5 flex-wrap">
              <span className="text-emerald-600 dark:text-emerald-400">+{liveYieldSeeds.toFixed(3)} 🌱</span>
              <span>•</span>
              <span>+{liveYieldFertilizer.toFixed(2)} 👝</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-cream-50/70 dark:bg-charcoal-950/60 border border-forest-100 dark:border-slate-800">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
              {tx({ vi: "Hạt Giống Trong Balo Vườn", en: "Backpack Seeds", zh: "花园背包种子" })}
            </span>
            <div className="text-xl font-bold font-mono text-forest-950 dark:text-white mt-1 flex items-center justify-between">
              <span>{availableSeeds} 🌱</span>
              <Link
                to="/vuon-cua-toi"
                className="text-[11px] font-sans font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                {tx({ vi: "Vườn Của Tôi →", en: "My Garden →", zh: "我的花园 →" })}
              </Link>
            </div>
          </div>
        </div>

        {/* Staking Controls */}
        <div className="p-4 rounded-2xl bg-cream-50/60 dark:bg-charcoal-950/40 border border-forest-100 dark:border-slate-800 space-y-3">
          {availableSeeds <= 0 && !isSandbox && (
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between gap-2 flex-wrap">
              <span>
                {tx({ vi: "Balo hiện có 0 hạt giống. Hãy thu hoạch cây ở Vườn Của Tôi hoặc chuyển sang chế độ Thực Hành Không Cần Ví.", en: "0 seeds in your backpack. Harvest plants in My Garden or switch to Sandbox Practice mode.", zh: "背包中共有 0 颗种子。请在“我的花园”中收获植物，或切换至沙盒练习模式。" })}
              </span>
              <button
                type="button"
                onClick={() => setExecutionMode('sandbox')}
                className="px-3 py-1 rounded-lg bg-sky-600 text-white font-bold text-[11px] cursor-pointer"
              >
                {tx({ vi: "Dùng Thử Sandbox", en: "Use Sandbox Mode", zh: "使用沙盒模式" })}
              </button>
            </div>
          )}

          <div className="flex items-center gap-2.5 flex-wrap">
            <input
              type="number"
              min={1}
              max={isSandbox ? 500 : Math.max(1, availableSeeds)}
              value={stakeAmount}
              onChange={(e) =>
                setStakeAmount(
                  Math.max(1, Math.min(isSandbox ? 500 : availableSeeds || 1, Number(e.target.value)))
                )
              }
              className="w-28 px-3.5 py-2.5 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-200 dark:border-slate-700 text-sm font-mono font-bold"
            />

            <button
              type="button"
              onClick={() => handleStakeSeeds(isSandbox)}
              disabled={isStakingRunning || (!isSandbox && (availableSeeds <= 0 || stakeAmount > availableSeeds))}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-45 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer transition"
            >
              {isStakingRunning ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Leaf className="w-3.5 h-3.5" />}
              <span>
                {isSandbox
                  ? isEn
                    ? `Simulate Stake ${stakeAmount} Seeds (+20 ❤️)`
                    : `Thử Gửi ${stakeAmount} Hạt (+20 ❤️)`
                  : tx({ vi: "Gửi Staking On-Chain (+20 ❤️)", en: "Stake On-Chain (+20 ❤️)", zh: "On-Chain 质押 (+20 ❤️)" })}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleClaimYield(isSandbox)}
              disabled={(liveYieldSeeds <= 0 && liveYieldFertilizer <= 0 && accumulatedYield <= 0) || isStakingRunning}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-45 text-forest-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isEn
                  ? `Claim Yield (+${Math.max(1, Math.round(liveYieldSeeds))} 🌱)`
                  : `Rút Lãi (+${Math.max(1, Math.round(liveYieldSeeds))} 🌱 & ${Math.max(1, Math.round(liveYieldFertilizer))} 👝)`}
              </span>
            </button>

            {stakedBalance > 0 && handleUnstakeSeeds && (
              <button
                type="button"
                onClick={() => handleUnstakeSeeds(Math.min(10, stakedBalance), isSandbox)}
                disabled={isStakingRunning}
                className="px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-600 disabled:opacity-45 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer transition"
              >
                <Sprout className="w-3.5 h-3.5 text-lime-300" />
                <span>
                  {isEn
                    ? `Unstake ${Math.min(10, stakedBalance)} Principal`
                    : `Rút Gốc ${Math.min(10, stakedBalance)} Hạt`}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* 12-Month Pure SVG Simple vs Compound Yield Curve */}
        <div className="p-4 rounded-2xl bg-cream-50/70 dark:bg-charcoal-950/50 border border-forest-100 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h4 className="text-xs font-bold text-forest-950 dark:text-white">
                {tx({ vi: "Biểu Đồ Mô Phỏng Lãi Đơn vs Lãi Kép 12 Tháng (Giả Định APY 12.5%)", en: "12-Month Educational Yield Curve (Simple vs Auto-Compound @ 12.5% APY)", zh: "12 个月教育收益曲线（单利与 12.5% APY 自动复利对比）" })}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {isEn
                  ? `Hypothetical projection for ${projectionPrincipal} seeds — educational simulator, not financial return guarantee.`
                  : `Giả định tham khảo cho ${projectionPrincipal} hạt giống — chỉ minh họa toán học DeFi, không phải cam kết lợi nhuận.`}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <label className="text-[11px] text-slate-500">{tx({ vi: "Vốn thử:", en: "Test Principal:", zh: "测试本金：" })}</label>
              <input
                type="range"
                min={50}
                max={1000}
                step={50}
                value={projectionPrincipal}
                onChange={(e) => setProjectionPrincipal(Number(e.target.value))}
                className="accent-emerald-600"
              />
              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300">
                {projectionPrincipal} 🌱
              </span>
            </div>
          </div>

          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${chartSvg.w} ${chartSvg.h}`}
              className="w-full h-40 max-w-full"
              role="img"
              aria-label={tx({ vi: "Biểu đồ dự phóng Staking 12 tháng", en: "12-Month Staking Projection Chart", zh: "12 个月质押预测图表" })}
            >
              <path
                d={chartSvg.simplePath}
                fill="none"
                stroke="#94a3b8"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <path d={chartSvg.compoundPath} fill="none" stroke="#16a34a" strokeWidth="3" />
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="p-2.5 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 block">{tx({ vi: "Lãi đơn (12t)", en: "Simple (12m)", zh: "单利 (12个月)" })}</span>
              <span className="font-mono font-bold text-slate-700 dark:text-slate-200">
                {projection.simpleTotalSeeds} 🌱
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 block">{tx({ vi: "Lãi kép (12t)", en: "Compound (12m)", zh: "复利 (12个月)" })}</span>
              <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                {projection.compoundTotalSeeds} 🌱
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 block">{tx({ vi: "Phân vi sinh", en: "Bonus Bio-Fert", zh: "生物肥奖励" })}</span>
              <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
                +{projection.totalFertilizerBags} 👝
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: REFI FOREST CARBON OFFSET (4 LOTS + SLIDER) */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-forest-100 dark:border-slate-800 flex-wrap gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 flex items-center gap-2">
            <Landmark className="w-4 h-4" />
            <span>
              {tx({ vi: "2. Tài Chính Tái Tạo (ReFi) & Ước Tính Bù Trừ Carbon Rừng", en: "2. Forest Biodiversity ReFi & CO₂ Estimator", zh: "2. 森林生物多样性 ReFi 与 CO₂ 估算器" })}
            </span>
          </span>
          <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
            {tx({ vi: "Đã bù trừ:", en: "Retired:", zh: "已抵消：" })} {carbonOffsetCount} Tấn CO₂ (Testnet)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {FOREST_REFI_LOTS.map((lot) => {
            const active = lot.id === selectedLotId;
            return (
              <button
                key={lot.id}
                type="button"
                onClick={() => setSelectedLotId(lot.id)}
                className={`p-3.5 rounded-2xl border text-left transition cursor-pointer space-y-1.5 ${
                  active
                    ? 'bg-teal-50 dark:bg-teal-950/60 border-teal-500 shadow-xs'
                    : 'bg-cream-50/70 dark:bg-charcoal-950/50 border-forest-100 dark:border-slate-800 hover:border-teal-400'
                }`}
              >
                <span className="text-[10px] font-mono font-bold text-teal-700 dark:text-teal-400 block">
                  {lot.co2TonsPerHaYear}T CO₂ / ha / {tx({ vi: "năm", en: "yr", zh: "年" })}
                </span>
                <h4 className="text-xs font-bold text-forest-950 dark:text-white line-clamp-2">
                  {isEn ? lot.nameEn : lot.nameVi}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isEn ? lot.regionEn : lot.regionVi}
                </p>
              </button>
            );
          })}
        </div>

        <div className="p-4 rounded-2xl bg-cream-50/70 dark:bg-charcoal-950/50 border border-forest-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <label className="text-xs font-bold text-forest-950 dark:text-white">
                {tx({ vi: "Diện tích bảo trợ (hecta):", en: "Protected Area (ha):", zh: "保护区面积 (公顷)：" })}
              </label>
              <input
                type="range"
                min={1}
                max={10}
                value={carbonHectares}
                onChange={(e) => setCarbonHectares(Number(e.target.value))}
                className="accent-teal-600"
              />
              <span className="font-mono text-xs font-bold text-teal-700 dark:text-teal-300">
                {carbonEstimate.hectares} ha = {carbonEstimate.co2TonsAnnual} Tấn CO₂/năm
              </span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-300">
              {isEn ? carbonEstimate.lot.highlightEn : carbonEstimate.lot.highlightVi}{' '}
              ({tx({ vi: "Tương đương", en: "Approx. equivalent to", zh: "大致相当于" })} ~
              {carbonEstimate.equivalentMotorbikeKm.toLocaleString('vi-VN')} km{' '}
              {tx({ vi: "quãng đường xe máy", en: "motorbike travel", zh: "摩托车出行" })}).
            </p>
            <p className="text-[10px] text-slate-500 italic">
              {isEn ? carbonEstimate.disclaimerEn : carbonEstimate.disclaimerVi}
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleOffsetCarbonOnChain(carbonEstimate.lot.id, carbonEstimate.hectares, isSandbox)}
            disabled={isCarbonRetiring}
            className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs shrink-0 cursor-pointer transition"
          >
            {isCarbonRetiring ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
            <span>
              {isSandbox
                ? isEn
                  ? `Simulate Retire ${carbonEstimate.co2TonsAnnual}T CO₂ (+25 ❤️)`
                  : `Thử Bù Trừ ${carbonEstimate.co2TonsAnnual}T CO₂ (+25 ❤️)`
                : isEn
                ? `Retire ${carbonEstimate.co2TonsAnnual}T CO₂ On-Chain (+25 ❤️)`
                : `Bù Trừ ${carbonEstimate.co2TonsAnnual}T CO₂ On-Chain (+25 ❤️)`}
            </span>
          </button>
        </div>
      </div>

      {/* SECTION 3: GARDENER DAO GOVERNANCE (3 BILINGUAL PROPOSALS) */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-forest-100 dark:border-slate-800 flex-wrap gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400 flex items-center gap-2">
            <Vote className="w-4 h-4" />
            <span>
              {tx({ vi: "3. Quản Trị Cộng Đồng DAO Nông Nghiệp (3 Đề Xuất Thực Hành)", en: "3. Gardener DAO Governance (3 Community Proposals)", zh: "3. 园丁 DAO 治理（3个社区提案）" })}
            </span>
          </span>
          <span className="text-[11px] font-mono text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/60 px-3 py-0.5 rounded-full border border-purple-200 dark:border-purple-800">
            {tx({ vi: "1 Ví = 1 Phiếu Biểu Quyết", en: "1 Wallet = 1 Vote", zh: "1 钱包 = 1 票" })}
          </span>
        </div>

        <div className="space-y-3">
          {DAO_PROPOSALS.map((prop) => {
            const isPrimary = prop.id === 1;
            const userVote = isPrimary ? daoVoteChoice : daoSandboxVotes[prop.id] || null;
            const yesTotal = isPrimary
              ? daoYesCount
              : prop.initialYesVotes + (userVote === 'yes' ? 1 : 0);
            const noTotal = isPrimary
              ? daoNoCount
              : prop.initialNoVotes + (userVote === 'no' ? 1 : 0);
            const sum = Math.max(1, yesTotal + noTotal);
            const yesPct = Math.round((yesTotal / sum) * 100);
            const quorumPct = Math.min(100, Math.round((sum / prop.quorumVotes) * 100));

            return (
              <div
                key={prop.id}
                className="p-4 rounded-2xl bg-purple-50/40 dark:bg-purple-950/20 border border-purple-200/80 dark:border-purple-900/60 space-y-3"
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300">
                      {isEn ? prop.categoryEn : prop.categoryVi}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white dark:bg-charcoal-900 text-slate-600 dark:text-slate-300 border border-purple-100 dark:border-slate-700">
                      {prop.isOnChainDefault && !isSandbox
                        ? tx({ vi: "Smart Contract On-Chain", en: "On-Chain Contract", zh: "链上智能合约" })
                        : tx({ vi: "Đề Xuất Sandbox", en: "Sandbox Proposal", zh: "沙盒提案" })}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300 font-bold">
                    {prop.budgetTokens.toLocaleString('vi-VN')} Seed Tokens •{' '}
                    {isEn ? `${prop.daysRemaining}d left` : `Còn ${prop.daysRemaining} ngày`}
                  </span>
                </div>

                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-forest-950 dark:text-white">
                    {isEn ? prop.titleEn : prop.titleVi}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {isEn ? prop.descriptionEn : prop.descriptionVi}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                    <span className="text-emerald-700 dark:text-emerald-400">
                      {tx({ vi: "Tán thành:", en: "YES:", zh: "赞成：" })} {yesTotal} ({yesPct}%)
                    </span>
                    <span className="text-slate-500">
                      {isEn ? `Quorum: ${sum}/${prop.quorumVotes} (${quorumPct}%)` : `Túc số: ${sum}/${prop.quorumVotes} (${quorumPct}%)`}
                    </span>
                    <span className="text-rose-600 dark:text-rose-400">
                      {tx({ vi: "Phản đối:", en: "NO:", zh: "反对：" })} {noTotal}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-forest-100 dark:bg-charcoal-950 overflow-hidden flex">
                    <div className="h-full bg-emerald-500" style={{ width: `${yesPct}%` }} />
                    <div className="h-full bg-rose-500" style={{ width: `${100 - yesPct}%` }} />
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap pt-1">
                  <button
                    type="button"
                    onClick={() => handleVoteDao('yes', prop.id, isSandbox || !prop.isOnChainDefault)}
                    disabled={userVote !== null || isDaoVoting}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
                      userVote === 'yes'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-200 disabled:opacity-50'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>
                      {userVote === 'yes'
                        ? tx({ vi: "Đã Chọn Tán Thành", en: "Voted YES", zh: "已投赞成" })
                        : tx({ vi: "Bỏ Phiếu ĐỒNG Ý", en: "Vote YES", zh: "投票赞成" })}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleVoteDao('no', prop.id, isSandbox || !prop.isOnChainDefault)}
                    disabled={userVote !== null || isDaoVoting}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
                      userVote === 'no'
                        ? 'bg-rose-600 text-white'
                        : 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 hover:bg-rose-200 disabled:opacity-50'
                    }`}
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>
                      {userVote === 'no'
                        ? tx({ vi: "Đã Chọn Phản Đối", en: "Voted NO", zh: "已投反对" })
                        : tx({ vi: "Bỏ Phiếu BÁC BỎ", en: "Vote NO", zh: "投票反对" })}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
