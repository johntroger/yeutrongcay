/** Số liệu nền gửi kèm mọi báo cáo: giá trong nước, giá thế giới, phân bón, các đợt rớt giá, nhận định mùa khô */
import type { ReportFacts } from '../../engines/report/deepReport.ts';
import { MARKET_CROPS, OVERSUPPLY_CASES, PRICE_SOURCE } from '../../data/marketContent.ts';
import { FERTILIZER_OUTLOOK, FERTILIZER_REFS, FERTILIZER_REF_DATE, FERTILIZER_REF_SOURCE, WORLD_CROPS, WORLD_FERTILIZERS, WORLD_SOURCE, WORLD_UNITS } from '../../data/marketInputs.ts';
import { SEASON_OUTLOOK } from '../../data/weatherYieldContent.ts';
import { pointsOf, summarize, type MarketData } from '../../engines/market/priceEngine.ts';
import { monthsBack, worldPoints, type WorldData } from '../../engines/market/worldEngine.ts';
import { L } from '../calendar/shared.tsx';
import { day, perKg, range } from '../market/shared.tsx';
import { loadPrices, loadWorld } from '../market/useMarketPrices.ts';
import { tx } from '../../utils/localeUtils.ts';

const pct = (n: number): string => `${n > 0 ? '+' : ''}${n.toFixed(1)}%`;

function priceFacts(data: MarketData): ReportFacts {
  return {
    title: tx({ vi: `Giá trong nước (${perKg()}), nguồn: ${L(PRICE_SOURCE)}`, en: `Prices in Vietnam (${perKg()}), source: ${L(PRICE_SOURCE)}`, zh: `越南国内价格（${perKg()}），来源：${L(PRICE_SOURCE)}` }),
    lines: MARKET_CROPS.flatMap((crop) =>
      crop.series.flatMap(({ key, label }) => {
        const s = summarize(pointsOf(data.days, key));
        if (!s) return [];
        const name = `${L(crop.name)}, ${L(label)}`;
        const move = s.month
          ? tx({ vi: `, ${pct(s.month.pct)} so với ${day(s.month.from.date, true)}`, en: `, ${pct(s.month.pct)} since ${day(s.month.from.date, true)}`, zh: `，较${day(s.month.from.date, true)}${pct(s.month.pct)}` })
          : '';
        return [
          tx({
            vi: `${name}: ${range(s.latest)} ngày ${day(s.latest.date, true)}${move}; thấp nhất đã ghi ${range(s.min)} (${day(s.min.date, true)}), cao nhất ${range(s.max)} (${day(s.max.date, true)})`,
            en: `${name}: ${range(s.latest)} on ${day(s.latest.date, true)}${move}; lowest on record ${range(s.min)} (${day(s.min.date, true)}), highest ${range(s.max)} (${day(s.max.date, true)})`,
            zh: `${name}：${day(s.latest.date, true)}为${range(s.latest)}${move}；有记录以来最低${range(s.min)}（${day(s.min.date, true)}），最高${range(s.max)}（${day(s.max.date, true)}）`,
          }),
        ];
      }),
    ),
  };
}

function worldFacts(data: WorldData): ReportFacts {
  const month = (iso: string) => iso.slice(0, 7);
  return {
    title: tx({ vi: `Giá thế giới theo tháng, nguồn: ${L(WORLD_SOURCE.name)}`, en: `Monthly world prices, source: ${L(WORLD_SOURCE.name)}`, zh: `国际月度价格，来源：${L(WORLD_SOURCE.name)}` }),
    lines: [...WORLD_CROPS, ...WORLD_FERTILIZERS].flatMap((item) => {
      const points = worldPoints(data, item.key);
      const s = summarize(points);
      if (!s) return [];
      const year = monthsBack(points, 12);
      const v = (n: number) => n.toFixed(item.unit === 't' ? 0 : 2);
      const unit = L(WORLD_UNITS[item.unit]);
      const move = year ? tx({ vi: `, ${pct(year.pct)} so với một năm trước`, en: `, ${pct(year.pct)} on a year earlier`, zh: `，同比${pct(year.pct)}` }) : '';
      return [
        tx({
          vi: `${L(item.name)} (${L(item.spec)}): ${v(s.latest.mid)} ${unit} tháng ${month(s.latest.date)}${move}; từ ${month(points[0].date)}: thấp nhất ${v(s.min.mid)} (${month(s.min.date)}), cao nhất ${v(s.max.mid)} (${month(s.max.date)})`,
          en: `${L(item.name)} (${L(item.spec)}): ${v(s.latest.mid)} ${unit} in ${month(s.latest.date)}${move}; since ${month(points[0].date)}: low ${v(s.min.mid)} (${month(s.min.date)}), high ${v(s.max.mid)} (${month(s.max.date)})`,
          zh: `${L(item.name)}（${L(item.spec)}）：${month(s.latest.date)}为${v(s.latest.mid)} ${unit}${move}；${month(points[0].date)}以来最低${v(s.min.mid)}（${month(s.min.date)}），最高${v(s.max.mid)}（${month(s.max.date)}）`,
        }),
      ];
    }),
  };
}

const staticFacts = (): ReportFacts[] => [
  {
    title: tx({
      vi: `Giá phân bón bán lẻ (đồng/bao 50 kg), khảo sát ngày ${day(FERTILIZER_REF_DATE, true)}, nguồn: ${L(FERTILIZER_REF_SOURCE.name)}`,
      en: `Retail fertilizer prices (VND per 50 kg bag), surveyed ${day(FERTILIZER_REF_DATE, true)}, source: ${L(FERTILIZER_REF_SOURCE.name)}`,
      zh: `化肥零售价（越南盾/50公斤袋），${day(FERTILIZER_REF_DATE, true)}调查，来源：${L(FERTILIZER_REF_SOURCE.name)}`,
    }),
    lines: [
      ...FERTILIZER_REFS.map((r) => `${L(r.name)}: ${range(r)}`),
      ...FERTILIZER_OUTLOOK.map((o) =>
        tx({
          vi: `Dự báo tháng 10/2026 của Ngân hàng Thế giới, giá thế giới trung bình năm của ${L(o.name)}: năm 2026 ${pct(o.y2026)}, năm 2027 ${pct(o.y2027)} so với năm liền trước`,
          en: `World Bank forecast of October 2026, yearly average world price of ${L(o.name)}: 2026 ${pct(o.y2026)}, 2027 ${pct(o.y2027)} on the year before`,
          zh: `世界银行2026年10月预测，${L(o.name)}国际年均价较上年：2026年${pct(o.y2026)}，2027年${pct(o.y2027)}`,
        }),
      ),
    ],
  },
  {
    title: tx({ vi: 'Cây đã rớt giá trong năm 2026, theo báo chí', en: 'Crops that lost value in 2026, from press reports', zh: '2026年跌价的作物（媒体报道）' }),
    lines: OVERSUPPLY_CASES.map((c) => `${L(c.name)} (${L(c.when)}): ${L(c.price)} ${L(c.why)}`),
  },
  {
    title: tx({ vi: 'Nhận định mùa khô 2026-2027, đầu tháng 12/2026', en: 'Outlook for the 2026-2027 dry season, early December 2026', zh: '2026-2027年旱季展望（2026年12月初）' }),
    lines: SEASON_OUTLOOK.map((r) => `${L(r.where)}: ${L(r.forecast)}`),
  },
];

/** Nguồn nào tải hỏng thì bỏ qua, báo cáo vẫn viết được từ số liệu của trang */
export async function loadContextFacts(): Promise<ReportFacts[]> {
  const [prices, world] = await Promise.all([loadPrices().catch(() => null), loadWorld().catch(() => null)]);
  return [...(prices ? [priceFacts(prices)] : []), ...(world ? [worldFacts(world)] : []), ...staticFacts()];
}
