import fs from 'node:fs/promises';
import path from 'node:path';
import { loadEditorialData, REPO_ROOT } from './lib/loadEditorialData.mjs';

export async function generateMetadataFiles() {
  const {
    estateArticles,
    monetizationCategories,
    monetizationArticles,
    resolveAbsoluteImageUrl,
  } = await loadEditorialData();

  const bdsMetadata = {
    'bds-da-dung': {
      title: 'Bất Động Sản Đa Dụng & Sinh Thái (Luật Đất Đai 2024) | Yêu Trồng Cây',
      description:
        'Chuyên trang nghiên cứu Bất động sản đa dụng: Pháp lý Điều 218 Luật Đất đai 2024, mô hình Farmstay dược liệu, kiến trúc Permaculture, kinh tế vườn rừng & thẩm định tài chính.',
      image: resolveAbsoluteImageUrl('/yeutrongcay-nong-nghiep-so.jpg'),
    },
  };

  for (const article of estateArticles) {
    const routeKey = `bds-da-dung/${article.slug}`;
    bdsMetadata[routeKey] = {
      title: `${article.titleVi} | Yêu Trồng Cây`,
      description: article.excerptVi || article.subtitleVi,
      image: resolveAbsoluteImageUrl(article.coverImage),
      lastmod: article.lastUpdated,
    };
  }

  const pillarByCategory = new Map();
  for (const article of monetizationArticles) {
    if (article.isPillar && !pillarByCategory.has(article.categorySlug)) {
      pillarByCategory.set(article.categorySlug, article);
    }
  }

  const monetizationMetadata = {
    categories: {
      'kiem-tien-tu-vuon': {
        title: 'Kinh Tế Xanh & Nông Nghiệp Đô Thị Tuần Hoàn | Yêu Trồng Cây',
        description:
          'Cổng thông tin và bộ công cụ tính toán nông nghiệp đô thị: Vườn ươm nhân giống, chế biến sâu dược liệu, setup ban công, tuần hoàn rác trùn quế, rau mầm 7 ngày và cảm biến IoT.',
        image: resolveAbsoluteImageUrl('/yeutrongcay-nong-nghiep-so.jpg'),
      },
    },
    articles: {},
  };

  for (const cat of monetizationCategories) {
    const pillar = pillarByCategory.get(cat.slug);
    monetizationMetadata.categories[cat.slug] = {
      title: `${cat.titleVi} | Yêu Trồng Cây`,
      description: cat.descriptionVi,
      image: resolveAbsoluteImageUrl(pillar?.coverImage, '/yeutrongcay-nong-nghiep-so.jpg'),
    };
  }

  for (const article of monetizationArticles) {
    const routeKey = `${article.categorySlug}/${article.slug}`;
    monetizationMetadata.articles[routeKey] = {
      title: `${article.titleVi} | Yêu Trồng Cây`,
      description: article.excerptVi || article.directAnswerSnippetVi,
      image: resolveAbsoluteImageUrl(article.coverImage),
      lastmod: article.lastUpdated,
    };
  }

  const bdsOutPath = path.join(REPO_ROOT, 'api', 'bds_metadata.json');
  const monetizationOutPath = path.join(REPO_ROOT, 'api', 'monetization_metadata.json');

  await Promise.all([
    fs.writeFile(bdsOutPath, `${JSON.stringify(bdsMetadata, null, 2)}\n`, 'utf8'),
    fs.writeFile(monetizationOutPath, `${JSON.stringify(monetizationMetadata, null, 2)}\n`, 'utf8'),
  ]);

  return {
    bdsCount: Object.keys(bdsMetadata).length,
    monetizationCategoryCount: Object.keys(monetizationMetadata.categories).length,
    monetizationArticleCount: Object.keys(monetizationMetadata.articles).length,
  };
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));

if (isDirectRun) {
  generateMetadataFiles()
    .then((summary) => {
      console.log(
        `Generated metadata: BDS=${summary.bdsCount}, Categories=${summary.monetizationCategoryCount}, Articles=${summary.monetizationArticleCount}`
      );
    })
    .catch((err) => {
      console.error('Failed to generate metadata:', err);
      process.exit(1);
    });
}
