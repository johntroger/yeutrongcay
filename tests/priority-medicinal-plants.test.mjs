import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadEditorialData } from '../scripts/lib/loadEditorialData.mjs';

const { priorityMedicinal } = await loadEditorialData();
const read = (file) => fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

const VIET_DIACRITIC = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const HAN_CHAR = /\p{Script=Han}/u;

test('priority-medicinal: has exactly 100 sequential entries (STT 1..100)', () => {
  const list = priorityMedicinal.PRIORITY_MEDICINAL_PLANTS;
  assert.equal(list.length, 100, 'Phải có đủ 100 cây dược liệu theo QĐ 4009/QĐ-BYT');

  list.forEach((item, idx) => {
    assert.equal(item.stt, idx + 1, `Sai STT tại mục ${idx + 1}`);
    assert.ok(item.nameVi?.trim(), `Thiếu nameVi tại STT ${item.stt}`);
    assert.ok(item.nameEn?.trim(), `Thiếu nameEn tại STT ${item.stt}`);
    assert.ok(item.nameZh?.trim(), `Thiếu nameZh tại STT ${item.stt}`);
    assert.ok(item.scientificName?.trim(), `Thiếu scientificName tại STT ${item.stt}`);
    assert.ok(item.family?.trim(), `Thiếu family tại STT ${item.stt}`);
  });
});

test('priority-medicinal: complies with trilingual Language Purity Matrix', () => {
  for (const item of priorityMedicinal.PRIORITY_MEDICINAL_PLANTS) {
    assert.doesNotMatch(item.nameVi, HAN_CHAR, `nameVi dính CJK tại STT ${item.stt}`);
    assert.doesNotMatch(item.nameEn, VIET_DIACRITIC, `nameEn dính dấu tiếng Việt tại STT ${item.stt}: ${item.nameEn}`);
    assert.doesNotMatch(item.nameEn, HAN_CHAR, `nameEn dính CJK tại STT ${item.stt}`);
    assert.doesNotMatch(item.nameZh, VIET_DIACRITIC, `nameZh dính dấu tiếng Việt tại STT ${item.stt}: ${item.nameZh}`);
    assert.match(item.nameZh, HAN_CHAR, `nameZh thiếu chữ Hán tại STT ${item.stt}: ${item.nameZh}`);
  }

  for (const lang of ['vi', 'en', 'zh']) {
    const title = priorityMedicinal.PRIORITY_MEDICINAL_SEO.title[lang];
    const desc = priorityMedicinal.PRIORITY_MEDICINAL_SEO.description[lang];
    if (lang === 'vi') {
      assert.doesNotMatch(title, HAN_CHAR);
      assert.doesNotMatch(desc, HAN_CHAR);
    } else if (lang === 'en') {
      assert.doesNotMatch(title, VIET_DIACRITIC);
      assert.doesNotMatch(desc, VIET_DIACRITIC);
      assert.doesNotMatch(title, HAN_CHAR);
      assert.doesNotMatch(desc, HAN_CHAR);
    } else {
      assert.doesNotMatch(title, VIET_DIACRITIC);
      assert.doesNotMatch(desc, VIET_DIACRITIC);
      assert.match(title, HAN_CHAR);
      assert.match(desc, HAN_CHAR);
    }
  }
});

test('priority-medicinal: all 100 entries link to valid illustrated profiles in api/plants_data.json', () => {
  const plants = JSON.parse(read('api/plants_data.json'));
  const byId = new Map(plants.map((p) => [p.id, p]));

  let linkedEntryCount = 0;
  for (const item of priorityMedicinal.PRIORITY_MEDICINAL_PLANTS) {
    assert.ok(item.matchedPlantIds && item.matchedPlantIds.length > 0, `STT ${item.stt} (${item.nameVi}) thiếu matchedPlantIds`);
    linkedEntryCount++;
    for (const id of item.matchedPlantIds) {
      const plant = byId.get(id);
      assert.ok(plant, `STT ${item.stt} (${item.nameVi}) trỏ tới ID không tồn tại: ${id}`);
      assert.ok(plant.image_url?.trim(), `Hồ sơ ${id} thiếu image_url`);
      assert.ok(plant.description?.trim(), `Hồ sơ ${id} thiếu description`);
    }
  }
  assert.equal(linkedEntryCount, 100, `Phải có đủ 100/100 mục liên kết hồ sơ, hiện có ${linkedEntryCount}`);
});

test('priority-medicinal: search and filters work accurately', () => {
  const list = priorityMedicinal.PRIORITY_MEDICINAL_PLANTS;
  const ngocLinh = priorityMedicinal.filterPriorityMedicinalPlants(list, { query: 'sam ngoc linh' });
  assert.equal(ngocLinh.length, 1);
  assert.equal(ngocLinh[0].stt, 78);

  const bySci = priorityMedicinal.filterPriorityMedicinalPlants(list, { query: 'Panax vietnamensis' });
  assert.equal(bySci.length, 2); // Sâm Lai Châu (77) & Sâm Ngọc Linh (78)

  const genusOnly = priorityMedicinal.filterPriorityMedicinalPlants(list, { mode: 'genus' });
  assert.equal(genusOnly.length, 5);

  const asteraceae = priorityMedicinal.filterPriorityMedicinalPlants(list, { family: 'Asteraceae' });
  assert.ok(asteraceae.length >= 8);
});

test('priority-medicinal: wired into App, .htaccess, sitemap.php, and og_render.php', () => {
  const app = read('src/App.tsx');
  const htaccess = read('public/.htaccess');
  const sitemap = read('api/sitemap.php');
  const php = read('api/og_render.php');

  assert.ok(app.includes('path="/duoc-lieu-trong-diem-2026-2030"'), 'Thiếu route trong App.tsx');
  assert.ok(htaccess.includes('duoc-lieu-trong-diem-2026-2030'), 'Thiếu route bot trong public/.htaccess');
  assert.ok(sitemap.includes('/duoc-lieu-trong-diem-2026-2030'), 'Thiếu URL trong api/sitemap.php');

  for (const lang of ['vi', 'en', 'zh']) {
    assert.ok(php.includes(priorityMedicinal.PRIORITY_MEDICINAL_SEO.title[lang]), `og_render.php lệch title ${lang}`);
    assert.ok(php.includes(priorityMedicinal.PRIORITY_MEDICINAL_SEO.description[lang]), `og_render.php lệch description ${lang}`);
  }
});
