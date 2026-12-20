import React, { useState } from 'react';
import {
  Droplets,
  Check,
  Copy,
  ExternalLink,
  RefreshCw,
  ArrowRightLeft,
  HelpCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import type { WalletState } from '../../services/web3WalletService.ts';
import {
  TESTNET_NETWORK_CATALOG,
  evaluateGasReadiness
} from '../../engines/web3/web3SandboxEngine.ts';
import { tx } from '../../utils/localeUtils.ts';

export const REAL_FAUCETS = [
  {
    name: 'Google Cloud Web3 Faucet',
    network: 'Ethereum Sepolia',
    amount: '0.05 ETH / ngày',
    url: 'https://cloud.google.com/application/web3/faucet/ethereum/sepolia',
    descriptionVi: 'Vòi cấp chính thức của Google Cloud, đăng nhập tài khoản Google để nhận thẳng 0.05 SepoliaETH.',
    descriptionEn: 'Official Google Cloud Web3 faucet granting 0.05 SepoliaETH daily with Google account.'
  },
  {
    name: 'Sepolia PoW Faucet (pk910)',
    network: 'Ethereum Sepolia',
    amount: 'Không giới hạn (PoW)',
    url: 'https://sepolia-faucet.pk910.de',
    descriptionVi: 'Vòi đào miễn phí dùng CPU trình duyệt, không cần đăng nhập hay xác minh danh tính.',
    descriptionEn: 'Proof-of-work faucet. Mine free SepoliaETH with your browser without logins.'
  },
  {
    name: 'QuickNode Multi-Chain Faucet',
    network: 'Base Sepolia / Sepolia',
    amount: '0.05 ETH',
    url: 'https://faucet.quicknode.com/base/sepolia',
    descriptionVi: 'Vòi hỗ trợ cả Base Sepolia và Ethereum Sepolia với tốc độ truyền tức thì.',
    descriptionEn: 'Fast multi-chain faucet supporting both Base Sepolia and Ethereum Sepolia.'
  },
  {
    name: 'Alchemy Sepolia Faucet',
    network: 'Ethereum Sepolia',
    amount: '0.1 ETH / ngày',
    url: 'https://www.alchemy.com/faucets/ethereum-sepolia',
    descriptionVi: 'Vòi nổi tiếng nhất của Alchemy, nhận 0.1 ETH mỗi 24 giờ cho tài khoản Alchemy miễn phí.',
    descriptionEn: 'Most widely used faucet. Receive 0.1 SepoliaETH daily with a free Alchemy login.'
  }
];

interface Web3FaucetTabProps {
  isEn: boolean;
  wallet: WalletState | null;
  handleCopyAddress: () => void;
  copied: boolean;
  onSwitchNetwork?: (chainIdHex: string) => void;
  onRefreshBalance?: () => void;
}

export const Web3FaucetTab: React.FC<Web3FaucetTabProps> = ({
  isEn,
  wallet,
  handleCopyAddress,
  copied,
  onSwitchNetwork,
  onRefreshBalance
}) => {
  const [selectedChainId, setSelectedChainId] = useState<string>('all');
  const [openTroubleIdx, setOpenTroubleIdx] = useState<number | null>(0);

  const gasInfo = wallet?.isConnected
    ? evaluateGasReadiness(wallet.balanceEth, wallet.chainId)
    : null;

  const filteredChains =
    selectedChainId === 'all'
      ? TESTNET_NETWORK_CATALOG
      : TESTNET_NETWORK_CATALOG.filter((n) => n.id === selectedChainId);

  const troubleItems = isEn
    ? [
        {
          q: 'Why does a faucet require 0.001 ETH on Ethereum Mainnet?',
          a: 'Some third-party faucets add anti-bot checks. Use Google Cloud Web3 Faucet or pk910 PoW Faucet for Ethereum Sepolia — both work without any Mainnet ETH balance. Or use our EIP-191 Gasless mode in Tab 3!'
        },
        {
          q: 'I received Testnet ETH, why does my wallet still show 0?',
          a: 'Make sure your wallet is switched to the exact Testnet you requested (for example Base Sepolia vs Ethereum Sepolia) and click Refresh Balance above.'
        }
      ]
    : [
        {
          q: 'Vì sao một số vòi đòi ví phải có sẵn 0.001 ETH Mainnet?',
          a: 'Một số Faucet chống spam bằng điều kiện số dư Mainnet. Để nhận 0đ hoàn toàn không cần tiền thật, hãy chọn Google Cloud Web3 Faucet (đăng nhập Gmail) hoặc Sepolia PoW Faucet (pk910), hoặc dùng chế độ Ký Số EIP-191 0đ Gas ở Tab 3.'
        },
        {
          q: 'Tôi đã nhận trên Faucet nhưng ví vẫn báo 0 ETH?',
          a: 'Hãy kiểm tra xem ví của bạn đã chuyển đúng sang mạng vừa xin coin chưa (ví dụ Base Sepolia khác Ethereum Sepolia), sau đó bấm Làm mới số dư ở khung trên.'
        }
      ];

  return (
    <div className="space-y-5 animate-in fade-in">
      {/* Step 1: Wallet Address & Gas Readiness */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
            <Droplets className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span>
              {tx({ vi: "Bước 1: Sao Chép Địa Chỉ Công Khai & Kiểm Tra Gas Testnet", en: "Step 1: Copy Your Public Address & Check Testnet Gas", zh: "步骤 1：复制您的公开地址并检查 Testnet Gas" })}
            </span>
          </span>

          {wallet?.isConnected && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-amber-800 dark:text-amber-300 bg-cream-50 dark:bg-charcoal-950 px-3 py-1 rounded-full border border-forest-200 dark:border-slate-700">
                {tx({ vi: "Số dư:", en: "Current balance:", zh: "当前余额：" })} {wallet.balanceEth} {wallet.currencySymbol}
              </span>
              {onRefreshBalance && (
                <button
                  type="button"
                  onClick={onRefreshBalance}
                  className="p-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:rotate-180 transition duration-300 cursor-pointer"
                  title={tx({ vi: "Làm mới số dư", en: "Refresh balance", zh: "刷新余额" })}
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          {tx({ vi: "Sao chép địa chỉ công khai 0x... của bạn bên dưới (tuyệt đối không nhập 12 từ khóa khôi phục), rồi dán vào các vòi Faucet chính thức để nhận gas 0đ (+10 Trái Tim ❤️ lần đầu sao chép).", en: "Copy your 0x... public wallet address below (never share your 12-word Seed Phrase), then open any official Testnet Faucet to claim free practice gas.", zh: "在下方复制您的 0x... 公共钱包地址（切勿泄露 12 个助记词），然后打开任意官方 Testnet 水龙头领取免费练习 Gas（首次复制可得 +10 园艺爱心值 ❤️）。" })}
        </p>

        <div className="flex items-center gap-2 max-w-2xl flex-wrap sm:flex-nowrap">
          <input
            type="text"
            readOnly
            value={
              wallet?.address ||
              (tx({ vi: "Vui lòng bấm Kết Nối Ví Web3 ở góc trên trước", en: "Please connect your Web3 wallet in the header first", zh: "请先在页眉连接您的 Web3 钱包" }))
            }
            className="w-full px-4 py-2.5 rounded-xl bg-cream-50 dark:bg-charcoal-950 border border-forest-200 dark:border-slate-700 font-mono text-xs text-emerald-700 dark:text-emerald-300 select-all focus:outline-none"
          />
          <button
            type="button"
            onClick={handleCopyAddress}
            disabled={!wallet?.isConnected}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-45 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition shrink-0 shadow-xs cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span>{tx({ vi: "Đã Chép!", en: "Copied!", zh: "已复制！" })}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>{tx({ vi: "Sao Chép", en: "Copy Address", zh: "复制地址" })}</span>
              </>
            )}
          </button>
        </div>

        {gasInfo && (
          <div
            className={`p-3 rounded-2xl border text-xs flex items-center justify-between flex-wrap gap-2 ${
              gasInfo.status === 'empty' || gasInfo.status === 'low'
                ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
            }`}
          >
            <span className="font-semibold">{isEn ? gasInfo.labelEn : gasInfo.labelVi}</span>
            <span className="font-mono text-[11px] font-bold">
              {wallet?.networkName}
            </span>
          </div>
        )}
      </div>

      {/* Step 2: 5-Chain Faucet Directory */}
      <div className="space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-forest-800 dark:text-forest-300 flex items-center gap-1.5">
            <ExternalLink className="w-3.5 h-3.5" />
            <span>
              {tx({ vi: "Bước 2: Chọn Mạng Testnet & Vòi Cấp Coin Miễn Phí (5 Chuỗi EVM)", en: "Step 2: 5 Supported Testnets & Official Faucets", zh: "步骤 2：5 个支持的 Testnet 与官方水龙头" })}
            </span>
          </h3>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <button
              type="button"
              onClick={() => setSelectedChainId('all')}
              className={`px-3 py-1 rounded-full text-xs font-bold border transition cursor-pointer whitespace-nowrap ${
                selectedChainId === 'all'
                  ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-900'
                  : 'bg-white dark:bg-charcoal-900 text-forest-700 dark:text-slate-300 border-forest-100 dark:border-slate-800'
              }`}
            >
              {tx({ vi: "Tất cả 5 mạng", en: "All 5 Networks", zh: "全部 5 个网络" })}
            </button>
            {TESTNET_NETWORK_CATALOG.map((net) => (
              <button
                key={net.id}
                type="button"
                onClick={() => setSelectedChainId(net.id)}
                className={`px-3 py-1 rounded-full text-xs font-bold border transition cursor-pointer whitespace-nowrap ${
                  selectedChainId === net.id
                    ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-900'
                    : 'bg-white dark:bg-charcoal-900 text-forest-700 dark:text-slate-300 border-forest-100 dark:border-slate-800'
                }`}
              >
                {net.shortName}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredChains.map((net) => {
            const isCurrentChain =
              wallet?.chainId?.toLowerCase() === net.chainIdHex.toLowerCase() ||
              wallet?.chainId?.toLowerCase() === String(net.chainIdDecimal);

            return (
              <div
                key={net.id}
                className="p-5 rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 shadow-sm space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-forest-100 dark:border-slate-800">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-serif font-bold text-sm sm:text-base text-forest-950 dark:text-white">
                        {net.name}
                      </h4>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-forest-50 dark:bg-charcoal-800 text-forest-700 dark:text-emerald-300 border border-forest-200 dark:border-slate-700">
                        Chain ID: {net.chainIdDecimal} ({net.currencySymbol})
                      </span>
                      {isCurrentChain && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                          ✓ {tx({ vi: "Đang chọn trên ví", en: "Active in Wallet", zh: "钱包中活跃" })}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                      {isEn ? net.gasTipEn : net.gasTipVi}
                    </p>
                  </div>

                  {onSwitchNetwork && (
                    <button
                      type="button"
                      onClick={() => onSwitchNetwork(net.chainIdHex)}
                      disabled={isCurrentChain}
                      className="px-3.5 py-2 rounded-xl bg-forest-100 dark:bg-charcoal-800 hover:bg-emerald-100 dark:hover:bg-emerald-950 disabled:opacity-50 text-forest-900 dark:text-emerald-300 font-bold text-xs flex items-center gap-1.5 transition shrink-0 cursor-pointer"
                    >
                      <ArrowRightLeft className="w-3.5 h-3.5" />
                      <span>
                        {isCurrentChain
                          ? tx({ vi: "Đang Kết Nối", en: "Connected", zh: "已连接" })
                          : isEn
                          ? `Switch to ${net.shortName}`
                          : `Chuyển sang ${net.shortName}`}
                      </span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {net.faucets.map((faucet) => (
                    <div
                      key={faucet.name}
                      className="p-4 rounded-2xl bg-cream-50/70 dark:bg-charcoal-950/60 border border-forest-100 dark:border-slate-800 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <h5 className="font-bold text-xs text-forest-950 dark:text-white">
                            {faucet.name}
                          </h5>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 shrink-0">
                            {faucet.amount}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                          {isEn ? faucet.noteEn : faucet.noteVi}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-forest-100 dark:border-slate-800">
                        <span className="text-[10px] text-slate-500">
                          {faucet.requiresLogin
                            ? tx({ vi: "Cần đăng nhập miễn phí", en: "Account sign-in", zh: "账户登录" })
                            : tx({ vi: "Không cần đăng nhập", en: "No login needed", zh: "无需登录" })}
                        </span>
                        <a
                          href={faucet.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1 transition"
                        >
                          <span>{tx({ vi: "Mở Vòi", en: "Open Faucet", zh: "打开水龙头" })}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Troubleshooting FAQ */}
      <div className="p-5 rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 shadow-sm space-y-3">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <h4 className="text-sm font-serif font-bold text-forest-950 dark:text-white">
            {tx({ vi: "Mẹo Xử Lý Khi Lấy Coin Testnet Bị Lỗi", en: "Faucet Troubleshooting Tips", zh: "水龙头故障排除提示" })}
          </h4>
        </div>
        <div className="space-y-2">
          {troubleItems.map((item, idx) => {
            const open = openTroubleIdx === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-forest-100 dark:border-slate-800 bg-cream-50/70 dark:bg-charcoal-950/60 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenTroubleIdx(open ? null : idx)}
                  className="w-full px-4 py-2.5 text-left flex items-center justify-between gap-2 text-xs font-bold text-forest-950 dark:text-white cursor-pointer"
                >
                  <span>{item.q}</span>
                  {open ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
                </button>
                {open && (
                  <p className="px-4 pb-3 pt-1 text-xs text-slate-600 dark:text-slate-300 border-t border-forest-100 dark:border-slate-800 leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
