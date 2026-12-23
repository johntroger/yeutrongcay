import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

process.env.TZ = 'Asia/Ho_Chi_Minh';
const { dayKey, toDayKey, addDays, daysBetween } = await import('../src/utils/dayKey.ts');
const care = await import('../src/engines/garden/gardenCareEngine.ts');
const weather = await import('../src/engines/garden/gardenWeatherEngine.ts');

const TODAY = '2026-12-23';
const plant = (x = {}) => ({
  id: 'p1', garden_id: 'g', custom_name: 'Húng quế', planted_date: '2026-12-01', current_status: 'healthy',
  last_watered_at: '2026-12-22', last_fertilized_at: '2026-12-20', watering_interval_days: 2, fertilizing_interval_days: 14, ...x,
});
const log = (x = {}) => ({ id: 'log-1', plant_id: 'p1', plant_name: 'Húng quế', care_type: 'water', date: TODAY, note: null, amount: null, unit: null, value_vnd: null, prev_date: null, ...x });

test('Day keys follow the local calendar, not UTC', () => {
  assert.equal(dayKey(new Date('2026-12-22T18:30:00Z')), '2026-12-23');
  assert.equal(toDayKey('2026-12-22T18:30:00Z'), '2026-12-23');
  assert.equal(toDayKey('2026-12-22 23:59:00'), '2026-12-22');
  assert.equal(toDayKey('2026-12-22'), '2026-12-22');
  for (const bad of ['', null, undefined, 'hôm qua', '2026-13-40']) assert.equal(toDayKey(bad), null);
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(daysBetween('2026-12-30', '2027-01-02'), 3);
});

test('Due tasks: overdue first, snooze hides until tomorrow, dormant plants are not fed', () => {
  const plants = [
    plant(),
    plant({ id: 'p2', custom_name: 'Ớt', last_watered_at: '2026-12-21' }),
    plant({ id: 'p3', custom_name: 'Cà', last_watered_at: '2026-12-15', last_fertilized_at: '2026-11-01' }),
    plant({ id: 'p4', custom_name: 'Sen đá', current_status: 'dormant', last_fertilized_at: '2026-01-01' }),
  ];
  assert.deepEqual(care.dueTasks(plants, TODAY).map((t) => [t.plant.id, t.type, t.overdueDays]), [['p3', 'water', 6], ['p2', 'water', 0], ['p3', 'fertilize', 38]]);
  const snoozed = { [care.snoozeKey('p3', 'water')]: '2026-12-24' };
  assert.equal(care.dueTasks(plants, TODAY, snoozed).length, 2);
  assert.equal(care.dueTasks(plants, '2026-12-24', snoozed).filter((t) => t.plant.id === 'p3').length, 2);
});

test('Logging care moves the schedule, back-dating does not pull it back, undo restores it', () => {
  const p = plant();
  const first = log({ prev_date: care.previousCareDate(p, 'water', TODAY, []) });
  const watered = care.applyCareToPlant(p, 'water', TODAY);
  assert.equal(watered.last_watered_at, TODAY);
  assert.equal(care.applyCareToPlant(watered, 'water', '2026-12-10').last_watered_at, TODAY);
  assert.equal(care.applyCareToPlant(p, 'prune', TODAY), p);

  const second = log({ id: 'log-2', prev_date: care.previousCareDate(watered, 'water', TODAY, [first]) });
  assert.equal(second.prev_date, '2026-12-22');
  assert.equal(care.revertCareOnPlant(watered, second, [first]).last_watered_at, TODAY);
  assert.equal(care.revertCareOnPlant(watered, first, []).last_watered_at, '2026-12-22');
  assert.equal(care.revertCareOnPlant(p, first, []), p);
});

test('Harvest estimate: only known crops, accents matter for one-word names', () => {
  for (const name of ['Cà chua bi ban công', '阳台樱桃番茄', 'Rau muống thùng xốp']) {
    const est = care.estimateHarvest(plant({ custom_name: name }), TODAY);
    assert.ok(est, name);
    assert.ok(est.fromKey <= est.toKey);
    assert.equal(est.daysLeft, daysBetween(TODAY, est.fromKey));
    assert.ok(est.progress >= 0 && est.progress <= 100);
  }
  for (const name of ['Cây của tôi', 'Sen đá', 'Tỏi lào', '多肉植物']) assert.equal(care.estimateHarvest(plant({ custom_name: name }), TODAY), null, name);
});

test('Ledger adds up one year and keeps units apart', () => {
  const l = care.summarizeLedger([
    log({ care_type: 'harvest', amount: 1.5, unit: 'kg', value_vnd: 60000 }),
    log({ care_type: 'harvest', amount: 250, unit: 'g', date: '2026-01-05' }),
    log({ care_type: 'harvest', amount: 3, unit: 'bunch' }),
    log({ care_type: 'expense', value_vnd: 85000, date: '2026-10-02' }),
    log(),
    log({ care_type: 'harvest', amount: 9, unit: 'kg', date: '2025-12-31' }),
  ], 2026);
  assert.deepEqual([l.harvestKg, l.bunches, l.harvestValue, l.expense, l.harvestCount, l.careCount], [1.75, 3, 60000, 85000, 3, 1]);
  assert.deepEqual(l.months[11], { value: 60000, expense: 0 });
  assert.deepEqual(l.months[9], { value: 0, expense: 85000 });
  assert.equal(l.byPlant.length, 1);
});

test('CSV neutralises formulas and escapes quotes; damaged logs are dropped', () => {
  const csv = care.careLogsToCsv([log({ plant_name: '=HYPERLINK("x")', note: '-1' })], ['Ngày'], () => ({ type: 'Tưới', unit: '' }));
  assert.ok(csv.startsWith('\uFEFF"Ngày"\r\n'));
  assert.ok(csv.includes(`"'=HYPERLINK(""x"")"`) && csv.includes(`"'-1"`));
  assert.equal(care.cleanCareLogs([log(), null, 5, { id: 'x' }, log({ date: '23/12/2026' }), log({ care_type: 'hack' })]).length, 1);
  assert.deepEqual(care.cleanCareLogs('x'), []);
});

test('Weather: finds the province a person typed and gives tips by exposure', () => {
  const slug = (q) => weather.findWeatherPlace(q)?.slug;
  assert.equal(slug('TP. Hồ Chí Minh'), slug('HCM'));
  assert.equal(slug('Quận 3, TP Hồ Chí Minh'), slug('HCM'));
  assert.ok(slug('Hà Nội') && slug('ha noi') === slug('Hà Nội'));
  assert.equal(weather.findWeatherPlace('Paris'), null);
  assert.equal(weather.findWeatherPlace(''), null);

  const day = (x) => ({ date: TODAY, tmin: 22, tmax: 30, rain_mm: 0, symbol: 'cloudy', ...x });
  assert.deepEqual(weather.weatherTips([day({ rain_mm: 8 })], ['rooftop']), ['rain_check']);
  assert.deepEqual(weather.weatherTips([day({ rain_mm: 8 })], ['balcony_sun']), []);
  assert.deepEqual(weather.weatherTips([day({ rain_mm: 40, tmax: 36 })], []), ['heavy_rain', 'hot']);
  assert.deepEqual(weather.weatherTips([day({}), day({}), day({ tmin: 5 })], []), []);
  assert.equal(weather.isGardenWeather({ place: 'x', days: [day({ tmax: 'x' })] }), false);
});

test('The server knows exactly the places the page can ask for', () => {
  const file = JSON.parse(fs.readFileSync(new URL('../api/weather_places.json', import.meta.url), 'utf8'));
  assert.deepEqual(file, weather.allWeatherPlaces());
});

const php = spawnSync('php', ['-v']).status === 0;
test('Forecast reader: Vietnamese days, partial days dropped, old data kept when the source fails', { skip: !php && 'php not installed' }, () => {
  const r = spawnSync('php', [fileURLToPath(new URL('fixtures/garden_weather_test.php', import.meta.url))], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
});
