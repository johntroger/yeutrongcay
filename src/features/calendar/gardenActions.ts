import type { Crop } from '../../data/cropCalendar.ts';
import type { GardenPlant } from '../../types/index.ts';
import { tx } from '../../utils/localeUtils.ts';
import { toInputDate } from './shared.tsx';

const GARDEN_KEY = 'ytc_garden_plants';

export function readGardenPlants(): GardenPlant[] {
  try {
    const list = JSON.parse(localStorage.getItem(GARDEN_KEY) || '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

/** Lưu trên máy trước, sau đó gửi lên máy chủ. apiService nạp động vì nó kéo theo toàn bộ dữ liệu cây */
export async function savePlantToGarden(
  plant: Pick<GardenPlant, 'custom_name' | 'planted_date'> & Partial<GardenPlant>,
): Promise<boolean> {
  const entry: GardenPlant = {
    id: `gp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    garden_id: 'gdn-default-01',
    pot_type: tx({ vi: 'Chậu ban công', en: 'Balcony pot', zh: '阳台花盆' }),
    current_status: 'healthy',
    cover_image_url: '/logo.jpg',
    fertilizing_interval_days: 14,
    created_at: new Date().toISOString(),
    ...plant,
  };
  try {
    localStorage.setItem(GARDEN_KEY, JSON.stringify([entry, ...readGardenPlants()]));
  } catch {
    return false;
  }
  import('../../services/apiService.ts').then(({ addGardenPlant }) => addGardenPlant(entry)).catch(() => {});
  return true;
}

export const saveCropToGarden = (crop: Crop, sowDate: Date): Promise<boolean> =>
  savePlantToGarden({
    plant_id: crop.plant?.id,
    custom_name: tx(crop.name),
    planted_date: toInputDate(sowDate),
    watering_interval_days: crop.group === 'leaf' || crop.group === 'herb' ? 1 : 2,
  });
