import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as content from '../src/data/marketContent.ts';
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

test('Market pages are wired for crawlers', () => {
  for (const p of ['|thi-truong|', '|thi-truong/canh-bao-du-cung|']) assert.ok(read('public/.htaccess').includes(p));
  for (const p of Object.values(content.MARKET_PATHS)) {
    assert.ok(read('api/sitemap.php').includes(`'${p}'`));
    assert.ok(read('src/App.tsx').includes(`path="${p}"`));
  }
  const og = read('api/og_render.php');
  for (const seo of [content.PRICES_SEO, content.OVERSUPPLY_SEO])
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
  walk({ ...content });
  assert.ok(seen > 60);
  for (const c of content.OVERSUPPLY_CASES) for (const s of c.sources) assert.match(content.NEWS_SOURCES[s].url, /^https:\/\//);
});

const php = spawnSync('php', ['-v']).status === 0;
test('Bulletin reader: parses prices, ignores typos and other tables, refreshes safely', { skip: !php && 'php not installed' }, () => {
  const r = spawnSync('php', [fileURLToPath(new URL('tests/fixtures/market_test.php', root))], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
});
