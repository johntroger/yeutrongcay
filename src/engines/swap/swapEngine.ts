import type { Plant, PlantCategory, SwapOffer } from '../../types/index.ts';
import type {
  SwapFilterState,
  SwapItemFormat,
  SwapMatchResult,
  SwapPlantCategory,
} from '../../features/swap/types.ts';
import { PROVINCES, type Province } from '../../data/provinces.ts';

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

// Tâm tỉnh, thành phố và một số quận, huyện (tên cũ và mới). Dự báo thời tiết của trang Vườn cũng dùng bảng này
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

const words = (s: string): string => ` ${normalizeVietnamese(s).replace(/[^a-z0-9]+/g, ' ').trim()} `;

const CITY_KEYS = new Set(['ho chi minh', 'tp.hcm', 'tphcm', 'sai gon', 'hanoi', 'ha noi', 'da nang', 'hue', 'can tho', 'hai phong']);

// Khóa dài nhất trước để quận, huyện cụ thể khớp trước tên thành phố chung
const PLACE_KEYS = Object.keys(VIETNAM_H8_COORDINATES)
  .sort((a, b) => b.length - a.length)
  .map((key) => ({ key, text: words(key), wholeCity: CITY_KEYS.has(key), province: provinceOfOld(VIETNAM_H8_COORDINATES[key].labelEn) }));

function provinceOfOld(labelEn: string): Province | undefined {
  return PROVINCES.find((p) => p.old.includes(labelEn));
}

/** Tỉnh, thành phố ghi ở đầu địa điểm ("Lâm Đồng - Đà Lạt"), theo tên mới */
function leadingProvince(location: string): Province | undefined {
  const head = words(location.split(/\s-\s|,/)[0]);
  return PROVINCES.find((p) => head === words(p.vi) || head === words(p.en));
}

export interface SwapPlace {
  lat: number;
  lng: number;
  /** null khi không nhận ra tỉnh nào, khi đó tọa độ là tâm của miền */
  province: Province | null;
}

const REGION_CENTER = { north: [21.0285, 105.8542], central: [16.0544, 108.2022], south: [10.7769, 106.7009] } as const;

/**
 * Tâm quận, huyện hoặc tỉnh ứng với địa điểm người đăng ghi. Không bao giờ là vị trí nhà riêng:
 * trang không hỏi và không lưu địa chỉ hay GPS.
 */
export function resolveSwapPlace(location: string, region: 'north' | 'central' | 'south'): SwapPlace {
  const text = words(location || '');
  const lead = leadingProvince(location || '');
  const found = PLACE_KEYS.filter((k) => text.includes(k.text) && (!lead || k.province === lead));
  // "Gò Vấp, TP. Hồ Chí Minh": lấy quận, không lấy tâm thành phố
  const hit = found.find((k) => !k.wholeCity && k.province === found[0].province) || found[0] || (lead && PLACE_KEYS.find((k) => k.province === lead));
  if (hit) {
    const { lat, lng } = VIETNAM_H8_COORDINATES[hit.key];
    return { lat, lng, province: hit.province || null };
  }
  const [lat, lng] = REGION_CENTER[region] || REGION_CENTER.north;
  return { lat, lng, province: null };
}

export const offerProvince = (offer: SwapOffer): Province | null => resolveSwapPlace(offer.location_name, offer.region_zone).province;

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
      // So theo đầu từ, để "oi" không khớp với "toi", "voi"
      const words = `${nameNorm} ${sciNorm} ${aliasesNorm.join(' ')}`.split(/[^a-z0-9]+/);
      const matchedTokens = tokens.filter((t) => words.some((w) => w.startsWith(t)));
      if (matchedTokens.length > 0) {
        score += Math.round((matchedTokens.length / tokens.length) * 40);
      }
    }

    if (score >= 27) {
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

export const isOpenOffer = (o: SwapOffer): boolean => o.fulfillment_status !== 'fulfilled' && (o.quantity_available ?? 1) > 0;

export function filterAndSortSwapOffers(
  offers: SwapOffer[],
  filters: SwapFilterState
): SwapOffer[] {
  const qNorm = normalizeVietnamese(filters.searchQuery || '');

  const filtered = offers.filter((offer) => {
    if (filters.region !== 'all' && offer.region_zone !== filters.region) return false;

    if (filters.province && filters.province !== 'all') {
      if (offerProvince(offer)?.en !== filters.province) return false;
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

    if (filters.onlyAvailable && !isOpenOffer(offer)) return false;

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
    const closed = Number(!isOpenOffer(a)) - Number(!isOpenOffer(b));
    if (closed !== 0) return closed;

    if (filters.sortBy === 'most_available') {
      return (b.quantity_available ?? 1) - (a.quantity_available ?? 1);
    }
    if (filters.sortBy === 'most_interested') {
      return (b.interest_count ?? 0) - (a.interest_count ?? 0);
    }
    return 0;
  });
}

const STOPWORDS = new Set(
  'cay canh giam chiet hat giong con cu bau dat chau tuoi khoe re da ra hoa boi ban nha vuon tim can xin muon doi lay tang seeking plant seed seeds cutting cuttings rooted pot potted seedling seedlings the a an of'.split(' ')
);

/** Tách "Cành giâm Húng Chanh & Lá Cẩm Tím" thành ["hung chanh", "la cam tim"] */
function plantPhrases(text: string | undefined): string[] {
  return normalizeVietnamese(text || '')
    .split(/[,;/&()+\n]|\s-\s|\b(?:va|hoac|hay|or|and)\b/)
    .map((x) => x.split(/[^a-z0-9]+/).filter((t) => t && !STOPWORDS.has(t)).join(' '))
    .filter((x) => x.length >= 2);
}

/**
 * Hai tên chỉ cùng một cây khi tên ngắn là phần đầu của tên dài: "ổi" khớp "ổi lê Đài Loan",
 * còn "chanh" không khớp "húng chanh".
 */
function samePlant(a: string | undefined, b: string | undefined): boolean {
  const bs = plantPhrases(b);
  return plantPhrases(a).some((x) => bs.some((y) => `${y} `.startsWith(`${x} `) || `${x} `.startsWith(`${y} `)));
}

const givesTo = (giver: SwapOffer, seeker: SwapOffer): boolean =>
  (Boolean(seeker.linked_plant_slug) && seeker.linked_plant_slug === giver.linked_plant_slug) || samePlant(seeker.plant_name, giver.plant_name);

const REASONS = {
  species: { vi: 'Đúng loài cây đang tìm', en: 'The plant being looked for', zh: '正是所求的植物' },
  twoWay: { vi: 'Mỗi bên có cây bên kia muốn', en: 'Each side has what the other wants', zh: '双方都有对方想要的植物' },
  oneWay: { vi: 'Một bên có cây bên kia muốn', en: 'One side has what the other wants', zh: '一方有另一方想要的植物' },
  near: { vi: 'Cùng tỉnh, thành phố', en: 'Same province or city', zh: '同省市' },
  post: { vi: 'Cả hai nhận gửi bưu điện', en: 'Both accept postal delivery', zh: '双方都接受邮寄' },
};

function placeReason(a: SwapOffer, b: SwapOffer): SwapMatchResult['reasons'] {
  const pa = offerProvince(a);
  if (pa && pa === offerProvince(b)) return [REASONS.near];
  return a.delivery_method !== 'meetup' && b.delivery_method !== 'meetup' ? [REASONS.post] : [];
}

/** Những tin đang mở có thể ghép với một tin, khớp nhất đứng trước */
export function matchesForOffer(offer: SwapOffer, offers: SwapOffer[]): SwapMatchResult[] {
  const out: SwapMatchResult[] = [];
  for (const other of offers) {
    if (other.id === offer.id || !isOpenOffer(other)) continue;
    if (offer.user_id && offer.user_id === other.user_id) continue;
    let reason: SwapMatchResult['reasons'][number] | null = null;
    let score = 0;
    const seeks = [offer, other].filter((o) => o.offer_type === 'seek');
    if (seeks.length === 1) {
      const giver = seeks[0] === offer ? other : offer;
      if (givesTo(giver, seeks[0])) [reason, score] = [REASONS.species, 3];
    } else if (seeks.length === 0) {
      const gets = samePlant(offer.wanted_in_return, other.plant_name);
      const gives = samePlant(other.wanted_in_return, offer.plant_name);
      if (gets && gives) [reason, score] = [REASONS.twoWay, 4];
      else if (gets || gives) [reason, score] = [REASONS.oneWay, 2];
    }
    if (!reason) continue;
    const place = placeReason(offer, other);
    if (place.includes(REASONS.near)) score += 1;
    out.push({ id: [offer.id, other.id].sort().join('::'), offer, other, score, reasons: [reason, ...place] });
  }
  return out.sort((x, y) => y.score - x.score);
}

/** Mọi cặp tin ghép được với nhau, mỗi cặp một lần. Tin cần tìm (nếu có) đứng ở vế `offer` */
export function computeSwapMatches(offers: SwapOffer[]): SwapMatchResult[] {
  const seen = new Map<string, SwapMatchResult>();
  for (const offer of offers.filter(isOpenOffer).sort((a, b) => Number(b.offer_type === 'seek') - Number(a.offer_type === 'seek'))) {
    for (const m of matchesForOffer(offer, offers)) if (!seen.has(m.id)) seen.set(m.id, m);
  }
  return [...seen.values()].sort((x, y) => y.score - x.score).slice(0, 24);
}

/** Tin tặng hoặc đổi có đúng cây trong danh sách "đang tìm" lưu trên máy người dùng */
export const offersForWish = (wish: string, offers: SwapOffer[]): SwapOffer[] =>
  offers.filter((o) => o.offer_type !== 'seek' && isOpenOffer(o) && samePlant(wish, o.plant_name));
