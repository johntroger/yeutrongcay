import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as content from '../src/data/breakEvenContent.ts';
import * as supply from '../src/data/supplyDemandContent.ts';
import * as weather from '../src/data/weatherYieldContent.ts';
import * as insurance from '../src/data/insuranceContent.ts';
import { SUPPORT_STEPS, netPremium, paidYearsNeeded, payoutOf, tenYearBalance } from '../src/engines/simulation/insurance.ts';
import * as diversify from '../src/data/diversifyContent.ts';
import { failLimit, mixProfit, staggerGain } from '../src/engines/simulation/diversify.ts';
import { averageProfit, priceRiseToCover } from '../src/engines/simulation/weather.ts';
import { SENSITIVITY, futurePrice, supplyLimitPct } from '../src/engines/simulation/supplyDemand.ts';
import { averageSummary, breakEven, profitAt, toneOf } from '../src/engines/simulation/breakEven.ts';

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const seed = JSON.parse(read('public/market/prices-seed.json'));

test('Break-even: price, profit, cushion and grid agree with each other', () => {
  const r = breakEven(100, 10, 20);
  assert.deepEqual(r, { price: 10, profit: 100, returnPct: 100, cushionPct: 50 });
  assert.equal(profitAt(100, 10, 20, 0, -r.cushionPct), 0);
  assert.equal(profitAt(100, 10, 20, -r.cushionPct, 0), 0);
  const loss = breakEven(150, 10, 10);
  assert.equal(loss.profit, -50);
  assert.ok(Math.abs(profitAt(150, 10, 10, 0, -loss.cushionPct)) < 1e-9);
  for (const bad of [[0, 1, 1], [1, 0, 1], [1, 1, 0], [NaN, 1, 1]]) assert.equal(breakEven(...bad), null);
  assert.deepEqual([-50, -10, 0, 20, 80].map((p) => toneOf(p, 100)), ['loss-strong', 'loss', 'even', 'gain', 'gain-strong']);
});

test('Average price uses only days that list every grade', () => {
  const d = (date, prices) => ({ date, path: 'x.html', prices });
  const s = averageSummary([d('2026-12-02', { a: [10, 20] }), d('2026-12-01', { a: [10, 10], b: [30, 30] })], ['a', 'b']);
  assert.equal(s.latest.date, '2026-12-01');
  assert.equal(s.latest.mid, 20);
  assert.equal(averageSummary([], ['a']), null);
  assert.equal(averageSummary(seed.days, []), null);
});

test('Presets match the reported figures', () => {
  const p = Object.fromEntries(content.PRESETS.map((x) => [x.id, x]));
  assert.equal(p.pepper.cost / p.pepper.kg, 75_000);
  assert.ok(Math.abs(p.durian.cost / p.durian.kg - 33_000) < 200);
  // Vườn 1,2 ha trong bài báo lỗ khoảng 180 triệu khi bán loại A 29.000 và loại B 15.000
  const loss = profitAt(p.durian.cost, p.durian.kg, p.durian.pastPrices[0].price, 0, 0) * 1.2;
  assert.ok(Math.abs(loss + 180e6) < 15e6, loss);
  for (const x of content.PRESETS) {
    assert.ok(x.sources.length && x.sources.every((s) => s.url.startsWith('https://')), x.id);
    assert.ok(x.priceKeys.length ? averageSummary(seed.days, x.priceKeys) : x.price, x.id);
  }
});

test('Supply and demand: price moves the right way and matches the figures quoted on the page', () => {
  assert.equal(futurePrice(100, 0, 0, 1.7), 100);
  assert.equal(futurePrice(100, 30, 30, 1), 100);
  assert.ok(futurePrice(100, 20, 0, 1) < 100 && futurePrice(100, 0, 20, 1) > 100 && futurePrice(100, -100, 0, 1) < Infinity);
  const drop = (s) => Math.round(100 - futurePrice(100, 10, 0, s));
  assert.deepEqual([drop(SENSITIVITY.low), drop(SENSITIVITY.medium), drop(SENSITIVITY.high)], [5, 9, 15]);
  assert.ok(Math.abs(1 / SENSITIVITY.high - 0.59) < 0.01);
  // Sầu riêng 2025 đến 2026: 1,8 lên 2,08 triệu tấn, giá loại A 80.000 xuống 70.000
  const up = (2.08 / 1.8 - 1) * 100;
  assert.ok(Math.abs(futurePrice(80_000, up, 0, SENSITIVITY.medium) - 70_000) < 1_000);
  const limit = supplyLimitPct(100, 40, -10, 1.7);
  assert.ok(Math.abs(futurePrice(100, limit, -10, 1.7) - 40) < 1e-9);
  assert.equal(supply.SUPPLY_PRESETS[0].supplyPct, Math.round((200_000 / 129_500 - 1) * 100));
});

test('Weather: price rise to cover a loss and long-run average profit', () => {
  assert.equal(priceRiseToCover(0), 0);
  assert.equal(priceRiseToCover(50), 100);
  assert.equal(priceRiseToCover(100), null);
  const rise = priceRiseToCover(15);
  assert.ok(Math.abs(profitAt(100, 10, 20, -15, rise) - 100) < 1e-9);
  // Bình quân 10 năm phải khớp với cộng tay từng năm
  assert.ok(Math.abs(averageProfit(100, 10, 20, 3, 50) - (7 * profitAt(100, 10, 20, 0, 0) + 3 * profitAt(100, 10, 20, -50, 0)) / 10) < 1e-9);
  for (const p of weather.WEATHER_PRESETS) assert.ok(content.PRESETS.some((x) => x.id === p.id) && p.lossPct > 0 && p.lossPct < 100 && p.sources.length);
  assert.equal(weather.WEATHER_PRESETS.find((p) => p.id === 'rice').lossPct, (6 - 3) * 12);
});

test('Insurance: premium after support, payout and years needed to recover it', () => {
  assert.equal(netPremium(600_000, 50), 300_000);
  assert.ok(Math.abs(netPremium(600_000, 95) - 30_000) < 1e-6);
  assert.equal(payoutOf(8_000_000, 25), 2_000_000);
  assert.equal(tenYearBalance(600_000, 8_000_000, 1), 2_000_000);
  assert.equal(paidYearsNeeded(600_000, 8_000_000), 1);
  assert.equal(paidYearsNeeded(600_000, 2_000_000), 3);
  assert.equal(paidYearsNeeded(600_000, 0), null);
  assert.equal(paidYearsNeeded(600_000, 500_000), null);
  // Số năm báo ra phải đúng là năm đầu tiên không còn âm
  const n = paidYearsNeeded(700_000, 1_900_000);
  assert.ok(tenYearBalance(700_000, 1_900_000, n) >= 0 && tenYearBalance(700_000, 1_900_000, n - 1) < 0);
  for (const p of insurance.INSURANCE_PRESETS) assert.ok(content.PRESETS.some((x) => x.id === p.id) && (p.premium === 0) === (p.sources.length === 0) && (p.premium === 0) === (p.sum === 0));
  assert.equal(insurance.INSURANCE_PRESETS.find((p) => p.id === 'rice').sum, 16_000_000 / 2);
  for (const l of insurance.SUPPORT_LEVELS) assert.ok(SUPPORT_STEPS.includes(l.pct));
});

test('Diversify: mixed land and off-season sales', () => {
  const a = { cost: 100, kg: 10, price: 20 };
  const b = { cost: 50, kg: 5, price: 30 };
  assert.equal(mixProfit(a, b, 0, 0, 0), 100);
  assert.equal(mixProfit(a, b, 100, 0, 0), 100);
  assert.equal(mixProfit(a, b, 50, 50, 0), 50);
  // Cộng tay: 70% chính vụ, 30% trái vụ còn 60%
  assert.ok(Math.abs(staggerGain(1000, 20, 60, 30, 40) - (700 * 20 + 300 * 0.6 * 60 - 1000 * 20)) < 1e-6);
  const limit = failLimit(22_000, 65_000);
  assert.ok(Math.abs(staggerGain(1000, 22_000, 65_000, 30, limit)) < 1e-3);
  assert.equal(failLimit(30, 20), 0);
  const durian = content.PRESETS.find((p) => p.id === 'durian');
  assert.equal(diversify.STAGGER_SAMPLE.kg, durian.kg);
  assert.equal(diversify.STAGGER_SAMPLE.mainPrice, durian.pastPrices[0].price);
});

test('Simulation page is wired for crawlers, copy is clean in EN and ZH', () => {
  const og = read('api/og_render.php');
  for (const p of Object.values(content.SIM_PATHS)) {
    assert.ok(read('public/.htaccess').includes(`|${p.slice(1)}|`));
    assert.ok(read('api/sitemap.php').includes(`'${p}'`));
    assert.ok(read('src/App.tsx').includes(`path="${p}"`));
  }
  for (const v of [content.BREAKEVEN_SEO, supply.SUPPLY_SEO, weather.WEATHER_SEO, insurance.INSURANCE_SEO, diversify.DIVERSIFY_SEO].flatMap((s) => [...Object.values(s.title), ...Object.values(s.description)])) assert.ok(og.includes(`'${v}'`), v);
  const VN = /[\u00C0-\u00C3\u00C8-\u00CA\u00CC\u00CD\u00D2-\u00D5\u00D9\u00DA\u00DD\u00E0-\u00E3\u00E8-\u00EA\u00EC\u00ED\u00F2-\u00F5\u00F9\u00FA\u00FD\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01A0\u01A1\u01AF\u01B0\u1EA0-\u1EF9]/;
  const CJK = /[\u4e00-\u9fff]/;
  let seen = 0;
  const walk = (n) => {
    if (!n || typeof n !== 'object') return;
    if (typeof n.vi === 'string' && typeof n.en === 'string') {
      seen++;
      assert.ok(n.zh && !VN.test(n.en) && !CJK.test(n.en) && !VN.test(n.zh) && !CJK.test(n.vi), JSON.stringify(n));
    } else Object.values(n).forEach(walk);
  };
  walk({ ...content, ...supply, ...weather, ...insurance, ...diversify });
  assert.ok(seen > 40);
});
