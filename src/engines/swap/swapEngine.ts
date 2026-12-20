import type { Plant, PlantCategory, SwapOffer } from '../../types/index.ts';
import type {
  PackingPlanResult,
  SwapFilterState,
  SwapItemFormat,
  SwapMatchResult,
  SwapPlantCategory,
} from '../../features/swap/types.ts';
import { tx } from '../../utils/localeUtils.ts';

function normalizeVietnamese(str: string): string {
  if (!str) return '';
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .trim();
}

export const DEFAULT_SWAP_IMAGE = '/logo.jpg';

export function normalizeSwapImage(url?: string | null): string {
  if (!url || url.trim() === '' || url.includes('photo-1544005313-94ddf0286df2')) {
    return DEFAULT_SWAP_IMAGE;
  }
  return url.trim();
}

export interface H8CoordEntry {
  lat: number;
  lng: number;
  region: 'north' | 'central' | 'south';
  labelVi: string;
  labelEn: string;
}

// Bảng tọa độ trung tâm tỉnh/thành phố và quận/huyện trọng điểm đã làm mờ theo tiêu chuẩn H8 (không lưu GPS nhà riêng)
export const VIETNAM_H8_COORDINATES: Record<string, H8CoordEntry> = {
  // Hà Nội & các quận/huyện
  'cau giay': { lat: 21.0366, lng: 105.7958, region: 'north', labelVi: 'Hà Nội', labelEn: 'Hanoi' },
  'nghia do': { lat: 21.0425, lng: 105.7960, region: 'north', labelVi: 'Hà Nội', labelEn: 'Hanoi' },
  'hoan kiem': { lat: 21.0288, lng: 105.8524, region: 'north', labelVi: 'Hà Nội', labelEn: 'Hanoi' },
  'dong da': { lat: 21.0181, lng: 105.8299, region: 'north', labelVi: 'Hà Nội', labelEn: 'Hanoi' },
  'ha dong': { lat: 20.9738, lng: 105.7770, region: 'north', labelVi: 'Hà Nội', labelEn: 'Hanoi' },
  'tay ho': { lat: 21.0601, lng: 105.8197, region: 'north', labelVi: 'Hà Nội', labelEn: 'Hanoi' },
  'ba dinh': { lat: 21.0341, lng: 105.8372, region: 'north', labelVi: 'Hà Nội', labelEn: 'Hanoi' },
  'hai ba trung': { lat: 21.0091, lng: 105.8608, region: 'north', labelVi: 'Hà Nội', labelEn: 'Hanoi' },
  'thanh xuan': { lat: 20.9949, lng: 105.8118, region: 'north', labelVi: 'Hà Nội', labelEn: 'Hanoi' },
  'long bien': { lat: 21.0454, lng: 105.8926, region: 'north', labelVi: 'Hà Nội', labelEn: 'Hanoi' },
  'nam tu liem': { lat: 21.0173, lng: 105.7645, region: 'north', labelVi: 'Hà Nội', labelEn: 'Hanoi' },
  'bac tu liem': { lat: 21.0725, lng: 105.7634, region: 'north', labelVi: 'Hà Nội', labelEn: 'Hanoi' },
  'hoang mai': { lat: 20.9756, lng: 105.8601, region: 'north', labelVi: 'Hà Nội', labelEn: 'Hanoi' },
  'gia lam': { lat: 21.0195, lng: 105.9482, region: 'north', labelVi: 'Hà Nội', labelEn: 'Hanoi' },
  'dong anh': { lat: 21.1387, lng: 105.8473, region: 'north', labelVi: 'Hà Nội', labelEn: 'Hanoi' },
  'ha noi': { lat: 21.0285, lng: 105.8542, region: 'north', labelVi: 'Hà Nội', labelEn: 'Hanoi' },
  'hanoi': { lat: 21.0285, lng: 105.8542, region: 'north', labelVi: 'Hà Nội', labelEn: 'Hanoi' },

  // Miền Bắc (các tỉnh/thành)
  'hai phong': { lat: 20.8449, lng: 106.6881, region: 'north', labelVi: 'Hải Phòng', labelEn: 'Hai Phong' },
  'ha long': { lat: 20.9599, lng: 107.0425, region: 'north', labelVi: 'Quảng Ninh', labelEn: 'Quang Ninh' },
  'quang ninh': { lat: 20.9712, lng: 107.0448, region: 'north', labelVi: 'Quảng Ninh', labelEn: 'Quang Ninh' },
  'bac ninh': { lat: 21.1861, lng: 106.0763, region: 'north', labelVi: 'Bắc Ninh', labelEn: 'Bac Ninh' },
  'bac giang': { lat: 21.2819, lng: 106.1975, region: 'north', labelVi: 'Bắc Giang', labelEn: 'Bac Giang' },
  'hai duong': { lat: 20.9373, lng: 106.3146, region: 'north', labelVi: 'Hải Dương', labelEn: 'Hai Duong' },
  'hung yen': { lat: 20.6464, lng: 106.0511, region: 'north', labelVi: 'Hưng Yên', labelEn: 'Hung Yen' },
  'vinh phuc': { lat: 21.3089, lng: 105.6049, region: 'north', labelVi: 'Vĩnh Phúc', labelEn: 'Vinh Phuc' },
  'thai nguyen': { lat: 21.5672, lng: 105.8252, region: 'north', labelVi: 'Thái Nguyên', labelEn: 'Thai Nguyen' },
  'phu tho': { lat: 21.3227, lng: 105.4020, region: 'north', labelVi: 'Phú Thọ', labelEn: 'Phu Tho' },
  'nam dinh': { lat: 20.4388, lng: 106.1621, region: 'north', labelVi: 'Nam Định', labelEn: 'Nam Dinh' },
  'thai binh': { lat: 20.4463, lng: 106.3366, region: 'north', labelVi: 'Thái Bình', labelEn: 'Thai Binh' },
  'ninh binh': { lat: 20.2506, lng: 105.9745, region: 'north', labelVi: 'Ninh Bình', labelEn: 'Ninh Binh' },
  'ha nam': { lat: 20.5453, lng: 105.9122, region: 'north', labelVi: 'Hà Nam', labelEn: 'Ha Nam' },
  'hoa binh': { lat: 20.8172, lng: 105.3376, region: 'north', labelVi: 'Hòa Bình', labelEn: 'Hoa Binh' },
  'lao cai': { lat: 22.4809, lng: 103.9755, region: 'north', labelVi: 'Lào Cai', labelEn: 'Lao Cai' },
  'sa pa': { lat: 22.3364, lng: 103.8438, region: 'north', labelVi: 'Lào Cai', labelEn: 'Lao Cai' },
  'yen bai': { lat: 21.7168, lng: 104.8986, region: 'north', labelVi: 'Yên Bái', labelEn: 'Yen Bai' },
  'son la': { lat: 21.3256, lng: 103.9188, region: 'north', labelVi: 'Sơn La', labelEn: 'Son La' },
  'dien bien': { lat: 21.3860, lng: 103.0230, region: 'north', labelVi: 'Điện Biên', labelEn: 'Dien Bien' },
  'lai chau': { lat: 22.3862, lng: 103.4703, region: 'north', labelVi: 'Lai Châu', labelEn: 'Lai Chau' },
  'ha giang': { lat: 22.8026, lng: 104.9784, region: 'north', labelVi: 'Hà Giang', labelEn: 'Ha Giang' },
  'cao bang': { lat: 22.6657, lng: 106.2579, region: 'north', labelVi: 'Cao Bằng', labelEn: 'Cao Bang' },
  'bac kan': { lat: 22.1470, lng: 105.8348, region: 'north', labelVi: 'Bắc Kạn', labelEn: 'Bac Kan' },
  'lang son': { lat: 21.8537, lng: 106.7615, region: 'north', labelVi: 'Lạng Sơn', labelEn: 'Lang Son' },
  'tuyen quang': { lat: 21.8236, lng: 105.2142, region: 'north', labelVi: 'Tuyên Quang', labelEn: 'Tuyen Quang' },

  // Miền Trung & Tây Nguyên
  'thanh hoa': { lat: 19.8067, lng: 105.7852, region: 'central', labelVi: 'Thanh Hóa', labelEn: 'Thanh Hoa' },
  'nghe an': { lat: 18.6796, lng: 105.6813, region: 'central', labelVi: 'Nghệ An', labelEn: 'Nghe An' },
  'vinh': { lat: 18.6796, lng: 105.6813, region: 'central', labelVi: 'Nghệ An', labelEn: 'Nghe An' },
  'ha tinh': { lat: 18.3559, lng: 105.8877, region: 'central', labelVi: 'Hà Tĩnh', labelEn: 'Ha Tinh' },
  'quang binh': { lat: 17.4676, lng: 106.6223, region: 'central', labelVi: 'Quảng Bình', labelEn: 'Quang Binh' },
  'dong hoi': { lat: 17.4676, lng: 106.6223, region: 'central', labelVi: 'Quảng Bình', labelEn: 'Quang Binh' },
  'quang tri': { lat: 16.8163, lng: 107.1003, region: 'central', labelVi: 'Quảng Trị', labelEn: 'Quang Tri' },
  'thua thien hue': { lat: 16.4637, lng: 107.5909, region: 'central', labelVi: 'Huế', labelEn: 'Hue' },
  'hue': { lat: 16.4637, lng: 107.5909, region: 'central', labelVi: 'Huế', labelEn: 'Hue' },
  'hai chau': { lat: 16.0544, lng: 108.2230, region: 'central', labelVi: 'Đà Nẵng', labelEn: 'Da Nang' },
  'son tra': { lat: 16.0967, lng: 108.2483, region: 'central', labelVi: 'Đà Nẵng', labelEn: 'Da Nang' },
  'ngu hanh son': { lat: 16.0025, lng: 108.2498, region: 'central', labelVi: 'Đà Nẵng', labelEn: 'Da Nang' },
  'thanh khe': { lat: 16.0638, lng: 108.1872, region: 'central', labelVi: 'Đà Nẵng', labelEn: 'Da Nang' },
  'lien chieu': { lat: 16.0772, lng: 108.1492, region: 'central', labelVi: 'Đà Nẵng', labelEn: 'Da Nang' },
  'cam le': { lat: 16.0085, lng: 108.1986, region: 'central', labelVi: 'Đà Nẵng', labelEn: 'Da Nang' },
  'da nang': { lat: 16.0544, lng: 108.2022, region: 'central', labelVi: 'Đà Nẵng', labelEn: 'Da Nang' },
  'danang': { lat: 16.0544, lng: 108.2022, region: 'central', labelVi: 'Đà Nẵng', labelEn: 'Da Nang' },
  'hoi an': { lat: 15.8801, lng: 108.3380, region: 'central', labelVi: 'Quảng Nam', labelEn: 'Quang Nam' },
  'quang nam': { lat: 15.5736, lng: 108.4740, region: 'central', labelVi: 'Quảng Nam', labelEn: 'Quang Nam' },
  'quang ngai': { lat: 15.1214, lng: 108.8044, region: 'central', labelVi: 'Quảng Ngãi', labelEn: 'Quang Ngai' },
  'quy nhon': { lat: 13.7820, lng: 109.2197, region: 'central', labelVi: 'Bình Định', labelEn: 'Binh Dinh' },
  'binh dinh': { lat: 13.7820, lng: 109.2197, region: 'central', labelVi: 'Bình Định', labelEn: 'Binh Dinh' },
  'phu yen': { lat: 13.0882, lng: 109.0929, region: 'central', labelVi: 'Phú Yên', labelEn: 'Phu Yen' },
  'tuy hoa': { lat: 13.0955, lng: 109.3209, region: 'central', labelVi: 'Phú Yên', labelEn: 'Phu Yen' },
  'nha trang': { lat: 12.2388, lng: 109.1967, region: 'central', labelVi: 'Khánh Hòa', labelEn: 'Khanh Hoa' },
  'khanh hoa': { lat: 12.2388, lng: 109.1967, region: 'central', labelVi: 'Khánh Hòa', labelEn: 'Khanh Hoa' },
  'ninh thuan': { lat: 11.5643, lng: 108.9886, region: 'central', labelVi: 'Ninh Thuận', labelEn: 'Ninh Thuan' },
  'phan thiet': { lat: 10.9289, lng: 108.1021, region: 'central', labelVi: 'Bình Thuận', labelEn: 'Binh Thuan' },
  'binh thuan': { lat: 10.9289, lng: 108.1021, region: 'central', labelVi: 'Bình Thuận', labelEn: 'Binh Thuan' },
  'kon tum': { lat: 14.3497, lng: 108.0005, region: 'central', labelVi: 'Kon Tum', labelEn: 'Kon Tum' },
  'gia lai': { lat: 13.9833, lng: 108.0000, region: 'central', labelVi: 'Gia Lai', labelEn: 'Gia Lai' },
  'pleiku': { lat: 13.9833, lng: 108.0000, region: 'central', labelVi: 'Gia Lai', labelEn: 'Gia Lai' },
  'dak lak': { lat: 12.6667, lng: 108.0500, region: 'central', labelVi: 'Đắk Lắk', labelEn: 'Dak Lak' },
  'buon ma thuot': { lat: 12.6667, lng: 108.0500, region: 'central', labelVi: 'Đắk Lắk', labelEn: 'Dak Lak' },
  'dak nong': { lat: 12.0033, lng: 107.6907, region: 'central', labelVi: 'Đắk Nông', labelEn: 'Dak Nong' },
  'da lat': { lat: 11.9404, lng: 108.4583, region: 'central', labelVi: 'Lâm Đồng', labelEn: 'Lam Dong' },
  'dalat': { lat: 11.9404, lng: 108.4583, region: 'central', labelVi: 'Lâm Đồng', labelEn: 'Lam Dong' },
  'lam dong': { lat: 11.9404, lng: 108.4583, region: 'central', labelVi: 'Lâm Đồng', labelEn: 'Lam Dong' },
  'bao loc': { lat: 11.5480, lng: 107.8077, region: 'central', labelVi: 'Lâm Đồng', labelEn: 'Lam Dong' },

  // TP.HCM & các quận/thành phố
  'hiep binh chanh': { lat: 10.8402, lng: 106.7255, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'thu duc': { lat: 10.8355, lng: 106.7218, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'thanh da': { lat: 10.8245, lng: 106.7210, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'binh thanh': { lat: 10.8170, lng: 106.7180, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'quan 1': { lat: 10.7769, lng: 106.7009, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'quan 3': { lat: 10.7844, lng: 106.6844, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'quan 7': { lat: 10.7340, lng: 106.7219, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'phu nhuan': { lat: 10.7992, lng: 106.6803, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'go vap': { lat: 10.8387, lng: 106.6653, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'tan binh': { lat: 10.8015, lng: 106.6557, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'tan phu': { lat: 10.7916, lng: 106.6281, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'binh tan': { lat: 10.7652, lng: 106.6038, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'quan 12': { lat: 10.8671, lng: 106.6413, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'binh chanh': { lat: 10.6874, lng: 106.5939, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'cu chi': { lat: 10.9733, lng: 106.4932, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'nha be': { lat: 10.6952, lng: 106.7376, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'ho chi minh': { lat: 10.7769, lng: 106.7009, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'tp.hcm': { lat: 10.7769, lng: 106.7009, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'tphcm': { lat: 10.7769, lng: 106.7009, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },
  'sai gon': { lat: 10.7769, lng: 106.7009, region: 'south', labelVi: 'TP.HCM', labelEn: 'Ho Chi Minh City' },

  // Miền Nam & ĐBSCL
  'binh duong': { lat: 10.9804, lng: 106.6519, region: 'south', labelVi: 'Bình Dương', labelEn: 'Binh Duong' },
  'thu dau mot': { lat: 10.9804, lng: 106.6519, region: 'south', labelVi: 'Bình Dương', labelEn: 'Binh Duong' },
  'dong nai': { lat: 10.9453, lng: 106.8243, region: 'south', labelVi: 'Đồng Nai', labelEn: 'Dong Nai' },
  'bien hoa': { lat: 10.9453, lng: 106.8243, region: 'south', labelVi: 'Đồng Nai', labelEn: 'Dong Nai' },
  'vung tau': { lat: 10.3460, lng: 107.0843, region: 'south', labelVi: 'Bà Rịa - Vũng Tàu', labelEn: 'Ba Ria - Vung Tau' },
  'ba ria': { lat: 10.4991, lng: 107.1695, region: 'south', labelVi: 'Bà Rịa - Vũng Tàu', labelEn: 'Ba Ria - Vung Tau' },
  'binh phuoc': { lat: 11.7512, lng: 106.7235, region: 'south', labelVi: 'Bình Phước', labelEn: 'Binh Phuoc' },
  'tay ninh': { lat: 11.3100, lng: 106.0983, region: 'south', labelVi: 'Tây Ninh', labelEn: 'Tay Ninh' },
  'long an': { lat: 10.5330, lng: 106.4052, region: 'south', labelVi: 'Long An', labelEn: 'Long An' },
  'tien giang': { lat: 10.3600, lng: 106.3600, region: 'south', labelVi: 'Tiền Giang', labelEn: 'Tien Giang' },
  'my tho': { lat: 10.3600, lng: 106.3600, region: 'south', labelVi: 'Tiền Giang', labelEn: 'Tien Giang' },
  'ben tre': { lat: 10.2434, lng: 106.3756, region: 'south', labelVi: 'Bến Tre', labelEn: 'Ben Tre' },
  'tra vinh': { lat: 9.9347, lng: 106.3453, region: 'south', labelVi: 'Trà Vinh', labelEn: 'Tra Vinh' },
  'vinh long': { lat: 10.2537, lng: 105.9722, region: 'south', labelVi: 'Vĩnh Long', labelEn: 'Vinh Long' },
  'dong thap': { lat: 10.4592, lng: 105.6329, region: 'south', labelVi: 'Đồng Tháp', labelEn: 'Dong Thap' },
  'sa dec': { lat: 10.2923, lng: 105.7564, region: 'south', labelVi: 'Đồng Tháp', labelEn: 'Dong Thap' },
  'an giang': { lat: 10.3864, lng: 105.4352, region: 'south', labelVi: 'An Giang', labelEn: 'An Giang' },
  'long xuyen': { lat: 10.3864, lng: 105.4352, region: 'south', labelVi: 'An Giang', labelEn: 'An Giang' },
  'kien giang': { lat: 10.0125, lng: 105.0809, region: 'south', labelVi: 'Kiên Giang', labelEn: 'Kien Giang' },
  'phu quoc': { lat: 10.2899, lng: 103.9840, region: 'south', labelVi: 'Kiên Giang', labelEn: 'Kien Giang' },
  'ninh kieu': { lat: 10.0342, lng: 105.7820, region: 'south', labelVi: 'Cần Thơ', labelEn: 'Can Tho' },
  'can tho': { lat: 10.0342, lng: 105.7725, region: 'south', labelVi: 'Cần Thơ', labelEn: 'Can Tho' },
  'hau giang': { lat: 9.7579, lng: 105.6413, region: 'south', labelVi: 'Hậu Giang', labelEn: 'Hau Giang' },
  'soc trang': { lat: 9.6025, lng: 105.9739, region: 'south', labelVi: 'Sóc Trăng', labelEn: 'Soc Trang' },
  'bac lieu': { lat: 9.2941, lng: 105.7216, region: 'south', labelVi: 'Bạc Liêu', labelEn: 'Bac Lieu' },
  'ca mau': { lat: 9.1768, lng: 105.1524, region: 'south', labelVi: 'Cà Mau', labelEn: 'Ca Mau' },
};

// Sắp xếp khóa dài nhất trước để quận/huyện cụ thể khớp trước tên thành phố chung
const SORTED_COORD_KEYS = Object.keys(VIETNAM_H8_COORDINATES).sort(
  (a, b) => b.length - a.length
);

function deterministicHash(input: string | number): number {
  const str = String(input);
  let hash = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/**
 * Trả về tọa độ đã làm mờ cấp Quận/Huyện / Tỉnh theo chuẩn bảo mật H8.
 * Độ lệch nhỏ (~300–550m) được tính tất định theo ID tin để không lộ GPS nhà riêng
 * và ghim không bị nhảy vị trí khi người dùng thay đổi bộ lọc.
 */
export function getFuzzedH8Coordinates(
  location: string,
  region: 'north' | 'central' | 'south',
  seedKey: string | number
): [number, number] {
  const norm = normalizeVietnamese(location || '');
  const hash = deterministicHash(seedKey);
  const offsetLat = (((hash % 11) - 5) / 5) * 0.0045;
  const offsetLng = ((((hash >> 5) % 11) - 5) / 5) * 0.0045;

  for (const key of SORTED_COORD_KEYS) {
    if (norm.includes(key)) {
      const entry = VIETNAM_H8_COORDINATES[key];
      return [
        Number((entry.lat + offsetLat).toFixed(5)),
        Number((entry.lng + offsetLng).toFixed(5)),
      ];
    }
  }

  const fallback: Record<'north' | 'central' | 'south', [number, number]> = {
    north: [21.0285, 105.8542],
    central: [16.0544, 108.2022],
    south: [10.7769, 106.7009],
  };
  const base = fallback[region] || fallback.north;
  return [
    Number((base[0] + offsetLat).toFixed(5)),
    Number((base[1] + offsetLng).toFixed(5)),
  ];
}

export function extractProvinceLabel(
  location: string,
  region: 'north' | 'central' | 'south',
  isEn = false
): string {
  const norm = normalizeVietnamese(location || '');
  for (const key of SORTED_COORD_KEYS) {
    if (norm.includes(key)) {
      const entry = VIETNAM_H8_COORDINATES[key];
      return isEn ? entry.labelEn : entry.labelVi;
    }
  }
  if (region === 'north') return tx({ vi: "Miền Bắc", en: "Northern Vietnam", zh: "越南北部" });
  if (region === 'central') return tx({ vi: "Miền Trung", en: "Central Vietnam", zh: "越南中部" });
  return tx({ vi: "Miền Nam", en: "Southern Vietnam", zh: "越南南部" });
}

export function normalizeItemFormat(
  itemType?: string,
  existing?: SwapItemFormat
): SwapItemFormat {
  if (existing) return existing;
  const norm = normalizeVietnamese(itemType || '');
  if (norm.includes('hat') || norm.includes('seed')) return 'seed';
  if (norm.includes('chau') || norm.includes('potted')) return 'potted';
  if (norm.includes('cu') || norm.includes('re') || norm.includes('bulb') || norm.includes('rhizome')) {
    return 'bulb';
  }
  if (norm.includes('cay con') || norm.includes('bau dat') || norm.includes('seedling')) {
    return 'seedling';
  }
  return 'cutting';
}

export function inferPlantCategory(
  text: string,
  existing?: SwapPlantCategory,
  linkedCategory?: PlantCategory
): SwapPlantCategory {
  if (existing) return existing;
  if (linkedCategory === 'herb' || linkedCategory === 'culinary') return 'herb';
  if (linkedCategory === 'fruit') return 'fruit';
  if (linkedCategory === 'ornamental') return 'ornamental';
  if (linkedCategory === 'endemic' || linkedCategory === 'forest') return 'rare';

  const norm = normalizeVietnamese(text || '');
  if (norm.includes('hat giong') || norm.includes('seed')) return 'seed';
  if (norm.includes('oi') || norm.includes('chanh') || norm.includes('coc') || norm.includes('khe') || norm.includes('ca chua') || norm.includes('dau tay') || norm.includes('sung')) {
    return 'fruit';
  }
  if (norm.includes('rau') || norm.includes('muop') || norm.includes('dau rong') || norm.includes('ot') || norm.includes('cai')) {
    return 'vegetable';
  }
  if (norm.includes('sen da') || norm.includes('hoa hong') || norm.includes('bonsai') || norm.includes('lan ') || norm.includes('trau ba')) {
    return 'ornamental';
  }
  return 'herb';
}

export interface CatalogPlantMatch {
  id: string;
  slug: string;
  category: PlantCategory;
  common_name: string;
  scientific_name: string;
  propagation_difficulty: Plant['propagation_difficulty'];
}

export function inferPlantMatchFromCatalog(
  query: string,
  plants: Plant[],
  limit = 6
): CatalogPlantMatch[] {
  const qNorm = normalizeVietnamese(query || '');
  if (!qNorm || qNorm.length < 2) return [];

  const tokens = qNorm.split(/\s+/).filter((t) => t.length >= 2);
  const scored: Array<{ item: CatalogPlantMatch; score: number }> = [];

  for (const p of plants) {
    const nameNorm = normalizeVietnamese(p.common_name);
    const sciNorm = normalizeVietnamese(p.scientific_name);
    const aliasesNorm = (p.aliases || []).map((a) => normalizeVietnamese(a));

    let score = 0;
    if (nameNorm === qNorm || sciNorm === qNorm) score += 100;
    else if (nameNorm.startsWith(qNorm)) score += 75;
    else if (nameNorm.includes(qNorm) || sciNorm.includes(qNorm)) score += 60;
    else if (aliasesNorm.some((a) => a.includes(qNorm))) score += 50;
    else if (tokens.length > 0) {
      const combined = `${nameNorm} ${sciNorm} ${aliasesNorm.join(' ')}`;
      const matchedTokens = tokens.filter((t) => combined.includes(t));
      if (matchedTokens.length > 0) {
        score += Math.round((matchedTokens.length / tokens.length) * 40);
      }
    }

    if (score >= 25) {
      scored.push({
        item: {
          id: p.id,
          slug: p.slug,
          category: p.category,
          common_name: p.common_name,
          scientific_name: p.scientific_name,
          propagation_difficulty: p.propagation_difficulty,
        },
        score,
      });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.item);
}

export function filterAndSortSwapOffers(
  offers: SwapOffer[],
  filters: SwapFilterState
): SwapOffer[] {
  const qNorm = normalizeVietnamese(filters.searchQuery || '');

  const filtered = offers.filter((offer) => {
    if (filters.region !== 'all' && offer.region_zone !== filters.region) return false;

    if (filters.province && filters.province !== 'all') {
      const offerProv = offer.province_name || extractProvinceLabel(offer.location_name, offer.region_zone);
      if (normalizeVietnamese(offerProv) !== normalizeVietnamese(filters.province)) {
        return false;
      }
    }

    if (filters.offerType !== 'all' && offer.offer_type !== filters.offerType) return false;

    const resolvedCat = inferPlantCategory(
      `${offer.plant_name} ${offer.description}`,
      offer.plant_category,
      offer.linked_plant_category
    );
    if (filters.plantCategory !== 'all' && resolvedCat !== filters.plantCategory) return false;

    const resolvedFormat = normalizeItemFormat(offer.item_type, offer.item_format);
    if (filters.itemFormat !== 'all' && resolvedFormat !== filters.itemFormat) return false;

    const delivery = offer.delivery_method || 'meetup';
    if (filters.deliveryMethod !== 'all') {
      if (filters.deliveryMethod === 'both' && delivery !== 'both') return false;
      if (
        filters.deliveryMethod !== 'both' &&
        delivery !== 'both' &&
        delivery !== filters.deliveryMethod
      ) {
        return false;
      }
    }

    const available = offer.quantity_available ?? 1;
    const isFulfilled = offer.fulfillment_status === 'fulfilled' || available <= 0;
    if (filters.onlyAvailable && isFulfilled) return false;

    if (filters.onlyQuarantine && !offer.quarantine_pledge) return false;

    if (qNorm) {
      const haystack = normalizeVietnamese(
        [
          offer.plant_name,
          offer.scientific_name || '',
          offer.location_name,
          offer.description,
          offer.wanted_in_return || '',
          offer.user_name,
          offer.item_type,
        ].join(' ')
      );
      if (!haystack.includes(qNorm)) return false;
    }

    return true;
  });

  return filtered.sort((a, b) => {
    const aFulfilled = a.fulfillment_status === 'fulfilled' || (a.quantity_available ?? 1) <= 0 ? 1 : 0;
    const bFulfilled = b.fulfillment_status === 'fulfilled' || (b.quantity_available ?? 1) <= 0 ? 1 : 0;
    if (aFulfilled !== bFulfilled) return aFulfilled - bFulfilled;

    if (filters.sortBy === 'most_available') {
      return (b.quantity_available ?? 1) - (a.quantity_available ?? 1);
    }
    if (filters.sortBy === 'most_interested') {
      return (b.interest_count ?? 0) - (a.interest_count ?? 0);
    }
    return 0;
  });
}

const MATCH_STOPWORDS = new Set([
  'cay',
  'canh',
  'giam',
  'hat',
  'giong',
  'con',
  'bau',
  'dat',
  'chau',
  'la',
  'tuoi',
  'khoe',
  're',
  'ban',
  'dia',
  'nha',
  'vuon',
  'va',
  'hoac',
  'tuong',
  'duong',
  'plant',
  'seed',
  'seeds',
  'cutting',
  'cuttings',
  'pot',
  'potted',
]);

function extractMeaningfulTokens(text?: string): string[] {
  const norm = normalizeVietnamese(text || '');
  if (!norm) return [];
  return norm
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length >= 2 && !MATCH_STOPWORDS.has(token));
}

function countTokenOverlap(aText: string | undefined, bText: string | undefined): string[] {
  const aTokens = extractMeaningfulTokens(aText);
  const bSet = new Set(extractMeaningfulTokens(bText));
  const shared: string[] = [];
  for (const t of aTokens) {
    if (bSet.has(t) && !shared.includes(t)) {
      shared.push(t);
    }
  }
  return shared;
}

export function computeSmartSwapMatches(offers: SwapOffer[]): SwapMatchResult[] {
  const openOffers = offers.filter(
    (o) =>
      o.status !== 'hidden' &&
      o.fulfillment_status !== 'fulfilled' &&
      (o.quantity_available ?? 1) > 0
  );

  const results: SwapMatchResult[] = [];
  const seenPairs = new Set<string>();

  for (let i = 0; i < openOffers.length; i += 1) {
    for (let j = i + 1; j < openOffers.length; j += 1) {
      const a = openOffers[i];
      const b = openOffers[j];
      if (a.user_id && b.user_id && a.user_id === b.user_id) continue;

      const pairKey = [a.id, b.id].sort().join('::');
      if (seenPairs.has(pairKey)) continue;

      let primary: SwapOffer = a;
      let counterpart: SwapOffer = b;
      let matchType: SwapMatchResult['matchType'] | null = null;
      let score = 0;
      const reasonsVi: string[] = [];
      const reasonsEn: string[] = [];

      const sameRegion = a.region_zone === b.region_zone;
      const aProv = extractProvinceLabel(a.location_name, a.region_zone);
      const bProv = extractProvinceLabel(b.location_name, b.region_zone);
      const sameProvince = normalizeVietnamese(aProv) === normalizeVietnamese(bProv);
      const canPostal =
        (a.delivery_method === 'postal_ship' || a.delivery_method === 'both') &&
        (b.delivery_method === 'postal_ship' || b.delivery_method === 'both');

      // Case 1: One gives/exchanges, the other seeks
      if (
        (a.offer_type === 'seek' && b.offer_type !== 'seek') ||
        (b.offer_type === 'seek' && a.offer_type !== 'seek')
      ) {
        const seeker = a.offer_type === 'seek' ? a : b;
        const giver = a.offer_type === 'seek' ? b : a;
        primary = seeker;
        counterpart = giver;

        const slugMatch =
          Boolean(seeker.linked_plant_slug) &&
          seeker.linked_plant_slug === giver.linked_plant_slug;
        const nameOverlap = countTokenOverlap(
          `${seeker.plant_name} ${seeker.description}`,
          `${giver.plant_name} ${giver.scientific_name || ''} ${giver.description}`
        );

        const seekerCat = inferPlantCategory(seeker.plant_name, seeker.plant_category, seeker.linked_plant_category);
        const giverCat = inferPlantCategory(giver.plant_name, giver.plant_category, giver.linked_plant_category);

        if (slugMatch) {
          score += 65;
          reasonsVi.push('Trùng chính xác loài cây đang cần tìm');
          reasonsEn.push('Exact botanical species match');
        } else if (nameOverlap.length >= 2) {
          score += 58;
          reasonsVi.push(`Khớp từ khóa giống: ${nameOverlap.slice(0, 3).join(', ')}`);
          reasonsEn.push(`Matched variety keywords: ${nameOverlap.slice(0, 3).join(', ')}`);
        } else if (nameOverlap.length === 1) {
          score += 42;
          reasonsVi.push(`Có điểm chung giống cây "${nameOverlap[0]}"`);
          reasonsEn.push(`Shared plant keyword "${nameOverlap[0]}"`);
        } else if (seekerCat === giverCat) {
          score += 26;
          reasonsVi.push('Cùng nhóm cây trồng');
          reasonsEn.push('Same plant category');
        }

        if (score > 0) {
          matchType = 'give_to_seek';
        }
      }
      // Case 2: Mutual exchange
      else if (a.offer_type === 'exchange' && b.offer_type === 'exchange') {
        const aWantsB = countTokenOverlap(a.wanted_in_return, `${b.plant_name} ${b.description}`);
        const bWantsA = countTokenOverlap(b.wanted_in_return, `${a.plant_name} ${a.description}`);

        if (aWantsB.length > 0 && bWantsA.length > 0) {
          score += 75;
          matchType = 'mutual_exchange';
          reasonsVi.push('Khớp 2 chiều: đúng cây hai bên đang muốn đổi');
          reasonsEn.push('2-way reciprocal match: both have what the other wants');
        } else if (aWantsB.length > 0 || bWantsA.length > 0) {
          score += 52;
          matchType = 'mutual_exchange';
          const matchedWords = aWantsB.length > 0 ? aWantsB : bWantsA;
          reasonsVi.push(`Đúng giống cây mong muốn đổi (${matchedWords.slice(0, 2).join(', ')})`);
          reasonsEn.push(`Matches requested swap variety (${matchedWords.slice(0, 2).join(', ')})`);
        } else if (
          inferPlantCategory(a.plant_name, a.plant_category) ===
          inferPlantCategory(b.plant_name, b.plant_category)
        ) {
          score += 32;
          matchType = 'regional_synergy';
          reasonsVi.push('Cùng nhóm sở thích trao đổi');
          reasonsEn.push('Matching plant swap category');
        }
      }

      if (!matchType || score === 0) continue;

      if (sameProvince) {
        score += 22;
        reasonsVi.push(`Cùng khu vực ${aProv} — tiện gặp trực tiếp`);
        reasonsEn.push(`Same city (${aProv}) — easy local meetup`);
      } else if (sameRegion) {
        score += 14;
        reasonsVi.push('Cùng vùng miền khí hậu');
        reasonsEn.push('Same climate region');
      } else if (canPostal) {
        score += 12;
        reasonsVi.push('Cả hai đều hỗ trợ gửi bưu điện');
        reasonsEn.push('Both support postal shipping');
      }

      if (a.quarantine_pledge && b.quarantine_pledge) {
        score += 5;
      }

      if (score >= 45) {
        seenPairs.add(pairKey);
        results.push({
          id: `match-${pairKey}`,
          primaryOffer: primary,
          counterpartOffer: counterpart,
          score: Math.min(99, score),
          matchType,
          reasonsVi,
          reasonsEn,
        });
      }
    }
  }

  return results.sort((x, y) => y.score - x.score).slice(0, 24);
}

export function calculatePackingPlan(
  itemFormat: SwapItemFormat,
  distance: 'local' | 'interprovince',
  quantity = 1
): PackingPlanResult {
  const safeQty = Math.max(1, Math.min(50, Math.round(quantity || 1)));

  switch (itemFormat) {
    case 'seed':
      return {
        itemFormat,
        distance,
        survivalScore: distance === 'local' ? 99 : 97,
        transitWindowVi: distance === 'local' ? 'Giao nhận trong ngày' : '3 – 7 ngày (Bưu điện tiêu chuẩn)',
        transitWindowEn: distance === 'local' ? 'Same-day handoff' : '3–7 days (Standard post)',
        materialsVi: [
          `${safeQty} túi zip hoặc phong bì giấy thấm ẩm (chống bí hơi)`,
          '1 gói hút ẩm thực phẩm nhỏ (nếu gửi liên tỉnh mùa mưa)',
          'Nhãn ghi rõ tên giống, ngày thu hái và tỷ lệ nảy mầm dự kiến',
          'Bìa cứng kẹp phẳng chống gãy dập hạt',
        ],
        materialsEn: [
          `${safeQty} small paper seed envelopes or breathable zip pouches`,
          '1 food-grade desiccant sachet (for humid inter-province shipping)',
          'Label with variety name, harvest date, and expected germination rate',
          'Rigid cardboard backing to prevent seed crushing',
        ],
        stepsVi: [
          'Phơi hạt trong bóng râm 2–3 ngày cho khô hoàn toàn trước khi đóng gói để tránh mốc trắng.',
          'Chia đều vào phong bì giấy, ghi chú tên cây & hướng dẫn ngâm ủ (nhiệt độ nước ấm 2 sôi 3 lạnh nếu vỏ cứng).',
          'Kẹp giữa 2 tấm bìa carton mỏng trước khi cho vào phong bì gửi.',
        ],
        stepsEn: [
          'Shade-dry seeds thoroughly for 2–3 days before sealing to avoid mold.',
          'Pack into labeled paper envelopes with germination soaking tips.',
          'Sandwich between two thin cardboard sheets inside the outer mailer.',
        ],
        warningVi: 'Không đựng hạt tươi còn ẩm trong túi nilon kín khí quá 48 giờ.',
        warningEn: 'Never seal moist freshly harvested seeds in airtight plastic for over 48 hours.',
      };

    case 'bulb':
      return {
        itemFormat,
        distance,
        survivalScore: distance === 'local' ? 97 : 93,
        transitWindowVi: distance === 'local' ? 'Trong ngày' : '2 – 4 ngày (Chuyển phát nhanh)',
        transitWindowEn: distance === 'local' ? 'Same day' : '2–4 days (Express post)',
        materialsVi: [
          'Giấy báo khô hoặc rêu khô thoáng khí (không tưới ướt sũng)',
          `Hộp carton đục lỗ thoáng khí cỡ vừa cho ${safeQty} củ/rễ`,
          'Bột quế hoặc vôi nông nghiệp chấm nhẹ vết cắt cũ cho khô mặt',
        ],
        materialsEn: [
          'Dry newspaper or lightly dry sphagnum moss (never soggy)',
          `Ventilated cardboard box sized for ${safeQty} bulbs/rhizomes`,
          'Cinnamon powder or agricultural lime to seal cut surfaces',
        ],
        stepsVi: [
          'Rũ sạch đất ướt bám quanh củ, cắt bỏ rễ thối nhũn và để se mặt cắt 12–24 giờ.',
          'Quấn từng củ bằng giấy báo khô để hút ẩm dư và tránh va đập.',
          'Xếp gọn vào hộp carton có đục lỗ kim hai bên hông.',
        ],
        stepsEn: [
          'Brush off wet soil, trim any soft roots, and cure cut ends for 12–24 hours.',
          'Wrap each bulb individually in dry newspaper to absorb excess moisture.',
          'Pack snugly in a perforated cardboard box.',
        ],
        warningVi: 'Tránh gửi củ mới đào còn ướt đất vì nhiệt độ thùng hàng kín dễ gây thối nhũn.',
        warningEn: 'Avoid shipping freshly dug wet bulbs in sealed boxes as heat triggers rot.',
      };

    case 'seedling':
      return {
        itemFormat,
        distance,
        survivalScore: distance === 'local' ? 96 : 86,
        transitWindowVi: distance === 'local' ? 'Trong 4 – 12 giờ' : 'Tối đa 2 – 3 ngày (Hỏa tốc / Nhanh)',
        transitWindowEn: distance === 'local' ? 'Within 4–12 hours' : 'Max 2–3 days (Express only)',
        materialsVi: [
          `Bầu ươm giữ ẩm vừa đủ (ẩm 60%, không sũng nước) cho ${safeQty} cây`,
          'Màng bọc thực phẩm hoặc túi nilon buộc kín cổ bầu (chừa phần tán lá thở)',
          'Ống giấy carton cuộn tròn hoặc chai nhựa cắt dọc bảo vệ thân non',
        ],
        materialsEn: [
          `Moderately moist (60%) root balls for ${safeQty} seedlings`,
          'Plastic wrap tied tightly around the pot rim only (leaves exposed)',
          'Rolled cardboard sleeve or cut plastic bottle to shield stems',
        ],
        stepsVi: [
          'Ngừng tưới trước khi gửi 12 giờ để bầu đất nhẹ và không bị nhão khi vận chuyển.',
          'Quấn cố định miệng bầu để đất không đổ ra lá, giữ nguyên bầu rễ.',
          'Cuộn bìa cứng bao quanh thân lá, dán băng keo cố định đáy bầu vào thành hộp carton.',
        ],
        stepsEn: [
          'Skip watering 12 hours before shipping so soil stays light and cohesive.',
          'Wrap and tie the pot rim so substrate cannot spill onto foliage.',
          'Shield foliage with a cardboard cylinder and tape the pot base to the box.',
        ],
        warningVi: 'Với cây con bầu đất gửi xa, nên gửi đầu tuần (Thứ 2–Thứ 3) để tránh kẹt kho bưu cục cuối tuần.',
        warningEn: 'Ship potted seedlings early in the week (Mon–Tue) to avoid weekend warehouse delays.',
      };

    case 'potted':
      return {
        itemFormat,
        distance,
        survivalScore: distance === 'local' ? 98 : 78,
        transitWindowVi: distance === 'local' ? 'Gặp trực tiếp / Giao nội thành' : '1 – 2 ngày (Khuyến nghị ưu tiên giao trực tiếp)',
        transitWindowEn: distance === 'local' ? 'Local meetup / Same-city courier' : '1–2 days (Local handoff strongly preferred)',
        materialsVi: [
          'Khay đỡ hoặc thùng carton dày gia cố góc cho chậu nặng',
          'Giấy báo vo tròn chèn kín khoảng trống quanh chậu',
          'Dây rút hoặc băng keo cố định mặt chậu chống tung đất',
        ],
        materialsEn: [
          'Reinforced heavy-duty carton or carrier tray',
          'Crumpled paper void-fill around the pot',
          'Cross-taped cardboard collar locking the soil surface',
        ],
        stepsVi: [
          'Tỉa gọn cành vượt yếu hoặc hoa tàn trước khi di chuyển.',
          'Đặt miếng bìa chữ X lên mặt chậu ôm quanh gốc, dán băng keo giữ chặt đất.',
          'Ghi rõ chiều mũi tên "CÂY XANH - ĐỂ THẲNG ĐỨNG" ngoài thùng.',
        ],
        stepsEn: [
          'Trim fragile leggy shoots or spent blooms before transport.',
          'Fit a split cardboard collar over the soil surface and tape down securely.',
          'Label box clearly with "LIVE PLANT - THIS SIDE UP".',
        ],
        warningVi: 'Cây trồng chậu nặng gửi bưu điện liên tỉnh dễ gãy cành và cước cao; ưu tiên giao lưu cùng thành phố.',
        warningEn: 'Heavy potted plants face high breakage and shipping cost over long distances; local meetup is recommended.',
      };

    case 'cutting':
    default:
      return {
        itemFormat: 'cutting',
        distance,
        survivalScore: distance === 'local' ? 97 : 91,
        transitWindowVi: distance === 'local' ? 'Trong ngày' : '2 – 4 ngày (Chuyển phát nhanh)',
        transitWindowEn: distance === 'local' ? 'Same day' : '2–4 days (Express post)',
        materialsVi: [
          'Khăn giấy ướt vắt ráo hoặc bông gòn ẩm bọc gốc cành giâm',
          'Túi zip nhỏ bó riêng phần gốc (giữ ẩm gốc, phần ngọn lá để thoáng)',
          `Hộp carton nhỏ cứng cáp cho ${safeQty} suất cành`,
        ],
        materialsEn: [
          'Damp (wrung-out) paper towel or cotton pads for basal stem ends',
          'Small zip bag securing only the moist base (keep upper leaves airy)',
          `Crush-proof small cardboard box for ${safeQty} bundle(s)`,
        ],
        stepsVi: [
          'Cắt cành vào sáng sớm khi cây no nước, tỉa bớt 50% diện tích lá để giảm thoát hơi nước.',
          'Quấn khăn giấy ẩm vắt ráo vào 3–4cm gốc cành, bọc túi nilon nhỏ buộc kín phần gốc.',
          'Bọc ngoài toàn bộ bó cành bằng 1 lớp giấy báo khô rồi đặt vào hộp carton cứng.',
        ],
        stepsEn: [
          'Harvest cuttings early morning; trim 50% of lower leaves to curb transpiration.',
          'Wrap 3–4cm of stem bases in wrung-out damp towel and seal only the base in plastic.',
          'Roll the bundle in dry newspaper and place inside a rigid box.',
        ],
        warningVi: 'Tuyệt đối không xịt nước trực tiếp vào túi chứa lá khi gửi bưu điện vì dễ gây thối nhũn lá do hấp hơi.',
        warningEn: 'Do not mist inside sealed foliage bags for shipping as trapped condensation causes bacterial leaf rot.',
      };
  }
}
