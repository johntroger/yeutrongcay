import React, { useState } from 'react';
import type { AlgoSpec } from '../../engines/report/algo/kit.ts';
import type { ReportFacts } from '../../engines/report/deepReport.ts';
import { MUTED, Section, Segmented } from '../calendar/shared.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { AIReport } from './AIReport.tsx';
import { AlgorithmReport } from './AlgorithmReport.tsx';

type Mode = 'algorithm' | 'ai';

/** Phần báo cáo ở cuối trang. Người dùng chọn giữa thuật toán (miễn phí) và AI (cần API Key). algorithm là null khi bảng giá chưa tải xong */
export const DeepReport: React.FC<{ topic: string; facts: ReportFacts; algorithm: AlgoSpec | null }> = ({ topic, facts, algorithm }) => {
  const [mode, setMode] = useState<Mode>('algorithm');
  return (
    <Section
      id="bao-cao"
      title={tx({ vi: 'Báo cáo chuyên sâu cho vườn của bạn', en: 'An in-depth report for your farm', zh: '为您的果园生成深度报告' })}
      intro={
        mode === 'algorithm'
          ? !algorithm
            ? tx({ vi: 'Thuật toán phân tích giá trên trang này rồi lập báo cáo để bạn tải về. Miễn phí, không cần đăng nhập hay API Key.', en: 'The calculation analyses the prices on this page and builds a report you can download. Free, with no sign-in or API key.', zh: '算法分析本页价格并生成可下载的报告。免费，无需登录或 API Key。' })
            : algorithm.text?.about ?? tx({
              vi: 'Thuật toán thử hàng nghìn trường hợp giá, sản lượng, thời tiết lên xuống quanh số của bạn, rồi cho biết khả năng lỗ, yếu tố nặng nhất và việc nên làm. Miễn phí, không cần đăng nhập hay API Key.',
              en: 'The calculation tests thousands of cases of price, harvest and weather around your figures, then shows the chance of a loss, what matters most and what to do. Free, with no sign-in or API key.',
              zh: '算法围绕您的数字测试数千种价格、产量和天气情形，给出亏损可能性、影响最大的因素和建议。免费，无需登录或 API Key。',
            })
          : tx({
              vi: 'AI đọc các con số trên trang này cùng giá trong nước, giá thế giới, giá phân bón, rồi viết báo cáo có tình huống, rủi ro và việc nên làm. Bạn dùng API Key của mình, chi phí nếu có do Google hoặc OpenAI tính vào tài khoản đó.',
              en: 'AI reads the figures on this page along with local, world and fertilizer prices, then writes up scenarios, risks and next steps. You use your own API key, and any cost is billed to that account by Google or OpenAI.',
              zh: 'AI 会读取本页数字以及国内、国际和化肥价格，写出不同情形、风险和下一步建议。使用您自己的 API Key，如有费用，由 Google 或 OpenAI 计入该账户。',
            })
      }
    >
      <Segmented<Mode>
        label={tx({ vi: 'Cách lập báo cáo', en: 'How to build the report', zh: '生成报告的方式' })}
        options={[
          { value: 'algorithm', label: tx({ vi: 'Thuật toán, miễn phí', en: 'Algorithm, free', zh: '算法，免费' }) },
          { value: 'ai', label: tx({ vi: 'AI, dùng API Key của bạn', en: 'AI, with your API key', zh: 'AI，使用您的 API Key' }) },
        ]}
        value={mode}
        onChange={setMode}
      />
      {/* Ẩn chứ không gỡ, để đổi qua lại không mất báo cáo hay ngắt AI đang viết */}
      {algorithm && (
        <div hidden={mode !== 'algorithm'}>
          <AlgorithmReport spec={algorithm} />
        </div>
      )}
      {!algorithm && mode === 'algorithm' && <p className={`text-base ${MUTED}`}>{tx({ vi: 'Báo cáo cần bảng giá ở trên. Hãy chờ bảng giá tải xong.', en: 'This report needs the prices above. Please wait for them to load.', zh: '报告需要上方的价格数据，请等待加载完成。' })}</p>}
      <div hidden={mode !== 'ai'}>
        <AIReport topic={topic} facts={facts} slug={algorithm?.slug ?? 'thi-truong'} />
      </div>
    </Section>
  );
};
