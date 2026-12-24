import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRESETS } from '../data/breakEvenContent.ts';
import { SIM_PATHS } from '../data/simulationMenu.ts';
import { PEPPER_STORY, SENSITIVITY_LABELS, SENSITIVITY_SOURCES, SUPPLY_FAQS, SUPPLY_PRESETS, SUPPLY_SEO, type SupplyPreset } from '../data/supplyDemandContent.ts';
import { averageSummary, toneOf } from '../engines/simulation/breakEven.ts';
import { DEMAND_STEPS, SENSITIVITY, SUPPLY_STEPS, futurePrice, supplyLimitPct, type SensitivityId } from '../engines/simulation/supplyDemand.ts';
import { MarketPage, SIM_NAV, day, num, perKg } from '../features/market/shared.tsx';
import { NumberInput } from '../features/market/fields.tsx';
import { useMarketPrices } from '../features/market/useMarketPrices.ts';
import { HeatTable, INK, PctSlider, SourceLinks, signedPct } from '../features/simulation/shared.tsx';
import { CARD, FOCUS, L, MUTED, Section, Segmented } from '../features/calendar/shared.tsx';
import { supplySpec } from '../engines/report/algo/supplyReport.ts';
import { LABELS as F, fact, pageFacts } from '../features/report/facts.ts';
import { tx } from '../utils/localeUtils.ts';

type CropId = SupplyPreset['id'] | 'own';

export const SupplyDemandPage: React.FC = () => {
  const { data } = useMarketPrices();
  const [crop, setCrop] = useState<CropId>(SUPPLY_PRESETS[0].id);
  const [price, setPrice] = useState<number | null>(null);
  const [cost, setCost] = useState<number | null>(null);
  const [supply, setSupply] = useState(SUPPLY_PRESETS[0].supplyPct);
  const [demand, setDemand] = useState(0);
  const [level, setLevel] = useState<SensitivityId>('medium');

  const preset = SUPPLY_PRESETS.find((p) => p.id === crop);
  const farm = PRESETS.find((p) => p.id === crop);
  const market = data && farm ? averageSummary(data.days, farm.priceKeys) : null;
  const priceNow = price ?? Math.round(market?.latest.mid ?? 0);
  const costNow = cost ?? (farm ? Math.round(farm.cost / farm.kg / 1000) * 1000 : 0);
  const s = SENSITIVITY[level];
  const future = priceNow > 0 ? futurePrice(priceNow, supply, demand, s) : 0;
  const limit = priceNow > 0 && costNow > 0 ? supplyLimitPct(priceNow, costNow, demand, s) : null;
  const source = SENSITIVITY_SOURCES[level];

  const pick = (id: CropId) => {
    setCrop(id);
    setPrice(null);
    setCost(null);
    setDemand(0);
    setSupply(SUPPLY_PRESETS.find((p) => p.id === id)?.supplyPct ?? 20);
  };

  const facts = pageFacts([
    fact(F.crop(), farm ? L(farm.name) : F.other()),
    priceNow > 0 && fact(tx({ vi: 'Giá hôm nay (đồng/kg)', en: 'Price today (VND/kg)', zh: '今日价格（越南盾/公斤）' }), num(priceNow), price !== null ? true : market ? undefined : false),
    costNow > 0 && fact(F.breakEven(), num(costNow), cost !== null),
    fact(tx({ vi: 'Giả định nguồn cung lúc thu hoạch thay đổi', en: 'Assumed change in supply at harvest', zh: '假设收获时供应变化' }), signedPct(supply)),
    fact(tx({ vi: 'Giả định sức mua lúc thu hoạch thay đổi', en: 'Assumed change in demand at harvest', zh: '假设收获时需求变化' }), signedPct(demand)),
    fact(tx({ vi: 'Giá nhạy với nguồn cung', en: 'How strongly price reacts to supply', zh: '价格对供应的敏感度' }), `${L(SENSITIVITY_LABELS[level].name)}. ${L(SENSITIVITY_LABELS[level].note)}`),
    future > 0 && fact(tx({ vi: 'Giá có thể còn theo giả định trên', en: 'Possible price under these assumptions', zh: '按上述假设的可能价格' }), `${num(future)} ${perKg()} (${signedPct((future / priceNow - 1) * 100)})`),
    limit !== null && fact(tx({ vi: 'Nguồn cung tăng quá mức này thì giá dưới hòa vốn', en: 'Price falls below break-even once supply grows by more than', zh: '供应增幅超过此值时价格低于保本价' }), signedPct(limit)),
    preset && fact(tx({ vi: 'Vì sao chọn mức nguồn cung mẫu', en: 'Why this sample supply change', zh: '供应参考值的依据' }), L(preset.note)),
    ...PEPPER_STORY.map((r) => fact(tx({ vi: `Hồ tiêu ${L(r.when)}`, en: `Black pepper ${L(r.when)}`, zh: `胡椒 ${L(r.when)}` }), `${L(r.what)}, ${num(r.area)} ha, ${L(r.price)} ${perKg()}`)),
  ]);

  const algorithm = supplySpec({
    cropId: crop,
    cropName: farm ? L(farm.name) : tx({ vi: 'Cây khác', en: 'Other crop', zh: '其他作物' }),
    price: priceNow,
    cost: costNow,
    supply,
    demand,
    sensitivity: s,
    sources: [...(preset?.sources ?? []), ...(source ? [source] : [])].map((x) => ({ name: L(x.name), url: x.url })),
    inputs: [
      { label: tx({ vi: 'Giá hôm nay (đồng/kg)', en: 'Price today (VND/kg)', zh: '今日价格（越南盾/公斤）' }), value: num(priceNow), edited: price !== null ? true : market ? undefined : false },
      { label: F.breakEven(), value: num(costNow), edited: cost !== null },
      { label: tx({ vi: 'Nguồn cung lúc thu hoạch', en: 'Supply at harvest', zh: '收获时的供应量' }), value: signedPct(supply), edited: supply !== preset?.supplyPct },
      { label: tx({ vi: 'Sức mua lúc thu hoạch', en: 'Demand at harvest', zh: '收获时的需求量' }), value: signedPct(demand), edited: demand !== 0 },
      { label: tx({ vi: 'Giá nhạy với nguồn cung', en: 'How strongly price reacts to supply', zh: '价格对供应的敏感度' }), value: L(SENSITIVITY_LABELS[level].name), edited: level !== 'medium' },
    ],
  });

  return (
    <MarketPage
      nav={SIM_NAV}
      page="supply"
      seo={SUPPLY_SEO}
      title={tx({ vi: 'Cung cầu và giá', en: 'Supply, demand and price', zh: '供需与价格' })}
      intro={tx({
        vi: 'Thấy được giá, nhiều người cùng trồng. Đến lúc mình thu hoạch, giá còn bao nhiêu?',
        en: 'Prices look good, so everyone plants. What will be left of the price when you harvest?',
        zh: '看到价格好，大家都去种。等自己收获时，价格还剩多少？',
      })}
      faqs={SUPPLY_FAQS}
      facts={facts}
      algorithm={algorithm}
    >
      <Section id="thu-gia" title={tx({ vi: 'Giá có thể còn bao nhiêu lúc thu hoạch?', en: 'What might the price be at harvest?', zh: '收获时价格可能是多少？' })}>
        <Segmented<CropId>
          label={tx({ vi: 'Cây trồng', en: 'Crop', zh: '作物' })}
          options={[
            ...SUPPLY_PRESETS.map((p) => ({ value: p.id as CropId, label: L(PRESETS.find((x) => x.id === p.id)!.name) })),
            { value: 'own', label: tx({ vi: 'Cây khác', en: 'Other crop', zh: '其他作物' }) },
          ]}
          value={crop}
          onChange={pick}
        />
        <div className={`${CARD} grid gap-6 p-5 sm:p-7 lg:grid-cols-2 lg:gap-10`}>
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <NumberInput value={priceNow} onChange={setPrice} label={tx({ vi: 'Giá hôm nay (đồng/kg)', en: 'Price today (VND/kg)', zh: '今日价格（越南盾/公斤）' })} />
              <NumberInput value={costNow} onChange={setCost} label={tx({ vi: 'Giá hòa vốn (đồng/kg)', en: 'Break-even price (VND/kg)', zh: '保本价（越南盾/公斤）' })} />
            </div>
            <PctSlider min={-50} max={150} value={supply} onChange={setSupply} label={tx({ vi: 'Nguồn cung lúc thu hoạch', en: 'Supply at harvest', zh: '收获时的供应量' })} />
            <PctSlider min={-60} max={100} value={demand} onChange={setDemand} label={tx({ vi: 'Sức mua lúc thu hoạch', en: 'Demand at harvest', zh: '收获时的需求量' })} />
            <div className="space-y-2">
              <p className={`text-sm font-bold ${INK}`}>{tx({ vi: 'Giá nhạy với nguồn cung', en: 'How strongly price reacts to supply', zh: '价格对供应的敏感度' })}</p>
              <Segmented<SensitivityId>
                label={tx({ vi: 'Mức nhạy của giá', en: 'Price sensitivity', zh: '价格敏感度' })}
                options={(Object.keys(SENSITIVITY) as SensitivityId[]).map((k) => ({ value: k, label: L(SENSITIVITY_LABELS[k].name) }))}
                value={level}
                onChange={setLevel}
              />
              <p className={`text-sm leading-relaxed ${MUTED}`}>
                {L(SENSITIVITY_LABELS[level].note)}{' '}
                {source && (
                  <>
                    {tx({ vi: 'Nguồn: ', en: 'Source: ', zh: '来源：' })}
                    <SourceLinks sources={[source]} />.
                  </>
                )}
              </p>
            </div>
          </div>

          <div aria-live="polite" className="flex flex-col justify-center rounded-2xl bg-forest-50 p-5 dark:bg-white/5 sm:p-8">
            {future > 0 ? (
              <div className="space-y-6">
                <div>
                  <p className={`text-base ${MUTED}`}>{tx({ vi: 'Giá có thể còn', en: 'The price could be', zh: '价格可能为' })}</p>
                  <p className={`text-4xl font-bold tabular-nums sm:text-5xl ${INK}`}>
                    {num(Math.round(future / 100) * 100)} <span className="text-lg font-normal">{perKg()}</span>
                  </p>
                  <p className={`mt-1 text-base ${MUTED}`}>
                    {tx({ vi: `${signedPct((future / priceNow - 1) * 100)} so với hôm nay`, en: `${signedPct((future / priceNow - 1) * 100)} compared with today`, zh: `与今日相比${signedPct((future / priceNow - 1) * 100)}` })}
                  </p>
                </div>
                {limit !== null && (
                  <>
                    <p className={`text-xl font-bold ${INK}`}>
                      {future >= costNow
                        ? tx({ vi: `Vẫn lãi ${num(future - costNow)} đồng mỗi kg`, en: `Still a profit of ${num(future - costNow)} VND per kg`, zh: `每公斤仍盈利${num(future - costNow)}越南盾` })
                        : tx({ vi: `Lỗ ${num(costNow - future)} đồng mỗi kg`, en: `A loss of ${num(costNow - future)} VND per kg`, zh: `每公斤亏损${num(costNow - future)}越南盾` })}
                    </p>
                    <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
                      {limit > 0
                        ? tx({
                            vi: `Với sức mua như trên, nguồn cung tăng quá ${Math.round(limit)}% thì giá xuống dưới mức hòa vốn.`,
                            en: `At this level of demand, the price falls below break-even once supply grows by more than ${Math.round(limit)}%.`,
                            zh: `在上述需求下，供应增加超过${Math.round(limit)}%时，价格将低于保本价。`,
                          })
                        : tx({
                            vi: 'Với sức mua như trên, nguồn cung không tăng thì giá cũng đã dưới mức hòa vốn.',
                            en: 'At this level of demand, the price is below break-even even if supply does not grow.',
                            zh: '在上述需求下，即使供应不增加，价格也已低于保本价。',
                          })}
                    </p>
                  </>
                )}
              </div>
            ) : (
              <p className={`text-base ${MUTED}`}>{tx({ vi: 'Nhập giá hôm nay của cây bạn trồng để bắt đầu.', en: 'Enter today\'s price for your crop to start.', zh: '输入您所种作物的今日价格即可开始。' })}</p>
            )}
          </div>
        </div>
        <div className={`max-w-3xl space-y-2 text-sm leading-relaxed ${MUTED}`}>
          {preset && (
            <p>
              <strong className={INK}>{tx({ vi: 'Vì sao chọn mức này? ', en: 'Why this starting point? ', zh: '为何采用这一数值？' })}</strong>
              {L(preset.note)} {tx({ vi: 'Nguồn: ', en: 'Source: ', zh: '来源：' })}
              <SourceLinks sources={preset.sources} />.
              {market && farm && price === null && ` ${tx({ vi: `Giá hôm nay: ${L(farm.priceNote)}, bản tin ${day(market.latest.date, true)}.`, en: `Price today: ${L(farm.priceNote)}, bulletin of ${day(market.latest.date, true)}.`, zh: `今日价格：${L(farm.priceNote)}，${day(market.latest.date, true)}公告。` })}`}
            </p>
          )}
          <p>
            {tx({ vi: 'Đây là phép thử theo giả định, không phải dự báo. Ba mức nhạy do ban biên tập đặt. Chưa biết giá hòa vốn của vườn mình? ', en: 'This tests assumptions and is not a forecast. The three sensitivity levels are our own editorial choice. Do not know your break-even price? ', zh: '这是基于假设的测试，并非预测。三档敏感度由编辑部设定。还不知道自己的保本价？' })}
            <Link to={SIM_PATHS.breakeven} className={`underline underline-offset-2 ${FOCUS}`}>
              {tx({ vi: 'Tính ở trang Chi phí và hòa vốn', en: 'Work it out on the break-even page', zh: '前往成本与保本页面计算' })}
            </Link>
            .
          </p>
        </div>
      </Section>

      {priceNow > 0 && (
        <Section
          id="bang-gia"
          title={tx({ vi: 'Khi cung và cầu cùng thay đổi', en: 'When supply and demand both change', zh: '供需同时变化时' })}
          intro={
            costNow > 0
              ? tx({ vi: `Ô xanh là giá trên mức hòa vốn ${num(costNow)} đồng/kg, ô cam là giá dưới mức đó.`, en: `Green cells are above the break-even price of ${num(costNow)} VND/kg, orange cells are below it.`, zh: `绿色表示高于保本价每公斤${num(costNow)}越南盾，橙色表示低于保本价。` })
              : undefined
          }
        >
          <HeatTable
            caption={tx({ vi: 'Giá có thể còn, nghìn đồng/kg. Hàng là nguồn cung, cột là sức mua.', en: 'Possible price, thousand VND/kg. Rows are supply, columns are demand.', zh: '可能的价格，千越南盾/公斤。行为供应，列为需求。' })}
            corner={tx({ vi: 'Cung \\ Cầu', en: 'Supply \\ Demand', zh: '供应 \\ 需求' })}
            cols={DEMAND_STEPS.map((d) => ({ key: d, label: d === 0 ? tx({ vi: 'Như nay', en: 'As now', zh: '不变' }) : signedPct(d) }))}
            rows={SUPPLY_STEPS.map((x) => ({ key: x, label: x === 0 ? tx({ vi: 'Như nay', en: 'As now', zh: '不变' }) : signedPct(x) }))}
            cell={(r, c) => {
              const p = futurePrice(priceNow, r, c, s);
              return {
                text: (p / 1000).toLocaleString(tx({ vi: 'vi-VN', en: 'en-US', zh: 'en-US' }), { maximumFractionDigits: p < 20_000 ? 1 : 0 }),
                tone: costNow > 0 ? toneOf(p - costNow, costNow) : 'even',
                current: r === 0 && c === 0,
              };
            }}
          />
        </Section>
      )}

      <Section
        id="ho-tieu"
        title={tx({ vi: 'Chuyện đã xảy ra với hồ tiêu', en: 'It has happened before: black pepper', zh: '胡椒的前车之鉴' })}
        intro={tx({
          vi: 'Được giá thì trồng ồ ạt, vài năm sau rớt giá, bỏ vườn rồi giá lại lên.',
          en: 'High prices led to a planting rush, then a collapse, then abandoned gardens, then high prices again.',
          zh: '价高时一拥而上，几年后价格暴跌，弃园之后价格又涨。',
        })}
      >
        <div className={`${CARD} overflow-hidden`}>
          <table className="w-full text-left text-base">
            <thead className={`text-sm ${MUTED}`}>
              <tr>
                <th scope="col" className="px-4 py-3 sm:px-6">{tx({ vi: 'Giai đoạn', en: 'Period', zh: '时期' })}</th>
                <th scope="col" className="px-2 py-3 text-right">{tx({ vi: 'Diện tích (ha)', en: 'Area (ha)', zh: '面积（公顷）' })}</th>
                <th scope="col" className="px-4 py-3 text-right sm:px-6">{perKg()}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest-100 dark:divide-white/10">
              {PEPPER_STORY.map((r) => (
                <tr key={r.when.en}>
                  <th scope="row" className={`px-4 py-3 font-bold sm:px-6 ${INK}`}>
                    {L(r.when)}
                    <span className={`block text-sm font-normal ${MUTED}`}>{L(r.what)}</span>
                  </th>
                  <td className="px-2 py-3 text-right tabular-nums">{num(r.area)}</td>
                  <td className={`px-4 py-3 text-right font-bold tabular-nums sm:px-6 ${INK}`}>{L(r.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={`text-sm ${MUTED}`}>
          {tx({ vi: 'Nguồn: ', en: 'Source: ', zh: '来源：' })}
          <SourceLinks sources={[...new Map(PEPPER_STORY.map((r) => [r.source.url, r.source])).values()]} />.
        </p>
      </Section>
    </MarketPage>
  );
};
