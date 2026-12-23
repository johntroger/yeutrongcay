import { isGardenWeather, type GardenWeather } from '../engines/garden/gardenWeatherEngine.ts';
import { dayKey } from '../utils/dayKey.ts';

const KEY = 'ytc_garden_weather_v1';
const FRESH_MS = 60 * 60 * 1000;

type Cached = { at: number; weather: GardenWeather };

function readCache(place: string): Cached | null {
  try {
    const c = JSON.parse(localStorage.getItem(KEY) || 'null') as Cached | null;
    return c && isGardenWeather(c.weather) && c.weather.place === place ? c : null;
  } catch {
    return null;
  }
}

const fromToday = (w: GardenWeather): GardenWeather | null => {
  const days = w.days.filter((d) => d.date >= dayKey());
  return days.length ? { ...w, days } : null;
};

/** Dự báo cho tỉnh của vườn. null khi chưa lấy được, trang vẫn chạy bình thường không có thời tiết */
export async function loadGardenWeather(place: string): Promise<GardenWeather | null> {
  const cached = readCache(place);
  if (cached && Date.now() - cached.at < FRESH_MS) return fromToday(cached.weather);
  try {
    const res = await fetch(`/api/garden_weather.php?place=${encodeURIComponent(place)}`, { signal: AbortSignal.timeout(12000) });
    const json: unknown = res.ok ? await res.json() : null;
    if (isGardenWeather(json)) {
      const weather: GardenWeather = { place, fetched_at: json.fetched_at, days: json.days };
      try {
        localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), weather } satisfies Cached));
      } catch {
        // Bộ nhớ trình duyệt đầy: lần sau hỏi lại
      }
      return fromToday(weather);
    }
  } catch {
    // Mất mạng: dùng bản đã lưu nếu chưa quá nửa ngày
  }
  return cached && Date.now() - cached.at < 12 * FRESH_MS ? fromToday(cached.weather) : null;
}
