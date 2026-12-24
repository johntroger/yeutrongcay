import React, { useCallback, useEffect, useState } from 'react';
import {
  FERTILIZER_FAQS,
  FERTILIZER_OUTLOOK,
  FERTILIZER_OUTLOOK_SOURCE,
  FERTILIZER_REFS,
  FERTILIZER_REF_DATE,
  FERTILIZER_REF_SOURCE,
  FERTILIZER_SEO,
  WORLD_FERTILIZERS,
  WORLD_SOURCE,
} from '../data/marketInputs.ts';
import { TOO_LOW_PCT, blendCost, compareQuote, worldPoints, type DealerVerdict } from '../engines/market/worldEngine.ts';
import { daysApart } from '../engines/market/priceEngine.ts';
import { fertilizerSpec, type FertilizerInput } from '../engines/report/algo/fertilizerReport.ts';
import { WorldPrices, month } from '../features/market/WorldPrices.tsx';
import { ExtLink, LoadState, MarketPage, day, num, range } from '../features/market/shared.tsx';
import { INPUT, LABEL, NumberInput } from '../features/market/fields.tsx';
import { useWorldPrices } from '../features/market/useMarketPrices.ts';
import { CARD, L, MUTED, Section, Segmented, toInputDate } from '../features/calendar/shared.tsx';
import type { L10n } from '../data/cropCalendar.ts';
import { fact, pageFacts } from '../features/report/facts.ts';
import { tx } from '../utils/localeUtils.ts';

const dong = () => tx({ vi: 'đồng', en: 'VND', zh: '越南盾' });
const mid = (id: string): number => {
  const r = FERTILIZER_REFS.find((x) => x.id === id) ?? FERTILIZER_REFS[0];
  return (r.lo + r.hi) / 2;
};
const PER_KG = { urea: mid('urea') / 50, dap: mid('dap') / 50, kcl: mid('kali') / 50 };

/** Phân đơn nào quyết định giá, và góp bao nhiêu phần. NPK tính theo giá trị đạm, lân, kali trong bao */
const mixOf = (id: string): { key: string; weight: number }[] => {
  if (!id.startsWith('npk-')) return [{ key: id === 'kali' ? 'kcl' : id, weight: 1 }];
  const b = blendCost(id.slice(4).split('-').map(Number) as [number, number, number], 50, PER_KG);
  return (['urea', 'dap', 'kcl'] as const).map((key) => ({ key, weight: (b[key] * PER_KG[key]) / b.cost }));
};
/** Dự báo của Ngân hàng Thế giới có riêng cho urê và DAP, loại khác dùng mức chung */
const outlookOf = (id: string): FertilizerInput['outlook'] => {
  const o = FERTILIZER_OUTLOOK[id === 'urea' ? 0 : id === 'dap' ? 1 : 2];
  return { name: L(o.name), pct: o.y2027, year: 2027 };
};

const VERDICT: Record<DealerVerdict, { label: L10n; note: L10n }> = {
  high: {
    label: { vi: 'Cao hơn mức tham khảo', en: 'Above the reference price', zh: '高于参考价' },
    note: {
      vi: 'Hỏi thêm một hai đại lý khác, và hỏi rõ giá đã gồm tiền chở hoặc mua thiếu chưa. Mua chịu tới cuối vụ thường bị cộng thêm.',
      en: 'Ask one or two other dealers, and check whether delivery or credit is included. Buying on credit until harvest usually costs more.',
      zh: '再问一两家经销商，并确认报价是否含运费或赊账费用。赊到收获后付款通常更贵。',
    },
  },
  normal: {
    label: { vi: 'Nằm trong khoảng tham khảo', en: 'Within the reference range', zh: '在参考价范围内' },
    note: { vi: 'Giá này bình thường so với các cửa hàng ở miền Tây. Vùng xa cảng hoặc nhà máy có thể cao hơn do tiền chở.', en: 'This is normal compared with shops in the Mekong Delta. Areas far from ports or factories may pay more for transport.', zh: '与湄公河三角洲的商店相比属正常。远离港口或工厂的地区可能因运费而更高。' },
  },
  low: {
    label: { vi: 'Thấp hơn mức tham khảo', en: 'Below the reference price', zh: '低于参考价' },
    note: {
      vi: 'Có thể là giá tốt. Vẫn nên kiểm tra khối lượng bao, hạn dùng và nhãn trước khi mua nhiều.',
      en: 'This may be a good price. Still check the bag weight, expiry date and label before buying in quantity.',
      zh: '可能是好价格。大量购买前仍应核对袋重、有效期和标签。',
    },
  },
  'too-low': {
    label: { vi: 'Rẻ bất thường, cần kiểm tra kỹ', en: 'Unusually cheap, check carefully', zh: '异常便宜，请仔细核查' },
    note: {
      vi: 'Xem lại khối lượng bao và đúng loại phân chưa. Nếu đúng hết mà vẫn rẻ vậy, coi chừng hàng kém chất lượng: đòi hóa đơn, xem nhãn và nơi sản xuất.',
      en: 'Make sure the bag weight and product are right. If they are and it is still this cheap, it may be substandard: ask for an invoice and check the label and maker.',
      zh: '请确认袋重和产品类型无误。若无误仍如此便宜，需当心劣质产品：索取发票，并核对标签和生产商。',
    },
  },
};


const BagInput: React.FC<{ value: string; onChange: (v: string) => void }> = ({ value, onChange }) => (
  <label className={LABEL}>
    {tx({ vi: 'Khối lượng bao (kg)', en: 'Bag weight (kg)', zh: '每袋重量（公斤）' })}
    <input type="number" inputMode="decimal" min={1} max={1000} value={value} onChange={(e) => onChange(e.target.value)} className={INPUT} />
  </label>
);

const pctText = (n: number) => `${n > 0 ? '+' : n < 0 ? '-' : ''}${Math.abs(Math.round(n))}%`;
const Hint: React.FC<{ children: React.ReactNode }> = ({ children }) => <p className={`text-base ${MUTED}`}>{children}</p>;

type Quote = { id: string; per50: number } | null;
type OnCheck = (line: string, quote: Quote) => void;
const quoteText = (quote: number, bag: string) => tx({ vi: `${num(quote)} đồng/bao ${bag} kg`, en: `${num(quote)} VND per ${bag} kg bag`, zh: `${num(quote)}越南盾/${bag}公斤袋` });

const SingleCheck: React.FC<{ onCheck: OnCheck }> = ({ onCheck }) => {
  const [id, setId] = useState<string>(FERTILIZER_REFS[0].id);
  const [quote, setQuote] = useState(0);
  const [bag, setBag] = useState('50');
  const ref = FERTILIZER_REFS.find((r) => r.id === id) ?? FERTILIZER_REFS[0];
  const kg = Number(bag);
  const ok = quote >= 1000 && kg >= 1 && kg <= 1000;
  const res = ok ? compareQuote(quote, kg, ref) : null;
  const line = res ? `${fact(tx({ vi: `Giá đại lý báo cho ${L(ref.name)}`, en: `Dealer quote for ${L(ref.name)}`, zh: `${L(ref.name)}的经销商报价` }), quoteText(quote, bag), true)}. ${L(VERDICT[res.verdict].label)} (${pctText(res.pct)})` : '';
  const per50 = ok ? (quote / kg) * 50 : 0;
  useEffect(() => onCheck(line, per50 ? { id, per50 } : null), [line, id, per50, onCheck]);
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <label className={`${LABEL} sm:col-span-2 lg:col-span-1`}>
          {tx({ vi: 'Loại phân', en: 'Fertilizer', zh: '化肥种类' })}
          <select value={id} onChange={(e) => setId(e.target.value)} className={INPUT}>
            {FERTILIZER_REFS.map((r) => (
              <option key={r.id} value={r.id}>
                {L(r.name)}
              </option>
            ))}
          </select>
        </label>
        <NumberInput placeholder={num(700_000)} value={quote} onChange={setQuote} label={tx({ vi: 'Giá đại lý báo (đồng/bao)', en: 'Dealer quote (VND per bag)', zh: '经销商报价（越南盾/袋）' })} />
        <BagInput value={bag} onChange={setBag} />
      </div>
      <div aria-live="polite" className="flex flex-col justify-center rounded-2xl bg-forest-50 p-5 dark:bg-white/5 sm:p-7">
        {res ? (
          <div className="space-y-4">
            <p className="text-2xl font-bold text-forest-950 dark:text-cream-50">{L(VERDICT[res.verdict].label)}</p>
            {res.diff !== 0 && (
              <p className="text-4xl font-bold tabular-nums text-forest-950 dark:text-cream-50">
                {pctText(res.pct)}
                <span className={`mt-1 block text-base font-normal ${MUTED}`}>
                  {res.diff > 0
                    ? tx({ vi: `cao hơn mức cao nhất ${num(res.diff)} đồng mỗi bao ${bag} kg`, en: `${num(res.diff)} VND above the top of the range per ${bag} kg bag`, zh: `每袋${bag}公斤比最高价高${num(res.diff)}越南盾` })
                    : tx({ vi: `thấp hơn mức thấp nhất ${num(-res.diff)} đồng mỗi bao ${bag} kg`, en: `${num(-res.diff)} VND below the bottom of the range per ${bag} kg bag`, zh: `每袋${bag}公斤比最低价低${num(-res.diff)}越南盾` })}
                </span>
              </p>
            )}
            <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">{L(VERDICT[res.verdict].note)}</p>
            <p className={`text-sm ${MUTED}`}>
              {tx({
                vi: `Khoảng tham khảo ngày ${day(FERTILIZER_REF_DATE, true)}: ${range(ref)} đồng/bao 50 kg. Rẻ hơn mức thấp nhất từ ${TOO_LOW_PCT}% thì trang coi là bất thường, ngưỡng này do ban biên tập đặt.`,
                en: `Reference range on ${day(FERTILIZER_REF_DATE, true)}: ${range(ref)} VND per 50 kg bag. We flag anything ${TOO_LOW_PCT}% or more below the bottom of the range as unusual; that limit is our own editorial choice.`,
                zh: `${day(FERTILIZER_REF_DATE, true)}参考范围：${range(ref)}越南盾/50公斤袋。比最低价低${TOO_LOW_PCT}%以上视为异常，该界限由编辑部设定。`,
              })}
            </p>
          </div>
        ) : (
          <Hint>{tx({ vi: 'Nhập giá đại lý báo để biết đang cao hay thấp so với mức tham khảo.', en: 'Enter the quoted price to see whether it is above or below the reference.', zh: '输入经销商报价，即可看出高于还是低于参考价。' })}</Hint>
        )}
      </div>
    </>
  );
};

const FORMULAS = ['16-16-8', '20-20-15', '15-15-15'] as const;

const NpkCheck: React.FC<{ onCheck: OnCheck }> = ({ onCheck }) => {
  const [formula, setFormula] = useState<string>(FORMULAS[0]);
  const [own, setOwn] = useState(['', '', '']);
  const [quote, setQuote] = useState(0);
  const [bag, setBag] = useState('50');
  const npk = (formula === 'own' ? own : formula.split('-')).map(Number) as [number, number, number];
  const kg = Number(bag);
  const sum = npk[0] + npk[1] + npk[2];
  const ok = npk.every((n) => n >= 0 && n <= 60) && sum > 0 && sum <= 70 && kg >= 1 && kg <= 1000;
  const b = ok ? blendCost(npk, kg, PER_KG) : null;
  const gap = b && quote >= 1000 ? quote - b.cost : null;
  const line =
    b && gap !== null
      ? `${fact(tx({ vi: `Giá đại lý báo cho NPK ${npk.join('-')}`, en: `Dealer quote for NPK ${npk.join('-')}`, zh: `NPK ${npk.join('-')}的经销商报价` }), quoteText(quote, bag), true)}. ${fact(tx({ vi: 'Giá trị đạm, lân, kali trong bao', en: 'Value of the N, P and K in the bag', zh: '袋中氮磷钾的价值' }), quoteText(b.cost, bag))}`
      : '';
  // Chỉ công thức có giá tham khảo mới đưa sang báo cáo
  const refId = FERTILIZER_REFS.find((r) => r.id === `npk-${formula}`)?.id ?? '';
  const per50 = ok && refId && quote >= 1000 ? (quote / kg) * 50 : 0;
  useEffect(() => onCheck(line, per50 ? { id: refId, per50 } : null), [line, refId, per50, onCheck]);
  const kgText = (n: number) => n.toLocaleString(tx({ vi: 'vi-VN', en: 'en-US', zh: 'en-US' }), { maximumFractionDigits: 1 });
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <label className={`${LABEL} sm:col-span-2 lg:col-span-1`}>
          {tx({ vi: 'Công thức trên bao (đạm-lân-kali)', en: 'Formula on the bag (N-P-K)', zh: '包装上的配方（氮-磷-钾）' })}
          <select value={formula} onChange={(e) => setFormula(e.target.value)} className={INPUT}>
            {FORMULAS.map((f) => (
              <option key={f}>{f}</option>
            ))}
            <option value="own">{tx({ vi: 'Công thức khác', en: 'Another formula', zh: '其他配方' })}</option>
          </select>
        </label>
        {formula === 'own' && (
          <div className="grid grid-cols-3 gap-3 sm:col-span-2 lg:col-span-1">
            {[tx({ vi: 'Đạm %', en: 'N %', zh: '氮 %' }), tx({ vi: 'Lân %', en: 'P %', zh: '磷 %' }), tx({ vi: 'Kali %', en: 'K %', zh: '钾 %' })].map((label, i) => (
              <label key={label} className={LABEL}>
                {label}
                <input type="number" inputMode="numeric" min={0} max={60} value={own[i]} onChange={(e) => setOwn(own.map((v, j) => (j === i ? e.target.value : v)))} className={INPUT} />
              </label>
            ))}
          </div>
        )}
        <NumberInput placeholder={num(700_000)} value={quote} onChange={setQuote} label={tx({ vi: 'Giá đại lý báo (đồng/bao)', en: 'Dealer quote (VND per bag)', zh: '经销商报价（越南盾/袋）' })} />
        <BagInput value={bag} onChange={setBag} />
      </div>
      <div aria-live="polite" className="flex flex-col justify-center rounded-2xl bg-forest-50 p-5 dark:bg-white/5 sm:p-7">
        {b ? (
          <div className="space-y-4">
            <p className="text-base text-gray-700 dark:text-gray-300">
              {tx({ vi: `Đạm, lân, kali trong bao ${kg} kg đáng giá khoảng`, en: `The N, P and K in a ${kg} kg bag are worth about`, zh: `一袋${kg}公斤中的氮磷钾约值` })}
              <strong className="mt-1 block text-4xl tabular-nums text-forest-950 dark:text-cream-50">
                {num(Math.round(b.cost / 1000) * 1000)} <span className={`text-base font-normal ${MUTED}`}>{dong()}</span>
              </strong>
            </p>
            {gap !== null && (
              <p className="text-lg font-bold text-forest-950 dark:text-cream-50">
                {gap >= 0
                  ? tx({ vi: `Giá báo cao hơn ${num(Math.round(gap / 1000) * 1000)} đồng (${pctText((gap / b.cost) * 100)}).`, en: `The quote is ${num(Math.round(gap / 1000) * 1000)} VND higher (${pctText((gap / b.cost) * 100)}).`, zh: `报价高出${num(Math.round(gap / 1000) * 1000)}越南盾（${pctText((gap / b.cost) * 100)}）。` })
                  : tx({ vi: `Giá báo thấp hơn ${num(Math.round(-gap / 1000) * 1000)} đồng (${pctText((gap / b.cost) * 100)}).`, en: `The quote is ${num(Math.round(-gap / 1000) * 1000)} VND lower (${pctText((gap / b.cost) * 100)}).`, zh: `报价低${num(Math.round(-gap / 1000) * 1000)}越南盾（${pctText((gap / b.cost) * 100)}）。` })}
              </p>
            )}
            <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
              {gap !== null && gap / b.cost <= -TOO_LOW_PCT / 100
                ? L(VERDICT['too-low'].note)
                : tx({
                    vi: 'NPK thường đắt hơn mức này, vì còn tiền phối trộn, trung vi lượng, vận chuyển và thương hiệu. Khi so hai loại NPK, loại chênh ít hơn là loại cho nhiều dinh dưỡng hơn trên mỗi đồng.',
                    en: 'NPK usually costs more than this because of blending, micronutrients, transport and brand. When comparing two NPK products, the smaller gap gives more nutrients for the money.',
                    zh: 'NPK通常高于此值，因为还包括混配、中微量元素、运输和品牌成本。比较两种NPK时，差额较小的一种每分钱买到的养分更多。',
                  })}
            </p>
            <p className={`text-sm ${MUTED}`}>
              {tx({
                vi: `Tương đương ${kgText(b.urea)} kg urê, ${kgText(b.dap)} kg DAP và ${kgText(b.kcl)} kg kali, tính theo giá giữa khoảng tham khảo ngày ${day(FERTILIZER_REF_DATE, true)}. Hàm lượng dùng để tính: urê 46% đạm, DAP 18% đạm và 46% lân, kali 60%.`,
                en: `Equal to ${kgText(b.urea)} kg of urea, ${kgText(b.dap)} kg of DAP and ${kgText(b.kcl)} kg of potash at the middle of the ${day(FERTILIZER_REF_DATE, true)} reference ranges. Contents used: urea 46% N, DAP 18% N and 46% P2O5, potash 60% K2O.`,
                zh: `相当于${kgText(b.urea)}公斤尿素、${kgText(b.dap)}公斤磷酸二铵和${kgText(b.kcl)}公斤钾肥，按${day(FERTILIZER_REF_DATE, true)}参考范围的中间价计算。所用含量：尿素含氮46%，磷酸二铵含氮18%、五氧化二磷46%，钾肥含氧化钾60%。`,
              })}
            </p>
          </div>
        ) : (
          <Hint>{tx({ vi: 'Nhập ba con số đạm, lân, kali in trên bao, ví dụ 13-13-13.', en: 'Enter the three N, P and K numbers printed on the bag, for example 13-13-13.', zh: '输入包装上印的氮、磷、钾三个数字，例如13-13-13。' })}</Hint>
        )}
      </div>
    </>
  );
};

export const MarketFertilizerPage: React.FC = () => {
  const { data, failed, retry } = useWorldPrices();
  const [kind, setKind] = useState<'single' | 'npk'>('single');
  const [check, setCheck] = useState('');
  const [quote, setQuote] = useState<Quote>(null);
  const [reportId, setReportId] = useState<string>(FERTILIZER_REFS[0].id);
  // Nhập giá ở trên thì báo cáo chuyển theo loại phân đó
  const onCheck = useCallback<OnCheck>((line, q) => {
    setCheck(line);
    setQuote(q);
    if (q) setReportId(q.id);
  }, []);
  const ref = FERTILIZER_REFS.find((r) => r.id === reportId) ?? FERTILIZER_REFS[0];
  const algorithm = data
    ? fertilizerSpec({
        id: ref.id,
        name: L(ref.name),
        ref,
        refDate: day(FERTILIZER_REF_DATE, true),
        quote: quote?.id === ref.id ? quote.per50 : 0,
        mix: mixOf(ref.id).map((m) => ({ name: L((WORLD_FERTILIZERS.find((w) => w.key === m.key) ?? WORLD_FERTILIZERS[0]).name), points: worldPoints(data, m.key), weight: m.weight })),
        outlook: outlookOf(ref.id),
        month,
        picker: {
          label: tx({ vi: 'Loại phân cần mua', en: 'Fertilizer to buy', zh: '要购买的化肥' }),
          value: ref.id,
          options: FERTILIZER_REFS.map((r) => ({ value: r.id as string, label: L(r.name) })),
          onPick: setReportId,
        },
        sources: [FERTILIZER_REF_SOURCE, WORLD_SOURCE, FERTILIZER_OUTLOOK_SOURCE].map((x) => ({ name: L(x.name), url: x.url })),
      })
    : null;
  const age = daysApart(FERTILIZER_REF_DATE, toInputDate(new Date()));
  const sourceLink = <ExtLink href={FERTILIZER_REF_SOURCE.url}>{L(FERTILIZER_REF_SOURCE.name)}</ExtLink>;

  return (
    <MarketPage
      page="fertilizer"
      seo={FERTILIZER_SEO}
      faqs={FERTILIZER_FAQS}
      facts={pageFacts([
        check || tx({ vi: 'Chưa nhập giá đại lý báo', en: 'No dealer quote entered yet', zh: '尚未输入经销商报价' }),
        tx({ vi: 'Bảng giá phân bón trong nước và thế giới. Số liệu nằm ở các nhóm bên dưới.', en: 'Fertilizer prices in Vietnam and worldwide. The figures are in the groups below.', zh: '越南国内与国际化肥价格，数字见下方各部分。' }),
      ])}
      algorithm={algorithm}
      title={tx({ vi: 'Giá phân bón', en: 'Fertilizer prices', zh: '化肥价格' })}
      intro={tx({
        vi: 'Đại lý báo giá có đắt không, và giá phân đang lên hay xuống? So thử trước khi mua cho cả vụ.',
        en: 'Is your dealer\'s quote fair, and are prices going up or down? Check before you buy for the whole season.',
        zh: '经销商的报价贵不贵？化肥价格在涨还是在跌？整季采购前先比一比。',
      })}
    >
      <Section
        id="so-gia"
        title={tx({ vi: 'Giá đại lý báo có đắt không?', en: 'Is the quoted price fair?', zh: '经销商报价贵吗？' })}
        aside={
          <Segmented
            label={tx({ vi: 'Cách so', en: 'Method', zh: '比较方式' })}
            value={kind}
            onChange={setKind}
            options={[
              { value: 'single', label: tx({ vi: 'So với giá tham khảo', en: 'Against reference prices', zh: '对比参考价' }) },
              { value: 'npk', label: tx({ vi: 'Giá trị bao NPK', en: 'What NPK is worth', zh: 'NPK价值估算' }) },
            ]}
          />
        }
      >
        <div className={`${CARD} grid gap-6 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-8`}>{kind === 'single' ? <SingleCheck onCheck={onCheck} /> : <NpkCheck onCheck={onCheck} />}</div>
      </Section>

      <Section
        id="trong-nuoc"
        title={tx({ vi: `Giá tham khảo trong nước ngày ${day(FERTILIZER_REF_DATE, true)}`, en: `Reference prices in Vietnam, ${day(FERTILIZER_REF_DATE, true)}`, zh: `越南国内参考价（${day(FERTILIZER_REF_DATE, true)}）` })}
        intro={tx({
          vi: 'Giá bán lẻ khảo sát tại các cửa hàng ở TP Cần Thơ và Đồng bằng sông Cửu Long, không phải giá hôm nay. Vùng khác có thể chênh do tiền chở.',
          en: 'Retail prices surveyed at shops in Can Tho and the Mekong Delta, not today\'s prices. Other regions may differ because of transport.',
          zh: '芹苴市和湄公河三角洲商店的零售价调查，并非今日价格。其他地区可能因运费而有差异。',
        })}
      >
        {age > 45 && (
          <p className="text-base text-terracotta-700 dark:text-orange-300">
            {tx({ vi: `Bảng này đã ${age} ngày tuổi, giá có thể đã khác nhiều.`, en: `This table is ${age} days old, so prices may have changed a lot.`, zh: `此表已有${age}天，价格可能变化较大。` })}
          </p>
        )}
        <div className={`${CARD} overflow-x-auto`}>
          <table className="w-full text-left text-sm sm:text-base">
            <thead className={`border-b border-forest-100 text-sm dark:border-white/10 ${MUTED}`}>
              <tr>
                <th className="px-4 py-3 font-bold sm:px-6">{tx({ vi: 'Loại phân', en: 'Fertilizer', zh: '化肥种类' })}</th>
                <th className="hidden px-3 py-3 font-bold sm:table-cell">{tx({ vi: 'Nhãn hiệu', en: 'Brands', zh: '品牌' })}</th>
                <th className="px-4 py-3 text-right font-bold sm:px-6">{tx({ vi: 'Đồng/bao 50 kg', en: 'VND per 50 kg bag', zh: '越南盾/50公斤袋' })}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest-100 text-forest-950 dark:divide-white/10 dark:text-cream-50">
              {FERTILIZER_REFS.map((r) => (
                <tr key={r.id}>
                  <th scope="row" className="px-4 py-3 font-bold sm:px-6">
                    {L(r.name)}
                    <span className={`block text-sm font-normal sm:hidden ${MUTED}`}>{L(r.brands)}</span>
                  </th>
                  <td className={`hidden px-3 py-3 sm:table-cell ${MUTED}`}>{L(r.brands)}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-right font-bold tabular-nums sm:px-6">{range(r)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={`text-sm ${MUTED}`}>
          {tx({ vi: 'Nguồn: ', en: 'Source: ', zh: '来源：' })}
          {sourceLink}
          .
        </p>
      </Section>

      <div className="space-y-2">
        <h2 className="font-serif text-2xl font-bold text-forest-950 dark:text-cream-50 sm:text-3xl">{tx({ vi: 'Giá phân bón thế giới', en: 'World fertilizer prices', zh: '国际化肥价格' })}</h2>
        <p className={`max-w-3xl text-base leading-relaxed ${MUTED}`}>
          {tx({
            vi: 'Kali gần như phải nhập hoàn toàn và DAP cũng phụ thuộc hàng nhập, nên giá thế giới cho biết trước phần nào giá trong nước.',
            en: 'Vietnam imports almost all of its potash and relies on imports for DAP too, so world prices give an early hint of local ones.',
            zh: '越南的钾肥几乎全部依赖进口，磷酸二铵也依赖进口，因此国际价格可在一定程度上预示国内价格。',
          })}
        </p>
      </div>
      {data ? (
        <WorldPrices data={data} items={WORLD_FERTILIZERS} tableTitle={tx({ vi: 'So sánh bốn loại phân', en: 'The four compared', zh: '四种化肥对比' })} />
      ) : (
        <LoadState failed={failed} retry={retry} />
      )}

      <Section
        id="du-bao"
        title={tx({ vi: 'Năm 2027 giá có thể ra sao?', en: 'What might happen in 2027?', zh: '2027年价格会怎样？' })}
        intro={tx({
          vi: 'Dự báo tháng 10/2026 của Ngân hàng Thế giới về giá trung bình cả năm. Dự báo có thể sai, nhất là khi vận chuyển hoặc nguyên liệu gặp trục trặc.',
          en: 'World Bank forecasts from October 2026 for full-year average prices. Forecasts can be wrong, above all if shipping or raw materials are disrupted.',
          zh: '世界银行2026年10月对全年平均价的预测。预测可能有误，尤其在航运或原料受阻时。',
        })}
      >
        <div className={`${CARD} overflow-x-auto`}>
          <table className="w-full text-left text-sm sm:text-base">
            <thead className={`border-b border-forest-100 text-sm dark:border-white/10 ${MUTED}`}>
              <tr>
                <th className="px-4 py-3 font-bold sm:px-6">{tx({ vi: 'Loại phân', en: 'Fertilizer', zh: '化肥种类' })}</th>
                <th className="px-3 py-3 text-right font-bold">2026</th>
                <th className="px-4 py-3 text-right font-bold sm:px-6">2027</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest-100 text-forest-950 dark:divide-white/10 dark:text-cream-50">
              {FERTILIZER_OUTLOOK.map((o) => (
                <tr key={o.name.en}>
                  <th scope="row" className="px-4 py-3 font-bold sm:px-6">
                    {L(o.name)}
                  </th>
                  <td className="px-3 py-3 text-right font-bold tabular-nums">{pctText(o.y2026)}</td>
                  <td className="px-4 py-3 text-right font-bold tabular-nums sm:px-6">{pctText(o.y2027)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={`text-sm ${MUTED}`}>
          {tx({ vi: 'Thay đổi so với năm liền trước. Nguồn: Ngân hàng Thế giới, dẫn theo ', en: 'Change from the year before. Source: World Bank, as reported by ', zh: '较上一年的变化。来源：世界银行，转引自' })}
          <ExtLink href={FERTILIZER_OUTLOOK_SOURCE.url}>{L(FERTILIZER_OUTLOOK_SOURCE.name)}</ExtLink>.
        </p>
      </Section>
    </MarketPage>
  );
};
