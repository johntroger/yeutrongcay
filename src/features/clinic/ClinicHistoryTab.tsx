import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarPlus, ClipboardList, Trash2 } from 'lucide-react';
import type { ClinicHistoryRecord } from './types.ts';
import { deleteClinicRecord, toggleRecordMilestone, updateClinicRecord } from '../../services/clinicHistoryService.ts';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, FOCUS, MUTED, Segmented, formatDate } from '../calendar/shared.tsx';
import { INPUT, LABEL } from '../garden/careUi.tsx';
import { CLINIC_TAB_PATHS } from './ClinicHeader.tsx';
import { BODY, CopyButton, HEADING, LINK, Milestones, downloadReminders, milestoneDate, planToText, recordView, type ClinicLang } from './TreatmentPlan.tsx';

const startOf = (rec: ClinicHistoryRecord): Date => {
  const d = new Date(rec.createdAt);
  return Number.isNaN(d.getTime()) ? new Date() : d;
};

export const ClinicHistoryTab: React.FC<{ records: ClinicHistoryRecord[]; onChange: (records: ClinicHistoryRecord[]) => void }> = ({ records, onChange }) => {
  if (records.length === 0) {
    return (
      <div className={`${CARD} mx-auto max-w-2xl space-y-4 p-8 text-center`}>
        <ClipboardList className="mx-auto h-10 w-10 text-herbal-700 dark:text-herbal-500" aria-hidden />
        <h2 className={HEADING}>{tx({ vi: 'Chưa có lần khám nào được lưu', en: 'No checks saved yet', zh: '尚无已保存的检查' })}</h2>
        <p className={BODY}>
          {tx({ vi: 'Khám một cây rồi bấm "Lưu vào sổ khám". Bạn sẽ có danh sách việc theo ngày để đánh dấu ở đây.', en: 'Check a plant and press “Save to log”. Its day-by-day task list will appear here.', zh: '检查植物后点按“保存到病历”，逐日任务清单会显示在这里。' })}
        </p>
        <Link to={CLINIC_TAB_PATHS.studio} className={BTN_PRIMARY}>
          {tx({ vi: 'Khám cây', en: 'Check a plant', zh: '检查植物' })}
        </Link>
      </div>
    );
  }
  return (
    <ul className="space-y-6">
      {records.map((rec) => (
        <li key={rec.id}>
          <RecordCard rec={rec} onChange={onChange} />
        </li>
      ))}
    </ul>
  );
};

const RecordCard: React.FC<{ rec: ClinicHistoryRecord; onChange: (r: ClinicHistoryRecord[]) => void }> = ({ rec, onChange }) => {
  const { language } = useLanguage();
  const [asking, setAsking] = useState(false);
  const [notes, setNotes] = useState(rec.notes ?? '');
  const view = recordView(rec, language as ClinicLang);
  const start = startOf(rec);
  const name = view?.name ?? rec.diagnosis.disease_name;
  // Bản ghi do AI tạo có thể nằm ngoài kho bệnh, khi đó dùng lộ trình đã lưu
  const items = view?.milestones ?? (rec.diagnosis.recovery_timeline ?? []).map((m) => ({ day: Number(/\d+/.exec(m.day)?.[0] ?? 1), label: m.day, action: m.action }));
  const today = new Date();
  const late = rec.status === 'recovered' ? undefined : items.find((m, i) => !rec.completedMilestones.includes(i) && milestoneDate(start, m.day) <= today);
  const image = rec.imageUrls[0] || view?.entry.imageUrl;

  return (
    <article className={`${CARD} space-y-5 p-5 sm:p-7`}>
      <div className="flex gap-4">
        {image && <img src={image} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-2xl object-cover sm:h-24 sm:w-24" />}
        <div className="min-w-0 space-y-1">
          <h2 className={HEADING}>{rec.plantName}</h2>
          <p className="text-base font-semibold text-forest-950 dark:text-cream-100">{name}</p>
          <p className={`text-base ${MUTED}`}>{tx({ vi: `Khám ngày ${formatDate(start, true)}`, en: `Checked on ${formatDate(start, true)}`, zh: `检查日期：${formatDate(start, true)}` })}</p>
        </div>
      </div>

      {late && (
        <p className="rounded-2xl bg-amber-100 p-4 text-base leading-relaxed text-amber-950 dark:bg-amber-900/30 dark:text-amber-100">
          <span className="font-bold">{tx({ vi: 'Đến việc này: ', en: 'Due now: ', zh: '现在该做：' })}</span>
          {late.action}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <Milestones items={items} start={start} done={rec.completedMilestones} onToggle={(i) => onChange(toggleRecordMilestone(rec.id, i))} />
        <div className="space-y-5">
          <div className="space-y-1.5">
            <p className={LABEL}>{tx({ vi: 'Cây giờ thế nào?', en: 'How is the plant now?', zh: '植株现在如何？' })}</p>
            <Segmented
              label={tx({ vi: 'Tình trạng', en: 'Status', zh: '状态' })}
              options={[
                { value: 'treating', label: tx({ vi: 'Đang xử lý', en: 'Treating', zh: '处理中' }) },
                { value: 'monitoring', label: tx({ vi: 'Khá lên', en: 'Improving', zh: '好转' }) },
                { value: 'recovered', label: tx({ vi: 'Đã khỏe', en: 'Recovered', zh: '已恢复' }) },
              ]}
              value={rec.status}
              onChange={(status) => onChange(updateClinicRecord(rec.id, { status }))}
            />
          </div>
          <div>
            <label htmlFor={`note-${rec.id}`} className={LABEL}>
              {tx({ vi: 'Ghi chú', en: 'Notes', zh: '备注' })}
            </label>
            <textarea
              id={`note-${rec.id}`}
              rows={3}
              maxLength={1000}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              onBlur={() => notes !== (rec.notes ?? '') && onChange(updateClinicRecord(rec.id, { notes }))}
              placeholder={tx({ vi: 'Ví dụ: ra 2 lá mới, không thấy rệp nữa', en: 'For example: two new leaves, no more aphids', zh: '例如：长出 2 片新叶，未再见蚜虫' })}
              className={`${INPUT} py-3`}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 print:hidden">
        {view && (
          <>
            <Link to={`/bac-si-cay-trong/${view.slug}`} className={BTN_SECONDARY}>
              {tx({ vi: 'Xem cách xử lý', en: 'See the full plan', zh: '查看处理方法' })}
            </Link>
            <button type="button" onClick={() => downloadReminders(view, rec.plantName, start)} className={BTN_SECONDARY}>
              <CalendarPlus className="h-5 w-5" aria-hidden />
              {tx({ vi: 'Thêm lịch nhắc', en: 'Add reminders', zh: '添加日历提醒' })}
            </button>
            <CopyButton text={() => planToText(view, rec.plantName)} className={BTN_SECONDARY}>
              {tx({ vi: 'Sao chép', en: 'Copy', zh: '复制' })}
            </CopyButton>
          </>
        )}
        <Link to={`${CLINIC_TAB_PATHS.studio}?plant=${encodeURIComponent(rec.plantName)}${rec.symptomIds?.length ? `&dau-hieu=${rec.symptomIds.join(',')}` : ''}`} className={`inline-flex min-h-[44px] items-center text-base ${LINK}`}>
          {tx({ vi: 'Khám lại', en: 'Check again', zh: '重新检查' })}
        </Link>
        {asking ? (
          <span className="flex flex-wrap items-center gap-2 sm:ml-auto">
            <span className="text-base font-semibold text-forest-950 dark:text-cream-100">{tx({ vi: 'Xóa hẳn lần khám này?', en: 'Delete this check for good?', zh: '永久删除此记录？' })}</span>
            <button type="button" onClick={() => onChange(deleteClinicRecord(rec.id))} className={`min-h-[44px] rounded-xl bg-red-700 px-4 text-sm font-bold text-white hover:bg-red-800 ${FOCUS}`}>
              {tx({ vi: 'Xóa', en: 'Delete', zh: '删除' })}
            </button>
            <button type="button" onClick={() => setAsking(false)} className={BTN_SECONDARY}>
              {tx({ vi: 'Giữ lại', en: 'Keep', zh: '保留' })}
            </button>
          </span>
        ) : (
          <button type="button" onClick={() => setAsking(true)} aria-label={tx({ vi: `Xóa lần khám ${rec.plantName}`, en: `Delete ${rec.plantName} check`, zh: `删除 ${rec.plantName} 的记录` })} className={`grid h-11 w-11 place-items-center rounded-xl text-red-700 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-900/25 sm:ml-auto ${FOCUS}`}>
            <Trash2 className="h-5 w-5" aria-hidden />
          </button>
        )}
      </div>
    </article>
  );
};
