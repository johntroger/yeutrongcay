import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, FileSpreadsheet, NotebookPen, ShoppingBasket, Receipt, Stethoscope, Upload } from 'lucide-react';
import type { ClinicHistoryRecord } from '../clinic/types.ts';
import type { GardenCareLog, GardenCareLogType } from '../../types/index.ts';
import { careLogsToCsv, sortCareLogs, summarizeLedger } from '../../engines/garden/gardenCareEngine.ts';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, FOCUS, MUTED } from '../calendar/shared.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { CARE_UI, formatNumber, formatVnd, INPUT, unitLabel } from './careUi.tsx';
import { CareLogList } from './CareLogList.tsx';

interface Props {
  logs: GardenCareLog[];
  clinicHistory: ClinicHistoryRecord[];
  onOpenLog: (type: GardenCareLogType) => void;
  onDeleteLog: (log: GardenCareLog) => void;
  onExportCsv: (csv: string) => void;
  onExportBackup: () => void;
  onImportBackupFile: (file: File) => void;
}

const H2 = 'font-serif text-xl sm:text-2xl font-bold text-forest-950 dark:text-cream-50';
const VALUE = '#2F855A';
const EXPENSE = '#C05621';

const compact = (n: number): string =>
  n >= 1e6
    ? tx({ vi: `${formatNumber(n / 1e6)} tr`, en: `${formatNumber(n / 1e6)}M`, zh: `${formatNumber(n / 1e4)}万` })
    : n >= 1e4
    ? tx({ vi: `${formatNumber(n / 1e3)} k`, en: `${formatNumber(n / 1e3)}K`, zh: `${formatNumber(n / 1e4)}万` })
    : formatNumber(n);

/** Mốc trên cùng của trục: 1, 2 hoặc 5 nhân lũy thừa của 10 */
function niceMax(n: number): number {
  const base = 10 ** Math.floor(Math.log10(n));
  return [1, 2, 5, 10].map((k) => k * base).find((v) => v >= n) || n;
}

const MonthChart: React.FC<{ months: { value: number; expense: number }[]; year: number }> = ({ months, year }) => {
  const [active, setActive] = useState<number | null>(null);
  const top = niceMax(Math.max(...months.flatMap((m) => [m.value, m.expense])));
  const series = [
    { key: 'value' as const, color: VALUE, label: tx({ vi: 'Giá trị thu hoạch', en: 'Harvest value', zh: '收获价值' }) },
    { key: 'expense' as const, color: EXPENSE, label: tx({ vi: 'Chi phí', en: 'Expenses', zh: '支出' }) },
  ];
  const month = (i: number) => tx({ vi: `Tháng ${i + 1}`, en: new Date(2000, i, 1).toLocaleString('en-GB', { month: 'long' }), zh: `${i + 1}月` });
  return (
    <figure className="space-y-3">
      <figcaption className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-forest-950 dark:text-cream-50">
        <strong>{tx({ vi: `Theo tháng, năm ${year}, đồng`, en: `By month, ${year}, VND`, zh: `${year}年按月统计（越南盾）` })}</strong>
        {series.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-sm" style={{ background: s.color }} aria-hidden />{s.label}</span>
        ))}
      </figcaption>
      <div className="flex gap-2">
        <div className={`-mt-2.5 flex h-[13.25rem] w-12 shrink-0 flex-col justify-between whitespace-nowrap text-right text-sm tabular-nums ${MUTED}`} aria-hidden>
          {[top, top / 2, 0].map((t) => <span key={t}>{compact(t)}</span>)}
        </div>
        <div className="relative min-w-0 flex-1">
          <div className="absolute inset-x-0 top-0 flex h-48 flex-col justify-between" aria-hidden>
            {[0, 1, 2].map((i) => <span key={i} className="block border-t border-forest-100 dark:border-white/10" />)}
          </div>
          <div className="relative flex">
            {months.map((m, i) => (
              <button
                key={i}
                type="button"
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(i)}
                aria-label={`${month(i)}: ${series.map((s) => `${s.label} ${formatVnd(m[s.key])}`).join(', ')}`}
                className={`min-w-0 flex-1 rounded-lg ${active === i ? 'bg-forest-900/5 dark:bg-white/5' : ''} ${FOCUS}`}
              >
                <span className="flex h-48 items-end justify-center gap-[2px]">
                  {series.map((s) => (
                    <span key={s.key} className="w-1/3 max-w-[20px] rounded-t" style={{ height: `${(m[s.key] / top) * 100}%`, minHeight: m[s.key] ? 2 : 0, background: s.color }} />
                  ))}
                </span>
                <span className={`block pt-1.5 text-sm tabular-nums ${MUTED}`}>{i + 1}</span>
              </button>
            ))}
          </div>
          {active !== null && (
            <div
              className="pointer-events-none absolute top-0 z-10 w-max rounded-xl bg-forest-950 px-3 py-2 text-sm text-white shadow-lg"
              style={active < 6 ? { left: `${((active + 1) / 12) * 100}%` } : { right: `${((12 - active) / 12) * 100}%` }}
            >
              <p className="font-bold">{month(active)}</p>
              {series.map((s) => <p key={s.key}>{s.label}: {formatVnd(months[active][s.key])}</p>)}
            </div>
          )}
        </div>
      </div>
    </figure>
  );
};

export const GardenLedgerTab: React.FC<Props> = ({ logs, clinicHistory, onOpenLog, onDeleteLog, onExportCsv, onExportBackup, onImportBackupFile }) => {
  const thisYear = new Date().getFullYear();
  const [year, setYear] = useState(thisYear);
  const [kind, setKind] = useState<'all' | GardenCareLogType>('all');
  const [shown, setShown] = useState(20);
  const fileInput = useRef<HTMLInputElement>(null);

  const years = useMemo(() => [...new Set([thisYear, ...logs.map((l) => Number(l.date.slice(0, 4)))])].sort((a, b) => b - a), [logs, thisYear]);
  const sum = useMemo(() => summarizeLedger(logs, year), [logs, year]);
  const history = useMemo(() => sortCareLogs(logs).filter((l) => l.date.startsWith(`${year}-`) && (kind === 'all' || l.care_type === kind)), [logs, year, kind]);
  const quantity = (r: { kg: number; pieces: number; bunches: number }): string =>
    [r.kg > 0 && `${formatNumber(r.kg)} kg`, r.pieces > 0 && `${formatNumber(r.pieces)} ${unitLabel('piece')}`, r.bunches > 0 && `${formatNumber(r.bunches)} ${unitLabel('bunch')}`].filter(Boolean).join(', ') || '0 kg';
  const hasMoney = sum.harvestValue > 0 || sum.expense > 0;
  const balance = sum.harvestValue - sum.expense;
  const clinic = clinicHistory.filter((r) => r.status !== 'recovered').slice(0, 4);

  const exportCsv = () =>
    onExportCsv(
      careLogsToCsv(
        logs.filter((l) => l.date.startsWith(`${year}-`)),
        [
          tx({ vi: 'Ngày', en: 'Date', zh: '日期' }),
          tx({ vi: 'Việc', en: 'Type', zh: '类型' }),
          tx({ vi: 'Cây', en: 'Plant', zh: '植物' }),
          tx({ vi: 'Lượng', en: 'Amount', zh: '数量' }),
          tx({ vi: 'Đơn vị', en: 'Unit', zh: '单位' }),
          tx({ vi: 'Tiền (đồng)', en: 'Money (VND)', zh: '金额（越南盾）' }),
          tx({ vi: 'Ghi chú', en: 'Note', zh: '备注' }),
        ],
        (l) => ({ type: CARE_UI[l.care_type].label(), unit: unitLabel(l.unit) })
      )
    );

  const stats = [
    { label: tx({ vi: 'Đã thu hoạch', en: 'Harvested', zh: '已收获' }), value: quantity({ kg: sum.harvestKg, pieces: sum.pieces, bunches: sum.bunches }) },
    { label: tx({ vi: 'Giá trị thu hoạch', en: 'Harvest value', zh: '收获价值' }), value: formatVnd(sum.harvestValue) },
    { label: tx({ vi: 'Chi phí', en: 'Expenses', zh: '支出' }), value: formatVnd(sum.expense) },
    {
      label: balance >= 0 ? tx({ vi: 'Phần dư', en: 'Ahead by', zh: '结余' }) : tx({ vi: 'Còn thiếu so với chi', en: 'Still to recover', zh: '尚未回本' }),
      value: formatVnd(Math.abs(balance)),
    },
  ];

  return (
    <div className="space-y-5">
      <section aria-labelledby="ledger-title" className={`${CARD} space-y-6 p-4 sm:p-6`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <h2 id="ledger-title" className={H2}>{tx({ vi: 'Sổ vườn năm', en: 'Garden log for', zh: '花园账本' })}</h2>
            <select value={year} onChange={(e) => setYear(Number(e.target.value))} aria-label={tx({ vi: 'Chọn năm', en: 'Choose year', zh: '选择年份' })} className={`${INPUT} !w-auto font-bold`}>
              {years.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => onOpenLog('harvest')} className={BTN_PRIMARY}><ShoppingBasket className="h-4 w-4" aria-hidden />{tx({ vi: 'Ghi thu hoạch', en: 'Log harvest', zh: '记录收获' })}</button>
            <button type="button" onClick={() => onOpenLog('expense')} className={BTN_SECONDARY}><Receipt className="h-4 w-4" aria-hidden />{tx({ vi: 'Ghi chi phí', en: 'Log expense', zh: '记录支出' })}</button>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className={`text-sm ${MUTED}`}>{s.label}</dt>
              <dd className="mt-0.5 text-lg font-bold text-forest-950 dark:text-cream-50 sm:text-xl">{s.value}</dd>
            </div>
          ))}
        </dl>

        {hasMoney ? (
          <MonthChart months={sum.months} year={year} />
        ) : (
          <p className={`rounded-2xl bg-forest-50 px-4 py-3 text-base leading-relaxed dark:bg-white/5 ${MUTED}`}>
            {tx({
              vi: 'Ghi mỗi lần hái và mỗi khoản mua đất, phân, hạt giống. Biểu đồ sẽ cho thấy vườn đã đủ bù chi phí chưa.',
              en: 'Log each harvest and every purchase of soil, feed or seeds. A chart will show whether the garden has paid for itself.',
              zh: '记录每次收获以及购买土壤、肥料、种子的支出，图表会显示花园是否已回本。',
            })}
          </p>
        )}

        {sum.byPlant.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-base text-forest-950 dark:text-cream-50">
              <caption className="pb-2 text-left font-bold">{tx({ vi: 'Thu hoạch theo cây', en: 'Harvest by plant', zh: '按植物统计收获' })}</caption>
              <thead className={`text-sm ${MUTED}`}>
                <tr>
                  <th scope="col" className="py-2 pr-4 font-normal">{tx({ vi: 'Cây', en: 'Plant', zh: '植物' })}</th>
                  <th scope="col" className="py-2 pr-4 whitespace-nowrap text-right font-normal">{tx({ vi: 'Lượng', en: 'Amount', zh: '数量' })}</th>
                  <th scope="col" className="py-2 whitespace-nowrap text-right font-normal">{tx({ vi: 'Giá trị', en: 'Value', zh: '价值' })}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest-100 dark:divide-white/10">
                {sum.byPlant.map((r) => (
                  <tr key={r.name}>
                    <th scope="row" className="py-2.5 pr-4 font-bold">{r.name}</th>
                    <td className="py-2.5 pr-4 whitespace-nowrap text-right tabular-nums">{quantity(r)}</td>
                    <td className="py-2.5 whitespace-nowrap text-right tabular-nums">{r.value > 0 ? formatVnd(r.value) : '–'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="grid items-start gap-5 lg:grid-cols-3">
        <section aria-labelledby="history-title" className={`${CARD} space-y-3 p-4 sm:p-6 lg:col-span-2`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="history-title" className={H2}>{tx({ vi: 'Lịch sử chăm vườn', en: 'Care history', zh: '养护历史' })}</h2>
            <select
              value={kind}
              onChange={(e) => {
                setKind(e.target.value as typeof kind);
                setShown(20);
              }}
              aria-label={tx({ vi: 'Lọc theo việc', en: 'Filter by type', zh: '按类型筛选' })}
              className={`${INPUT} !w-auto !text-sm font-bold`}
            >
              <option value="all">{tx({ vi: 'Mọi việc', en: 'Everything', zh: '全部' })}</option>
              {(Object.keys(CARE_UI) as GardenCareLogType[]).map((t) => <option key={t} value={t}>{CARE_UI[t].label()}</option>)}
            </select>
          </div>
          {history.length === 0 ? (
            <div className="space-y-3">
              <p className={`text-base ${MUTED}`}>{tx({ vi: 'Chưa có dòng nào.', en: 'Nothing here yet.', zh: '暂无记录。' })}</p>
              <button type="button" onClick={() => onOpenLog('water')} className={BTN_SECONDARY}><NotebookPen className="h-4 w-4" aria-hidden />{tx({ vi: 'Ghi việc đã làm', en: 'Log a task', zh: '记录一项' })}</button>
            </div>
          ) : (
            <>
              <CareLogList logs={history.slice(0, shown)} showPlant onDelete={onDeleteLog} />
              <div className="flex flex-wrap gap-2">
                {history.length > shown && (
                  <button type="button" onClick={() => setShown(shown + 40)} className={BTN_SECONDARY}>{tx({ vi: `Xem thêm (${history.length - shown})`, en: `Show more (${history.length - shown})`, zh: `查看更多（${history.length - shown}）` })}</button>
                )}
                <button type="button" onClick={exportCsv} className={BTN_SECONDARY}><FileSpreadsheet className="h-4 w-4" aria-hidden />{tx({ vi: `Tải bảng tính ${year}`, en: `Download ${year} spreadsheet`, zh: `下载${year}年表格` })}</button>
              </div>
            </>
          )}
        </section>

        <div className="space-y-5">
          <section aria-labelledby="clinic-title" className={`${CARD} space-y-3 p-4 sm:p-6`}>
            <h2 id="clinic-title" className="font-serif text-xl font-bold text-forest-950 dark:text-cream-50">{tx({ vi: 'Cây đang chữa bệnh', en: 'Plants in treatment', zh: '治疗中的植物' })}</h2>
            {clinic.length === 0 ? (
              <p className={`text-sm leading-relaxed ${MUTED}`}>{tx({ vi: 'Không có ca nào đang theo dõi trên máy này.', en: 'No open cases on this device.', zh: '此设备上没有跟踪中的病例。' })}</p>
            ) : (
              <ul className="space-y-2">
                {clinic.map((r) => (
                  <li key={r.id} className="text-base text-forest-950 dark:text-cream-50">
                    <strong>{r.plantName || tx({ vi: 'Cây trong vườn', en: 'Garden plant', zh: '花园植物' })}</strong>
                    <span className={`block text-sm ${MUTED}`}>
                      {r.diagnosis.disease_name} · {tx({ vi: `xong ${r.completedMilestones.length}/${r.diagnosis.recovery_timeline?.length || 4} mốc`, en: `${r.completedMilestones.length}/${r.diagnosis.recovery_timeline?.length || 4} steps done`, zh: `已完成${r.completedMilestones.length}/${r.diagnosis.recovery_timeline?.length || 4}步` })}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <Link to={clinic.length ? '/bac-si-cay-trong?tab=history' : '/bac-si-cay-trong'} className={BTN_SECONDARY}><Stethoscope className="h-4 w-4" aria-hidden />{tx({ vi: 'Mở Bác Sĩ Cây Trồng', en: 'Open Plant Doctor', zh: '打开植物医生' })}</Link>
          </section>

          <section aria-labelledby="backup-title" className={`${CARD} space-y-3 p-4 sm:p-6`}>
            <h2 id="backup-title" className="font-serif text-xl font-bold text-forest-950 dark:text-cream-50">{tx({ vi: 'Sao lưu vườn', en: 'Back up your garden', zh: '备份花园' })}</h2>
            <p className={`text-sm leading-relaxed ${MUTED}`}>{tx({ vi: 'Tệp gồm danh sách cây, nhật ký và sổ vườn. Dùng để chuyển sang máy khác.', en: 'The file holds your plants, diary and garden log, so you can move to another device.', zh: '文件包含植物、日记和账本，可用于迁移到其他设备。' })}</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={onExportBackup} className={BTN_SECONDARY}><Download className="h-4 w-4" aria-hidden />{tx({ vi: 'Tải bản sao lưu', en: 'Download backup', zh: '下载备份' })}</button>
              <input
                ref={fileInput}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onImportBackupFile(file);
                  e.target.value = '';
                }}
              />
              <button type="button" onClick={() => fileInput.current?.click()} className={BTN_SECONDARY}><Upload className="h-4 w-4" aria-hidden />{tx({ vi: 'Khôi phục', en: 'Restore', zh: '恢复' })}</button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
