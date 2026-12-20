#!/usr/bin/env node
/**
 * AST-based UI Trilingual Upgrader for YeuTrongCay
 * Modeled on C:\Projects\VNEconomics\scripts\translate-ui-zh.mjs
 *
 * Finds `isEn ? <string> : <string>` (and `isVi`, `language === 'en'/'vi'`)
 * across src/ (excluding src/data and src/i18n), translates unique (en, vi) pairs
 * to Simplified Chinese via Gemini API (cached in scripts/.zh-ui-cache.json),
 * sanitizes common EN leaks, and replaces with `tx({ vi, en, zh })`.
 */
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

function loadEnvFiles() {
  for (const name of ['.env.local', '.env']) {
    const envPath = path.resolve(name);
    if (!fs.existsSync(envPath)) continue;
    for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq === -1) continue;
      const k = trimmed.slice(0, eq).trim();
      const v = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
      if (k && !(k in process.env)) process.env[k] = v;
    }
  }
}

loadEnvFiles();

const API_KEY = process.env.GEMINI_API_KEY || '';
let activeModel = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
if (!API_KEY) {
  console.error('Missing GEMINI_API_KEY in .env.local or environment.');
  process.exit(1);
}

const DRY_RUN = process.argv.includes('--dry-run');
const SRC_ROOT = path.resolve('src');
const CACHE_PATH = path.resolve('scripts/.zh-ui-cache.json');
const LOCALE_UTILS_PATH = path.resolve('src/utils/localeUtils.ts');
const glossaryLock = JSON.parse(fs.readFileSync(path.resolve('scripts/zh-glossary-lock.json'), 'utf8')).terms;
const cache = fs.existsSync(CACHE_PATH) ? JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8')) : {};

const VN_DIACRITIC_RE =
  /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;

function sanitizeEn(s) {
  return s
    .replace(/Yêu Trồng Cây/g, 'Yeu Trong Cay')
    .replace(/yêu trồng cây/g, 'yeu trong cay')
    .replace(/0đ/g, '$0')
    .replace(/VND/g, 'VND');
}

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const rel = path.relative(SRC_ROOT, full).replace(/\\/g, '/');
      if (rel === 'data' || rel === 'i18n' || rel.startsWith('data/') || rel.startsWith('i18n/')) continue;
      walkFiles(full, out);
    } else if (entry.isFile() && /\.(ts|tsx)$/.test(entry.name)) {
      if (full === LOCALE_UTILS_PATH) continue;
      out.push(full);
    }
  }
  return out;
}

function isSimpleStringNode(node) {
  return ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node);
}

function isBinaryLangCondition(cond, sf) {
  if (ts.isIdentifier(cond) && cond.text === 'isEn') return 'en_first';
  if (ts.isIdentifier(cond) && cond.text === 'isVi') return 'vi_first';
  if (
    ts.isBinaryExpression(cond) &&
    (cond.operatorToken.kind === ts.SyntaxKind.EqualsEqualsEqualsToken ||
      cond.operatorToken.kind === ts.SyntaxKind.EqualsEqualsToken)
  ) {
    const leftText = cond.left.getText(sf);
    const rightText = cond.right.getText(sf);
    if ((leftText === 'lang' || leftText === 'activeLang' || leftText === 'language') && rightText === "'en'") {
      return 'en_first';
    }
    if ((leftText === 'lang' || leftText === 'activeLang' || leftText === 'language') && rightText === "'vi'") {
      return 'vi_first';
    }
  }
  return null;
}

const files = walkFiles(SRC_ROOT);
const fileNodes = [];
const uniquePairs = new Map();

for (const filePath of files) {
  const code = fs.readFileSync(filePath, 'utf8');
  const sf = ts.createSourceFile(
    filePath,
    code,
    ts.ScriptTarget.Latest,
    true,
    filePath.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const replacements = [];

  function visit(node) {
    if (ts.isConditionalExpression(node)) {
      const mode = isBinaryLangCondition(node.condition, sf);
      if (mode && isSimpleStringNode(node.whenTrue) && isSimpleStringNode(node.whenFalse)) {
        const rawEn = mode === 'en_first' ? node.whenTrue.text : node.whenFalse.text;
        const viText = mode === 'en_first' ? node.whenFalse.text : node.whenTrue.text;
        const enText = sanitizeEn(rawEn);
        // Skip empty or weird pairs where EN still has VN diacritics
        const key = `${enText}|||${viText}`;
        if (!uniquePairs.has(key)) {
          uniquePairs.set(key, { key, en: enText, vi: viText });
        }
        replacements.push({
          start: node.getStart(sf),
          end: node.getEnd(),
          en: enText,
          vi: viText,
          key,
        });
        return;
      }
    }
    ts.forEachChild(node, visit);
  }

  visit(sf);
  if (replacements.length > 0) {
    fileNodes.push({ filePath, code, sf, replacements });
  }
}

const missing = [];
for (const pair of uniquePairs.values()) {
  const cached = cache[pair.key];
  if (!cached || VN_DIACRITIC_RE.test(cached)) {
    missing.push(pair);
  }
}

console.log(`Found ${uniquePairs.size} unique UI string pairs across ${fileNodes.length} files. Need translation: ${missing.length}`);
if (DRY_RUN) {
  process.exit(0);
}

async function callGemini(prompt) {
  const modelsToTry = [activeModel, 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3.5-flash'].filter(
    (m, i, arr) => arr.indexOf(m) === i,
  );
  let lastErr;
  for (const model of modelsToTry) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(API_KEY)}`;
    for (let attempt = 1; attempt <= 4; attempt++) {
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json', temperature: 0.1 },
          }),
        });
        if (res.status === 404) {
          lastErr = new Error(`Model ${model} returned 404`);
          break; // try next model
        }
        if (res.status === 429 || res.status >= 500) {
          const wait = 2000 * attempt;
          const errText = await res.text();
          if (errText.includes('RESOURCE_EXHAUSTED') && attempt >= 3) {
            throw new Error(`RESOURCE_EXHAUSTED on ${model}`);
          }
          lastErr = new Error(`HTTP ${res.status}: ${errText.slice(0, 120)}`);
          await new Promise((r) => setTimeout(r, wait));
          continue;
        }
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 180)}`);
        }
        activeModel = model;
        const data = await res.json();
        return data?.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
      } catch (err) {
        lastErr = err;
        if (String(err.message).includes('RESOURCE_EXHAUSTED')) throw err;
        if (attempt === 4) break;
        await new Promise((r) => setTimeout(r, 1500 * attempt));
      }
    }
  }
  throw lastErr || new Error('All Gemini models failed');
}

async function translatePairsBatch(batch) {
  const prompt = [
    'Translate each English/Vietnamese UI string pair into concise, natural Simplified Chinese (简体中文) for an urban gardening, native botany, agritech & Web3 web platform.',
    'MANDATORY GLOSSARY:',
    JSON.stringify(glossaryLock),
    'STRICT RULES:',
    '1. Return a JSON array of objects: [{"id": 0, "zh": "..."}, ...] covering EVERY id from 0 to ' + (batch.length - 1) + '.',
    '2. ZERO Vietnamese characters or diacritics (no đ/Đ). English tech/brand acronyms like AI, Web3, NFT, Brix, pH, SOP, SHA-256, Agritech, YeuTrongCay are allowed.',
    '3. Keep symbols/emojis/placeholders like →, +, %, $, {count}, 0đ→¥0 intact.',
    '4. Keep concise button/label length matching the English UI string.',
    '',
    JSON.stringify(batch.map((b, idx) => ({ id: idx, en: b.en, vi: b.vi }))),
  ].join('\n');

  for (let outer = 1; outer <= 2; outer++) {
    const raw = await callGemini(prompt);
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) throw new Error('Not a JSON array');
      const byId = new Map(parsed.map((item) => [Number(item?.id), String(item?.zh ?? '')]));
      const out = batch.map((b, idx) => {
        const val = byId.get(idx);
        if (!val || !val.trim()) return b.en;
        if (VN_DIACRITIC_RE.test(val)) return b.en; // guarantee zero VN diacritics
        return val;
      });
      return out;
    } catch (err) {
      if (outer === 2) throw err;
    }
  }
}

function saveCache() {
  fs.writeFileSync(CACHE_PATH, JSON.stringify(cache, null, 2), 'utf8');
}

const BATCH_SIZE = 50;
const CONCURRENCY = 4;
const batches = [];
for (let i = 0; i < missing.length; i += BATCH_SIZE) {
  batches.push(missing.slice(i, i + BATCH_SIZE));
}

let completedBatches = 0;
let batchIdx = 0;
async function worker() {
  while (batchIdx < batches.length) {
    const myIdx = batchIdx++;
    const chunk = batches[myIdx];
    const translated = await translatePairsBatch(chunk);
    for (let j = 0; j < chunk.length; j++) {
      cache[chunk[j].key] = String(translated[j] || chunk[j].en);
    }
    completedBatches += 1;
    saveCache();
    console.log(`UI batches: ${completedBatches}/${batches.length} (model=${activeModel})`);
  }
}

if (batches.length > 0) {
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, batches.length) }, () => worker()));
}

let totalReplaced = 0;
for (const item of fileNodes) {
  let out = item.code;
  const sorted = [...item.replacements].sort((a, b) => b.start - a.start);
  for (const rep of sorted) {
    const zhText = cache[rep.key] && !VN_DIACRITIC_RE.test(cache[rep.key]) ? cache[rep.key] : rep.en;
    const call = `tx({ vi: ${JSON.stringify(rep.vi)}, en: ${JSON.stringify(rep.en)}, zh: ${JSON.stringify(zhText)} })`;
    out = out.slice(0, rep.start) + call + out.slice(rep.end);
    totalReplaced += 1;
  }

  // Ensure standalone `tx` is imported from src/utils/localeUtils.ts if not already imported or destructured from useLanguage()
  const hasTxImport = /import\s+\{[^}]*\btx\b[^}]*\}\s+from\s+['"][^'"]+['"]/.test(out);
  const hasUseLangTx = /const\s+\{[^}]*\btx\b[^}]*\}\s*=\s*useLanguage\(/.test(out);
  if (!hasTxImport && !hasUseLangTx) {
    let rel = path.relative(path.dirname(item.filePath), LOCALE_UTILS_PATH).replace(/\\/g, '/');
    if (!rel.startsWith('.')) rel = `./${rel}`;
    const importLine = `import { tx } from '${rel}';\n`;
    // Insert after the last top-level import statement (handles multiline imports!)
    let lastImportEnd = 0;
    const reSf = ts.createSourceFile(
      item.filePath,
      out,
      ts.ScriptTarget.Latest,
      true,
      item.filePath.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
    );
    for (const stmt of reSf.statements) {
      if (ts.isImportDeclaration(stmt)) {
        lastImportEnd = stmt.getEnd();
      }
    }
    if (lastImportEnd > 0) {
      out = out.slice(0, lastImportEnd) + '\n' + importLine.trimEnd() + out.slice(lastImportEnd);
    } else {
      out = importLine + out;
    }
  }

  fs.writeFileSync(item.filePath, out, 'utf8');
}

console.log(`DONE! Replaced ${totalReplaced} UI conditional expressions across ${fileNodes.length} files.`);
