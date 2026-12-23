import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { CROPS, CROP_SOURCES, GENERAL_SOURCES, REGION_CLIMATE } from '../src/data/cropCalendar.ts';
import * as content from '../src/data/cropCalendarContent.ts';
import { SEASONAL_CALENDAR_DATA } from '../src/data/seasonalCalendar.ts';
import { REGIONAL_GUIDES_EN, localizeMonthData } from '../src/data/seasonalCalendarEn.ts';
import { SEED_PLANTS } from '../src/data/plants.ts';
import { evaluatePlantSeasonality } from '../src/utils/gardenSeasonalIntegration.ts';
import {
  REGIONS, MONTHS, addDays, buildIcs, cropSteps, daysBetween, googleCalendarUrl, harvestMonths, monthPlan,
  nextBestMonth, planForTarget, sowLevel, yearForMonth,
} from '../src/engines/calendar/cropCalendarEngine.ts';
import { currentSolarTerm, nextTet, solarToLunar, solarTermsInMonth, tetDate } from '../src/utils/lunarCalendar.ts';

const VN = /[\u00C0-\u00C3\u00C8-\u00CA\u00CC\u00CD\u00D2-\u00D5\u00D9\u00DA\u00DD\u00E0-\u00E3\u00E8-\u00EA\u00EC\u00ED\u00F2-\u00F5\u00F9\u00FA\u00FD\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01A0\u01A1\u01AF\u01B0\u1EA0-\u1EF9]/;
const CJK = /[\u4e00-\u9fff]/;
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const crop = (id) => CROPS.find((c) => c.id === id);

function collectL10n(node, out = []) {
  if (node && typeof node === 'object') {
    if (typeof node.vi === 'string' && typeof node.en === 'string') out.push(node);
    else Object.values(node).forEach((v) => collectL10n(v, out));
  }
  return out;
}

test('Lunar calendar: Tet, lunar dates, leap months and solar terms match published dates', () => {
  const tets = { 2024: '2024-02-10', 2025: '2025-01-29', 2026: '2026-02-17', 2027: '2027-02-06', 2028: '2028-01-26', 2030: '2030-02-02' };
  for (const [y, d] of Object.entries(tets)) assert.equal(iso(tetDate(Number(y))), d);
  const { day, month } = solarToLunar(new Date(2026, 11, 23));
  assert.deepEqual([day, month], [15, 11]);
  assert.equal(solarToLunar(new Date(2025, 6, 25)).leap, true);
  assert.equal(iso(nextTet(new Date(2027, 1, 6))), '2027-02-06');
  assert.equal(iso(nextTet(new Date(2027, 1, 7))), '2028-01-26');
  for (let y = 2024; y <= 2032; y++) {
    const all = MONTHS.flatMap((m) => solarTermsInMonth(y, m));
    assert.equal(all.length, 24, `year ${y}`);
    assert.equal(new Set(all.map((x) => x.index)).size, 24, `year ${y}`);
  }
  const now = currentSolarTerm(new Date(2026, 11, 23));
  assert.equal(now.index, 18);
  assert.equal(now.next.index, 19);
});

test('Crops: valid schedules, sources and plant links', () => {
  assert.equal(new Set(CROPS.map((c) => c.id)).size, CROPS.length);
  for (const c of CROPS) {
    for (const r of REGIONS) assert.match(c.sow[r], /^[012]{12}$/, `${c.id} ${r}`);
    assert.ok(c.days[0] <= c.days[1] && c.pot > 0 && c.sun > 0, c.id);
    for (const [r, s] of Object.entries(c.src ?? {})) assert.ok(REGIONS.includes(r) && CROP_SOURCES[s], c.id);
    if (c.plant) {
      const plant = SEED_PLANTS.find((p) => p.id === c.plant.id);
      assert.ok(plant, `${c.id}: ${c.plant.id}`);
      assert.equal(c.plant.path, `${{ herb: '/thao-duoc', fruit: '/cay-an-trai' }[plant.category]}/${plant.slug}`);
    }
  }
  for (const s of [...Object.values(CROP_SOURCES), ...GENERAL_SOURCES]) assert.match(s.url, /^https:\/\//);
  for (const r of REGIONS) for (const k of ['mean', 'low', 'high', 'rain']) assert.equal(REGION_CLIMATE[r][k].length, 12);
});

test('Crops: published windows are respected', () => {
  assert.equal(sowLevel(crop('khoai-tay'), 'north', 11), 2);
  assert.equal(sowLevel(crop('khoai-tay'), 'north', 12), 0);
  assert.equal(sowLevel(crop('ca-chua-bi'), 'north', 9), 2);
  assert.equal(sowLevel(crop('rau-den'), 'north', 12), 0);
  assert.equal(sowLevel(crop('rau-den'), 'south', 12), 2);
});

test('Every region and month offers something to sow', () => {
  for (const r of REGIONS) for (const m of MONTHS) {
    const p = monthPlan(r, m);
    assert.ok(p.best.length + p.possible.length >= 3, `${r} ${m}`);
  }
});

test('Engine: harvest months, next best month and last call', () => {
  assert.ok(harvestMonths(crop('khoai-tay'), 'north').has(2));
  assert.equal(nextBestMonth(crop('khoai-tay'), 'south', 1), null);
  assert.equal(nextBestMonth(crop('rau-muong'), 'north', 12), 3);
  assert.ok(monthPlan('north', 11).lastCall.has('khoai-tay'));
});

test('Engine: Tet planner counts back from the target and skips off-season crops', () => {
  const today = new Date(2026, 11, 23);
  const plans = planForTarget('north', new Date(2027, 1, 6), today);
  const byId = Object.fromEntries(plans.map((p) => [p.crop.id, p]));
  assert.equal(byId['cai-ngot'].status, 'now');
  assert.equal(iso(byId['cai-ngot'].sowUntil), '2026-12-28');
  assert.equal(byId['rau-muong'], undefined);
  assert.equal(byId['cai-bap']?.status ?? 'late', 'late');
});

test('Engine: steps, day math and year rollover', () => {
  const steps = cropSteps(crop('xa-lach'), new Date(2026, 11, 23));
  assert.deepEqual(steps.map((s) => s.key), ['sow', 'transplant', 'feed', 'harvest']);
  assert.equal(iso(steps[3].from), '2027-01-27');
  for (const c of CROPS) {
    const s = cropSteps(c, new Date(2026, 0, 1));
    assert.ok(daysBetween(s[1].to, s[2].from) >= 0 && daysBetween(s[2].from, s[3].to) >= 0, c.id);
  }
  assert.equal(yearForMonth(12, new Date(2026, 11, 23)), 2026);
  assert.equal(yearForMonth(1, new Date(2026, 11, 23)), 2027);
  assert.equal(iso(addDays(new Date(2026, 11, 31), 1)), '2027-01-01');
});

test('iCalendar: all-day events, escaping and 75-byte folding', () => {
  const ics = buildIcs([{ uid: 'a', date: new Date(2026, 11, 31), title: 'Thu hoạch cải, xà lách; rau mùi', description: `Dòng 1\n${'Tưới cây buổi sáng '.repeat(10)}` }]);
  assert.ok(ics.includes('DTSTART;VALUE=DATE:20261231') && ics.includes('DTEND;VALUE=DATE:20270101'));
  assert.ok(ics.includes('SUMMARY:Thu hoạch cải\\, xà lách\\; rau mùi'));
  for (const line of ics.split('\r\n')) assert.ok(Buffer.byteLength(line) <= 75, line);
  assert.ok(ics.replace(/\r\n /g, '').includes('Dòng 1\\nTưới cây'));
  const url = new URL(googleCalendarUrl({ date: new Date(2026, 10, 9), title: 'T', description: 'D' }));
  assert.equal(url.searchParams.get('dates'), '20261109/20261110');
});

test('Calendar content is complete and pure in all three languages', () => {
  const entries = collectL10n([CROPS, REGION_CLIMATE, content, MONTHS.map(content.monthName), MONTHS.map(content.monthShort)]);
  assert.ok(entries.length > 100);
  for (const { vi, en, zh } of entries) {
    assert.ok(vi && en && zh, JSON.stringify({ vi, en, zh }));
    assert.ok(!CJK.test(vi), vi);
    assert.ok(!VN.test(en) && !CJK.test(en), en);
    assert.ok(!VN.test(zh), zh);
  }
  for (const s of [...Object.values(CROP_SOURCES), ...GENERAL_SOURCES]) assert.ok(!VN.test(s.titleEn + s.sourceEn), s.titleEn);
  for (const x of content.SOLAR_TERMS_ZH) assert.ok(CJK.test(x.name) && !VN.test(x.name + x.advice));
});

test('Monthly guides: EN and ZH match the Vietnamese task lists and never leak Vietnamese', () => {
  const zh = JSON.parse(fs.readFileSync(new URL('../public/i18n/zh/calendar.zh.json', import.meta.url), 'utf8')).months;
  for (const m of MONTHS) {
    const en = localizeMonthData(SEASONAL_CALENDAR_DATA[m], 'en');
    assert.ok(!VN.test(en.title_en + en.solar_term_en));
    for (const r of REGIONS) {
      const n = SEASONAL_CALENDAR_DATA[m].regions[r].tasks.length;
      assert.equal(REGIONAL_GUIDES_EN[m][r].tasks.length, n, `en ${m} ${r}`);
      assert.equal(zh[m].regions[r].tasks.length, n, `zh ${m} ${r}`);
      assert.ok(!VN.test(JSON.stringify(en.regions[r])), `${m} ${r}`);
      assert.deepEqual(en.regions[r].recommended_plant_ids, SEASONAL_CALENDAR_DATA[m].regions[r].recommended_plant_ids);
    }
  }
  assert.equal(localizeMonthData(SEASONAL_CALENDAR_DATA[3], 'vi'), SEASONAL_CALENDAR_DATA[3]);
});

test('Garden season advice in English never leaks Vietnamese', () => {
  for (const plant of SEED_PLANTS) for (const r of REGIONS) for (const m of [1, 6]) {
    const e = evaluatePlantSeasonality(plant, m, r);
    assert.ok(!VN.test(`${e.regionalAdviceEn}${e.warningEn ?? ''}`), plant.id);
  }
});

test('Calendar page is wired for crawlers', () => {
  const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
  assert.ok(read('public/.htaccess').includes('|lich-nong-vu|'));
  assert.ok(read('api/sitemap.php').includes("'/lich-nong-vu'"));
  const og = read('api/og_render.php');
  for (const v of [...Object.values(content.CALENDAR_SEO.title), ...Object.values(content.CALENDAR_SEO.description)]) assert.ok(og.includes(`'${v}'`), v);
});
