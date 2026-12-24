import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowDown, ArrowUp, Minus } from 'lucide-react';
import { MARKET_CROPS, MARKET_PATHS, NEWS_SOURCES, OVERSUPPLY_CASES, PRICE_SOURCE, BULLETIN_BASE, OVERSUPPLY_SEO, RISK_QUESTIONS } from '../data/marketContent.ts';
import { TREND_PCT, pointsOf, riskLevel, summarize, trendOf, type MarketData, type RiskLevel, type Trend } from '../engines/market/priceEngine.ts';
import { Change, ExtLink, LoadState, MarketHeader, SourceNote, day, perKg, range, useMarketSchemas } from '../features/market/shared.tsx';
import { useMarketPrices } from '../features/market/useMarketPrices.ts';
import { BTN_SECONDARY, CARD, FOCUS, L, MUTED, Section, Segmented } from '../features/calendar/shared.tsx';
import type { L10n } from '../data/cropCalendar.ts';
import { useSEO } from '../utils/useSEO.ts';
import { DeepReport } from '../features/report/DeepReport.tsx';
import { oversupplySpec } from '../engines/report/algo/oversupplyReport.ts';
import { PRESETS } from '../data/breakEvenContent.ts';
import { WORLD_SOURCE } from '../data/marketInputs.ts';
import { fact, pageFacts } from '../features/report/facts.ts';
import { tx } from '../utils/localeUtils.ts';

const TREND: Record<Trend, { icon: typeof Minus; label: L10n; note: L10n }> = {
  falling: {
    icon: ArrowDown,
    label: { vi: 'Đang giảm', en: 'Falling', zh: '下跌' },
    note: {
      vi: 'Nếu sắp thu, hỏi giá nhiều nơi và cân nhắc bán làm nhiều đợt. Nếu định trồng mới, tính lại theo mức giá thấp.',
      en: 'If harvest is near, compare buyers and consider selling in batches. If you plan to plant, redo your numbers at a low price.',
      zh: '如临近收获，请多方询价并考虑分批出售。如打算新种，请按低价重新核算。',
    },
  },
  steady: {
    icon: Minus,
    label: { vi: 'Ít biến động', en: 'Steady', zh: '平稳' },
    note: {
      vi: 'Chưa có dấu hiệu rõ trong khoảng một tháng qua. Xem thêm diện tích trồng mới quanh vùng.',
      en: 'No clear signal over the past month or so. Look at how much is being planted around you.',
      zh: '近一个月没有明显信号。请再关注周边新种面积。',
    },
  },
  rising: {
    icon: ArrowUp,
    label: { vi: 'Đang tăng', en: 'Rising', zh: '上涨' },
    note: {
      vi: 'Có lợi nếu đang có hàng. Nhưng giá tăng cũng là lúc nhiều người cùng trồng mới, dễ thừa hàng vài năm sau.',
      en: 'Good if you have stock to sell. But high prices also draw many new plantings, which can cause a glut a few years later.',
      zh: '有货可卖时是利好。但涨价也会吸引很多人新种，几年后容易过剩。',
    },
  },
};

const RISK: Record<RiskLevel, { label: L10n; note: L10n; bar: string }> = {
  low: {
    label: { vi: 'Rủi ro thấp', en: 'Lower risk', zh: '风险较低' },
    note: { vi: 'Ít dấu hiệu dư cung. Vẫn nên theo dõi giá và giữ một khoản dự phòng.', en: 'Few signs of a glut. Keep watching prices and hold some money in reserve.', zh: '供过于求的迹象较少。仍应关注价格并留有备用资金。' },
    bar: 'bg-herbal-700 dark:bg-herbal-500',
  },
  medium: {
    label: { vi: 'Nên cân nhắc', en: 'Think twice', zh: '需谨慎' },
    note: { vi: 'Có vài điểm yếu. Xử lý các việc bên dưới trước khi xuống giống.', en: 'There are some weak points. Deal with the items below before planting.', zh: '存在一些薄弱环节。请先处理以下事项再种植。' },
    bar: 'bg-amber-500',
  },
  high: {
    label: { vi: 'Rủi ro cao', en: 'High risk', zh: '风险较高' },
    note: { vi: 'Dễ rơi vào cảnh được mùa mất giá. Nên giảm diện tích hoặc hoãn lại cho tới khi có đầu ra chắc hơn.', en: 'You could easily end up with a good harvest and a poor price. Plant less, or wait until your sales are more certain.', zh: '很容易出现丰产却跌价的情况。建议减少面积，或等销路更稳后再种。' },
    bar: 'bg-terracotta-600',
  },
};

const Signals: React.FC<{ data: MarketData }> = ({ data }) => {
  const items = MARKET_CROPS.flatMap((crop) => {
    const sum = summarize(pointsOf(data.days, crop.series[0].key));
    return sum?.month ? [{ crop, sum, month: sum.month, trend: TREND[trendOf(sum)] }] : [];
  });
  return (
    <>
      <div className="grid gap-4 lg:grid-cols-3">
        {items.map(({ crop, sum, month, trend }) => (
          <article key={crop.id} className={`${CARD} flex flex-col gap-3 p-6`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-forest-950 dark:text-cream-50">{L(crop.name)}</h3>
                <p className={`text-sm ${MUTED}`}>{L(crop.series[0].label)}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-forest-50 px-3 py-1 text-sm font-bold text-forest-950 dark:bg-white/10 dark:text-cream-50">
                <trend.icon className="h-4 w-4" aria-hidden="true" />
                {L(trend.label)}
              </span>
            </div>
            <p className="tabular-nums text-forest-950 dark:text-cream-50">
              <span className="text-2xl font-bold">{range(sum.latest)}</span> <span className={`text-sm ${MUTED}`}>{perKg()}</span>
              <span className={`block text-sm ${MUTED}`}>
                <Change change={month} mode="pct" /> {tx({ vi: `so với ngày ${day(month.from.date)}`, en: `since ${day(month.from.date)}`, zh: `较${day(month.from.date)}` })}
              </span>
            </p>
            <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">{L(trend.note)}</p>
            <Link to={`${MARKET_PATHS.prices}?crop=${crop.id}`} className={`mt-auto inline-flex min-h-[44px] items-center text-sm font-bold text-forest-900 underline underline-offset-4 dark:text-cream-100 ${FOCUS}`}>
              {tx({ vi: `Xem giá ${L(crop.name).toLowerCase()}`, en: `See ${L(crop.name).toLowerCase()} prices`, zh: `查看${L(crop.name)}价格` })}
            </Link>
          </article>
        ))}
      </div>
      {items[0] && <SourceNote point={items[0].sum.latest} />}
    </>
  );
};

type Answers = Record<string, 'yes' | 'no'>;
const SelfCheck: React.FC<{ answers: Answers; setAnswers: React.Dispatch<React.SetStateAction<Answers>> }> = ({ answers, setAnswers }) => {
  const answered = Object.keys(answers).length;
  const yes = RISK_QUESTIONS.filter((q) => answers[q.id] === 'yes');
  const complete = answered === RISK_QUESTIONS.length;
  const risk = RISK[riskLevel(yes.length)];
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
      <ol className={`${CARD} divide-y divide-forest-100 px-5 dark:divide-white/10 sm:px-7`}>
        {RISK_QUESTIONS.map((q, i) => (
          <li key={q.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-base font-bold text-forest-950 dark:text-cream-50">
              {i + 1}. {L(q.q)}
            </span>
            <div className="shrink-0">
              <Segmented
                label={L(q.q)}
                options={[
                  { value: 'yes', label: tx({ vi: 'Có', en: 'Yes', zh: '是' }) },
                  { value: 'no', label: tx({ vi: 'Không', en: 'No', zh: '否' }) },
                ]}
                value={(answers[q.id] ?? '') as 'yes' | 'no'}
                onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))}
              />
            </div>
          </li>
        ))}
      </ol>
      <div className={`${CARD} space-y-4 p-6 lg:sticky lg:top-40`} role="status">
        {complete ? (
          <>
            <div>
              <h3 className="font-serif text-2xl font-bold text-forest-950 dark:text-cream-50">{L(risk.label)}</h3>
              <p className={`text-sm ${MUTED}`}>
                {tx({ vi: `${yes.length} trên 7 dấu hiệu dư cung`, en: `${yes.length} of 7 oversupply signs`, zh: `7项迹象中有${yes.length}项` })}
              </p>
            </div>
            <div className="flex gap-1" aria-hidden="true">
              {RISK_QUESTIONS.map((q, i) => (
                <span key={q.id} className={`h-2 flex-1 rounded-full ${i < yes.length ? risk.bar : 'bg-forest-100 dark:bg-white/10'}`} />
              ))}
            </div>
            <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">{L(risk.note)}</p>
            {yes.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-bold text-forest-950 dark:text-cream-50">{tx({ vi: 'Việc nên làm', en: 'What to do', zh: '建议做法' })}</h4>
                <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-gray-700 dark:text-gray-300">
                  {yes.map((q) => (
                    <li key={q.id}>{L(q.tip)}</li>
                  ))}
                </ul>
              </div>
            )}
            <button type="button" onClick={() => setAnswers({})} className={BTN_SECONDARY}>
              {tx({ vi: 'Làm lại', en: 'Start over', zh: '重新开始' })}
            </button>
          </>
        ) : (
          <>
            <h3 className="font-serif text-2xl font-bold text-forest-950 dark:text-cream-50">{tx({ vi: 'Kết quả', en: 'Your result', zh: '结果' })}</h3>
            <p className={MUTED}>
              {tx({
                vi: `Đã trả lời ${answered} trên 7 câu. Trả lời đủ để xem mức rủi ro và việc nên làm.`,
                en: `${answered} of 7 answered. Finish to see your risk level and what to do.`,
                zh: `已回答${answered}/7题。全部回答后可查看风险等级和建议。`,
              })}
            </p>
          </>
        )}
        <p className={`text-sm ${MUTED}`}>
          {tx({
            vi: 'Cách chấm: mỗi câu Có là một dấu hiệu. Đây là kinh nghiệm chung của ban biên tập, không phải dự báo giá.',
            en: 'Scoring: each Yes counts as one sign. This is an editorial rule of thumb, not a price forecast.',
            zh: '计分方式：每个“是”计一项迹象。这是编辑部的经验法则，并非价格预测。',
          })}
        </p>
      </div>
    </div>
  );
};

export const MarketOversupplyPage: React.FC = () => {
  const { data, failed, retry } = useMarketPrices();
  const [answers, setAnswers] = useState<Answers>({});
  const [cropId, setCropId] = useState<string>(MARKET_CROPS[0].id);
  const { hash } = useLocation();
  const title = L(OVERSUPPLY_SEO.title);
  const description = L(OVERSUPPLY_SEO.description);
  const key = JSON.stringify(useMarketSchemas('oversupply', title, description));
  const jsonLdSchemas = useMemo(() => JSON.parse(key), [key]);
  useSEO({ title, description, jsonLdSchemas });

  useEffect(() => {
    if (!hash) return;
    const timer = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 100);
    return () => clearTimeout(timer);
  }, [hash]);

  const heading = tx({ vi: 'Cây nào đang dễ thừa hàng?', en: 'Which crops are at risk of a glut?', zh: '哪些作物容易过剩？' });
  const facts = pageFacts([
    ...RISK_QUESTIONS.filter((q) => answers[q.id]).map((q) => fact(L(q.q), answers[q.id] === 'yes' ? tx({ vi: 'Có', en: 'Yes', zh: '是' }) : tx({ vi: 'Không', en: 'No', zh: '否' }))),
    fact(tx({ vi: 'Tự kiểm tra trước khi trồng', en: 'Self-check before planting', zh: '种植前自查' }), tx({ vi: `đã trả lời ${Object.keys(answers).length} trên 7 câu, mỗi câu Có là một dấu hiệu dư cung`, en: `${Object.keys(answers).length} of 7 answered, each Yes is one sign of oversupply`, zh: `已回答${Object.keys(answers).length}/7题，每个“是”为一项过剩迹象` })),
  ]);

  const crop = MARKET_CROPS.find((c) => c.id === cropId);
  const sum = crop && data ? summarize(pointsOf(data.days, crop.series[0].key)) : null;
  const preset = PRESETS.find((x) => x.id === cropId);
  const other = tx({ vi: 'Cây khác', en: 'Another crop', zh: '其他作物' });
  const algorithm = oversupplySpec({
    cropId,
    cropName: crop ? L(crop.name) : tx({ vi: 'Cây bạn định trồng', en: 'Your planned crop', zh: '您打算种的作物' }),
    price: sum?.latest.mid ?? 0,
    priceNote: sum && crop ? tx({ vi: `Giá ${L(crop.series[0].label)}, bản tin ${day(sum.latest.date, true)}. Sửa theo giá ở vùng bạn.`, en: `${L(crop.series[0].label)}, bulletin of ${day(sum.latest.date, true)}. Change it to your local price.`, zh: `${L(crop.series[0].label)}，${day(sum.latest.date, true)}公告。请改为您当地的价格。` }) : '',
    cost: preset ? preset.cost / preset.kg : 0,
    signal: sum?.month ? { trend: trendOf(sum), pct: sum.month.pct } : null,
    questions: RISK_QUESTIONS.map((q) => ({ id: q.id, q: L(q.q), tip: L(q.tip) })),
    answers,
    picker: {
      label: tx({ vi: 'Cây định trồng', en: 'Crop you plan to grow', zh: '打算种植的作物' }),
      value: cropId,
      options: [...MARKET_CROPS.map((c) => ({ value: c.id as string, label: L(c.name) })), { value: 'other', label: other }],
      onPick: setCropId,
    },
    sources: [
      ...(sum ? [{ name: L(PRICE_SOURCE), url: BULLETIN_BASE + sum.latest.path }] : []),
      ...(['vnbusiness', 'laodong'] as const).map((k) => ({ name: L(NEWS_SOURCES[k].name), url: NEWS_SOURCES[k].url })),
      { name: L(WORLD_SOURCE.name), url: WORLD_SOURCE.url },
    ],
  });

  return (
    <div className="min-h-screen bg-cream-100 transition-colors dark:bg-charcoal-900">
      <div className="mx-auto w-full max-w-[1280px] space-y-14 px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        <MarketHeader
          page="oversupply"
          title={heading}
          intro={tx({
            vi: 'Giá cao kéo nhiều người cùng trồng một cây. Vài năm sau cùng thu hoạch thì hàng thừa và giá rớt. Trang này giúp bạn nhận ra dấu hiệu đó trước khi xuống giống.',
            en: 'High prices push many farms into the same crop. When everyone harvests a few years later, there is too much and prices drop. This page helps you spot the signs before you plant.',
            zh: '高价会吸引许多人种同一种作物，几年后同时收获，货源过剩，价格下跌。本页帮助您在种植前识别这些迹象。',
          })}
        />

        <Section
          id="tin-hieu"
          title={tx({ vi: 'Tín hiệu giá lúc này', en: 'Price signals now', zh: '当前价格信号' })}
          intro={tx({
            vi: `So giá mới nhất với khoảng một tháng trước. Lệch từ ${TREND_PCT}% trở lên mới ghi là tăng hoặc giảm.`,
            en: `The latest price against about a month ago. Only moves of ${TREND_PCT}% or more are marked as rising or falling.`,
            zh: `将最新价格与约一个月前比较。变动达到${TREND_PCT}%才标为上涨或下跌。`,
          })}
        >
          {data ? <Signals data={data} /> : <LoadState failed={failed} retry={retry} />}
        </Section>

        <Section
          id="tu-kiem-tra"
          title={tx({ vi: 'Tự kiểm tra trước khi trồng', en: 'Check yourself before planting', zh: '种植前自查' })}
          intro={tx({ vi: 'Nghĩ tới một cây bạn định trồng rồi trả lời 7 câu.', en: 'Think of one crop you plan to grow and answer 7 questions.', zh: '想好一种打算种的作物，回答7个问题。' })}
        >
          <SelfCheck answers={answers} setAnswers={setAnswers} />
        </Section>

        <Section
          id="da-tung-xay-ra"
          title={tx({ vi: 'Những cây đã rớt giá trong năm 2026', en: 'Crops that lost value in 2026', zh: '2026年跌价的作物' })}
          intro={tx({
            vi: 'Theo báo chí tại thời điểm ghi bên dưới. Giá hiện nay có thể đã khác.',
            en: 'As reported in the press at the time shown. Prices today may be different.',
            zh: '根据下列时间的媒体报道整理，目前价格可能已不同。',
          })}
        >
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {OVERSUPPLY_CASES.map((c) => (
              <article key={c.id} className={`${CARD} flex flex-col gap-3 p-6`}>
                <div>
                  <h3 className="text-lg font-bold text-forest-950 dark:text-cream-50">{L(c.name)}</h3>
                  <p className={`text-sm ${MUTED}`}>{L(c.when)}</p>
                </div>
                <p className="text-base font-bold leading-relaxed text-forest-950 dark:text-cream-50">{L(c.price)}</p>
                <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">{L(c.why)}</p>
                <p className={`mt-auto pt-1 text-sm ${MUTED}`}>
                  {tx({ vi: 'Nguồn: ', en: 'Source: ', zh: '来源：' })}
                  {c.sources.map((s, i) => (
                    <React.Fragment key={s}>
                      {i > 0 && '; '}
                      <ExtLink href={NEWS_SOURCES[s].url}>{L(NEWS_SOURCES[s].name)}</ExtLink>
                    </React.Fragment>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </Section>
        <DeepReport topic={heading} facts={facts} algorithm={algorithm} />
      </div>
    </div>
  );
};
