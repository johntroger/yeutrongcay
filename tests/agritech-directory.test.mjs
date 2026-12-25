import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { build } from 'esbuild';
import { REPO_ROOT } from '../scripts/lib/loadEditorialData.mjs';

async function loadTs(relativePath) {
  const result = await build({
    entryPoints: [path.join(REPO_ROOT, relativePath)],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    target: 'node20',
    logLevel: 'silent',
  });
  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code, 'utf8').toString('base64')}`;
  return import(dataUrl);
}

test('Agritech directory has 9 valid categories and 1000 complete bilingual companies', async () => {
  const { agritechCategories, agritechCompanies, getAgritechCompanyBySlug } = await loadTs(
    'src/data/agritech/index.ts',
  );

  assert.equal(agritechCategories.length, 9);
  assert.equal(agritechCompanies.length, 1000);

  const catSlugs = new Set(agritechCategories.map((c) => c.slug));
  const ids = new Set();
  const slugs = new Set();

  for (const c of agritechCompanies) {
    assert.ok(!ids.has(c.id), `Duplicate id: ${c.id}`);
    ids.add(c.id);

    assert.ok(!slugs.has(c.slug), `Duplicate slug: ${c.slug}`);
    slugs.add(c.slug);

    assert.ok(catSlugs.has(c.categorySlug), `Invalid categorySlug on ${c.slug}: ${c.categorySlug}`);
    for (const sec of c.secondaryCategories || []) {
      assert.ok(catSlugs.has(sec), `Invalid secondaryCategory on ${c.slug}: ${sec}`);
    }

    assert.match(c.officialUrl, /^https:\/\//, `officialUrl must use HTTPS for ${c.slug}`);
    assert.ok(c.name.trim(), `Missing name for ${c.slug}`);
    assert.ok(c.tagline.trim() && c.taglineEn.trim(), `Missing bilingual tagline for ${c.slug}`);
    assert.ok(c.excerpt.trim() && c.excerptEn.trim(), `Missing bilingual excerpt for ${c.slug}`);
    assert.ok(
      c.description.trim() && c.descriptionEn.trim(),
      `Missing bilingual description for ${c.slug}`,
    );
    assert.ok(c.solutions.length >= 2 && c.solutionsEn.length >= 2, `Missing solutions for ${c.slug}`);
    assert.ok(c.strengths.length >= 2 && c.strengthsEn.length >= 2, `Missing strengths for ${c.slug}`);
    assert.ok(c.regions.length >= 1, `Missing regions for ${c.slug}`);
    assert.ok(c.tags.length >= 2, `Missing tags for ${c.slug}`);
    assert.ok(
      c.cooperationOpportunity.trim() && c.cooperationOpportunityEn.trim(),
      `Missing bilingual cooperationOpportunity for ${c.slug}`,
    );
    assert.match(c.verifiedAt, /^\d{4}-\d{2}-\d{2}$/, `Invalid verifiedAt on ${c.slug}`);

    assert.equal(getAgritechCompanyBySlug(c.slug)?.id, c.id);
  }
});

test('matchAgritechCompany and searchAgritechCompanies support diacritic-insensitive and multi-token search', async () => {
  const { agritechCompanies } = await loadTs('src/data/agritech/index.ts');
  const { matchAgritechCompany, searchAgritechCompanies } = await loadTs(
    'src/utils/agritechSearch.ts',
  );

  const tepBac = agritechCompanies.find((c) => c.slug === 'tep-bac');
  const mimosatek = agritechCompanies.find((c) => c.slug === 'mimosatek');
  const agridrone = agritechCompanies.find((c) => c.slug === 'agridrone-vietnam');

  assert.ok(matchAgritechCompany(tepBac, 'tep bac'));
  assert.ok(matchAgritechCompany(tepBac, 'Tép Bạc'));
  assert.ok(matchAgritechCompany(tepBac, 'aquatech shrimp'));
  assert.ok(matchAgritechCompany(mimosatek, 'cam bien do am lam dong'));
  assert.ok(matchAgritechCompany(agridrone, 'drone phun thuoc'));
  assert.equal(matchAgritechCompany(mimosatek, 'khongton_tai_xyz'), false);

  const results = searchAgritechCompanies(agritechCompanies, 'sau rieng', 50);
  assert.ok(results.length > 0);
  assert.ok(results.some((r) => r.slug === 'enfarm-agritech' || r.slug === 'mimosatek'));
});

test('generated api/agritech_metadata.json matches all Agritech companies', async () => {
  const { agritechCompanies } = await loadTs('src/data/agritech/index.ts');
  const raw = await fs.readFile(path.join(REPO_ROOT, 'api', 'agritech_metadata.json'), 'utf8');
  const meta = JSON.parse(raw);

  assert.ok(meta['san-agritech'], 'Missing san-agritech hub metadata');
  assert.match(meta['san-agritech'].image, /^https:\/\//);

  for (const c of agritechCompanies) {
    const entry = meta[`san-agritech/${c.slug}`];
    assert.ok(entry, `Missing metadata for san-agritech/${c.slug}`);
    assert.ok(entry.title.includes(c.name));
    assert.match(entry.image, /^https:\/\//);
    assert.match(entry.lastmod, /^\d{4}-\d{2}-\d{2}$/);
  }
});
