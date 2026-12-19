#!/usr/bin/env node
/**
 * Pipeline kiểm định & xuất bản Tin tức Nông nghiệp Công nghệ cao từ content/agritech-news-incoming/<slug>/
 * (Song ngữ bắt buộc: Việt – Anh).
 *
 *   node scripts/publish-agritech-news.mjs --check                  Kiểm tra gói "ready"
 *   node scripts/publish-agritech-news.mjs --check --include-drafts Kiểm tra cả bản nháp
 *   node scripts/publish-agritech-news.mjs --apply                  Ghi public/agritech-news-content/<slug>.json
 *                                                                   và cập nhật src/data/agritechNewsCatalog.json
 *   Chỉ dùng --slug=<slug> với --check. --apply luôn dựng toàn bộ danh mục.
 */
import fs from 'node:fs';
import path from 'node:path';

export const NEWS_CADENCES = ['daily', 'weekly', 'monthly', 'yearly'];
export const AGRITECH_FOCUS_TAGS = [
  'iot-cam-bien-tu-dong',
  'nha-mang-thuy-canh',
  'ai-drone-robot',
  'cong-nghe-sinh-hoc-giong',
  'truy-xuat-chuoi-lanh',
  'thuy-san-chan-nuoi-cnc',
  'chinh-sach-dau-tu-tin-chi-carbon',
];
export const CHART_TYPES = [
  'line',
  'area',
  'bar',
  'grouped_bar',
  'stacked_bar',
  'combo',
  'horizontal_bar',
  'donut',
];
const PERIOD_KEY_RE = {
  daily: /^\d{4}-\d{2}-\d{2}$/,
  weekly: /^\d{4}-W(?:0[1-9]|[1-4]\d|5[0-3])$/,
  monthly: /^\d{4}-(?:0[1-9]|1[0-2])$/,
  yearly: /^\d{4}$/,
};
const MIN_CHARTS_BY_CADENCE = { daily: 1, weekly: 2, monthly: 3, yearly: 4 };
const REQUIRED_LANGS = ['vi', 'en'];
const STATUSES = ['draft', 'ready', 'archived'];
const IMG_EXT = /\.(webp|jpe?g|png)$/i;
const MAX_IMG_BYTES = 600 * 1024;
const VN_RE = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/;
const YMD_RE = /^\d{4}-\d{2}-\d{2}$/;

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const str = (v) => typeof v === 'string' && v.trim() !== '';

function bilingual(errors, obj, label, { min = 1, max = 0 } = {}) {
  if (!isObj(obj)) {
    errors.push(`${label} phải là object { vi, en }`);
    return;
  }
  for (const l of REQUIRED_LANGS) {
    const v = obj[l];
    if (!str(v)) {
      errors.push(`${label}.${l} bắt buộc (chuỗi không rỗng)`);
    } else {
      if (v.length < min) errors.push(`${label}.${l} quá ngắn (< ${min} ký tự)`);
      if (max && v.length > max) errors.push(`${label}.${l} quá dài (${v.length} > ${max} ký tự)`);
    }
  }
  if (str(obj.en) && VN_RE.test(obj.en)) {
    errors.push(`${label}.en chứa ký tự tiếng Việt có dấu`);
  }
}

function validateHtml(html, label, errors) {
  if (/<\s*(script|iframe|style|object|embed)\b/i.test(html)) {
    errors.push(`${label}: cấm thẻ script/iframe/style/object/embed`);
  }
  if (/\son[a-z]+\s*=/i.test(html)) errors.push(`${label}: cấm thuộc tính sự kiện on*=`);
  if (/\sstyle\s*=/i.test(html)) errors.push(`${label}: cấm style inline`);
  if (/javascript:/i.test(html)) errors.push(`${label}: cấm javascript: URL`);
  if (/<\s*h1\b/i.test(html)) errors.push(`${label}: không dùng <h1> trong thân bài`);
  if (!/<p[\s>]/i.test(html)) errors.push(`${label}: thiếu đoạn <p>`);
  if (label.endsWith('.en.html') && VN_RE.test(html)) {
    errors.push(`${label}: phát hiện ký tự tiếng Việt có dấu trong bản tiếng Anh`);
  }
}

function registrationLinks(html, lang, errors) {
  const title =
    lang === 'vi'
      ? 'Sự kiện Nông nghiệp Công nghệ cao sắp diễn ra'
      : 'Upcoming high-tech agriculture events';
  const empty =
    lang === 'vi'
      ? 'Chưa có sự kiện nào được xác minh là đang mở đăng ký.'
      : 'No upcoming events with open registration could be verified.';
  const sections = html
    .split(/<h2\b[^>]*>/i)
    .slice(1)
    .filter((s) => s.split(/<\/h2>/i)[0].trim() === title);
  if (sections.length !== 1) {
    errors.push(`body.${lang} cần đúng một mục ${title}`);
    return [];
  }
  const body = sections[0].split(/<\/h2>/i)[1]?.trim() || '';
  if (body === `<p>${empty}</p>`) return [];
  const events = body.split(/<h3\b[^>]*>/i).slice(1);
  if (!events.length) errors.push(`body.${lang} thiếu sự kiện hoặc thông báo trống`);
  const links = [];
  for (const event of events) {
    const anchors = [...event.matchAll(/<a\b[^>]*>.*?<\/a>/gis)];
    const anchor = anchors[0]?.[0] || '';
    const href = anchor.match(/^<a\b[^>]*?\shref=["']([^"']+)["']/i)?.[1].replaceAll('&amp;', '&');
    const url = href && URL.canParse(href) ? new URL(href) : null;
    const label = anchor.replace(/<[^>]+>/g, '').trim();
    if (
      anchors.length !== 1 ||
      !url ||
      url.protocol !== 'https:' ||
      url.username ||
      url.password ||
      (url.pathname === '/' && !url.search) ||
      !label.startsWith(lang === 'vi' ? 'Đăng ký ' : 'Register ') ||
      !event.split(/<\/h3>/i)[0].trim() ||
      !/<\/h3>/i.test(event)
    ) {
      errors.push(`body.${lang} cần tên sự kiện và một liên kết đăng ký HTTPS trực tiếp cho mỗi sự kiện`);
    } else {
      links.push(url.href);
    }
  }
  if (new Set(links).size !== links.length) errors.push(`body.${lang} trùng liên kết đăng ký`);
  return links;
}

function validateEditorial(meta, bodies, errors) {
  const nm = meta.news_meta;
  if (nm?.cadence === 'daily') {
    const day = nm.period_key;
    const published = new Date(meta.published_at);
    if (
      meta.slug !== `tin-nong-nghiep-cnc-ngay-${day}` ||
      nm.period_range?.from !== day ||
      nm.period_range?.to !== day ||
      !Number.isFinite(published.getTime()) ||
      published.toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' }) !== day
    ) {
      errors.push('Slug, ngày đăng tại Việt Nam và khoảng thời gian phải khớp kỳ ngày');
    }
    const vi = registrationLinks(bodies.vi || '', 'vi', errors);
    const en = registrationLinks(bodies.en || '', 'en', errors);
    if (vi.length !== en.length || vi.some((link, i) => link !== en[i])) {
      errors.push('Liên kết đăng ký VI và EN phải khớp từng sự kiện');
    }
  }
  for (const lang of REQUIRED_LANGS) {
    const headings = lang === 'vi' ? ['Việt Nam', 'Quốc tế'] : ['Vietnam', 'International'];
    const sections = (bodies[lang] || '').split(/<h2\b[^>]*>/i).slice(1);
    for (const heading of headings) {
      const section = sections.find((s) => s.split(/<\/h2>/i)[0].trim() === heading);
      const text = (part) => part?.replace(/<[^>]+>/g, '').trim();
      const story = section?.match(/<h3\b[^>]*>(.*?)<\/h3>.*?<p\b[^>]*>(.*?)<\/p>/is);
      if (!text(story?.[1]) || !text(story?.[2])) {
        errors.push(`body.${lang} thiếu tin trong mục ${heading}`);
      }
    }
    const refs = meta.citations?.[lang];
    if (
      !Array.isArray(refs) ||
      new Set(refs.map((r) => r?.url)).size < 2 ||
      refs.some(
        (r) =>
          !str(r?.publisher) ||
          !str(r.title) ||
          !YMD_RE.test(r.accessed_at) ||
          !URL.canParse(r.url) ||
          !/^https?:$/.test(new URL(r.url).protocol) ||
          new URL(r.url).pathname === '/',
      )
    ) {
      errors.push(`citations.${lang} cần ít nhất hai nguồn trực tiếp có tên, đơn vị và ngày truy cập`);
    }
    const faq = meta.faq?.[lang];
    if (!Array.isArray(faq) || !faq.length || faq.some((f) => !str(f?.q) || !str(f.a))) {
      errors.push(`faq.${lang} thiếu câu hỏi hoặc câu trả lời`);
    }
    const q = meta.quiz?.[lang];
    if (
      !str(q?.prompt) ||
      !str(q.explanation) ||
      !Array.isArray(q.options) ||
      q.options.length < 2 ||
      !q.options.every(str) ||
      !Number.isInteger(q.correctIndex) ||
      !str(q.options[q.correctIndex])
    ) {
      errors.push(`quiz.${lang} thiếu nội dung hoặc đáp án không hợp lệ`);
    }
  }
  if (meta.quiz?.vi?.correctIndex !== meta.quiz?.en?.correctIndex) {
    errors.push('Đáp án quiz VI và EN không cùng vị trí');
  }
}

function extractChartAnchors(html) {
  const ids = [];
  for (const m of html.matchAll(/<figure[^>]*data-ytc-chart="([^"]+)"[^>]*>/gi)) {
    ids.push(m[1]);
  }
  return ids;
}

function localizeKpi(kpi, lang) {
  const change =
    typeof kpi.change === 'string'
      ? kpi.change
      : isObj(kpi.change)
        ? kpi.change[lang] || kpi.change.vi || ''
        : undefined;
  return {
    label: isObj(kpi.label) ? kpi.label[lang] || kpi.label.vi : String(kpi.label || ''),
    value: String(kpi.value || ''),
    ...(change ? { change } : {}),
    ...(kpi.trend ? { trend: kpi.trend } : {}),
  };
}

function localizeChart(chart, lang) {
  return {
    id: chart.id,
    type: chart.type,
    title: chart.title[lang],
    ...(chart.subtitle ? { subtitle: chart.subtitle[lang] } : {}),
    unit: chart.unit[lang],
    x_labels: chart.x_labels[lang],
    series: chart.series.map((s) => ({
      name: s.name[lang],
      ...(s.style ? { style: s.style } : {}),
      ...(s.axis ? { axis: s.axis } : {}),
      values: s.values,
    })),
    ...(chart.reference_line
      ? {
          reference_line: {
            value: chart.reference_line.value,
            label: chart.reference_line.label[lang],
          },
        }
      : {}),
    source: chart.source[lang],
    as_of: chart.as_of,
  };
}

function validatePackage(pkgDir) {
  const errors = [];
  const dirName = path.basename(pkgDir);
  const metaPath = path.join(pkgDir, 'meta.json');

  if (!fs.existsSync(metaPath)) {
    return { ok: false, dirName, errors: ['Thiếu meta.json'] };
  }

  let meta;
  try {
    meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
  } catch (err) {
    return { ok: false, dirName, errors: [`meta.json lỗi JSON: ${err.message}`] };
  }

  if (meta.schema_version !== 1) errors.push('schema_version phải bằng 1');
  if (!STATUSES.includes(meta.status)) errors.push(`status không hợp lệ: ${meta.status}`);
  if (!str(meta.slug) || !SLUG_RE.test(meta.slug)) errors.push(`slug không hợp lệ: ${meta.slug}`);
  if (meta.slug !== dirName) errors.push(`slug (${meta.slug}) phải khớp tên thư mục (${dirName})`);
  if (!str(meta.published_at) || !DATE_RE.test(meta.published_at)) {
    errors.push('published_at phải theo chuẩn ISO 8601 (vd 2026-12-19T08:00:00+07:00)');
  }
  if (typeof meta.reading_minutes !== 'number' || meta.reading_minutes < 1 || meta.reading_minutes > 60) {
    errors.push('reading_minutes phải là số từ 1 đến 60');
  }

  bilingual(errors, meta.title, 'title', { min: 10, max: 140 });
  bilingual(errors, meta.excerpt, 'excerpt', { min: 20, max: 320 });
  bilingual(errors, meta.tldr, 'tldr', { min: 30, max: 600 });

  if (meta.seo) {
    if (meta.seo.title) bilingual(errors, meta.seo.title, 'seo.title', { min: 10, max: 120 });
    if (meta.seo.description) bilingual(errors, meta.seo.description, 'seo.description', { min: 20, max: 220 });
  }

  const nm = meta.news_meta;
  if (!isObj(nm)) {
    errors.push('Thiếu news_meta');
  } else {
    if (!NEWS_CADENCES.includes(nm.cadence)) {
      errors.push(`news_meta.cadence không hợp lệ: ${nm.cadence}`);
    } else if (!str(nm.period_key) || !PERIOD_KEY_RE[nm.cadence].test(nm.period_key)) {
      errors.push(`news_meta.period_key (${nm.period_key}) không khớp định dạng của ${nm.cadence}`);
    }
    if (!isObj(nm.period_range) || !YMD_RE.test(nm.period_range.from || '') || !YMD_RE.test(nm.period_range.to || '')) {
      errors.push('news_meta.period_range phải có { from, to } dạng YYYY-MM-DD');
    } else if (nm.period_range.from > nm.period_range.to) {
      errors.push('news_meta.period_range.from phải <= to');
    }

    if (!Array.isArray(nm.focus_tags) || nm.focus_tags.length < 1 || nm.focus_tags.length > 4) {
      errors.push('news_meta.focus_tags phải có từ 1 đến 4 nhãn');
    } else {
      for (const tag of nm.focus_tags) {
        if (!AGRITECH_FOCUS_TAGS.includes(tag)) {
          errors.push(`focus_tag không hợp lệ: ${tag}`);
        }
      }
    }

    if (!Array.isArray(nm.kpi_strip) || nm.kpi_strip.length < 2 || nm.kpi_strip.length > 6) {
      errors.push('news_meta.kpi_strip phải có từ 2 đến 6 chỉ số');
    } else {
      nm.kpi_strip.forEach((k, idx) => {
        bilingual(errors, k.label, `kpi_strip[${idx}].label`, { min: 2, max: 60 });
        if (!str(k.value)) errors.push(`kpi_strip[${idx}].value bắt buộc`);
        if (k.change && isObj(k.change)) {
          bilingual(errors, k.change, `kpi_strip[${idx}].change`, { min: 1, max: 80 });
        }
        if (k.trend && !['up', 'down', 'neutral'].includes(k.trend)) {
          errors.push(`kpi_strip[${idx}].trend phải là up | down | neutral`);
        }
      });
    }
  }

  const bodies = {};
  for (const l of REQUIRED_LANGS) {
    const bodyPath = path.join(pkgDir, `body.${l}.html`);
    if (!fs.existsSync(bodyPath)) {
      errors.push(`Thiếu body.${l}.html`);
    } else {
      const html = fs.readFileSync(bodyPath, 'utf8').trim();
      bodies[l] = html;
      validateHtml(html, `body.${l}.html`, errors);
    }
  }

  if (dirName !== 'mau-tin-nong-nghiep-cnc-template' || meta.status !== 'draft') {
    validateEditorial(meta, bodies, errors);
  }

  const charts = Array.isArray(meta.charts) ? meta.charts : [];
  const minCharts = nm?.cadence ? MIN_CHARTS_BY_CADENCE[nm.cadence] || 1 : 1;
  if (charts.length < minCharts) {
    errors.push(`Chu kỳ ${nm?.cadence || '?'} yêu cầu tối thiểu ${minCharts} biểu đồ (hiện có ${charts.length})`);
  }

  const chartIds = new Set();
  charts.forEach((c, idx) => {
    const pfx = `charts[${idx}]`;
    if (!str(c.id) || !SLUG_RE.test(c.id)) errors.push(`${pfx}.id không hợp lệ`);
    else if (chartIds.has(c.id)) errors.push(`${pfx}.id bị trùng: ${c.id}`);
    else chartIds.add(c.id);

    if (!CHART_TYPES.includes(c.type)) errors.push(`${pfx}.type không hợp lệ: ${c.type}`);
    bilingual(errors, c.title, `${pfx}.title`, { min: 5, max: 140 });
    if (c.subtitle) bilingual(errors, c.subtitle, `${pfx}.subtitle`, { min: 5, max: 200 });
    bilingual(errors, c.unit, `${pfx}.unit`, { min: 1, max: 50 });
    bilingual(errors, c.source, `${pfx}.source`, { min: 3, max: 200 });
    if (!YMD_RE.test(c.as_of || '')) errors.push(`${pfx}.as_of phải dạng YYYY-MM-DD`);

    if (!isObj(c.x_labels) || !Array.isArray(c.x_labels.vi) || !Array.isArray(c.x_labels.en)) {
      errors.push(`${pfx}.x_labels phải là { vi: [...], en: [...] }`);
    } else {
      if (c.x_labels.vi.length < 2) errors.push(`${pfx}.x_labels.vi cần tối thiểu 2 nhãn`);
      if (c.x_labels.vi.length !== c.x_labels.en.length) {
        errors.push(`${pfx}.x_labels.vi và en phải có cùng độ dài`);
      }
      if (c.x_labels.en.some((x) => VN_RE.test(String(x)))) {
        errors.push(`${pfx}.x_labels.en chứa ký tự tiếng Việt`);
      }
    }

    const labelLen = c.x_labels?.vi?.length || 0;
    if (!Array.isArray(c.series) || c.series.length < 1) {
      errors.push(`${pfx}.series cần tối thiểu 1 chuỗi dữ liệu`);
    } else {
      c.series.forEach((s, si) => {
        bilingual(errors, s.name, `${pfx}.series[${si}].name`, { min: 1, max: 80 });
        if (!Array.isArray(s.values) || s.values.length !== labelLen) {
          errors.push(`${pfx}.series[${si}].values phải khớp độ dài x_labels (${labelLen})`);
        } else if (s.values.some((v) => v !== null && typeof v !== 'number')) {
          errors.push(`${pfx}.series[${si}].values chỉ được chứa số hoặc null`);
        }
      });
    }
  });

  for (const l of REQUIRED_LANGS) {
    if (!bodies[l]) continue;
    const anchors = new Set(extractChartAnchors(bodies[l]));
    for (const cid of chartIds) {
      if (!anchors.has(cid)) {
        errors.push(`body.${l}.html thiếu thẻ neo <figure data-ytc-chart="${cid}"></figure>`);
      }
    }
  }

  let coverFile = null;
  if (meta.featured_image?.file) {
    const imgPath = path.join(pkgDir, meta.featured_image.file);
    if (!IMG_EXT.test(meta.featured_image.file)) {
      errors.push('featured_image.file phải là .webp/.jpg/.png');
    } else if (!fs.existsSync(imgPath)) {
      errors.push(`Không tìm thấy ảnh bìa: ${meta.featured_image.file}`);
    } else {
      const size = fs.statSync(imgPath).size;
      if (size > MAX_IMG_BYTES) {
        errors.push(`Ảnh bìa vượt quá 600KB (${Math.round(size / 1024)}KB)`);
      } else {
        coverFile = imgPath;
      }
    }
    if (meta.featured_image.alt) bilingual(errors, meta.featured_image.alt, 'featured_image.alt', { min: 5, max: 200 });
    if (meta.featured_image.caption) {
      bilingual(errors, meta.featured_image.caption, 'featured_image.caption', { min: 5, max: 240 });
    }
  }

  return {
    ok: errors.length === 0,
    dirName,
    meta,
    bodies,
    coverFile,
    errors,
  };
}

function main() {
  const args = process.argv.slice(2);
  const doApply = args.includes('--apply');
  const includeDrafts = args.includes('--include-drafts');
  const slugArg = args.find((a) => a.startsWith('--slug='))?.split('=')[1];
  if (doApply && (args.includes('--check') || args.some((a) => a === '--slug' || a.startsWith('--slug=')))) {
    throw new Error('--apply phải chạy riêng cho toàn bộ danh mục, không kèm --slug hoặc --check');
  }

  const rootDir = process.cwd();
  const incomingRoot = path.join(rootDir, 'content', 'agritech-news-incoming');
  const catalogPath = path.join(rootDir, 'src', 'data', 'agritechNewsCatalog.json');
  const bodyOutDir = path.join(rootDir, 'public', 'agritech-news-content');
  const imgOutDir = path.join(rootDir, 'public', 'images', 'agritech-news');

  if (!fs.existsSync(incomingRoot)) {
    console.log('Không tìm thấy thư mục content/agritech-news-incoming/. Không có gói nào để kiểm tra.');
    process.exit(0);
  }

  const dirs = fs
    .readdirSync(incomingRoot, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .filter((name) => !slugArg || name === slugArg)
    .sort();

  if (slugArg && !dirs.length) throw new Error(`Không tìm thấy gói ${slugArg}`);
  const results = [];
  const archived = new Set();
  const seenPeriodKeys = new Map();
  let hasErrors = false;

  for (const name of dirs) {
    const pkgDir = path.join(incomingRoot, name);
    const metaPath = path.join(pkgDir, 'meta.json');
    if (!fs.existsSync(metaPath)) continue;

    let rawStatus = 'draft';
    try {
      rawStatus = JSON.parse(fs.readFileSync(metaPath, 'utf8')).status || 'draft';
    } catch {
      rawStatus = 'ready';
    }

    if (rawStatus === 'archived') archived.add(name);
    if (!includeDrafts && rawStatus !== 'ready') {
      continue;
    }

    const res = validatePackage(pkgDir);
    if (res.meta?.status === 'ready' && res.meta?.news_meta?.cadence && res.meta?.news_meta?.period_key) {
      const pairKey = `${res.meta.news_meta.cadence}:${res.meta.news_meta.period_key}`;
      if (seenPeriodKeys.has(pairKey)) {
        res.ok = false;
        res.errors.push(`Trùng cặp (cadence, period_key) ${pairKey} với gói ${seenPeriodKeys.get(pairKey)}`);
      } else {
        seenPeriodKeys.set(pairKey, res.dirName);
      }
    }

    results.push(res);
    if (!res.ok) hasErrors = true;
  }

  for (const r of results) {
    const statusTag = r.meta?.status || '?';
    if (r.ok) {
      console.log(`✅ [${statusTag}] ${r.dirName}`);
    } else {
      console.error(`❌ [${statusTag}] ${r.dirName}`);
      for (const e of r.errors) console.error(`   - ${e}`);
    }
  }

  if (slugArg && !results.length) throw new Error('Gói chưa ready, dùng --include-drafts để kiểm tra');
  if (hasErrors) {
    console.error('\nKiểm định thất bại. Vui lòng sửa các lỗi trên trước khi xuất bản.');
    process.exit(1);
  }

  if (!doApply) {
    console.log(`\nHoàn tất kiểm định ${results.length} gói bản tin Nông nghiệp CNC (chế độ --check).`);
    process.exit(0);
  }

  fs.mkdirSync(bodyOutDir, { recursive: true });
  fs.mkdirSync(imgOutDir, { recursive: true });

  const readyPackages = results.filter((r) => r.meta?.status === 'ready');
  if (fs.existsSync(catalogPath)) {
    const previous = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
    const nextSlugs = new Set(readyPackages.map((pkg) => pkg.meta.slug));
    const missing = (previous.items || []).filter(
      (item) => !nextSlugs.has(item.slug) && !archived.has(item.slug),
    );
    if (missing.length) {
      throw new Error(`Dừng xuất bản vì danh mục sẽ mất bài: ${missing.map((item) => item.slug).join(', ')}`);
    }
  }
  const catalogItems = [];

  for (const pkg of readyPackages) {
    const { meta, bodies, coverFile } = pkg;
    let featuredImagePath;
    if (coverFile && meta.featured_image?.file) {
      const destImg = path.join(imgOutDir, meta.featured_image.file);
      fs.copyFileSync(coverFile, destImg);
      featuredImagePath = `/images/agritech-news/${meta.featured_image.file}`;
    }

    const charts = Array.isArray(meta.charts) ? meta.charts : [];
    const buildLocaleMeta = (lang) => ({
      title: meta.title[lang],
      excerpt: meta.excerpt[lang],
      tldr: meta.tldr[lang],
      ...(meta.seo?.title?.[lang] ? { seo_title: meta.seo.title[lang] } : {}),
      ...(meta.seo?.description?.[lang] ? { seo_description: meta.seo.description[lang] } : {}),
      ...(meta.featured_image?.alt?.[lang] ? { featured_image_alt: meta.featured_image.alt[lang] } : {}),
      ...(meta.featured_image?.caption?.[lang]
        ? { featured_image_caption: meta.featured_image.caption[lang] }
        : {}),
      kpi_strip: (meta.news_meta.kpi_strip || []).map((k) => localizeKpi(k, lang)),
    });

    catalogItems.push({
      slug: meta.slug,
      published_at: meta.published_at,
      reading_minutes: meta.reading_minutes,
      author_name: meta.author_name || 'Ban Biên tập Yêu Trồng Cây',
      ...(featuredImagePath ? { featured_image: featuredImagePath } : {}),
      cadence: meta.news_meta.cadence,
      period_key: meta.news_meta.period_key,
      period_range: meta.news_meta.period_range,
      focus_tags: meta.news_meta.focus_tags,
      chart_count: charts.length,
      vi: buildLocaleMeta('vi'),
      en: buildLocaleMeta('en'),
    });

    const bodyPayload = {
      slug: meta.slug,
      vi: {
        body_html: bodies.vi,
        charts: charts.map((c) => localizeChart(c, 'vi')),
        faq: meta.faq?.vi || [],
        citations: meta.citations?.vi || [],
        ...(meta.quiz?.vi ? { quiz: meta.quiz.vi } : {}),
      },
      en: {
        body_html: bodies.en,
        charts: charts.map((c) => localizeChart(c, 'en')),
        faq: meta.faq?.en || [],
        citations: meta.citations?.en || [],
        ...(meta.quiz?.en ? { quiz: meta.quiz.en } : {}),
      },
    };

    fs.writeFileSync(
      path.join(bodyOutDir, `${meta.slug}.json`),
      `${JSON.stringify(bodyPayload, null, 2)}\n`,
      'utf8',
    );
  }

  catalogItems.sort((a, b) => b.published_at.localeCompare(a.published_at));

  const catalogFile = {
    generated_at: new Date().toISOString(),
    count: catalogItems.length,
    items: catalogItems,
  };

  fs.writeFileSync(catalogPath, `${JSON.stringify(catalogFile, null, 2)}\n`, 'utf8');
  console.log(
    `\n🚀 Đã xuất bản ${catalogItems.length} bản tin Nông nghiệp CNC -> src/data/agritechNewsCatalog.json & public/agritech-news-content/*.json`,
  );
}

main();
