#!/usr/bin/env node
/**
 * Generate lazy-loaded Simplified Chinese (简体中文) content overlays under public/i18n/zh/*.zh.json.
 * Modeled on VNEconomics `scripts/translate-catalog-zh.mjs`.
 *
 * Rules:
 * - Reads GEMINI_API_KEY from .env.local (never prints or logs it).
 * - Uses scripts/zh-glossary-lock.json for terminology consistency.
 * - Translates from English source fields wherever available; falls back to Vietnamese only when no English exists.
 * - Strictly enforces ZERO Vietnamese diacritics in output JSON.
 * - Resume-safe & atomic writes after each batch.
 *
 * Usage:
 *   node scripts/translate-content-zh.mjs
 *   node scripts/translate-content-zh.mjs --only=calendar
 *   node scripts/translate-content-zh.mjs --only=clinic
 *   node scripts/translate-content-zh.mjs --only=plants
 *   node scripts/translate-content-zh.mjs --only=agritech
 *   node scripts/translate-content-zh.mjs --only=monetization
 *   node scripts/translate-content-zh.mjs --only=bds
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const esbuild = require('esbuild');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'i18n', 'zh');
const GLOSSARY_PATH = path.join(__dirname, 'zh-glossary-lock.json');

const VI_DIACRITIC_RE =
  /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;
const CJK_RE = /[\u4e00-\u9fff]/;

const MODELS = ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3.5-flash'];
const CONCURRENCY = 6;
const MAX_RETRIES = 4;

// Load GEMINI_API_KEY from .env.local or process.env
function loadApiKey() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY.trim();
  const envPath = path.join(ROOT, '.env.local');
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf8');
    for (const line of content.split(/\r?\n/)) {
      const m = line.match(/^\s*GEMINI_API_KEY\s*=\s*(.+)\s*$/);
      if (m) {
        return m[1].trim().replace(/^["']|["']$/g, '');
      }
    }
  }
  throw new Error('GEMINI_API_KEY not found in environment or .env.local');
}

const API_KEY = loadApiKey();
const GLOSSARY = fs.existsSync(GLOSSARY_PATH)
  ? JSON.parse(fs.readFileSync(GLOSSARY_PATH, 'utf8')).terms || {}
  : {};
const GLOSSARY_TEXT = Object.entries(GLOSSARY)
  .map(([k, v]) => `- "${k}" -> "${v}"`)
  .join('\n');

const SYSTEM_INSTRUCTION = `You are a professional botanical, agritech, urban gardening, and ecological real-estate translator converting JSON content into natural Simplified Chinese (简体中文).

STRICT RULES:
1. Return ONLY valid JSON matching the EXACT input structure, keys, array lengths, and numeric/boolean fields. Do NOT omit, rename, add, or reorder keys.
2. Output natural, accurate Simplified Chinese (简体中文). You may keep standard English technical acronyms, botanical Latin scientific names, brands, URLs, HTML tags/attributes, and markdown syntax (` + '`**`, `###`' + `) intact.
3. CRITICAL PURITY RULE: Output MUST contain ZERO Vietnamese diacritics (no àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđĐ). For any Vietnamese proper name, city, district, or herb name left in Latin script, romanize it strictly in plain ASCII without diacritics (e.g., "Dak Lak", "Ho Chi Minh City", "Da Nang", "Hanoi", "Nguyen", "Tran Thanh Tung", "Dinh Lang", "Can Tho", "Cu Chi", "Binh Duong") or translate naturally to Chinese.
4. Keep "step" numbers, URLs, HTML tags, href attributes, data-ytc-chart attributes, and numeric figures unchanged.
5. Follow this locked terminology glossary strictly:
${GLOSSARY_TEXT}`;

function stripViDiacritics(str) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D');
}

function hasViDiacriticsDeep(val) {
  if (typeof val === 'string') return VI_DIACRITIC_RE.test(val);
  if (Array.isArray(val)) return val.some(hasViDiacriticsDeep);
  if (val && typeof val === 'object') return Object.values(val).some(hasViDiacriticsDeep);
  return false;
}

function countViChars(str) {
  const m = str.match(new RegExp(VI_DIACRITIC_RE.source, 'g'));
  return m ? m.length : 0;
}

function sanitizeDeep(val) {
  if (typeof val === 'string') return VI_DIACRITIC_RE.test(val) ? stripViDiacritics(val) : val;
  if (Array.isArray(val)) return val.map(sanitizeDeep);
  if (val && typeof val === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(val)) out[k] = sanitizeDeep(v);
    return out;
  }
  return val;
}

function hasBadUntranslatedVi(val) {
  if (typeof val === 'string') {
    const vc = countViChars(val);
    if (vc >= 4 && !CJK_RE.test(val)) return true;
    return false;
  }
  if (Array.isArray(val)) return val.some(hasBadUntranslatedVi);
  if (val && typeof val === 'object') return Object.values(val).some(hasBadUntranslatedVi);
  return false;
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function readJsonSafe(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJsonAtomic(filePath, data) {
  ensureDir(path.dirname(filePath));
  const tmp = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 0), 'utf8');
  fs.renameSync(tmp, filePath);
}

async function loadTsModule(relPath) {
  const entry = path.join(ROOT, relPath);
  const out = path.join(
    os.tmpdir(),
    `ytc_zh_${Date.now()}_${Math.random().toString(36).slice(2)}.mjs`,
  );
  await esbuild.build({
    entryPoints: [entry],
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: out,
    logLevel: 'silent',
  });
  try {
    return await import(pathToFileURL(out).href);
  } finally {
    try {
      fs.unlinkSync(out);
    } catch {
      // ignore cleanup error
    }
  }
}

function extractJsonText(text) {
  const trimmed = text.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return fenced ? fenced[1].trim() : trimmed;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function translateJsonPayload(payload, label, attemptOffset = 0) {
  const inputStr = JSON.stringify(payload);
  let lastErr = null;

  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    const model = MODELS[Math.min(attempt + attemptOffset, MODELS.length - 1)];
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`;
    const body = {
      systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
      contents: [
        {
          role: 'user',
          parts: [
            {
              text:
                attempt > 0
                  ? `Translate this JSON to Simplified Chinese (简体中文). IMPORTANT: Return ONLY valid JSON with identical keys/structure and ZERO Vietnamese diacritics:\n${inputStr}`
                  : `Translate all human-readable string values in this JSON into natural Simplified Chinese (简体中文), preserving exact keys, structure, array lengths, URLs, HTML tags, markdown, and numbers:\n${inputStr}`,
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.1,
        responseMimeType: 'application/json',
        maxOutputTokens: 16384,
      },
    };

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (res.status === 429 || res.status >= 500) {
        const waitMs = 1500 * Math.pow(2, attempt) + Math.floor(Math.random() * 800);
        console.warn(`[${label}] HTTP ${res.status} on ${model}, retrying in ${waitMs}ms...`);
        await sleep(waitMs);
        lastErr = new Error(`HTTP ${res.status} on ${model}`);
        continue;
      }

      if (!res.ok) {
        const txt = await res.text().catch(() => '');
        lastErr = new Error(`HTTP ${res.status} on ${model}: ${txt.slice(0, 200)}`);
        if (res.status === 404) continue;
        throw lastErr;
      }

      const data = await res.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        lastErr = new Error(`Empty response on ${model}`);
        continue;
      }

      const parsed = JSON.parse(extractJsonText(rawText));
      if (hasBadUntranslatedVi(parsed)) {
        lastErr = new Error(`Untranslated Vietnamese sentence residue on ${model}`);
        console.warn(`[${label}] ${lastErr.message}, retrying...`);
        await sleep(800);
        continue;
      }
      return sanitizeDeep(parsed);
    } catch (err) {
      lastErr = err;
      const msg = err?.message || String(err);
      if (attempt < MAX_RETRIES - 1) {
        await sleep(1000 * (attempt + 1));
      } else {
        throw new Error(`[${label}] Failed after ${MAX_RETRIES} attempts: ${msg}`);
      }
    }
  }
  throw lastErr || new Error(`[${label}] Failed`);
}

function chunkArray(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

async function runPool(items, concurrency, fn) {
  let idx = 0;
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (idx < items.length) {
      const myIdx = idx++;
      await fn(items[myIdx], myIdx);
    }
  });
  await Promise.all(workers);
}

function cleanObj(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    if (typeof v === 'string' && v.trim() === '') continue;
    if (Array.isArray(v) && v.length === 0) continue;
    out[k] = v;
  }
  return out;
}

// ---------- DATASET 1: calendar.zh.json ----------
async function buildCalendar() {
  const outPath = path.join(OUT_DIR, 'calendar.zh.json');
  const existing = readJsonSafe(outPath, {
    months: {},
    collections: {},
    monetizationCategories: {},
    estatePillars: {},
  });
  existing.months ||= {};
  existing.collections ||= {};
  existing.monetizationCategories ||= {};
  existing.estatePillars ||= {};
  existing.ecosystemCategories ||= {};
  existing.nftAssetClasses ||= {};
  existing.subcategories ||= {};

  const [calMod, colMod, mcMod, epMod, ecoMod] = await Promise.all([
    loadTsModule('src/data/seasonalCalendar.ts'),
    loadTsModule('src/data/collections.ts'),
    loadTsModule('src/data/monetization/categories.ts'),
    loadTsModule('src/data/multiUseEstate/pillars.ts'),
    loadTsModule('src/config/ecosystemRegistry.ts'),
  ]);

  const monthEntries = Object.entries(calMod.SEASONAL_CALENDAR_DATA).filter(([m]) => !existing.months[m] || hasViDiacriticsDeep(existing.months[m]));
  const monthBatches = chunkArray(monthEntries, 3);

  await runPool(monthBatches, CONCURRENCY, async (batch, bi) => {
    const payload = {};
    for (const [m, data] of batch) {
      payload[m] = {
        title: data.title_en || data.title_vi,
        solar_term: data.solar_term_en || data.solar_term_vi,
        regions: {
          north: {
            climate_tag: data.regions.north.climate_tag,
            climate_desc: data.regions.north.climate_desc,
            tasks: data.regions.north.tasks,
            pest_alert: data.regions.north.pest_alert,
            pro_tip: data.regions.north.pro_tip,
          },
          central: {
            climate_tag: data.regions.central.climate_tag,
            climate_desc: data.regions.central.climate_desc,
            tasks: data.regions.central.tasks,
            pest_alert: data.regions.central.pest_alert,
            pro_tip: data.regions.central.pro_tip,
          },
          south: {
            climate_tag: data.regions.south.climate_tag,
            climate_desc: data.regions.south.climate_desc,
            tasks: data.regions.south.tasks,
            pest_alert: data.regions.south.pest_alert,
            pro_tip: data.regions.south.pro_tip,
          },
        },
      };
    }
    const res = await translateJsonPayload(payload, `calendar-months-${bi + 1}/${monthBatches.length}`);
    Object.assign(existing.months, res);
    writeJsonAtomic(outPath, existing);
    console.log(`[calendar] months batch ${bi + 1}/${monthBatches.length} done`);
  });

  const colPending = colMod.PLANT_COLLECTIONS.filter((c) => !existing.collections[c.slug] || hasViDiacriticsDeep(existing.collections[c.slug]));
  if (colPending.length) {
    for (const [bi, batch] of chunkArray(colPending, 4).entries()) {
      const payload = {};
      for (const c of batch) {
        payload[c.slug] = cleanObj({
          title: c.title_en || c.title,
          subtitle: c.subtitle_en || c.subtitle,
          description: c.description_en || c.description,
          badge: c.badge_en || c.badge,
          benefits: c.benefits_en || c.benefits,
          companion_planting_tip: c.companion_planting_tip_en || c.companion_planting_tip,
        });
      }
      const res = await translateJsonPayload(payload, `calendar-collections-${bi + 1}`);
      Object.assign(existing.collections, res);
      writeJsonAtomic(outPath, existing);
      console.log(`[calendar] collections batch ${bi + 1} done`);
    }
  }

  const mcPending = mcMod.MONETIZATION_CATEGORIES.filter((c) => !existing.monetizationCategories[c.slug] || hasViDiacriticsDeep(existing.monetizationCategories[c.slug]));
  if (mcPending.length) {
    const payload = {};
    for (const c of mcPending) {
      const subs = {};
      for (const s of c.subcategories || []) {
        subs[s.slug] = { title: s.titleEn || s.titleVi, description: s.descriptionEn || s.descriptionVi };
      }
      payload[c.slug] = cleanObj({
        title: c.titleEn || c.titleVi,
        tagline: c.taglineEn || c.taglineVi,
        description: c.descriptionEn || c.descriptionVi,
        badge: c.badgeEn || c.badgeVi,
        subcategories: subs,
      });
    }
    const res = await translateJsonPayload(payload, 'calendar-mon-categories');
    Object.assign(existing.monetizationCategories, res);
    writeJsonAtomic(outPath, existing);
    console.log(`[calendar] monetizationCategories (${mcPending.length}) done`);
  }

  const epPending = epMod.ESTATE_PILLARS.filter((p) => !existing.estatePillars[p.id] || hasViDiacriticsDeep(existing.estatePillars[p.id]));
  if (epPending.length) {
    const payload = {};
    for (const p of epPending) {
      payload[p.id] = cleanObj({
        title: p.titleEn || p.titleVi,
        shortTitle: p.shortTitleEn || p.shortTitleVi,
        description: p.descriptionEn || p.descriptionVi,
      });
    }
    const res = await translateJsonPayload(payload, 'calendar-estate-pillars');
    Object.assign(existing.estatePillars, res);
    writeJsonAtomic(outPath, existing);
    console.log(`[calendar] estatePillars (${epPending.length}) done`);
  }

  const ecoEntries = Object.values(ecoMod.ECOSYSTEM_CATEGORIES).filter(
    (c) => !existing.ecosystemCategories[c.id] || hasViDiacriticsDeep(existing.ecosystemCategories[c.id]),
  );
  if (ecoEntries.length) {
    const payload = {};
    for (const c of ecoEntries) {
      payload[c.id] = cleanObj({
        label: c.labelEn || c.labelVi,
        shortLabel: c.shortLabelEn || c.shortLabelVi,
        heading: c.headingEn || c.headingVi,
        description: c.descriptionEn || c.descriptionVi,
        summary: c.summaryEn || c.summaryVi,
        unit: c.unitEn || c.unitVi,
      });
    }
    const res = await translateJsonPayload(payload, 'calendar-ecosystem-categories');
    Object.assign(existing.ecosystemCategories, res);
    writeJsonAtomic(outPath, existing);
    console.log(`[calendar] ecosystemCategories (${ecoEntries.length}) done`);
  }

  const nftEntries = Object.values(ecoMod.NFT_ASSET_CLASSES).filter(
    (n) => !existing.nftAssetClasses[n.id] || hasViDiacriticsDeep(existing.nftAssetClasses[n.id]),
  );
  if (nftEntries.length) {
    const payload = {};
    for (const n of nftEntries) {
      payload[n.id] = cleanObj({
        name: n.nameEn || n.nameVi,
        shortName: n.shortName,
        certificateTitle: n.certificateTitle,
        mintButton: n.mintButtonEn || n.mintButtonVi,
        mintButtonCompact: n.mintButtonCompactEn || n.mintButtonCompactVi,
        mintButtonBanner: n.mintButtonBannerEn || n.mintButtonBannerVi,
        mintButtonAction: n.mintButtonActionEn || n.mintButtonActionVi,
        unclaimedDesc: n.unclaimedDescEn || n.unclaimedDescVi,
        claimedDesc: n.claimedDescEn || n.claimedDescVi,
        ownerRoleLabel: n.ownerRoleLabelEn || n.ownerRoleLabelVi,
        studioTitle: n.studioTitleEn || n.studioTitleVi,
        studioNameLabel: n.studioNameLabelEn || n.studioNameLabelVi,
        studioDetailLabel: n.studioDetailLabelEn || n.studioDetailLabelVi,
        studioSuccessTitle: n.studioSuccessTitleEn || n.studioSuccessTitleVi,
        stages: n.stagesEn || n.stagesVi,
      });
    }
    const res = await translateJsonPayload(payload, 'calendar-nft-classes');
    Object.assign(existing.nftAssetClasses, res);
    writeJsonAtomic(outPath, existing);
    console.log(`[calendar] nftAssetClasses (${nftEntries.length}) done`);
  }

  const subPending = (colMod.SUBCATEGORIES || []).filter(
    (s) => !existing.subcategories[s.id] || hasViDiacriticsDeep(existing.subcategories[s.id]),
  );
  if (subPending.length) {
    for (const [bi, batch] of chunkArray(subPending, 15).entries()) {
      const payload = {};
      for (const s of batch) {
        payload[s.id] = cleanObj({
          name: s.name_en || s.name,
          description: s.description_en || s.description,
        });
      }
      const res = await translateJsonPayload(payload, `calendar-subcategories-${bi + 1}`);
      Object.assign(existing.subcategories, res);
      writeJsonAtomic(outPath, existing);
      console.log(`[calendar] subcategories batch ${bi + 1} done`);
    }
  }

  console.log(`[calendar] COMPLETE: months=${Object.keys(existing.months).length}, collections=${Object.keys(existing.collections).length}, monCats=${Object.keys(existing.monetizationCategories).length}, estatePillars=${Object.keys(existing.estatePillars).length}, ecoCats=${Object.keys(existing.ecosystemCategories).length}, nftClasses=${Object.keys(existing.nftAssetClasses).length}, subcats=${Object.keys(existing.subcategories).length}`);
}

// ---------- DATASET 2: clinic.zh.json ----------
async function buildClinic() {
  const outPath = path.join(OUT_DIR, 'clinic.zh.json');
  const existing = readJsonSafe(outPath, {
    diseases: {},
    recipes: {},
    cases: {},
    swapOffers: {},
  });
  existing.diseases ||= {};
  existing.recipes ||= {};
  existing.cases ||= {};
  existing.swapOffers ||= {};

  const [disMod, recMod, ccMod, soMod, cstMod] = await Promise.all([
    loadTsModule('src/data/plantDiseases.ts'),
    loadTsModule('src/data/organicRecipes.ts'),
    loadTsModule('src/data/clinicCases.ts'),
    loadTsModule('src/data/swapOffers.ts'),
    loadTsModule('src/i18n/clinicSwapTranslations.ts'),
  ]);

  const disPending = disMod.PLANT_DISEASES.filter((d) => !existing.diseases[d.id] || hasViDiacriticsDeep(existing.diseases[d.id]));
  const disBatches = chunkArray(disPending, 5);
  await runPool(disBatches, CONCURRENCY, async (batch, bi) => {
    const payload = {};
    for (const d of batch) {
      payload[d.id] = cleanObj({
        name: d.nameEn || d.nameVi,
        imageAlt: d.imageAltEn || d.imageAltVi,
        visualSigns: d.visualSignsEn || d.visualSignsVi,
        cause: d.causeEn || d.causeVi,
        organicProtocol: d.organicProtocolEn || d.organicProtocolVi,
        recoveryTimeline: (d.recoveryTimeline || []).map((m) => ({
          dayLabel: m.dayLabelEn || m.dayLabelVi,
          action: m.actionEn || m.actionVi,
        })),
        prevention: d.preventionEn || d.preventionVi,
        safetyNote: d.safetyNoteEn || d.safetyNoteVi,
        clarifyingQuestions: d.clarifyingQuestionsEn || d.clarifyingQuestionsVi,
      });
    }
    const res = await translateJsonPayload(payload, `clinic-diseases-${bi + 1}/${disBatches.length}`);
    Object.assign(existing.diseases, res);
    writeJsonAtomic(outPath, existing);
    console.log(`[clinic] diseases batch ${bi + 1}/${disBatches.length} done`);
  });

  const recPending = recMod.ORGANIC_RECIPES.filter((r) => !existing.recipes[r.id] || hasViDiacriticsDeep(existing.recipes[r.id]));
  if (recPending.length) {
    const payload = {};
    for (const r of recPending) {
      payload[r.id] = cleanObj({
        name: r.nameEn || r.nameVi,
        imageAlt: r.imageAltEn || r.imageAltVi,
        categoryLabel: r.categoryLabelEn || r.categoryLabelVi,
        summary: r.summaryEn || r.summaryVi,
        ingredients: (r.ingredients || []).map((i) => ({
          name: i.nameEn || i.nameVi,
          unit: i.unitEn || i.unitVi,
        })),
        prepSteps: r.prepStepsEn || r.prepStepsVi,
        applicationTiming: r.applicationTimingEn || r.applicationTimingVi,
        frequency: r.frequencyEn || r.frequencyVi,
        warnings: r.warningsEn || r.warningsVi,
      });
    }
    const res = await translateJsonPayload(payload, 'clinic-recipes');
    Object.assign(existing.recipes, res);
    writeJsonAtomic(outPath, existing);
    console.log(`[clinic] recipes (${recPending.length}) done`);
  }

  const casePending = ccMod.INITIAL_CLINIC_QUESTIONS.filter((q) => !existing.cases[q.id] || hasViDiacriticsDeep(existing.cases[q.id]));
  if (casePending.length) {
    const payload = {};
    for (const q of casePending) {
      const en = cstMod.CLINIC_ENGLISH_MAP[q.id] || {};
      payload[q.id] = cleanObj({
        title: en.title || q.title,
        description: en.description || q.description,
        plant_name_hint: en.plant_name_hint || q.plant_name_hint,
        symptoms: en.symptoms || q.symptoms,
        ai_instant_diagnosis: en.ai_instant_diagnosis || q.ai_instant_diagnosis,
        created_at: en.created_at || q.created_at,
        answers: (en.answers || q.answers || []).map((a) => ({
          id: a.id,
          author_name: a.author_name,
          author_badge: a.author_badge,
          content: a.content,
          created_at: a.created_at,
        })),
      });
    }
    const res = await translateJsonPayload(payload, 'clinic-cases');
    Object.assign(existing.cases, res);
    writeJsonAtomic(outPath, existing);
    console.log(`[clinic] cases (${casePending.length}) done`);
  }

  const swapPending = soMod.SEED_SWAP_OFFERS.filter((o) => !existing.swapOffers[o.id] || hasViDiacriticsDeep(existing.swapOffers[o.id]));
  if (swapPending.length) {
    const payload = {};
    for (const o of swapPending) {
      const en = cstMod.SWAP_ENGLISH_MAP[o.id] || {};
      payload[o.id] = cleanObj({
        location_name: en.location_name || o.location_name,
        province_name: en.province_name || o.province_name,
        plant_name: en.plant_name || o.plant_name,
        item_type: en.item_type || o.item_type,
        wanted_in_return: en.wanted_in_return || o.wanted_in_return,
        description: en.description || o.description,
        contact_note: en.contact_note || o.contact_note,
        created_at: en.created_at || o.created_at,
      });
    }
    const res = await translateJsonPayload(payload, 'clinic-swapOffers');
    Object.assign(existing.swapOffers, res);
    writeJsonAtomic(outPath, existing);
    console.log(`[clinic] swapOffers (${swapPending.length}) done`);
  }

  console.log(`[clinic] COMPLETE: diseases=${Object.keys(existing.diseases).length}, recipes=${Object.keys(existing.recipes).length}, cases=${Object.keys(existing.cases).length}, swapOffers=${Object.keys(existing.swapOffers).length}`);
}

// ---------- DATASET 3: plants.zh.json ----------
function buildPlantSource(plant, enMap) {
  const en = enMap[plant.id];
  if (en) {
    return cleanObj({
      common_name: en.common_name,
      aliases: en.aliases,
      description: en.description,
      quick_answer: en.quick_answer,
      growth_time: en.growth_time,
      seasonality: en.seasonality
        ? cleanObj({
            north: en.seasonality.north,
            central: en.seasonality.central,
            south: en.seasonality.south,
            warning: en.seasonality.warning,
          })
        : undefined,
      medical_info: en.medical_info
        ? cleanObj({
            uses: en.medical_info.uses,
            folk_remedies: en.medical_info.folk_remedies,
            preparation: en.medical_info.preparation,
            toxicity_warning: en.medical_info.toxicity_warning,
            contraindications: en.medical_info.contraindications,
            drug_interactions: en.medical_info.drug_interactions,
            disclaimer: en.medical_info.disclaimer,
            confusion_risk: en.medical_info.confusion_risk
              ? cleanObj({
                  confused_with: en.medical_info.confusion_risk.confused_with,
                  distinguishing_features: en.medical_info.confusion_risk.distinguishing_features,
                })
              : undefined,
          })
        : undefined,
      botanical_details: en.botanical_details
        ? cleanObj({
            family: en.botanical_details.family,
            native_range: en.botanical_details.native_range,
            active_compounds: en.botanical_details.active_compounds,
            ecological_features: en.botanical_details.ecological_features,
            soil_ph: en.botanical_details.soil_ph,
            ideal_temp: en.botanical_details.ideal_temp,
            pot_size: en.botanical_details.pot_size,
          })
        : undefined,
      how_to_grow_steps: en.how_to_grow_steps,
      faqs: en.faqs,
      monetization_tips: en.monetization_tips,
      tags: en.tags,
    });
  }
  return cleanObj({
    common_name: plant.common_name,
    aliases: plant.aliases,
    description: plant.description,
    quick_answer: plant.quick_answer,
    growth_time: plant.growth_time,
    seasonality: plant.seasonality
      ? cleanObj({
          north: plant.seasonality.north,
          central: plant.seasonality.central,
          south: plant.seasonality.south,
          warning: plant.seasonality.warning,
        })
      : undefined,
    medical_info: plant.medical_info
      ? cleanObj({
          uses: plant.medical_info.uses,
          folk_remedies: plant.medical_info.folk_remedies,
          preparation: plant.medical_info.preparation,
          toxicity_warning: plant.medical_info.toxicity_warning,
          disclaimer: plant.medical_info.disclaimer,
          confusion_risk: plant.medical_info.confusion_risk
            ? cleanObj({
                confused_with: plant.medical_info.confusion_risk.confused_with,
                distinguishing_features: plant.medical_info.confusion_risk.distinguishing_features,
              })
            : undefined,
        })
      : undefined,
    botanical_details: plant.botanical_details
      ? cleanObj({
          family: plant.botanical_details.family,
          native_range: plant.botanical_details.native_range,
          active_compounds: plant.botanical_details.active_compounds,
          ecological_features: plant.botanical_details.ecological_features,
          soil_ph: plant.botanical_details.soil_ph,
          ideal_temp: plant.botanical_details.ideal_temp,
          pot_size: plant.botanical_details.pot_size,
        })
      : undefined,
    how_to_grow_steps: plant.how_to_grow_steps,
    faqs: plant.faqs,
    monetization_tips: plant.monetization_tips,
    tags: plant.tags,
  });
}

async function buildPlants() {
  const outPath = path.join(OUT_DIR, 'plants.zh.json');
  const existing = readJsonSafe(outPath, {});

  const [pMod, ptMod] = await Promise.all([
    loadTsModule('src/data/plants.ts'),
    loadTsModule('src/i18n/plantTranslations.ts'),
  ]);

  const pending = pMod.SEED_PLANTS.filter(
    (p) => !existing[p.id] || hasViDiacriticsDeep(existing[p.id]),
  );
  console.log(`[plants] total=${pMod.SEED_PLANTS.length}, pending=${pending.length}`);
  if (!pending.length) return;

  const batches = chunkArray(pending, 6);
  let completed = 0;
  await runPool(batches, CONCURRENCY, async (batch, bi) => {
    const payload = {};
    for (const p of batch) {
      payload[p.id] = buildPlantSource(p, ptMod.PLANT_ENGLISH_MAP);
    }
    const res = await translateJsonPayload(payload, `plants-${bi + 1}/${batches.length}`);
    for (const p of batch) {
      if (res[p.id]) existing[p.id] = res[p.id];
    }
    writeJsonAtomic(outPath, existing);
    completed += batch.length;
    console.log(`[plants] batch ${bi + 1}/${batches.length} done (${completed}/${pending.length})`);
  });

  console.log(`[plants] COMPLETE: ${Object.keys(existing).length}/${pMod.SEED_PLANTS.length}`);
}

// ---------- DATASET 4: agritech.zh.json ----------
async function buildAgritech() {
  const outPath = path.join(OUT_DIR, 'agritech.zh.json');
  const existing = readJsonSafe(outPath, {
    categories: {},
    companies: {},
    news: {},
    newsBodies: {},
  });
  existing.categories ||= {};
  existing.companies ||= {};
  existing.news ||= {};
  existing.newsBodies ||= {};

  const agMod = await loadTsModule('src/data/agritech/index.ts');

  const catPending = agMod.agritechCategories.filter(
    (c) => !existing.categories[c.id] || hasViDiacriticsDeep(existing.categories[c.id]),
  );
  if (catPending.length) {
    const payload = {};
    for (const c of catPending) {
      payload[c.id] = {
        name: c.nameEn || c.name,
        shortName: c.shortNameEn || c.shortName,
        description: c.descriptionEn || c.description,
      };
    }
    const res = await translateJsonPayload(payload, 'agritech-categories');
    Object.assign(existing.categories, res);
    writeJsonAtomic(outPath, existing);
    console.log(`[agritech] categories (${catPending.length}) done`);
  }

  const compPending = agMod.agritechCompanies.filter(
    (c) => !existing.companies[c.slug] || hasViDiacriticsDeep(existing.companies[c.slug]),
  );
  console.log(`[agritech] companies total=${agMod.agritechCompanies.length}, pending=${compPending.length}`);
  if (compPending.length) {
    const batches = chunkArray(compPending, 10);
    let completed = 0;
    await runPool(batches, CONCURRENCY, async (batch, bi) => {
      const payload = {};
      for (const c of batch) {
        payload[c.slug] = cleanObj({
          tagline: c.taglineEn || c.tagline,
          excerpt: c.excerptEn || c.excerpt,
          description: c.descriptionEn || c.description,
          category: c.categoryEn || c.category,
          headquarters: c.headquartersEn || c.headquarters,
          solutions: c.solutionsEn || c.solutions,
          strengths: c.strengthsEn || c.strengths,
          cooperationOpportunity: c.cooperationOpportunityEn || c.cooperationOpportunity,
        });
      }
      const res = await translateJsonPayload(payload, `agritech-companies-${bi + 1}/${batches.length}`);
      for (const c of batch) {
        if (res[c.slug]) existing.companies[c.slug] = res[c.slug];
      }
      writeJsonAtomic(outPath, existing);
      completed += batch.length;
      if ((bi + 1) % 5 === 0 || bi === batches.length - 1) {
        console.log(`[agritech] companies batch ${bi + 1}/${batches.length} done (${completed}/${compPending.length})`);
      }
    });
  }

  // News catalog
  const newsCatalogPath = path.join(ROOT, 'src', 'data', 'agritechNewsCatalog.json');
  const newsCatalog = readJsonSafe(newsCatalogPath, { items: [] });
  const newsPending = (newsCatalog.items || []).filter(
    (n) => !existing.news[n.slug] || hasViDiacriticsDeep(existing.news[n.slug]),
  );
  if (newsPending.length) {
    const payload = {};
    for (const n of newsPending) {
      payload[n.slug] = n.en || n.vi;
    }
    const res = await translateJsonPayload(payload, 'agritech-news-catalog');
    Object.assign(existing.news, res);
    writeJsonAtomic(outPath, existing);
    console.log(`[agritech] news catalog (${newsPending.length}) done`);
  }

  // News bodies
  const newsBodyDir = path.join(ROOT, 'public', 'agritech-news-content');
  if (fs.existsSync(newsBodyDir)) {
    const files = fs.readdirSync(newsBodyDir).filter((f) => f.endsWith('.json'));
    for (const file of files) {
      const data = readJsonSafe(path.join(newsBodyDir, file), null);
      if (!data || !data.slug) continue;
      if (existing.newsBodies[data.slug] && !hasViDiacriticsDeep(existing.newsBodies[data.slug])) continue;
      const src = data.en || data.vi;
      if (!src) continue;
      const res = await translateJsonPayload(src, `agritech-news-body-${data.slug}`);
      existing.newsBodies[data.slug] = res;
      writeJsonAtomic(outPath, existing);
      console.log(`[agritech] news body ${data.slug} done`);
    }
  }

  console.log(`[agritech] COMPLETE: cats=${Object.keys(existing.categories).length}, companies=${Object.keys(existing.companies).length}, news=${Object.keys(existing.news).length}, bodies=${Object.keys(existing.newsBodies).length}`);
}

// ---------- DATASET 5: monetization.zh.json ----------
async function buildMonetization() {
  const outPath = path.join(OUT_DIR, 'monetization.zh.json');
  const existing = readJsonSafe(outPath, {});

  const maMod = await loadTsModule('src/data/monetization/articles/index.ts');
  const pending = maMod.ALL_FULL_ARTICLES.filter(
    (a) => !existing[a.slug] || hasViDiacriticsDeep(existing[a.slug]),
  );
  console.log(`[monetization] total=${maMod.ALL_FULL_ARTICLES.length}, pending=${pending.length}`);
  if (!pending.length) return;

  const batches = chunkArray(pending, 2);
  let completed = 0;
  await runPool(batches, CONCURRENCY, async (batch, bi) => {
    const payload = {};
    for (const a of batch) {
      const srcSteps = (a.sopStepsEn?.length ? a.sopStepsEn : a.sopStepsVi) || [];
      const srcFaqs = (a.faqsEn?.length ? a.faqsEn : a.faqsVi) || [];
      const metrics = a.scientificData?.keyMetrics || [];
      const table = a.scientificData?.comparisonTable;
      payload[a.slug] = cleanObj({
        title: a.titleEn || a.titleVi,
        subtitle: a.subtitleEn || a.subtitleVi,
        excerpt: a.excerptEn || a.excerptVi,
        authorRole: a.authorRoleEn || a.authorRoleVi,
        directAnswerSnippet: a.directAnswerSnippetEn || a.directAnswerSnippetVi,
        deepContent: a.deepContentEn || a.deepContentVi,
        coverImageAlt: a.coverImageAltEn || a.coverImageAltVi,
        coverImageCaption: a.coverImageCaptionEn || a.coverImageCaptionVi,
        urbanSafetyNotice: a.urbanSafetyNoticeEn || a.urbanSafetyNoticeVi,
        steps: srcSteps.map((s) =>
          cleanObj({
            step: s.step,
            title: s.title,
            description: s.description,
            duration: s.duration,
            proTip: s.proTip,
            caution: s.caution,
          }),
        ),
        faqs: srcFaqs.map((f) => ({ question: f.question, answer: f.answer })),
        keyMetrics: metrics.map((m) => ({
          label: m.labelEn || m.labelVi,
          note: m.noteEn || m.noteVi,
        })),
        comparisonTable: table
          ? {
              headers: table.headersEn?.length ? table.headersEn : table.headersVi,
              rows: table.rowsEn?.length ? table.rowsEn : table.rowsVi,
            }
          : undefined,
      });
    }
    const res = await translateJsonPayload(payload, `monetization-${bi + 1}/${batches.length}`);
    for (const a of batch) {
      if (res[a.slug]) existing[a.slug] = res[a.slug];
    }
    writeJsonAtomic(outPath, existing);
    completed += batch.length;
    if ((bi + 1) % 5 === 0 || bi === batches.length - 1) {
      console.log(`[monetization] batch ${bi + 1}/${batches.length} done (${completed}/${pending.length})`);
    }
  });

  console.log(`[monetization] COMPLETE: ${Object.keys(existing).length}/${maMod.ALL_FULL_ARTICLES.length}`);
}

// ---------- DATASET 6: bds.zh.json ----------
async function buildBds() {
  const outPath = path.join(OUT_DIR, 'bds.zh.json');
  const existing = readJsonSafe(outPath, {});

  const bdsMod = await loadTsModule('src/data/multiUseEstate/articles.ts');
  const pending = bdsMod.ESTATE_ARTICLES.filter(
    (a) => !existing[a.slug] || hasViDiacriticsDeep(existing[a.slug]),
  );
  console.log(`[bds] total=${bdsMod.ESTATE_ARTICLES.length}, pending=${pending.length}`);
  if (!pending.length) return;

  const batches = chunkArray(pending, 2);
  let completed = 0;
  await runPool(batches, CONCURRENCY, async (batch, bi) => {
    const payload = {};
    for (const a of batch) {
      const srcSteps = (a.stepsEn?.length ? a.stepsEn : a.stepsVi) || [];
      const srcFaqs = (a.faqsEn?.length ? a.faqsEn : a.faqsVi) || [];
      const metrics = a.keyMetrics || [];
      const table = a.comparisonTable;
      payload[a.slug] = cleanObj({
        title: a.titleEn || a.titleVi,
        subtitle: a.subtitleEn || a.subtitleVi,
        excerpt: a.excerptEn || a.excerptVi,
        authorRole: a.authorRoleEn || a.authorRoleVi,
        executiveSummary: a.executiveSummaryEn || a.executiveSummaryVi,
        deepAnalysis: a.deepAnalysisEn || a.deepAnalysisVi,
        legalNote: a.legalNoteEn || a.legalNoteVi,
        coverImageAlt: a.coverImageAltEn || a.coverImageAltVi,
        coverImageCaption: a.coverImageCaptionEn || a.coverImageCaptionVi,
        steps: srcSteps.map((s) =>
          cleanObj({
            step: s.step,
            title: s.title,
            description: s.description,
            duration: s.duration,
            proTip: s.proTip,
            caution: s.caution,
          }),
        ),
        faqs: srcFaqs.map((f) => ({ question: f.question, answer: f.answer })),
        keyMetrics: metrics.map((m) => ({
          label: m.labelEn || m.labelVi,
          note: m.noteEn || m.noteVi,
        })),
        comparisonTable: table
          ? {
              headers: table.headersEn?.length ? table.headersEn : table.headersVi,
              rows: table.rowsEn?.length ? table.rowsEn : table.rowsVi,
            }
          : undefined,
      });
    }
    const res = await translateJsonPayload(payload, `bds-${bi + 1}/${batches.length}`);
    for (const a of batch) {
      if (res[a.slug]) existing[a.slug] = res[a.slug];
    }
    writeJsonAtomic(outPath, existing);
    completed += batch.length;
    if ((bi + 1) % 5 === 0 || bi === batches.length - 1) {
      console.log(`[bds] batch ${bi + 1}/${batches.length} done (${completed}/${pending.length})`);
    }
  });

  console.log(`[bds] COMPLETE: ${Object.keys(existing).length}/${bdsMod.ESTATE_ARTICLES.length}`);
}

const RUNNERS = {
  calendar: buildCalendar,
  clinic: buildClinic,
  plants: buildPlants,
  agritech: buildAgritech,
  monetization: buildMonetization,
  bds: buildBds,
};

async function main() {
  ensureDir(OUT_DIR);
  const onlyArg = process.argv.find((a) => a.startsWith('--only='));
  const target = onlyArg ? onlyArg.slice('--only='.length).trim() : 'all';
  const list = target === 'all' ? Object.keys(RUNNERS) : [target];

  for (const name of list) {
    if (!RUNNERS[name]) {
      throw new Error(`Unknown dataset "${name}". Valid: ${Object.keys(RUNNERS).join(', ')}`);
    }
    const t0 = Date.now();
    console.log(`\n=== Starting dataset: ${name} ===`);
    await RUNNERS[name]();
    console.log(`=== Finished ${name} in ${((Date.now() - t0) / 1000).toFixed(1)}s ===`);
  }
}

main().catch((err) => {
  console.error('Fatal error:', err?.message || err);
  process.exit(1);
});
