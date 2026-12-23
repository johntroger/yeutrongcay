/**
 * 28 loài thực vật ngoại lai xâm hại: mục C, Phụ lục VI, Thông tư 47/2026/TT-BNNMT ngày 30/10/2026,
 * có hiệu lực từ 15/12/2026 (thay Thông tư 69/2025/TT-BNNMT).
 * `vi` và `sci` chép theo Phụ lục. `also` là tên gọi khác hay gặp, chỉ dùng để tra cứu và nhắc người đăng tin.
 * api/invasive_plants.json phải khớp với INVASIVE_TERMS: kiểm thử đối chiếu hai bên.
 */
export interface InvasivePlant {
  vi: string;
  sci: string;
  en: string;
  zh: string;
  also?: string[];
}

export const INVASIVE_SOURCE = {
  name: 'Thông tư 47/2026/TT-BNNMT',
  url: 'https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/11/phulucvi.danhmucloaingoailaixamhai.ttlvbttn__30102026163955_signed.pdf',
};

export const INVASIVE_PLANTS: InvasivePlant[] = [
  { vi: 'Bèo tai chuột lớn', sci: 'Salvinia molesta', en: 'Giant salvinia', zh: '人厌槐叶苹' },
  { vi: 'Bèo tây', sci: 'Eichhornia crassipes', en: 'Water hyacinth', zh: '凤眼莲（水葫芦）', also: ['bèo lục bình', 'lục bình', 'bèo Nhật Bản', 'Pontederia crassipes', 'water hyacinth'] },
  { vi: 'Cây chân châu tía', sci: 'Lythrum salicaria', en: 'Purple loosestrife', zh: '千屈菜', also: ['trân châu tía', 'chân châu tía'] },
  { vi: 'Cây cúc bò', sci: 'Sphagneticola trilobata', en: 'Creeping oxeye', zh: '南美蟛蜞菊', also: ['cúc xuyến chi', 'cúc bò', 'cúc bò lan', 'Wedelia trilobata'] },
  { vi: 'Cây cúc leo', sci: 'Mikania micrantha', en: 'Mile-a-minute vine', zh: '薇甘菊', also: ['cúc leo', 'cúc leo gai'] },
  { vi: 'Cây cứt lợn', sci: 'Ageratum conyzoides', en: 'Goatweed', zh: '藿香蓟', also: ['cứt lợn', 'cỏ cứt heo', 'cỏ cứt lợn'] },
  { vi: 'Cây đương Prosopis', sci: 'Prosopis glandulosa', en: 'Honey mesquite', zh: '腺牧豆树' },
  { vi: 'Cây hoa Tulip châu Phi', sci: 'Spathodea campanulata', en: 'African tulip tree', zh: '火焰树', also: ['tulip châu Phi', 'uất kim hương châu Phi', 'African tulip'] },
  { vi: 'Cây kim tước', sci: 'Ulex europaeus', en: 'Common gorse', zh: '荆豆' },
  { vi: 'Cây lược vàng', sci: 'Callisia fragrans', en: 'Basket plant', zh: '香锦竹草', also: ['lược vàng'] },
  { vi: 'Cây Micona', sci: 'Miconia calvescens', en: 'Velvet tree', zh: '米氏野牡丹' },
  { vi: 'Cây ngũ sắc', sci: 'Lantana camara', en: 'Lantana', zh: '马缨丹（五色梅）', also: ['bông ổi', 'trâm ổi', 'hoa ngũ sắc', 'ngũ sắc', 'lantana', 'basket plant', 'fountain grass', 'velvet tree', 'goatweed'] },
  { vi: 'Cây thánh liễu', sci: 'Tamarix ramosissima', en: 'Saltcedar', zh: '多枝柽柳', also: ['thánh liễu'] },
  { vi: 'Cây xương rồng đất', sci: 'Opuntia stricta', en: 'Erect prickly pear', zh: '缩刺仙人掌', also: ['xương rồng đất'] },
  { vi: 'Chút chít nhật', sci: 'Fallopia japonica', en: 'Japanese knotweed', zh: '虎杖', also: ['Reynoutria japonica'] },
  { vi: 'Cỏ đuôi chồn', sci: 'Pennisetum setaceum', en: 'Fountain grass', zh: '羽绒狼尾草', also: ['Cenchrus setaceus'] },
  { vi: 'Cỏ echin', sci: 'Cenchrus echinatus', en: 'Southern sandbur', zh: '蒺藜草' },
  { vi: 'Cỏ kê Guinea', sci: 'Urochloa maxima', en: 'Guinea grass', zh: '大黍', also: ['Panicum maximum', 'Megathyrsus maximus'] },
  { vi: 'Cỏ kê Para', sci: 'Urochloa mutica', en: 'Para grass', zh: '巴拉草', also: ['Brachiaria mutica'] },
  { vi: 'Cỏ lào', sci: 'Chromolaena odorata', en: 'Siam weed', zh: '飞机草' },
  { vi: 'Cỏ lào đỏ', sci: 'Ageratina adenophora', en: 'Crofton weed', zh: '紫茎泽兰', also: ['Eupatorium adenophorum'] },
  { vi: 'Cỏ nước lợ', sci: 'Paspalum vaginatum', en: 'Seashore paspalum', zh: '海雀稗' },
  { vi: 'Cúc liên chi', sci: 'Parthenium hysterophorus', en: 'Parthenium weed', zh: '银胶菊' },
  { vi: 'Dầu mè tía', sci: 'Jatropha gossypiifolia', en: 'Bellyache bush', zh: '棉叶珊瑚花' },
  { vi: 'Gừng dại', sci: 'Hedychium gardnerianum', en: 'Kahili ginger', zh: '金姜花', also: ['ngải tiên dại'] },
  { vi: 'Rong lá ngò', sci: 'Cabomba caroliniana', en: 'Carolina fanwort', zh: '水盾草', also: ['cabomba'] },
  { vi: 'Trinh nữ móc', sci: 'Mimosa diplotricha', en: 'Giant sensitive plant', zh: '巴西含羞草' },
  { vi: 'Trinh nữ thân gỗ', sci: 'Mimosa pigra', en: 'Giant mimosa', zh: '刺轴含羞草', also: ['mai dương', 'cây mai dương'] },
];

/** Từ khóa để chặn khi đăng tin, chữ thường. Bỏ những tên có từ hai nghĩa dễ chặn nhầm */
export const AMBIGUOUS = new Set(['gừng dại', 'cây kim tước', 'cabomba', 'cỏ đuôi chồn', 'ngũ sắc', 'lantana', 'basket plant', 'fountain grass', 'velvet tree', 'goatweed']);
export const INVASIVE_TERMS: Record<string, string> = Object.fromEntries(
  INVASIVE_PLANTS.flatMap((x) =>
    [x.vi, x.sci, x.en, ...(x.also || [])].map((n) => n.toLowerCase().normalize('NFC')).filter((n) => !AMBIGUOUS.has(n)).map((n) => [n, x.vi] as const)
  )
);
