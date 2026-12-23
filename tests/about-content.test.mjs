import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadEditorialData } from '../scripts/lib/loadEditorialData.mjs';

const { about } = await loadEditorialData();
const read = (file) => fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

test('about: every tool link has a route in the app', () => {
  const app = read('src/App.tsx');
  for (const link of about.SITE_GROUPS.flatMap((g) => g.links)) {
    assert.ok(app.includes(`path="${link.to}"`), `Thiếu route cho ${link.to}`);
  }
});

test('about: bot title and description match the page', () => {
  const php = read('api/og_render.php');
  for (const lang of ['vi', 'en', 'zh']) {
    assert.ok(php.includes(about.ABOUT_SEO.title[lang]), `Tiêu đề ${lang} lệch`);
    assert.ok(php.includes(about.ABOUT_SEO.description[lang]), `Mô tả ${lang} lệch`);
  }
});

test('about: each language stays in its own script', () => {
  const viet = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
  const walk = (v) => {
    if (!v || typeof v !== 'object') return;
    if (typeof v.vi === 'string') {
      assert.doesNotMatch(v.vi, /\p{Script=Han}/u);
      assert.doesNotMatch(v.en, viet);
      assert.doesNotMatch(v.en, /\p{Script=Han}/u);
      assert.doesNotMatch(v.zh, viet);
      return;
    }
    Object.values(v).forEach(walk);
  };
  walk({ ...about });
});
