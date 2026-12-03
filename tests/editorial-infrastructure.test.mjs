import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { loadEditorialData, REPO_ROOT } from '../scripts/lib/loadEditorialData.mjs';
import { validateEditorialContent } from '../scripts/validateEditorialContent.mjs';

test('resolveAbsoluteImageUrl handles internal paths, external URLs, and fallbacks', async () => {
  const { resolveAbsoluteImageUrl } = await loadEditorialData();

  assert.equal(
    resolveAbsoluteImageUrl('/yeutrongcay-nong-nghiep-so.jpg'),
    'https://yeutrongcay.com/yeutrongcay-nong-nghiep-so.jpg'
  );
  assert.equal(
    resolveAbsoluteImageUrl('banner-bg-hero.jpg'),
    'https://yeutrongcay.com/banner-bg-hero.jpg'
  );
  assert.equal(
    resolveAbsoluteImageUrl('https://images.unsplash.com/photo-12345?w=1200'),
    'https://images.unsplash.com/photo-12345?w=1200'
  );
  assert.equal(
    resolveAbsoluteImageUrl('//cdn.example.com/img.jpg'),
    'https://cdn.example.com/img.jpg'
  );
  assert.equal(
    resolveAbsoluteImageUrl(''),
    'https://yeutrongcay.com/logo.jpg'
  );
});

test('validateEditorialContent passes with zero errors across all BDS and Monetization articles', async () => {
  const result = await validateEditorialContent({ strict: false });
  assert.equal(result.errors.length, 0, `Unexpected validation errors:\n${result.errors.join('\n')}`);
  assert.equal(result.isValid, true);
  assert.ok(result.checkedEstate >= 5);
  assert.ok(result.checkedMonetization >= 24);
});

test('generated metadata files match editorial sources and use absolute image URLs', async () => {
  const { estateArticles, monetizationCategories, monetizationArticles } = await loadEditorialData();

  const bdsRaw = await fs.readFile(path.join(REPO_ROOT, 'api', 'bds_metadata.json'), 'utf8');
  const monRaw = await fs.readFile(path.join(REPO_ROOT, 'api', 'monetization_metadata.json'), 'utf8');

  const bdsMeta = JSON.parse(bdsRaw);
  const monMeta = JSON.parse(monRaw);

  assert.ok(bdsMeta['bds-da-dung'], 'Missing bds-da-dung hub metadata');
  for (const art of estateArticles) {
    const entry = bdsMeta[`bds-da-dung/${art.slug}`];
    assert.ok(entry, `Missing BDS metadata for ${art.slug}`);
    assert.match(entry.image, /^https:\/\//);
  }

  assert.ok(monMeta.categories['kiem-tien-tu-vuon'], 'Missing kiem-tien-tu-vuon hub metadata');
  for (const cat of monetizationCategories) {
    const entry = monMeta.categories[cat.slug];
    assert.ok(entry, `Missing category metadata for ${cat.slug}`);
    assert.match(entry.image, /^https:\/\//);
  }
  for (const art of monetizationArticles) {
    const entry = monMeta.articles[`${art.categorySlug}/${art.slug}`];
    assert.ok(entry, `Missing article metadata for ${art.categorySlug}/${art.slug}`);
    assert.match(entry.image, /^https:\/\//);
  }
});
