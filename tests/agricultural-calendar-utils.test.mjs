import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TWENTY_FOUR_SOLAR_TERMS, solarTermInfo } from '../src/utils/agriculturalCalendarUtils.ts';
import { SOLAR_TERMS_ZH } from '../src/data/cropCalendarContent.ts';

// 1. Kiểm tra tính đầy đủ của 24 Tiết khí trong cả 12 tháng
test('Solar Terms: All 12 months have 2 complete solar terms', () => {
  assert.equal(Object.keys(TWENTY_FOUR_SOLAR_TERMS).length, 12, 'Must contain 12 months');

  for (let m = 1; m <= 12; m++) {
    const data = TWENTY_FOUR_SOLAR_TERMS[m];
    assert.ok(data, `Month ${m} must exist`);

    // Kiểm tra Tiết khí 1
    assert.ok(data.term1.name_vi?.length > 0, `Month ${m} term1 name_vi missing`);
    assert.ok(data.term1.name_en?.length > 0, `Month ${m} term1 name_en missing`);
    assert.ok(data.term1.approx_date?.length > 0, `Month ${m} term1 approx_date missing`);
    assert.ok(data.term1.garden_advice_vi?.length > 0, `Month ${m} term1 garden_advice_vi missing`);

    // Kiểm tra Tiết khí 2
    assert.ok(data.term2.name_vi?.length > 0, `Month ${m} term2 name_vi missing`);
    assert.ok(data.term2.name_en?.length > 0, `Month ${m} term2 name_en missing`);
    assert.ok(data.term2.approx_date?.length > 0, `Month ${m} term2 approx_date missing`);
    assert.ok(data.term2.garden_advice_vi?.length > 0, `Month ${m} term2 garden_advice_vi missing`);
  }
});

// 2. Chỉ số hoàng kinh phải trỏ đúng tên tiết khí ở cả ba ngôn ngữ
test('Solar Terms: ecliptic index maps to the right term in every language', () => {
  assert.equal(SOLAR_TERMS_ZH.length, 24);
  for (const [index, vi, zh] of [[0, 'Xuân Phân', '春分'], [6, 'Hạ Chí', '夏至'], [18, 'Đông Chí', '冬至'], [19, 'Tiểu Hàn', '小寒'], [21, 'Lập Xuân', '立春'], [23, 'Kinh Trập', '惊蛰']]) {
    assert.ok(solarTermInfo(index).name_vi.startsWith(vi), `${index} -> ${solarTermInfo(index).name_vi}`);
    assert.equal(SOLAR_TERMS_ZH[index].name, zh);
  }
});
