import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BREAKEVEN_FAQS, BREAKEVEN_SEO, COST_ITEMS, PRESETS, type CropPreset } from '../data/breakEvenContent.ts';
import { MARKET_PATHS } from '../data/marketMenu.ts';
import { STEPS, averageSummary, breakEven, profitAt, toneOf } from '../engines/simulation/breakEven.ts';
import { MarketPage, SIM_NAV, day, num, perKg } from '../features/market/shared.tsx';
import { INPUT, LABEL, NumberInput } from '../features/market/fields.tsx';
import { useMarketPrices } from '../features/market/useMarketPrices.ts';
import { HeatTable, INK, SourceLinks, outcome, signedMillions, signedPct } from '../features/simulation/shared.tsx';
import { CARD, FOCUS, L, MUTED, Section, Segmented } from '../features/calendar/shared.tsx';
import { breakEvenSpec } from '../engines/report/algo/breakEvenReport.ts';
import { LABELS as F, fact, pageFacts } from '../features/report/facts.ts';
import { tx } from '../utils/localeUtils.ts';

type CropId = CropPreset['id'] | 'own';
type CostMode = 'total' | 'items';

const pct = (n: number): string => `${Math.round(Math.abs(n))}%`;

const Scenario: React.FC<{ title: string; detail: string; profit: number }> = ({ title, detail, profit }) => (
  <div className={`${CARD} space-y-1 p-5 sm:p-6`}>
    <h3 className={`text-lg font-bold ${INK}`}>{title}</h3>
    <p className={`text-sm ${MUTED}`}>{detail}</p>
    <p className={`pt-2 text-2xl font-bold tabular-nums ${INK}`}>{outcome(profit)}</p>
  </div>
);

const asSet = () => tx({ vi: 'Như nhập', en: 'As set', zh: '当前' });
const Grid: React.FC<{ cost: number; kg: number; price: number }> = ({ cost, kg, price }) => (
  <HeatTable
    caption={tx({ vi: 'Lãi (+) hoặc lỗ (-), triệu đồng. Hàng là sản lượng, cột là giá bán.', en: 'Profit (+) or loss (-), million VND. Rows are harvest, columns are price.', zh: '盈利（+）或亏损（-），单位百万越南盾。行为产量，列为售价。' })}
    corner={tx({ vi: 'Sản lượng \\ Giá', en: 'Harvest \\ Price', zh: '产量 \\ 价格' })}
    cols={STEPS.map((s) => ({ key: s, label: s === 0 ? asSet() : signedPct(s), sub: num(price * (1 + s / 100)) }))}
    rows={[...STEPS].reverse().map((y) => ({ key: y, label: y === 0 ? asSet() : signedPct(y), sub: `${num(kg * (1 + y / 100))} kg` }))}
    cell={(y, s) => {
      const p = profitAt(cost, kg, price, y, s);
      return { text: signedMillions(p), tone: toneOf(p, cost), current: y === 0 && s === 0 };
    }}
  />
);

export const BreakEvenPage: React.FC = () => {
  const { data } = useMarketPrices();
  const [crop, setCrop] = useState<CropId>('coffee');
  const [area, setArea] = useState('1');
  const [mode, setMode] = useState<CostMode>('total');
  const [items, setItems] = useState<Record<string, number>>({});
  // null: dùng số mẫu theo diện tích
  const [cost, setCost] = useState<number | null>(null);
  const [kg, setKg] = useState<number | null>(null);
  const [price, setPrice] = useState<number | null>(null);

  const preset = PRESETS.find((p) => p.id === crop);
  const ha = Math.max(0, Number(area) || 0);
  const market = data && preset ? averageSummary(data.days, preset.priceKeys) : null;
  const itemTotal = Object.values(items).reduce((a, b) => a + b, 0);
  const costNow = mode === 'items' ? itemTotal : (cost ?? Math.round((preset?.cost ?? 0) * ha));
  const kgNow = kg ?? Math.round((preset?.kg ?? 0) * ha);
  const priceNow = price ?? Math.round(market?.latest.mid ?? preset?.price ?? 0);
  const res = breakEven(costNow, kgNow, priceNow);
  const edited = cost !== null || kg !== null || price !== null || mode === 'items';

  const reset = () => {
    setCost(null);
    setKg(null);
    setPrice(null);
    setMode('total');
    setItems({});
  };
  const pick = (id: CropId) => {
    setCrop(id);
    reset();
  };

  const tests = [
    ...(market
      ? [
          { label: tx({ vi: `Cao nhất trên trang này, ngày ${day(market.max.date, true)}`, en: `Highest on this site, ${day(market.max.date, true)}`, zh: `本站最高价，${day(market.max.date, true)}` }), price: market.max.mid },
          { label: tx({ vi: `Bản tin mới nhất, ngày ${day(market.latest.date, true)}`, en: `Latest bulletin, ${day(market.latest.date, true)}`, zh: `最新公告，${day(market.latest.date, true)}` }), price: market.latest.mid },
          { label: tx({ vi: `Thấp nhất trên trang này, ngày ${day(market.min.date, true)}`, en: `Lowest on this site, ${day(market.min.date, true)}`, zh: `本站最低价，${day(market.min.date, true)}` }), price: market.min.mid },
        ]
      : preset?.price
        ? [{ label: tx({ vi: 'Thu Đông 2026, Tây Ninh', en: 'Autumn 2026 crop, Tay Ninh', zh: '2026年秋冬稻，西宁省' }), price: preset.price }]
        : []),
    ...(preset?.pastPrices ?? []).map((p) => ({ label: L(p.label), price: p.price })),
  ];

  const facts = pageFacts([
    fact(F.crop(), preset ? L(preset.name) : F.other()),
    preset && fact(tx({ vi: 'Diện tích (ha)', en: 'Area (hectares)', zh: '面积（公顷）' }), String(ha), area !== '1'),
    fact(F.cost(), num(costNow), mode === 'items' || cost !== null),
    ...(mode === 'items' ? COST_ITEMS.filter((c) => items[c.id]).map((c) => fact(L(c.name), num(items[c.id]), true)) : []),
    fact(F.harvest(), num(kgNow), kg !== null),
    fact(F.price(), num(priceNow), price !== null ? true : market ? undefined : false),
    preset && price === null && fact(tx({ vi: 'Giá bán lấy từ', en: 'Selling price taken from', zh: '售价来源' }), L(preset.priceNote)),
    res && fact(F.breakEven(), num(res.price)),
    res && fact(tx({ vi: 'Kết quả với số trên', en: 'Result with these figures', zh: '按以上数字的结果' }), outcome(res.profit)),
    res && fact(tx({ vi: 'Sản lượng tăng 20%, giá giảm 40%', en: 'Harvest up 20%, price down 40%', zh: '产量增20%，价格跌40%' }), outcome(profitAt(costNow, kgNow, priceNow, 20, -40))),
    res && fact(tx({ vi: 'Sản lượng giảm 40%, giá tăng 40%', en: 'Harvest down 40%, price up 40%', zh: '产量减40%，价格涨40%' }), outcome(profitAt(costNow, kgNow, priceNow, -40, 40))),
    ...(res ? tests.map((r) => fact(r.label, `${num(r.price)} ${perKg()}, ${outcome(kgNow * r.price - costNow)}`)) : []),
    preset && fact(F.about(), L(preset.note)),
  ]);

  const algorithm = breakEvenSpec({
    cropId: crop,
    cropName: preset ? L(preset.name) : tx({ vi: 'Cây khác', en: 'Other crop', zh: '其他作物' }),
    cost: costNow,
    kg: kgNow,
    price: priceNow,
    tests,
    inputs: [
      ...(preset ? [{ label: tx({ vi: 'Diện tích (ha)', en: 'Area (hectares)', zh: '面积（公顷）' }), value: String(ha), edited: area !== '1' }] : []),
      { label: F.cost(), value: num(costNow), edited: mode === 'items' || cost !== null },
      { label: F.harvest(), value: num(kgNow), edited: kg !== null },
      { label: F.price(), value: num(priceNow), edited: price !== null ? true : market ? undefined : false },
    ],
  });

  return (
    <MarketPage
      nav={SIM_NAV}
      page="breakeven"
      seo={BREAKEVEN_SEO}
      title={tx({ vi: 'Chi phí và hòa vốn', en: 'Costs and break-even', zh: '成本与保本' })}
      intro={tx({
        vi: 'Phải bán được giá bao nhiêu thì không lỗ? Tính trước khi xuống giống, rồi thử cảnh được mùa mất giá.',
        en: 'What price do you need to avoid a loss? Work it out before planting, then test a season of good harvest and low prices.',
        zh: '卖到多少钱才不亏？种植前先算清楚，再试试丰收却跌价的情形。',
      })}
      faqs={BREAKEVEN_FAQS}
      facts={facts}
      algorithm={algorithm}
    >
      <Section id="tinh" title={tx({ vi: 'Vụ này bán bao nhiêu thì hòa vốn?', en: 'What is your break-even price?', zh: '这一季卖多少才保本？' })}>
        <Segmented<CropId>
          label={tx({ vi: 'Cây trồng', en: 'Crop', zh: '作物' })}
          options={[...PRESETS.map((p) => ({ value: p.id as CropId, label: L(p.name) })), { value: 'own', label: tx({ vi: 'Cây khác', en: 'Other crop', zh: '其他作物' }) }]}
          value={crop}
          onChange={pick}
        />
        <div className={`${CARD} grid gap-6 p-5 sm:p-7 lg:grid-cols-2 lg:gap-10`}>
          <div className="space-y-5">
            {preset && (
              <label className={LABEL}>
                {tx({ vi: 'Diện tích (ha)', en: 'Area (hectares)', zh: '面积（公顷）' })}
                <input type="number" inputMode="decimal" min={0} step="0.1" value={area} onChange={(e) => setArea(e.target.value)} className={INPUT} />
                <span className={`font-normal ${MUTED}`}>{tx({ vi: '1 công miền Tây (1.000 m²) là 0,1 ha', en: '1,000 m² is 0.1 hectare', zh: '1000平方米为0.1公顷' })}</span>
              </label>
            )}
            <div className="space-y-3">
              <Segmented<CostMode>
                label={tx({ vi: 'Cách nhập chi phí', en: 'How to enter costs', zh: '成本填写方式' })}
                options={[
                  { value: 'total', label: tx({ vi: 'Tổng chi phí', en: 'Total cost', zh: '总成本' }) },
                  { value: 'items', label: tx({ vi: 'Kê từng khoản', en: 'Item by item', zh: '逐项填写' }) },
                ]}
                value={mode}
                onChange={setMode}
              />
              {mode === 'total' ? (
                <NumberInput digits={12} value={costNow} onChange={setCost} label={tx({ vi: 'Tổng chi phí cả vụ (đồng)', en: 'Total cost for the season (VND)', zh: '本季总成本（越南盾）' })} />
              ) : (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {COST_ITEMS.map((c) => (
                      <NumberInput key={c.id} digits={12} label={L(c.name)} hint={c.hint && L(c.hint)} placeholder="0" value={items[c.id] ?? 0} onChange={(n) => setItems({ ...items, [c.id]: n })} />
                    ))}
                  </div>
                  <p className={`text-base font-bold tabular-nums ${INK}`}>{tx({ vi: `Cộng: ${num(itemTotal)} đồng`, en: `Total: ${num(itemTotal)} VND`, zh: `合计：${num(itemTotal)}越南盾` })}</p>
                </>
              )}
            </div>
            <NumberInput digits={9} value={kgNow} onChange={setKg} label={tx({ vi: 'Sản lượng bán được (kg)', en: 'Harvest you can sell (kg)', zh: '可售产量（公斤）' })} hint={preset && L(preset.sold)} />
            <NumberInput value={priceNow} onChange={setPrice} label={tx({ vi: 'Giá bán (đồng/kg)', en: 'Selling price (VND/kg)', zh: '售价（越南盾/公斤）' })} hint={preset && price === null ? L(preset.priceNote) : undefined} />
            {preset && edited && (
              <button type="button" onClick={reset} className={`min-h-[44px] text-sm font-bold underline underline-offset-4 ${INK} ${FOCUS}`}>
                {tx({ vi: 'Dùng lại số mẫu', en: 'Back to sample figures', zh: '恢复参考数据' })}
              </button>
            )}
          </div>

          <div aria-live="polite" className="flex flex-col justify-center rounded-2xl bg-forest-50 p-5 dark:bg-white/5 sm:p-8">
            {res ? (
              <div className="space-y-6">
                <div>
                  <p className={`text-base ${MUTED}`}>{tx({ vi: 'Giá hòa vốn', en: 'Break-even price', zh: '保本价' })}</p>
                  <p className={`text-4xl font-bold tabular-nums sm:text-5xl ${INK}`}>
                    {num(res.price)} <span className="text-lg font-normal">{perKg()}</span>
                  </p>
                </div>
                <div>
                  <p className={`text-2xl font-bold tabular-nums ${INK}`}>{outcome(res.profit)}</p>
                  <p className={`mt-1 text-base ${MUTED}`}>
                    {tx({ vi: `với giá ${num(priceNow)} đồng/kg`, en: `at ${num(priceNow)} VND/kg`, zh: `按每公斤${num(priceNow)}越南盾计算` })}
                  </p>
                </div>
                <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
                  {res.cushionPct >= 0
                    ? tx({
                        vi: `Giá bán hoặc sản lượng giảm quá ${pct(res.cushionPct)} thì vụ này bắt đầu lỗ.`,
                        en: `You start losing money if either the price or the harvest falls by more than ${pct(res.cushionPct)}.`,
                        zh: `售价或产量下降超过${pct(res.cushionPct)}，这一季就开始亏损。`,
                      })
                    : tx({
                        vi: `Giá bán phải tăng thêm ${pct(res.cushionPct)} thì vụ này mới hòa vốn.`,
                        en: `The price would have to rise by ${pct(res.cushionPct)} just to break even.`,
                        zh: `售价需上涨${pct(res.cushionPct)}才能保本。`,
                      })}
                </p>
              </div>
            ) : (
              <p className={`text-base ${MUTED}`}>{tx({ vi: 'Nhập chi phí, sản lượng và giá bán để xem giá hòa vốn.', en: 'Enter cost, harvest and price to see your break-even price.', zh: '输入成本、产量和售价，即可查看保本价。' })}</p>
            )}
          </div>
        </div>
        {preset && (
          <div className={`max-w-3xl space-y-2 text-sm leading-relaxed ${MUTED}`}>
            <p>
              <strong className={INK}>{tx({ vi: 'Số mẫu lấy từ đâu? ', en: 'Where do the sample figures come from? ', zh: '参考数据从何而来？' })}</strong>
              {L(preset.note)}
            </p>
            <p>
              {tx({ vi: 'Nguồn: ', en: 'Source: ', zh: '来源：' })}
              <SourceLinks sources={preset.sources} />
              .
              {preset.priceKeys.length > 0 && (
                <>
                  {' '}
                  {tx({ vi: 'Giá bán lấy từ trang ', en: 'Price from ', zh: '售价取自' })}
                  <Link to={MARKET_PATHS.prices} className={`underline underline-offset-2 ${FOCUS}`}>
                    {tx({ vi: 'Giá nông sản hôm nay', en: 'Farm prices today', zh: '今日农产品价格' })}
                  </Link>
                  .
                </>
              )}
            </p>
          </div>
        )}
      </Section>

      {res && (
        <Section
          id="kich-ban"
          title={tx({ vi: 'Được mùa mất giá, được giá mất mùa', en: 'Good harvest, low price, and the reverse', zh: '丰收跌价与涨价歉收' })}
          intro={tx({
            vi: 'Các mức tăng giảm là giả định để thử, không phải dự báo. Chi phí giữ nguyên trong mọi trường hợp.',
            en: 'These changes are assumptions for testing, not a forecast. Costs stay the same in every case.',
            zh: '以下涨跌幅为测试用假设，并非预测。各情形下成本不变。',
          })}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Scenario
              title={tx({ vi: 'Được mùa mất giá', en: 'Good harvest, low price', zh: '丰收跌价' })}
              detail={tx({ vi: 'Sản lượng tăng 20%, giá giảm 40%', en: 'Harvest up 20%, price down 40%', zh: '产量增20%，价格跌40%' })}
              profit={profitAt(costNow, kgNow, priceNow, 20, -40)}
            />
            <Scenario
              title={tx({ vi: 'Được giá mất mùa', en: 'High price, poor harvest', zh: '涨价歉收' })}
              detail={tx({ vi: 'Sản lượng giảm 40%, giá tăng 40%', en: 'Harvest down 40%, price up 40%', zh: '产量减40%，价格涨40%' })}
              profit={profitAt(costNow, kgNow, priceNow, -40, 40)}
            />
          </div>
          <Grid cost={costNow} kg={kgNow} price={priceNow} />
        </Section>
      )}

      {res && tests.length > 0 && (
        <Section
          id="gia-da-co"
          title={tx({ vi: 'Thử với giá đã từng có', en: 'Test it with real past prices', zh: '用真实历史价格测试' })}
          intro={tx({ vi: 'Cùng chi phí và sản lượng ở trên, bán ở những mức giá có thật thì ra sao?', en: 'With the costs and harvest above, what would these actual prices have meant?', zh: '在上述成本和产量下，按这些真实价格出售结果如何？' })}
        >
          <div className={`${CARD} overflow-hidden`}>
            <table className="w-full text-left text-base">
              <thead className={`text-sm ${MUTED}`}>
                <tr>
                  <th scope="col" className="px-4 py-3 sm:px-6">{tx({ vi: 'Thời điểm', en: 'When', zh: '时间' })}</th>
                  <th scope="col" className="px-2 py-3 text-right">{perKg()}</th>
                  <th scope="col" className="px-4 py-3 text-right sm:px-6">{tx({ vi: 'Kết quả', en: 'Result', zh: '结果' })}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest-100 dark:divide-white/10">
                {tests.map((r) => (
                  <tr key={r.label}>
                    <th scope="row" className={`px-4 py-3 font-normal sm:px-6 ${INK}`}>{r.label}</th>
                    <td className="px-2 py-3 text-right tabular-nums">{num(r.price)}</td>
                    <td className={`px-4 py-3 text-right font-bold tabular-nums sm:px-6 ${INK}`}>{outcome(kgNow * r.price - costNow)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      )}
    </MarketPage>
  );
};
