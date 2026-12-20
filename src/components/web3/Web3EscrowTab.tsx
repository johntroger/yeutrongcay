import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileCheck2,
  ArrowRight,
  Check,
  AlertTriangle,
  RotateCcw,
  Terminal,
  ShieldCheck,
  Scale,
  ExternalLink
} from 'lucide-react';
import {
  ESCROW_SCENARIOS,
  createInitialEscrowState,
  advanceEscrowSimulation,
  toggleEscrowChecklistItem,
  triggerEscrowDispute,
  resolveEscrowDispute,
  type EscrowSimulationState
} from '../../engines/web3/web3SandboxEngine.ts';
import { tx } from '../../utils/localeUtils.ts';

interface Web3EscrowTabProps {
  isEn: boolean;
  onEscrowCompleted?: (params: { summaryVi: string; summaryEn: string }) => void;
}

export const Web3EscrowTab: React.FC<Web3EscrowTabProps> = ({
  isEn,
  onEscrowCompleted
}) => {
  const [escrow, setEscrow] = useState<EscrowSimulationState>(() =>
    createInitialEscrowState(ESCROW_SCENARIOS[0].id)
  );
  const [disputeInput, setDisputeInput] = useState(
    'Phát hiện rệp sáp dưới kẽ lá trong ngày cách ly thứ 3'
  );
  const [isDisputeOpen, setIsDisputeOpen] = useState(false);

  const currentScenario =
    ESCROW_SCENARIOS.find((s) => s.id === escrow.scenarioId) || ESCROW_SCENARIOS[0];

  const handleSelectScenario = (scenarioId: string) => {
    setEscrow(createInitialEscrowState(scenarioId));
    setIsDisputeOpen(false);
  };

  const handleAdvance = () => {
    const next = advanceEscrowSimulation(escrow);
    setEscrow(next);
    if (next.status === 'INSPECTION_PASSED') {
      onEscrowCompleted?.({
        summaryVi: `Hoàn tất Escrow "${currentScenario.titleVi}" (${next.depositTokens} Token)`,
        summaryEn: `Completed Escrow "${currentScenario.titleEn}" (${next.depositTokens} Tokens)`
      });
    }
  };

  const handleTriggerDispute = () => {
    const next = triggerEscrowDispute(
      escrow,
      disputeInput,
      '7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069'
    );
    setEscrow(next);
    setIsDisputeOpen(false);
  };

  const handleResolveDispute = (outcome: 'refund_buyer' | 'split_50_50') => {
    const next = resolveEscrowDispute(escrow, outcome);
    setEscrow(next);
    if (next.status === 'DISPUTE_RESOLVED') {
      onEscrowCompleted?.({
        summaryVi: `Xử lý tranh chấp Escrow (${outcome === 'refund_buyer' ? 'Hoàn 100% cọc' : 'Chia 50/50'})`,
        summaryEn: `Resolved Escrow Dispute (${outcome === 'refund_buyer' ? '100% Refund' : '50/50 Split'})`
      });
    }
  };

  const stepNum =
    escrow.status === 'IDLE'
      ? 0
      : escrow.status === 'DEPOSIT_LOCKED'
      ? 1
      : escrow.status === 'DISPATCHED_QUARANTINE' || escrow.status === 'DISPUTE_OPENED'
      ? 2
      : 3;

  return (
    <div className="space-y-5 animate-in fade-in">
      {/* Main Escrow Card */}
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-5 sm:p-6 border border-forest-100 dark:border-slate-800 shadow-sm space-y-5">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-forest-100 dark:border-slate-800">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 flex items-center gap-2">
              <FileCheck2 className="w-4 h-4" />
              <span>
                {tx({ vi: "Mô Phỏng Smart Contract Escrow Đổi Cây & Cách Ly An Toàn Sinh Học 7 Ngày", en: "Smart Contract P2P Plant Swap Escrow & 7-Day Biosecurity Lab", zh: "智能合约 P2P 植物交换托管与 7 天生物安全实验室" })}
              </span>
            </span>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {tx({ vi: "Thực hành cả 2 kịch bản: giao nhận sạch bệnh hoàn cọc tự động (+15 Trái Tim ❤️) và khiếu nại rệp sáp/thối rễ kèm bằng chứng ảnh SHA-256.", en: "Test both clean delivery completion and pest dispute resolution backed by SHA-256 photo evidence.", zh: "测试清洁交付完成及由 SHA-256 照片证据支持的病虫害争议解决。" })}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <Link
              to="/trao-doi-cay"
              className="px-3.5 py-2 rounded-xl bg-cream-50 dark:bg-charcoal-800 border border-forest-200 dark:border-slate-700 hover:border-emerald-400 text-xs font-bold text-forest-800 dark:text-cream-100 flex items-center gap-1.5 transition"
            >
              <span>{tx({ vi: "Đến Trạm Đổi Cây", en: "Live Swap Hub", zh: "实时植物交换站" })}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => {
                setEscrow(createInitialEscrowState(escrow.scenarioId));
                setIsDisputeOpen(false);
              }}
              className="px-3.5 py-2 rounded-xl bg-forest-100 dark:bg-charcoal-800 hover:bg-forest-200 text-forest-900 dark:text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{tx({ vi: "Làm Lại", en: "Reset", zh: "重置" })}</span>
            </button>
          </div>
        </div>

        {/* Scenario & Parameters Config */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 space-y-2">
            <label className="text-xs font-bold text-forest-900 dark:text-white block">
              {tx({ vi: "1. Chọn Kịch Bản Giao Lưu Cây Giống:", en: "1. Choose Botanical Swap Scenario:", zh: "1. 选择植物交换场景：" })}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {ESCROW_SCENARIOS.map((sc) => {
                const active = sc.id === escrow.scenarioId;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => handleSelectScenario(sc.id)}
                    className={`p-3 rounded-2xl border text-left transition cursor-pointer ${
                      active
                        ? 'bg-teal-50 dark:bg-teal-950/60 border-teal-500 text-teal-950 dark:text-white shadow-xs'
                        : 'bg-cream-50/70 dark:bg-charcoal-950/50 border-forest-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-teal-400'
                    }`}
                  >
                    <p className="text-xs font-bold line-clamp-2">{isEn ? sc.titleEn : sc.titleVi}</p>
                    <span className="text-[10px] font-mono text-teal-700 dark:text-teal-400 block mt-1">
                      {sc.defaultDepositTokens} Tokens • {sc.defaultQuarantineDays}d
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 bg-cream-50 dark:bg-charcoal-950/50 p-3 rounded-xl border border-forest-100 dark:border-slate-800">
              {isEn ? currentScenario.plantDescEn : currentScenario.plantDescVi}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3 p-4 rounded-2xl bg-cream-50/70 dark:bg-charcoal-950/50 border border-forest-100 dark:border-slate-800">
            <div>
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
                {tx({ vi: "Tiền Cọc Mỗi Bên", en: "Test Deposit / Side", zh: "双方测试押金" })}
              </label>
              <input
                type="number"
                min={5}
                max={200}
                disabled={escrow.status !== 'IDLE'}
                value={escrow.depositTokens}
                onChange={(e) =>
                  setEscrow(
                    createInitialEscrowState(
                      escrow.scenarioId,
                      Number(e.target.value),
                      escrow.quarantineDays
                    )
                  )
                }
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-200 dark:border-slate-700 text-xs font-mono font-bold disabled:opacity-60"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">
                {tx({ vi: "Ngày Cách Ly", en: "Quarantine Days", zh: "隔离天数" })}
              </label>
              <input
                type="number"
                min={3}
                max={14}
                disabled={escrow.status !== 'IDLE'}
                value={escrow.quarantineDays}
                onChange={(e) =>
                  setEscrow(
                    createInitialEscrowState(
                      escrow.scenarioId,
                      escrow.depositTokens,
                      Number(e.target.value)
                    )
                  )
                }
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-200 dark:border-slate-700 text-xs font-mono font-bold disabled:opacity-60"
              />
            </div>

            <div className="col-span-2 flex items-center justify-between text-xs pt-1 border-t border-forest-100 dark:border-slate-800">
              <span className="text-slate-500">{tx({ vi: "Trạng thái hợp đồng:", en: "Contract State:", zh: "合约状态：" })}</span>
              <span className="font-mono font-bold text-teal-700 dark:text-teal-300">
                {escrow.status}
              </span>
            </div>
          </div>
        </div>

        {/* 3-Step Visual Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div
            className={`p-4 rounded-2xl border transition ${
              stepNum === 1
                ? 'bg-teal-50 dark:bg-teal-950/70 border-teal-500 shadow-xs'
                : stepNum > 1
                ? 'bg-emerald-50/50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900'
                : 'bg-cream-50/60 dark:bg-charcoal-950/40 border-forest-100 dark:border-slate-800'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-bold text-forest-950 dark:text-white flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-teal-600 text-white inline-flex items-center justify-center text-[11px] font-black">
                  1
                </span>
                {tx({ vi: "Khóa Cọc Ký Quỹ", en: "Lock Deposit", zh: "锁定押金" })}
              </span>
              {stepNum > 1 && <Check className="w-4 h-4 text-emerald-600" />}
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {isEn
                ? `Lock ${escrow.depositTokens} test tokens per party (${escrow.depositTokens * 2} total) inside neutral smart contract.`
                : `Khóa ${escrow.depositTokens} Token mỗi bên (tổng ${escrow.depositTokens * 2} Token) trong Smart Contract trước khi gửi bưu phẩm.`}
            </p>
          </div>

          <div
            className={`p-4 rounded-2xl border transition ${
              stepNum === 2
                ? 'bg-teal-50 dark:bg-teal-950/70 border-teal-500 shadow-xs'
                : stepNum > 2
                ? 'bg-emerald-50/50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900'
                : 'bg-cream-50/60 dark:bg-charcoal-950/40 border-forest-100 dark:border-slate-800'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-bold text-forest-950 dark:text-white flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-teal-600 text-white inline-flex items-center justify-center text-[11px] font-black">
                  2
                </span>
                {isEn ? `${escrow.quarantineDays}-Day Quarantine` : `Cách Ly ${escrow.quarantineDays} Ngày`}
              </span>
              {stepNum > 2 && <Check className="w-4 h-4 text-emerald-600" />}
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {tx({ vi: "Kiểm tra rệp sáp, nấm rễ theo checklist. Chọn Nghiệm thu sạch bệnh hoặc Mở khiếu nại kèm ảnh SHA-256.", en: "Inspect leaves, roots & pests. Either approve clean condition or open a SHA-256 pest dispute.", zh: "检查叶片、根系和病虫害。确认无病害状态或提交 SHA-256 病虫害争议。" })}
            </p>
          </div>

          <div
            className={`p-4 rounded-2xl border transition ${
              stepNum === 3
                ? 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-500 shadow-xs'
                : 'bg-cream-50/60 dark:bg-charcoal-950/40 border-forest-100 dark:border-slate-800'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-bold text-forest-950 dark:text-white flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-emerald-600 text-white inline-flex items-center justify-center text-[11px] font-black">
                  3
                </span>
                {tx({ vi: "Giải Ngân & Thưởng ❤️", en: "Settlement & Rewards", zh: "结算与奖励" })}
              </span>
              {stepNum === 3 && <Check className="w-4 h-4 text-emerald-600" />}
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {escrow.status === 'DISPUTE_RESOLVED'
                ? isEn
                  ? `Buyer: ${escrow.buyerRefundedTokens} • Seller: ${escrow.sellerReleasedTokens} Tokens.`
                  : `Người nhận: ${escrow.buyerRefundedTokens} • Người gửi: ${escrow.sellerReleasedTokens} Token.`
                : tx({ vi: "Hoàn trả đủ tiền cọc cho hai bên và thưởng +15 Trái Tim Yêu Vườn ❤️.", en: "Clean inspection returns deposits and grants +15 Garden Hearts.", zh: "无菌检查通过后退还押金并奖励 +15 园艺爱心值。" })}
            </p>
          </div>
        </div>

        {/* Biosecurity Checklist & Control Buttons */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-6 p-4 rounded-2xl bg-cream-50/70 dark:bg-charcoal-950/60 border border-forest-100 dark:border-slate-800 space-y-2.5">
            <span className="text-xs font-bold text-forest-950 dark:text-white flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>{tx({ vi: "Bảng Kiểm An Toàn Sinh Học Khi Nhận Cây", en: "7-Day Quarantine Inspection Checklist", zh: "7 天隔离检查清单" })}</span>
            </span>

            <div className="space-y-2">
              {escrow.checklist.map((item) => (
                <label
                  key={item.id}
                  className="flex items-start gap-2.5 text-xs text-forest-900 dark:text-slate-200 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => setEscrow((prev) => toggleEscrowChecklistItem(prev, item.id))}
                    className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>{isEn ? item.labelEn : item.labelVi}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            {/* Primary Action Buttons */}
            <div className="flex flex-wrap gap-2">
              {escrow.status !== 'INSPECTION_PASSED' &&
                escrow.status !== 'DISPUTE_OPENED' &&
                escrow.status !== 'DISPUTE_RESOLVED' && (
                  <button
                    type="button"
                    onClick={handleAdvance}
                    className="flex-1 min-w-[200px] py-2.5 px-4 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm cursor-pointer transition"
                  >
                    <span>
                      {escrow.status === 'IDLE'
                        ? tx({ vi: "Bước 1: Ký Khóa Tiền Cọc", en: "Step 1: Lock Test Deposits", zh: "步骤 1：锁定测试押金" })
                        : escrow.status === 'DEPOSIT_LOCKED'
                        ? isEn
                          ? `Step 2: Dispatch & Start ${escrow.quarantineDays}d Timer`
                          : `Bước 2: Giao Cây & Đếm ${escrow.quarantineDays} Ngày`
                        : tx({ vi: "Bước 3: Xác Nhận Sạch Bệnh & Hoàn Cọc (+15 ❤️)", en: "Step 3: Confirm Healthy & Release (+15 ❤️)", zh: "步骤 3：确认健康并释放押金 (+15 ❤️)" })}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

              {(escrow.status === 'DEPOSIT_LOCKED' || escrow.status === 'DISPATCHED_QUARANTINE') && (
                <button
                  type="button"
                  onClick={() => setIsDisputeOpen(!isDisputeOpen)}
                  className="py-2.5 px-4 rounded-2xl bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{tx({ vi: "Báo Lỗi / Tranh Chấp", en: "Report Pest Dispute", zh: "报告病虫害争议" })}</span>
                </button>
              )}
            </div>

            {isDisputeOpen && (
              <div className="p-3.5 rounded-2xl bg-rose-50/70 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 space-y-2 text-xs">
                <label className="font-bold text-rose-900 dark:text-rose-200 block">
                  {tx({ vi: "Mô tả dấu hiệu sâu bệnh / hư hại:", en: "Pest / Rot Evidence Description:", zh: "病虫害/腐烂痕迹描述：" })}
                </label>
                <input
                  type="text"
                  value={disputeInput}
                  onChange={(e) => setDisputeInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-charcoal-900 border border-rose-200 dark:border-rose-800 text-xs"
                />
                <button
                  type="button"
                  onClick={handleTriggerDispute}
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs cursor-pointer"
                >
                  {tx({ vi: "Đóng Băng Cọc & Nộp Bằng Chứng SHA-256", en: "Freeze Escrow & Attach SHA-256 Proof", zh: "冻结托管并附上 SHA-256 证明" })}
                </button>
              </div>
            )}

            {escrow.status === 'DISPUTE_OPENED' && (
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 space-y-2.5 text-xs">
                <div className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-200">
                  <Scale className="w-4 h-4 text-amber-600" />
                  <span>{tx({ vi: "Phương Án Trọng Tài Giải Quyết Tranh Chấp", en: "Arbiter Resolution Options", zh: "仲裁员解决选项" })}</span>
                </div>
                <p className="text-[11px] text-amber-800 dark:text-amber-300">
                  {escrow.disputeReason}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleResolveDispute('refund_buyer')}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs cursor-pointer"
                  >
                    {tx({ vi: "Hoàn 100% Cọc Cho Người Nhận", en: "100% Refund to Receiver", zh: "100% 退款给接收方" })}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleResolveDispute('split_50_50')}
                    className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs cursor-pointer"
                  >
                    {tx({ vi: "Thỏa Thuận Chia Đôi 50/50", en: "Mutual 50/50 Recovery Split", zh: "双方 50/50 恢复均摊" })}
                  </button>
                </div>
              </div>
            )}

            {/* Live Solidity Event Console */}
            <div className="p-3.5 rounded-2xl bg-charcoal-950 text-emerald-300 border border-slate-800 space-y-2 font-mono text-[11px]">
              <div className="flex items-center justify-between text-slate-400 text-[10px]">
                <span className="flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Smart Contract Event Console</span>
                </span>
                <span>{escrow.events.length} events</span>
              </div>
              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                {escrow.events.map((ev) => (
                  <div key={ev.id} className="p-2 rounded-lg bg-charcoal-900 border border-slate-800/80">
                    <div className="flex items-center justify-between text-amber-300">
                      <span className="font-bold">{ev.eventName}</span>
                      <span className="text-[10px] text-slate-500">{ev.timestamp}</span>
                    </div>
                    <p className="text-emerald-200/90 font-sans text-[11px] mt-0.5">
                      {isEn ? ev.summaryEn : ev.summaryVi}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
