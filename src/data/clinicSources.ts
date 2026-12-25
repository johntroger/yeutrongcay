import type { L10n } from './cropCalendar.ts';

export interface ClinicSource {
  title: string;
  publisher: string;
  url: string;
}

const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });
const s = (publisher: string, title: string, url: string): ClinicSource => ({ publisher, title, url });
const uc = (title: string, path: string) => s('UC IPM', title, `https://ipm.ucanr.edu/${path}`);

const HOUSEPLANT = uc('Houseplant Problems', 'home-and-landscape/houseplant-problems/');
const PEST_NOTES = uc('Pest Notes Library', 'home-and-landscape/pest-notes-library/');
const ROSES = uc('Roses: Diseases and Abiotic Disorders', 'home-and-landscape/roses-diseases-and-abiotic-disorders/');
const WATER = uc('Water Deficit and Excess', 'home-and-landscape/water-deficit-and-excess/');
const SOAPS = uc('Less Toxic Insecticides', 'home-and-landscape/less-toxic-insecticides/');
const PHYTOPHTHORA = uc('Phytophthora Root and Crown Rot', 'home-and-landscape/phytophthora-root-and-crown-rot/');
const NUTRIENTS = s('University of Arizona Extension', 'Guide to Symptoms of Plant Nutrient Deficiencies', 'https://www.extension.arizona.edu/publication/guide-symptoms-plant-nutrient-deficiencies');
const RHS_NUTRIENTS = s('RHS', 'Nutrient deficiencies', 'https://www.rhs.org.uk/advice/profile?PID=456');
const TRICHO = s('UConn IPM', 'Trichoderma for Control of Soil Pathogens', 'https://ipm.cahnr.uconn.edu/trichoderma-for-control-of-soil-pathogens/');
const BAKING = s('Washington State University', 'Baking soda (Linda Chalker-Scott)', 'https://Puyallup.WSU.edu/wp-content/uploads/sites/403/2015/03/baking-soda.pdf');
const PSU_HOME = s('Penn State Extension', 'Are Home Remedies a Good Solution?', 'https://extension.psu.edu/are-home-remedies-a-good-solution-penn-state-extension-says-no');

/** Nguồn đối chiếu cho từng bệnh. Mỗi id trong PLANT_DISEASES phải có ít nhất một nguồn (có test) */
export const DISEASE_SOURCES: Record<string, ClinicSource[]> = {
  mealybug: [uc('Mealybugs', 'home-and-landscape/mealybugs/')],
  spider_mites: [uc('Spider Mites', 'home-and-landscape/spider-mites/'), SOAPS],
  thrips: [uc('Thrips', 'home-and-landscape/thrips/')],
  aphids: [HOUSEPLANT, SOAPS],
  whitefly: [HOUSEPLANT, SOAPS],
  leaf_miner: [PEST_NOTES],
  scale_insect: [uc('Scales', 'PMG/PESTNOTES/pn7408.html'), uc('Brown Soft Scale', 'home-and-landscape/brown-soft-scale/')],
  fruit_fly: [
    s('Pacific Community (SPC)', 'Fruit fly control: bagging', 'https://webarchive.library.unt.edu/eot2008/20090116111035/http://www.spc.int/pacifly/Control/Bagging1.htm'),
    s('UC ANR', 'Invasive Pest Spotlight: Oriental Fruit Fly', 'https://ucanr.edu/blog/pests-urban-landscape/article/invasive-pest-spotlight-oriental-fruit-fly'),
  ],
  fungus_gnats: [PEST_NOTES, HOUSEPLANT],
  root_rot: [PHYTOPHTHORA, WATER, TRICHO],
  powdery_mildew: [uc('Powdery Mildew on Vegetables', 'home-and-landscape/powdery-mildew-on-vegetables/'), BAKING],
  anthracnose: [uc('Anthracnose', 'home-and-landscape/anthracnose/pest-notes/')],
  rust_fungus: [ROSES],
  downy_mildew: [ROSES],
  sooty_mold: [PEST_NOTES],
  damping_off: [
    s('University of Minnesota Extension', 'How to prevent seedling damping off', 'https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/yard-and-garden-problems/how-to-prevent-seedling-damping-off'),
    s('NC State Extension', 'Damping-off in Flower and Vegetable Seedlings', 'https://content.ces.ncsu.edu/publication/damping-off-in-flower-and-vegetable-seedlings'),
  ],
  bacterial_wilt: [
    s('UF/IFAS Extension', 'Why Are My Tomatoes Dying?', 'https://nwdistrict.ifas.ufl.edu/hort/2024/05/30/why-are-my-tomatoes-dying/'),
    s('University of Arkansas Extension', 'Plant Disease Note 17', 'https://www.uaex.uada.edu/yard-garden/plant-health-clinic/disease-notes/posts/disease-note-17.aspx'),
  ],
  bacterial_leaf_spot: [s('University of Maryland Extension', 'Bacterial Leaf Spot of Peppers', 'https://extension.umd.edu/resource/bacterial-leaf-spot-peppers/')],
  leaf_curl_virus: [
    s('NC State Extension', 'Tomato Yellow Leaf Curl Virus', 'https://content.ces.ncsu.edu/tomato-yellow-leaf-curl-virus'),
    s('UF/IFAS', 'TYLCV: Home Garden Management', 'https://ipm.ifas.ufl.edu/agricultural_ipm/tylcv_home_mgmt.shtml'),
  ],
  nitrogen_deficiency: [NUTRIENTS, RHS_NUTRIENTS],
  iron_magnesium_chlorosis: [NUTRIENTS, RHS_NUTRIENTS],
  calcium_blossom_end_rot: [
    s('Clemson HGIC', 'Gardening Myths: Fix Blossom End Rot with Calcium Sprays', 'https://hgic.clemson.edu/gardening-myths-fix-blossom-end-rot-with-calcium-sprays/'),
    s('Michigan State University Extension', 'Blossom end rot: Understanding a perennial problem', 'https://www.canr.msu.edu/news/blossom_end_rot_understanding_a_perennial_problem'),
  ],
  potassium_deficiency: [NUTRIENTS, RHS_NUTRIENTS],
  sunburn_heat_stress: [
    uc('Sunburn', 'PMG/GARDEN/FLOWERS/ENVIRON/sunburn.html'),
    uc('Leaf Burn or Scorch', 'home-and-landscape/leaf-burn-or-scorch/'),
  ],
  fertilizer_burn: [uc('Leaf Burn or Scorch', 'home-and-landscape/leaf-burn-or-scorch/'), HOUSEPLANT],
  low_light_etiolation: [s('University of Minnesota Extension', 'Lighting for indoor plants', 'https://extension.umn.edu/planting-and-growing-guides/lighting-indoor-plants')],
  broad_mites: [s('UNH Extension', 'Broad Mites on Pepper', 'https://extension.unh.edu/blog/2020/05/broad-mites-pepper')],
  slugs_snails: [
    s('RHS', 'Which methods stop slugs and snails?', 'https://www.rhs.org.uk/science/articles/stop-slugs-and-snails'),
    s('Which?', 'Best organic slug and snail controls', 'https://www.which.co.uk/reviews/garden-equipment/article/best-organic-slug-and-snail-controls-afbNf4P22wyY'),
  ],
  caterpillars: [uc('Leaf-feeding Caterpillars', 'home-and-landscape/leaf-feeding-caterpillars/')],
  black_spot_rose: [ROSES, BAKING],
  stem_blight_collar_rot: [PHYTOPHTHORA],
  edema_blisters: [
    s('University of Maine Extension', 'Edema', 'https://extension.umaine.edu/publications/5059e/'),
    s('University of Wisconsin PDDC', 'Edema', 'https://pddc.wisc.edu/2015/07/23/edema/'),
  ],
  underwatering: [
    WATER,
    s('UC ANR', 'Rewetting dry potting mix', 'https://ucanr.edu/node/137323'),
  ],
  citrus_greening: [
    s('UF/IFAS', 'Citrus greening (Huanglongbing)', 'https://ask.ifas.ufl.edu/cg086'),
    uc('Asian Citrus Psyllid and Huanglongbing Disease', 'home-and-landscape/asian-citrus-psyllid-and-huanglongbing-disease/'),
    s('Cục Bảo vệ thực vật', 'Quy trình phòng chống bệnh hại cây có múi (PDF)', 'https://ppd.gov.vn/FileUpload/Documents/BVTV/2021.4.21%20-%20Quy%20trinh%20-%20Benh%20hai%20cay%20co%20mui%20-%20Final.pdf'),
  ],
  root_knot_nematode: [uc('Nematodes', 'home-and-landscape/nematodes/'), uc('Root Knot Nematodes', 'home-and-landscape/root-knot-nematodes/')],

  // --- 65 hồ sơ mở rộng ---
  citrus_rust_mite: [uc('Citrus Rust Mite', 'agriculture/citrus/citrus-rust-mite/')],
  citrus_swallowtail: [s('UF/IFAS Extension', 'Lime Swallowtail / Citrus Caterpillars', 'https://edis.ifas.ufl.edu/publication/IN426')],
  leafhopper_jassid: [uc('Leafhoppers', 'home-and-landscape/leafhoppers/')],
  stink_bug: [uc('Stink Bugs', 'home-and-landscape/stink-bugs/')],
  squash_vine_borer: [s('University of Minnesota Extension', 'Squash vine borer', 'https://extension.umn.edu/yard-and-garden-insects/squash-vine-borers')],
  cucumber_beetle: [s('University of Minnesota Extension', 'Cucumber beetles', 'https://extension.umn.edu/yard-and-garden-insects/cucumber-beetles')],
  root_mealybug: [uc('Mealybugs', 'home-and-landscape/mealybugs/')],
  gall_midge: [uc('Plant Galls', 'home-and-landscape/plant-galls/')],
  stem_borer: [uc('Bark Beetles and Wood Borers', 'home-and-landscape/bark-beetles-and-wood-borers/')],
  earwig: [uc('Earwigs', 'home-and-landscape/earwigs/')],
  pillbug_sowbug: [uc('Sowbugs and Pillbugs', 'home-and-landscape/sowbugs-and-pillbugs/')],
  leafroller: [uc('Leafrollers', 'home-and-landscape/leafrollers/')],
  cutworm: [uc('Cutworms', 'home-and-landscape/cutworms/')],
  white_grub: [uc('White Grubs', 'home-and-landscape/white-grubs/')],
  citrus_psyllid: [uc('Asian Citrus Psyllid and Huanglongbing', 'home-and-landscape/asian-citrus-psyllid-and-huanglongbing-disease/')],
  armyworm: [uc('Armyworms', 'home-and-landscape/armyworms/')],
  flea_beetle: [uc('Flea Beetles', 'home-and-landscape/flea-beetles/')],
  rose_sawfly: [uc('Roseslugs (Sawflies)', 'home-and-landscape/roseslugs/')],
  early_blight: [s('University of Minnesota Extension', 'Early blight of tomato and potato', 'https://extension.umn.edu/disease-management/early-blight-tomato-and-potato')],
  late_blight: [s('University of Minnesota Extension', 'Late blight', 'https://extension.umn.edu/disease-management/late-blight')],
  gray_mold_botrytis: [uc('Botrytis Blight (Gray Mold)', 'home-and-landscape/botrytis-blight/')],
  fusarium_wilt: [s('University of Minnesota Extension', 'Fusarium wilt', 'https://extension.umn.edu/disease-management/fusarium-wilt')],
  verticillium_wilt: [s('University of Minnesota Extension', 'Verticillium wilt', 'https://extension.umn.edu/disease-management/verticillium-wilt')],
  cercospora_leaf_spot: [s('UF/IFAS Extension', 'Cercospora Leaf Spot', 'https://edis.ifas.ufl.edu/publication/PP275')],
  septoria_leaf_spot: [s('University of Minnesota Extension', 'Septoria leaf spot', 'https://extension.umn.edu/disease-management/septoria-leaf-spot')],
  southern_blight: [s('NC State Extension', 'Southern Blight', 'https://content.ces.ncsu.edu/southern-blight')],
  gummy_stem_blight: [s('UF/IFAS Extension', 'Gummy Stem Blight of Cucurbits', 'https://edis.ifas.ufl.edu/publication/PP265')],
  clubroot_brassica: [s('RHS', 'Clubroot', 'https://www.rhs.org.uk/disease/clubroot')],
  orchid_black_rot: [s('UF/IFAS Extension', 'Black Rot of Orchids', 'https://edis.ifas.ufl.edu/publication/PP240')],
  citrus_scab: [s('UF/IFAS Extension', 'Citrus Scab', 'https://edis.ifas.ufl.edu/publication/PP126')],
  leaf_curl_fungus: [uc('Peach Leaf Curl', 'home-and-landscape/peach-leaf-curl/')],
  slime_mold: [s('University of Wisconsin PDDC', 'Slime Molds', 'https://pddc.wisc.edu/2015/08/21/slime-molds/')],
  white_mold_sclerotinia: [s('University of Minnesota Extension', 'White mold', 'https://extension.umn.edu/disease-management/white-mold')],
  twig_dieback: [uc('Botryosphaeria and Lasiodiplodia Dieback', 'home-and-landscape/botryosphaeria-canker/')],
  alternaria_fruit_rot: [uc('Alternaria Fruit Rot', 'agriculture/tomato/alternaria-rot/')],
  fusarium_crown_rot: [s('UF/IFAS Extension', 'Fusarium Crown and Root Rot', 'https://edis.ifas.ufl.edu/publication/PP268')],
  cucumber_mosaic_virus: [s('University of Minnesota Extension', 'Cucumber mosaic virus', 'https://extension.umn.edu/disease-management/cucumber-mosaic-virus')],
  tobacco_mosaic_virus: [s('University of Minnesota Extension', 'Tobacco mosaic virus', 'https://extension.umn.edu/disease-management/tobacco-mosaic-virus')],
  crown_gall: [uc('Crown Gall', 'home-and-landscape/crown-gall/')],
  bacterial_soft_rot: [s('NC State Extension', 'Bacterial Soft Rot', 'https://content.ces.ncsu.edu/bacterial-soft-rot')],
  bacterial_blight: [s('University of Maryland Extension', 'Bacterial Leaf Blight', 'https://extension.umd.edu/resource/bacterial-leaf-spot-peppers/')],
  angular_leaf_spot_bacteria: [s('University of Minnesota Extension', 'Angular leaf spot', 'https://extension.umn.edu/disease-management/angular-leaf-spot')],
  brassica_black_rot: [s('University of Minnesota Extension', 'Black rot of cabbage', 'https://extension.umn.edu/disease-management/black-rot-cabbage')],
  papaya_ringspot_virus: [s('UF/IFAS Extension', 'Papaya Ringspot Virus', 'https://edis.ifas.ufl.edu/publication/PP264')],
  phytoplasma_witches_broom: [s('RHS', 'Phytoplasmas and witches’ broom', 'https://www.rhs.org.uk/disease/phytoplasmas')],
  phosphorus_deficiency: [NUTRIENTS, RHS_NUTRIENTS],
  magnesium_deficiency: [NUTRIENTS, RHS_NUTRIENTS],
  sulfur_deficiency: [NUTRIENTS, RHS_NUTRIENTS],
  boron_deficiency: [NUTRIENTS, RHS_NUTRIENTS],
  zinc_deficiency: [NUTRIENTS, RHS_NUTRIENTS],
  manganese_deficiency: [NUTRIENTS, RHS_NUTRIENTS],
  copper_deficiency: [NUTRIENTS, RHS_NUTRIENTS],
  molybdenum_deficiency: [NUTRIENTS, RHS_NUTRIENTS],
  calcium_tip_burn: [s('University of Minnesota Extension', 'Tipburn of lettuce and leafy greens', 'https://extension.umn.edu/growing-vegetables/tipburn-lettuce')],
  nitrogen_excess: [NUTRIENTS, RHS_NUTRIENTS],
  rootbound_stress: [HOUSEPLANT, WATER],
  transplant_shock: [HOUSEPLANT, WATER],
  cold_chilling_injury: [s('University of Minnesota Extension', 'Cold injury on houseplants', 'https://extension.umn.edu/houseplants/cold-injury')],
  windburn_desiccation: [uc('Leaf Burn or Scorch', 'home-and-landscape/leaf-burn-or-scorch/')],
  poor_pollination: [s('University of Minnesota Extension', 'Pollination problems in cucurbits', 'https://extension.umn.edu/growing-vegetables/pollination-problems')],
  fruit_cracking: [s('University of Maryland Extension', 'Tomato Cracking', 'https://extension.umd.edu/resource/cracking-tomatoes/')],
  bolting_heat_stress: [s('RHS', 'Bolting in vegetables', 'https://www.rhs.org.uk/vegetables/bolting')],
  tap_water_tip_burn: [HOUSEPLANT, uc('Leaf Burn or Scorch', 'home-and-landscape/leaf-burn-or-scorch/')],
  hydrophobic_soil: [s('UC ANR', 'Rewetting dry potting mix', 'https://ucanr.edu/node/137323')],
  ac_exhaust_scorch: [uc('Leaf Burn or Scorch', 'home-and-landscape/leaf-burn-or-scorch/')],
};

export type RecipeEvidenceLevel = 'good' | 'partial' | 'weak';

export const EVIDENCE_LABEL: Record<RecipeEvidenceLevel, L10n> = {
  good: t('Có nguồn tốt', 'Well supported', '依据充分'),
  partial: t('Có tác dụng một phần', 'Partly supported', '部分有效'),
  weak: t('Ít bằng chứng', 'Little evidence', '证据较少'),
};

/** Mức bằng chứng là đánh giá của ban biên tập dựa trên các nguồn đi kèm */
export const RECIPE_EVIDENCE: Record<string, { level: RecipeEvidenceLevel; sources: ClinicSource[] }> = {
  neem_oil: { level: 'good', sources: [SOAPS] },
  potassium_soap: { level: 'good', sources: [SOAPS, s('UConn IPM', 'Insecticidal soaps', 'https://ipm.cahnr.uconn.edu/?p=13109')] },
  baking_soda_fungicide: { level: 'partial', sources: [BAKING, s('Plant Disease (Cornell, 1992)', 'Sodium bicarbonate and horticultural oil study', 'https://apsnet.org/publications/plantdisease/backissues/Documents/1992Abstracts/PD_76_247.htm')] },
  trichoderma_drench: { level: 'partial', sources: [TRICHO] },
  garlic_chili_ginger: {
    level: 'weak',
    sources: [
      s('Virginia Cooperative Extension', 'Home-made pesticides (ENTO-570)', 'https://pubs.ext.vt.edu/ENTO/ento-570/ento-570.html'),
      PSU_HOME,
      s('Michigan State University Extension', 'Are homemade pesticides legal?', 'https://www.canr.msu.edu/news/are_homemade_pesticides_legal'),
    ],
  },
  clarified_lime_water: { level: 'weak', sources: [PSU_HOME] },
};

export type DiseaseOutcome = 'treat' | 'urgent' | 'care' | 'minor' | 'remove';

const OUTCOME_BY_ID: Record<string, DiseaseOutcome> = {
  root_rot: 'urgent',
  stem_blight_collar_rot: 'urgent',
  fertilizer_burn: 'urgent',
  underwatering: 'urgent',
  bacterial_wilt: 'remove',
  leaf_curl_virus: 'remove',
  citrus_greening: 'remove',
  root_knot_nematode: 'remove',
  damping_off: 'remove',
  sooty_mold: 'minor',
  edema_blisters: 'minor',
  fungus_gnats: 'minor',
  leaf_miner: 'minor',
  nitrogen_deficiency: 'care',
  iron_magnesium_chlorosis: 'care',
  calcium_blossom_end_rot: 'care',
  potassium_deficiency: 'care',
  sunburn_heat_stress: 'care',
  low_light_etiolation: 'care',
  late_blight: 'urgent',
  southern_blight: 'urgent',
  orchid_black_rot: 'urgent',
  bacterial_soft_rot: 'urgent',
  white_mold_sclerotinia: 'urgent',
  fusarium_crown_rot: 'urgent',
  cucumber_mosaic_virus: 'remove',
  tobacco_mosaic_virus: 'remove',
  papaya_ringspot_virus: 'remove',
  phytoplasma_witches_broom: 'remove',
  fusarium_wilt: 'remove',
  verticillium_wilt: 'remove',
  clubroot_brassica: 'remove',
  crown_gall: 'remove',
  brassica_black_rot: 'remove',
  slime_mold: 'minor',
  gall_midge: 'minor',
  earwig: 'minor',
  pillbug_sowbug: 'minor',
  leafroller: 'minor',
  phosphorus_deficiency: 'care',
  magnesium_deficiency: 'care',
  sulfur_deficiency: 'care',
  boron_deficiency: 'care',
  zinc_deficiency: 'care',
  manganese_deficiency: 'care',
  copper_deficiency: 'care',
  molybdenum_deficiency: 'care',
  calcium_tip_burn: 'care',
  nitrogen_excess: 'care',
  rootbound_stress: 'care',
  transplant_shock: 'care',
  cold_chilling_injury: 'care',
  windburn_desiccation: 'care',
  poor_pollination: 'care',
  fruit_cracking: 'care',
  bolting_heat_stress: 'care',
  tap_water_tip_burn: 'care',
  hydrophobic_soil: 'care',
  ac_exhaust_scorch: 'care',
};

export const getDiseaseOutcome = (id: string): DiseaseOutcome => OUTCOME_BY_ID[id] ?? 'treat';

export const OUTCOME_TEXT: Record<DiseaseOutcome, { label: L10n; detail: L10n }> = {
  treat: {
    label: t('Chữa được, cần kiên trì', 'Treatable with persistence', '可治疗，需坚持'),
    detail: t(
      'Thường phải xử lý nhiều lần. Lá đã hỏng không lành lại, hãy nhìn lá mới để biết cây khá lên chưa.',
      'It usually takes several rounds. Damaged leaves do not heal, so judge progress by the new growth.',
      '通常需要多次处理。受损叶片不会复原，请以新叶判断是否好转。'
    ),
  },
  urgent: {
    label: t('Cần làm ngay hôm nay', 'Act today', '今天就要处理'),
    detail: t(
      'Để thêm vài ngày cây có thể không cứu được. Làm bước 1 trước, các bước còn lại sau.',
      'A few more days can cost you the plant. Do step 1 first, then the rest.',
      '再拖几天植株可能无法挽救。先做第 1 步，再做其余步骤。'
    ),
  },
  care: {
    label: t('Sửa cách chăm là đủ', 'A care fix is enough', '调整养护即可'),
    detail: t(
      'Đây không phải bệnh lây, không cần phun thuốc và không cần cách ly.',
      'This is not infectious. No spraying or isolation needed.',
      '这不是传染病，无需喷药，也无需隔离。'
    ),
  },
  minor: {
    label: t('Ít nguy hiểm', 'Low risk', '危害较小'),
    detail: t(
      'Cây khỏe thường chịu được. Sửa nguyên nhân gốc, đừng phun dồn dập.',
      'Healthy plants usually cope. Fix the underlying cause rather than spraying heavily.',
      '健康植株通常可以承受。解决根本原因，不要频繁喷药。'
    ),
  },
  remove: {
    label: t('Cây đã nhiễm khó hoặc không cứu được', 'Infected plants are rarely saved', '病株很难或无法挽救'),
    detail: t(
      'Việc quan trọng nhất là không để lây sang cây khác. Kiểm tra cho chắc rồi mới nhổ bỏ.',
      'The priority is protecting your other plants. Confirm first, then remove it.',
      '最重要的是防止传染其他植物。先确认，再清除。'
    ),
  },
};
