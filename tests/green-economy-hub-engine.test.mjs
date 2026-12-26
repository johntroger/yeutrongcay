import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadEditorialData } from '../scripts/lib/loadEditorialData.mjs';
import {
  GREEN_ECONOMY_MODELS,
  calculateSmallBatchUnitCost,
  filterHubArticles,
  getSiloComparisonRows,
  normalizeVietnameseText,
  scoreModelsForProfile,
  simulateGreenEconomyScenario
} from '../src/engines/monetization/greenEconomyHubEngine.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

test('GREEN_ECONOMY_MODELS integrity: 7 valid models, real categorySlugs, compliance & pilot checklists', async () => {
  const { monetizationCategories } = await loadEditorialData();
  const modelList = Object.values(GREEN_ECONOMY_MODELS);
  assert.equal(modelList.length, 7);

  const validSlugs = new Set(monetizationCategories.map((c) => c.slug));

  for (const model of modelList) {
    assert.ok(model.titleVi.length > 0 && model.titleEn.length > 0);
    assert.ok(model.complianceNotesVi.length >= 2 && model.complianceNotesEn.length >= 2);
    assert.ok(model.pilotChecklistVi.length >= 5 && model.pilotChecklistEn.length >= 5);
    assert.ok(model.capexPerUnitVnd > 0);
    if (model.id !== 'self_sufficient') {
      assert.ok(model.categorySlug && validSlugs.has(model.categorySlug), `Invalid categorySlug for ${model.id}`);
    } else {
      assert.equal(model.categorySlug, null);
    }
  }

  const comparison = getSiloComparisonRows();
  assert.equal(comparison.length, 6);
});

test('simulateGreenEconomyScenario computes CAPEX, OPEX, spoilage, scenario ordering, and overload warnings', () => {
  const baseInput = {
    modelId: 'nursery',
    areaSqm: 2,
    unitCount: 30,
    scenarioPreset: 'base',
    lossRatePct: 18,
    useCircularCompost: false,
    includePackagingDelivery: true,
    hoursPerWeek: 5
  };

  const conservative = simulateGreenEconomyScenario({
    ...baseInput,
    scenarioPreset: 'conservative'
  });
  const base = simulateGreenEconomyScenario(baseInput);
  const optimistic = simulateGreenEconomyScenario({
    ...baseInput,
    scenarioPreset: 'optimistic'
  });

  assert.equal(base.capexVnd, 30 * GREEN_ECONOMY_MODELS.nursery.capexPerUnitVnd);
  assert.equal(base.cashflowSeries.length, 12);
  assert.equal(
    base.cashflowSeries[11].cumulativeVnd,
    -base.capexVnd + 12 * base.monthlyNetVnd
  );

  assert.ok(conservative.monthlyNetVnd < base.monthlyNetVnd);
  assert.ok(base.monthlyNetVnd < optimistic.monthlyNetVnd);

  // Compost toggle reduces input OPEX by 20%
  const withCompost = simulateGreenEconomyScenario({
    ...baseInput,
    useCircularCompost: true
  });
  assert.ok(withCompost.inputsOpexVnd < base.inputsOpexVnd);

  // Overload warning when hoursPerWeek is very low on balcony_service
  const overloaded = simulateGreenEconomyScenario({
    modelId: 'balcony_service',
    areaSqm: 4,
    unitCount: 4,
    scenarioPreset: 'base',
    lossRatePct: 10,
    useCircularCompost: false,
    includePackagingDelivery: true,
    hoursPerWeek: 2
  });
  assert.equal(overloaded.capacityStatus, 'overloaded');
  assert.ok(overloaded.warningsVi.length > 0);
});

test('scoreModelsForProfile ranks matching models first and respects sunlight/goal constraints', () => {
  const zeroWasteLowSun = scoreModelsForProfile({
    areaSqm: 2,
    sunlightLevel: 'low',
    hoursPerWeek: 3,
    budgetVnd: 500000,
    primaryGoal: 'zero_waste',
    housingType: 'apartment_balcony'
  });
  assert.equal(zeroWasteLowSun.length, 7);
  assert.equal(zeroWasteLowSun[0].model.id, 'circular');

  const smartIot = scoreModelsForProfile({
    areaSqm: 4,
    sunlightLevel: 'medium',
    hoursPerWeek: 3,
    budgetVnd: 1200000,
    primaryGoal: 'automation',
    housingType: 'apartment_balcony'
  });
  assert.equal(smartIot[0].model.id, 'smart_agri');

  for (let i = 1; i < smartIot.length; i++) {
    assert.ok(smartIot[i - 1].score >= smartIot[i].score);
    assert.ok(smartIot[i].score >= 0 && smartIot[i].score <= 100);
  }
});

test('calculateSmallBatchUnitCost accurately factors spoilage and owner labor', () => {
  const res = calculateSmallBatchUnitCost({
    batchMaterialCostVnd: 100000,
    packagingCostVnd: 40000,
    utilityDeliveryCostVnd: 20000,
    laborHours: 2,
    hourlyRateVnd: 50000,
    totalUnitsProduced: 10,
    spoilageUnits: 2,
    targetUnitPriceVnd: 40000
  });

  assert.equal(res.sellableUnits, 8);
  assert.equal(res.totalDirectCostVnd, 160000);
  assert.equal(res.laborCostVnd, 100000);
  assert.equal(res.totalCostInclLaborVnd, 260000);
  assert.equal(res.unitCostExclLaborVnd, 20000);
  assert.equal(res.unitCostInclLaborVnd, 32500);
  assert.equal(res.estimatedGrossRevenueVnd, 320000);
  assert.equal(res.batchNetInclLaborVnd, 60000);
  assert.equal(res.breakEvenUnits, 7);
});

test('normalizeVietnameseText and filterHubArticles support accentless search across real monetization metadata', async () => {
  assert.equal(normalizeVietnameseText('Đinh Lăng Nếp & Trùn Quế'), 'dinh lang nep & trun que');

  const raw = await fs.readFile(path.join(REPO_ROOT, 'api', 'monetization_metadata.json'), 'utf8');
  const parsed = JSON.parse(raw);
  const articles = Object.entries(parsed.articles).map(([key, meta]) => {
    const [categorySlug, slug] = key.split('/');
    return {
      id: key,
      path: `/${key}`,
      categorySlug,
      slug,
      title: meta.title,
      description: meta.description,
      image: meta.image,
      lastmod: meta.lastmod || '2026-11-08'
    };
  });

  assert.ok(articles.length >= 144);

  const vermiHits = filterHubArticles(articles, {
    categorySlug: 'kinh-te-tuan-hoan',
    searchQuery: 'trun que',
    sortBy: 'newest'
  });
  assert.ok(vermiHits.length >= 1, 'Expected vermicompost hits with accentless search');
  assert.ok(vermiHits.every((a) => a.categorySlug === 'kinh-te-tuan-hoan'));

  const nurseryIds = Object.keys(parsed.articles).filter((id) => id.startsWith('vuon-uom-nhan-giong/'));
  assert.ok(nurseryIds.length > 0, 'Expected nursery articles in metadata');
  const nurseryHits = filterHubArticles(articles, {
    categorySlug: 'vuon-uom-nhan-giong',
    sortBy: 'title_asc'
  });
  assert.equal(nurseryHits.length, nurseryIds.length);
  assert.deepEqual(nurseryHits.map((article) => article.id).sort(), nurseryIds.sort());
});
