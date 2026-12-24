/** Khoảng dao động đặt sẵn cho từng cây, kèm lý do. Số có nguồn thì ghi nguồn, còn lại ghi rõ là trang tự đặt */
import { PRESETS } from '../../../data/breakEvenContent.ts';
import { WORLD_SOURCE } from '../../../data/marketInputs.ts';
import { WEATHER_PRESETS } from '../../../data/weatherYieldContent.ts';
import { tx } from '../../../utils/localeUtils.ts';
import { type NumberSetting, type Source, type SpreadSetting, T } from './kit.ts';

/** Mức giảm mạnh nhất sau 12 tháng trong 5 năm, 12/2021 đến 11/2026, bảng giá hàng tháng của Ngân hàng Thế giới */
export const WORST_YEAR_FALL: Record<string, { series: string; pct: number }> = {
  coffee: { series: 'coffee-robusta', pct: 33 },
  rice: { series: 'rice-vn5', pct: 35 },
};
const OWN = (): string => T('Trang tự đặt. Hãy sửa theo kinh nghiệm của bạn.', 'Set by us. Change it to match your experience.', '由本站设定，请按您的经验修改。');

export function priceSetting(crop: string, price: number, label = T('Giá bán', 'Selling price', '售价'), key = 'price'): SpreadSetting {
  const base = { kind: 'spread' as const, key, label, mode: 'relative' as const, maxDown: 95, maxUp: 300 };
  const past = PRESETS.find((p) => p.id === crop)?.pastPrices[0];
  const world = WORST_YEAR_FALL[crop];
  if (world)
    return {
      ...base,
      down: world.pct,
      up: world.pct,
      why: T(
        `Giá thế giới 5 năm qua có lúc giảm ${world.pct}% sau 12 tháng. Mức tăng lấy bằng mức giảm vì trang không đoán giá lên hay xuống.`,
        `World prices fell by as much as ${world.pct}% over 12 months in the past five years. The rise is set equal to the fall because we do not guess the direction.`,
        `过去五年国际价格在12个月内最多下跌${world.pct}%。涨幅与跌幅取相同，因为本站不猜测方向。`,
      ),
    };
  // Giá hôm nay đang cao hơn hẳn giá chính vụ gần nhất thì phải thử cả mức giá đó
  const fall = past && price > 0 ? Math.round((1 - past.price / price) * 100) : 0;
  if (past && fall > 30)
    return {
      ...base,
      down: Math.min(95, fall),
      up: 30,
      why: T(
        `Đủ để giá về mức ${tx(past.label).charAt(0).toLowerCase()}${tx(past.label).slice(1)}. Mức tăng do trang tự đặt.`,
        `Enough to bring the price back to this level: ${tx(past.label)}. The rise is set by us.`,
        `足以使价格回到以下水平：${tx(past.label)}。涨幅由本站设定。`,
      ),
    };
  return { ...base, down: 30, up: 30, why: OWN() };
}

const MIN_YIELD_FALL = 20;
export function yieldSetting(crop: string, label = T('Sản lượng', 'Harvest', '产量'), key = 'yield'): SpreadSetting {
  const loss = WEATHER_PRESETS.find((p) => p.id === crop)?.lossPct ?? 0;
  const why =
    loss >= MIN_YIELD_FALL
      ? T('Mức mất mùa đã có báo cáo, xem trang Thời tiết và năng suất. Mức tăng do trang tự đặt.', 'A reported loss, see the Weather and yield page. The rise is set by us.', '有报道的减产幅度，见“天气与产量”页面。增幅由本站设定。')
      : crop === 'coffee'
        ? T('Đợt hạn 2015 làm sản lượng Tây Nguyên giảm 10 đến 20%. Mức tăng do trang tự đặt.', 'The 2015 drought cut Central Highlands output by 10 to 20%. The rise is set by us.', '2015年干旱使西原地区减产10%至20%。增幅由本站设定。')
        : OWN();
  return { kind: 'spread', key, label, mode: 'relative', down: Math.max(MIN_YIELD_FALL, loss), up: 10, maxDown: 100, maxUp: 100, why };
}

export const costSetting = (): SpreadSetting => ({
  kind: 'spread',
  key: 'cost',
  label: T('Chi phí', 'Cost', '成本'),
  mode: 'relative',
  down: 10,
  up: 20,
  maxDown: 90,
  maxUp: 200,
  why: T('Trang tự đặt: phân, công, xăng dầu thường tăng nhiều hơn giảm.', 'Set by us: fertilizer, labour and fuel tend to rise more than they fall.', '由本站设定：化肥、人工和燃油往往涨多跌少。'),
});

export const badYearsSetting = (value: number): NumberSetting => ({
  kind: 'number',
  key: 'badYears',
  label: T('Số năm mất mùa trong 10 năm', 'Poor harvests in 10 years', '十年中的歉收年数'),
  value,
  min: 0,
  max: 10,
  unit: '',
  why: T('Trang tự đặt. Hãy nhớ lại 10 năm qua ở vùng mình.', 'Set by us. Think back over the past ten years in your area.', '由本站设定。请回想当地过去十年的情况。'),
});
export const lossSetting = (loss: number): SpreadSetting => ({
  kind: 'spread',
  key: 'loss',
  label: T('Phần mất trong năm mất mùa', 'Share lost in a poor year', '歉收年减产比例'),
  mode: 'points',
  down: Math.min(loss, 10),
  up: Math.min(100 - loss, 20),
  maxDown: 100,
  maxUp: 100,
  why: T('Quanh mức bạn chọn trên trang. Độ rộng do trang tự đặt.', 'Around the level chosen on the page. The width is set by us.', '围绕您在页面选择的水平，宽度由本站设定。'),
});

export const worldSource = (): Source => ({ name: tx(WORLD_SOURCE.name), url: WORLD_SOURCE.url });
export const cropSources = (crop: string): Source[] => [
  ...(PRESETS.find((p) => p.id === crop)?.sources ?? []),
  ...(WEATHER_PRESETS.find((p) => p.id === crop)?.sources ?? []),
].map((s) => ({ name: tx(s.name), url: s.url }));
export const allSources = (crop: string): Source[] => [...cropSources(crop), ...(WORST_YEAR_FALL[crop] ? [worldSource()] : [])];
