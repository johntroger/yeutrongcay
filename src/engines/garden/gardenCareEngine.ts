/** Chăm cây thật ngoài đời: việc đến hạn theo ngày địa phương, sổ chăm sóc, thu hoạch và chi phí. Không gọi mạng. */
import type { GardenCareLog, GardenCareLogType, GardenPlant, HarvestUnit } from '../../types/index.ts';
import { CROPS } from '../../data/cropCalendar.ts';
import { addDays, dayKey, daysBetween, toDayKey } from '../../utils/dayKey.ts';
import { normalizeVietnameseText } from './gardenStudioEngine.ts';

export const CARE_LOG_TYPES: GardenCareLogType[] = ['water', 'fertilize', 'prune', 'pest', 'repot', 'harvest', 'expense'];
export const HARVEST_UNITS: HarvestUnit[] = ['kg', 'g', 'piece', 'bunch'];

export type DueType = 'water' | 'fertilize';

export interface CareTask {
  plant: GardenPlant;
  type: DueType;
  dueKey: string;
  overdueDays: number;
  /** Chưa ghi lần nào từ khi trồng, nên số ngày trễ không nói lên điều gì */
  neverLogged: boolean;
}

const FIELDS = {
  water: { last: 'last_watered_at', every: 'watering_interval_days', fallback: 1 },
  fertilize: { last: 'last_fertilized_at', every: 'fertilizing_interval_days', fallback: 14 },
} as const;

export function lastCareKey(plant: GardenPlant, type: DueType): string | null {
  return toDayKey(plant[FIELDS[type].last]) || toDayKey(plant.planted_date);
}

export const careInterval = (plant: GardenPlant, type: DueType): number =>
  Math.max(1, Number(plant[FIELDS[type].every]) || FIELDS[type].fallback);

/** Ngày đến hạn kế tiếp. Cây chưa có ngày nào thì tính là hôm nay */
export function nextDueKey(plant: GardenPlant, type: DueType, today = dayKey()): string {
  const last = lastCareKey(plant, type);
  return last ? addDays(last, careInterval(plant, type)) : today;
}

export type SnoozeMap = Record<string, string>;
export const snoozeKey = (plantId: string, type: DueType): string => `${plantId}:${type}`;

/** Việc đến hạn hôm nay, quá hạn lâu nhất trước, tưới trước bón. Việc đã "để mai" bị ẩn tới hết ngày */
export function dueTasks(plants: GardenPlant[], today = dayKey(), snoozed: SnoozeMap = {}): CareTask[] {
  const tasks: CareTask[] = [];
  for (const plant of plants) {
    for (const type of ['water', 'fertilize'] as const) {
      // Cây ngủ nghỉ vẫn cần ít nước nhưng không bón
      if (type === 'fertilize' && plant.current_status === 'dormant') continue;
      const dueKey = nextDueKey(plant, type, today);
      if (dueKey > today || (snoozed[snoozeKey(plant.id, type)] || '') > today) continue;
      const last = toDayKey(plant[FIELDS[type].last]);
      const neverLogged = !last || last === toDayKey(plant.planted_date);
      tasks.push({ plant, type, dueKey, overdueDays: daysBetween(dueKey, today), neverLogged });
    }
  }
  return tasks.sort(
    (a, b) => (a.type === b.type ? 0 : a.type === 'water' ? -1 : 1) || b.overdueDays - a.overdueDays || a.plant.custom_name.localeCompare(b.plant.custom_name, 'vi')
  );
}

const VITALS = { water: ['moisture_level', 80, 85], fertilize: ['nutrient_level', 75, 80] } as const;

/** Ghi một lần chăm thật lên cây. Ghi bù ngày cũ không được kéo lùi ngày gần nhất */
export function applyCareToPlant(plant: GardenPlant, type: GardenCareLogType, date: string, now = new Date()): GardenPlant {
  if (type !== 'water' && type !== 'fertilize') return plant;
  const field = FIELDS[type].last;
  const current = toDayKey(plant[field]);
  if (current && current > date) return plant;
  const [vital, fallback, floor] = VITALS[type];
  return {
    ...plant,
    [field]: date,
    [vital]: Math.max(plant[vital] ?? fallback, floor),
    last_evaluated_at: now.toISOString(),
  };
}

/** Ngày chăm trước lần ghi này. Ghi lần hai trong ngày thì lấy theo lần đầu, để hoàn tác cả hai vẫn đúng */
export function previousCareDate(plant: GardenPlant, type: GardenCareLogType, date: string, logs: GardenCareLog[]): string | null {
  if (type !== 'water' && type !== 'fertilize') return null;
  const first = logs.find((l) => l.plant_id === plant.id && l.care_type === type && l.date === date);
  return first ? first.prev_date || null : toDayKey(plant[FIELDS[type].last]);
}

/** Hoàn tác: trả cây về ngày chăm gần nhất còn lại, nếu cây vẫn đang mang ngày của lần ghi này */
export function revertCareOnPlant(plant: GardenPlant, log: GardenCareLog, remaining: GardenCareLog[]): GardenPlant {
  if (log.care_type !== 'water' && log.care_type !== 'fertilize') return plant;
  const field = FIELDS[log.care_type].last;
  if (toDayKey(plant[field]) !== log.date) return plant;
  const back = remaining
    .filter((l) => l.plant_id === plant.id && l.care_type === log.care_type)
    .reduce((max, l) => (l.date > max ? l.date : max), log.prev_date || '');
  return { ...plant, [field]: back || undefined };
}

export interface HarvestEstimate {
  fromKey: string;
  toKey: string;
  /** Số ngày còn lại tới mốc sớm nhất; âm là đã qua */
  daysLeft: number;
  progress: number;
}

// "Cải ngọt, cải xanh" và "Khổ qua (mướp đắng)" là nhiều tên của cùng một cây
const CROP_NAMES = CROPS.flatMap((crop) =>
  [...crop.name.vi.split(/[,()]/), ...crop.name.en.split(/[,()]/), crop.name.zh]
    .map((n) => n.normalize('NFC').toLowerCase().trim())
    .filter((n) => n.length > 1)
    .map((name) => ({ crop, name, single: !name.includes(' ') }))
).sort((a, b) => b.name.length - a.name.length);

const CJK = /[\u4e00-\u9fff]/; // Tiếng Trung không có dấu cách giữa các từ

// Cây khác loài nhưng trùng chữ đầu: bầu đất, tỏi lào, tỏi rừng
const NOT_THE_CROP = /(bầu đất|tỏi lào|tỏi rừng|tỏi đá|tỏi độc|ớt cảnh)/;

/** Chỉ ước tính khi nhận ra cây trong lịch gieo trồng; cây lạ hay cây lâu năm trả về null thay vì đoán */
export function estimateHarvest(plant: GardenPlant, today = dayKey()): HarvestEstimate | null {
  const planted = toDayKey(plant.planted_date);
  if (!planted) return null;
  const exact = ` ${plant.custom_name.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ')} `;
  const plain = normalizeVietnameseText(exact);
  const crop =
    (plant.plant_id && CROPS.find((c) => c.plant?.id === plant.plant_id)) ||
    (NOT_THE_CROP.test(exact)
      ? undefined
      : // Tên một chữ phải đúng dấu, nếu không "tôi" thành "tỏi"
        CROP_NAMES.find(({ name, single }) => (CJK.test(name) ? exact.includes(name) : single ? exact.includes(` ${name} `) : ` ${plain} `.includes(` ${normalizeVietnameseText(name)} `)))?.crop);
  if (!crop) return null;
  const fromKey = addDays(planted, crop.days[0]);
  return {
    fromKey,
    toKey: addDays(planted, crop.days[1]),
    daysLeft: daysBetween(today, fromKey),
    progress: Math.min(100, Math.max(0, Math.round((daysBetween(planted, today) / crop.days[0]) * 100))),
  };
}

export interface LedgerSummary {
  harvestKg: number;
  /** Quả và bó không đổi ra kg được nên cộng riêng */
  pieces: number;
  bunches: number;
  harvestValue: number;
  expense: number;
  harvestCount: number;
  careCount: number;
  /** 12 tháng: giá trị thu và chi */
  months: { value: number; expense: number }[];
  byPlant: { name: string; kg: number; pieces: number; bunches: number; value: number }[];
}

const round = (n: number) => Math.round(n * 1000) / 1000;

export function summarizeLedger(logs: GardenCareLog[], year: number): LedgerSummary {
  const out: LedgerSummary = {
    harvestKg: 0, pieces: 0, bunches: 0, harvestValue: 0, expense: 0, harvestCount: 0, careCount: 0,
    months: Array.from({ length: 12 }, () => ({ value: 0, expense: 0 })),
    byPlant: [],
  };
  const plants = new Map<string, LedgerSummary['byPlant'][number]>();
  for (const log of logs) {
    if (!log.date.startsWith(`${year}-`)) continue;
    const month = out.months[Number(log.date.slice(5, 7)) - 1];
    const value = log.value_vnd || 0;
    if (log.care_type === 'expense') {
      out.expense += value;
      if (month) month.expense += value;
      continue;
    }
    if (log.care_type !== 'harvest') {
      out.careCount++;
      continue;
    }
    const amount = log.amount || 0;
    const kg = log.unit === 'kg' ? amount : log.unit === 'g' ? amount / 1000 : 0;
    const pieces = log.unit === 'piece' ? amount : 0;
    const bunches = log.unit === 'bunch' ? amount : 0;
    out.harvestCount++;
    out.harvestKg += kg;
    out.pieces += pieces;
    out.bunches += bunches;
    out.harvestValue += value;
    if (month) month.value += value;
    const row = plants.get(log.plant_name) || { name: log.plant_name, kg: 0, pieces: 0, bunches: 0, value: 0 };
    plants.set(log.plant_name, { ...row, kg: round(row.kg + kg), pieces: row.pieces + pieces, bunches: row.bunches + bunches, value: row.value + value });
  }
  out.harvestKg = round(out.harvestKg);
  out.byPlant = [...plants.values()].sort((a, b) => b.value - a.value || b.kg - a.kg || b.pieces + b.bunches - a.pieces - a.bunches);
  return out;
}

export function sortCareLogs(logs: GardenCareLog[]): GardenCareLog[] {
  return [...logs].sort((a, b) => b.date.localeCompare(a.date) || (b.created_at || '').localeCompare(a.created_at || ''));
}

/** Lọc dữ liệu lạ từ bộ nhớ trình duyệt hoặc tệp sao lưu */
export function cleanCareLogs(input: unknown): GardenCareLog[] {
  if (!Array.isArray(input)) return [];
  return input.filter(
    (l): l is GardenCareLog =>
      Boolean(l) && typeof l === 'object' && typeof l.id === 'string' && typeof l.plant_name === 'string' &&
      CARE_LOG_TYPES.includes(l.care_type) && typeof l.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(l.date)
  );
}

/** Bảng CSV mở được bằng Excel. Ô bắt đầu bằng ký tự công thức được vô hiệu hóa */
export function careLogsToCsv(logs: GardenCareLog[], header: string[], label: (log: GardenCareLog) => { type: string; unit: string }): string {
  const cell = (v: unknown) => {
    const s = String(v ?? '');
    return `"${(typeof v === 'string' && /^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`;
  };
  const rows = sortCareLogs(logs).map((l) => {
    const { type, unit } = label(l);
    return [l.date, type, l.plant_name, l.amount ?? '', unit, l.value_vnd ?? '', l.note || ''].map(cell).join(',');
  });
  return `\uFEFF${[header.map(cell).join(','), ...rows].join('\r\n')}`;
}
