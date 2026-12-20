import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  detectPathnameLanguage,
  isEnPathname,
  isZhPathname,
  stripLocalePrefix,
  withEnPrefix,
  withLocalePrefix,
  withZhPrefix,
} from '../src/utils/localeUtils.ts';

const ROOT = path.resolve(import.meta.dirname, '..');

const VN_DIACRITIC_RE =
  /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/g;
const CJK_RE = /[\u4e00-\u9fff]/;

function extractObjectKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...extractObjectKeys(v, full));
    } else {
      keys.push(full);
    }
  }
  return keys.sort();
}

test('localeUtils detects and prefixes /, /en/, and /zh/ routes correctly', () => {
  assert.equal(isEnPathname('/en'), true);
  assert.equal(isEnPathname('/en/thao-duoc'), true);
  assert.equal(isEnPathname('/enterprise'), false);

  assert.equal(isZhPathname('/zh'), true);
  assert.equal(isZhPathname('/zh/thao-duoc'), true);
  assert.equal(isZhPathname('/zhao'), false);

  assert.equal(detectPathnameLanguage('/'), 'vi');
  assert.equal(detectPathnameLanguage('/thao-duoc'), 'vi');
  assert.equal(detectPathnameLanguage('/en/thao-duoc'), 'en');
  assert.equal(detectPathnameLanguage('/zh/thao-duoc'), 'zh');

  assert.equal(stripLocalePrefix('/zh/thao-duoc'), '/thao-duoc');
  assert.equal(stripLocalePrefix('/en/'), '/');
  assert.equal(withEnPrefix('/'), '/en/');
  assert.equal(withZhPrefix('/'), '/zh/');
  assert.equal(withEnPrefix('/thao-duoc'), '/en/thao-duoc');
  assert.equal(withZhPrefix('/en/thao-duoc'), '/zh/thao-duoc');
  assert.equal(withLocalePrefix('/zh/about', 'vi'), '/about');
});

test('translations.zh.ts has full key parity with vi/en, CJK characters, and ZERO Vietnamese diacritics', async () => {
  const { translations } = await import('../src/i18n/translations.ts');

  const viKeys = extractObjectKeys(translations.vi);
  const enKeys = extractObjectKeys(translations.en);
  const zhKeys = extractObjectKeys(translations.zh);

  assert.deepEqual(enKeys, viKeys, 'EN dictionary keys must match VI keys');
  assert.deepEqual(zhKeys, viKeys, 'ZH dictionary keys must match VI keys');

  const collectStrings = (node) =>
    typeof node === 'string'
      ? [node]
      : node && typeof node === 'object'
        ? Object.values(node).flatMap(collectStrings)
        : [];

  // Language Purity Matrix:
  // 1. VI: may contain English, MUST contain ZERO CJK (except autonym common.languageZh)
  const viChecked = structuredClone(translations.vi);
  delete viChecked.common.languageZh;
  const viText = collectStrings(viChecked).join('\n');
  assert.equal(CJK_RE.test(viText), false, 'VI dictionary must not contain CJK characters');

  // 2. EN: English ONLY — ZERO Vietnamese diacritics and ZERO CJK (except autonym common.languageZh)
  const enChecked = structuredClone(translations.en);
  delete enChecked.common.languageZh;
  const enText = collectStrings(enChecked).join('\n');
  const enVnMatches = enText.match(VN_DIACRITIC_RE) || [];
  assert.equal(enVnMatches.length, 0, `EN dictionary contains Vietnamese chars: ${enVnMatches.slice(0, 10).join(', ')}`);
  assert.equal(CJK_RE.test(enText), false, 'EN dictionary must not contain CJK characters');

  // 3. ZH: Simplified Chinese + optional English — ZERO Vietnamese diacritics (except autonym common.languageVi)
  const zhWithoutViLabel = structuredClone(translations.zh);
  delete zhWithoutViLabel.common.languageVi;
  const zhText = collectStrings(zhWithoutViLabel).join('\n');
  assert.ok(CJK_RE.test(zhText), 'ZH dictionary must contain Simplified Chinese CJK characters');
  const zhVnMatches = zhText.match(VN_DIACRITIC_RE) || [];
  assert.equal(zhVnMatches.length, 0, `ZH dictionary contains Vietnamese chars: ${zhVnMatches.slice(0, 10).join(', ')}`);
});

test('GFW-safe bootstrap, BrowserRouter basename, hreflang, CJK CSS, and SSR are wired', () => {
  const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const mainTsx = fs.readFileSync(path.join(ROOT, 'src', 'main.tsx'), 'utf8');
  const useSeoTs = fs.readFileSync(path.join(ROOT, 'src', 'utils', 'useSEO.ts'), 'utf8');
  const indexCss = fs.readFileSync(path.join(ROOT, 'src', 'index.css'), 'utf8');
  const ogPhp = fs.readFileSync(path.join(ROOT, 'api', 'og_render.php'), 'utf8');
  const htaccess = fs.readFileSync(path.join(ROOT, 'public', '.htaccess'), 'utf8');
  const policyMd = fs.readFileSync(path.join(ROOT, '.agents', 'rules', 'trilingual-content-policy.md'), 'utf8');

  assert.ok(indexHtml.includes('/^\\/zh(\\/|$)/i') && indexHtml.includes('/^\\/en(\\/|$)/i'), 'index.html must detect /zh/ and /en/');
  assert.ok(indexHtml.includes('"zh-Hans"'), 'index.html JSON-LD inLanguage must include zh-Hans');
  assert.ok(mainTsx.includes("isZhPathname() ? '/zh' : isEnPathname() ? '/en' : '/'"), 'main.tsx must set BrowserRouter basename');
  assert.ok(useSeoTs.includes("upsertHreflang('zh-Hans'") && useSeoTs.includes("upsertHreflang('en'"), 'useSEO.ts must emit hreflang links');
  assert.ok(indexCss.includes('html[lang="zh-CN"] body'), 'index.css must include CJK typography rules');
  assert.ok(ogPhp.includes('hreflang="zh-Hans"') && ogPhp.includes('$lang === \'zh\''), 'og_render.php must support zh and hreflang');
  assert.ok(htaccess.includes('(?:(en|zh)/)?'), '.htaccess must support optional /en/ and /zh/ prefixes for crawlers');
  const sitemapPhp = fs.readFileSync(path.join(ROOT, 'api', 'sitemap.php'), 'utf8');
  assert.ok(sitemapPhp.includes('zh-Hans') && sitemapPhp.includes('xmlns:xhtml'), 'sitemap.php must emit trilingual xhtml:link hreflang');
  assert.ok(policyMd.includes('Language Purity Matrix'), 'trilingual-content-policy.md must define Language Purity Matrix');
});

test('Inline tx({ vi, en, zh }) calls obey the Language Purity Matrix', () => {
  const hasVn = (s) =>
    /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/.test(
      s,
    );
  const hasCjk = (s) => CJK_RE.test(s);

  const walk = (dir) => {
    let out = [];
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) out = out.concat(walk(p));
      else if (/\.(ts|tsx)$/.test(e.name)) out.push(p);
    }
    return out;
  };

  const txRe =
    /tx\(\{\s*vi:\s*("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')\s*,\s*en:\s*("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')(?:\s*,\s*zh:\s*("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'))?\s*,?\s*\}\)/g;

  const violations = [];
  for (const fp of walk(path.join(ROOT, 'src'))) {
    const txt = fs.readFileSync(fp, 'utf8');
    let m;
    while ((m = txRe.exec(txt)) !== null) {
      const [, viStr, enStr, zhStr] = m;
      if (hasCjk(viStr)) violations.push(`VI has CJK in ${path.basename(fp)}: ${viStr}`);
      if (hasVn(enStr) || hasCjk(enStr)) violations.push(`EN impure in ${path.basename(fp)}: ${enStr}`);
      if (zhStr && hasVn(zhStr)) violations.push(`ZH has VN in ${path.basename(fp)}: ${zhStr}`);
    }
  }
  assert.deepEqual(violations, []);
});

test('Lazy Simplified Chinese content overlays under public/i18n/zh/ are complete, contain CJK, and have ZERO Vietnamese diacritics', () => {
  const zhDir = path.join(ROOT, 'public', 'i18n', 'zh');
  const expectedFiles = [
    'calendar.zh.json',
    'clinic.zh.json',
    'plants.zh.json',
    'agritech.zh.json',
    'monetization.zh.json',
    'bds.zh.json',
  ];

  const collectStrings = (node) =>
    typeof node === 'string'
      ? [node]
      : Array.isArray(node)
        ? node.flatMap(collectStrings)
        : node && typeof node === 'object'
          ? Object.values(node).flatMap(collectStrings)
          : [];

  const parsed = {};
  for (const file of expectedFiles) {
    const fp = path.join(zhDir, file);
    assert.ok(fs.existsSync(fp), `Missing Chinese overlay file: public/i18n/zh/${file}`);
    const data = JSON.parse(fs.readFileSync(fp, 'utf8'));
    parsed[file] = data;

    const allStrings = collectStrings(data);
    const joined = allStrings.join('\n');
    assert.ok(CJK_RE.test(joined), `${file} must contain Simplified Chinese CJK characters`);

    const vnMatches = [];
    for (const s of allStrings) {
      const m = s.match(VN_DIACRITIC_RE);
      if (m) vnMatches.push(s.slice(0, 80));
      if (vnMatches.length >= 5) break;
    }
    assert.equal(
      vnMatches.length,
      0,
      `${file} contains Vietnamese diacritics in: ${vnMatches.join(' | ')}`,
    );
  }

  assert.equal(Object.keys(parsed['calendar.zh.json'].months || {}).length, 12);
  assert.ok(Object.keys(parsed['calendar.zh.json'].collections || {}).length >= 11);
  assert.ok(Object.keys(parsed['calendar.zh.json'].monetizationCategories || {}).length >= 6);
  assert.ok(Object.keys(parsed['calendar.zh.json'].estatePillars || {}).length >= 7);
  assert.ok(Object.keys(parsed['calendar.zh.json'].ecosystemCategories || {}).length >= 10);
  assert.ok(Object.keys(parsed['calendar.zh.json'].nftAssetClasses || {}).length >= 5);
  assert.ok(Object.keys(parsed['calendar.zh.json'].subcategories || {}).length >= 38);

  assert.ok(Object.keys(parsed['clinic.zh.json'].diseases || {}).length >= 32);
  assert.ok(Object.keys(parsed['clinic.zh.json'].recipes || {}).length >= 6);

  // Dynamic parity checks against live metadata so future content MUST include ZH overlays
  const bdsMeta = JSON.parse(fs.readFileSync(path.join(ROOT, 'api', 'bds_metadata.json'), 'utf8'));
  const monMeta = JSON.parse(fs.readFileSync(path.join(ROOT, 'api', 'monetization_metadata.json'), 'utf8'));
  const agMeta = JSON.parse(fs.readFileSync(path.join(ROOT, 'api', 'agritech_metadata.json'), 'utf8'));
  const newsCatalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'agritechNewsCatalog.json'), 'utf8'));

  const expectedBdsCount = Object.keys(bdsMeta).filter((k) => k !== 'bds-da-dung').length;
  const expectedMonCount = Object.keys(monMeta.articles || {}).length;
  const expectedAgCount = Object.keys(agMeta).filter((k) => k !== 'san-agritech').length;
  const expectedNewsCount = (newsCatalog.items || []).length;

  assert.ok(Object.keys(parsed['plants.zh.json'] || {}).length >= 463);
  assert.ok(Object.keys(parsed['agritech.zh.json'].categories || {}).length >= 9);
  assert.ok(
    Object.keys(parsed['agritech.zh.json'].companies || {}).length >= expectedAgCount,
    `agritech.zh.json companies must cover all ${expectedAgCount} companies`,
  );
  assert.ok(
    Object.keys(parsed['agritech.zh.json'].news || {}).length >= expectedNewsCount,
    `agritech.zh.json news must cover all ${expectedNewsCount} news items`,
  );
  assert.ok(
    Object.keys(parsed['monetization.zh.json'] || {}).length >= expectedMonCount,
    `monetization.zh.json must cover all ${expectedMonCount} articles`,
  );
  assert.ok(
    Object.keys(parsed['bds.zh.json'] || {}).length >= expectedBdsCount,
    `bds.zh.json must cover all ${expectedBdsCount} BDS articles`,
  );
});

test('PLANT_ENGLISH_MAP contains ZERO Vietnamese diacritics', () => {
  const ptTxt = fs.readFileSync(path.join(ROOT, 'src', 'i18n', 'plantTranslations.ts'), 'utf8');
  const startIdx = ptTxt.indexOf('export const PLANT_ENGLISH_MAP');
  const endIdx = ptTxt.indexOf('export function localizePlant');
  assert.ok(startIdx !== -1 && endIdx !== -1, 'PLANT_ENGLISH_MAP markers must exist');

  const lines = ptTxt.slice(startIdx, endIdx).split(/\r?\n/);
  const baseLine = ptTxt.slice(0, startIdx).split(/\r?\n/).length;
  const bad = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (l.trim().startsWith('//') || l.trim().startsWith('*')) continue;
    VN_DIACRITIC_RE.lastIndex = 0;
    if (VN_DIACRITIC_RE.test(l)) bad.push(`L${baseLine + i}: ${l.trim().slice(0, 80)}`);
  }
  assert.equal(bad.length, 0, `PLANT_ENGLISH_MAP still has Vietnamese diacritics:\n${bad.slice(0, 10).join('\n')}`);
});

test('medical_info contraindications and drug_interactions are translated in EN and ZH with zero Vietnamese diacritics', async () => {
  const { createRequire } = await import('node:module');
  const req = createRequire(import.meta.url);
  const esbuild = req('esbuild');

  const loadTs = (relPath) => {
    const absPath = path.join(ROOT, relPath);
    const res = esbuild.buildSync({
      entryPoints: [absPath],
      bundle: true,
      platform: 'node',
      format: 'cjs',
      write: false,
      logLevel: 'silent',
    });
    const m = { exports: {} };
    new Function('require', 'module', 'exports', '__filename', '__dirname', res.outputFiles[0].text)(
      req, m, m.exports, absPath, path.dirname(absPath),
    );
    return m.exports;
  };

  const { SEED_PLANTS } = loadTs('src/data/plants.ts');
  const { localizePlant } = loadTs('src/i18n/plantTranslations.ts');
  const zhPlants = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'i18n', 'zh', 'plants.zh.json'), 'utf8'));

  const enLeaks = [];
  const zhMissingOrLeak = [];

  for (const p of SEED_PLANTS) {
    const c = p.medical_info?.contraindications || [];
    const d = p.medical_info?.drug_interactions || [];
    if (!c.length && !d.length) continue;

    const en = localizePlant(p, 'en');
    for (const s of [...(en.medical_info?.contraindications || []), ...(en.medical_info?.drug_interactions || [])]) {
      VN_DIACRITIC_RE.lastIndex = 0;
      if (VN_DIACRITIC_RE.test(s)) enLeaks.push(`${p.id}: ${s.slice(0, 80)}`);
    }

    const zhMed = zhPlants[p.id]?.medical_info;
    if (c.length) {
      if (!zhMed?.contraindications?.length) zhMissingOrLeak.push(`${p.id}: missing zh contraindications`);
      for (const s of zhMed?.contraindications || []) {
        VN_DIACRITIC_RE.lastIndex = 0;
        if (VN_DIACRITIC_RE.test(s)) zhMissingOrLeak.push(`${p.id}: zh contraindication VN leak: ${s.slice(0, 60)}`);
      }
    }
    if (d.length) {
      if (!zhMed?.drug_interactions?.length) zhMissingOrLeak.push(`${p.id}: missing zh drug_interactions`);
      for (const s of zhMed?.drug_interactions || []) {
        VN_DIACRITIC_RE.lastIndex = 0;
        if (VN_DIACRITIC_RE.test(s)) zhMissingOrLeak.push(`${p.id}: zh drug_interaction VN leak: ${s.slice(0, 60)}`);
      }
    }
  }

  assert.equal(enLeaks.length, 0, `EN medical safety leaks:\n${enLeaks.join('\n')}`);
  assert.equal(zhMissingOrLeak.length, 0, `ZH medical safety issues:\n${zhMissingOrLeak.join('\n')}`);
});

test('PLANT_ENGLISH_MAP covers 100% of SEED_PLANTS', async () => {
  const { createRequire } = await import('node:module');
  const req = createRequire(import.meta.url);
  const esbuild = req('esbuild');

  const loadTs = (relPath) => {
    const absPath = path.join(ROOT, relPath);
    const res = esbuild.buildSync({
      entryPoints: [absPath],
      bundle: true,
      platform: 'node',
      format: 'cjs',
      write: false,
      logLevel: 'silent',
    });
    const m = { exports: {} };
    new Function('require', 'module', 'exports', '__filename', '__dirname', res.outputFiles[0].text)(
      req, m, m.exports, absPath, path.dirname(absPath),
    );
    return m.exports;
  };

  const { SEED_PLANTS } = loadTs('src/data/plants.ts');
  const { PLANT_ENGLISH_MAP } = loadTs('src/i18n/plantTranslations.ts');

  const missing = SEED_PLANTS.filter((p) => !PLANT_ENGLISH_MAP[p.id]).map((p) => p.id);
  assert.equal(missing.length, 0, `Plants missing from PLANT_ENGLISH_MAP (${missing.length}): ${missing.slice(0, 20).join(', ')}`);
});
