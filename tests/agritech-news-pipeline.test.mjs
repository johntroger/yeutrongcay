import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { build } from 'esbuild';
import { REPO_ROOT } from '../scripts/lib/loadEditorialData.mjs';

const SCRIPT_PATH = path.join(REPO_ROOT, 'scripts', 'publish-agritech-news.mjs');
const TEMPLATE_DIR = path.join(
  REPO_ROOT,
  'content',
  'agritech-news-incoming',
  'mau-tin-nong-nghiep-cnc-template',
);

async function loadTs(relativePath) {
  const result = await build({
    entryPoints: [path.join(REPO_ROOT, relativePath)],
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

function createSandbox(t) {
  const cwd = fsSync.mkdtempSync(path.join(os.tmpdir(), 'ytc-agritech-news-test-'));
  t.after(() => fsSync.rmSync(cwd, { recursive: true, force: true }));

  const catalogPath = path.join(cwd, 'src', 'data', 'agritechNewsCatalog.json');
  fsSync.mkdirSync(path.dirname(catalogPath), { recursive: true });

  function addDaily(date, edit = () => {}) {
    const slug = `tin-nong-nghiep-cnc-ngay-${date}`;
    const dir = path.join(cwd, 'content', 'agritech-news-incoming', slug);
    fsSync.cpSync(TEMPLATE_DIR, dir, { recursive: true });
    const metaPath = path.join(dir, 'meta.json');
    const meta = JSON.parse(fsSync.readFileSync(metaPath, 'utf8'));
    meta.slug = slug;
    meta.status = 'ready';
    meta.published_at = `${date}T08:00:00+07:00`;
    meta.news_meta.period_key = date;
    meta.news_meta.period_range = { from: date, to: date };
    edit(meta, dir);
    fsSync.writeFileSync(metaPath, JSON.stringify(meta, null, 2));
    return { slug, dir };
  }

  function run(...args) {
    return spawnSync(process.execPath, [SCRIPT_PATH, ...args], { cwd, encoding: 'utf8' });
  }

  return {
    cwd,
    addDaily,
    run,
    readCatalog: () => JSON.parse(fsSync.readFileSync(catalogPath, 'utf8')),
  };
}

test('starter template passes --check --include-drafts', () => {
  const res = spawnSync(process.execPath, [SCRIPT_PATH, '--check', '--include-drafts', '--slug=mau-tin-nong-nghiep-cnc-template'], {
    cwd: REPO_ROOT,
    encoding: 'utf8',
  });
  assert.equal(res.status, 0, `Template validation failed:\n${res.stdout}\n${res.stderr}`);
  assert.match(res.stdout, /mau-tin-nong-nghiep-cnc-template/);
});

test('full publication is repeatable, rejects partial --apply, protects archive, and rejects duplicate period_key', (t) => {
  const { addDaily, run, readCatalog } = createSandbox(t);
  const first = addDaily('2026-12-18');
  const second = addDaily('2026-12-19');

  assert.equal(run('--apply').status, 0);
  assert.equal(run('--apply').status, 0);

  const before = readCatalog();
  assert.deepEqual(
    before.items.map((i) => i.slug),
    [second.slug, first.slug],
  );

  // Reject partial apply and unknown slug check
  assert.notEqual(run('--apply', `--slug=${second.slug}`).status, 0);
  assert.notEqual(run('--check', '--slug=absent').status, 0);

  // Reject dropping a published article without marking archived
  addDaily('2026-12-18', (m) => {
    m.status = 'draft';
  });
  const dropRes = run('--apply');
  assert.notEqual(dropRes.status, 0);
  assert.match(dropRes.stderr, /danh mục sẽ mất bài/);
  assert.deepEqual(readCatalog(), before);

  // Allow explicitly archived article to leave active catalog
  addDaily('2026-12-18', (m) => {
    m.status = 'archived';
  });
  const archiveRes = run('--apply');
  assert.equal(archiveRes.status, 0, archiveRes.stderr);
  assert.deepEqual(
    readCatalog().items.map((i) => i.slug),
    [second.slug],
  );

  // Reject duplicate (cadence, period_key) across two ready packages
  const dupDir = path.join(path.dirname(second.dir), 'duplicate-daily-test');
  fsSync.cpSync(second.dir, dupDir, { recursive: true });
  const dupMetaPath = path.join(dupDir, 'meta.json');
  const dupMeta = JSON.parse(fsSync.readFileSync(dupMetaPath, 'utf8'));
  dupMeta.slug = 'duplicate-daily-test';
  fsSync.writeFileSync(dupMetaPath, JSON.stringify(dupMeta, null, 2));
  const dupRes = run('--check');
  assert.notEqual(dupRes.status, 0);
  assert.match(dupRes.stderr, /Trùng cặp/);
});

test('daily event links require VI/EN parity and accept explicit no-events notice', (t) => {
  const { addDaily, run } = createSandbox(t);

  // Valid explicit no-events notice from template
  addDaily('2026-12-19');
  assert.equal(run('--check').status, 0);

  // Mismatched event registration URLs must fail
  addDaily('2026-12-20', (_, dir) => {
    fsSync.writeFileSync(
      path.join(dir, 'body.vi.html'),
      `<p>Sapo.</p><h2>Việt Nam</h2><h3>Tin VN</h3><p>Nội dung VN.</p><figure data-ytc-chart="mau-ty-trong-ung-dung-agritech-vn"></figure><h2>Quốc tế</h2><h3>Tin QT</h3><p>Nội dung QT.</p><h2>Sự kiện Nông nghiệp Công nghệ cao sắp diễn ra</h2><h3>Hội thảo IoT</h3><p>Mô tả.</p><p><a href="https://example.org/events/iot-vi">Đăng ký Hội thảo IoT</a></p>`,
    );
    fsSync.writeFileSync(
      path.join(dir, 'body.en.html'),
      `<p>Lead.</p><h2>Vietnam</h2><h3>VN Story</h3><p>VN text.</p><figure data-ytc-chart="mau-ty-trong-ung-dung-agritech-vn"></figure><h2>International</h2><h3>Global Story</h3><p>Global text.</p><h2>Upcoming high-tech agriculture events</h2><h3>IoT Seminar</h3><p>Description.</p><p><a href="https://example.org/events/iot-en">Register IoT Seminar</a></p>`,
    );
  });
  const mismatch = run('--check');
  assert.notEqual(mismatch.status, 0);
  assert.match(mismatch.stderr, /Liên kết đăng ký VI và EN phải khớp/);
});

test('rejects incomplete bilingual packages, Vietnamese diacritics in EN, and missing chart anchors', (t) => {
  const { addDaily, run } = createSandbox(t);
  addDaily('2026-12-19', (m, dir) => {
    delete m.citations.vi;
    delete m.faq.en;
    m.quiz.en.correctIndex = 99;
    fsSync.writeFileSync(path.join(dir, 'body.en.html'), '<p>Missing sections and tiếng Việt</p>');
  });
  const res = run('--check');
  assert.notEqual(res.status, 0);
  for (const token of [
    'citations.vi',
    'faq.en',
    'quiz.en',
    'International',
    'Vietnam',
    'tiếng Việt có dấu',
    'data-ytc-chart="mau-ty-trong-ung-dung-agritech-vn"',
  ]) {
    assert.ok(res.stderr.includes(token), `Expected stderr to contain "${token}", got:\n${res.stderr}`);
  }
});

test('agritechNewsService exports 4 cadences, 7 focus tags, and diacritic-insensitive search', async () => {
  const svc = await loadTs('src/services/agritechNewsService.ts');
  assert.deepEqual(Object.keys(svc.CADENCE_META), ['daily', 'weekly', 'monthly', 'yearly']);
  assert.equal(svc.FOCUS_TAG_ORDER.length, 7);
  for (const tag of svc.FOCUS_TAG_ORDER) {
    assert.ok(svc.AGRITECH_FOCUS_TAGS[tag]?.vi);
    assert.ok(svc.AGRITECH_FOCUS_TAGS[tag]?.en);
  }

  const sampleItems = [
    {
      slug: 'tin-mau',
      published_at: '2026-12-19T08:00:00+07:00',
      reading_minutes: 5,
      author_name: 'Ban Biên tập Yêu Trồng Cây',
      cadence: 'daily',
      period_key: '2026-12-19',
      period_range: { from: '2026-12-19', to: '2026-12-19' },
      focus_tags: ['iot-cam-bien-tu-dong'],
      chart_count: 1,
      title: 'Nhà màng thủy canh Đà Lạt ứng dụng cảm biến độ ẩm IoT',
      excerpt: 'Giảm nước tưới và tối ưu dinh dưỡng cho rau ăn lá.',
      tldr: 'Tự động hóa tưới tiêu tại Lâm Đồng.',
      kpi_strip: [],
    },
  ];
  assert.equal(svc.searchAgritechNews(sampleItems, 'nha mang da lat').length, 1);
  assert.equal(svc.searchAgritechNews(sampleItems, 'lam dong').length, 1);
  assert.equal(svc.searchAgritechNews(sampleItems, 'khong-khop-xyz').length, 0);
});

test('generated api/agritech_news_metadata.json contains hub and 4 cadence routes with HTTPS images', async () => {
  const raw = await fs.readFile(path.join(REPO_ROOT, 'api', 'agritech_news_metadata.json'), 'utf8');
  const meta = JSON.parse(raw);
  const requiredKeys = [
    'tin-nong-nghiep-cnc',
    'tin-nong-nghiep-cnc/theo-ngay',
    'tin-nong-nghiep-cnc/theo-tuan',
    'tin-nong-nghiep-cnc/theo-thang',
    'tin-nong-nghiep-cnc/theo-nam',
  ];
  for (const key of requiredKeys) {
    assert.ok(meta[key], `Missing metadata key: ${key}`);
    assert.ok(meta[key].title?.trim(), `Missing title for ${key}`);
    assert.ok(meta[key].description?.trim(), `Missing description for ${key}`);
    assert.match(meta[key].image, /^https:\/\//, `Image must be absolute HTTPS for ${key}`);
  }
});
