import type { ClinicHistoryRecord } from '../features/clinic/types.ts';

const HISTORY_STORAGE_KEY = 'ytc_clinic_history_v1';
const UPVOTED_STORAGE_KEY = 'ytc_clinic_upvoted_answers_v1';
const MAX_HISTORY_RECORDS = 25;

export function getClinicHistory(): ClinicHistoryRecord[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as ClinicHistoryRecord[];
  } catch {
    return [];
  }
}

function persistHistory(records: ClinicHistoryRecord[]): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(
      HISTORY_STORAGE_KEY,
      JSON.stringify(records.slice(0, MAX_HISTORY_RECORDS))
    );
  } catch (err) {
    console.warn('Unable to save clinic history to localStorage:', err);
  }
}

export function saveClinicRecord(record: ClinicHistoryRecord): ClinicHistoryRecord[] {
  const existing = getClinicHistory().filter((item) => item.id !== record.id);
  const next = [record, ...existing].slice(0, MAX_HISTORY_RECORDS);
  persistHistory(next);
  return next;
}

export function updateClinicRecord(
  id: string,
  patch: Partial<ClinicHistoryRecord>
): ClinicHistoryRecord[] {
  const next = getClinicHistory().map((item) =>
    item.id === id ? { ...item, ...patch } : item
  );
  persistHistory(next);
  return next;
}

export function deleteClinicRecord(id: string): ClinicHistoryRecord[] {
  const next = getClinicHistory().filter((item) => item.id !== id);
  persistHistory(next);
  return next;
}

/** Đánh dấu một việc. Không tự đổi tình trạng cây, vì làm đủ việc chưa chắc cây đã khỏe */
export function toggleRecordMilestone(id: string, milestoneIndex: number): ClinicHistoryRecord[] {
  const done = getClinicHistory().find((item) => item.id === id)?.completedMilestones ?? [];
  return updateClinicRecord(id, {
    completedMilestones: done.includes(milestoneIndex) ? done.filter((m) => m !== milestoneIndex) : [...done, milestoneIndex].sort((a, b) => a - b),
  });
}

export function getUpvotedAnswerIds(): string[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(UPVOTED_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function markAnswerUpvoted(answerId: string): string[] {
  const current = getUpvotedAnswerIds();
  if (current.includes(answerId)) return current;
  const next = [...current, answerId];
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(UPVOTED_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  }
  return next;
}
