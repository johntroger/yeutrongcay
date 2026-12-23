import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as content from '../src/data/breakEvenContent.ts';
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

test('Simulation page is wired for crawlers, copy is clean in EN and ZH', () => {
  const og = read('api/og_render.php');
  for (const p of Object.values(content.SIM_PATHS)) {
    assert.ok(read('public/.htaccess').includes(`|${p.slice(1)}|`));
    assert.ok(read('api/sitemap.php').includes(`'${p}'`));
    assert.ok(read('src/App.tsx').includes(`path="${p}"`));
  }
  for (const v of [...Object.values(content.BREAKEVEN_SEO.title), ...Object.values(content.BREAKEVEN_SEO.description)]) assert.ok(og.includes(`'${v}'`), v);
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
  assert.ok(seen > 40);
});
