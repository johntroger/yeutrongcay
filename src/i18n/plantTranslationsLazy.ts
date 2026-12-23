import type { Plant } from '../types/index.ts';
import type { LocalizedPlantData } from './plantTranslations.ts';

/**
 * Cổng nạp trễ cho bản dịch cây (plantTranslations.ts ~420 KB gzip).
 * Khách đọc tiếng Việt không cần tải file này; trang /en/ và /zh/ nạp nó trước khi React hiển thị (xem main.tsx),
 * nên không có khoảnh khắc lộ tên tiếng Việt trên trang EN/ZH.
 * Dữ liệu và hàm gốc vẫn nằm ở plantTranslations.ts (script dịch và test đọc trực tiếp file đó).
 */
type PlantTranslationsModule = typeof import('./plantTranslations.ts');

let loaded: PlantTranslationsModule | null = null;
let loading: Promise<PlantTranslationsModule> | null = null;

export function loadPlantTranslations(): Promise<PlantTranslationsModule> {
  if (loaded) return Promise.resolve(loaded);
  if (!loading) {
    loading = import('./plantTranslations.ts').then((mod) => {
      loaded = mod;
      return mod;
    });
    loading.catch(() => {
      loading = null;
    });
  }
  return loading;
}

export function arePlantTranslationsLoaded(): boolean {
  return loaded !== null;
}

/** Bản địa hóa một cây; khi bản dịch chưa nạp thì trả nguyên bản và bắt đầu nạp. */
export function localizePlant(plant: Plant, lang: 'vi' | 'en' | 'zh'): Plant {
  if (lang === 'vi') return plant;
  if (!loaded) {
    loadPlantTranslations().catch(() => {});
    return plant;
  }
  return loaded.localizePlant(plant, lang);
}

/** Dữ liệu tiếng Anh của một cây (tên, bí danh, thẻ); undefined khi bản dịch chưa nạp. */
export function getPlantEnglishData(plantId: string): LocalizedPlantData | undefined {
  if (!loaded) {
    loadPlantTranslations().catch(() => {});
    return undefined;
  }
  return loaded.PLANT_ENGLISH_MAP[plantId];
}
