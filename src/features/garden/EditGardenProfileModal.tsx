import React, { useState } from 'react';
import type { GardenType, UserGarden } from '../../types/index.ts';
import type { RegionKey } from '../../data/seasonalCalendar.ts';
import { cityLabel, findWeatherPlace, provinceOptions } from '../../engines/garden/gardenWeatherEngine.ts';
import { regionName } from '../../components/garden/GardenTasksTab.tsx';
import { BTN_PRIMARY, BTN_SECONDARY, MUTED, Segmented } from '../calendar/shared.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { gardenTitle, INPUT, LABEL, ModalShell } from './careUi.tsx';
import { gardenTypeLabel } from './GardenHeader.tsx';

export interface GardenProfileForm {
  garden_name: string;
  garden_type: GardenType;
  city: string;
  description: string;
  region: RegionKey;
}

interface Props {
  garden: UserGarden | null;
  region: RegionKey;
  onClose: () => void;
  onSave: (patch: GardenProfileForm) => Promise<void> | void;
}

export const EditGardenProfileModal: React.FC<Props> = ({ garden, region: initialRegion, onClose, onSave }) => {
  const [name, setName] = useState(gardenTitle(garden));
  const [type, setType] = useState<GardenType>(garden?.garden_type || 'balcony');
  const [city, setCity] = useState(cityLabel(garden?.city || 'TP. Hồ Chí Minh'));
  const [description, setDescription] = useState(garden?.description || '');
  const [region, setRegion] = useState<RegionKey>(initialRegion);
  const [saving, setSaving] = useState(false);
  const place = findWeatherPlace(city);

  const changeCity = (v: string) => {
    setCity(v);
    const found = findWeatherPlace(v);
    if (found) setRegion(found.region);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !city.trim()) return;
    setSaving(true);
    try {
      // Lưu tên tỉnh bằng tiếng Việt để mọi ngôn ngữ đọc lại được
      await onSave({ garden_name: name.trim(), garden_type: type, city: place?.labelVi || city.trim(), description: description.trim(), region });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  const title = tx({ vi: 'Thông tin vườn', en: 'Garden details', zh: '花园信息' });
  return (
    <ModalShell title={title} label={title} onClose={onClose}>
      <form onSubmit={submit} className="space-y-5">
        <div>
          <label className={LABEL} htmlFor="garden-name">{tx({ vi: 'Tên vườn', en: 'Garden name', zh: '花园名称' })}</label>
          <input id="garden-name" required maxLength={120} value={name} onChange={(e) => setName(e.target.value)} className={INPUT} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={LABEL} htmlFor="garden-type">{tx({ vi: 'Nơi trồng', en: 'Where you grow', zh: '种植场所' })}</label>
            <select id="garden-type" value={type} onChange={(e) => setType(e.target.value as GardenType)} className={INPUT}>
              {(['balcony', 'rooftop', 'backyard', 'indoor_window'] as GardenType[]).map((t) => <option key={t} value={t}>{gardenTypeLabel(t)}</option>)}
            </select>
          </div>
          <div>
            <label className={LABEL} htmlFor="garden-city">{tx({ vi: 'Tỉnh, thành phố', en: 'Province or city', zh: '省市' })}</label>
            <input id="garden-city" required list="garden-provinces" maxLength={100} value={city} onChange={(e) => changeCity(e.target.value)} aria-describedby="garden-city-hint" className={INPUT} />
            <datalist id="garden-provinces">{provinceOptions().map((o) => <option key={o.value} value={o.label} />)}</datalist>
          </div>
        </div>
        <p id="garden-city-hint" className={`!mt-2 text-sm ${MUTED}`}>
          {place
            ? tx({ vi: 'Dự báo thời tiết lấy theo trung tâm tỉnh, không cần địa chỉ nhà.', en: 'Weather uses the provincial centre. No home address needed.', zh: '天气按省市中心获取，无需住址。' })
            : tx({ vi: 'Chưa nhận ra tỉnh này nên sẽ không có dự báo thời tiết.', en: 'We do not recognise this place, so there will be no forecast.', zh: '未识别该地点，将无法显示天气预报。' })}
        </p>
        <div>
          <p className={LABEL}>{tx({ vi: 'Vùng khí hậu', en: 'Climate region', zh: '气候区' })}</p>
          <Segmented label={tx({ vi: 'Vùng khí hậu', en: 'Climate region', zh: '气候区' })} options={(['north', 'central', 'south'] as RegionKey[]).map((r) => ({ value: r, label: regionName(r) }))} value={region} onChange={setRegion} />
        </div>
        <div>
          <label className={LABEL} htmlFor="garden-desc">{tx({ vi: 'Ghi chú về vườn', en: 'Notes about the garden', zh: '花园备注' })}</label>
          <textarea id="garden-desc" rows={3} maxLength={600} value={description} onChange={(e) => setDescription(e.target.value)} placeholder={tx({ vi: 'Ví dụ: ban công hướng đông, nắng 4 giờ mỗi sáng', en: 'For example: east-facing balcony, 4 hours of morning sun', zh: '例如：朝东阳台，每天上午4小时阳光' })} className={`${INPUT} py-2.5`} />
        </div>
        <div className="flex flex-wrap justify-end gap-3">
          <button type="button" onClick={onClose} className={BTN_SECONDARY}>{tx({ vi: 'Hủy', en: 'Cancel', zh: '取消' })}</button>
          <button type="submit" disabled={saving} className={`${BTN_PRIMARY} disabled:opacity-60`}>{saving ? tx({ vi: 'Đang lưu', en: 'Saving', zh: '保存中' }) : tx({ vi: 'Lưu', en: 'Save', zh: '保存' })}</button>
        </div>
      </form>
    </ModalShell>
  );
};
