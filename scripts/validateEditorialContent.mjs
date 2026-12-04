import fs from 'node:fs';
import path from 'node:path';
import { loadEditorialData, REPO_ROOT } from './lib/loadEditorialData.mjs';

const VALID_ESTATE_PILLARS = new Set([
  'phap-ly-quy-hoach',
  'mo-hinh-dong-tien',
  'kien-truc-sinh-thai',
  'kinh-te-vuon-rung',
  'tai-chinh-quan-tri',
  'thi-truong-khach-hang',
  'van-hanh-hop-tac',
]);

const RISKY_PROFIT_CLAIM_PATTERNS = [
  /cam kết lợi nhuận/i,
  /bảo đảm sinh lời/i,
  /lãi chắc chắn 100%/i,
  /guaranteed profit/i,
  /100%\s+guaranteed\s+return/i,
];

function isNonEmptyString(val) {
  return typeof val === 'string' && val.trim().length > 0;
}

function checkImageAndAttribution(item, label, errors, warnings) {
  if (!isNonEmptyString(item.coverImage)) {
    errors.push(`${label}: Thiếu coverImage`);
  } else {
    const img = item.coverImage.trim();
    if (/\s/.test(img)) {
      errors.push(`${label}: coverImage chứa khoảng trắng không hợp lệ (${img})`);
    } else if (img.startsWith('/')) {
      const publicPath = path.join(REPO_ROOT, 'public', img.slice(1));
      if (!fs.existsSync(publicPath)) {
        errors.push(`${label}: Ảnh nội bộ không tồn tại tại public/${img.slice(1)}`);
      }
    } else if (!/^https?:\/\//i.test(img)) {
      errors.push(`${label}: coverImage phải bắt đầu bằng "/" hoặc "https://" (${img})`);
    }
  }

  if (!isNonEmptyString(item.coverImageAltVi) || !isNonEmptyString(item.coverImageAltEn)) {
    warnings.push(`${label}: Thiếu coverImageAltVi hoặc coverImageAltEn`);
  }
  if (!isNonEmptyString(item.coverImageCredit)) {
    warnings.push(`${label}: Thiếu coverImageCredit (nguồn/quyền sử dụng ảnh)`);
  }
}

function checkReferences(item, label, errors, warnings) {
  if (!Array.isArray(item.references) || item.references.length === 0) {
    warnings.push(`${label}: Chưa có trường references (nguồn tham khảo)`);
    return;
  }
  item.references.forEach((ref, idx) => {
    if (!ref || !isNonEmptyString(ref.title)) {
      errors.push(`${label}: references[${idx}] thiếu title`);
    }
    if (ref?.url && !/^https?:\/\//i.test(ref.url.trim())) {
      errors.push(`${label}: references[${idx}].url không hợp lệ (${ref.url})`);
    }
  });
}

function checkNoRiskyClaims(texts, label, errors) {
  const combined = texts.filter(isNonEmptyString).join('\n');
  for (const pattern of RISKY_PROFIT_CLAIM_PATTERNS) {
    if (pattern.test(combined)) {
      errors.push(`${label}: Phát hiện cụm từ cam kết lợi nhuận rủi ro (${pattern.source})`);
    }
  }
}

function validateCommonFields(item, label, errors) {
  const requiredStrings = [
    'id',
    'slug',
    'titleVi',
    'titleEn',
    'subtitleVi',
    'subtitleEn',
    'excerptVi',
    'excerptEn',
    'authorName',
    'authorRoleVi',
    'authorRoleEn',
    'lastUpdated',
  ];

  for (const field of requiredStrings) {
    if (!isNonEmptyString(item[field])) {
      errors.push(`${label}: Thiếu trường bắt buộc "${field}"`);
    }
  }

  if (isNonEmptyString(item.slug) && !/^[a-z0-9-]+$/.test(item.slug)) {
    errors.push(`${label}: slug "${item.slug}" chỉ được chứa a-z, 0-9 và dấu "-"`);
  }
  if (isNonEmptyString(item.lastUpdated) && !/^\d{4}-\d{2}-\d{2}$/.test(item.lastUpdated)) {
    errors.push(`${label}: lastUpdated "${item.lastUpdated}" phải theo định dạng YYYY-MM-DD`);
  }
  if (!Array.isArray(item.tags) || item.tags.length === 0) {
    errors.push(`${label}: Thiếu tags`);
  }
}

export async function validateEditorialContent({ strict = false } = {}) {
  const { estateArticles, monetizationCategories, monetizationArticles } =
    await loadEditorialData();

  const errors = [];
  const warnings = [];

  const estateIds = new Set();
  const estateSlugs = new Set();

  for (const art of estateArticles) {
    const label = `[BDS:${art.slug || art.id || 'unknown'}]`;
    validateCommonFields(art, label, errors);

    if (art.id) {
      if (estateIds.has(art.id)) errors.push(`${label}: Trùng id "${art.id}"`);
      estateIds.add(art.id);
    }
    if (art.slug) {
      if (estateSlugs.has(art.slug)) errors.push(`${label}: Trùng slug "${art.slug}"`);
      estateSlugs.add(art.slug);
    }
    if (!VALID_ESTATE_PILLARS.has(art.pillarId)) {
      errors.push(`${label}: pillarId không hợp lệ "${art.pillarId}"`);
    }
    if (!isNonEmptyString(art.executiveSummaryVi) || !isNonEmptyString(art.executiveSummaryEn)) {
      errors.push(`${label}: Thiếu executiveSummaryVi hoặc executiveSummaryEn`);
    }
    if (!isNonEmptyString(art.deepAnalysisVi) || !isNonEmptyString(art.deepAnalysisEn)) {
      errors.push(`${label}: Thiếu deepAnalysisVi hoặc deepAnalysisEn`);
    }
    if (!isNonEmptyString(art.legalNoteVi) || !isNonEmptyString(art.legalNoteEn)) {
      errors.push(`${label}: Thiếu legalNoteVi hoặc legalNoteEn`);
    }
    if (!Array.isArray(art.stepsVi) || art.stepsVi.length < 3) {
      errors.push(`${label}: stepsVi cần tối thiểu 3 bước`);
    }
    if (!Array.isArray(art.stepsEn) || art.stepsEn.length < 3) {
      errors.push(`${label}: stepsEn cần tối thiểu 3 bước`);
    }
    if (!Array.isArray(art.faqsVi) || art.faqsVi.length < 1) {
      errors.push(`${label}: faqsVi cần tối thiểu 1 câu hỏi`);
    } else if (art.faqsVi.length < 2) {
      warnings.push(`${label}: faqsVi mới có ${art.faqsVi.length} câu hỏi (khuyến nghị >= 2)`);
    }
    if (!Array.isArray(art.faqsEn) || art.faqsEn.length < 1) {
      errors.push(`${label}: faqsEn cần tối thiểu 1 câu hỏi`);
    } else if (art.faqsEn.length < 2) {
      warnings.push(`${label}: faqsEn mới có ${art.faqsEn.length} câu hỏi (khuyến nghị >= 2)`);
    }
    if (!Array.isArray(art.keyMetrics) || art.keyMetrics.length < 2) {
      errors.push(`${label}: keyMetrics cần tối thiểu 2 chỉ số`);
    }

    checkImageAndAttribution(art, label, errors, warnings);
    checkReferences(art, label, errors, warnings);
    checkNoRiskyClaims(
      [
        art.titleVi,
        art.titleEn,
        art.excerptVi,
        art.excerptEn,
        art.executiveSummaryVi,
        art.executiveSummaryEn,
        art.deepAnalysisVi,
        art.deepAnalysisEn,
      ],
      label,
      errors
    );
  }

  const validCategorySlugs = new Set(monetizationCategories.map((c) => c.slug));
  const monetizationIds = new Set();
  const monetizationRouteKeys = new Set();

  for (const art of monetizationArticles) {
    const label = `[Monetization:${art.categorySlug || '?'}/${art.slug || art.id || 'unknown'}]`;
    validateCommonFields(art, label, errors);

    if (art.id) {
      if (monetizationIds.has(art.id)) errors.push(`${label}: Trùng id "${art.id}"`);
      monetizationIds.add(art.id);
    }
    if (!validCategorySlugs.has(art.categorySlug)) {
      errors.push(`${label}: categorySlug không hợp lệ "${art.categorySlug}"`);
    }
    const routeKey = `${art.categorySlug}/${art.slug}`;
    if (monetizationRouteKeys.has(routeKey)) {
      errors.push(`${label}: Trùng route "${routeKey}"`);
    }
    monetizationRouteKeys.add(routeKey);

    if (!isNonEmptyString(art.directAnswerSnippetVi) || !isNonEmptyString(art.directAnswerSnippetEn)) {
      errors.push(`${label}: Thiếu directAnswerSnippetVi hoặc directAnswerSnippetEn`);
    }
    if (!isNonEmptyString(art.deepContentVi) || !isNonEmptyString(art.deepContentEn)) {
      errors.push(`${label}: Thiếu deepContentVi hoặc deepContentEn`);
    }
    if (!Array.isArray(art.sopStepsVi) || art.sopStepsVi.length < 3) {
      errors.push(`${label}: sopStepsVi cần tối thiểu 3 bước`);
    }
    if (!Array.isArray(art.sopStepsEn) || art.sopStepsEn.length < 3) {
      errors.push(`${label}: sopStepsEn cần tối thiểu 3 bước`);
    }
    if (!Array.isArray(art.faqsVi) || art.faqsVi.length < 1) {
      errors.push(`${label}: faqsVi cần tối thiểu 1 câu hỏi`);
    } else if (art.faqsVi.length < 2) {
      warnings.push(`${label}: faqsVi mới có ${art.faqsVi.length} câu hỏi (khuyến nghị >= 2)`);
    }
    if (!Array.isArray(art.faqsEn) || art.faqsEn.length < 1) {
      errors.push(`${label}: faqsEn cần tối thiểu 1 câu hỏi`);
    } else if (art.faqsEn.length < 2) {
      warnings.push(`${label}: faqsEn mới có ${art.faqsEn.length} câu hỏi (khuyến nghị >= 2)`);
    }
    if (!art.scientificData || !Array.isArray(art.scientificData.keyMetrics) || art.scientificData.keyMetrics.length < 2) {
      errors.push(`${label}: scientificData.keyMetrics cần tối thiểu 2 chỉ số`);
    }

    checkImageAndAttribution(art, label, errors, warnings);
    checkReferences(art, label, errors, warnings);
    checkNoRiskyClaims(
      [
        art.titleVi,
        art.titleEn,
        art.excerptVi,
        art.excerptEn,
        art.directAnswerSnippetVi,
        art.directAnswerSnippetEn,
        art.deepContentVi,
        art.deepContentEn,
      ],
      label,
      errors
    );
  }

  const isValid = strict ? errors.length === 0 && warnings.length === 0 : errors.length === 0;

  return {
    isValid,
    checkedEstate: estateArticles.length,
    checkedMonetization: monetizationArticles.length,
    errors,
    warnings,
  };
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) ===
    path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));

if (isDirectRun) {
  const strict = process.argv.includes('--strict');
  validateEditorialContent({ strict })
    .then((result) => {
      console.log(
        `Editorial validation: Estate=${result.checkedEstate}, Monetization=${result.checkedMonetization}, Errors=${result.errors.length}, Warnings=${result.warnings.length}`
      );
      if (result.warnings.length > 0) {
        console.warn('\nWarnings (legacy/attribution gaps):');
        result.warnings.slice(0, 15).forEach((w) => console.warn(`  - ${w}`));
        if (result.warnings.length > 15) {
          console.warn(`  ... and ${result.warnings.length - 15} more warnings.`);
        }
      }
      if (result.errors.length > 0) {
        console.error('\nErrors:');
        result.errors.forEach((e) => console.error(`  - ${e}`));
      }
      if (!result.isValid) {
        process.exit(1);
      }
    })
    .catch((err) => {
      console.error('Editorial validation crashed:', err);
      process.exit(1);
    });
}
