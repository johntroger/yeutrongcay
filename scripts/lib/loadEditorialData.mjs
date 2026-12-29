import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const REPO_ROOT = path.resolve(__dirname, '../..');

async function importTsModule(relativePath) {
  const absPath = path.join(REPO_ROOT, relativePath);
  const result = await build({
    entryPoints: [absPath],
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

async function readJsonSafe(relativePath, fallback) {
  try {
    const raw = await fs.readFile(path.join(REPO_ROOT, relativePath), 'utf8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export async function loadEditorialData() {
  const [
    estateMod,
    categoriesMod,
    monetizationArticlesMod,
    agritechMod,
    clinicDiseasesMod,
    clinicContentMod,
    clinicSourcesMod,
    imageUrlMod,
    cropCalendarMod,
    cropContentMod,
    marketMod,
    marketInputsMod,
    breakEvenMod,
    supplyMod,
    weatherMod,
    insuranceMod,
    diversifyMod,
    aboutMod,
    priorityMedicinalMod,
    clinicZh,
    marketSeed,
    worldSeed,
    agritechNewsCatalog,
  ] = await Promise.all([
    importTsModule('src/data/multiUseEstate/articles.ts'),
    importTsModule('src/data/monetization/categories.ts'),
    importTsModule('src/data/monetization/articles/index.ts'),
    importTsModule('src/data/agritech/index.ts'),
    importTsModule('src/data/plantDiseases.ts'),
    importTsModule('src/data/clinicContent.ts'),
    importTsModule('src/data/clinicSources.ts'),
    importTsModule('src/utils/imageUrl.ts'),
    importTsModule('src/data/cropCalendar.ts'),
    importTsModule('src/data/cropCalendarContent.ts'),
    importTsModule('src/data/marketContent.ts'),
    importTsModule('src/data/marketInputs.ts'),
    importTsModule('src/data/breakEvenContent.ts'),
    importTsModule('src/data/supplyDemandContent.ts'),
    importTsModule('src/data/weatherYieldContent.ts'),
    importTsModule('src/data/insuranceContent.ts'),
    importTsModule('src/data/diversifyContent.ts'),
    importTsModule('src/data/aboutContent.ts'),
    importTsModule('src/data/priorityMedicinalPlants.ts'),
    readJsonSafe('public/i18n/zh/clinic.zh.json', { diseases: {} }),
    readJsonSafe('public/market/prices-seed.json', { days: [] }),
    readJsonSafe('public/market/world-seed.json', { months: [], series: {} }),
    readJsonSafe('src/data/agritechNewsCatalog.json', { items: [] }),
  ]);

  return {
    estateArticles: estateMod.ESTATE_ARTICLES || [],
    monetizationCategories: categoriesMod.MONETIZATION_CATEGORIES || [],
    monetizationArticles: monetizationArticlesMod.ALL_FULL_ARTICLES || [],
    agritechCompanies: agritechMod.agritechCompanies || [],
    clinicDiseases: clinicDiseasesMod.PLANT_DISEASES || [],
    clinic: { ...clinicContentMod, ...clinicSourcesMod, zh: clinicZh.diseases },
    agritechNewsItems: Array.isArray(agritechNewsCatalog?.items) ? agritechNewsCatalog.items : [],
    market: { ...marketMod, ...marketInputsMod, days: marketSeed.days, world: worldSeed },
    simulation: { ...breakEvenMod, ...supplyMod, ...weatherMod, ...insuranceMod, ...diversifyMod },
    about: aboutMod,
    priorityMedicinal: priorityMedicinalMod,
    cropCalendar: { ...cropCalendarMod, ...cropContentMod },
    resolveAbsoluteImageUrl: imageUrlMod.resolveAbsoluteImageUrl,
  };
}
