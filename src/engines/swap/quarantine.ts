/** Sổ cách ly cây mới: tính theo ngày lịch từ ngày nhận cây, hoặc từ ngày cuối cùng thấy sâu bệnh */
import type { QuarantineTrackerEntry } from '../../features/swap/types.ts';
import { addDays, daysBetween } from '../../utils/dayKey.ts';

export const QUARANTINE_DAYS = [14, 21] as const;
export const DEFAULT_QUARANTINE_DAYS = 21;

export interface QuarantineStatus {
  /** Ngày thứ mấy, tính ngày đầu là 1 */
  day: number;
  target: number;
  endDate: string;
  finished: boolean;
  checkedToday: boolean;
  lastCheck: string | null;
  /** Đã quá 3 ngày chưa soi cây */
  overdue: boolean;
}

export function quarantineStatus(entry: QuarantineTrackerEntry, today: string): QuarantineStatus {
  const start = entry.restarted_on || entry.received_date.slice(0, 10);
  const target = entry.target_days || DEFAULT_QUARANTINE_DAYS;
  const day = Math.max(1, daysBetween(start, today) + 1);
  const lastCheck = (entry.checks || []).map((c) => c.date).sort().pop() || null;
  const finished = day > target;
  return {
    day,
    target,
    endDate: addDays(start, target),
    finished,
    checkedToday: lastCheck === today,
    lastCheck,
    overdue: !finished && daysBetween(lastCheck || entry.received_date.slice(0, 10), today) > 3,
  };
}

/** Ghi kết quả soi cây hôm nay. Thấy sâu bệnh thì đếm lại từ đầu */
export function recordCheck(entry: QuarantineTrackerEntry, today: string, clean: boolean): QuarantineTrackerEntry {
  const checks = [...(entry.checks || []).filter((c) => c.date !== today), { date: today, clean }];
  if (!clean) return { ...entry, checks, restarted_on: today };
  // Bấm nhầm "thấy sâu bệnh" rồi sửa lại trong ngày: trả về mốc trước đó
  if (entry.restarted_on === today) {
    const previous = checks.filter((c) => !c.clean).map((c) => c.date).sort().pop();
    return { ...entry, checks, restarted_on: previous };
  }
  return { ...entry, checks };
}
