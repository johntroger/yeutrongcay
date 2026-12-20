import React, { useState } from 'react';
import {
  Flame,
  TrendingUp,
  Send,
  ExternalLink,
  Copy,
  Check,
  RefreshCw,
  AlertTriangle
} from 'lucide-react';
import { web3WalletService, type WalletState } from '../../services/web3WalletService.ts';
import {
  plantPassportRegistryService,
  type RegisteredPlantPassport
} from '../../services/plantPassportRegistryService.ts';
import { getNftClassConfig, inferNftClassFromPassport } from '../../config/ecosystemRegistry.ts';
import { tx } from '../../utils/localeUtils.ts';

interface Web3OwnedPassportsSectionProps {
  isEn: boolean;
  wallet: WalletState | null;
  ownedPassports: RegisteredPlantPassport[];
  handleOpenBurnModal: (p: RegisteredPlantPassport) => void;
  onPassportMutated?: (params: {
    type: 'upgrade' | 'transfer';
    passport: RegisteredPlantPassport;
    txHash: string;
    detail: string;
  }) => void;
  onWalletError?: (msg: string | null) => void;
}

export const Web3OwnedPassportsSection: React.FC<Web3OwnedPassportsSectionProps> = ({
  isEn,
  wallet,
  ownedPassports,
  handleOpenBurnModal,
  onPassportMutated,
  onWalletError
}) => {
  const [expandedPanel, setExpandedPanel] = useState<{
    tokenId: string;
    mode: 'upgrade' | 'transfer';
  } | null>(null);
  const [targetStage, setTargetStage] = useState<1 | 2 | 3>(2);
  const [recipientWallet, setRecipientWallet] = useState('');
  const [recipientUsername, setRecipientUsername] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [localNotice, setLocalNotice] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!wallet?.isConnected || ownedPassports.length === 0) {
    return null;
  }

  const handleCopyShareLink = (tokenId: string) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://yeutrongcay.com';
    const url = `${origin}/web3-sandbox/tra-cuu-sha256?token=${encodeURIComponent(tokenId)}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedId(tokenId);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleUpgradeStage = async (p: RegisteredPlantPassport) => {
    if (!wallet?.isConnected) return;
    if (wallet.isMainnetDanger || !wallet.isCorrectNetwork) {
      onWalletError?.(
        tx({ vi: "Vui lòng chuyển sang mạng Testnet được hỗ trợ trước khi nâng cấp!", en: "Please switch to a supported Testnet before updating on-chain!", zh: "在链上更新之前，请切换到受支持的 Testnet！" })
      );
      return;
    }

    const numericId = parseInt(String(p.token_id).replace(/\D/g, ''), 10);
    if (Number.isNaN(numericId)) return;

    onWalletError?.(null);
    setIsProcessing(true);
    setLocalNotice(null);

    try {
      const metadata = {
        name: `${p.plant_name} - Botanical Passport #${p.token_id}`,
        description: `Updated Growth Milestone Stage ${targetStage}/3 on yeutrongcay.com`,
        image: p.image_url,
        external_url: `https://yeutrongcay.com/web3-sandbox/tra-cuu-sha256?token=${p.token_id}`,
        attributes: [
          { trait_type: 'Species', value: p.plant_name },
          { trait_type: 'Scientific Name', value: p.scientific_name },
          { trait_type: 'Evolution Stage', value: `Stage ${targetStage}/3` },
          { trait_type: 'SHA256 Fingerprint', value: p.image_sha256 }
        ]
      };
      const newUri =
        'data:application/json;base64,' +
        btoa(unescape(encodeURIComponent(JSON.stringify(metadata))));

      let txHash = p.transaction_hash;
      if (p.is_onchain && p.contract_address && !/^0x0{40}$/i.test(p.contract_address)) {
        txHash = await web3WalletService.recordGrowthMilestoneOnChain({
          tokenId: numericId,
          newStage: targetStage,
          newSha256Proof: p.image_sha256,
          newUri,
          userAddress: wallet.address as `0x${string}`,
          contractAddress: p.contract_address as `0x${string}`,
          chainId: wallet.chainId
        });
      }

      const res = plantPassportRegistryService.upgradePassportStage({
        tokenId: p.token_id,
        callerWalletAddress: wallet.address,
        newStage: targetStage,
        txHash
      });

      if (!res.success || !res.updatedPassport) {
        throw new Error(res.message);
      }

      setLocalNotice(
        isEn
          ? `Passport #${p.token_id} evolved to Stage ${targetStage}/3!`
          : `Đã nâng cấp Hộ Chiếu #${p.token_id} lên Giai đoạn ${targetStage}/3 thành công!`
      );
      setExpandedPanel(null);
      onPassportMutated?.({
        type: 'upgrade',
        passport: res.updatedPassport,
        txHash,
        detail: `Stage ${targetStage}/3`
      });
    } catch (err: unknown) {
      const e = err as { message?: string };
      onWalletError?.(e.message || (tx({ vi: "Lỗi nâng cấp giai đoạn sinh trưởng", en: "Failed to upgrade growth stage", zh: "升级生长阶段失败" })));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTransferOwnership = async (p: RegisteredPlantPassport) => {
    if (!wallet?.isConnected) return;
    if (wallet.isMainnetDanger || !wallet.isCorrectNetwork) {
      onWalletError?.(
        tx({ vi: "Vui lòng chuyển sang mạng Testnet trước khi chuyển nhượng!", en: "Please switch to a supported Testnet before transferring!", zh: "转账前请切换到受支持的 Testnet！" })
      );
      return;
    }

    const cleanTo = recipientWallet.trim();
    if (!/^0x[a-fA-F0-9]{40}$/.test(cleanTo)) {
      onWalletError?.(
        tx({ vi: "Địa chỉ ví người nhận không hợp lệ (phải bắt đầu bằng 0x và đủ 42 ký tự).", en: "Invalid recipient EVM address (must start with 0x and be 42 characters).", zh: "无效的接收方 EVM 地址（必须以 0x 开头且长达 42 个字符）。" })
      );
      return;
    }

    if (cleanTo.toLowerCase() === wallet.address.toLowerCase()) {
      onWalletError?.(
        tx({ vi: "Không thể chuyển nhượng cho chính địa chỉ ví của bạn.", en: "Cannot transfer to your own wallet address.", zh: "无法转账到您自己的钱包地址。" })
      );
      return;
    }

    const numericId = parseInt(String(p.token_id).replace(/\D/g, ''), 10);
    if (Number.isNaN(numericId)) return;

    onWalletError?.(null);
    setIsProcessing(true);
    setLocalNotice(null);

    try {
      let txHash = p.transaction_hash;
      if (p.is_onchain && p.contract_address && !/^0x0{40}$/i.test(p.contract_address)) {
        txHash = await web3WalletService.transferPassportOnChain({
          tokenId: numericId,
          fromAddress: wallet.address as `0x${string}`,
          toAddress: cleanTo as `0x${string}`,
          contractAddress: p.contract_address as `0x${string}`,
          chainId: wallet.chainId
        });
      }

      const res = plantPassportRegistryService.transferPassportOwnership({
        tokenId: p.token_id,
        fromWallet: wallet.address,
        toWallet: cleanTo,
        toUsername: recipientUsername.trim() || undefined,
        txHash
      });

      if (!res.success || !res.transferredPassport) {
        throw new Error(res.message);
      }

      setLocalNotice(
        isEn
          ? `Passport #${p.token_id} transferred to ${cleanTo.slice(0, 6)}...${cleanTo.slice(-4)}!`
          : `Đã chuyển nhượng Hộ Chiếu #${p.token_id} sang ví ${cleanTo.slice(0, 6)}...${cleanTo.slice(-4)}!`
      );
      setExpandedPanel(null);
      setRecipientWallet('');
      setRecipientUsername('');
      onPassportMutated?.({
        type: 'transfer',
        passport: res.transferredPassport,
        txHash,
        detail: cleanTo
      });
    } catch (err: unknown) {
      const e = err as { message?: string };
      onWalletError?.(e.message || (tx({ vi: "Giao dịch chuyển nhượng thất bại", en: "Transfer transaction rejected or failed", zh: "转账交易被拒绝或失败" })));
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="mt-8 pt-6 border-t border-forest-100 dark:border-slate-800 space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xl">🌿</span>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-forest-950 dark:text-white font-serif">
              {isEn
                ? `Your Owned Plant Passports (${ownedPassports.length})`
                : `Hộ Chiếu Cây Bạn Đang Sở Hữu (${ownedPassports.length})`}
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {tx({ vi: "Quản lý vòng đời Dynamic NFT: nâng cấp giai đoạn sinh trưởng, chuyển nhượng hoặc hóa vàng tái sinh", en: "Dynamic NFT lifecycle: evolve growth milestones, transfer ownership, or burn to reincarnate", zh: "Dynamic NFT 生命周期：演进生长里程碑、转账所有权或销毁以重新铸造" })}
            </p>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
          {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
        </span>
      </div>

      {localNotice && (
        <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 flex items-center justify-between gap-2">
          <span>✓ {localNotice}</span>
          <button type="button" onClick={() => setLocalNotice(null)} className="font-bold cursor-pointer">
            ✕
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ownedPassports.map((p) => {
          const cls = p.nft_class || inferNftClassFromPassport(p);
          const cfg = getNftClassConfig(cls);
          const stageList = isEn ? cfg.stagesEn : cfg.stagesVi;
          const isUpgradeOpen = expandedPanel?.tokenId === p.token_id && expandedPanel.mode === 'upgrade';
          const isTransferOpen = expandedPanel?.tokenId === p.token_id && expandedPanel.mode === 'transfer';

          return (
            <div
              key={p.id || p.token_id}
              className="p-4 rounded-2xl bg-cream-50/70 dark:bg-charcoal-950/70 border border-forest-200 dark:border-slate-800 shadow-xs space-y-3"
            >
              <div className="flex gap-3 items-center">
                <img
                  src={p.image_url}
                  alt={p.plant_name}
                  className="w-16 h-16 rounded-xl object-cover border border-forest-200 dark:border-slate-700 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                      Token #{p.token_id}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-300 font-semibold">
                      {p.network || 'Sepolia'}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-semibold">
                      {isEn ? `Stage ${p.evolution_stage}/3` : `Giai đoạn ${p.evolution_stage}/3`}
                    </span>
                  </div>
                  <h5 className="text-sm font-bold text-forest-950 dark:text-white truncate mt-0.5">
                    {p.plant_name}
                  </h5>
                  <p className="text-[11px] italic text-slate-500 dark:text-slate-400 truncate">
                    {p.scientific_name}
                  </p>
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="pt-2 border-t border-forest-100 dark:border-slate-800 flex items-center flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const nextStage = Math.min(3, (p.evolution_stage || 1) + 1) as 1 | 2 | 3;
                    setTargetStage(nextStage);
                    setExpandedPanel(
                      isUpgradeOpen ? null : { tokenId: p.token_id, mode: 'upgrade' }
                    );
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 border border-emerald-200 dark:border-emerald-800 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition"
                >
                  <TrendingUp className="w-3 h-3" />
                  <span>{tx({ vi: "Nâng Cấp", en: "Evolve Stage", zh: "升级阶段" })}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setExpandedPanel(
                      isTransferOpen ? null : { tokenId: p.token_id, mode: 'transfer' }
                    )
                  }
                  className="px-2.5 py-1.5 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 hover:bg-sky-100 border border-sky-200 dark:border-sky-800 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition"
                >
                  <Send className="w-3 h-3" />
                  <span>{tx({ vi: "Chuyển Nhượng", en: "Transfer", zh: "转账" })}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenBurnModal(p)}
                  className="px-2.5 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 hover:bg-rose-100 border border-rose-200 dark:border-rose-800 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition"
                >
                  <Flame className="w-3 h-3 text-rose-600" />
                  <span>{tx({ vi: "Đốt Tái Sinh", en: "Burn", zh: "销毁" })}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyShareLink(p.token_id)}
                  className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-charcoal-900 text-slate-700 dark:text-slate-300 border border-forest-200 dark:border-slate-700 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                >
                  {copiedId === p.token_id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                  <span>{tx({ vi: "Link", en: "Share", zh: "链接" })}</span>
                </button>

                {p.transaction_hash && p.transaction_hash.startsWith('0x') && p.transaction_hash.length === 66 && (
                  <a
                    href={web3WalletService.getExplorerTxUrlByNetwork(p.transaction_hash, p.network)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-charcoal-900 text-amber-700 dark:text-amber-300 border border-forest-200 dark:border-slate-700 text-[11px] font-semibold flex items-center gap-1"
                  >
                    <span>Tx</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              {/* Inline Upgrade Stage Form */}
              {isUpgradeOpen && (
                <div className="p-3 rounded-xl bg-white dark:bg-charcoal-900 border border-emerald-200 dark:border-emerald-800 space-y-2 text-xs">
                  <label className="font-bold text-forest-950 dark:text-white block">
                    {tx({ vi: "Cập Nhật Cột Mốc Sinh Trưởng (Dynamic NFT):", en: "Record Growth Milestone (Dynamic NFT):", zh: "记录生长里程碑 (Dynamic NFT)：" })}
                  </label>
                  <select
                    value={targetStage}
                    onChange={(e) => setTargetStage(Number(e.target.value) as 1 | 2 | 3)}
                    className="w-full px-3 py-2 rounded-xl bg-cream-50 dark:bg-charcoal-950 border border-forest-200 dark:border-slate-700 text-xs"
                  >
                    <option value={1}>1. {stageList[0]}</option>
                    <option value={2}>2. {stageList[1]}</option>
                    <option value={3}>3. {stageList[2]}</option>
                  </select>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setExpandedPanel(null)}
                      className="px-3 py-1.5 rounded-lg text-slate-600 dark:text-slate-300 text-xs font-semibold cursor-pointer"
                    >
                      {tx({ vi: "Hủy", en: "Cancel", zh: "取消" })}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpgradeStage(p)}
                      disabled={isProcessing}
                      className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      {isProcessing && <RefreshCw className="w-3 h-3 animate-spin" />}
                      <span>{tx({ vi: "Xác Nhận Nâng Cấp", en: "Confirm Milestone", zh: "确认里程碑" })}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Inline Transfer Ownership Form */}
              {isTransferOpen && (
                <div className="p-3 rounded-xl bg-white dark:bg-charcoal-900 border border-sky-200 dark:border-sky-800 space-y-2.5 text-xs">
                  <div className="flex items-start gap-2 text-[11px] text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 p-2 rounded-lg">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>
                      {tx({ vi: "Sau khi chuyển nhượng, ví mới sẽ giữ toàn quyền sở hữu và quyền đốt NFT; bạn sẽ không còn quyền quản lý token này.", en: "Transferring permanently moves ownership and burn rights to the recipient wallet.", zh: "转账将永久把所有权和销毁权限转移给接收方钱包。" })}
                    </span>
                  </div>
                  <input
                    type="text"
                    value={recipientWallet}
                    onChange={(e) => setRecipientWallet(e.target.value)}
                    placeholder={tx({ vi: "Địa chỉ ví người nhận (0x...)", en: "Recipient 0x... wallet address", zh: "接收方 0x... 钱包地址" })}
                    className="w-full px-3 py-2 rounded-xl bg-cream-50 dark:bg-charcoal-950 border border-forest-200 dark:border-slate-700 font-mono text-xs"
                  />
                  <input
                    type="text"
                    value={recipientUsername}
                    onChange={(e) => setRecipientUsername(e.target.value)}
                    placeholder={tx({ vi: "Username @người_nhận (tùy chọn)", en: "Optional recipient @handle", zh: "可选的接收方 @handle" })}
                    className="w-full px-3 py-2 rounded-xl bg-cream-50 dark:bg-charcoal-950 border border-forest-200 dark:border-slate-700 text-xs"
                  />
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setExpandedPanel(null)}
                      className="px-3 py-1.5 rounded-lg text-slate-600 dark:text-slate-300 text-xs font-semibold cursor-pointer"
                    >
                      {tx({ vi: "Hủy", en: "Cancel", zh: "取消" })}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTransferOwnership(p)}
                      disabled={isProcessing}
                      className="px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      {isProcessing && <RefreshCw className="w-3 h-3 animate-spin" />}
                      <span>{tx({ vi: "Xác Nhận Chuyển Nhượng", en: "Confirm Transfer", zh: "确认转账" })}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
