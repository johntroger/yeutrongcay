import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRESETS } from '../data/breakEvenContent.ts';
import { SIM_PATHS } from '../data/simulationMenu.ts';
import { OUTLOOK_SOURCES, SEASON_OUTLOOK, WEATHER_FAQS, WEATHER_PRESETS, WEATHER_SEO, type WeatherPreset } from '../data/weatherYieldContent.ts';
import { averageSummary, breakEven, profitAt, toneOf } from '../engines/simulation/breakEven.ts';
import { BAD_YEAR_STEPS, LOSS_STEPS, averageProfit, priceRiseToCover } from '../engines/simulation/weather.ts';
import { MarketPage, SIM_NAV, day, num } from '../features/market/shared.tsx';
import { NumberInput } from '../features/market/fields.tsx';
import { useMarketPrices } from '../features/market/useMarketPrices.ts';
import { HeatTable, INK, PctSlider, SourceLinks, outcome, signedMillions, signedPct } from '../features/simulation/shared.tsx';
import { CARD, FOCUS, L, MUTED, Section, Segmented } from '../features/calendar/shared.tsx';
import { weatherSpec } from '../engines/report/algo/weatherReport.ts';
import { LABELS as F, fact, pageFacts } from '../features/report/facts.ts';
import { tx } from '../utils/localeUtils.ts';

type CropId = WeatherPreset['id'] | 'own';

export const WeatherYieldPage: React.FC = () => {
  const { data } = useMarketPrices();
  const [crop, setCrop] = useState<CropId>(WEATHER_PRESETS[0].id);
  // null: dùng số mẫu cho 1 ha
  const [cost, setCost] = useState<number | null>(null);
  const [kg, setKg] = useState<number | null>(null);
  const [price, setPrice] = useState<number | null>(null);
  const [loss, setLoss] = useState(WEATHER_PRESETS[0].lossPct);
  const [rise, setRise] = useState(0);

  const preset = WEATHER_PRESETS.find((p) => p.id === crop);
  const farm = PRESETS.find((p) => p.id === crop);
  const market = data && farm ? averageSummary(data.days, farm.priceKeys) : null;
  const costNow = cost ?? farm?.cost ?? 0;
  const kgNow = kg ?? farm?.kg ?? 0;
  const priceNow = price ?? Math.round(market?.latest.mid ?? farm?.price ?? 0);
  const normal = breakEven(costNow, kgNow, priceNow);
  const profit = profitAt(costNow, kgNow, priceNow, -loss, rise);
  const cover = priceRiseToCover(loss);
  // Với giá đã chọn, mất quá bao nhiêu % sản lượng thì lỗ
  const limit = normal ? breakEven(costNow, kgNow, priceNow * (1 + rise / 100))!.cushionPct : 0;

  const pick = (id: CropId) => {
    setCrop(id);
    setCost(null);
    setKg(null);
    setPrice(null);
    setRise(0);
    setLoss(WEATHER_PRESETS.find((p) => p.id === id)?.lossPct ?? 20);
  };

  const facts = pageFacts([
    fact(F.crop(), farm ? L(farm.name) : F.other()),
    farm && F.perHectare(),
    fact(F.cost(), num(costNow), cost !== null),
    fact(tx({ vi: 'Sản lượng năm thường (kg)', en: 'Normal harvest (kg)', zh: '正常年份产量（公斤）' }), num(kgNow), kg !== null),
    fact(tx({ vi: 'Giá năm thường (đồng/kg)', en: 'Normal price (VND/kg)', zh: '正常售价（越南盾/公斤）' }), num(priceNow), price !== null ? true : market ? undefined : false),
    fact(tx({ vi: 'Giả định sản lượng mất vì thời tiết', en: 'Assumed harvest lost to weather', zh: '假设因天气减产' }), `${loss}%`),
    fact(tx({ vi: 'Giả định giá bán so với bình thường', en: 'Assumed price against normal', zh: '假设售价与平常相比' }), signedPct(rise)),
    normal && fact(tx({ vi: 'Kết quả năm thường', en: 'Result in a normal year', zh: '正常年份结果' }), outcome(normal.profit)),
    normal && fact(tx({ vi: 'Kết quả theo giả định trên', en: 'Result under these assumptions', zh: '按上述假设的结果' }), outcome(profit)),
    normal && loss > 0 && cover !== null && fact(tx({ vi: 'Giá phải tăng để bù phần đã mất', en: 'Price rise needed to make up for the loss', zh: '弥补损失所需涨价幅度' }), signedPct(cover)),
    normal && fact(tx({ vi: 'Bắt đầu lỗ khi mất quá', en: 'Losses begin once more than this share is lost', zh: '减产超过此值开始亏损' }), `${Math.round(limit)}%`),
    ...(normal ? BAD_YEAR_STEPS.map((y) => fact(tx({ vi: `Bình quân mỗi năm nếu 10 năm có ${y} năm mất ${loss}%`, en: `Yearly average if ${y} in 10 years lose ${loss}%`, zh: `十年中${y}年减产${loss}%时的年均结果` }), outcome(averageProfit(costNow, kgNow, priceNow, y, loss)))) : []),
    preset && fact(tx({ vi: 'Vì sao chọn mức mất mùa mẫu', en: 'Why this sample loss', zh: '减产参考值的依据' }), L(preset.note)),
  ]);

  const algorithm = weatherSpec({
    cropId: crop,
    cropName: farm ? L(farm.name) : tx({ vi: 'Cây khác', en: 'Other crop', zh: '其他作物' }),
    cost: costNow,
    kg: kgNow,
    price: priceNow,
    loss,
    rise,
    inputs: [
      { label: F.cost(), value: num(costNow), edited: cost !== null },
      { label: tx({ vi: 'Sản lượng năm thường (kg)', en: 'Normal harvest (kg)', zh: '正常年份产量（公斤）' }), value: num(kgNow), edited: kg !== null },
      { label: tx({ vi: 'Giá năm thường (đồng/kg)', en: 'Normal price (VND/kg)', zh: '正常售价（越南盾/公斤）' }), value: num(priceNow), edited: price !== null ? true : market ? undefined : false },
      { label: tx({ vi: 'Sản lượng mất trong năm xấu', en: 'Harvest lost in a poor year', zh: '歉收年减产' }), value: `${loss}%`, edited: loss !== preset?.lossPct },
      { label: tx({ vi: 'Giá bán năm xấu so với bình thường', en: 'Price in a poor year against normal', zh: '歉收年售价与平常相比' }), value: signedPct(rise), edited: rise !== 0 },
    ],
  });

  return (
    <MarketPage
      nav={SIM_NAV}
      page="weather"
      seo={WEATHER_SEO}
      title={tx({ vi: 'Thời tiết và năng suất', en: 'Weather and yield', zh: '天气与产量' })}
      intro={tx({
        vi: 'Hạn, mặn, nắng nóng lấy đi một phần sản lượng thì vụ này còn lãi không?',
        en: 'If drought, salt or heat takes part of the harvest, does the season still pay?',
        zh: '干旱、咸潮、高温带走一部分收成后，这一季还有盈利吗？',
      })}
      faqs={WEATHER_FAQS}
      facts={facts}
      algorithm={algorithm}
    >
      <Section id="thu-mat-mua" title={tx({ vi: 'Mất mùa thì còn lại bao nhiêu?', en: 'What is left after a poor harvest?', zh: '歉收后还剩多少？' })}>
        <Segmented<CropId>
          label={tx({ vi: 'Cây trồng', en: 'Crop', zh: '作物' })}
          options={[
            ...WEATHER_PRESETS.map((p) => ({ value: p.id as CropId, label: L(PRESETS.find((x) => x.id === p.id)!.name) })),
            { value: 'own', label: tx({ vi: 'Cây khác', en: 'Other crop', zh: '其他作物' }) },
          ]}
          value={crop}
          onChange={pick}
        />
        <div className={`${CARD} grid gap-6 p-5 sm:p-7 lg:grid-cols-2 lg:gap-10`}>
          <div className="space-y-6">
            <PctSlider min={0} max={100} value={loss} onChange={setLoss} format={(n) => `${n}%`} label={tx({ vi: 'Sản lượng mất vì thời tiết', en: 'Harvest lost to weather', zh: '因天气减产' })} />
            <PctSlider min={-50} max={100} value={rise} onChange={setRise} label={tx({ vi: 'Giá bán so với bình thường', en: 'Price compared with normal', zh: '售价与平常相比' })} />
            <div className="grid items-end gap-4 sm:grid-cols-2">
              <NumberInput digits={9} value={kgNow} onChange={setKg} label={tx({ vi: 'Sản lượng năm thường (kg)', en: 'Normal harvest (kg)', zh: '正常年份产量（公斤）' })} hint={farm && L(farm.sold)} />
              <NumberInput value={priceNow} onChange={setPrice} label={tx({ vi: 'Giá năm thường (đồng/kg)', en: 'Normal price (VND/kg)', zh: '正常售价（越南盾/公斤）' })} />
            </div>
            <NumberInput digits={12} value={costNow} onChange={setCost} label={tx({ vi: 'Tổng chi phí cả vụ (đồng)', en: 'Total cost for the season (VND)', zh: '本季总成本（越南盾）' })} />
            {farm && <p className={`text-sm ${MUTED}`}>{tx({ vi: 'Số mẫu tính cho 1 ha. Nên thay bằng số của vườn mình.', en: 'Sample figures are for 1 hectare. Replace them with your own.', zh: '参考数据按1公顷计算，建议换成自己的数字。' })}</p>}
          </div>

          <div aria-live="polite" className="flex flex-col justify-center rounded-2xl bg-forest-50 p-5 dark:bg-white/5 sm:p-8">
            {normal ? (
              <div className="space-y-6">
                <div>
                  <p className={`text-base ${MUTED}`}>{tx({ vi: 'Vụ này', en: 'This season', zh: '本季' })}</p>
                  <p className={`text-3xl font-bold tabular-nums sm:text-4xl ${INK}`}>{outcome(profit)}</p>
                  <p className={`mt-1 text-base ${MUTED}`}>
                    {tx({ vi: `Năm thường: ${outcome(normal.profit).toLowerCase()}`, en: `Normal year: ${outcome(normal.profit)}`, zh: `正常年份：${outcome(normal.profit)}` })}
                  </p>
                </div>
                {loss > 0 && (
                  <p className={`text-xl font-bold ${INK}`}>
                    {cover === null
                      ? tx({ vi: 'Mất trắng thì giá nào cũng không bù được', en: 'With no harvest, no price can make up for it', zh: '颗粒无收时，任何价格都无法弥补' })
                      : tx({ vi: `Giá phải tăng ${Math.round(cover)}% mới bù được phần đã mất`, en: `The price must rise ${Math.round(cover)}% to make up for the loss`, zh: `价格需上涨${Math.round(cover)}%才能弥补损失` })}
                  </p>
                )}
                <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
                  {limit > 0
                    ? tx({ vi: `Với giá bán đã chọn, mất quá ${Math.round(limit)}% sản lượng thì bắt đầu lỗ.`, en: `At the chosen price, you start losing money once more than ${Math.round(limit)}% of the harvest is gone.`, zh: `按所选售价，减产超过${Math.round(limit)}%就开始亏损。` })
                    : tx({ vi: 'Với giá bán đã chọn, đủ sản lượng cũng đã lỗ.', en: 'At the chosen price, even a full harvest makes a loss.', zh: '按所选售价，即使产量正常也会亏损。' })}
                </p>
              </div>
            ) : (
              <p className={`text-base ${MUTED}`}>{tx({ vi: 'Nhập sản lượng, giá bán và chi phí để bắt đầu.', en: 'Enter harvest, price and cost to start.', zh: '输入产量、售价和成本即可开始。' })}</p>
            )}
          </div>
        </div>
        <div className={`max-w-3xl space-y-2 text-sm leading-relaxed ${MUTED}`}>
          {preset && (
            <p>
              <strong className={INK}>{tx({ vi: `Vì sao chọn ${preset.lossPct}%? `, en: `Why ${preset.lossPct}%? `, zh: `为何取${preset.lossPct}%？` })}</strong>
              {L(preset.note)} {tx({ vi: 'Nguồn: ', en: 'Source: ', zh: '来源：' })}
              <SourceLinks sources={preset.sources} />.
              {market && farm && price === null && ` ${tx({ vi: `Giá bán: ${L(farm.priceNote)}, bản tin ${day(market.latest.date, true)}.`, en: `Price: ${L(farm.priceNote)}, bulletin of ${day(market.latest.date, true)}.`, zh: `售价：${L(farm.priceNote)}，${day(market.latest.date, true)}公告。` })}`}
            </p>
          )}
          <p>
            {tx({ vi: 'Đây là phép thử theo giả định, không phải dự báo. Chi phí được giữ nguyên dù mất mùa. Nguồn của chi phí và sản lượng mẫu nằm ở trang ', en: 'This tests assumptions and is not a forecast. Costs stay the same even when the harvest fails. Sources for the sample cost and harvest are on the ', zh: '这是基于假设的测试，并非预测。即使歉收，成本也保持不变。参考成本和产量的来源见' })}
            <Link to={SIM_PATHS.breakeven} className={`underline underline-offset-2 ${FOCUS}`}>
              {tx({ vi: 'Chi phí và hòa vốn', en: 'break-even page', zh: '成本与保本页面' })}
            </Link>
            .
          </p>
        </div>
      </Section>

      {normal && (
        <Section
          id="nhieu-nam"
          title={tx({ vi: 'Tính cho nhiều năm, không chỉ một vụ', en: 'Think in years, not one season', zh: '按多年计算，而不是只看一季' })}
          intro={tx({
            vi: 'Vài năm mất mùa có thể ăn hết tiền lãi của những năm được mùa. Bảng này chia đều lãi lỗ của 10 năm, giá bán giữ như năm thường.',
            en: 'A few bad years can eat the profit of the good ones. This table averages profit over ten years, with prices kept at the normal level.',
            zh: '几年歉收就可能吃掉丰年的利润。下表为十年平均盈亏，售价按正常年份计算。',
          })}
        >
          <HeatTable
            caption={tx({ vi: 'Lãi (+) hoặc lỗ (-) bình quân mỗi năm, triệu đồng. Hàng là số năm xấu trong 10 năm, cột là phần sản lượng mất trong năm xấu.', en: 'Average profit (+) or loss (-) per year, million VND. Rows are bad years in ten, columns are the harvest lost in a bad year.', zh: '年均盈利（+）或亏损（-），单位百万越南盾。行为十年中的歉收年数，列为歉收年的减产幅度。' })}
            corner={tx({ vi: 'Năm xấu \\ Mất', en: 'Bad years \\ Lost', zh: '歉收年 \\ 减产' })}
            cols={LOSS_STEPS.map((s) => ({ key: s, label: signedPct(-s) }))}
            rows={BAD_YEAR_STEPS.map((y) => ({ key: y, label: tx({ vi: `${y} năm`, en: y === 1 ? '1 year' : `${y} years`, zh: `${y}年` }) }))}
            cell={(y, s) => {
              const p = averageProfit(costNow, kgNow, priceNow, y, s);
              return { text: signedMillions(p), tone: toneOf(p, costNow) };
            }}
          />
          <p className={`text-base ${MUTED}`}>{tx({ vi: `Để so sánh, nếu năm nào cũng bình thường: ${outcome(normal.profit).toLowerCase()} mỗi năm.`, en: `For comparison, if every year were normal: ${outcome(normal.profit)} a year.`, zh: `作为对照，若年年正常：每年${outcome(normal.profit)}。` })}</p>
        </Section>
      )}

      <Section
        id="mua-kho"
        title={tx({ vi: 'Mùa khô 2026-2027 cần chú ý gì?', en: 'What to watch in the 2026-2027 dry season', zh: '2026-2027年旱季要注意什么？' })}
        intro={tx({
          vi: 'El Nino đang rất mạnh. Từ tháng 12/2026 đến tháng 2/2027, xác suất giữ mức này là 79%, theo Trung tâm Dự báo khí tượng thủy văn quốc gia.',
          en: 'El Nino is very strong. The national weather centre gives a 79% chance that it stays that way from December 2026 to February 2027.',
          zh: '厄尔尼诺目前非常强。越南国家水文气象预报中心认为，2026年12月至2027年2月维持这一强度的概率为79%。',
        })}
      >
        <ul className={`${CARD} divide-y divide-forest-100 dark:divide-white/10`}>
          {SEASON_OUTLOOK.map((r) => (
            <li key={r.where.en} className="grid gap-2 px-4 py-5 sm:px-6 md:grid-cols-[11rem_1fr_1fr] md:gap-6">
              <h3 className={`text-base font-bold ${INK}`}>{L(r.where)}</h3>
              <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">{L(r.forecast)}</p>
              <p className={`text-base leading-relaxed ${INK}`}>
                <strong>{tx({ vi: 'Nên làm: ', en: 'Prepare: ', zh: '建议：' })}</strong>
                {L(r.prepare)}
              </p>
            </li>
          ))}
        </ul>
        <p className={`text-sm ${MUTED}`}>
          {tx({ vi: 'Nhận định đầu tháng 12/2026, có thể thay đổi. Việc nên làm do ban biên tập tổng hợp. Nguồn: ', en: 'Outlook from early December 2026 and subject to change. Suggested steps are compiled by our editors. Source: ', zh: '以上为2026年12月初的展望，可能变化。建议由编辑部整理。来源：' })}
          <SourceLinks sources={OUTLOOK_SOURCES} />.
        </p>
      </Section>
    </MarketPage>
  );
};
