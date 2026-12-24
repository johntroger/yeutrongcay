import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { WORLD_CROPS, WORLD_FAQS, WORLD_SEO, WORLD_SOURCE } from '../data/marketInputs.ts';
import { worldPoints } from '../engines/market/worldEngine.ts';
import { worldSpec } from '../engines/report/algo/worldReport.ts';
import { WorldPrices, formatOf, month } from '../features/market/WorldPrices.tsx';
import { LoadState, MarketPage } from '../features/market/shared.tsx';
import { useWorldPrices } from '../features/market/useMarketPrices.ts';
import { CARD, L, Section } from '../features/calendar/shared.tsx';
import { pageFacts } from '../features/report/facts.ts';
import { tx } from '../utils/localeUtils.ts';

export const MarketWorldPage: React.FC = () => {
  const { data, failed, retry } = useWorldPrices();
  const [params] = useSearchParams();
  const rows = data ? WORLD_CROPS.map((c) => ({ key: c.key, name: L(c.name), points: worldPoints(data, c.key) })).filter((r) => r.points.length > 24) : [];
  const item = WORLD_CROPS.find((c) => c.key === params.get('hang')) ?? WORLD_CROPS[0];
  const format = formatOf(item);
  const algorithm = rows.some((r) => r.key === item.key)
    ? worldSpec({ rows, key: item.key, spec: L(item.spec), show: (n) => `${format.num(n)} ${format.unit()}`, month, source: { name: L(WORLD_SOURCE.name), url: WORLD_SOURCE.url } })
    : null;
  const tips = [
    {
      title: tx({ vi: 'Xem hướng, đừng xem con số', en: 'Follow the direction, not the figure', zh: '看方向，不看具体数字' }),
      body: tx({
        vi: 'Giá thế giới là hàng đã chế biến, giao tại cảng hoặc trên sàn. Giá ở vườn thấp hơn, nhưng với cà phê, cao su thì thường lên xuống cùng chiều.',
        en: 'World prices are for processed goods at a port or on an exchange. Farm prices are lower, but for coffee and rubber they usually move the same way.',
        zh: '国际价格针对港口或交易所的加工货物。地头价更低，但咖啡和橡胶的涨跌方向通常一致。',
      }),
    },
    {
      title: tx({ vi: 'So với năm trước để tránh nhầm mùa', en: 'Compare with a year earlier', zh: '与上年同月比较' }),
      body: tx({
        vi: 'Giá nông sản hay lên xuống theo mùa thu hoạch. So với cùng tháng năm trước cho thấy thay đổi thật rõ hơn so với tháng liền trước.',
        en: 'Crop prices often swing with the harvest. A comparison with the same month last year shows real change better than one with last month.',
        zh: '农产品价格常随收获季波动。与上年同月相比，比与上月相比更能反映真实变化。',
      }),
    },
    {
      title: tx({ vi: 'Giá cao hôm nay không hứa hẹn vụ sau', en: 'A high price now promises nothing later', zh: '今天的高价不代表下一季' }),
      body: tx({
        vi: 'Cà phê, cao su, ca cao mất vài năm mới cho thu. Hãy bấm "5 năm" trên biểu đồ để thấy giá từng lên và xuống bao nhiêu trước khi quyết định trồng.',
        en: 'Coffee, rubber and cocoa take years to bear. Choose "5 years" on the chart to see how far prices have risen and fallen before you decide to plant.',
        zh: '咖啡、橡胶和可可需数年才有收成。决定种植前，请在图表上选择“5年”，看看价格曾涨跌多少。',
      }),
    },
  ];

  return (
    <MarketPage
      page="world"
      seo={WORLD_SEO}
      faqs={WORLD_FAQS}
      facts={pageFacts([tx({ vi: 'Bảng giá nông sản thế giới. Số liệu nằm ở nhóm giá thế giới.', en: 'The world crop price table. The figures are in the world prices group.', zh: '国际农产品价格表，数字见国际价格部分。' })])}
      algorithm={algorithm}
      title={tx({ vi: 'Giá nông sản thế giới', en: 'World crop prices', zh: '国际农产品价格' })}
      intro={tx({
        vi: 'Giá cà phê, gạo, cao su, ca cao và vài mặt hàng khác trên thị trường quốc tế, trung bình theo tháng, lấy từ Ngân hàng Thế giới.',
        en: 'Monthly average prices for coffee, rice, rubber, cocoa and other crops on the international market, published by the World Bank.',
        zh: '世界银行发布的咖啡、大米、橡胶、可可等农产品国际市场月平均价。',
      })}
    >
      {data ? (
        <WorldPrices data={data} items={WORLD_CROPS} tableTitle={tx({ vi: 'Bảng giá các mặt hàng', en: 'All commodities', zh: '全部商品价格' })} />
      ) : (
        <LoadState failed={failed} retry={retry} />
      )}
      <Section id="cach-doc" title={tx({ vi: 'Nhà vườn đọc giá thế giới thế nào?', en: 'How should growers read world prices?', zh: '种植者如何看国际价格？' })}>
        <div className={`${CARD} grid divide-y divide-forest-100 dark:divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0`}>
          {tips.map((tip) => (
            <div key={tip.title} className="space-y-2 p-6">
              <h3 className="text-lg font-bold text-forest-950 dark:text-cream-50">{tip.title}</h3>
              <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">{tip.body}</p>
            </div>
          ))}
        </div>
      </Section>
    </MarketPage>
  );
};
