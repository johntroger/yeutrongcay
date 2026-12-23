/** Đối chiếu tên cây với danh mục loài ngoại lai xâm hại và nhóm lan, sâm được bảo vệ. api/swap.php áp dụng cùng quy tắc */
import { AMBIGUOUS, INVASIVE_PLANTS, INVASIVE_TERMS, type InvasivePlant } from '../../data/invasivePlants.ts';

const clean = (s: string): string => s.toLowerCase().normalize('NFC');
const bare = (s: string): string => clean(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const spaced = (s: string): string => ` ${s.replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;

function hasTerm(text: string, term: string): boolean {
  if (spaced(clean(text)).includes(spaced(term))) return true;
  // Người gõ không dấu: chỉ so bản không dấu khi cả câu không có dấu nào, và chỉ với tên từ hai chữ
  return clean(text) === bare(text) && term.includes(' ') && spaced(clean(text)).includes(spaced(bare(term)));
}

/** certain = false: tên trùng với cách gọi của một loài trong danh mục nhưng cũng dùng cho cây khác */
export function findInvasive(text: string): { plant: InvasivePlant; certain: boolean } | null {
  if (!text.trim()) return null;
  // Tên dài trước để "cỏ lào đỏ" không bị nhận thành "cỏ lào"
  for (const [term, vi] of Object.entries(INVASIVE_TERMS).sort(([a], [b]) => b.length - a.length)) {
    if (hasTerm(text, term)) return { plant: INVASIVE_PLANTS.find((p) => p.vi === vi)!, certain: true };
  }
  for (const plant of INVASIVE_PLANTS) {
    if ([plant.vi, plant.en, ...(plant.also || [])].map(clean).some((n) => AMBIGUOUS.has(n) && hasTerm(text, n))) return { plant, certain: false };
  }
  return null;
}

const PROTECTED = ['lan hài', 'paphiopedilum', 'lan kim tuyến', 'lan gấm', 'anoectochilus', 'sâm ngọc linh', 'panax vietnamensis'];

/** Nhóm cây quý hay bị khai thác từ rừng, cần giấy tờ nguồn gốc */
export const isProtectedName = (text: string): boolean => PROTECTED.some((n) => hasTerm(text, n));
