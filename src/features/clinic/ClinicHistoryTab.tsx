import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ClipboardList,
  CheckCircle2,
  Circle,
  Trash2,
  Printer,
  Copy,
  CheckCheck,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import type { ClinicHistoryRecord } from './types.ts';
import { formatPrescriptionMarkdown } from '../../services/clinicHistoryService.ts';
import { getPlantDetailPath } from '../../config/ecosystemRegistry.ts';
import { tx } from '../../utils/localeUtils.ts';

interface ClinicHistoryTabProps {
  records: ClinicHistoryRecord[];
  onToggleMilestone: (recordId: string, milestoneIndex: number) => void;
  onUpdateStatus: (recordId: string, status: ClinicHistoryRecord['status']) => void;
  onDeleteRecord: (recordId: string) => void;
  onReopenInStudio: (record: ClinicHistoryRecord) => void;
  onGoToStudio: () => void;
  isEn: boolean;
}

export const ClinicHistoryTab: React.FC<ClinicHistoryTabProps> = ({
  records,
  onToggleMilestone,
  onUpdateStatus,
  onDeleteRecord,
  onReopenInStudio,
  onGoToStudio,
  isEn: _isEn,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const stats = {
    total: records.length,
    treating: records.filter((r) => r.status === 'treating').length,
    monitoring: records.filter((r) => r.status === 'monitoring').length,
    recovered: records.filter((r) => r.status === 'recovered').length,
  };

  const handleCopyRecord = (rec: ClinicHistoryRecord) => {
    const text = formatPrescriptionMarkdown(rec, tx({ vi: "vi", en: "en", zh: "zh" }));
    navigator.clipboard.writeText(text);
    setCopiedId(rec.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (records.length === 0) {
    return (
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl p-8 sm:p-12 border border-forest-100 dark:border-slate-800 shadow-sm text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto">
          <ClipboardList className="w-7 h-7" />
        </div>
        <div className="max-w-md mx-auto space-y-1.5">
          <h2 className="font-serif font-bold text-xl text-forest-950 dark:text-cream-50">
            {tx({ vi: "Sổ Khám Bệnh Vườn Phố Chưa Có Hồ Sơ", en: "Your Plant Health Log Is Empty", zh: "您的植物健康日志为空" })}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {tx({ vi: "Sau khi chẩn đoán tại Phòng Khám AI, bấm \"Lưu Sổ Khám\" để theo dõi tiến độ điều trị từng ngày và tự động lưu trên máy.", en: "After running a diagnosis in the AI Clinic Studio, click \"Save to Log\" to track your 14-day organic recovery milestones.", zh: "在 AI 诊所工作室完成诊断后，点击“保存到日志”以追踪您的 14 天有机康复里程碑。" })}
          </p>
        </div>
        <button
          type="button"
          onClick={onGoToStudio}
          className="px-5 py-2.5 rounded-2xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-2 hover:opacity-95 transition"
        >
          <Sparkles className="w-4 h-4" />
          <span>{tx({ vi: "Khám Cây Ngay", en: "Go to AI Clinic Studio", zh: "前往 AI 诊所工作室" })}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          {
            label: tx({ vi: "Tổng hồ sơ đã lưu", en: "Total Saved Cases", zh: "已保存病例总数" }),
            value: stats.total,
            tone: 'bg-white dark:bg-charcoal-900 border-forest-100 dark:border-slate-800 text-forest-950 dark:text-cream-50',
          },
          {
            label: tx({ vi: "Đang điều trị", en: "Actively Treating", zh: "积极治疗中" }),
            value: stats.treating,
            tone: 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300',
          },
          {
            label: tx({ vi: "Đang theo dõi", en: "Monitoring Progress", zh: "康复监测中" }),
            value: stats.monitoring,
            tone: 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300',
          },
          {
            label: tx({ vi: "Đã hồi phục", en: "Recovered", zh: "已康复" }),
            value: stats.recovered,
            tone: 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300',
          },
        ].map((box) => (
          <div key={box.label} className={`p-3.5 rounded-2xl border shadow-sm ${box.tone}`}>
            <p className="text-[11px] font-medium opacity-80">{box.label}</p>
            <p className="text-xl font-mono font-bold mt-0.5">{box.value}</p>
          </div>
        ))}
      </div>

      {/* Saved Records */}
      <div className="space-y-4">
        {records.map((rec) => {
          const timeline = rec.diagnosis.recovery_timeline || [];
          const completedCount = rec.completedMilestones.length;
          const progressPct =
            timeline.length > 0 ? Math.round((completedCount / timeline.length) * 100) : 0;

          return (
            <div
              key={rec.id}
              className="bg-white dark:bg-charcoal-900 rounded-3xl p-4 sm:p-6 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-forest-100 dark:border-slate-800">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="font-mono text-slate-500 dark:text-slate-400">
                      {new Date(rec.createdAt).toLocaleDateString(tx({ vi: "vi-VN", en: "en-US", zh: "zh-CN" }))}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-forest-50 dark:bg-charcoal-800 text-forest-800 dark:text-slate-200 font-semibold border border-forest-100 dark:border-slate-700">
                      {rec.plantName || (tx({ vi: "Cây ban công", en: "Potted Plant", zh: "盆栽植物" }))}
                    </span>
                    {rec.matchedPlantSlug && rec.matchedPlantCategory && (
                      <Link
                        to={getPlantDetailPath(rec.matchedPlantCategory, rec.matchedPlantSlug)}
                        className="text-herbal-700 dark:text-emerald-400 hover:underline font-semibold flex items-center gap-0.5"
                      >
                        <span>{tx({ vi: "Hồ sơ cây", en: "Care Guide", zh: "养护指南" })}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                  <h3 className="font-serif font-bold text-base sm:text-lg text-forest-950 dark:text-cream-50">
                    {rec.diagnosis.disease_name}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {rec.diagnosis.primary_cause}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <select
                    value={rec.status}
                    onChange={(e) =>
                      onUpdateStatus(rec.id, e.target.value as ClinicHistoryRecord['status'])
                    }
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border focus:outline-none ${
                      rec.status === 'recovered'
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
                        : rec.status === 'monitoring'
                        ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300'
                        : 'bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-700 text-rose-800 dark:text-rose-300'
                    }`}
                  >
                    <option value="treating">{tx({ vi: "Đang điều trị", en: "Treating", zh: "治疗中" })}</option>
                    <option value="monitoring">{tx({ vi: "Đang theo dõi", en: "Monitoring", zh: "监测中" })}</option>
                    <option value="recovered">{tx({ vi: "Đã hồi phục", en: "Recovered", zh: "已康复" })}</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => onDeleteRecord(rec.id)}
                    aria-label={tx({ vi: "Xóa hồ sơ", en: "Delete case", zh: "删除病例" })}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Interactive Recovery Checklist */}
              {timeline.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-forest-900 dark:text-cream-100">
                      {tx({ vi: "Tiến độ thực hiện phác đồ:", en: "Recovery Checklist:", zh: "康复检查清单：" })}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                      {completedCount}/{timeline.length} ({progressPct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-cream-200 dark:bg-charcoal-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {timeline.map((m, idx) => {
                      const done = rec.completedMilestones.includes(idx);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => onToggleMilestone(rec.id, idx)}
                          className={`p-2.5 rounded-xl border text-left flex items-start gap-2 transition ${
                            done
                              ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700'
                              : 'bg-cream-100/70 dark:bg-charcoal-800 border-forest-100 dark:border-slate-700 hover:border-herbal-500'
                          }`}
                        >
                          {done ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                          )}
                          <div className="text-[11px]">
                            <span className="font-bold text-forest-950 dark:text-cream-50 block">
                              {m.day}
                            </span>
                            <span
                              className={
                                done
                                  ? 'line-through text-slate-500 dark:text-slate-400'
                                  : 'text-slate-700 dark:text-slate-300'
                              }
                            >
                              {m.action}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-forest-100 dark:border-slate-800 print:hidden">
                <button
                  type="button"
                  onClick={() => onReopenInStudio(rec)}
                  className="px-3 py-1.5 rounded-xl bg-forest-900 dark:bg-emerald-600 text-white text-xs font-semibold hover:opacity-95 transition"
                >
                  {tx({ vi: "Mở lại ở Phòng Khám", en: "Reopen Report in Studio", zh: "在工作室中重新打开报告" })}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyRecord(rec)}
                  className="px-3 py-1.5 rounded-xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 text-forest-900 dark:text-cream-100 text-xs font-semibold flex items-center gap-1"
                >
                  {copiedId === rec.id ? (
                    <>
                      <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{tx({ vi: "Đã chép", en: "Copied", zh: "已复制" })}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{tx({ vi: "Chép phác đồ", en: "Copy Rx", zh: "复制处方" })}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded-xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-slate-700 text-forest-900 dark:text-cream-100 text-xs font-semibold flex items-center gap-1"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{tx({ vi: "In", en: "Print", zh: "打印" })}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
