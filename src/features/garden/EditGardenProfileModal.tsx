import React, { useState, useEffect } from 'react';
import { X, MapPin, Compass, Sprout } from 'lucide-react';
import type { GardenType, UserGarden } from '../../types/index.ts';
import type { RegionKey } from '../../data/seasonalCalendar.ts';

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
      setGardenName(garden?.garden_name || (isEn ? 'My Balcony Garden' : 'Vườn Ban Công Ban Mai'));
      setGardenType(garden?.garden_type || 'balcony');
      setCity(garden?.city || (isEn ? 'Ho Chi Minh City' : 'TP. Hồ Chí Minh'));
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
        city: city.trim() || (isEn ? 'Ho Chi Minh City' : 'TP. Hồ Chí Minh'),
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
            <span>{isEn ? 'Edit Urban Garden Profile' : 'Cập Nhật Hồ Sơ Khu Vườn'}</span>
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
              {isEn ? 'Garden Name *' : 'Tên khu vườn *'}
            </label>
            <input
              type="text"
              required
              value={gardenName}
              onChange={(e) => setGardenName(e.target.value)}
              placeholder={isEn ? 'e.g. Morning Balcony Oasis' : 'VD: Vườn Ban Công Ban Mai'}
              className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                {isEn ? 'Space Type' : 'Loại không gian trồng'}
              </label>
              <select
                value={gardenType}
                onChange={(e) => setGardenType(e.target.value as GardenType)}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              >
                <option value="balcony">{isEn ? 'Apartment Balcony' : 'Ban công chung cư'}</option>
                <option value="rooftop">{isEn ? 'Rooftop Terrace' : 'Sân thượng'}</option>
                <option value="backyard">{isEn ? 'Backyard / Courtyard' : 'Sân vườn / Hiên nhà'}</option>
                <option value="indoor_window">{isEn ? 'Indoor Windowsill' : 'Bệ cửa sổ / Trong nhà'}</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{isEn ? 'City / Province' : 'Tỉnh / Thành phố'}</span>
                </span>
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={isEn ? 'Ho Chi Minh City' : 'TP. Hồ Chí Minh'}
                className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 text-xs text-forest-950 dark:text-cream-100 bg-white dark:bg-charcoal-800"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-forest-900 dark:text-cream-100 mb-1.5">
              <span className="inline-flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-herbal-600" />
                <span>{isEn ? 'Climate Region (for Seasonal Alerts)' : 'Vùng khí hậu (cho Lịch Nông Vụ)'}</span>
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
              {isEn ? 'Garden Story & Sun Exposure' : 'Mô tả hướng nắng & định hướng vườn'}
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={
                isEn
                  ? 'e.g. East-facing 12th floor balcony getting 4 hours of gentle morning sun...'
                  : 'VD: Góc vườn ban công hướng Đông Nam đón nắng sớm 4 tiếng/ngày, ưu tiên thảo dược và cây ăn quả lùn...'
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
              {isEn ? 'Cancel' : 'Hủy'}
            </button>
            <button
              type="submit"
              disabled={isSaving || !gardenName.trim()}
              className="px-6 py-2.5 rounded-xl bg-forest-900 hover:bg-forest-950 dark:bg-emerald-600 dark:hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold shadow-md cursor-pointer"
            >
              {isSaving ? (isEn ? 'Saving...' : 'Đang lưu...') : isEn ? 'Save Garden Profile' : 'Lưu Hồ Sơ Vườn'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
