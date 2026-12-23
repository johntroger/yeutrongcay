/** Ghép khu vườn với tỉnh có dự báo, và đổi dự báo thành lời nhắc chăm cây. Không gọi mạng. */
import { VIETNAM_H8_COORDINATES, type H8CoordEntry } from '../swap/swapEngine.ts';
import { tx } from '../../utils/localeUtils.ts';
import { normalizeVietnameseText, type GardenZoneId } from './gardenStudioEngine.ts';

export interface GardenWeatherDay {
  date: string;
  tmin: number;
  tmax: number;
  rain_mm: number;
  symbol: string | null;
}

export interface GardenWeather {
  place: string;
  fetched_at: string;
  days: GardenWeatherDay[];
}

export interface WeatherPlace {
  slug: string;
  region: H8CoordEntry['region'];
  lat: number;
  lng: number;
  labelVi: string;
  labelEn: string;
}

const slugOf = (key: string) => normalizeVietnameseText(key).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const KEYS = Object.keys(VIETNAM_H8_COORDINATES).sort((a, b) => b.length - a.length);

const LABEL_ZH: Record<string, string> = {
  Hanoi: '河内',
  'Ho Chi Minh City': '胡志明市',
  'Da Nang': '岘港',
  Hue: '顺化',
  'Hai Phong': '海防',
  'Can Tho': '芹苴',
};

/** Tâm của mỗi tỉnh: khóa trùng tên tỉnh, không có thì lấy khóa đầu tiên của tỉnh đó */
const CENTERS = new Map<string, string>();
for (const [key, e] of Object.entries(VIETNAM_H8_COORDINATES)) {
  if (!CENTERS.has(e.labelEn) || slugOf(key) === slugOf(e.labelEn)) CENTERS.set(e.labelEn, key);
}
CENTERS.set('Ho Chi Minh City', 'ho chi minh');
CENTERS.set('Hanoi', 'ha noi');

/** Quận huyện gần tâm tỉnh dùng chung dự báo của tỉnh. Nơi ở xa như Sa Pa, Phú Quốc, Bảo Lộc có dự báo riêng */
function placeOf(key: string): WeatherPlace {
  const own = VIETNAM_H8_COORDINATES[key];
  const centerKey = CENTERS.get(own.labelEn) || key;
  const center = VIETNAM_H8_COORDINATES[centerKey];
  const near = Math.abs(own.lat - center.lat) < 0.35 && Math.abs(own.lng - center.lng) < 0.35 && key !== 'sa pa';
  const [slug, e] = near ? [slugOf(centerKey), center] : [slugOf(key), own];
  return { slug, region: e.region, lat: e.lat, lng: e.lng, labelVi: own.labelVi, labelEn: own.labelEn };
}

/** Danh sách gửi sang máy chủ (api/weather_places.json). Kiểm thử đối chiếu hai bên */
export function allWeatherPlaces(): Record<string, [number, number]> {
  const out: Record<string, [number, number]> = {};
  for (const key of [...KEYS].sort()) {
    const p = placeOf(key);
    out[p.slug] = [p.lat, p.lng];
  }
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
}

/** Tìm tỉnh theo ô "Tỉnh / Thành phố" người dùng tự gõ. null khi không nhận ra */
export function findWeatherPlace(city: string | undefined): WeatherPlace | null {
  const q = ` ${normalizeVietnameseText(city || '').replace(/[^a-z0-9.]+/g, ' ')} `;
  const zh = Object.keys(LABEL_ZH).find((en) => (city || '').includes(LABEL_ZH[en]));
  const key = zh ? CENTERS.get(zh) : q.trim() === 'hcm' ? 'ho chi minh' : KEYS.find((k) => q.includes(` ${k} `));
  return key ? placeOf(key) : null;
}

export const placeLabel = (p: Pick<WeatherPlace, 'labelVi' | 'labelEn'>): string =>
  tx({ vi: p.labelVi, en: p.labelEn, zh: LABEL_ZH[p.labelEn] || p.labelEn });

/** Tên tỉnh theo ngôn ngữ trang; địa danh lạ thì giữ nguyên chữ người dùng gõ */
export function cityLabel(city: string | undefined): string {
  const p = findWeatherPlace(city);
  return p ? placeLabel(p) : city || '';
}

export function provinceOptions(): { value: string; label: string }[] {
  const seen = new Map<string, string>();
  for (const e of Object.values(VIETNAM_H8_COORDINATES)) seen.set(e.labelVi, placeLabel(e));
  return [...seen].map(([value, label]) => ({ value, label })).sort((a, b) => a.label.localeCompare(b.label, 'vi'));
}

export type WeatherKind = 'storm' | 'heavy_rain' | 'rain' | 'cloud' | 'sun';

export function weatherKind(d: GardenWeatherDay): WeatherKind {
  if (d.symbol?.includes('thunder')) return 'storm';
  if (d.rain_mm >= 20) return 'heavy_rain';
  if (d.rain_mm >= 1) return 'rain';
  return /^(clearsky|fair)/.test(d.symbol || '') ? 'sun' : 'cloud';
}

/** Ngưỡng do ban biên tập chọn để nhắc sớm, không phải tiêu chuẩn khí tượng */
export const WEATHER_LIMITS = { hot: 35, cold: 13, rain: 5, heavyRain: 30 };

export type WeatherTip = 'rain_check' | 'heavy_rain' | 'hot' | 'cold';

/** Chậu phơi mưa: sân thượng và sân vườn. Ban công có mái thường không nhận đủ nước mưa */
export const isRainExposed = (zone: GardenZoneId): boolean => zone === 'rooftop' || zone === 'courtyard';

export function weatherTips(days: GardenWeatherDay[], zones: GardenZoneId[]): WeatherTip[] {
  const soon = days.slice(0, 2);
  if (!soon.length) return [];
  const rain = Math.max(...soon.map((d) => d.rain_mm));
  const tips: WeatherTip[] = [];
  if (rain >= WEATHER_LIMITS.heavyRain) tips.push('heavy_rain');
  else if (rain >= WEATHER_LIMITS.rain && zones.some(isRainExposed)) tips.push('rain_check');
  if (Math.max(...soon.map((d) => d.tmax)) >= WEATHER_LIMITS.hot) tips.push('hot');
  if (Math.min(...soon.map((d) => d.tmin)) <= WEATHER_LIMITS.cold) tips.push('cold');
  return tips;
}

export function isGardenWeather(v: unknown): v is GardenWeather {
  const w = v as GardenWeather | null;
  return Boolean(
    w && typeof w.place === 'string' && Array.isArray(w.days) && w.days.length > 0 &&
      w.days.every((d) => typeof d?.date === 'string' && [d.tmin, d.tmax, d.rain_mm].every(Number.isFinite))
  );
}
