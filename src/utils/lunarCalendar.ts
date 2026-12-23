/**
 * Âm lịch Việt Nam, tiết khí và pha trăng, tính theo múi giờ GMT+7.
 * Thuật toán âm lịch theo Hồ Ngọc Đức (https://www.informatik.uni-leipzig.de/~duc/amlich/).
 */
const TZ = 7;
const DEG = Math.PI / 180;

export interface LunarDate {
  day: number;
  month: number;
  year: number;
  leap: boolean;
}

/** Số ngày Julius của một ngày dương lịch (lịch Gregory) */
export function toJulianDay(day: number, month: number, year: number): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}

/** Ngày địa phương (0 giờ) ứng với số ngày Julius */
export function fromJulianDay(jd: number): Date {
  const a = jd + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor((b * 146097) / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  return new Date(b * 100 + d - 4800 + Math.floor(m / 10), m + 3 - 12 * Math.floor(m / 10) - 1, e - Math.floor((153 * m + 2) / 5) + 1);
}

export function dateToJulianDay(date: Date): number {
  return toJulianDay(date.getDate(), date.getMonth() + 1, date.getFullYear());
}

/** Thời điểm sóc (trăng non) thứ k tính từ 1/1/1900, theo ngày Julius UTC */
function newMoon(k: number): number {
  const T = k / 1236.85;
  const T2 = T * T;
  const T3 = T2 * T;
  let jd = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  jd += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * DEG);
  const M = (359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3) * DEG;
  const Mpr = (306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3) * DEG;
  const F = (21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3) * DEG;
  let C = (0.1734 - 0.000393 * T) * Math.sin(M) + 0.0021 * Math.sin(2 * M);
  C += -0.4068 * Math.sin(Mpr) + 0.0161 * Math.sin(2 * Mpr) - 0.0004 * Math.sin(3 * Mpr);
  C += 0.0104 * Math.sin(2 * F) - 0.0051 * Math.sin(M + Mpr) - 0.0074 * Math.sin(M - Mpr);
  C += 0.0004 * Math.sin(2 * F + M) - 0.0004 * Math.sin(2 * F - M) - 0.0006 * Math.sin(2 * F + Mpr);
  C += 0.001 * Math.sin(2 * F - Mpr) + 0.0005 * Math.sin(2 * Mpr + M);
  const dT =
    T < -11
      ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
      : -0.000278 + 0.000265 * T + 0.000262 * T2;
  return jd + C - dT;
}

const newMoonDay = (k: number) => Math.floor(newMoon(k) + 0.5 + TZ / 24);

/** Kinh độ Mặt Trời (độ, 0 đến 360) tại đầu ngày Julius theo giờ Việt Nam */
export function sunLongitude(jdn: number): number {
  const T = (jdn - 0.5 - TZ / 24 - 2451545) / 36525;
  const T2 = T * T;
  const M = (357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2) * DEG;
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  const DL =
    (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(M) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * M) +
    0.00029 * Math.sin(3 * M);
  const apparent = L0 + DL - 0.00569 - 0.00478 * Math.sin((125.04 - 1934.136 * T) * DEG);
  return ((apparent % 360) + 360) % 360;
}

const sunSector = (jdn: number) => Math.floor(sunLongitude(jdn) / 30);

/** Ngày bắt đầu tháng 11 âm lịch (tháng chứa Đông chí) */
function lunarMonth11(year: number): number {
  const k = Math.floor((toJulianDay(31, 12, year) - 2415021) / 29.530588853);
  const nm = newMoonDay(k);
  return sunSector(nm) >= 9 ? newMoonDay(k - 1) : nm;
}

function leapMonthOffset(a11: number): number {
  const k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let i = 1;
  let arc = sunSector(newMoonDay(k + i));
  let last: number;
  do {
    last = arc;
    i += 1;
    arc = sunSector(newMoonDay(k + i));
  } while (arc !== last && i < 14);
  return i - 1;
}

export function solarToLunar(date: Date): LunarDate {
  const jd = dateToJulianDay(date);
  const year = date.getFullYear();
  const k = Math.floor((jd - 2415021.076998695) / 29.530588853);
  let monthStart = newMoonDay(k + 1);
  if (monthStart > jd) monthStart = newMoonDay(k);
  let a11 = lunarMonth11(year);
  let b11 = a11;
  let lunarYear: number;
  if (a11 >= monthStart) {
    lunarYear = year;
    a11 = lunarMonth11(year - 1);
  } else {
    lunarYear = year + 1;
    b11 = lunarMonth11(year + 1);
  }
  const diff = Math.floor((monthStart - a11) / 29);
  let leap = false;
  let month = diff + 11;
  if (b11 - a11 > 365) {
    const leapOffset = leapMonthOffset(a11);
    if (diff >= leapOffset) {
      month = diff + 10;
      leap = diff === leapOffset;
    }
  }
  if (month > 12) month -= 12;
  if (month >= 11 && diff < 4) lunarYear -= 1;
  return { day: jd - monthStart + 1, month, year: lunarYear, leap };
}

/** Mùng 1 Tết của một năm dương lịch */
export function tetDate(year: number): Date {
  // Tết luôn rơi vào khoảng 20/1 đến 21/2
  for (let jd = toJulianDay(20, 1, year); jd <= toJulianDay(22, 2, year); jd++) {
    const d = fromJulianDay(jd);
    const lunar = solarToLunar(d);
    if (lunar.day === 1 && lunar.month === 1 && !lunar.leap) return d;
  }
  throw new Error(`Không tìm thấy ngày Tết ${year}`);
}

/** Tết sắp tới, tính cả hôm nay nếu đúng mùng 1 */
export function nextTet(from: Date): Date {
  const thisYear = tetDate(from.getFullYear());
  return dateToJulianDay(thisYear) >= dateToJulianDay(from) ? thisYear : tetDate(from.getFullYear() + 1);
}

/** Chỉ số tiết khí 0 đến 23, bắt đầu từ Xuân phân (kinh độ 0) */
export const solarTermIndex = (date: Date): number => Math.floor(sunLongitude(dateToJulianDay(date) + 1) / 15) % 24;

export interface SolarTermDate {
  index: number;
  date: Date;
}

/** Các tiết khí bắt đầu trong một tháng dương lịch */
export function solarTermsInMonth(year: number, month: number): SolarTermDate[] {
  const out: SolarTermDate[] = [];
  const days = new Date(year, month, 0).getDate();
  let prev = solarTermIndex(new Date(year, month - 1, 0));
  for (let d = 1; d <= days; d++) {
    const date = new Date(year, month - 1, d);
    const index = solarTermIndex(date);
    if (index !== prev) out.push({ index, date });
    prev = index;
  }
  return out;
}

/** Tiết khí đang diễn ra và tiết khí kế tiếp */
export function currentSolarTerm(date: Date): { index: number; next: SolarTermDate; daysToNext: number } {
  const index = solarTermIndex(date);
  const jd = dateToJulianDay(date);
  for (let i = 1; i <= 17; i++) {
    const d = fromJulianDay(jd + i);
    const nextIndex = solarTermIndex(d);
    if (nextIndex !== index) return { index, next: { index: nextIndex, date: d }, daysToNext: i };
  }
  throw new Error('Không xác định được tiết khí kế tiếp');
}
