import React, { useState, useEffect } from 'react';
import { X, MapPin, Compass, Sprout } from 'lucide-react';
import type { GardenType, UserGarden } from '../../types/index.ts';
import type { RegionKey } from '../../data/seasonalCalendar.ts';
import { tx } from '../../utils/localeUtils.ts';

interface EditGardenProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  garden: UserGarden | null;
  region: RegionKey;
  isEn: boolean;
  onSave: (patch: {
    garden_name: string;
    garden_type: GardenType;
    city: string;
    description: string;
    region: RegionKey;
  }) => Promise<void> | void;
}

export const EditGardenProfileModal: React.FC<EditGardenProfileModalProps> = ({
  isOpen,
  onClose,
  garden,
  region,
  isEn,
  onSave
}) => {
  const [gardenName, setGardenName] = useState(garden?.garden_name || '');
  const [gardenType, setGardenType] = useState<GardenType>(garden?.garden_type || 'balcony');
  const [city, setCity] = useState(garden?.city || 'TP. Hồ Chí Minh');
  const [description, setDescription] = useState(garden?.description || '');
  const [selectedRegion, setSelectedRegion] = useState<RegionKey>(region);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setGardenName(garden?.garden_name || (tx({ vi: "Vườn Ban Công Ban Mai", en: "My Balcony Garden", zh: "我的晨光阳台花园" })));
      setGardenType(garden?.garden_type || 'balcony');
      setCity(garden?.city || (tx({ vi: "TP. Hồ Chí Minh", en: "Ho Chi Minh City", zh: "胡志明市" })));
      setDescription(garden?.description || '');
      setSelectedRegion(region);
    }
  }, [isOpen, garden, region, isEn]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gardenName.trim()) return;
    setIsSaving(true);
    try {
      await onSave({
        garden_name: gardenName.trim(),
        garden_type: gardenType,
        city: city.trim() || (tx({ vi: "TP. Hồ Chí Minh", en: "Ho Chi Minh City", zh: "胡志明市" })),
        description: description.trim(),
        region: selectedRegion
      });
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-forest-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-charcoal-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-forest-100 dark:border-forest-800 space-y-5 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-forest-100 dark:border-forest-800">
          <h3 className="text-lg font-serif font-bold text-forest-950 dark:text-cream-50 flex items-center gap-2">
            <Sprout className="w-5 h-5 text-emerald-600" />
            <span>{tx({ vi: "Cập Nhật Hồ Sơ Khu Vườn", en: "Edit Urban Garden Profile", zh: "编辑都市花园档案" })}</span>
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 dark:hover:text-cream-100 hover:bg-forest-50 dark:hover:bg-charcoal-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
              {tx({ vi: "Tên khu vườn *", en: "Garden Name *", zh: "花园名称 *" })}
            </label>
            <input
              type="text"
              required
              value={gardenName}
              onChange={(e) => setGardenName(e.target.value)}
              placeholder={tx({ vi: "VD: Vườn Ban Công Ban Mai", en: "e.g. Morning Balcony Oasis", zh: "例如：晨光阳台绿洲" })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {tx({ vi: "Loại không gian trồng", en: "Space Type", zh: "空间类型" })}
              </label>
              <select
                value={gardenType}
                onChange={(e) => setGardenType(e.target.value as GardenType)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              >
                <option value="balcony">{tx({ vi: "Ban công chung cư", en: "Apartment Balcony", zh: "公寓阳台" })}</option>
                <option value="rooftop">{tx({ vi: "Sân thượng", en: "Rooftop Terrace", zh: "屋顶露台" })}</option>
                <option value="backyard">{tx({ vi: "Sân vườn / Hiên nhà", en: "Backyard / Courtyard", zh: "后院 / 庭院" })}</option>
                <option value="indoor_window">{tx({ vi: "Bệ cửa sổ / Trong nhà", en: "Indoor Windowsill", zh: "室内窗台" })}</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{tx({ vi: "Tỉnh / Thành phố", en: "City / Province", zh: "省 / 城市" })}</span>
                </span>
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={tx({ vi: "TP. Hồ Chí Minh", en: "Ho Chi Minh City", zh: "胡志明市" })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1.5">
              <span className="inline-flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-herbal-600" />
                <span>{tx({ vi: "Vùng khí hậu (cho Lịch Nông Vụ)", en: "Climate Region (for Seasonal Alerts)", zh: "气候区 (用于农事历提醒)" })}</span>
              </span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'north', vi: 'Miền Bắc', en: 'North' },
                  { id: 'central', vi: 'Miền Trung', en: 'Central' },
                  { id: 'south', vi: 'Miền Nam', en: 'South' }
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedRegion(item.id)}
                  className={`py-2 px-3 rounded-xl font-bold border transition cursor-pointer ${
                    selectedRegion === item.id
                      ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-900 dark:border-emerald-600'
                      : 'bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-cream-100 border-forest-200 dark:border-forest-700 hover:bg-forest-50'
                  }`}
                >
                  {isEn ? item.en : item.vi}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
              {tx({ vi: "Mô tả hướng nắng & định hướng vườn", en: "Garden Story & Sun Exposure", zh: "花园故事与光照条件" })}
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={
                tx({ vi: "VD: Góc vườn ban công hướng Đông Nam đón nắng sớm 4 tiếng/ngày, ưu tiên thảo dược và cây ăn quả lùn...", en: "e.g. East-facing 12th floor balcony getting 4 hours of gentle morning sun...", zh: "例如：12楼朝东阳台，每天可享受 4 小时柔和晨光..." })
              }
              className="w-full px-3.5 py-2 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-forest-200 dark:border-forest-700 text-xs font-semibold text-forest-800 dark:text-forest-300 cursor-pointer"
            >
              {tx({ vi: "Hủy", en: "Cancel", zh: "取消" })}
            </button>
            <button
              type="submit"
              disabled={isSaving || !gardenName.trim()}
              className="px-6 py-2.5 rounded-xl bg-forest-900 hover:bg-forest-950 dark:bg-emerald-600 dark:hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold shadow-md cursor-pointer"
            >
              {isSaving ? (tx({ vi: "Đang lưu...", en: "Saving...", zh: "正在保存..." })) : tx({ vi: "Lưu Hồ Sơ Vườn", en: "Save Garden Profile", zh: "保存花园档案" })}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
