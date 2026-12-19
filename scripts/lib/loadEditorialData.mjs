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

export async function loadEditorialData() {
  const [estateMod, categoriesMod, monetizationArticlesMod, agritechMod, imageUrlMod] = await Promise.all([
    importTsModule('src/data/multiUseEstate/articles.ts'),
    importTsModule('src/data/monetization/categories.ts'),
    importTsModule('src/data/monetization/articles/index.ts'),
    importTsModule('src/data/agritech/index.ts'),
    importTsModule('src/utils/imageUrl.ts'),
  ]);

  return {
    estateArticles: estateMod.ESTATE_ARTICLES || [],
    monetizationCategories: categoriesMod.MONETIZATION_CATEGORIES || [],
    monetizationArticles: monetizationArticlesMod.ALL_FULL_ARTICLES || [],
    agritechCompanies: agritechMod.agritechCompanies || [],
    resolveAbsoluteImageUrl: imageUrlMod.resolveAbsoluteImageUrl,
  };
}
