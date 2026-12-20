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

export function toggleRecordMilestone(
  id: string,
  milestoneIndex: number
): ClinicHistoryRecord[] {
  const next = getClinicHistory().map((item) => {
    if (item.id !== id) return item;
    const exists = item.completedMilestones.includes(milestoneIndex);
    const updatedMilestones = exists
      ? item.completedMilestones.filter((m) => m !== milestoneIndex)
      : [...item.completedMilestones, milestoneIndex].sort((a, b) => a - b);

    const totalMilestones = item.diagnosis.recovery_timeline?.length || 4;
    const nextStatus: ClinicHistoryRecord['status'] =
      updatedMilestones.length >= totalMilestones
        ? 'recovered'
        : updatedMilestones.length > 0
        ? 'monitoring'
        : 'treating';

    return {
      ...item,
      completedMilestones: updatedMilestones,
      status: nextStatus,
    };
  });
  persistHistory(next);
  return next;
}

export function updateRecordStatus(
  id: string,
  status: ClinicHistoryRecord['status']
): ClinicHistoryRecord[] {
  return updateClinicRecord(id, { status });
}

export function formatPrescriptionMarkdown(
  record: Pick<ClinicHistoryRecord, 'plantName' | 'region' | 'diagnosis' | 'createdAt'>,
  lang: 'vi' | 'en' | 'zh'
): string {
  const isEn = lang !== 'vi';
  const { diagnosis } = record;
  const rx = diagnosis.organic_prescription
    .map((step, idx) => `${idx + 1}. ${step}`)
    .join('\n');
  const timeline = (diagnosis.recovery_timeline || [])
    .map((m) => `- ${m.day}: ${m.action}`)
    .join('\n');

  if (isEn) {
    return [
      `YEU TRONG CAY - URBAN PLANT CLINIC PRESCRIPTION`,
      `Date: ${record.createdAt}`,
      `Plant: ${record.plantName || 'Potted Plant'} (${record.region})`,
      `Diagnosis: ${diagnosis.disease_name}${diagnosis.scientific_name ? ` (${diagnosis.scientific_name})` : ''}`,
      `Confidence: ${diagnosis.confidence}% | Severity: ${diagnosis.severity.toUpperCase()}`,
      ``,
      `Primary Cause:`,
      diagnosis.primary_cause,
      ``,
      `H15 Organic Treatment Protocol:`,
      rx,
      timeline ? `\n14-Day Recovery Plan:\n${timeline}` : '',
      diagnosis.safety_note ? `\nSafety & PHI Note: ${diagnosis.safety_note}` : '',
      `\nLong-Term Prevention: ${diagnosis.prevention}`,
    ]
      .filter(Boolean)
      .join('\n');
  }

  return [
    `PHIẾU KHÁM BÁC SĨ CÂY TRỒNG - YEUTRONGECAY.COM`,
    `Ngày khám: ${record.createdAt}`,
    `Cây trồng: ${record.plantName || 'Cây ban công'} (Khu vực: ${record.region})`,
    `Chẩn đoán: ${diagnosis.disease_name}${diagnosis.scientific_name ? ` (${diagnosis.scientific_name})` : ''}`,
    `Độ khớp: ${diagnosis.confidence}% | Mức độ: ${diagnosis.severity === 'high' ? 'Nguy cơ cao' : diagnosis.severity === 'medium' ? 'Trung bình' : 'Nhẹ'}`,
    ``,
    `Nguyên nhân gốc rễ:`,
    diagnosis.primary_cause,
    ``,
    `Phác đồ xử lý hữu cơ chuẩn H15:`,
    rx,
    timeline ? `\nLộ trình theo dõi hồi phục:\n${timeline}` : '',
    diagnosis.safety_note ? `\nLưu ý an toàn & cách ly thu hoạch: ${diagnosis.safety_note}` : '',
    `\nPhòng ngừa lâu dài: ${diagnosis.prevention}`,
  ]
    .filter(Boolean)
    .join('\n');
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
