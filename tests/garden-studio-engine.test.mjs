import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeVietnameseText,
  inferPlantZone,
  evaluatePlantCareStatus,
  filterAndSortGardenPlants,
  computeGardenAnalytics,
  build7DayCareForecast,
  buildGardenCareIcs,
  createGardenBackupPayload,
  parseGardenBackupPayload
} from '../src/engines/garden/gardenStudioEngine.ts';

const SAMPLE_GARDEN = {
  id: 'gdn-test-01',
  user_id: 'usr-test-1',
  user_name: 'Minh Garden',
  garden_name: 'Vườn Ban Công Thử Nghiệm',
  garden_type: 'balcony',
  city: 'TP. Hồ Chí Minh',
  description: 'Ban công hướng Đông Nam'
};

const NOW = new Date('2026-12-18T08:00:00Z');

const SAMPLE_PLANTS = [
  {
    id: 'gp-1',
    garden_id: 'gdn-test-01',
    plant_id: 'fruit-01',
    custom_name: 'Ổi Lê Đài Loan',
    species_name: 'Psidium guajava',
    planted_date: '2026-06-01',
    pot_type: 'Thùng xốp 50L sân thượng',
    current_status: 'fruiting',
    cover_image_url: '/logo.jpg',
    watering_interval_days: 2,
    fertilizing_interval_days: 14,
    last_watered_at: '2026-12-15',
    last_fertilized_at: '2026-12-01',
    moisture_level: 35,
    nutrient_level: 40,
    sunlight_level: 85,
    soil_level: 80,
    health_score: 75,
    growth_stage: 5,
    growth_exp: 1200,
    total_harvests: 2,
    passport_token_id: '42'
  },
  {
    id: 'gp-2',
    garden_id: 'gdn-test-01',
    plant_id: 'herb-01',
    custom_name: 'Húng Chanh Trị Ho',
    species_name: 'Plectranthus amboinicus',
    planted_date: '2026-11-10',
    pot_type: 'Chậu treo ban công 25cm',
    current_status: 'healthy',
    cover_image_url: '/logo.jpg',
    watering_interval_days: 1,
    fertilizing_interval_days: 10,
    last_watered_at: '2026-12-18',
    last_fertilized_at: '2026-12-15',
    moisture_level: 80,
    nutrient_level: 75,
    sunlight_level: 80,
    soil_level: 90,
    health_score: 96,
    growth_stage: 3,
    growth_exp: 360,
    total_harvests: 0
  },
  {
    id: 'gp-3',
    garden_id: 'gdn-test-01',
    custom_name: 'Cải Bẹ Xanh Mini',
    species_name: 'Brassica juncea',
    planted_date: '2026-12-01',
    pot_type: 'Chậu cửa sổ 18cm',
    current_status: 'recovering',
    cover_image_url: '/logo.jpg',
    watering_interval_days: 1,
    fertilizing_interval_days: 7,
    last_watered_at: '2026-12-16',
    last_fertilized_at: '2026-12-10',
    moisture_level: 45,
    nutrient_level: 60,
    sunlight_level: 55,
    soil_level: 75,
    health_score: 52,
    growth_stage: 2,
    growth_exp: 180,
    total_harvests: 0
  }
];

const SAMPLE_DIARIES = [
  {
    id: 'dir-1',
    garden_plant_id: 'gp-1',
    user_id: 'usr-test-1',
    entry_date: '2026-12-10',
    stage: 'Đậu quả non',
    note: 'Cây đậu quả đều',
    image_url: '/logo.jpg',
    status: 'visible'
  }
];

test('normalizeVietnameseText and filterAndSortGardenPlants support accentless search, zone & urgency sort', () => {
  assert.equal(normalizeVietnameseText('Ổi Lê Đài Loan Đỏ'), 'oi le dai loan do');

  const searchRes = filterAndSortGardenPlants(
    SAMPLE_PLANTS,
    { searchQuery: 'hung chanh' },
    {},
    'balcony',
    NOW
  );
  assert.equal(searchRes.length, 1);
  assert.equal(searchRes[0].id, 'gp-2');

  // Zone inference + explicit override
  assert.equal(inferPlantZone(SAMPLE_PLANTS[0], 'balcony'), 'rooftop');
  assert.equal(inferPlantZone(SAMPLE_PLANTS[1], 'balcony'), 'balcony_shaded');
  assert.equal(
    inferPlantZone(SAMPLE_PLANTS[2], 'balcony', { 'gp-3': 'balcony_sunny' }),
    'balcony_sunny'
  );

  // Filter by mature/NFT and urgency sort
  const nftRes = filterAndSortGardenPlants(
    SAMPLE_PLANTS,
    { statusFilter: 'nft' },
    {},
    'balcony',
    NOW
  );
  assert.equal(nftRes.length, 1);
  assert.equal(nftRes[0].id, 'gp-1');

  const urgencySorted = filterAndSortGardenPlants(
    SAMPLE_PLANTS,
    { sortBy: 'urgency' },
    {},
    'balcony',
    NOW
  );
  assert.equal(urgencySorted[0].id, 'gp-3', 'Recovering thirsty plant must rank first by urgency');
  assert.equal(urgencySorted[urgencySorted.length - 1].id, 'gp-2', 'Healthy hydrated plant ranks last');
});

test('computeGardenAnalytics computes bounded 0-100 health index, counts, breakdowns, and recommendations', () => {
  const analytics = computeGardenAnalytics(
    SAMPLE_PLANTS,
    SAMPLE_DIARIES,
    [
      {
        id: 'cl-1',
        createdAt: '2026-12-16T08:00:00Z',
        plantName: 'Cải Bẹ Xanh Mini',
        region: 'south',
        affectedParts: ['leaf_upper'],
        symptoms: ['yellow_leaf'],
        description: 'Vàng lá nhẹ',
        imageUrls: [],
        provider: 'builtin_engine',
        diagnosis: {
          disease_name: 'Thiếu đạm nhẹ',
          confidence: 80,
          severity: 'medium',
          primary_cause: 'Rửa trôi dinh dưỡng',
          organic_prescription: ['Bón phân trùn quế'],
          prevention: 'Bón định kỳ'
        },
        completedMilestones: [],
        status: 'treating'
      }
    ],
    12,
    'south',
    {},
    'balcony',
    NOW
  );

  assert.ok(analytics.overallHealthIndex >= 0 && analytics.overallHealthIndex <= 100);
  assert.ok(['thriving', 'stable', 'needs_attention', 'critical'].includes(analytics.healthTier));
  assert.equal(analytics.totalPlants, 3);
  assert.equal(analytics.thirstyCount, 2);
  assert.equal(analytics.hungryCount, 1);
  assert.equal(analytics.stressedCount, 1);
  assert.equal(analytics.matureCount, 1);
  assert.equal(analytics.totalHarvests, 2);
  assert.equal(analytics.mintedNftCount, 1);
  assert.equal(analytics.activeClinicCases, 1);
  assert.ok(analytics.speciesBreakdown.length >= 2);
  assert.ok(analytics.zoneBreakdown.length >= 2);
  assert.ok(analytics.smartRecommendations.length >= 1 && analytics.smartRecommendations.length <= 3);
  assert.equal(analytics.smartRecommendations[0].severity, 'urgent');
});

test('build7DayCareForecast generates exact 7-day rolling schedule with overdue tasks on Day 0', () => {
  const careGp1 = evaluatePlantCareStatus(SAMPLE_PLANTS[0], NOW);
  assert.equal(careGp1.needsWater, true);
  assert.equal(careGp1.needsFertilize, true);

  const forecast = build7DayCareForecast(SAMPLE_PLANTS, NOW);
  assert.equal(forecast.length, 7);
  assert.equal(forecast[0].dateIso, '2026-12-18');
  assert.equal(forecast[6].dateIso, '2026-12-24');

  // Day 0 has gp-1 & gp-3 overdue for water and fertilize
  const day0WaterIds = forecast[0].waterPlants.map((p) => p.plantId);
  assert.ok(day0WaterIds.includes('gp-1'));
  assert.ok(day0WaterIds.includes('gp-3'));

  const day0FertIds = forecast[0].fertilizePlants.map((p) => p.plantId);
  assert.ok(day0FertIds.includes('gp-1'));
  assert.ok(day0FertIds.includes('gp-3'));

  // gp-2 watered today with interval 1d -> next due on Day 1
  const day1WaterIds = forecast[1].waterPlants.map((p) => p.plantId);
  assert.ok(day1WaterIds.includes('gp-2'));
});

test('buildGardenCareIcs produces valid RFC 5545 iCalendar output with CRLF endings', () => {
  const forecast = build7DayCareForecast(SAMPLE_PLANTS, NOW);
  const ics = buildGardenCareIcs('Vườn Ban Công Thử Nghiệm', forecast, false);

  assert.ok(ics.includes('\r\n'), 'iCalendar output must use CRLF line endings');
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n'));
  assert.ok(ics.endsWith('END:VCALENDAR'));
  assert.ok(ics.includes('BEGIN:VEVENT\r\n'));
  assert.ok(ics.includes('DTSTART:20261218T070000\r\n'));
  assert.ok(ics.includes('SUMMARY:[Vườn Ban Công Thử Nghiệm]'));
});

test('createGardenBackupPayload and parseGardenBackupPayload handle round-trip and reject invalid JSON', () => {
  const payload = createGardenBackupPayload({
    garden: SAMPLE_GARDEN,
    plants: SAMPLE_PLANTS,
    diaries: SAMPLE_DIARIES,
    zonesMap: { 'gp-3': 'window_indoor' },
    harvestLogs: [
      {
        id: 'harv-1',
        plantId: 'gp-1',
        plantName: 'Ổi Lê Đài Loan',
        date: '2026-12-01',
        seedCount: 12,
        seedNameVi: 'Hạt giống tuyển Ổi Lê Đài Loan',
        seedNameEn: 'Selected Guava Seeds',
        heartsEarned: 120
      }
    ],
    exportedAt: '2026-12-18T08:00:00Z'
  });

  const json = JSON.stringify(payload);
  const parsed = parseGardenBackupPayload(json);
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.equal(parsed.payload.plants.length, 3);
    assert.equal(parsed.payload.diaries.length, 1);
    assert.equal(parsed.payload.zonesMap['gp-3'], 'window_indoor');
    assert.equal(parsed.payload.harvestLogs.length, 1);
  }

  const badVersion = parseGardenBackupPayload(JSON.stringify({ schema_version: 'unknown' }));
  assert.equal(badVersion.ok, false);

  const malformed = parseGardenBackupPayload('{not valid json');
  assert.equal(malformed.ok, false);
});
