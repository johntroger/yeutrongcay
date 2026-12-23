import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Gamepad2, Pencil, Printer, SplitSquareVertical, Stethoscope, Trash2 } from 'lucide-react';
import type { GardenCareLog, GardenCareLogType, GardenPlant, PlantDiaryEntry } from '../../types/index.ts';
import { careInterval, CARE_LOG_TYPES, estimateHarvest, nextDueKey, type DueType } from '../../engines/garden/gardenCareEngine.ts';
import { BTN_SECONDARY, FOCUS, formatRange, MUTED } from '../calendar/shared.tsx';
import { plantAge } from '../../components/garden/CompactPlantCard.tsx';
import { dayKey, keyToDate, toDayKey } from '../../utils/dayKey.ts';
import { tx } from '../../utils/localeUtils.ts';
import { CARE_UI, formatDay, ModalShell } from './careUi.tsx';
import { CareLogList } from './CareLogList.tsx';

interface Props {
  plant: GardenPlant;
  zone: string;
  seasonNote: string | null;
  logs: GardenCareLog[];
  diaries: PlantDiaryEntry[];
  onClose: () => void;
  onCare: (plant: GardenPlant, type: DueType) => void;
  onOpenLog: (type: GardenCareLogType, plantId: string) => void;
  onDeleteLog: (log: GardenCareLog) => void;
  onAddDiary: (plantId: string) => void;
  onOpenDiaries: (plantId: string) => void;
  onEdit: (plant: GardenPlant) => void;
  onCompare: (plant: GardenPlant) => void;
  onPrint: (plantId: string) => void;
  onPlay: (plant: GardenPlant) => void;
  onDelete: (plantId: string, name: string) => void;
}

const H3 = 'font-serif text-lg font-bold text-forest-950 dark:text-cream-50';

export const PlantProfileModal: React.FC<Props> = (p) => {
  const { plant } = p;
  const today = dayKey();
  const harvest = estimateHarvest(plant, today);
  const statusText: Record<string, string> = {
    recovering: tx({ vi: 'Đang phục hồi', en: 'Recovering', zh: '恢复中' }),
    dormant: tx({ vi: 'Đang ngủ nghỉ', en: 'Dormant', zh: '休眠中' }),
  };

  return (
    <ModalShell title={plant.custom_name} label={plant.custom_name} onClose={p.onClose} wide>
      <div className="space-y-7">
        <div className="grid gap-5 sm:grid-cols-[240px_1fr]">
          <img src={plant.cover_image_url || '/logo.jpg'} alt={plant.custom_name} className="aspect-[4/3] w-full rounded-2xl bg-forest-50 object-cover" />
          <div className="space-y-2 text-base text-forest-950 dark:text-cream-50">
            <p>
              <strong>{plantAge(plant)}</strong>
              {statusText[plant.current_status] && ` · ${statusText[plant.current_status]}`}
            </p>
            <p className={MUTED}>{[p.zone, plant.pot_type].filter(Boolean).join(' · ')}</p>
            {plant.species_name && <p className={`italic ${MUTED}`}>{plant.species_name}</p>}
            {harvest && (
              <p>
                <strong>{tx({ vi: 'Dự kiến hái: ', en: 'Likely harvest: ', zh: '预计采收：' })}</strong>
                {formatRange(keyToDate(harvest.fromKey), keyToDate(harvest.toKey))}
              </p>
            )}
            {p.seasonNote && <p className={MUTED}>{p.seasonNote}</p>}
            {plant.notes && <p className="whitespace-pre-line break-words">{plant.notes}</p>}
          </div>
        </div>

        <section aria-label={tx({ vi: 'Lịch chăm', en: 'Care schedule', zh: '养护计划' })} className="grid gap-3 sm:grid-cols-2">
          {(['water', 'fertilize'] as const).map((type) => {
            const { icon: Icon, tone, label, done } = CARE_UI[type];
            const last = toDayKey(type === 'water' ? plant.last_watered_at : plant.last_fertilized_at);
            const due = nextDueKey(plant, type, today);
            const every = careInterval(plant, type);
            return (
              <div key={type} className="space-y-3 rounded-2xl bg-forest-50 p-4 dark:bg-white/5">
                <div>
                  <h3 className="flex items-center gap-2 text-base font-bold text-forest-950 dark:text-cream-50"><Icon className={`h-5 w-5 ${tone}`} aria-hidden />{label()}</h3>
                  <p className={`mt-1 text-sm ${MUTED}`}>
                    {last
                      ? tx({ vi: `Gần nhất: ${formatDay(last)}`, en: `Last: ${formatDay(last)}`, zh: `最近：${formatDay(last)}` })
                      : tx({ vi: 'Chưa ghi lần nào', en: 'Not logged yet', zh: '尚无记录' })}
                    {' · '}
                    {due <= today ? tx({ vi: 'đến hạn hôm nay', en: 'due now', zh: '已到期' }) : tx({ vi: `kế tiếp: ${formatDay(due)}`, en: `next: ${formatDay(due)}`, zh: `下次：${formatDay(due)}` })}
                  </p>
                  <p className={`text-sm ${MUTED}`}>{tx({ vi: `Chu kỳ ${every} ngày`, en: `Every ${every} ${every === 1 ? 'day' : 'days'}`, zh: `每${every}天一次` })}</p>
                </div>
                <button type="button" onClick={() => p.onCare(plant, type)} disabled={last === today} className={`${BTN_SECONDARY} w-full disabled:opacity-60`}>
                  {last === today ? tx({ vi: `${done()} hôm nay`, en: `${done()} today`, zh: `今天${done()}` }) : done()}
                </button>
              </div>
            );
          })}
        </section>

        <section className="space-y-3">
          <h3 className={H3}>{tx({ vi: 'Ghi việc khác', en: 'Log something else', zh: '记录其他' })}</h3>
          <div className="flex flex-wrap gap-2">
            {CARE_LOG_TYPES.filter((t) => t !== 'water' && t !== 'fertilize').map((t) => {
              const { icon: Icon, label } = CARE_UI[t];
              return (
                <button key={t} type="button" onClick={() => p.onOpenLog(t, plant.id)} className={BTN_SECONDARY}>
                  <Icon className="h-4 w-4" aria-hidden />
                  {label()}
                </button>
              );
            })}
          </div>
          {p.logs.length > 0 ? (
            <CareLogList logs={p.logs.slice(0, 8)} onDelete={p.onDeleteLog} />
          ) : (
            <p className={`text-sm ${MUTED}`}>{tx({ vi: 'Chưa có dòng nào trong sổ cho chậu này.', en: 'Nothing logged for this plant yet.', zh: '此盆尚无记录。' })}</p>
          )}
        </section>

        <section className="space-y-3">
          <h3 className={H3}>{tx({ vi: 'Ảnh theo thời gian', en: 'Photos over time', zh: '成长照片' })}</h3>
          <div className="flex gap-3 overflow-x-auto pb-1">
            <button type="button" onClick={() => p.onAddDiary(plant.id)} className={`flex h-28 w-28 shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-forest-900/30 text-sm font-bold text-forest-900 hover:bg-forest-50 dark:border-white/30 dark:text-cream-100 dark:hover:bg-white/5 ${FOCUS}`}>
              <Camera className="h-5 w-5" aria-hidden />
              {tx({ vi: 'Thêm ảnh', en: 'Add photo', zh: '添加照片' })}
            </button>
            {p.diaries.slice(0, 10).map((d) => (
              <button key={d.id} type="button" onClick={() => p.onOpenDiaries(plant.id)} aria-label={`${d.stage}, ${d.entry_date}`} className={`shrink-0 rounded-2xl ${FOCUS}`}>
                <img src={d.image_url} alt="" loading="lazy" className="h-28 w-28 rounded-2xl object-cover" />
              </button>
            ))}
          </div>
          {p.diaries.length > 0 && (
            <button type="button" onClick={() => p.onCompare(plant)} className={BTN_SECONDARY}>
              <SplitSquareVertical className="h-4 w-4" aria-hidden />
              {tx({ vi: 'So sánh trước và sau', en: 'Compare before and after', zh: '前后对比' })}
            </button>
          )}
        </section>

        <div className="flex flex-wrap gap-2 border-t border-forest-100 pt-5 dark:border-white/10">
          <button type="button" onClick={() => p.onEdit(plant)} className={BTN_SECONDARY}><Pencil className="h-4 w-4" aria-hidden />{tx({ vi: 'Sửa', en: 'Edit', zh: '编辑' })}</button>
          <Link to="/bac-si-cay-trong" className={BTN_SECONDARY}><Stethoscope className="h-4 w-4" aria-hidden />{tx({ vi: 'Hỏi Bác Sĩ Cây', en: 'Ask the Plant Doctor', zh: '咨询植物医生' })}</Link>
          <button type="button" onClick={() => p.onPrint(plant.id)} className={BTN_SECONDARY}><Printer className="h-4 w-4" aria-hidden />{tx({ vi: 'In sổ cây', en: 'Print', zh: '打印' })}</button>
          <button type="button" onClick={() => p.onPlay(plant)} className={BTN_SECONDARY}><Gamepad2 className="h-4 w-4" aria-hidden />{tx({ vi: 'Góc chơi', en: 'Play corner', zh: '游戏角' })}</button>
          <button type="button" onClick={() => p.onDelete(plant.id, plant.custom_name)} className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-sm font-bold text-terracotta-700 hover:bg-terracotta-50 dark:text-terracotta-500 dark:hover:bg-white/5 sm:ml-auto ${FOCUS}`}><Trash2 className="h-4 w-4" aria-hidden />{tx({ vi: 'Xóa cây', en: 'Delete', zh: '删除' })}</button>
        </div>
      </div>
    </ModalShell>
  );
};
