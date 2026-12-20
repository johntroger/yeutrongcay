import React, { useState } from 'react';
import {
  X,
  History,
  ExternalLink,
  Copy,
  Check,
  Download,
  Trash2
} from 'lucide-react';
import { web3WalletService } from '../../services/web3WalletService.ts';
import type { Web3TxRecord } from '../../services/web3SandboxStoreService.ts';
import { tx as txLang } from '../../utils/localeUtils.ts';

interface Web3ActivityDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  isEn: boolean;
  txLedger: Web3TxRecord[];
  onClearLedger: () => void;
  onExportJson: () => void;
}

export const Web3ActivityDrawer: React.FC<Web3ActivityDrawerProps> = ({
  isOpen,
  onClose,
  isEn,
  txLedger,
  onClearLedger,
  onExportJson
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopyHash = (id: string, hash: string) => {
    navigator.clipboard?.writeText(hash).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={txLang({ vi: "Nhật Ký Hoạt Động Web3", en: "Web3 Activity Ledger", zh: "Web3 活动账本" })}
    >
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl max-w-2xl w-full border border-forest-200 dark:border-slate-700 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-5 border-b border-forest-100 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-serif font-bold text-forest-950 dark:text-white">
                {txLang({ vi: "Nhật Ký Giao Dịch & Thực Hành Web3", en: "Web3 Studio Activity Ledger", zh: "Web3 工作室活动账本" })}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn
                  ? `${txLedger.length} recorded on-chain, EIP-191, and sandbox actions`
                  : `${txLedger.length} thao tác on-chain, ký số EIP-191 và mô phỏng đã lưu`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-forest-900 dark:hover:text-white hover:bg-forest-50 dark:hover:bg-slate-800 transition cursor-pointer"
            aria-label={txLang({ vi: "Đóng", en: "Close", zh: "关闭" })}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Actions Bar */}
        <div className="px-5 py-3 bg-cream-50 dark:bg-charcoal-950/60 border-b border-forest-100 dark:border-slate-800 flex items-center justify-between flex-wrap gap-2">
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {txLang({ vi: "Lưu cục bộ trên trình duyệt của bạn (0đ Testnet / Sandbox).", en: "Stored locally in your browser (ytc_web3_studio_state_v1).", zh: "保存在本地浏览器中 (ytc_web3_studio_state_v1)。" })}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onExportJson}
              disabled={txLedger.length === 0}
              className="px-3 py-1.5 rounded-xl bg-white dark:bg-charcoal-800 border border-forest-200 dark:border-slate-700 hover:border-emerald-400 text-xs font-bold text-forest-800 dark:text-cream-100 flex items-center gap-1.5 disabled:opacity-40 cursor-pointer transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{txLang({ vi: "Xuất JSON", en: "Export JSON", zh: "导出 JSON" })}</span>
            </button>
            <button
              type="button"
              onClick={onClearLedger}
              disabled={txLedger.length === 0}
              className="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900 text-xs font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5 disabled:opacity-40 cursor-pointer transition"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{txLang({ vi: "Xóa", en: "Clear", zh: "清除" })}</span>
            </button>
          </div>
        </div>

        {/* List */}
        <div className="p-5 overflow-y-auto space-y-3 flex-1">
          {txLedger.length === 0 ? (
            <div className="text-center py-10 space-y-2">
              <History className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
              <p className="text-sm font-bold text-forest-900 dark:text-white">
                {txLang({ vi: "Chưa có giao dịch nào được ghi nhận", en: "No activity recorded yet", zh: "暂无记录活动" })}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                {txLang({ vi: "Hãy thử đúc hoặc ký số Hộ Chiếu Cây, chạy mô phỏng Escrow hoặc gửi Staking/DAO để xem toàn bộ dấu vết tại đây.", en: "Mint or sign a Plant Passport, test Escrow, or try Agri-DeFi Staking/DAO to see every proof logged here.", zh: "铸造或签署植物护照，测试托管，或尝试 Agri-Devi 质押/DAO 以查看所有在此记录的凭证。" })}
              </p>
            </div>
          ) : (
            txLedger.map((tx) => {
              const modeBadge =
                tx.mode === 'onchain'
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                  : tx.mode === 'signature'
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-300 dark:border-amber-800'
                  : 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 border-sky-300 dark:border-sky-800';

              const modeLabel =
                tx.mode === 'onchain'
                  ? 'ON-CHAIN'
                  : tx.mode === 'signature'
                  ? txLang({ vi: 'EIP-191 0đ', en: 'EIP-191 FREE', zh: 'EIP-191 免费' })
                  : 'SANDBOX';

              const explorerUrl =
                tx.mode === 'onchain' && tx.hash.startsWith('0x') && tx.hash.length === 66
                  ? web3WalletService.getExplorerTxUrlByNetwork(tx.hash, tx.chainIdOrNetwork)
                  : null;

              return (
                <div
                  key={tx.id}
                  className="p-3.5 rounded-2xl bg-cream-50/70 dark:bg-charcoal-800/60 border border-forest-100 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${modeBadge}`}>
                        {modeLabel}
                      </span>
                      <span className="text-xs font-bold text-forest-950 dark:text-cream-50">
                        {isEn ? tx.titleEn : tx.titleVi}
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center gap-2 flex-wrap">
                      <span>{tx.chainIdOrNetwork}</span>
                      <span>•</span>
                      <span>{tx.timestamp}</span>
                      <span>•</span>
                      <span className="truncate max-w-[200px]">{tx.hash}</span>
                      <button
                        type="button"
                        onClick={() => handleCopyHash(tx.id, tx.hash)}
                        className="text-slate-400 hover:text-emerald-600 cursor-pointer"
                        title={txLang({ vi: "Sao chép mã", en: "Copy hash", zh: "复制哈希" })}
                      >
                        {copiedId === tx.id ? (
                          <Check className="w-3 h-3 text-emerald-500" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                    </div>
                  </div>

                  {explorerUrl && (
                    <a
                      href={explorerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-charcoal-900 border border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-1 shrink-0 hover:bg-emerald-50 transition"
                    >
                      <span>Explorer</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
