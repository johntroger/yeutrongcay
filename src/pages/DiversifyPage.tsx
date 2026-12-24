import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRESETS, type CropPreset } from '../data/breakEvenContent.ts';
import { SIM_PATHS } from '../data/simulationMenu.ts';
import { CALENDAR_SOURCE, DIVERSIFY_FAQS, DIVERSIFY_SEO, EVIDENCE, HARVEST_CALENDAR, SECOND_CROP_TIPS, STAGGER_SAMPLE as S } from '../data/diversifyContent.ts';
import { averageSummary, toneOf } from '../engines/simulation/breakEven.ts';
import { FAIL_STEPS, STAGGER_SHARES, failLimit, mixProfit, staggerGain, type CropPlan } from '../engines/simulation/diversify.ts';
import { MarketPage, SIM_NAV, num, perKg } from '../features/market/shared.tsx';
import { NumberInput } from '../features/market/fields.tsx';
import { useMarketPrices } from '../features/market/useMarketPrices.ts';
import { HeatTable, INK, PctSlider, SourceLinks, money, outcome, signedMillions } from '../features/simulation/shared.tsx';
import { CARD, FOCUS, L, MUTED, Section, Segmented } from '../features/calendar/shared.tsx';
import { diversifySpec } from '../engines/report/algo/diversifyReport.ts';
import { LABELS as F, fact, pageFacts } from '../features/report/facts.ts';
import { tx } from '../utils/localeUtils.ts';

type CropId = CropPreset['id'];
const pct = (n: number) => `${n}%`;

export const DiversifyPage: React.FC = () => {
  const { data } = useMarketPrices();
  const [a, setA] = useState<CropId>('coffee');
  const [b, setB] = useState<CropId>('pepper');
  const [share, setShare] = useState(30);
  const [drop, setDrop] = useState(50);

  const [kg, setKg] = useState(S.kg);
  const [mainPrice, setMainPrice] = useState(S.mainPrice);
  const [offPrice, setOffPrice] = useState(S.offPrice);
  const [offShare, setOffShare] = useState(S.sharePct);
  const [fail, setFail] = useState(S.failPct);

  const plan = (id: CropId): CropPlan => {
    const p = PRESETS.find((x) => x.id === id)!;
    const market = data ? averageSummary(data.days, p.priceKeys) : null;
    return { cost: p.cost, kg: p.kg, price: Math.round(market?.latest.mid ?? p.price ?? 0) };
  };
  const nameOf = (id: CropId) => L(PRESETS.find((x) => x.id === id)!.name);
  const lower = (s: string) => (s.startsWith('Ri6') ? s : s.charAt(0).toLowerCase() + s.slice(1));
  const planA = plan(a);
  const planB = plan(b);
  const ready = planA.price > 0 && planB.price > 0;
  const [nameA, nameB] = [nameOf(a), nameOf(b)];
  const onlyA = mixProfit(planA, planB, 0, drop, 0);
  const mixed = mixProfit(planA, planB, share, drop, 0);
  const options = PRESETS.map((p) => ({ value: p.id, label: L(p.name) }));

  // Hai cây luôn khác nhau: chọn trùng thì đổi chỗ
  const pickA = (id: CropId) => {
    if (id === b) setB(a);
    setA(id);
  };
  const pickB = (id: CropId) => {
    if (id === a) setA(b);
    setB(id);
  };

  const rows = [
    { a: 0, b: 0, label: tx({ vi: 'Giá bình thường', en: 'Normal prices', zh: '正常价格' }) },
    { a: drop, b: 0, label: tx({ vi: `${nameA} rớt giá`, en: `${nameA} falls`, zh: `${nameA}跌价` }) },
    { a: 0, b: drop, label: tx({ vi: `${nameB} rớt giá`, en: `${nameB} falls`, zh: `${nameB}跌价` }) },
    { a: drop, b: drop, label: tx({ vi: 'Cả hai rớt giá', en: 'Both fall', zh: '两种都跌价' }) },
  ];

  const allMain = kg * mainPrice;
  const gain = staggerGain(kg, mainPrice, offPrice, offShare, fail);
  const limit = failLimit(mainPrice, offPrice);

  const mixNames = [nameA, tx({ vi: `${100 - share}% ${nameA} và ${share}% ${nameB}`, en: `${100 - share}% ${nameA} and ${share}% ${nameB}`, zh: `${100 - share}%${nameA}加${share}%${nameB}` }), nameB];
  const perHa = tx({ vi: 'chi phí, sản lượng, giá mẫu cho 1 ha', en: 'sample cost, harvest and price per hectare', zh: '每公顷参考成本、产量、价格' });
  const facts = pageFacts([
    ...[{ n: nameA, p: planA }, { n: nameB, p: planB }].map(({ n, p }) => fact(`${n}, ${perHa}`, `${money(p.cost)}, ${num(p.kg)} kg, ${num(p.price)} ${perKg()}`)),
    fact(tx({ vi: 'Giả định khi rớt giá thì giảm', en: 'Assumed fall when a price drops', zh: '假设跌价幅度' }), pct(drop)),
    ...(ready ? rows.map((r) => fact(tx({ vi: `${r.label}, lãi lỗ trên 1 ha`, en: `${r.label}, result per hectare`, zh: `${r.label}，每公顷盈亏` }), [0, share, 100].map((s, i) => `${mixNames[i]}: ${outcome(mixProfit(planA, planB, s, r.a, r.b))}`).join('; '))) : []),
    fact(tx({ vi: 'Rải vụ, sản lượng cả năm (kg)', en: 'Spreading the harvest, yearly harvest (kg)', zh: '错峰上市，全年产量（公斤）' }), num(kg), kg !== S.kg),
    fact(tx({ vi: 'Rải vụ, giá chính vụ (đồng/kg)', en: 'Spreading the harvest, main-season price (VND/kg)', zh: '错峰上市，主产季价格（越南盾/公斤）' }), num(mainPrice), mainPrice !== S.mainPrice),
    fact(tx({ vi: 'Rải vụ, giá trái vụ (đồng/kg)', en: 'Spreading the harvest, off-season price (VND/kg)', zh: '错峰上市，反季节价格（越南盾/公斤）' }), num(offPrice), offPrice !== S.offPrice),
    fact(tx({ vi: 'Giả định phần để sang trái vụ và phần trái vụ bị mất', en: 'Assumed share moved off-season and share of it that fails', zh: '假设放到反季节的比例及其损失比例' }), `${pct(offShare)}, ${pct(fail)}`),
    allMain > 0 && offPrice > 0 && fact(tx({ vi: 'Tiền bán thay đổi so với bán hết chính vụ, chưa trừ chi phí thêm (triệu đồng)', en: 'Change in sales against selling all in season, before extra costs (million VND)', zh: '与全部主产季出售相比的销售额变化，未扣额外成本（百万越南盾）' }), signedMillions(gain)),
    fact(F.about(), L(S.note)),
    ...EVIDENCE.map((e) => fact(L(e.title), L(e.text))),
  ]);

  const algorithm = diversifySpec({
    a: { id: a, name: nameA, plan: planA },
    b: { id: b, name: nameB, plan: planB },
    share,
    stagger: { kg, mainPrice, offPrice, sharePct: offShare, failPct: fail },
    sources: S.sources.map((x) => ({ name: L(x.name), url: x.url })),
    inputs: [
      ...[{ n: nameA, p: planA }, { n: nameB, p: planB }].flatMap(({ n, p }) => [
        { label: tx({ vi: `${n}: chi phí 1 ha`, en: `${n}: cost per hectare`, zh: `${n}：每公顷成本` }), value: money(p.cost), edited: false },
        { label: tx({ vi: `${n}: sản lượng 1 ha`, en: `${n}: harvest per hectare`, zh: `${n}：每公顷产量` }), value: `${num(p.kg)} kg`, edited: false },
        { label: tx({ vi: `${n}: giá bán`, en: `${n}: price`, zh: `${n}：售价` }), value: `${num(p.price)} ${perKg()}` },
      ]),
      { label: tx({ vi: 'Phần đất cho cây thứ hai', en: 'Land for the second crop', zh: '第二种作物占地' }), value: pct(share), edited: share !== 30 },
      { label: tx({ vi: 'Phần để sang trái vụ', en: 'Share moved off-season', zh: '放到反季节的比例' }), value: pct(offShare), edited: offShare !== S.sharePct },
      { label: tx({ vi: 'Phần trái vụ bị mất', en: 'Off-season share that fails', zh: '反季节损失比例' }), value: pct(fail), edited: fail !== S.failPct },
      { label: tx({ vi: 'Rải vụ: sản lượng (kg)', en: 'Harvest spreading: harvest (kg)', zh: '错峰上市：产量（公斤）' }), value: num(kg), edited: kg !== S.kg },
      { label: tx({ vi: 'Rải vụ: giá chính vụ và trái vụ (đồng/kg)', en: 'Harvest spreading: in-season and off-season price (VND/kg)', zh: '错峰上市：主产季与反季节价格（越南盾/公斤）' }), value: `${num(mainPrice)}, ${num(offPrice)}`, edited: mainPrice !== S.mainPrice || offPrice !== S.offPrice },
    ],
  });

  return (
    <MarketPage
      nav={SIM_NAV}
      page="diversify"
      seo={DIVERSIFY_SEO}
      title={tx({ vi: 'Đa dạng hóa và rải vụ', en: 'Diversify and spread the harvest', zh: '多样种植与错峰上市' })}
      intro={tx({
        vi: 'Đừng để cả năm phụ thuộc vào một cây, một lần bán.',
        en: 'Do not let the whole year depend on one crop and one sale.',
        zh: '不要让全年收入只靠一种作物、一次销售。',
      })}
      faqs={DIVERSIFY_FAQS}
      facts={facts}
      algorithm={algorithm}
    >
      <Section id="hai-cay" title={tx({ vi: 'Trồng một cây hay chia đất cho hai cây?', en: 'One crop, or split the land between two?', zh: '种一种，还是把地分给两种？' })}>
        <div className={`${CARD} grid gap-6 p-5 sm:p-7 lg:grid-cols-2 lg:gap-10`}>
          <div className="space-y-6">
            {[
              { label: tx({ vi: 'Cây chính', en: 'Main crop', zh: '主作物' }), value: a, pick: pickA },
              { label: tx({ vi: 'Cây thứ hai', en: 'Second crop', zh: '第二种作物' }), value: b, pick: pickB },
            ].map((g) => (
              <div key={g.label} className="space-y-2">
                <p className={`text-sm font-bold ${INK}`}>{g.label}</p>
                <Segmented<CropId> label={g.label} options={options} value={g.value} onChange={g.pick} />
              </div>
            ))}
            <PctSlider min={10} max={90} value={share} onChange={setShare} format={pct} label={tx({ vi: 'Phần đất cho cây thứ hai', en: 'Land for the second crop', zh: '第二种作物占地' })} />
            <PctSlider min={0} max={90} value={drop} onChange={setDrop} format={pct} label={tx({ vi: 'Khi rớt giá thì giảm bao nhiêu', en: 'How far the price falls', zh: '跌价幅度' })} />
          </div>
          <div aria-live="polite" className="flex flex-col justify-center rounded-2xl bg-forest-50 p-5 dark:bg-white/5 sm:p-8">
            {ready ? (
              <div className="space-y-6">
                <p className={`text-base ${MUTED}`}>{tx({ vi: `Khi giá ${lower(nameA)} giảm ${drop}%, tính trên 1 ha`, en: `When the ${lower(nameA)} price falls ${drop}%, per hectare`, zh: `${nameA}价格下跌${drop}%时，每公顷` })}</p>
                <div>
                  <p className={`text-base ${MUTED}`}>{tx({ vi: 'Trồng cả hai cây', en: 'Growing both', zh: '两种都种' })}</p>
                  <p className={`text-3xl font-bold tabular-nums sm:text-4xl ${INK}`}>{outcome(mixed)}</p>
                </div>
                <div>
                  <p className={`text-base ${MUTED}`}>{tx({ vi: `Chỉ trồng ${lower(nameA)}`, en: `Only ${lower(nameA)}`, zh: `只种${nameA}` })}</p>
                  <p className={`text-xl font-bold tabular-nums ${INK}`}>{outcome(onlyA)}</p>
                </div>
              </div>
            ) : (
              <p className={`text-base ${MUTED}`}>{tx({ vi: 'Đang tải giá bán.', en: 'Loading prices.', zh: '正在加载价格。' })}</p>
            )}
          </div>
        </div>
        {ready && (
          <HeatTable
            caption={tx({ vi: `Lãi (+) hoặc lỗ (-) trên 1 ha, triệu đồng. Rớt giá nghĩa là giảm ${drop}%.`, en: `Profit (+) or loss (-) per hectare, million VND. A fall means ${drop}% lower.`, zh: `每公顷盈利（+）或亏损（-），单位百万越南盾。跌价指下降${drop}%。` })}
            corner={tx({ vi: 'Tình huống', en: 'Case', zh: '情形' })}
            cols={[
              { key: 0, label: tx({ vi: `Chỉ ${lower(nameA)}`, en: `Only ${lower(nameA)}`, zh: `只种${nameA}` }) },
              { key: share, label: tx({ vi: 'Cả hai', en: 'Both', zh: '两种' }), sub: `${100 - share}% + ${share}%` },
              { key: 100, label: tx({ vi: `Chỉ ${lower(nameB)}`, en: `Only ${lower(nameB)}`, zh: `只种${nameB}` }) },
            ]}
            rows={rows.map((r, i) => ({ key: i, label: r.label }))}
            cell={(i, s) => {
              const p = mixProfit(planA, planB, s, rows[i].a, rows[i].b);
              return { text: signedMillions(p), tone: toneOf(p, mixProfit(planA, planB, s, 100, 100) * -1), current: s === share };
            }}
          />
        )}
        <p className={`max-w-3xl text-sm leading-relaxed ${MUTED}`}>
          {tx({
            vi: 'Phép thử giả định hai cây trồng trên hai phần đất riêng, chưa tính tiền trồng mới và những năm chưa có trái. Chi phí, sản lượng, giá mẫu lấy từ trang ',
            en: 'This assumes two separate plots and leaves out planting costs and the years before the first harvest. Sample costs, harvests and prices come from the ',
            zh: '测算假设两种作物分地种植，未计入新种费用和未挂果年份。参考成本、产量和价格来自',
          })}
          <Link to={SIM_PATHS.breakeven} className={`underline underline-offset-2 ${FOCUS}`}>
            {tx({ vi: 'Chi phí và hòa vốn', en: 'break-even page', zh: '成本与保本页面' })}
          </Link>
          {tx({ vi: '. Giá sầu riêng mẫu có thể đang là giá trái vụ, cao hơn chính vụ nhiều.', en: '. The sample durian price may be an off-season price, well above the main season.', zh: '。榴莲参考价可能为反季节价格，明显高于主产季。' })}
        </p>
      </Section>

      <Section
        id="rai-vu"
        title={tx({ vi: 'Để một phần sang trái vụ thì được thêm bao nhiêu?', en: 'What do you gain by moving part of the harvest off-season?', zh: '把部分产量放到反季节，能多赚多少？' })}
        intro={tx({ vi: 'Trái vụ bán được giá hơn nhưng dễ thất bại hơn. Thử với số của vườn mình.', en: 'Off-season fruit sells for more but fails more often. Try your own numbers.', zh: '反季节售价更高，但失败率也更高。用自己的数字试算。' })}
      >
        <div className={`${CARD} grid gap-6 p-5 sm:p-7 lg:grid-cols-2 lg:gap-10`}>
          <div className="space-y-6">
            <NumberInput digits={9} value={kg} onChange={setKg} label={tx({ vi: 'Sản lượng cả năm (kg)', en: 'Yearly harvest (kg)', zh: '全年产量（公斤）' })} />
            <div className="grid items-end gap-4 sm:grid-cols-2">
              <NumberInput value={mainPrice} onChange={setMainPrice} label={tx({ vi: 'Giá chính vụ (đồng/kg)', en: 'Main-season price (VND/kg)', zh: '主产季价格（越南盾/公斤）' })} />
              <NumberInput value={offPrice} onChange={setOffPrice} label={tx({ vi: 'Giá trái vụ (đồng/kg)', en: 'Off-season price (VND/kg)', zh: '反季节价格（越南盾/公斤）' })} />
            </div>
            <PctSlider min={0} max={100} value={offShare} onChange={setOffShare} format={pct} label={tx({ vi: 'Phần để sang trái vụ', en: 'Share moved off-season', zh: '放到反季节的比例' })} />
            <PctSlider min={0} max={100} value={fail} onChange={setFail} format={pct} label={tx({ vi: 'Phần trái vụ bị mất', en: 'Off-season share that fails', zh: '反季节部分的损失' })} />
          </div>
          <div aria-live="polite" className="flex flex-col justify-center rounded-2xl bg-forest-50 p-5 dark:bg-white/5 sm:p-8">
            {allMain > 0 && offPrice > 0 ? (
              <div className="space-y-6">
                <div>
                  <p className={`text-base ${MUTED}`}>{tx({ vi: 'So với bán hết trong chính vụ, tiền bán', en: 'Compared with selling all in season, sales are', zh: '与全部在主产季出售相比，销售额' })}</p>
                  <p className={`text-3xl font-bold tabular-nums sm:text-4xl ${INK}`}>
                    {gain >= 0 ? tx({ vi: `Thêm ${money(gain)}`, en: `${money(gain)} higher`, zh: `增加${money(gain)}` }) : tx({ vi: `Hụt ${money(gain)}`, en: `${money(gain)} lower`, zh: `减少${money(gain)}` })}
                  </p>
                </div>
                {gain > 0 && (
                  <p className={`text-xl font-bold ${INK}`}>
                    {tx({ vi: `Chỉ có lợi nếu làm trái vụ tốn thêm ít hơn ${money(gain)}`, en: `It pays only if the extra cost stays below ${money(gain)}`, zh: `额外成本低于${money(gain)}才划算` })}
                  </p>
                )}
                <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
                  {limit > 0
                    ? tx({ vi: `Phần trái vụ mất quá ${Math.floor(limit)}% thì không còn hơn chính vụ, chưa kể chi phí thêm.`, en: `Once more than ${Math.floor(limit)}% of the off-season part fails, the advantage is gone, even before extra costs.`, zh: `反季节部分损失超过${Math.floor(limit)}%就不再占优，这还没算额外成本。` })
                    : tx({ vi: 'Giá trái vụ không cao hơn chính vụ nên rải vụ không lợi về giá.', en: 'The off-season price is no higher, so there is no price advantage.', zh: '反季节价格并不更高，因此没有价格优势。' })}
                </p>
              </div>
            ) : (
              <p className={`text-base ${MUTED}`}>{tx({ vi: 'Nhập sản lượng và hai mức giá để bắt đầu.', en: 'Enter the harvest and both prices to start.', zh: '输入产量和两种价格即可开始。' })}</p>
            )}
          </div>
        </div>
        {allMain > 0 && offPrice > 0 && (
          <HeatTable
            caption={tx({ vi: 'Tiền bán tăng thêm (+) hoặc hụt đi (-) so với bán hết chính vụ, triệu đồng, chưa trừ chi phí thêm. Hàng là phần trái vụ bị mất, cột là phần để sang trái vụ.', en: 'Extra (+) or lost (-) sales against selling all in season, million VND, before extra costs. Rows are the off-season share that fails, columns the share moved off-season.', zh: '与全部主产季出售相比增加（+）或减少（-）的销售额，单位百万越南盾，未扣额外成本。行为反季节损失比例，列为放到反季节的比例。' })}
            corner={tx({ vi: 'Mất \\ Trái vụ', en: 'Fails \\ Moved', zh: '损失 \\ 反季节' })}
            cols={STAGGER_SHARES.map((s) => ({ key: s, label: pct(s) }))}
            rows={FAIL_STEPS.map((f) => ({ key: f, label: pct(f) }))}
            cell={(f, s) => {
              const g = staggerGain(kg, mainPrice, offPrice, s, f);
              return { text: signedMillions(g), tone: toneOf(g, allMain), current: f === fail && s === offShare };
            }}
          />
        )}
        <p className={`max-w-3xl text-sm leading-relaxed ${MUTED}`}>
          <strong className={INK}>{tx({ vi: 'Số mẫu lấy từ đâu? ', en: 'Where do the samples come from? ', zh: '参考数据从何而来？' })}</strong>
          {L(S.note)}
          {tx({ vi: ' Nguồn: ', en: ' Source: ', zh: '来源：' })}
          <SourceLinks sources={S.sources} />.
        </p>
      </Section>

      <Section id="nghien-cuu" title={tx({ vi: 'Thực tế ở Tây Nguyên cho thấy gì?', en: 'What the Central Highlands shows', zh: '西原地区的实际情况' })}>
        <div className="grid gap-4 md:grid-cols-2">
          {EVIDENCE.map((e) => (
            <article key={e.title.en} className={`${CARD} space-y-3 p-5 text-base leading-relaxed text-gray-700 dark:text-gray-300 sm:p-6`}>
              <h3 className={`text-lg font-bold ${INK}`}>{L(e.title)}</h3>
              <p>{L(e.text)}</p>
              <p className={`text-sm ${MUTED}`}>
                {tx({ vi: 'Nguồn: ', en: 'Source: ', zh: '来源：' })}
                <SourceLinks sources={[e.source]} />.
              </p>
            </article>
          ))}
        </div>
        <div className={`${CARD} space-y-4 p-5 sm:p-6`}>
          <h3 className={`text-lg font-bold ${INK}`}>{tx({ vi: 'Một vườn xen ở Ea Tóh, Đắk Lắk có bốn lần thu trong năm', en: 'A mixed farm in Ea Toh, Dak Lak harvests four times a year', zh: '多乐省一处间作园一年四次采收' })}</h3>
          <ol className="grid gap-3 sm:grid-cols-4">
            {HARVEST_CALENDAR.map((h) => (
              <li key={h.when.en} className="rounded-xl bg-forest-50 p-4 dark:bg-white/5">
                <span className={`block text-sm ${MUTED}`}>{L(h.when)}</span>
                <span className={`text-base font-bold ${INK}`}>{L(h.crop)}</span>
              </li>
            ))}
          </ol>
          <p className={`text-sm ${MUTED}`}>
            {tx({ vi: 'Nguồn: ', en: 'Source: ', zh: '来源：' })}
            <SourceLinks sources={[CALENDAR_SOURCE]} />.
          </p>
        </div>
      </Section>

      <Section id="chon-cay" title={tx({ vi: 'Chọn cây thứ hai thế nào?', en: 'How to choose the second crop', zh: '如何选择第二种作物？' })}>
        <ul className={`${CARD} divide-y divide-forest-100 dark:divide-white/10`}>
          {SECOND_CROP_TIPS.map((r) => (
            <li key={r.title.en} className="grid gap-1 px-4 py-4 sm:px-6 md:grid-cols-[16rem_1fr] md:gap-6">
              <h3 className={`text-base font-bold ${INK}`}>{L(r.title)}</h3>
              <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">{L(r.text)}</p>
            </li>
          ))}
        </ul>
        <p className={`text-sm ${MUTED}`}>{tx({ vi: 'Các gợi ý này do ban biên tập tổng hợp.', en: 'These tips are compiled by our editors.', zh: '以上建议由编辑部整理。' })}</p>
      </Section>
    </MarketPage>
  );
};
