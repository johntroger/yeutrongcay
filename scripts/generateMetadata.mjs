import fs from 'node:fs/promises';
import path from 'node:path';
import { loadEditorialData, REPO_ROOT } from './lib/loadEditorialData.mjs';

export async function generateMetadataFiles() {
  const {
    estateArticles,
    monetizationCategories,
    monetizationArticles,
    agritechCompanies,
    resolveAbsoluteImageUrl,
  } = await loadEditorialData();

  const bdsMetadata = {
    'bds-da-dung': {
      title: 'Bất Động Sản Đa Dụng & Sinh Thái (Luật Đất Đai 2024) | Yêu Trồng Cây',
      description:
        'Chuyên trang Bất động sản đa dụng: pháp lý, mô hình khai thác, kiến trúc sinh thái, kinh tế vườn rừng, tài chính, phát triển khách hàng và hợp tác vận hành.',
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
          'Cổng tri thức & công cụ nông nghiệp đô thị: gợi ý mô hình theo ban công, mô phỏng chi phí thử nghiệm có hao hụt, 6 công cụ tương tác và 144+ cẩm nang từ 6 chuyên mục độc lập.',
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

  const agritechMetadata = {
    'san-agritech': {
      title: `Sàn Agritech Việt Nam (${agritechCompanies.length}+ Công Ty Nông Nghiệp Công Nghệ Cao) | Yêu Trồng Cây`,
      description:
        'Tra cứu các công ty Agritech và nông nghiệp công nghệ cao uy tín tại Việt Nam: IoT nông trại thông minh, nhà màng thủy canh, drone nông nghiệp, sinh học, truy xuất nguồn gốc, chuỗi cung ứng B2B và chuỗi lạnh.',
      image: resolveAbsoluteImageUrl('/yeutrongcay-nong-nghiep-so.jpg'),
    },
  };

  for (const company of agritechCompanies) {
    const routeKey = `san-agritech/${company.slug}`;
    agritechMetadata[routeKey] = {
      title: `${company.name} — Giải Pháp, Công Nghệ & Link Website | Sàn Agritech Yêu Trồng Cây`,
      description: `${company.name}: ${company.excerpt}`,
      image: resolveAbsoluteImageUrl('/yeutrongcay-nong-nghiep-so.jpg'),
      lastmod: company.verifiedAt,
    };
  }

  const bdsOutPath = path.join(REPO_ROOT, 'api', 'bds_metadata.json');
  const monetizationOutPath = path.join(REPO_ROOT, 'api', 'monetization_metadata.json');
  const agritechOutPath = path.join(REPO_ROOT, 'api', 'agritech_metadata.json');

  await Promise.all([
    fs.writeFile(bdsOutPath, `${JSON.stringify(bdsMetadata, null, 2)}\n`, 'utf8'),
    fs.writeFile(monetizationOutPath, `${JSON.stringify(monetizationMetadata, null, 2)}\n`, 'utf8'),
    fs.writeFile(agritechOutPath, `${JSON.stringify(agritechMetadata, null, 2)}\n`, 'utf8'),
  ]);

  return {
    bdsCount: Object.keys(bdsMetadata).length,
    monetizationCategoryCount: Object.keys(monetizationMetadata.categories).length,
    monetizationArticleCount: Object.keys(monetizationMetadata.articles).length,
    agritechCount: Object.keys(agritechMetadata).length,
  };
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));

if (isDirectRun) {
  generateMetadataFiles()
    .then((summary) => {
      console.log(
        `Generated metadata: BDS=${summary.bdsCount}, Categories=${summary.monetizationCategoryCount}, Articles=${summary.monetizationArticleCount}, Agritech=${summary.agritechCount}`
      );
    })
    .catch((err) => {
      console.error('Failed to generate metadata:', err);
      process.exit(1);
    });
}
