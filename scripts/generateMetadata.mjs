import fs from 'node:fs/promises';
import path from 'node:path';
import { loadEditorialData, REPO_ROOT } from './lib/loadEditorialData.mjs';
import { generateBotContent } from './generateBotContent.mjs';

export async function generateMetadataFiles() {
  const editorialData = await loadEditorialData();
  const {
    estateArticles,
    monetizationCategories,
    monetizationArticles,
    agritechCompanies,
    clinicDiseases,
    agritechNewsItems,
    resolveAbsoluteImageUrl,
  } = editorialData;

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

  const agritechNewsMetadata = {
    'tin-nong-nghiep-cnc': {
      title: 'Tin Tức Nông Nghiệp Công Nghệ Cao — Ngày, Tuần, Tháng, Năm | Yêu Trồng Cây',
      description:
        'Tổng hợp và phân tích Tin tức Nông nghiệp Công nghệ cao & Agritech theo chu kỳ Ngày, Tuần, Tháng, Năm: IoT, nhà màng thủy canh, AI, drone, sinh học và chuỗi lạnh kèm biểu đồ tương tác.',
      image: resolveAbsoluteImageUrl('/yeutrongcay-nong-nghiep-so.jpg'),
    },
    'tin-nong-nghiep-cnc/theo-ngay': {
      title: 'Bản Tin Nông Nghiệp Công Nghệ Cao Theo Ngày | Yêu Trồng Cây',
      description:
        'Cập nhật nhanh diễn biến Nông nghiệp Công nghệ cao & Agritech Việt Nam và quốc tế hằng ngày kèm biểu đồ dữ liệu chuẩn hóa.',
      image: resolveAbsoluteImageUrl('/yeutrongcay-nong-nghiep-so.jpg'),
    },
    'tin-nong-nghiep-cnc/theo-tuan': {
      title: 'Bản Tin Nông Nghiệp Công Nghệ Cao Theo Tuần | Yêu Trồng Cây',
      description:
        'Tổng kết tuần Nông nghiệp Công nghệ cao: xu hướng IoT, nhà màng thủy canh, drone, công nghệ sinh học và chính sách nông nghiệp xanh.',
      image: resolveAbsoluteImageUrl('/yeutrongcay-nong-nghiep-so.jpg'),
    },
    'tin-nong-nghiep-cnc/theo-thang': {
      title: 'Báo Cáo Nông Nghiệp Công Nghệ Cao Theo Tháng | Yêu Trồng Cây',
      description:
        'Phân tích tháng về thị trường Agritech, so sánh cùng kỳ và yếu tố mùa vụ kèm biểu đồ tương tác đa chiều.',
      image: resolveAbsoluteImageUrl('/yeutrongcay-nong-nghiep-so.jpg'),
    },
    'tin-nong-nghiep-cnc/theo-nam': {
      title: 'Toàn Cảnh Nông Nghiệp Công Nghệ Cao Theo Năm | Yêu Trồng Cây',
      description:
        'Báo cáo tổng kết năm về xu hướng đầu tư, công nghệ và chính sách Nông nghiệp Công nghệ cao tại Việt Nam và thế giới.',
      image: resolveAbsoluteImageUrl('/yeutrongcay-nong-nghiep-so.jpg'),
    },
  };

  for (const item of agritechNewsItems) {
    if (!item?.slug) continue;
    const routeKey = `tin-nong-nghiep-cnc/${item.slug}`;
    const viMeta = item.vi || {};
    agritechNewsMetadata[routeKey] = {
      title: `${viMeta.seo_title || viMeta.title || item.slug} | Yêu Trồng Cây`,
      description: viMeta.seo_description || viMeta.excerpt || viMeta.tldr || '',
      image: resolveAbsoluteImageUrl(item.featured_image, '/yeutrongcay-nong-nghiep-so.jpg'),
      lastmod: typeof item.published_at === 'string' ? item.published_at.slice(0, 10) : undefined,
    };
  }

  const clinicDiseasesMetadata = {
    'bac-si-cay-trong/phong-kham-ai': {
      title: 'Phòng Khám AI — Bác Sĩ Cây Trồng Đô Thị (32+ Bệnh) | Yêu Trồng Cây',
      description:
        'Chẩn đoán miễn phí 32+ bệnh cây ban công sân thượng tức thì: hỗ trợ AI Thị Giác đa góc (Gemini), chẩn đoán phân biệt Top 3 và phác đồ hữu cơ chuẩn H15.',
      image: resolveAbsoluteImageUrl('/banner-bg-hero.jpg'),
    },
    'bac-si-cay-trong/kho-benh-pha-che': {
      title: 'Kho Bệnh Cây & Máy Tính Pha Chế Phẩm Hữu Cơ H15 | Yêu Trồng Cây',
      description:
        'Tra cứu 32 hồ sơ sâu bệnh, nấm hại, thiếu dinh dưỡng & rối loạn môi trường kèm ảnh thật/minh họa chuẩn, bộ lọc sidebar TMĐT và máy tính chia liều 6 chế phẩm hữu cơ H15.',
      image: resolveAbsoluteImageUrl('/banner-bg-hero.jpg'),
    },
    'bac-si-cay-trong/so-kham-benh': {
      title: 'Sổ Khám Bệnh Cây & Lộ Trình Hồi Phục 14 Ngày | Yêu Trồng Cây',
      description:
        'Lưu trữ hồ sơ khám bệnh cây ban công cục bộ, tích chọn tiến độ điều trị từng mốc Ngày 1–14, in phiếu khám và đồng bộ sang Nhật Ký Vườn Số.',
      image: resolveAbsoluteImageUrl('/banner-bg-hero.jpg'),
    },
    'bac-si-cay-trong/hoi-quan-nha-vuon': {
      title: 'Hội Quán Nhà Vườn — Hỏi Đáp Ca Bệnh Thực Tế | Yêu Trồng Cây',
      description:
        'Cộng đồng chia sẻ ca bệnh cây trồng thực tế 3 miền: lọc theo vùng miền/trạng thái đã kiểm chứng, phóng to ảnh lá bệnh và thảo luận kinh nghiệm hữu cơ an toàn.',
      image: resolveAbsoluteImageUrl('/banner-bg-hero.jpg'),
    },
  };
  for (const disease of clinicDiseases) {
    if (!disease?.slug) continue;
    const routeKey = `bac-si-cay-trong/${disease.slug}`;
    clinicDiseasesMetadata[routeKey] = {
      title: `${disease.nameVi} (${disease.scientificName}) - Cách Trị Hữu Cơ H15 | Yêu Trồng Cây`,
      description: `${disease.visualSignsVi?.[0] || ''} ${disease.causeVi || ''}`.trim(),
      image: resolveAbsoluteImageUrl(disease.imageUrl, '/banner-bg-hero.jpg'),
      imageCredit: disease.imageCredit || '',
      imageLicense: disease.imageLicense || '',
    };
  }

  const bdsOutPath = path.join(REPO_ROOT, 'api', 'bds_metadata.json');
  const monetizationOutPath = path.join(REPO_ROOT, 'api', 'monetization_metadata.json');
  const agritechOutPath = path.join(REPO_ROOT, 'api', 'agritech_metadata.json');
  const agritechNewsOutPath = path.join(REPO_ROOT, 'api', 'agritech_news_metadata.json');
  const clinicDiseasesOutPath = path.join(REPO_ROOT, 'api', 'clinic_diseases_metadata.json');

  // Số liệu tổng cho trang chủ và trang Giới thiệu, để không phải tải cả kho dữ liệu chỉ để đếm
  const plants = JSON.parse(await fs.readFile(path.join(REPO_ROOT, 'api', 'plants_data.json'), 'utf8'));
  const plantsByCategory = {};
  for (const plant of plants) plantsByCategory[plant.category] = (plantsByCategory[plant.category] || 0) + 1;
  const siteStats = {
    plants: plants.length,
    plantsByCategory,
    articles: editorialData.monetizationArticles.length + editorialData.estateArticles.length,
  };

  await Promise.all([
    fs.writeFile(path.join(REPO_ROOT, 'api', 'site_stats.json'), `${JSON.stringify(siteStats, null, 2)}\n`, 'utf8'),
    fs.writeFile(bdsOutPath, `${JSON.stringify(bdsMetadata, null, 2)}\n`, 'utf8'),
    fs.writeFile(monetizationOutPath, `${JSON.stringify(monetizationMetadata, null, 2)}\n`, 'utf8'),
    fs.writeFile(agritechOutPath, `${JSON.stringify(agritechMetadata, null, 2)}\n`, 'utf8'),
    fs.writeFile(agritechNewsOutPath, `${JSON.stringify(agritechNewsMetadata, null, 2)}\n`, 'utf8'),
    fs.writeFile(clinicDiseasesOutPath, `${JSON.stringify(clinicDiseasesMetadata, null, 2)}\n`, 'utf8'),
  ]);

  const botPageCount = await generateBotContent(editorialData);

  return {
    botPageCount,
    bdsCount: Object.keys(bdsMetadata).length,
    monetizationCategoryCount: Object.keys(monetizationMetadata.categories).length,
    monetizationArticleCount: Object.keys(monetizationMetadata.articles).length,
    agritechCount: Object.keys(agritechMetadata).length,
    agritechNewsCount: Object.keys(agritechNewsMetadata).length,
    clinicDiseasesCount: Object.keys(clinicDiseasesMetadata).length,
  };
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));

if (isDirectRun) {
  generateMetadataFiles()
    .then((summary) => {
      console.log(
        `Generated metadata: BDS=${summary.bdsCount}, Categories=${summary.monetizationCategoryCount}, Articles=${summary.monetizationArticleCount}, Agritech=${summary.agritechCount}, AgritechNews=${summary.agritechNewsCount}, ClinicDiseases=${summary.clinicDiseasesCount}, BotPages=${summary.botPageCount}`
      );
    })
    .catch((err) => {
      console.error('Failed to generate metadata:', err);
      process.exit(1);
    });
}
