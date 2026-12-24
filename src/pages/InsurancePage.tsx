import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRESETS } from '../data/breakEvenContent.ts';
import { SIM_PATHS } from '../data/simulationMenu.ts';
import { ASK_BEFORE_BUYING, CONTRACT_TYPES, INSURANCE_FAQS, INSURANCE_PRESETS, INSURANCE_SEO, SUPPORT_LEVELS, SUPPORT_SOURCES, type InsurancePreset } from '../data/insuranceContent.ts';
import { averageSummary, breakEven, profitAt, toneOf } from '../engines/simulation/breakEven.ts';
import { SUPPORT_STEPS, netPremium, paidYearsNeeded, payoutOf, tenYearBalance } from '../engines/simulation/insurance.ts';
import { BAD_YEAR_STEPS } from '../engines/simulation/weather.ts';
import { MarketPage, SIM_NAV, num } from '../features/market/shared.tsx';
import { NumberInput } from '../features/market/fields.tsx';
import { useMarketPrices } from '../features/market/useMarketPrices.ts';
import { HeatTable, INK, PctSlider, SourceLinks, money, outcome, signedMillions } from '../features/simulation/shared.tsx';
import { CARD, FOCUS, L, MUTED, Section, Segmented } from '../features/calendar/shared.tsx';
import { insuranceSpec } from '../engines/report/algo/insuranceReport.ts';
import { LABELS as F, fact, pageFacts } from '../features/report/facts.ts';
import { tx } from '../utils/localeUtils.ts';

type CropId = InsurancePreset['id'] | 'own';
const pct = (n: number) => `${n}%`;

export const InsurancePage: React.FC = () => {
  const { data } = useMarketPrices();
  const first = INSURANCE_PRESETS[0];
  const [crop, setCrop] = useState<CropId>(first.id);
  // null: dùng số mẫu cho 1 ha
  const [cost, setCost] = useState<number | null>(null);
  const [kg, setKg] = useState<number | null>(null);
  const [price, setPrice] = useState<number | null>(null);
  const [premium, setPremium] = useState(first.premium);
  const [sum, setSum] = useState(first.sum);
  const [share, setShare] = useState(first.sharePct);
  const [loss, setLoss] = useState(first.lossPct);
  const [support, setSupport] = useState('0');

  const preset = INSURANCE_PRESETS.find((p) => p.id === crop);
  const farm = PRESETS.find((p) => p.id === crop);
  const market = data && farm ? averageSummary(data.days, farm.priceKeys) : null;
  const costNow = cost ?? farm?.cost ?? 0;
  const kgNow = kg ?? farm?.kg ?? 0;
  const priceNow = price ?? Math.round(market?.latest.mid ?? farm?.price ?? 0);
  const net = netPremium(premium, Number(support));
  const payout = payoutOf(sum, share);
  const without = profitAt(costNow, kgNow, priceNow, -loss, 0);
  const years = paidYearsNeeded(net, payout);
  const hasFarm = breakEven(costNow, kgNow, priceNow) !== null;
  const hasQuote = premium > 0 && sum > 0;

  const pick = (id: CropId) => {
    const p = INSURANCE_PRESETS.find((x) => x.id === id);
    setCrop(id);
    setCost(null);
    setKg(null);
    setPrice(null);
    setPremium(p?.premium ?? 0);
    setSum(p?.sum ?? 0);
    setShare(p?.sharePct ?? 50);
    setLoss(p?.lossPct ?? 50);
  };

  const facts = pageFacts([
    fact(F.crop(), farm ? L(farm.name) : F.other()),
    farm && F.perHectare(),
    premium > 0 && fact(tx({ vi: 'Phí bảo hiểm một năm (đồng)', en: 'Yearly premium (VND)', zh: '每年保费（越南盾）' }), num(premium), premium !== preset?.premium),
    sum > 0 && fact(tx({ vi: 'Số tiền bảo hiểm (đồng)', en: 'Sum insured (VND)', zh: '保额（越南盾）' }), num(sum), sum !== preset?.sum),
    !hasQuote && tx({ vi: 'Chưa có báo giá bảo hiểm', en: 'No insurance quote yet', zh: '尚无保险报价' }),
    fact(tx({ vi: 'Giả định Nhà nước hỗ trợ phí', en: 'Assumed state support for the premium', zh: '假设国家保费补贴' }), pct(Number(support))),
    fact(tx({ vi: 'Giả định sản lượng mất trong năm xấu', en: 'Assumed harvest lost in a bad year', zh: '假设歉收年减产' }), pct(loss)),
    fact(tx({ vi: 'Giả định phần số tiền bảo hiểm được trả', en: 'Assumed share of the sum insured that is paid', zh: '假设赔付占保额比例' }), pct(share)),
    fact(F.cost(), num(costNow), cost !== null),
    fact(F.harvest(), num(kgNow), kg !== null),
    fact(F.price(), num(priceNow), price !== null ? true : market ? undefined : false),
    hasFarm && fact(tx({ vi: 'Vụ mất mùa, không bảo hiểm', en: 'Bad season, not insured', zh: '歉收季，没有保险' }), outcome(without)),
    hasFarm && hasQuote && fact(tx({ vi: 'Vụ mất mùa, có bảo hiểm', en: 'Bad season, insured', zh: '歉收季，有保险' }), outcome(without - net + payout)),
    hasQuote && fact(tx({ vi: 'Phí tự trả mỗi năm', en: 'Premium paid each year after support', zh: '每年自付保费' }), money(net)),
    hasQuote && fact(tx({ vi: 'Nhận được trong năm xấu', en: 'Paid out in a bad year', zh: '歉收年获赔' }), money(payout)),
    hasQuote && fact(tx({ vi: 'Số năm được trả tiền trong 10 năm để đủ bù phí', en: 'Paid years in ten needed to cover the premiums', zh: '十年中抵回保费所需获赔年数' }), years === null ? tx({ vi: 'không đủ dù năm nào cũng được trả', en: 'not covered even if paid every year', zh: '年年获赔也不够' }) : String(years)),
    ...SUPPORT_LEVELS.map((r) => fact(tx({ vi: 'Mức hỗ trợ phí tối đa theo Nghị định 346/2026/NĐ-CP, tỉnh quyết định mức thật', en: 'Maximum premium support under Decree 346/2026/ND-CP, provinces set the actual level', zh: '第346/2026/ND-CP号议定的保费补贴上限，实际比例由各省决定' }), `${L(r.who)}, ${r.pct}%`)),
    ...CONTRACT_TYPES.map((c) => fact(L(c.name), `${L(c.how)} ${L(c.watch)}`)),
    preset && fact(F.about(), L(preset.note)),
  ]);

  const algorithm = insuranceSpec({
    cropId: crop,
    cropName: farm ? L(farm.name) : tx({ vi: 'Cây khác', en: 'Other crop', zh: '其他作物' }),
    cost: costNow,
    kg: kgNow,
    price: priceNow,
    loss,
    premium,
    sum,
    sharePct: share,
    supportPct: Number(support),
    sources: (preset?.sources ?? []).map((x) => ({ name: L(x.name), url: x.url })),
    inputs: [
      { label: tx({ vi: 'Phí bảo hiểm một năm (đồng)', en: 'Yearly premium (VND)', zh: '每年保费（越南盾）' }), value: num(premium), edited: premium !== preset?.premium },
      { label: tx({ vi: 'Số tiền bảo hiểm (đồng)', en: 'Sum insured (VND)', zh: '保额（越南盾）' }), value: num(sum), edited: sum !== preset?.sum },
      { label: tx({ vi: 'Nhà nước hỗ trợ phí', en: 'State support for the premium', zh: '国家保费补贴' }), value: pct(Number(support)), edited: support !== '0' },
      { label: tx({ vi: 'Sản lượng mất trong năm xấu', en: 'Harvest lost in a poor year', zh: '歉收年减产' }), value: pct(loss), edited: loss !== preset?.lossPct },
      { label: tx({ vi: 'Phần số tiền bảo hiểm được trả', en: 'Share of the sum insured that is paid', zh: '赔付占保额比例' }), value: pct(share), edited: share !== preset?.sharePct },
      { label: F.cost(), value: num(costNow), edited: cost !== null },
      { label: F.harvest(), value: num(kgNow), edited: kg !== null },
      { label: F.price(), value: num(priceNow), edited: price !== null ? true : market ? undefined : false },
    ],
  });

  return (
    <MarketPage
      nav={SIM_NAV}
      page="insurance"
      seo={INSURANCE_SEO}
      title={tx({ vi: 'Bảo hiểm nông nghiệp', en: 'Crop insurance', zh: '农业保险' })}
      intro={tx({
        vi: 'Đóng phí mỗi năm thì khi mất mùa nhận lại bao nhiêu, và có đáng mua không?',
        en: 'If you pay a premium every year, what comes back when the crop fails, and is it worth it?',
        zh: '每年交保费，歉收时能拿回多少，值不值得买？',
      })}
      faqs={INSURANCE_FAQS}
      facts={facts}
      algorithm={algorithm}
    >
      <Section id="tinh-thu" title={tx({ vi: 'Năm mất mùa, có bảo hiểm thì khác gì?', en: 'What does insurance change in a bad year?', zh: '歉收年有保险会有什么不同？' })}>
        <Segmented<CropId>
          label={tx({ vi: 'Cây trồng', en: 'Crop', zh: '作物' })}
          options={[
            ...INSURANCE_PRESETS.map((p) => ({ value: p.id as CropId, label: L(PRESETS.find((x) => x.id === p.id)!.name) })),
            { value: 'own', label: tx({ vi: 'Cây khác', en: 'Other crop', zh: '其他作物' }) },
          ]}
          value={crop}
          onChange={pick}
        />
        <div className={`${CARD} grid gap-6 p-5 sm:p-7 lg:grid-cols-2 lg:gap-10`}>
          <div className="space-y-6">
            <div className="grid items-end gap-4 sm:grid-cols-2">
              <NumberInput digits={10} value={premium} onChange={setPremium} label={tx({ vi: 'Phí bảo hiểm một năm (đồng)', en: 'Yearly premium (VND)', zh: '每年保费（越南盾）' })} />
              <NumberInput digits={11} value={sum} onChange={setSum} label={tx({ vi: 'Số tiền bảo hiểm (đồng)', en: 'Sum insured (VND)', zh: '保额（越南盾）' })} />
            </div>
            <div className="space-y-2">
              <p className={`text-sm font-bold ${INK}`}>{tx({ vi: 'Nhà nước hỗ trợ phí', en: 'State support for the premium', zh: '国家保费补贴' })}</p>
              <Segmented<string>
                label={tx({ vi: 'Nhà nước hỗ trợ phí', en: 'State support for the premium', zh: '国家保费补贴' })}
                options={SUPPORT_STEPS.map((s) => ({ value: String(s), label: s ? pct(s) : tx({ vi: 'Không', en: 'None', zh: '无' }) }))}
                value={support}
                onChange={setSupport}
              />
            </div>
            <PctSlider min={0} max={100} value={loss} onChange={setLoss} format={pct} label={tx({ vi: 'Sản lượng mất trong năm xấu', en: 'Harvest lost in a bad year', zh: '歉收年减产' })} />
            <PctSlider min={0} max={100} value={share} onChange={setShare} format={pct} label={tx({ vi: 'Bảo hiểm trả mấy phần số tiền bảo hiểm', en: 'Share of the sum insured that is paid', zh: '实际赔付占保额的比例' })} />
            <details className="group">
              <summary className={`flex min-h-[44px] cursor-pointer items-center text-base font-bold underline underline-offset-4 ${INK} ${FOCUS}`}>{tx({ vi: 'Sửa chi phí, sản lượng, giá bán', en: 'Edit cost, harvest and price', zh: '修改成本、产量和售价' })}</summary>
              <div className="mt-3 space-y-4">
                <div className="grid items-end gap-4 sm:grid-cols-2">
                  <NumberInput digits={9} value={kgNow} onChange={setKg} label={tx({ vi: 'Sản lượng năm thường (kg)', en: 'Normal harvest (kg)', zh: '正常年份产量（公斤）' })} />
                  <NumberInput value={priceNow} onChange={setPrice} label={tx({ vi: 'Giá bán (đồng/kg)', en: 'Price (VND/kg)', zh: '售价（越南盾/公斤）' })} />
                </div>
                <NumberInput digits={12} value={costNow} onChange={setCost} label={tx({ vi: 'Tổng chi phí cả vụ (đồng)', en: 'Total cost for the season (VND)', zh: '本季总成本（越南盾）' })} />
              </div>
            </details>
            <p className={`text-sm ${MUTED}`}>{tx({ vi: 'Tất cả các số phải tính cho cùng một diện tích. Số mẫu tính cho 1 ha.', en: 'All figures must cover the same area. Samples are for 1 hectare.', zh: '所有数字须对应同一面积。参考数据按1公顷计算。' })}</p>
          </div>

          <div aria-live="polite" className="flex flex-col justify-center rounded-2xl bg-forest-50 p-5 dark:bg-white/5 sm:p-8">
            {hasQuote ? (
              <div className="space-y-6">
                {hasFarm && (
                  <div>
                    <p className={`text-base ${MUTED}`}>{tx({ vi: 'Vụ mất mùa, có bảo hiểm', en: 'Bad season, insured', zh: '歉收季，有保险' })}</p>
                    <p className={`text-3xl font-bold tabular-nums sm:text-4xl ${INK}`}>{outcome(without - net + payout)}</p>
                    <p className={`mt-1 text-base ${MUTED}`}>{tx({ vi: `Không có bảo hiểm: ${outcome(without).toLowerCase()}`, en: `Not insured: ${outcome(without)}`, zh: `没有保险：${outcome(without)}` })}</p>
                  </div>
                )}
                <dl className="space-y-2 text-base">
                  {[
                    { k: tx({ vi: 'Phí bạn tự trả mỗi năm', en: 'Premium you pay each year', zh: '您每年自付保费' }), v: money(net) },
                    { k: tx({ vi: 'Nhận được trong năm xấu', en: 'Paid to you in a bad year', zh: '歉收年获赔' }), v: money(payout) },
                  ].map((r) => (
                    <div key={r.k} className="flex items-baseline justify-between gap-4">
                      <dt className={MUTED}>{r.k}</dt>
                      <dd className={`text-right font-bold tabular-nums ${INK}`}>{r.v}</dd>
                    </div>
                  ))}
                </dl>
                <p className={`text-xl font-bold ${INK}`}>
                  {years === null
                    ? tx({ vi: 'Năm nào cũng được trả tiền vẫn chưa đủ bù phí', en: 'Even a payout every year would not cover the premium', zh: '即使年年获赔也不够抵保费' })
                    : tx({ vi: `Trong 10 năm, được trả tiền ${years} năm là đủ bù phí`, en: `Over ten years, ${years === 1 ? 'one paid year covers' : `${years} paid years cover`} the premiums`, zh: `十年中有${years}年获赔即可抵回保费` })}
                </p>
              </div>
            ) : (
              <p className={`text-base ${MUTED}`}>{tx({ vi: 'Nhập phí và số tiền bảo hiểm mà công ty báo để bắt đầu.', en: 'Enter the premium and sum insured you were quoted to start.', zh: '输入保险公司报出的保费和保额即可开始。' })}</p>
            )}
          </div>
        </div>
        <div className={`max-w-3xl space-y-2 text-sm leading-relaxed ${MUTED}`}>
          {preset && (
            <p>
              <strong className={INK}>{tx({ vi: 'Số mẫu lấy từ đâu? ', en: 'Where do the samples come from? ', zh: '参考数据从何而来？' })}</strong>
              {L(preset.note)}
              {preset.sources.length > 0 && (
                <>
                  {tx({ vi: ' Nguồn: ', en: ' Source: ', zh: '来源：' })}
                  <SourceLinks sources={preset.sources} />.
                </>
              )}
            </p>
          )}
          <p>
            {tx({ vi: 'Đây là phép thử, không phải báo giá hay lời khuyên mua. Chi phí và sản lượng mẫu xem ở trang ', en: 'This is a test, not a quote or advice to buy. Sources for the sample cost and harvest are on the ', zh: '这是测试，不是报价或购买建议。参考成本和产量见' })}
            <Link to={SIM_PATHS.breakeven} className={`underline underline-offset-2 ${FOCUS}`}>
              {tx({ vi: 'Chi phí và hòa vốn', en: 'break-even page', zh: '成本与保本页面' })}
            </Link>
            .
          </p>
        </div>
      </Section>

      {hasQuote && (
        <Section
          id="muoi-nam"
          title={tx({ vi: 'Sau 10 năm, được hay mất?', en: 'Ahead or behind after ten years?', zh: '十年后是赚是亏？' })}
          intro={tx({
            vi: 'Lấy tiền bồi thường trừ tiền phí đã đóng. Hỗ trợ phí càng cao thì càng ít năm xấu đã đủ bù.',
            en: 'Payouts minus premiums paid. The more support you get, the fewer bad years it takes to break even.',
            zh: '赔款减去已交保费。补贴越高，回本所需的歉收年就越少。',
          })}
        >
          <HeatTable
            caption={tx({ vi: 'Tiền được (+) hoặc mất (-) sau 10 năm, triệu đồng. Hàng là số năm được bồi thường, cột là mức hỗ trợ phí.', en: 'Gain (+) or cost (-) after ten years, million VND. Rows are years with a payout, columns are premium support.', zh: '十年后净得（+）或净付（-），单位百万越南盾。行为获赔年数，列为保费补贴比例。' })}
            corner={tx({ vi: 'Năm trả \\ Hỗ trợ', en: 'Paid years \\ Support', zh: '获赔年 \\ 补贴' })}
            cols={SUPPORT_STEPS.map((s) => ({ key: s, label: pct(s) }))}
            rows={[0, ...BAD_YEAR_STEPS].map((y) => ({ key: y, label: tx({ vi: `${y} năm`, en: y === 1 ? '1 year' : `${y} years`, zh: `${y}年` }) }))}
            cell={(y, s) => {
              const b = tenYearBalance(netPremium(premium, s), payout, y);
              return { text: signedMillions(b), tone: toneOf(b, premium * 10), current: String(s) === support };
            }}
          />
        </Section>
      )}

      <Section id="kieu-hop-dong" title={tx({ vi: 'Hai kiểu hợp đồng, khác nhau ở chỗ trả tiền', en: 'Two kinds of contract that pay differently', zh: '两类合同，赔付方式不同' })}>
        <div className="grid gap-4 md:grid-cols-2">
          {CONTRACT_TYPES.map((c) => (
            <article key={c.name.en} className={`${CARD} space-y-3 p-5 text-base leading-relaxed text-gray-700 dark:text-gray-300 sm:p-6`}>
              <h3 className={`text-lg font-bold ${INK}`}>{L(c.name)}</h3>
              <p>{L(c.how)}</p>
              <p className={INK}>
                <strong>{tx({ vi: 'Lưu ý: ', en: 'Watch out: ', zh: '注意：' })}</strong>
                {L(c.watch)}
              </p>
              <p className={`text-sm ${MUTED}`}>
                {L(c.example)} <SourceLinks sources={[c.source]} />.
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="ho-tro"
        title={tx({ vi: 'Nhà nước hỗ trợ bao nhiêu phí?', en: 'How much of the premium does the state cover?', zh: '国家补贴多少保费？' })}
        intro={tx({
          vi: 'Từ 20/10/2026, mức hỗ trợ tối đa được nâng lên. Đây là mức trần: tỉnh quyết định cây nào, vùng nào và hỗ trợ bao nhiêu.',
          en: 'Maximum support rose on 20 October 2026. These are ceilings: each province decides which crops, which areas and how much.',
          zh: '自2026年10月20日起补贴上限提高。以下为上限：具体作物、地区和比例由各省决定。',
        })}
      >
        <ul className={`${CARD} divide-y divide-forest-100 dark:divide-white/10`}>
          {SUPPORT_LEVELS.map((r) => (
            <li key={r.pct} className="flex items-baseline justify-between gap-4 px-4 py-4 sm:px-6">
              <span className={`text-base ${INK}`}>{L(r.who)}</span>
              <span className={`whitespace-nowrap text-xl font-bold tabular-nums ${INK}`}>{tx({ vi: `tối đa ${r.pct}%`, en: `up to ${r.pct}%`, zh: `最高${r.pct}%` })}</span>
            </li>
          ))}
        </ul>
        <p className={`text-sm ${MUTED}`}>
          {tx({ vi: 'Theo Nghị định 346/2026/NĐ-CP. Nguồn: ', en: 'Under Decree 346/2026/ND-CP. Source: ', zh: '依据第346/2026/ND-CP号议定。来源：' })}
          <SourceLinks sources={SUPPORT_SOURCES} />.
        </p>
      </Section>

      <Section id="nen-hoi" title={tx({ vi: 'Trước khi ký, nên hỏi 6 điều', en: 'Six things to ask before signing', zh: '签约前要问的六件事' })}>
        <ol className={`${CARD} list-decimal space-y-3 py-5 pl-10 pr-5 text-base leading-relaxed sm:py-6 sm:pl-12 ${INK}`}>
          {ASK_BEFORE_BUYING.map((q) => (
            <li key={q.en}>{L(q)}</li>
          ))}
        </ol>
      </Section>
    </MarketPage>
  );
};
