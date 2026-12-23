import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as content from '../src/data/marketContent.ts';
import * as inputs from '../src/data/marketInputs.ts';
import { blendCost, compareQuote, isWorldData, monthsBack, worldPoints } from '../src/engines/market/worldEngine.ts';
import { isMarketData, niceTicks, pointsOf, riskLevel, summarize, trendOf } from '../src/engines/market/priceEngine.ts';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const seed = JSON.parse(read('public/market/prices-seed.json'));

test('Market seed: real bulletins, sorted, plausible ranges, every shown series present', () => {
  assert.ok(isMarketData(seed));
  const dates = seed.days.map((d) => d.date);
  assert.deepEqual(dates, [...new Set(dates)].sort());
  for (const d of seed.days) {
    assert.match(d.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(d.path, /^[a-z0-9-]+\.html$/);
    for (const [k, [lo, hi]] of Object.entries(d.prices)) assert.ok(lo >= 1000 && lo <= hi && hi <= 1e6, `${d.date} ${k}`);
  }
  for (const s of content.MARKET_CROPS.flatMap((c) => c.series)) assert.ok(pointsOf(seed.days, s.key).length > 30, s.key);
});

test('Price engine: changes, unchanged run, trend, ticks and risk level', () => {
  const mk = (date, lo, hi = lo) => ({ date, path: 'x.html', prices: { a: [lo, hi] } });
  const days = [mk('2026-11-01', 100), mk('2026-11-20', 120), mk('2026-12-01', 80, 90), mk('2026-12-02', 80, 90), { date: '2026-12-03', path: 'y.html', prices: {} }];
  const s = summarize(pointsOf(days, 'a'));
  assert.equal(s.latest.date, '2026-12-02');
  assert.equal(s.previous.diff, 0);
  assert.equal(s.month.from.date, '2026-11-01');
  assert.equal(s.month.diff, -15);
  assert.equal(s.unchangedSince.date, '2026-12-01');
  assert.equal(s.max.mid, 120);
  assert.equal(trendOf(s), 'falling');
  assert.equal(summarize([]), null);
  assert.equal(summarize(pointsOf(days.slice(0, 1), 'a')).month, null);
  const t = niceTicks(72600, 89500);
  assert.ok(t[0] <= 72600 && t.at(-1) >= 89500 && t.length <= 7);
  assert.deepEqual([0, 2, 3, 4, 5, 7].map(riskLevel), ['low', 'low', 'medium', 'medium', 'high', 'high']);
  assert.equal(content.RISK_QUESTIONS.length, 7);
});

test('World price seed: 60 straight months, every shown series present', () => {
  const world = JSON.parse(read('public/market/world-seed.json'));
  assert.ok(isWorldData(world));
  assert.equal(world.months.length, 60);
  world.months.forEach((m, i) => {
    const [y, mm] = world.months[0].split('-').map(Number);
    assert.equal(m, new Date(Date.UTC(y, mm - 1 + i, 1)).toISOString().slice(0, 7));
  });
  for (const { key, unit } of [...inputs.WORLD_CROPS, ...inputs.WORLD_FERTILIZERS]) {
    const pts = worldPoints(world, key);
    assert.ok(pts.length > 48, key);
    for (const p of pts) assert.ok(unit === 'kg' ? p.mid > 0.1 && p.mid < 50 : p.mid > 50 && p.mid < 3000, `${key} ${p.date}`);
    assert.ok(monthsBack(pts, 12), key);
  }
});

test('World engine: month steps, gaps, dealer comparison and NPK value', () => {
  const months = ['2025-11', '2025-12', '2026-01', '2026-02'];
  const pts = worldPoints({ updated: '', months, series: { a: [100, null, 120, 90] } }, 'a');
  assert.equal(pts.length, 3);
  assert.equal(monthsBack(pts, 1).diff, -30);
  assert.equal(monthsBack(pts, 2), null);
  assert.equal(monthsBack(pts, 3).from.date, '2025-11-01');
  assert.equal(monthsBack([], 1), null);
  const ref = { lo: 620_000, hi: 700_000 };
  assert.deepEqual([710, 700, 620, 600, 500].map((q) => compareQuote(q * 1000, 50, ref).verdict), ['high', 'normal', 'normal', 'low', 'too-low']);
  assert.deepEqual(compareQuote(330_000, 25, ref), { pct: 0, diff: 0, verdict: 'normal' });
  assert.equal(compareQuote(770_000, 50, ref).diff, 70_000);
  for (const r of inputs.FERTILIZER_REFS) assert.ok(r.lo < r.hi && r.lo > 500_000 && r.hi < 2_000_000, r.id);
  const b = blendCost([16, 16, 8], 50, { urea: 13_500, dap: 22_000, kcl: 11_200 });
  assert.ok(Math.abs(b.dap * 0.46 - 8) < 1e-9 && Math.abs(b.urea * 0.46 + b.dap * 0.18 - 8) < 1e-9 && Math.abs(b.kcl * 0.6 - 4) < 1e-9);
  assert.ok(b.cost > 590_000 && b.cost < 610_000);
  assert.equal(blendCost([0, 46, 0], 50, { urea: 1, dap: 1, kcl: 1 }).urea, 0);
});

test('Market pages are wired for crawlers', () => {
  for (const p of Object.values(content.MARKET_PATHS)) assert.ok(read('public/.htaccess').includes(`|${p.slice(1)}|`), p);
  for (const p of Object.values(content.MARKET_PATHS)) {
    assert.ok(read('api/sitemap.php').includes(`'${p}'`));
    assert.ok(read('src/App.tsx').includes(`path="${p}"`));
  }
  const og = read('api/og_render.php');
  for (const seo of [content.PRICES_SEO, content.OVERSUPPLY_SEO, inputs.WORLD_SEO, inputs.FERTILIZER_SEO])
    for (const v of [...Object.values(seo.title), ...Object.values(seo.description)]) assert.ok(og.includes(`'${v}'`), v);
});

test('Market copy: EN and ZH are clean, sources are https', () => {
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
  walk({ ...content, ...inputs });
  assert.ok(seen > 60);
  for (const c of content.OVERSUPPLY_CASES) for (const s of c.sources) assert.match(content.NEWS_SOURCES[s].url, /^https:\/\//);
});

const php = spawnSync('php', ['-v']).status === 0;
test('Bulletin reader: parses prices, ignores typos and other tables, refreshes safely', { skip: !php && 'php not installed' }, () => {
  const r = spawnSync('php', [fileURLToPath(new URL('tests/fixtures/market_test.php', root))], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
});
