/** Ngày dạng yyyy-mm-dd theo giờ của người dùng. toISOString() trả ngày UTC nên trước 7 giờ sáng ở Việt Nam vẫn là hôm qua */
export function dayKey(d: Date = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Đọc "2026-12-18", "2026-12-18 08:00:00" hoặc mốc ISO có múi giờ. null khi không phải ngày */
export function toDayKey(value: string | null | undefined): string | null {
  if (!value) return null;
  const m = /^(\d{4}-\d{2}-\d{2})(?:$| )/.exec(value);
  if (m) return Number.isNaN(Date.parse(m[1])) ? null : m[1];
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : dayKey(d);
}

const utc = (key: string) => Date.parse(`${key}T00:00:00Z`);

/** Số ngày lịch từ a đến b */
export const daysBetween = (a: string, b: string): number => Math.round((utc(b) - utc(a)) / 86400000);

export const addDays = (key: string, n: number): string => new Date(utc(key) + n * 86400000).toISOString().slice(0, 10);

/** Đối tượng Date lúc 0 giờ địa phương, để định dạng hiển thị */
export const keyToDate = (key: string): Date => new Date(Number(key.slice(0, 4)), Number(key.slice(5, 7)) - 1, Number(key.slice(8, 10)));
