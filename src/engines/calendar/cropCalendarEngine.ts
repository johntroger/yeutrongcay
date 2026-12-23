import { CROPS, type Crop, type CropGroup } from '../../data/cropCalendar.ts';
import type { RegionKey } from '../../data/seasonalCalendar.ts';
import { dateToJulianDay } from '../../utils/lunarCalendar.ts';

export const REGIONS: RegionKey[] = ['north', 'central', 'south'];
export const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

/** 2 = thời điểm chính, 1 = gieo được, 0 = nên tránh */
export type SowLevel = 0 | 1 | 2;

export const sowLevel = (crop: Crop, region: RegionKey, month: number): SowLevel =>
  Number(crop.sow[region][month - 1]) as SowLevel;

export interface MonthPlan {
  best: Crop[];
  possible: Crop[];
  /** Tháng sau không còn là thời điểm chính */
  lastCall: Set<string>;
}

export function monthPlan(region: RegionKey, month: number, group: CropGroup | 'all' = 'all'): MonthPlan {
  const inGroup = CROPS.filter((c) => group === 'all' || c.group === group);
  const best = inGroup.filter((c) => sowLevel(c, region, month) === 2);
  const following = (month % 12) + 1;
  return {
    best,
    possible: inGroup.filter((c) => sowLevel(c, region, month) === 1),
    lastCall: new Set(best.filter((c) => sowLevel(c, region, following) < 2).map((c) => c.id)),
  };
}

/** Các tháng có thể thu lứa đầu nếu gieo giữa tháng ở thời điểm chính */
export function harvestMonths(crop: Crop, region: RegionKey): Set<number> {
  const out = new Set<number>();
  for (const m of MONTHS) {
    if (sowLevel(crop, region, m) !== 2) continue;
    const mid = (crop.days[0] + crop.days[1]) / 2;
    out.add(((m - 1 + Math.floor((15 + mid) / 30.4)) % 12) + 1);
  }
  return out;
}

/** Tháng gần nhất kể từ `month` mà cây vào thời điểm chính. null nếu miền này không có */
export function nextBestMonth(crop: Crop, region: RegionKey, month: number): number | null {
  for (let i = 0; i < 12; i++) {
    const m = ((month - 1 + i) % 12) + 1;
    if (sowLevel(crop, region, m) === 2) return m;
  }
  return null;
}

export const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
export const daysBetween = (from: Date, to: Date) => dateToJulianDay(to) - dateToJulianDay(from);

export type TargetStatus = 'later' | 'now' | 'tight' | 'late';

export interface TargetPlan {
  crop: Crop;
  /** Gieo trong khoảng này thì thu đúng dịp */
  sowFrom: Date;
  sowUntil: Date;
  status: TargetStatus;
  daysLeft: number;
}

const HARVEST_SPREAD_DAYS = 14;

/** Khung gieo để thu đúng ngày đích, tính theo số ngày dài nhất cho chắc */
export function sowWindowForTarget(crop: Crop, target: Date): { from: Date; until: Date; fastest: Date } {
  const until = addDays(target, -crop.days[1]);
  return { from: addDays(until, -HARVEST_SPREAD_DAYS), until, fastest: addDays(target, -crop.days[0]) };
}

export type CropStepKey = 'sow' | 'thin' | 'transplant' | 'rooted' | 'sprout' | 'feed' | 'harvest';
export interface CropStep {
  key: CropStepKey;
  from: Date;
  to: Date;
}

/** Mốc chăm sóc ước lượng theo cách bắt đầu, không thay cho hướng dẫn riêng của giống */
export function cropSteps(crop: Crop, sowDate: Date): CropStep[] {
  const early: Record<Crop['start'], [CropStepKey, number, number]> = {
    direct: ['thin', 10, 14],
    nursery: ['transplant', 20, 25],
    cutting: ['rooted', 10, 14],
    bulb: ['sprout', 7, 14],
  };
  const [key, a, b] = early[crop.start];
  const at = (n: number) => addDays(sowDate, n);
  return [
    { key: 'sow', from: sowDate, to: sowDate },
    { key, from: at(a), to: at(b) },
    { key: 'feed', from: at(b + 7), to: at(b + 7) },
    { key: 'harvest', from: at(crop.days[0]), to: at(crop.days[1]) },
  ];
}

/**
 * Tính ngược khung gieo để thu đúng một ngày đích (ví dụ mùng 1 Tết).
 * "tight" nghĩa là chỉ kịp nếu cây lớn nhanh nhất trong khoảng công bố.
 */
export function planForTarget(region: RegionKey, target: Date, today: Date): TargetPlan[] {
  const order: Record<TargetStatus, number> = { now: 0, tight: 1, later: 2, late: 3 };
  return CROPS.flatMap((crop): TargetPlan[] => {
    const { from: sowFrom, until: sowUntil, fastest } = sowWindowForTarget(crop, target);
    const daysLeft = daysBetween(today, sowUntil);
    const status: TargetStatus =
      daysBetween(today, sowFrom) > 0 ? 'later' : daysLeft >= 0 ? 'now' : daysBetween(today, fastest) >= 0 ? 'tight' : 'late';
    // Cây kịp ngày nhưng không hợp mùa thì không gợi ý
    const sowDate = status === 'now' || status === 'tight' ? today : sowUntil;
    if (sowLevel(crop, region, sowDate.getMonth() + 1) === 0) return [];
    return [{ crop, sowFrom, sowUntil, status, daysLeft }];
  }).sort((a, b) => order[a.status] - order[b.status] || a.daysLeft - b.daysLeft);
}

/** Lần tới một tháng xuất hiện, tính cả tháng này */
export const yearForMonth = (month: number, today: Date) =>
  month >= today.getMonth() + 1 ? today.getFullYear() : today.getFullYear() + 1;

export interface CalendarEvent {
  uid: string;
  date: Date;
  title: string;
  description: string;
}

const icsDate = (d: Date) =>
  `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;

const icsText = (v: string) => v.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

/** RFC 5545: mỗi dòng tối đa 75 byte, dòng nối bắt đầu bằng dấu cách */
function foldLine(line: string): string {
  const encoder = new TextEncoder();
  const out: string[] = [];
  let current = '';
  let size = 0;
  for (const ch of line) {
    const bytes = encoder.encode(ch).length;
    if (size + bytes > 74) {
      out.push(current);
      current = ' ';
      size = 1;
    }
    current += ch;
    size += bytes;
  }
  out.push(current);
  return out.join('\r\n');
}

/** Sự kiện cả ngày, không gắn múi giờ, nên hiện đúng ngày trên mọi thiết bị */
export function buildIcs(events: CalendarEvent[], now = new Date()): string {
  const stamp = now.toISOString().replace(/[-:]|\.\d{3}/g, '');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Yeu Trong Cay//Seasonal Calendar//VI',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...events.flatMap((e) => [
      'BEGIN:VEVENT',
      `UID:${e.uid}@yeutrongcay.com`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${icsDate(e.date)}`,
      `DTEND;VALUE=DATE:${icsDate(addDays(e.date, 1))}`,
      `SUMMARY:${icsText(e.title)}`,
      `DESCRIPTION:${icsText(e.description)}`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
    ]),
    'END:VCALENDAR',
  ]
    .map(foldLine)
    .join('\r\n') + '\r\n';
}

export function googleCalendarUrl(event: Omit<CalendarEvent, 'uid'>): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    details: event.description,
    dates: `${icsDate(event.date)}/${icsDate(addDays(event.date, 1))}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
