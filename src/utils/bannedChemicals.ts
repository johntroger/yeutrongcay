/** Hoạt chất hóa học không được khuyên dùng trên trang (chuẩn H15), lọc khỏi mọi câu trả lời của AI */
const BANNED_CHEMICAL_TERMS = [
  'paraquat',
  '2,4-d',
  'chlorpyrifos',
  'glyphosate',
  'fipronil',
  'carbofuran',
  'monocrotophos',
  'methamidophos',
  'endosulfan',
  'cypermethrin',
  'imidacloprid',
  'abamectin',
  'carbendazim',
  'mancozeb',
  'chlorothalonil',
];

export function hasBannedChemical(text: string): boolean {
  const lower = text.toLowerCase();
  return BANNED_CHEMICAL_TERMS.some((term) => lower.includes(term));
}
