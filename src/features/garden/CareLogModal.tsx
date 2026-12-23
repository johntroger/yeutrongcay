import React, { useState } from 'react';
import type { GardenCareLog, GardenCareLogType, GardenPlant, HarvestUnit } from '../../types/index.ts';
import { CARE_LOG_TYPES, HARVEST_UNITS } from '../../engines/garden/gardenCareEngine.ts';
import { BTN_PRIMARY, BTN_SECONDARY, FOCUS, MUTED } from '../calendar/shared.tsx';
import { dayKey } from '../../utils/dayKey.ts';
import { tx } from '../../utils/localeUtils.ts';
import { CARE_UI, formatNumber, GENERAL_NAME, INPUT, LABEL, ModalShell, unitLabel } from './careUi.tsx';

export type CareLogDraft = Pick<GardenCareLog, 'plant_id' | 'plant_name' | 'care_type' | 'date' | 'note' | 'amount' | 'unit' | 'value_vnd'>;

interface Props {
  plants: GardenPlant[];
  initialType: GardenCareLogType;
  initialPlantId?: string;
  onClose: () => void;
  onSave: (draft: CareLogDraft) => void;
}

/** "1,5" và "1.5" đều là một phẩy rưỡi */
const parseAmount = (v: string): number => Number(v.replace(',', '.').trim());

export const CareLogModal: React.FC<Props> = ({ plants, initialType, initialPlantId, onClose, onSave }) => {
  const [type, setType] = useState<GardenCareLogType>(initialType);
  const [plantId, setPlantId] = useState(initialPlantId || (initialType === 'expense' ? '' : plants[0]?.id || ''));
  const [date, setDate] = useState(dayKey());
  const [amount, setAmount] = useState('');
  const [unit, setUnit] = useState<HarvestUnit>('kg');
  const [value, setValue] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const money = type === 'harvest' || type === 'expense';
  const vnd = Number(value.replace(/\D/g, ''));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = parseAmount(amount);
    const today = dayKey();
    const problem =
      !/^\d{4}-\d{2}-\d{2}$/.test(date) || date > today || date < '2000-01-01'
        ? tx({ vi: 'Chọn một ngày từ hôm nay trở về trước.', en: 'Choose today or an earlier date.', zh: '请选择今天或更早的日期。' })
        : type !== 'expense' && !plantId
        ? tx({ vi: 'Chọn chậu cây cần ghi.', en: 'Choose a plant.', zh: '请选择植物。' })
        : type === 'harvest' && !(qty > 0 && qty <= 999999)
        ? tx({ vi: 'Nhập lượng thu hoạch, ví dụ 0,5.', en: 'Enter the amount harvested, for example 0.5.', zh: '请输入收获量，例如0.5。' })
        : type === 'expense' && !(vnd > 0)
        ? tx({ vi: 'Nhập số tiền đã chi.', en: 'Enter the amount spent.', zh: '请输入支出金额。' })
        : money && vnd > 1e12
        ? tx({ vi: 'Số tiền quá lớn, hãy kiểm tra lại.', en: 'That amount looks too large.', zh: '金额过大，请检查。' })
        : '';
    if (problem) {
      setError(problem);
      return;
    }
    onSave({
      plant_id: plantId || null,
      plant_name: plants.find((p) => p.id === plantId)?.custom_name || GENERAL_NAME(),
      care_type: type,
      date,
      note: note.trim() || null,
      amount: type === 'harvest' ? qty : null,
      unit: type === 'harvest' ? unit : null,
      value_vnd: money && vnd > 0 ? vnd : null,
    });
  };

  const title = tx({ vi: 'Ghi vào sổ vườn', en: 'Add to garden log', zh: '记入花园账本' });
  return (
    <ModalShell title={title} label={title} onClose={onClose}>
      <form onSubmit={submit} className="space-y-5" noValidate>
        <fieldset>
          <legend className={LABEL}>{tx({ vi: 'Bạn vừa làm gì?', en: 'What did you do?', zh: '您做了什么？' })}</legend>
          <div className="flex flex-wrap gap-2">
            {CARE_LOG_TYPES.map((t) => {
              const { icon: Icon, label } = CARE_UI[t];
              const on = t === type;
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setType(t);
                    setError('');
                    if (t !== 'expense' && !plantId) setPlantId(plants[0]?.id || '');
                  }}
                  className={`inline-flex items-center gap-2 min-h-[44px] rounded-xl border px-3.5 text-sm font-bold transition-colors ${FOCUS} ${
                    on
                      ? 'border-forest-900 bg-forest-900 text-white dark:border-herbal-700 dark:bg-herbal-700'
                      : 'border-forest-900/20 text-forest-900 hover:bg-forest-50 dark:border-white/20 dark:text-cream-100 dark:hover:bg-white/5'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                  {label()}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={LABEL} htmlFor="log-plant">{tx({ vi: 'Chậu cây', en: 'Plant', zh: '植物' })}</label>
            <select id="log-plant" value={plantId} onChange={(e) => setPlantId(e.target.value)} className={INPUT}>
              {type === 'expense' && <option value="">{GENERAL_NAME()}</option>}
              {plants.map((p) => (
                <option key={p.id} value={p.id}>{p.custom_name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={LABEL} htmlFor="log-date">{tx({ vi: 'Ngày', en: 'Date', zh: '日期' })}</label>
            <input id="log-date" type="date" value={date} max={dayKey()} onChange={(e) => setDate(e.target.value)} className={INPUT} />
          </div>
          {type === 'harvest' && (
            <div>
              <label className={LABEL} htmlFor="log-amount">{tx({ vi: 'Lượng thu hoạch', en: 'Amount harvested', zh: '收获量' })}</label>
              <div className="flex gap-2">
                <input id="log-amount" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder={tx({ vi: '0,5', en: '0.5', zh: '0.5' })} className={INPUT} />
                <select aria-label={tx({ vi: 'Đơn vị', en: 'Unit', zh: '单位' })} value={unit} onChange={(e) => setUnit(e.target.value as HarvestUnit)} className={`${INPUT} !w-28 shrink-0`}>
                  {HARVEST_UNITS.map((u) => <option key={u} value={u}>{unitLabel(u)}</option>)}
                </select>
              </div>
            </div>
          )}
          {money && (
            <div>
              <label className={LABEL} htmlFor="log-value">
                {type === 'expense'
                  ? tx({ vi: 'Số tiền (đồng)', en: 'Amount (VND)', zh: '金额（越南盾）' })
                  : tx({ vi: 'Giá trị ước tính (đồng)', en: 'Estimated value (VND)', zh: '估计价值（越南盾）' })}
              </label>
              <input id="log-value" inputMode="numeric" value={vnd ? formatNumber(vnd) : ''} onChange={(e) => setValue(e.target.value)} className={INPUT} aria-describedby="log-value-hint" />
              {type === 'harvest' && (
                <p id="log-value-hint" className={`mt-1 text-sm ${MUTED}`}>
                  {tx({ vi: 'Không bắt buộc. Lấy giá bạn vẫn mua ngoài chợ.', en: 'Optional. Use the price you would pay at the market.', zh: '可不填。按您平时的市场买价估算。' })}
                </p>
              )}
            </div>
          )}
        </div>

        <div>
          <label className={LABEL} htmlFor="log-note">{tx({ vi: 'Ghi chú', en: 'Note', zh: '备注' })}</label>
          <input
            id="log-note"
            value={note}
            maxLength={400}
            onChange={(e) => setNote(e.target.value)}
            placeholder={
              type === 'expense'
                ? tx({ vi: 'Ví dụ: 2 bao đất sạch', en: 'For example: 2 bags of potting mix', zh: '例如：2袋营养土' })
                : tx({ vi: 'Không bắt buộc', en: 'Optional', zh: '可不填' })
            }
            className={INPUT}
          />
        </div>

        {error && <p role="alert" className="text-sm font-bold text-terracotta-700 dark:text-terracotta-500">{error}</p>}
        <div className="flex flex-wrap justify-end gap-3">
          <button type="button" onClick={onClose} className={BTN_SECONDARY}>{tx({ vi: 'Hủy', en: 'Cancel', zh: '取消' })}</button>
          <button type="submit" className={BTN_PRIMARY}>{tx({ vi: 'Lưu vào sổ', en: 'Save to log', zh: '保存' })}</button>
        </div>
      </form>
    </ModalShell>
  );
};
