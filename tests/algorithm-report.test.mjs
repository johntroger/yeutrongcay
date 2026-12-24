import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { RUNS, histogram, reserveFor, simulate, summarizeRuns, triangular } from '../src/engines/report/algo/core.ts';
import { WORST_YEAR_FALL, priceSetting } from '../src/engines/report/algo/defaults.ts';
import { breakEvenSpec, seasonModel } from '../src/engines/report/algo/breakEvenReport.ts';
import { decade, weatherSpec } from '../src/engines/report/algo/weatherReport.ts';
import { supplySpec } from '../src/engines/report/algo/supplyReport.ts';
import { insuranceSpec } from '../src/engines/report/algo/insuranceReport.ts';
import { diversifySpec } from '../src/engines/report/algo/diversifyReport.ts';
import { averageProfit } from '../src/engines/simulation/weather.ts';
import { PRESETS } from '../src/data/breakEvenContent.ts';
import { INSURANCE_PRESETS } from '../src/data/insuranceContent.ts';
import { STAGGER_SAMPLE } from '../src/data/diversifyContent.ts';
import { WEATHER_PRESETS } from '../src/data/weatherYieldContent.ts';

const PRICE = { coffee: 78_000, pepper: 140_000, durian: 74_500, rice: 7_750 };
const farm = (id) => {
  const p = PRESETS.find((x) => x.id === id);
  return { cropId: id, cost: p.cost, kg: p.kg, price: PRICE[id] };
};
const inputs = [{ label: 'x', value: '1', edited: false }];
/** Đủ năm báo cáo cho mọi cây, viết theo ngôn ngữ đang bật */
function everySpec(lang) {
  const name = (id) => PRESETS.find((x) => x.id === id).name[lang];
  const list = [];
  for (const { id } of PRESETS) {
    const f = { ...farm(id), cropName: name(id), inputs };
    const w = WEATHER_PRESETS.find((x) => x.id === id);
    const q = INSURANCE_PRESETS.find((x) => x.id === id);
    list.push(breakEvenSpec({ ...f, tests: [] }), weatherSpec({ ...f, loss: w.lossPct, rise: 0 }));
    list.push(supplySpec({ ...f, cost: f.cost / f.kg, supply: 20, demand: 0, sensitivity: 1, sources: [] }));
    list.push(insuranceSpec({ ...f, loss: q.lossPct, premium: q.premium || 1e6, sum: q.sum || 2e7, sharePct: q.sharePct, supportPct: 0, sources: [] }));
  }
  const plan = (id) => ({ id, name: name(id), plan: farm(id) });
  const g = STAGGER_SAMPLE;
  for (const [a, b] of [['coffee', 'pepper'], ['rice', 'durian']]) list.push(diversifySpec({ a: plan(a), b: plan(b), share: 30, stagger: g, sources: [], inputs }));
  return list;
}
function inLanguage(lang, run) {
  globalThis.window = { location: { pathname: lang === 'vi' ? '/mo-phong' : `/${lang}/mo-phong` } };
  try {
    return run();
  } finally {
    delete globalThis.window;
  }
}

test('triangular draws stay in range and average (low + mode + high) / 3', () => {
  const x = simulate(RUNS, 1, (u) => triangular(u[0], -30, 0, 60));
  assert.ok(Math.min(...x) >= -30 && Math.max(...x) <= 60);
  assert.ok(Math.abs(summarizeRuns(x).mean - 10) < 0.7);
  assert.equal(triangular(0.3, 0, 0, 0), 0);
});

test('no spread gives exactly the break-even result, and results repeat', () => {
  const zero = { down: 0, up: 0 };
  const x = simulate(50, 3, seasonModel(100, 10, 15, { price: zero, yield: zero, cost: zero }));
  assert.ok(x.every((v) => Math.abs(v - 50) < 1e-9));
  const s = { price: { down: 30, up: 30 }, yield: { down: 20, up: 10 }, cost: { down: 10, up: 20 } };
  assert.deepEqual(simulate(200, 3, seasonModel(100, 10, 15, s)), simulate(200, 3, seasonModel(100, 10, 15, s)));
});

test('loss chance matches the exact triangular probability', () => {
  // Giá là yếu tố duy nhất: lỗ khi giá giảm quá 10% trong khoảng -30 đến +30. Xác suất đúng = 20² / (60 × 30)
  const zero = { down: 0, up: 0 };
  const r = summarizeRuns(simulate(RUNS, 3, seasonModel(90, 1, 100, { price: { down: 30, up: 30 }, yield: zero, cost: zero })));
  assert.ok(Math.abs(r.lossPct - (400 / 1800) * 100) < 1.5, String(r.lossPct));
});

test('histogram bins cover every trial, split at the anchor and never mix loss with profit', () => {
  const x = simulate(RUNS, 1, (u) => triangular(u[0], -40, 10, 90));
  for (const anchor of [0, 13]) {
    const bins = histogram(x, anchor);
    assert.ok(Math.abs(bins.reduce((a, b) => a + b.pct, 0) - 100) < 1e-6);
    assert.ok(bins.length >= 5 && bins.length <= 11, String(bins.length));
    assert.ok(bins.every((b) => !((b.from ?? -Infinity) < anchor && (b.to ?? Infinity) > anchor)));
  }
  assert.equal(histogram([5, 5, 5]).length, 1);
});

test('ten-year average agrees with the formula on the weather page', () => {
  const f = farm('coffee');
  const zero = { down: 0, up: 0 };
  const d = decade({ ...f, loss: 40, rise: 0, badYears: 3, lossSpread: zero, priceSpread: zero });
  const avg = d.totals.reduce((a, b) => a + b, 0) / d.totals.length / 10;
  const exact = averageProfit(f.cost, f.kg, f.price, 3, 40);
  assert.ok(Math.abs(avg / exact - 1) < 0.02, `${avg} ${exact}`);
  assert.equal(reserveFor([0, 0, 0]), 0);
});

test('default price falls match the World Bank series kept with the site', () => {
  const { series } = JSON.parse(fs.readFileSync(new URL('../public/market/world-seed.json', import.meta.url)));
  for (const { series: key, pct } of Object.values(WORST_YEAR_FALL)) {
    const s = series[key].slice(0, 60);
    const worst = Math.min(...s.slice(12).map((v, i) => v / s[i] - 1));
    assert.equal(Math.round(-worst * 100), pct, key);
  }
  // Giá trái vụ cao thì khoảng giảm phải tới được giá chính vụ. Giá đã thấp thì không giảm thêm vô lý
  assert.equal(priceSetting('durian', 74_500).down, 70);
  assert.equal(priceSetting('durian', 22_000).down, 30);
});

test('every report is complete and keeps each language pure', () => {
  const VN = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
  const CJK = /[\u4e00-\u9fff]/;
  for (const lang of ['vi', 'en', 'zh'])
    inLanguage(lang, () => {
      for (const spec of everySpec(lang)) {
        assert.equal(spec.missing, null);
        const doc = spec.build(spec.settings, spec.inputs);
        const text = JSON.stringify([doc, spec.settings], (k, v) => (k === 'url' ? undefined : v));
        assert.ok(doc.title && doc.headline && doc.summary && doc.figures.length === 4 && doc.parts.length >= 6);
        assert.doesNotMatch(text, /NaN|Infinity|undefined|null%/);
        if (lang !== 'vi') assert.doesNotMatch(text, VN);
        if (lang !== 'zh') assert.doesNotMatch(text, CJK);
        for (const p of doc.parts) for (const b of p.blocks) if (b.kind === 'table') assert.ok(b.rows.every((r) => r.length === b.head.length), p.title);
      }
    });
});

test('reports ask for missing figures instead of guessing', () => {
  const f = { ...farm('coffee'), cropName: 'x', inputs };
  assert.ok(breakEvenSpec({ ...f, kg: 0, tests: [] }).missing);
  assert.ok(insuranceSpec({ ...f, loss: 10, premium: 0, sum: 0, sharePct: 50, supportPct: 0, sources: [] }).missing);
  assert.ok(supplySpec({ ...f, cost: 0, supply: 0, demand: 0, sensitivity: 1, sources: [] }).missing);
});

test('insurance: a fair premium balances out, and dropping the premium only helps', () => {
  const f = { ...farm('coffee'), cropName: 'x', loss: 40, sum: 40_000_000, sharePct: 50, supportPct: 0, sources: [], inputs };
  // 2 năm trong 10 năm, trả 70% số lần, mỗi lần 20 triệu: 2,8 triệu mỗi năm
  const at = (premium) => {
    const s = insuranceSpec({ ...f, premium });
    return s.build(s.settings, inputs);
  };
  assert.equal(at(2_700_000).level, 'good');
  assert.notEqual(at(2_900_000).level, 'good');
  assert.equal(at(20_000_000).level, 'bad');
});
