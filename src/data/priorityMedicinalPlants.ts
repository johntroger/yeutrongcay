/**
 * Danh mục 100 cây dược liệu có giá trị y tế và kinh tế cao
 * để tập trung phát triển giai đoạn 2026-2030.
 *
 * Nguồn pháp lý: Phụ lục ban hành kèm theo Quyết định số 4009/QĐ-BYT
 * ngày 23/12/2026 của Bộ trưởng Bộ Y tế (thay thế Quyết định số 3657/QĐ-BYT
 * ngày 20/8/2019).
 */
import type { L10n } from './cropCalendar.ts';

export const PRIORITY_MEDICINAL_PATH = '/duoc-lieu-trong-diem-2026-2030';

export const PRIORITY_MEDICINAL_POLICY = {
  decisionNumber: '4009/QĐ-BYT',
  decisionNumberEn: '4009/QD-BYT',
  issuedDate: '2026-12-23',
  publishedDate: '2026-12-28',
  replacesDecision: '3657/QĐ-BYT',
  replacesDate: '2019-08-20',
  issuer: {
    vi: 'Bộ Y tế',
    en: 'Ministry of Health of Vietnam',
    zh: '越南卫生部',
  } as L10n,
  officialUrl:
    'https://xaydungchinhsach.chinhphu.vn/danh-muc-cay-duoc-lieu-co-gia-tri-y-te-va-kinh-te-caode-tap-trung-phat-trien-giai-doan-2026-2030-119261228170732198.htm',
  sourceName: {
    vi: 'Cổng Thông tin điện tử Chính phủ (xaydungchinhsach.chinhphu.vn)',
    en: 'Vietnam Government Policy Portal (xaydungchinhsach.chinhphu.vn)',
    zh: '越南政府政策信息门户 (xaydungchinhsach.chinhphu.vn)',
  } as L10n,
};

export const PRIORITY_MEDICINAL_SEO = {
  title: {
    vi: 'Danh Mục 100 Cây Dược Liệu Trọng Điểm 2026-2030 (QĐ 4009/QĐ-BYT) | Yêu Trồng Cây',
    en: '100 Priority Medicinal Plants of Vietnam 2026-2030 (Decision 4009/QD-BYT) | Yeu Trong Cay',
    zh: '越南2026-2030年100种重点药用植物名录（第4009/QD-BYT号决定）| YeuTrongCay',
  } as L10n,
  description: {
    vi: 'Tra cứu đầy đủ 100 cây dược liệu có giá trị y tế và kinh tế cao để tập trung phát triển giai đoạn 2026-2030 theo Quyết định 4009/QĐ-BYT ngày 23/12/2026 của Bộ Y tế, kèm tên khoa học, họ thực vật và liên kết hồ sơ trồng trọt.',
    en: 'Complete searchable directory of 100 high-value medicinal and economic plants prioritized for 2026-2030 under Vietnam Ministry of Health Decision 4009/QD-BYT (Dec 23, 2026), with scientific names, botanical families, and cultivation profiles.',
    zh: '完整检索越南卫生部2026年12月23日第4009/QD-BYT号决定发布的2026-2030年100种高医疗与经济价值重点药用植物名录，附拉丁学名、植物科属及栽培档案链接。',
  } as L10n,
};

export const PRIORITY_MEDICINAL_FAQS: { q: L10n; a: L10n }[] = [
  {
    q: {
      vi: 'Quyết định 4009/QĐ-BYT thay thế văn bản nào và có hiệu lực từ khi nào?',
      en: 'Which regulation does Decision 4009/QD-BYT replace, and when does it take effect?',
      zh: '第4009/QD-BYT号决定替代了哪份文件，何时生效？',
    },
    a: {
      vi: 'Quyết định số 4009/QĐ-BYT do Bộ trưởng Bộ Y tế ký ban hành ngày 23/12/2026, có hiệu lực kể từ ngày ký và thay thế Quyết định số 3657/QĐ-BYT ngày 20/8/2019 về danh mục 100 dược liệu giai đoạn 2020-2030.',
      en: 'Decision 4009/QD-BYT was signed by the Minister of Health on December 23, 2026. It takes effect from the date of signing and replaces Decision 3657/QD-BYT dated August 20, 2019 (the 2020-2030 medicinal plant list).',
      zh: '第4009/QD-BYT号决定由越南卫生部部长于2026年12月23日签署发布，自签署之日起生效，并替代2019年8月20日发布的2020-2030年百种药材名录（第3657/QD-BYT号决定）。',
    },
  },
  {
    q: {
      vi: 'Vì sao một số mục ghi "spp." hoặc kèm tên đồng danh (syn.) trong cột Tên khoa học?',
      en: 'Why do some entries list "spp." or synonyms ("syn.") in the Scientific Name column?',
      zh: '为什么部分条目的拉丁学名列标注了“spp.”或同物异名（syn.）？',
    },
    a: {
      vi: 'Có 5 mục được Bộ Y tế định hướng phát triển ở cấp chi (Bảy lá một hoa Paris spp., Câu đằng Uncaria spp., Ngũ vị tử Schisandra spp., Thạch hộc Dendrobium spp., Trà hoa vàng Camellia spp.) để bao quát nhiều loài có giá trị trong cùng chi. Các tên đồng danh (syn.) được ghi kèm nhằm cập nhật danh pháp thực vật quốc tế mới nhất và tránh nhầm lẫn nguyên liệu khi trồng trọt, thu hái, thương mại.',
      en: 'Five entries are designated at the genus level (Paris spp., Uncaria spp., Schisandra spp., Dendrobium spp., and Camellia spp.) to cover multiple valuable species within those genera. Synonyms (syn.) are included to align with updated international botanical taxonomy and prevent misidentification during cultivation, harvesting, and trade.',
      zh: '有5个条目按属级列入（重楼属 Paris spp.、钩藤属 Uncaria spp.、五味子属 Schisandra spp.、石斛属 Dendrobium spp.、金花茶属 Camellia spp.），以涵盖同属多个高价值物种。附注同物异名（syn.）旨在对接最新国际植物分类学命名，避免种植、采收与贸易中的品种混淆。',
    },
  },
  {
    q: {
      vi: 'Danh mục này liên kết như thế nào với Bách Khoa Cây Trồng trên Yêu Trồng Cây?',
      en: 'How does this directory connect with the Plant Encyclopedia on Yeu Trong Cay?',
      zh: '该名录如何与 YeuTrongCay 植物百科关联？',
    },
    a: {
      vi: 'Những loài đã có hồ sơ canh tác và dược tính chi tiết trên Yêu Trồng Cây được đối chiếu chính xác theo tên khoa học (kể cả tên đồng danh) và gắn nút mở thẳng sang trang chi tiết. Những loài khác vẫn được hiển thị đầy đủ 100/100 theo đúng Phụ lục để địa phương, nhà vườn và người nghiên cứu tra cứu chuẩn xác.',
      en: 'Species that already have full cultivation and botanical profiles on Yeu Trong Cay are matched strictly by scientific name (including recognized synonyms) and linked directly to their detail pages. All 100 entries from the official Annex remain searchable here for growers, localities, and researchers.',
      zh: 'YeuTrongCay 上已有详细栽培与植物学档案的物种均按拉丁学名（含公认同物异名）严格匹配，并直接提供详情页入口。其余物种同样完整保留官方附录100/100条目，方便种植户、地方与研究人员检索。',
    },
  },
];

export interface PriorityMedicinalPlant {
  stt: number;
  nameVi: string;
  nameEn: string;
  nameZh: string;
  scientificName: string;
  family: string;
  isGenusLevel?: boolean;
  /** ID hồ sơ cây đã đối chiếu chuẩn tên khoa học trong SEED_PLANTS */
  matchedPlantIds?: string[];
}

export const PRIORITY_MEDICINAL_PLANTS: PriorityMedicinalPlant[] = [
  {
    stt: 1,
    nameVi: 'Actisô',
    nameEn: 'Globe Artichoke',
    nameZh: '朝鲜蓟',
    scientificName: 'Cynara scolymus L.',
    family: 'Asteraceae',
  },
  {
    stt: 2,
    nameVi: 'Ba kích',
    nameEn: 'Morinda Root',
    nameZh: '巴戟天',
    scientificName: 'Gynochthodes officinalis (F.C.How) Razafim. & B.Bremer (syn. Morinda officinalis F.C.How)',
    family: 'Rubiaceae',
    matchedPlantIds: ['herb-56'],
  },
  {
    stt: 3,
    nameVi: 'Bạc hà',
    nameEn: 'Corn Mint (Field Mint)',
    nameZh: '薄荷',
    scientificName: 'Mentha arvensis L.',
    family: 'Lamiaceae',
    matchedPlantIds: ['herb-53'],
  },
  {
    stt: 4,
    nameVi: 'Bách bệnh',
    nameEn: 'Tongkat Ali (Longjack)',
    nameZh: '东革阿里（宽樱东革）',
    scientificName: 'Eurycoma longifolia Jack',
    family: 'Simaroubaceae',
  },
  {
    stt: 5,
    nameVi: 'Bách bộ',
    nameEn: 'Tuberous Stemona',
    nameZh: '百部',
    scientificName: 'Stemona tuberosa Lour.',
    family: 'Stemonaceae',
    matchedPlantIds: ['herb-60'],
  },
  {
    stt: 6,
    nameVi: 'Bạch cập',
    nameEn: 'Hyacinth Orchid (Bletilla)',
    nameZh: '白及',
    scientificName: 'Bletilla striata (Thunb.) Rchb.f.',
    family: 'Orchidaceae',
  },
  {
    stt: 7,
    nameVi: 'Bạch chỉ',
    nameEn: 'Dahurian Angelica',
    nameZh: '白芷',
    scientificName: 'Angelica dahurica (Hoffm.) Benth. & Hook.f. ex Franch. & Sav.',
    family: 'Apiaceae',
  },
  {
    stt: 8,
    nameVi: 'Bạch giới tử',
    nameEn: 'White Mustard',
    nameZh: '白芥子',
    scientificName: 'Sinapis alba L.',
    family: 'Brassicaceae',
  },
  {
    stt: 9,
    nameVi: 'Bạch hoa xà thiệt thảo',
    nameEn: 'Spreading Hedyotis (Oldenlandia)',
    nameZh: '白花蛇舌草',
    scientificName: 'Scleromitrion diffusum (Willd.) R.J.Wang (syn. Hedyotis diffusa Willd.)',
    family: 'Rubiaceae',
    matchedPlantIds: ['herb-29'],
  },
  {
    stt: 10,
    nameVi: 'Bách hợp',
    nameEn: 'Medicinal Lily Bulb',
    nameZh: '百合',
    scientificName: 'Lilium lancifolium Thunb., Lilium brownii var. viridulum Baker, Lilium pumilum Redouté',
    family: 'Liliaceae',
  },
  {
    stt: 11,
    nameVi: 'Bạch truật',
    nameEn: 'Largehead Atractylodes',
    nameZh: '白术',
    scientificName: 'Atractylodes macrocephala Koidz.',
    family: 'Asteraceae',
  },
  {
    stt: 12,
    nameVi: 'Bán chi liên',
    nameEn: 'Barbed Skullcap',
    nameZh: '半枝莲',
    scientificName: 'Scutellaria barbata D. Don.',
    family: 'Lamiaceae',
  },
  {
    stt: 13,
    nameVi: 'Bảy lá một hoa',
    nameEn: 'Paris Herb (Genus Paris)',
    nameZh: '七叶一枝花（重楼属）',
    scientificName: 'Paris spp.',
    family: 'Trilliaceae',
    isGenusLevel: true,
  },
  {
    stt: 14,
    nameVi: 'Bồ bồ',
    nameEn: 'Indian Adenosma',
    nameZh: '毛麝香（印度腺毛草）',
    scientificName: 'Adenosma indianum (Lour.) Merr.',
    family: 'Scrophulariaceae',
  },
  {
    stt: 15,
    nameVi: 'Bồ công anh',
    nameEn: 'Indian Lettuce',
    nameZh: '山莴苣（印度莴苣）',
    scientificName: 'Lactuca indica L.',
    family: 'Asteraceae',
  },
  {
    stt: 16,
    nameVi: 'Bồ kết',
    nameEn: 'Vietnamese Honey Locust',
    nameZh: '南皂荚',
    scientificName: 'Gleditsia australis Hemsl.',
    family: 'Fabaceae',
  },
  {
    stt: 17,
    nameVi: 'Cam thảo',
    nameEn: 'Licorice',
    nameZh: '甘草',
    scientificName: 'Glycyrrhiza uralensis Fisch. ex DC., Glycyrrhiza glabra L., Glycyrrhiza inflata Batalin',
    family: 'Fabaceae',
  },
  {
    stt: 18,
    nameVi: 'Cát cánh',
    nameEn: 'Balloon Flower',
    nameZh: '桔梗',
    scientificName: 'Platycodon grandiflorus (Jacq.) A.DC.',
    family: 'Campanulaceae',
  },
  {
    stt: 19,
    nameVi: 'Cát sâm',
    nameEn: 'Beautiful Millettia (Nanhaia)',
    nameZh: '牛大力（美丽崖豆藤）',
    scientificName: 'Nanhaia speciosa (Champ. ex Benth.) J.Compton & Schrire (syn. Callerya speciosa (Champ. ex Benth.) Schot)',
    family: 'Fabaceae',
  },
  {
    stt: 20,
    nameVi: 'Câu đằng',
    nameEn: 'Gambir Vine (Genus Uncaria)',
    nameZh: '钩藤属',
    scientificName: 'Uncaria spp.',
    family: 'Rubiaceae',
    isGenusLevel: true,
  },
  {
    stt: 21,
    nameVi: 'Cẩu tích',
    nameEn: 'Golden Chicken Fern',
    nameZh: '金毛狗脊',
    scientificName: 'Cibotium barometz (L.) J.Sm.',
    family: 'Dicksoniaceae',
  },
  {
    stt: 22,
    nameVi: 'Cốt khí củ',
    nameEn: 'Japanese Knotweed',
    nameZh: '虎杖',
    scientificName: 'Reynoutria japonica Houtt.',
    family: 'Polygonaceae',
  },
  {
    stt: 23,
    nameVi: 'Cốt toái bổ',
    nameEn: 'Basket Fern (Drynaria)',
    nameZh: '骨碎补',
    scientificName: 'Drynaria roosii Nakaike (syn. Drynaria fortunei (Kunze ex Mett.) J.Sm.), Drynaria bonii Christ, Drynaria quercifolia (L.) J.Sm.',
    family: 'Polypodiaceae',
    matchedPlantIds: ['herb-95'],
  },
  {
    stt: 24,
    nameVi: 'Củ mài (Hoài sơn)',
    nameEn: 'Medicinal Wild Yam',
    nameZh: '淮山（山药）',
    scientificName: 'Dioscorea hamiltonii Hook.f. (syn. Dioscorea persimilis Prain & Burkill)',
    family: 'Dioscoreaceae',
  },
  {
    stt: 25,
    nameVi: 'Cúc hoa vàng',
    nameEn: 'Wild Indian Chrysanthemum',
    nameZh: '野菊花',
    scientificName: 'Chrysanthemum indicum L.',
    family: 'Asteraceae',
    matchedPlantIds: ['herb-20'],
  },
  {
    stt: 26,
    nameVi: 'Đảng sâm',
    nameEn: 'Javanese Bellflower (Southern Codonopsis)',
    nameZh: '土党参（金钱豹）',
    scientificName: 'Codonopsis javanica (Blume) Hook.f. & Thomson',
    family: 'Campanulaceae',
    matchedPlantIds: ['herb-37'],
  },
  {
    stt: 27,
    nameVi: 'Dành dành',
    nameEn: 'Cape Jasmine (Gardenia Fruit)',
    nameZh: '栀子',
    scientificName: 'Gardenia jasminoides J. Ellis.',
    family: 'Rubiaceae',
    matchedPlantIds: ['herb-59'],
  },
  {
    stt: 28,
    nameVi: 'Dâu tằm',
    nameEn: 'White Mulberry',
    nameZh: '桑树（桑叶/桑椹）',
    scientificName: 'Morus alba L.',
    family: 'Moraceae',
    matchedPlantIds: ['herb-62', 'fruit-11', 'fruit-19'],
  },
  {
    stt: 29,
    nameVi: 'Đậu ván trắng',
    nameEn: 'Hyacinth Bean (White Lablab)',
    nameZh: '白扁豆',
    scientificName: 'Lablab purpureus (L.) Sweet',
    family: 'Fabaceae',
  },
  {
    stt: 30,
    nameVi: 'Dây đau xương',
    nameEn: 'Malabar Gulbel (Chinese Tinospora)',
    nameZh: '宽筋藤（中华青牛胆）',
    scientificName: 'Tinospora sinensis (Lour.) Merr.',
    family: 'Menispermaceae',
    matchedPlantIds: ['herb-84'],
  },
  {
    stt: 31,
    nameVi: 'Dây thìa canh',
    nameEn: 'Gymnema (Sugar Destroyer)',
    nameZh: '匙羹藤',
    scientificName: 'Gymnema sylvestre (Retz.) R.Br. ex Sm.',
    family: 'Asclepiadaceae',
    matchedPlantIds: ['herb-30'],
  },
  {
    stt: 32,
    nameVi: 'Diệp hạ châu đắng',
    nameEn: 'Bitter Stonebreaker (Phyllanthus)',
    nameZh: '苦味叶下珠',
    scientificName: 'Phyllanthus amarus Schumach. & Thonn.',
    family: 'Euphorbiaceae',
  },
  {
    stt: 33,
    nameVi: 'Đinh lăng',
    nameEn: 'Ming Aralia',
    nameZh: '南洋参（羽叶福禄桐）',
    scientificName: 'Polyscias fruticosa (L.) Harms',
    family: 'Araliaceae',
    matchedPlantIds: ['herb-04'],
  },
  {
    stt: 34,
    nameVi: 'Đỗ trọng',
    nameEn: 'Hardy Rubber Tree (Eucommia)',
    nameZh: '杜仲',
    scientificName: 'Eucommia ulmoides Oliv.',
    family: 'Eucommiaceae',
  },
  {
    stt: 35,
    nameVi: 'Độc hoạt',
    nameEn: 'Doubleteeth Pubescent Angelica',
    nameZh: '独活',
    scientificName: 'Angelica biserrata (R.H.Shan & C.Q.Yuan) C.Q.Yuan & R.H.Shan (syn. Angelica pubescens Maxim. biserrata R. H. Shan & C. Q. Yuan)',
    family: 'Apiaceae',
  },
  {
    stt: 36,
    nameVi: 'Đương quy',
    nameEn: 'Dong Quai (Chinese Angelica)',
    nameZh: '当归',
    scientificName: 'Angelica sinensis (Oliv.) Diels',
    family: 'Apiaceae',
  },
  {
    stt: 37,
    nameVi: 'Đương quy di thực',
    nameEn: 'Japanese Angelica',
    nameZh: '东当归',
    scientificName: 'Angelica acutiloba (Siebold & Zucc.) Kitag.',
    family: 'Apiaceae',
  },
  {
    stt: 38,
    nameVi: 'Gấc',
    nameEn: 'Gac Fruit (Spiny Bitter Gourd)',
    nameZh: '木鳖子',
    scientificName: 'Momordica cochinchinensis (Lour.) Spreng.',
    family: 'Cucurbitaceae',
    matchedPlantIds: ['fruit-57'],
  },
  {
    stt: 39,
    nameVi: 'Hạ khô thảo',
    nameEn: 'Common Self-Heal',
    nameZh: '夏枯草',
    scientificName: 'Prunella vulgaris L.',
    family: 'Lamiaceae',
  },
  {
    stt: 40,
    nameVi: 'Hà thủ ô đỏ',
    nameEn: 'Tuber Fleeceflower (Fo-Ti)',
    nameZh: '何首乌',
    scientificName: 'Pleuropterus multiflorus (Thunb.) Turcz. ex Nakai (syn. Fallopia multiflora (Thunb.) Haraldson, Polygonum multiflorum Thunb.)',
    family: 'Polygonaceae',
    matchedPlantIds: ['herb-45'],
  },
  {
    stt: 41,
    nameVi: 'Hoắc hương',
    nameEn: 'Patchouli',
    nameZh: '广藿香',
    scientificName: 'Pogostemon cablin (Blanco) Benth.',
    family: 'Lamiaceae',
  },
  {
    stt: 42,
    nameVi: 'Hoàng bá',
    nameEn: 'Amur & Chinese Corktree',
    nameZh: '黄柏',
    scientificName: 'Phellodendron chinense C.K. Schneid., Phellodendron amurense Rupr.',
    family: 'Rutaceae',
  },
  {
    stt: 43,
    nameVi: 'Hoàng bá nam (Núc nác)',
    nameEn: 'Indian Trumpet Flower (Oroxylum)',
    nameZh: '木蝴蝶（南黄柏）',
    scientificName: 'Oroxylum indicum (L.) Kurz.',
    family: 'Bignoniaceae',
  },
  {
    stt: 44,
    nameVi: 'Hoàng đằng',
    nameEn: 'Yellow Vine (Fibraurea)',
    nameZh: '黄藤（天仙藤）',
    scientificName: 'Fibraurea tinctoria Lour., Fibraurea recisa Pierre',
    family: 'Menispermaceae',
  },
  {
    stt: 45,
    nameVi: 'Hoàng kỳ',
    nameEn: 'Astragalus (Milkvetch Root)',
    nameZh: '黄芪',
    scientificName: 'Astragalus mongholicus Bunge (syn. Astragalus membranaceus Fisch. ex Bunge, Astragalus membranaceus var. mongholicus (Bunge) P. K. Hsiao)',
    family: 'Fabaceae',
  },
  {
    stt: 46,
    nameVi: 'Hoàng liên',
    nameEn: 'Chinese Goldthread (Coptis)',
    nameZh: '黄连',
    scientificName: 'Coptis chinensis Franch., Coptis quinquesecta W.T.Wang, Coptis teeta Wall.',
    family: 'Ranunculaceae',
  },
  {
    stt: 47,
    nameVi: 'Hòe',
    nameEn: 'Japanese Pagoda Tree',
    nameZh: '槐花（国槐）',
    scientificName: 'Styphnolobium japonicum (L.) Schott (syn. Sophora japonica L.)',
    family: 'Fabaceae',
  },
  {
    stt: 48,
    nameVi: 'Hồi',
    nameEn: 'Star Anise',
    nameZh: '八角茴香',
    scientificName: 'Illicium verum Hook.f.',
    family: 'Illiciaceae',
    matchedPlantIds: ['mpts-07'],
  },
  {
    stt: 49,
    nameVi: 'Hồng hoa',
    nameEn: 'Safflower',
    nameZh: '红花',
    scientificName: 'Carthamus tinctorius L.',
    family: 'Asteraceae',
  },
  {
    stt: 50,
    nameVi: 'Hương nhu tía',
    nameEn: 'Holy Basil (Tulsi)',
    nameZh: '圣罗勒（紫香薷）',
    scientificName: 'Ocimum tenuiflorum L.',
    family: 'Lamiaceae',
    matchedPlantIds: ['herb-50'],
  },
  {
    stt: 51,
    nameVi: 'Huyền sâm',
    nameEn: 'Ningpo Figwort',
    nameZh: '玄参',
    scientificName: 'Scrophularia ningpoensis Hemsl.',
    family: 'Scrophulariaceae',
  },
  {
    stt: 52,
    nameVi: 'Huyết giác',
    nameEn: 'Cambodian Dragon Tree',
    nameZh: '剑叶龙血树（血竭）',
    scientificName: 'Dracaena cambodiana Pierre ex Gagnep.',
    family: 'Dracaenaceae',
  },
  {
    stt: 53,
    nameVi: 'Hy thiêm',
    nameEn: 'Common St. Paulswort',
    nameZh: '豨签草',
    scientificName: 'Sigesbeckia orientalis L.',
    family: 'Asteraceae',
    matchedPlantIds: ['herb-85'],
  },
  {
    stt: 54,
    nameVi: 'Ké đầu ngựa',
    nameEn: 'Rough Cocklebur',
    nameZh: '苍耳子',
    scientificName: 'Xanthium strumarium L.',
    family: 'Asteraceae',
    matchedPlantIds: ['herb-96'],
  },
  {
    stt: 55,
    nameVi: 'Kê huyết đằng',
    nameEn: 'Suberect Spatholobus Stem',
    nameZh: '鸡血藤',
    scientificName: 'Spatholobus suberectus Dunn.',
    family: 'Fabaceae',
  },
  {
    stt: 56,
    nameVi: 'Kim ngân',
    nameEn: 'Japanese Honeysuckle',
    nameZh: '金银花',
    scientificName: 'Lonicera japonica Thunb; Lonicera dasystyla Rehder; Lonicera confusa DC.; Lonicera cambodiana Pierre ex Danguy',
    family: 'Caprifoliaceae',
    matchedPlantIds: ['herb-14'],
  },
  {
    stt: 57,
    nameVi: 'Kim tiền thảo',
    nameEn: 'Coin-Leaf Desmodium',
    nameZh: '广金钱草',
    scientificName: 'Grona styracifolia (Osbeck) H.Ohashi & K.Ohashi (syn. Desmodium styracifolium (Osbeck) Merr.)',
    family: 'Fabaceae',
  },
  {
    stt: 58,
    nameVi: 'La hán',
    nameEn: 'Monk Fruit (Luo Han Guo)',
    nameZh: '罗汉果',
    scientificName: 'Siraitia grosvenorii (Swingle) C.Jeffrey ex A.M.Lu & Zhi Y.Zhang (syn. Momordica grosvenorii Swingle)',
    family: 'Cucurbitaceae',
  },
  {
    stt: 59,
    nameVi: 'Lá khôi',
    nameEn: 'Giant-Leaf Ardisia',
    nameZh: '走马胎（大叶紫金牛）',
    scientificName: 'Ardisia gigantifolia Stapf, Ardisia kteniophylla A. DC.',
    family: 'Myrsinaceae',
  },
  {
    stt: 60,
    nameVi: 'Lạc tiên',
    nameEn: 'Wild Passionflower (Stinking Passionflower)',
    nameZh: '龙珠果（西番莲草）',
    scientificName: 'Passiflora foetida L.',
    family: 'Passifloraceae',
    matchedPlantIds: ['herb-39'],
  },
  {
    stt: 61,
    nameVi: 'Lan kim tuyến',
    nameEn: 'Jewel Orchid (Anoectochilus)',
    nameZh: '金线莲',
    scientificName: 'Anoectochilus roxburghii (Wall.) Lindl.',
    family: 'Orchidaceae',
  },
  {
    stt: 62,
    nameVi: 'Linh chi',
    nameEn: 'Reishi Mushroom (Lingzhi)',
    nameZh: '灵芝',
    scientificName: 'Ganoderma lucidum (Curtis) P. Karst',
    family: 'Ganodermataceae',
  },
  {
    stt: 63,
    nameVi: 'Mạch môn',
    nameEn: 'Dwarf Lilyturf (Mondo Grass)',
    nameZh: '麦冬',
    scientificName: 'Ophiopogon japonicus (Thunb.) Ker Gawl., Ophiopogon longifolius Decne.',
    family: 'Convallariaceae',
    matchedPlantIds: ['herb-24'],
  },
  {
    stt: 64,
    nameVi: 'Mạn kinh',
    nameEn: 'Simpleleaf & Threeleaf Chaste Tree',
    nameZh: '蔓荆子',
    scientificName: 'Vitex trifolia L., Vitex rotundifolia L.f.',
    family: 'Verbenaceae',
  },
  {
    stt: 65,
    nameVi: 'Mộc hương',
    nameEn: 'Costus Root (Aucklandia)',
    nameZh: '木香',
    scientificName: 'Dolomiaea costus (Falc.) Kasana & A.K.Pandey (syn. Saussurea costus (Falc.) Lipsch., Saussurea lappa (Decne.) Sch.Bip., Aucklandia lappa (Decne.) Decne.)',
    family: 'Asteraceae',
  },
  {
    stt: 66,
    nameVi: 'Nần nghệ',
    nameEn: 'Collett Yam (Medicinal Dioscorea)',
    nameZh: '叉蕊薯蓣（黄姜薯蓣）',
    scientificName: 'Dioscorea collettii Hook. f.',
    family: 'Dioscoreaceae',
  },
  {
    stt: 67,
    nameVi: 'Ngũ gia bì chân chim',
    nameEn: 'Ivy Tree (Schefflera)',
    nameZh: '鹅掌柴（鸭脚木）',
    scientificName: 'Heptapleurum heptaphyllum (L.) Y.F.Deng (syn. Schefflera heptaphylla (L.) Frodin)',
    family: 'Araliaceae',
    matchedPlantIds: ['orn-03'],
  },
  {
    stt: 68,
    nameVi: 'Ngũ gia bì gai',
    nameEn: 'Three-Leaved Eleuthero',
    nameZh: '白簕（三叶五加）',
    scientificName: 'Eleutherococcus trifoliatus (L.) S.Y.Hu (syn. Acanthopanax trifoliatus (L.) Voss)',
    family: 'Araliaceae',
  },
  {
    stt: 69,
    nameVi: 'Ngũ gia bì hương',
    nameEn: 'Slender-Style Eleuthero',
    nameZh: '细柱五加（五加皮）',
    scientificName: 'Eleutherococcus nodiflorus (Dunn) S.Y.Hu (syn. Acanthopanax gracilistylus W.W.Sm.)',
    family: 'Araliaceae',
  },
  {
    stt: 70,
    nameVi: 'Ngũ vị tử',
    nameEn: 'Magnolia Vine (Genus Schisandra)',
    nameZh: '五味子属',
    scientificName: 'Schisandra spp.',
    family: 'Schisandraceae',
    isGenusLevel: true,
  },
  {
    stt: 71,
    nameVi: 'Ngưu tất',
    nameEn: 'Two-Tooth Achyranthes',
    nameZh: '牛膝',
    scientificName: 'Achyranthes bidentata Blume',
    family: 'Amaranthaceae',
  },
  {
    stt: 72,
    nameVi: 'Nhân trần',
    nameEn: 'Vietnamese Adenosma',
    nameZh: '蓝花腺毛草（越南茵陈）',
    scientificName: 'Adenosma caeruleum R.Br., Adenosma bracteosum Bonati',
    family: 'Scrophulariaceae',
  },
  {
    stt: 73,
    nameVi: 'Nữ trinh tử',
    nameEn: 'Glossy Privet',
    nameZh: '女贞子',
    scientificName: 'Ligustrum lucidum W.T.Aiton',
    family: 'Oleaceae',
  },
  {
    stt: 74,
    nameVi: 'Ô đầu',
    nameEn: 'Chinese Aconite (Monkshood)',
    nameZh: '川乌（附子）',
    scientificName: 'Aconitum carmichaelii Debeaux',
    family: 'Ranunculaceae',
  },
  {
    stt: 75,
    nameVi: 'Quế',
    nameEn: 'Cassia Cinnamon',
    nameZh: '肉桂',
    scientificName: 'Cinnamomum cassia (L.) J.Presl',
    family: 'Lauraceae',
    matchedPlantIds: ['mpts-06'],
  },
  {
    stt: 76,
    nameVi: 'Sa nhân',
    nameEn: 'Villous Amomum (Medicinal Cardamom)',
    nameZh: '砂仁',
    scientificName: 'Wurfbainia villosa (Lour.) Škorničk. & A.D.Poulsen (syn. Amomum villosum Lour.), Wurfbainia villosa var. xanthioides (Wall. ex Baker) Škorničk. & A.D.Poulsen (syn. Amomum villosum var. xanthioides (Wall. ex Baker) T.L.Wu & S.J.Chen), Wurfbainia longiligularis (T.L.Wu) Škorničk. & A.D.Poulsen (syn. Amomum longiligulare T.L.Wu)',
    family: 'Zingiberaceae',
  },
  {
    stt: 77,
    nameVi: 'Sâm Lai Châu',
    nameEn: 'Lai Chau Ginseng',
    nameZh: '莱州参',
    scientificName: 'Panax vietnamensis var. fuscidiscus K.Komatsu, S.Zhu & S.Q.Cai',
    family: 'Araliaceae',
  },
  {
    stt: 78,
    nameVi: 'Sâm Ngọc Linh',
    nameEn: 'Ngoc Linh Ginseng (Vietnamese Ginseng)',
    nameZh: '玉灵参（越南人参）',
    scientificName: 'Panax vietnamensis Ha & Grushv.',
    family: 'Araliaceae',
    matchedPlantIds: ['endemic-16'],
  },
  {
    stt: 79,
    nameVi: 'Sen',
    nameEn: 'Sacred Lotus',
    nameZh: '莲（莲子/荷叶）',
    scientificName: 'Nelumbo nucifera Gaertn.',
    family: 'Nelumbonaceae',
  },
  {
    stt: 80,
    nameVi: 'Sinh địa',
    nameEn: 'Chinese Foxglove (Rehmannia)',
    nameZh: '地黄（生地）',
    scientificName: 'Rehmannia glutinosa (Gaertn.) Libosch. ex DC.',
    family: 'Scrophulariaceae',
  },
  {
    stt: 81,
    nameVi: 'Sơn tra/Táo mèo',
    nameEn: 'Assam Apple (Vietnamese Hawthorn)',
    nameZh: '多依果（越南山楂）',
    scientificName: 'Malus doumeri (Bois) A. Chev., Malus indica (Wall.) B.B.Liu (syn. Docynia indica (Wall.) Decne.)',
    family: 'Rosaceae',
    matchedPlantIds: ['fruit-40'],
  },
  {
    stt: 82,
    nameVi: 'Tam thất',
    nameEn: 'Notoginseng (Sanqi)',
    nameZh: '三七',
    scientificName: 'Panax notoginseng (Burkill) F.H.Chen',
    family: 'Araliaceae',
  },
  {
    stt: 83,
    nameVi: 'Tang ký sinh',
    nameEn: 'Chinese Taxillus Mistletoe',
    nameZh: '桑寄生',
    scientificName: 'Scurrula parasitica L. (syn. Taxillus parasiticus (L.) S.T.Chiu), Taxillus chinensis (DC.) Danser',
    family: 'Loranthaceae',
  },
  {
    stt: 84,
    nameVi: 'Thạch hộc',
    nameEn: 'Dendrobium Orchid (Genus Dendrobium)',
    nameZh: '石斛属',
    scientificName: 'Dendrobium spp.',
    family: 'Orchidaceae',
    isGenusLevel: true,
    matchedPlantIds: ['endemic-15', 'endemic-53', 'endemic-58', 'endemic-87', 'endemic-91'],
  },
  {
    stt: 85,
    nameVi: 'Thạch xương bồ lá to',
    nameEn: 'Japanese Sweet Flag',
    nameZh: '石菖蒲',
    scientificName: 'Acorus gramineus Aiton',
    family: 'Acoraceae',
  },
  {
    stt: 86,
    nameVi: 'Thảo quyết minh',
    nameEn: 'Sicklepod (Cassia Seed)',
    nameZh: '决明子',
    scientificName: 'Senna tora (L.) Roxb. (syn. Cassia tora L.)',
    family: 'Fabaceae',
  },
  {
    stt: 87,
    nameVi: 'Thiên môn đông',
    nameEn: 'Chinese Asparagus Root',
    nameZh: '天冬（天门冬）',
    scientificName: 'Asparagus cochinchinensis (Lour.) Merr.',
    family: 'Asparagaceae',
  },
  {
    stt: 88,
    nameVi: 'Thiên niên kiện',
    nameEn: 'Hidden Homalomena',
    nameZh: '千年健',
    scientificName: 'Homalomena occulta (Lour.) Schott',
    family: 'Araceae',
  },
  {
    stt: 89,
    nameVi: 'Thổ phục linh',
    nameEn: 'Sarsaparilla Glabra (Chinaroot)',
    nameZh: '土茯苓',
    scientificName: 'Smilax glabra Roxb.',
    family: 'Smilacaceae',
  },
  {
    stt: 90,
    nameVi: 'Trà hoa vàng',
    nameEn: 'Golden Camellia (Genus Camellia)',
    nameZh: '金花茶属',
    scientificName: 'Camellia spp.',
    family: 'Theaceae',
    isGenusLevel: true,
    matchedPlantIds: [
      'endemic-06', 'endemic-08', 'endemic-09', 'endemic-10',
      'endemic-31', 'endemic-32', 'endemic-44', 'endemic-45',
      'endemic-48', 'endemic-49', 'endemic-50', 'endemic-51',
      'endemic-60', 'endemic-61', 'endemic-62', 'endemic-70',
      'endemic-71', 'endemic-81', 'endemic-89', 'endemic-90',
    ],
  },
  {
    stt: 91,
    nameVi: 'Trắc bách diệp',
    nameEn: 'Chinese Arborvitae (Biota)',
    nameZh: '侧柏叶',
    scientificName: 'Platycladus orientalis (L.) Franco',
    family: 'Cupressaceae',
  },
  {
    stt: 92,
    nameVi: 'Trạch tả',
    nameEn: 'Oriental Water Plantain',
    nameZh: '泽泻',
    scientificName: 'Alisma plantago-aquatica L., Alisma plantago-aquatica subsp. orientale (Sam.) Sam. (syn. Alisma orientale (Sam.) Juz.)',
    family: 'Alismataceae',
  },
  {
    stt: 93,
    nameVi: 'Tục đoạn',
    nameEn: 'Himalayan Teasel',
    nameZh: '川续断',
    scientificName: 'Dipsacus asper Wall. ex DC.',
    family: 'Dipsacaceae',
  },
  {
    stt: 94,
    nameVi: 'Tỳ giải',
    nameEn: 'Hypoglauca Yam (Bixie)',
    nameZh: '粉萆薢（绵萆薢）',
    scientificName: 'Dioscorea collettii var. hypoglauca (Palib.) S.J.Pei & C.T.Ting (syn. Dioscorea hypoglauca Palib.), Dioscorea spongiosa J.Q.Xi, M.Mizuno & W.L.Zhao, Dioscorea futschauensis Uline ex R.Knuth, Dioscorea septemloba Thunb.',
    family: 'Dioscoreaceae',
  },
  {
    stt: 95,
    nameVi: 'Vàng đắng',
    nameEn: 'Ceylon Calumba (Yellow Vine)',
    nameZh: '古山龙（黄藤木）',
    scientificName: 'Coscinium fenestratum (Gaertn.) Colebr.',
    family: 'Menispermaceae',
  },
  {
    stt: 96,
    nameVi: 'Viễn chí',
    nameEn: 'Thin-Leaf Milkwort',
    nameZh: '远志',
    scientificName: 'Polygala sibirica L., Polygala tenuifolia Willd.',
    family: 'Polygalaceae',
  },
  {
    stt: 97,
    nameVi: 'Xạ can',
    nameEn: 'Blackberry Lily (Leopard Lily)',
    nameZh: '射干',
    scientificName: 'Iris domestica (L.) Goldblatt & Mabb. (syn. Belamcanda chinensis (L.) Redouté)',
    family: 'Iridaceae',
    matchedPlantIds: ['herb-81'],
  },
  {
    stt: 98,
    nameVi: 'Xà sàng',
    nameEn: 'Monnier Snowparsley',
    nameZh: '蛇床子',
    scientificName: 'Cnidium monnieri (L.) Cusson',
    family: 'Apiaceae',
  },
  {
    stt: 99,
    nameVi: 'Xuyên khung',
    nameEn: 'Szechuan Lovage',
    nameZh: '川芎',
    scientificName: 'Ligusticum chuanxiong Hort.',
    family: 'Apiaceae',
  },
  {
    stt: 100,
    nameVi: 'Ý dĩ',
    nameEn: 'Job Tears (Coix Seed)',
    nameZh: '薏苡仁',
    scientificName: 'Coix lacryma-jobi var. ma-yuen (Rom.Caill.) Stapf',
    family: 'Poaceae',
  },
];

export type PriorityMedicinalFilterMode = 'all' | 'profiled' | 'genus' | 'pending';

export function normalizeMedicinalSearch(text: string): string {
  return (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\u4e00-\u9fff\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getPriorityMedicinalFamilies(): { family: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const item of PRIORITY_MEDICINAL_PLANTS) {
    counts.set(item.family, (counts.get(item.family) || 0) + 1);
  }
  return [...counts.entries()]
    .map(([family, count]) => ({ family, count }))
    .sort((a, b) => b.count - a.count || a.family.localeCompare(b.family));
}

export function filterPriorityMedicinalPlants(
  items: PriorityMedicinalPlant[],
  opts: {
    query?: string;
    family?: string;
    mode?: PriorityMedicinalFilterMode;
  }
): PriorityMedicinalPlant[] {
  const q = normalizeMedicinalSearch(opts.query || '');
  const family = (opts.family || 'all').trim();
  const mode = opts.mode || 'all';

  return items.filter((item) => {
    if (family !== 'all' && item.family !== family) return false;
    if (mode === 'profiled' && !(item.matchedPlantIds && item.matchedPlantIds.length > 0)) return false;
    if (mode === 'genus' && !item.isGenusLevel) return false;
    if (mode === 'pending' && item.matchedPlantIds && item.matchedPlantIds.length > 0) return false;

    if (!q) return true;
    const haystack = normalizeMedicinalSearch(
      `${item.stt} ${item.nameVi} ${item.nameEn} ${item.nameZh} ${item.scientificName} ${item.family}`
    );
    return haystack.includes(q);
  });
}
