import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { quantile, sharePct } from '../src/engines/report/algo/core.ts';
import { canResample, fertilizerPlans, monthWindows, pointDaysAgo, positionPct, resamplePrices, worstDrawdown } from '../src/engines/report/algo/history.ts';
import { missingOf } from '../src/engines/report/algo/kit.ts';
import { pricesSpec } from '../src/engines/report/algo/pricesReport.ts';
import { worldSpec } from '../src/engines/report/algo/worldReport.ts';
import { oversupplySpec, rushRanges } from '../src/engines/report/algo/oversupplyReport.ts';
import { adviceOf, fertilizerSpec } from '../src/engines/report/algo/fertilizerReport.ts';
import { pointsOf } from '../src/engines/market/priceEngine.ts';
import { worldPoints } from '../src/engines/market/worldEngine.ts';
import { MARKET_CROPS, OVERSUPPLY_CASES, RISK_QUESTIONS } from '../src/data/marketContent.ts';
import { FERTILIZER_REFS, WORLD_CROPS } from '../src/data/marketInputs.ts';

const read = (f) => JSON.parse(fs.readFileSync(new URL(`../public/market/${f}`, import.meta.url)));
const prices = read('prices-seed.json');
const world = read('world-seed.json');
const pt = (date, mid) => ({ date, path: '', lo: mid, hi: mid, mid });
const months = (values) => values.map((v, i) => pt(`${2022 + Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, '0')}-01`, v));
const src = [{ name: 'x', url: 'https://example.com' }];
const picker = { label: 'x', value: 'x', options: [], onPick: () => {} };

function inLanguage(lang, run) {
  globalThis.window = { location: { pathname: lang === 'vi' ? '/thi-truong' : `/${lang}/thi-truong` } };
  try {
    return run();
  } finally {
    delete globalThis.window;
  }
}
const pricesFor = (crop, rowKey, lang) =>
  pricesSpec({ cropId: crop.id, cropName: crop.name[lang], rows: crop.series.map((s) => ({ key: s.key, label: s.label[lang], points: pointsOf(prices.days, s.key) })), rowKey, world: crop.id === 'coffee' ? worldPoints(world, 'coffee-robusta') : undefined, day: (d) => d, sources: src });
const worldFor = (key, lang) =>
  worldSpec({ rows: WORLD_CROPS.map((c) => ({ key: c.key, name: c.name[lang], points: worldPoints(world, c.key) })), key, spec: 'x', show: (n) => n.toFixed(2), month: (d) => d.slice(0, 7), source: src[0] });
const answersOf = (v) => Object.fromEntries(RISK_QUESTIONS.map((q, i) => [q.id, typeof v === 'function' ? v(i) : v]));
const oversupplyFor = (answers, lang, price = 72_600, cost = 40_000, signal = { trend: 'falling', pct: -22 }) =>
  oversupplySpec({ cropId: 'coffee', cropName: MARKET_CROPS[0].name[lang], price, priceNote: 'x', cost, signal, questions: RISK_QUESTIONS.map((q) => ({ id: q.id, q: q.q[lang], tip: q.tip[lang] })), answers, picker, sources: src });
const fertilizerFor = (ref, lang, quote = 0) =>
  fertilizerSpec({ id: ref.id, name: ref.name[lang], ref, refDate: '17/12', quote, mix: (ref.id.startsWith('npk') ? [['urea', 0.3], ['dap', 0.5], ['kcl', 0.2]] : [[ref.id === 'kali' ? 'kcl' : ref.id, 1]]).map(([k, weight]) => ({ name: k, points: worldPoints(world, k), weight })), outlook: { name: 'DAP', pct: -18, year: 2027 }, month: (d) => d.slice(0, 7), picker, sources: src });
const build = (spec, change = {}) => spec.build(spec.settings.map((s) => (s.key in change ? { ...s, value: change[s.key] } : s)), spec.inputs);

test('month windows compare exact months and skip gaps', () => {
  const p = months([100, 110, 121, 60]);
  assert.deepEqual(monthWindows(p, 1).map((w) => Math.round(w.pct)), [10, 10, -50]);
  assert.deepEqual(monthWindows([p[0], p[1], p[3]], 1).map((w) => Math.round(w.pct)), [10]);
});

test('drawdown, position and lookback', () => {
  const p = months([100, 200, 150, 80, 120]);
  const d = worstDrawdown(p);
  assert.equal(Math.round(d.pct), -60);
  assert.equal(d.from.mid, 200);
  assert.equal(d.to.mid, 80);
  assert.equal(positionPct(p), 50);
  assert.equal(worstDrawdown(months([1, 2, 3])).pct, 0);
  assert.equal(pointDaysAgo(p, 30).mid, 80);
  assert.equal(pointDaysAgo(p, 999), null);
});

test('resampled prices repeat, carry no trend by default and follow the trend when told to', () => {
  const coffee = pointsOf(prices.days, 'coffee-daklak');
  const now = coffee.at(-1).mid;
  const flat = resamplePrices(coffee, 30);
  assert.deepEqual(flat, resamplePrices(coffee, 30));
  assert.ok(Math.abs(quantile(flat, 0.5) / now - 1) < 0.03);
  const [keep, flip] = ['keep', 'flip'].map((d) => quantile(resamplePrices(coffee, 30, d), 0.5));
  assert.ok(keep < now && flip > now, `${keep} ${flip}`);
  // Giá tăng đều thì đi tiếp đúng nhịp đó
  const steady = Array.from({ length: 41 }, (_, i) => pt(new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10), 100 * 1.01 ** i));
  assert.ok(resamplePrices(steady, 10, 'keep').every((v) => Math.abs(v / (100 * 1.01 ** 50) - 1) < 1e-9));
});

test('a price that barely moves is not simulated', () => {
  assert.equal(canResample(pointsOf(prices.days, 'coffee-daklak')), true);
  const still = Array.from({ length: 40 }, (_, i) => pt(new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10), 95));
  assert.equal(canResample(still), false);
  const spec = pricesSpec({ cropId: 'durian', cropName: 'x', rows: [{ key: 'a', label: 'a', points: still }], rowKey: 'a', day: (d) => d, sources: src });
  assert.doesNotMatch(JSON.stringify(build(spec)), /NaN|Infinity|undefined/);
  assert.doesNotMatch(JSON.stringify(build(pricesSpec({ cropId: 'durian', cropName: 'x', rows: [{ key: 'a', label: 'a', points: still.slice(0, 1) }], rowKey: 'a', day: (d) => d, sources: src }))), /NaN|Infinity|undefined/);
});

test('fertilizer plans: exact costs on a simple series', () => {
  const r = fertilizerPlans([{ points: months([100, 120, 90]), weight: 1 }], 1000, 1, 1, 2);
  assert.deepEqual(r.wait.map(Math.round), [1200, 750]);
  assert.deepEqual(r.split.map(Math.round), [1100, 875]);
  assert.equal(r.now, 1010);
  assert.ok(fertilizerPlans([{ points: months([100, 120, 90]), weight: 1 }], 1000, 1, 0, 0).wait.every((v) => v === 1000));
  assert.deepEqual([80, 50, 20].map(adviceOf), ['early', 'split', 'later']);
});

test('world report counts the same falls as the raw series', () => {
  const p = worldPoints(world, 'cocoa');
  const share = sharePct(monthWindows(p, 12).map((w) => w.pct), (v) => v <= -20);
  assert.ok(share > 0);
  const doc = inLanguage('en', () => build(worldFor('cocoa', 'en'), { months: 12 }));
  assert.ok(doc.headline.includes(`${Math.round(share)}%`), doc.headline);
});

test('more warning answers never lower the oversupply risk', () => {
  const none = rushRanges(answersOf('no'));
  const all = rushRanges(answersOf('yes'));
  assert.ok(all.supplyUp > none.supplyUp && all.demandDown > none.demandDown);
  const chanceOf = (a) => Number.parseInt(inLanguage('en', () => build(oversupplyFor(a, 'en', 60_000, 45_000)).figures[1].value).replace(/\D/g, ''), 10);
  assert.ok(chanceOf(answersOf('yes')) > chanceOf(answersOf('no')));
  // 7 dấu hiệu thì luôn là rủi ro cao, dù giá còn rất xa giá thành
  assert.equal(build(oversupplyFor(answersOf('yes'), 'vi', 900_000, 1_000)).level, 'bad');
  assert.equal(build(oversupplyFor(answersOf('no'), 'vi', 30_000, 40_000)).level, 'bad');
});

test('real price falls quoted in the oversupply report match the press cases on the page', () => {
  const vi = (id) => OVERSUPPLY_CASES.find((c) => c.id === id);
  assert.match(vi('jackfruit').price.vi, /45\.000 đến 60\.000 .* 5\.000/);
  assert.match(vi('jackfruit').why.vi, /40\.000 ha .* 84\.000 ha/);
  assert.match(vi('chili').price.vi, /50\.000 .* 5\.000 đến 7\.000/);
});

test('oversupply report waits for all answers and both prices', () => {
  const at = (spec) => missingOf(spec, spec.settings);
  assert.ok(at(oversupplyFor({}, 'vi')));
  assert.ok(at(oversupplyFor(answersOf('no'), 'vi', 0, 0)));
  assert.equal(at(oversupplyFor(answersOf('no'), 'vi')), null);
});

test('every market report is complete and keeps each language pure', () => {
  const VN = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
  const CJK = /[\u4e00-\u9fff]/;
  for (const lang of ['vi', 'en', 'zh'])
    inLanguage(lang, () => {
      const docs = [
        ...MARKET_CROPS.flatMap((c) => c.series.flatMap((s) => [{}, { kg: 1500, cost: 60_000 }].map((x) => [pricesFor(c, s.key, lang), x]))),
        ...WORLD_CROPS.flatMap((c) => [{}, { months: 24, limit: 95 }].map((x) => [worldFor(c.key, lang), x])),
        ...['yes', 'no', (i) => (i % 2 ? 'yes' : 'no')].map((v) => [oversupplyFor(answersOf(v), lang), {}]),
        [oversupplyFor(answersOf('yes'), lang, 30_000, 40_000, { trend: 'rising', pct: 15 }), {}],
        ...FERTILIZER_REFS.flatMap((r) => [0, r.lo * 0.7, r.lo * 0.95, r.hi * 1.2].map((q) => [fertilizerFor(r, lang, q), {}])),
        [fertilizerFor(FERTILIZER_REFS[0], lang), { months: 12, share: 0, hold: 0 }],
      ];
      for (const [spec, change] of docs) {
        const doc = build(spec, change);
        const text = JSON.stringify([doc, spec.settings, spec.text], (k, v) => (k === 'url' ? undefined : v));
        assert.ok(doc.title && doc.headline && doc.summary && doc.figures.length === 4 && doc.parts.length >= 5);
        assert.doesNotMatch(text, /NaN|Infinity|undefined|null%|—|→/);
        if (lang !== 'vi') assert.doesNotMatch(text, VN);
        if (lang !== 'zh') assert.doesNotMatch(text, CJK);
        for (const p of doc.parts)
          for (const b of p.blocks) {
            if (b.kind === 'table') assert.ok(b.rows.length && b.rows.every((r) => r.length === b.head.length), p.title);
            if (b.kind === 'bars') assert.ok(Math.abs(b.bars.reduce((a, x) => a + x.pct, 0) - 100) < 1e-6);
          }
      }
    });
});

if (process.env.DUMP) {
  const flat = (d) => [d.title, d.headline, d.summary, ...d.figures.map((f) => `  ${f.label}: ${f.value}`), ...d.parts.flatMap((p) => [`## ${p.title}`, ...p.blocks.flatMap((b) => (b.kind === 'text' ? [b.text] : b.kind === 'list' ? b.items.map((x) => `- ${x}`) : b.kind === 'table' ? [b.head, ...b.rows].map((r) => `| ${r.join(' | ')}`) : b.kind === 'bars' ? [b.label, ...b.bars.map((x) => `  ${x.label} ${x.pct.toFixed(1)} ${x.loss ? 'L' : ''}`)] : b.items.map((x) => x.name)))])].join('\n');
  const l = process.env.DUMP;
  inLanguage(l, () => {
    for (const s of [[pricesFor(MARKET_CROPS[0], 'coffee-daklak', l), { kg: 1500, cost: 45_000 }], [pricesFor(MARKET_CROPS[2], 'durian-thai-a-mekong', l)], [worldFor('coffee-robusta', l)], [oversupplyFor(answersOf((i) => (i < 4 ? 'yes' : 'no')), l)], [fertilizerFor(FERTILIZER_REFS[0], l, 750_000)], [fertilizerFor(FERTILIZER_REFS[4], l)]]) console.log(flat(build(...s)) + '\n==========');
  });
}
