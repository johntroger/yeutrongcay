import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PLANT_DISEASES } from '../src/data/plantDiseases.ts';
import { ORGANIC_RECIPES } from '../src/data/organicRecipes.ts';
import {
  CLINIC_SYMPTOMS,
  answerFollowUpOffline,
  buildClinicEvidencePack,
  calculateOrganicDosage,
  findRelatedEncyclopediaPlants,
  getMatchLevel,
  matchKeywordWithNegation,
  normalizeVietnamese,
  pickNextQuestion,
  resolveDiseaseFromAIOutput,
  runRuleBasedDiagnosis,
} from '../src/engines/clinic/diagnosticEngine.ts';
import { CLINIC_FAQS, CLINIC_SEO } from '../src/data/clinicContent.ts';
import { SYMPTOMS } from '../src/features/clinic/symptomCatalog.ts';
import { DISEASE_SOURCES, RECIPE_EVIDENCE } from '../src/data/clinicSources.ts';
import { SEED_PLANTS } from '../src/data/plants.ts';
import { checkCommunityModeration } from '../src/utils/moderation.ts';

test('Plant Clinic Knowledge Base: >= 25 unique disorders with complete VI/EN and no banned chemicals', () => {
  assert.ok(PLANT_DISEASES.length >= 25, `Expected >= 25 diseases, got ${PLANT_DISEASES.length}`);

  const seenIds = new Set();
  const validCategories = new Set([
    'pest',
    'fungal',
    'bacterial_viral',
    'nutrient',
    'environmental',
  ]);

  for (const d of PLANT_DISEASES) {
    assert.ok(!seenIds.has(d.id), `Duplicate disease id: ${d.id}`);
    seenIds.add(d.id);

    assert.ok(validCategories.has(d.category), `Invalid category for ${d.id}: ${d.category}`);
    assert.ok(d.nameVi.length > 0 && d.nameEn.length > 0, `Missing bilingual name on ${d.id}`);
    assert.ok(d.scientificName.length > 0, `Missing scientificName on ${d.id}`);
    assert.ok(d.organicProtocolVi.length >= 2, `Missing VI protocol on ${d.id}`);
    assert.ok(d.organicProtocolEn.length >= 2, `Missing EN protocol on ${d.id}`);
    assert.ok(d.recoveryTimeline.length >= 3, `Missing timeline on ${d.id}`);

    // H15 compliance: zero banned chemical pesticides or flagged claims
    const fullText = [
      d.nameVi,
      d.nameEn,
      d.causeVi,
      d.causeEn,
      ...d.organicProtocolVi,
      ...d.organicProtocolEn,
      d.safetyNoteVi,
      d.safetyNoteEn,
    ].join(' ');
    const mod = checkCommunityModeration(fullText);
    assert.equal(mod.isBlocked, false, `Blocked H15 term found in disease ${d.id}: ${mod.term}`);
  }
});

test('Organic Dosage Calculator: Exact proportional scaling and safe clamping', () => {
  assert.ok(ORGANIC_RECIPES.length >= 6, 'Expected at least 6 organic H15 recipes');

  const neem5L = calculateOrganicDosage('neem_oil', 5);
  assert.ok(neem5L, 'Neem recipe must exist');
  assert.equal(neem5L.volumeLiters, 5);
  assert.equal(neem5L.ingredients[0].totalAmount, 25); // 5ml * 5L
  assert.equal(neem5L.ingredients[1].totalAmount, 10); // 2ml * 5L
  assert.equal(neem5L.ingredients[2].totalAmount, 5);  // 1L * 5

  // Clamping boundaries [0.25, 50]
  const minClamped = calculateOrganicDosage('baking_soda_fungicide', 0.05);
  assert.equal(minClamped?.volumeLiters, 0.25);
  const maxClamped = calculateOrganicDosage('trichoderma_drench', 999);
  assert.equal(maxClamped?.volumeLiters, 50);

  assert.equal(calculateOrganicDosage('non_existent_id', 1), null);
});

test('Diagnostic Engine: Accurately differentiates 7 distinct plant disorders & low-signal fallback', () => {
  // 1. Mealybug
  const mealy = runRuleBasedDiagnosis({
    plantName: 'Ổi Lê',
    region: 'south',
    affectedParts: ['leaf_lower', 'new_shoot'],
    symptomIds: ['white_cotton', 'sticky_ants'],
    description: 'Kiến đen bu nhiều quanh ổ bông sáp trắng ở nách lá',
    lang: 'vi',
  });
  assert.equal(mealy.disease_id, 'mealybug');
  assert.equal(mealy.low_confidence_warning, false);

  // 2. Spider mites
  const mites = runRuleBasedDiagnosis({
    plantName: 'Hoa hồng',
    region: 'south',
    affectedParts: ['leaf_lower', 'leaf_upper'],
    symptomIds: ['stippled_yellow'],
    description: 'Lá lấm tấm chấm vàng li ti, có tơ nhện mỏng dưới lá khi nắng nóng',
    sunlightLevel: 'harsh_sun',
    wateringHabit: 'dry',
    lang: 'vi',
  });
  assert.equal(mites.disease_id, 'spider_mites');

  // 3. Powdery mildew
  const mildew = runRuleBasedDiagnosis({
    plantName: 'Hoa hồng',
    region: 'north',
    affectedParts: ['leaf_upper', 'new_shoot'],
    symptomIds: ['white_powder'],
    description: 'Lớp bột phấn trắng như bột mì phủ trên mặt lá',
    lang: 'vi',
  });
  assert.equal(mildew.disease_id, 'powdery_mildew');

  // 4. Root rot
  const rootRot = runRuleBasedDiagnosis({
    plantName: 'Đinh lăng',
    region: 'north',
    affectedParts: ['root_soil', 'leaf_lower'],
    symptomIds: ['wilted_wet', 'stem_black_rot'],
    description: 'Lá héo rũ dù đất vẫn ướt sũng, rễ thối đen mùi chua',
    wateringHabit: 'daily_heavy',
    lang: 'vi',
  });
  assert.equal(rootRot.disease_id, 'root_rot');

  // 5. Iron / Magnesium chlorosis
  const chlorosis = runRuleBasedDiagnosis({
    plantName: 'Chanh',
    region: 'central',
    affectedParts: ['new_shoot', 'leaf_upper'],
    symptomIds: ['green_veins_yellow_leaf'],
    description: 'Lá non vàng chanh nhưng gân lá vẫn xanh đậm nổi rõ',
    lang: 'vi',
  });
  assert.equal(chlorosis.disease_id, 'iron_magnesium_chlorosis');

  // 6. Calcium blossom end rot
  const blossomRot = runRuleBasedDiagnosis({
    plantName: 'Cà chua',
    region: 'south',
    affectedParts: ['flower_fruit'],
    symptomIds: ['blossom_end_rot'],
    description: 'Thối đen đít quả cà chua',
    lang: 'vi',
  });
  assert.equal(blossomRot.disease_id, 'calcium_blossom_end_rot');

  // 7. Sunburn heat stress (English)
  const sunburn = runRuleBasedDiagnosis({
    plantName: 'Bell Pepper',
    region: 'south',
    affectedParts: ['leaf_upper'],
    symptomIds: ['leaf_scorch_margin'],
    description: 'Large bleached white sunburn patches on sun-facing upper leaves',
    sunlightLevel: 'harsh_sun',
    lang: 'en',
  });
  assert.equal(sunburn.disease_id, 'sunburn_heat_stress');
  assert.ok(sunburn.disease_name.toLowerCase().includes('sunscald'));

  // 8. Low-signal honesty check
  const vague = runRuleBasedDiagnosis({
    region: 'south',
    affectedParts: [],
    symptomIds: [],
    description: '',
    lang: 'vi',
  });
  assert.equal(vague.low_confidence_warning, true);
  assert.equal(vague.match_level, 'unclear');
});

test('Offline Follow-Up Q&A & Encyclopedia Matching', () => {
  const diag = runRuleBasedDiagnosis({
    plantName: 'Ổi Lê',
    region: 'south',
    affectedParts: ['leaf_lower'],
    symptomIds: ['white_cotton'],
    description: 'Rệp sáp trắng bám thân',
    lang: 'vi',
  });

  const altAns = answerFollowUpOffline('Nếu chưa có Dầu Neem thì thay bằng gì?', diag, 'vi');
  assert.ok(altAns.includes('Xà Phòng Kali') && !altAns.includes('H15'));

  const safetyAns = answerFollowUpOffline('Cây đang đậu quả có ăn được không?', diag, 'vi');
  assert.ok(!safetyAns.includes('H15') && safetyAns.includes('ngày'));

  const matchedPlants = findRelatedEncyclopediaPlants('Ổi Lê', SEED_PLANTS, 3);
  assert.ok(matchedPlants.length > 0, 'Should match Guava in SEED_PLANTS');
});

test('Clinic Image & Dedicated URL Integrity: All diseases and recipes have unique slugs, existing WebP covers, and credit/license', () => {
  const seenSlugs = new Set();
  const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

  for (const d of PLANT_DISEASES) {
    assert.ok(slugPattern.test(d.slug), `Invalid disease slug: ${d.slug}`);
    assert.ok(!seenSlugs.has(d.slug), `Duplicate disease slug: ${d.slug}`);
    seenSlugs.add(d.slug);

    assert.ok(d.imageUrl.startsWith('/images/clinic/diseases/') && d.imageUrl.endsWith('.webp'), `Invalid disease imageUrl: ${d.imageUrl}`);
    const absPath = path.resolve('public', d.imageUrl.replace(/^\/+/, ''));
    assert.ok(fs.existsSync(absPath), `Missing disease image file: ${absPath}`);
    assert.ok(fs.statSync(absPath).size >= 5000, `Disease image too small: ${absPath}`);
    assert.ok(d.imageAltVi.length > 5 && d.imageAltEn.length > 5, `Missing image alt on ${d.id}`);
    assert.ok(d.imageCredit.length > 3 && d.imageLicense.length > 2, `Missing credit/license on ${d.id}`);
  }

  for (const r of ORGANIC_RECIPES) {
    assert.ok(slugPattern.test(r.slug), `Invalid recipe slug: ${r.slug}`);
    assert.ok(r.imageUrl.startsWith('/images/clinic/recipes/') && r.imageUrl.endsWith('.webp'), `Invalid recipe imageUrl: ${r.imageUrl}`);
    const absPath = path.resolve('public', r.imageUrl.replace(/^\/+/, ''));
    assert.ok(fs.existsSync(absPath), `Missing recipe image file: ${absPath}`);
    assert.ok(fs.statSync(absPath).size >= 5000, `Recipe image too small: ${absPath}`);
    assert.ok(r.imageAltVi.length > 5 && r.imageAltEn.length > 5, `Missing recipe image alt on ${r.id}`);
    assert.ok(r.imageCredit.length > 3 && r.imageLicense.length > 2, `Missing credit/license on ${r.id}`);
  }
});

test('Rule Engine v2: Zero orphan symptomIds, Vietnamese negation, Late Fusion & AI disease mapping', () => {
  // 1. Zero orphan symptomIds in PLANT_DISEASES
  const validSymptomIds = new Set(CLINIC_SYMPTOMS.map((s) => s.id));
  for (const d of PLANT_DISEASES) {
    for (const sid of d.symptomIds) {
      assert.ok(
        validSymptomIds.has(sid),
        `Orphan symptomId "${sid}" on disease "${d.id}" is missing from CLINIC_SYMPTOMS`
      );
    }
  }

  // 2. Vietnamese & English negation awareness
  assert.equal(
    matchKeywordWithNegation(normalizeVietnamese('Lá có rệp sáp trắng nhưng không có kiến đen'), 'kien den'),
    'negated'
  );
  assert.equal(
    matchKeywordWithNegation(normalizeVietnamese('Lá có rệp sáp trắng nhưng không có kiến đen'), 'rep sap'),
    'positive'
  );
  assert.equal(
    matchKeywordWithNegation(normalizeVietnamese('No spider mite webbing seen'), 'spider mite'),
    'negated'
  );

  // 3. Adaptive Late Fusion + Evidence Pack with visual telemetry
  const { pack } = buildClinicEvidencePack({
    plantName: 'Hoa hồng',
    region: 'south',
    affectedParts: ['leaf_upper'],
    symptomIds: ['white_powder'],
    description: 'Mặt lá có lớp phấn trắng',
    growingSpace: 'balcony',
    visualAnalysis: {
      photoCount: 1,
      blurScore: 180,
      brightness: 135,
      foliageRatio: 0.62,
      isBlurry: false,
      isTooDark: false,
      isOverexposed: false,
      isLikelyPlant: true,
      qualityScore: 1,
      qualityFlags: ['sharp', 'good_lighting', 'foliage_detected'],
      metrics: {
        chlorosisRatio: 0.04,
        necrosisRatio: 0.02,
        whitePatchRatio: 0.26,
        rustOrangeRatio: 0.0,
        stippleDensity: 0.05,
        edgeScorchRatio: 0.03,
      },
    },
    lang: 'vi',
  });

  assert.equal(pack.candidates.length, 5);
  assert.equal(pack.candidates[0].diseaseId, 'powdery_mildew');
  assert.ok(pack.candidates[0].visualScore > 0.4);
  assert.equal(pack.signalConflict, false);

  // 4. Signal conflict detection (pest symptoms vs strong nutrient chlorosis visual)
  const { pack: conflictPack } = buildClinicEvidencePack({
    plantName: 'Cà chua',
    region: 'south',
    affectedParts: ['leaf_lower'],
    symptomIds: ['white_cotton', 'sticky_ants'],
    description: 'Bông sáp trắng và kiến đen',
    visualAnalysis: {
      photoCount: 1,
      blurScore: 200,
      brightness: 130,
      foliageRatio: 0.7,
      isBlurry: false,
      isTooDark: false,
      isOverexposed: false,
      isLikelyPlant: true,
      qualityScore: 1,
      qualityFlags: ['sharp', 'good_lighting', 'foliage_detected'],
      metrics: {
        chlorosisRatio: 0.55,
        necrosisRatio: 0.01,
        whitePatchRatio: 0.01,
        rustOrangeRatio: 0.0,
        stippleDensity: 0.02,
        edgeScorchRatio: 0.02,
      },
    },
    lang: 'vi',
  });
  assert.equal(conflictPack.signalConflict, true);

  // 5. Reverse mapping from Vision LLM output back to canonical disease entry
  const byId = resolveDiseaseFromAIOutput('spider_mites', 'Two-Spotted Spider Mites');
  assert.equal(byId?.id, 'spider_mites');
  const bySci = resolveDiseaseFromAIOutput(undefined, 'Unknown Label', 'Tetranychus urticae');
  assert.equal(bySci?.id, 'spider_mites');
  const outside = resolveDiseaseFromAIOutput('other', 'Totally Unknown Exotic Fungus', 'Exoticus fakeus');
  assert.equal(outside, undefined);
});

test('Bộ hỏi thêm: người trả lời đúng dấu hiệu đi tới đúng bệnh, không kết luận sai một cách chắc chắn', () => {
  let right = 0;
  let total = 0;
  for (const disease of PLANT_DISEASES) {
    for (const first of disease.symptomIds) {
      const input = { region: 'south', affectedParts: [], symptomIds: [first], absentSymptomIds: [], lang: 'vi' };
      for (let i = 0; i < 6; i++) {
        const ask = pickNextQuestion(buildClinicEvidencePack(input).ranked, input);
        if (!ask) break;
        (disease.symptomIds.includes(ask) ? input.symptomIds : input.absentSymptomIds).push(ask);
      }
      const { ranked } = buildClinicEvidencePack(input);
      total++;
      if (ranked[0].entry.id === disease.id) right++;
      else assert.equal(getMatchLevel(ranked), 'unclear', `${disease.id} bắt đầu từ ${first} bị kết luận nhầm là ${ranked[0].entry.id}`);
    }
  }
  assert.ok(right / total >= 0.9, `Chỉ đúng ${right}/${total}`);
});

test('Danh mục dấu hiệu: đủ 3 ngôn ngữ, có hình cho mọi dấu hiệu trong lưới, mọi bệnh và công thức đều có nguồn', () => {
  const art = fs.readFileSync('src/features/clinic/SymptomArt.tsx', 'utf8');
  const used = new Set(PLANT_DISEASES.flatMap((d) => d.symptomIds));
  for (const s of SYMPTOMS) {
    assert.ok(used.has(s.id), `Dấu hiệu không bệnh nào dùng: ${s.id}`);
    assert.ok(s.parts.length > 0);
    for (const text of [s.label, s.how].filter(Boolean)) {
      assert.ok(text.vi && text.en && text.zh, s.id);
      assert.ok(!/[à-ỹđ]/i.test(text.en.normalize('NFC')) && /[\u4e00-\u9fff]/.test(text.zh), s.id);
    }
    if (!s.detail) assert.ok(art.includes(`  ${s.id}: `), `Thiếu hình ${s.id}`);
  }
  for (const d of PLANT_DISEASES) assert.ok(DISEASE_SOURCES[d.id]?.length > 0, `Thiếu nguồn ${d.id}`);
  for (const r of ORGANIC_RECIPES) assert.ok(RECIPE_EVIDENCE[r.id]?.sources.length > 0, `Thiếu nguồn ${r.id}`);
});

test('Tiêu đề, mô tả và số bệnh ghi trên trang khớp với dữ liệu thật', () => {
  const meta = JSON.parse(fs.readFileSync('api/clinic_diseases_metadata.json', 'utf8'));
  for (const seo of Object.values(CLINIC_SEO)) {
    const item = meta[seo.path.slice(1)];
    assert.ok(item, `Thiếu ${seo.path} trong metadata, hãy chạy npm run generate:metadata`);
    assert.deepEqual([item.title, item.titleEn, item.titleZh], [seo.title.vi, seo.title.en, seo.title.zh]);
    assert.equal(item.description, seo.description.vi);
  }
  const text = JSON.stringify([CLINIC_SEO, CLINIC_FAQS]);
  for (const [, n] of text.matchAll(/(\d+)(?: bệnh| hồ sơ| common| diseases| problem| 种| 份)/gi)) {
    assert.equal(Number(n), PLANT_DISEASES.length, `Số bệnh ghi trên trang là ${n}`);
  }
  assert.ok(!/H15|Động cơ/.test(text));
});

test('Khám bằng thuật toán có tính ảnh lá, nhưng ảnh không lật được dấu hiệu rõ ràng', async () => {
  const { runClinicAlgorithm } = await import('../src/engines/clinic/diagnosticEngine.ts');
  const photo = (metrics) => ({
    photoCount: 1, blurScore: 100, brightness: 0.5, foliageRatio: 0.6, isBlurry: false, isTooDark: false, isOverexposed: false,
    isLikelyPlant: true, qualityScore: 1, qualityFlags: [],
    metrics: { chlorosisRatio: 0, necrosisRatio: 0, whitePatchRatio: 0, rustOrangeRatio: 0, stippleDensity: 0, edgeScorchRatio: 0, ...metrics },
  });
  const base = { region: 'south', affectedParts: [], symptomIds: [] };
  const onlyPhoto = runClinicAlgorithm({ ...base, visualAnalysis: photo({ rustOrangeRatio: 0.2 }) });
  assert.equal(onlyPhoto.ranked[0].entry.id, 'rust_fungus');
  assert.equal(onlyPhoto.level, 'unclear', 'Chỉ có ảnh thì chưa được kết luận');
  for (const d of PLANT_DISEASES) {
    const input = { ...base, symptomIds: d.symptomIds };
    const plain = runClinicAlgorithm(input);
    if (plain.level !== 'strong') continue;
    const mixed = runClinicAlgorithm({ ...input, visualAnalysis: photo({ rustOrangeRatio: 0.3 }) });
    assert.equal(mixed.ranked[0].entry.id, plain.ranked[0].entry.id, d.id);
  }
});

test('Không báo vàng lá greening cho cây không thuộc họ cam chanh', async () => {
  const { runClinicAlgorithm } = await import('../src/engines/clinic/diagnosticEngine.ts');
  const greening = PLANT_DISEASES.find((d) => d.id === 'citrus_greening');
  const first = (plantName) => runClinicAlgorithm({ region: 'south', affectedParts: [], symptomIds: greening.symptomIds, plantName }).ranked[0].entry.id;
  for (const name of ['', 'Chanh', 'Quất', 'Lemon', '柠檬']) assert.equal(first(name), 'citrus_greening', name);
  assert.notEqual(first('Cà chua'), 'citrus_greening');
});

test('Số lượt khám nâng cao ghi trên trang khớp với hạn mức máy chủ', () => {
  const php = fs.readFileSync('api/clinic_ai_token.php', 'utf8');
  const tiers = [...php.matchAll(/\$points >= (\d+)\) \{\s*return \[[^\]]*'dailyLimit' => (\d+)/g)].map((m) => `${m[1]}:${m[2]}`);
  assert.deepEqual(tiers, ['300:10', '150:5', '50:2'], 'Đổi hạn mức thì sửa chữ trong ScanModes.tsx và clinicContent.ts');
  const ui = fs.readFileSync('src/features/clinic/ScanModes.tsx', 'utf8');
  assert.match(ui, /2 lượt mỗi ngày, 5 lượt khi đạt 150 điểm Trái Tim và 10 lượt khi đạt 300 điểm/);
});
