import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, KeyRound, Loader2, Printer, Sparkles } from 'lucide-react';
import { NOTE_LIMIT, REPORT_SCHEMA, buildReportRequest, parseReport, type DeepReportData, type ReportFacts } from '../../engines/report/deepReport.ts';
import { GEMINI_MODELS, OPENAI_MODELS, aiErrorText, callUserAI, getUserAIConfig, type AIError, type UserAIConfig } from '../../services/aiProviders.ts';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, FOCUS, L, MUTED, Section, formatDate, toInputDate } from '../calendar/shared.tsx';
import { tx } from '../../utils/localeUtils.ts';

const AIKeyModal = lazy(() => import('../../components/AIKeyModal.tsx').then((m) => ({ default: m.AIKeyModal })));
const loadContext = () => import('./contextFacts.ts').then((m) => m.loadContextFacts()).catch((): ReportFacts[] => []);

const INK = 'text-forest-950 dark:text-cream-50';
const BODY = 'text-base leading-relaxed text-gray-700 dark:text-gray-300';
const LINK_BTN = `inline-flex min-h-[44px] items-center text-sm font-bold underline underline-offset-4 ${INK} ${FOCUS}`;

const hasKey = (c: UserAIConfig): boolean => c.provider !== 'offline' && c.apiKey !== '';
const company = (c: UserAIConfig): string => (c.provider === 'openai' ? 'OpenAI' : 'Google');
const modelName = (c: UserAIConfig): string => {
  const m = [...GEMINI_MODELS, ...OPENAI_MODELS].find((x) => x.id === c.model);
  return m ? L(m.label).split(/ \(|（/)[0] : (c.model ?? '');
};

interface Done {
  report: DeepReportData;
  filtered: boolean;
  model: string;
  at: Date;
  lang: string;
  /** Số liệu và câu hỏi lúc viết, để biết báo cáo có còn khớp với trang không */
  input: string;
}

/** Mở khung in chỉ có báo cáo. Khi in chọn "Lưu thành PDF" là có file PDF */
function printArticle(el: HTMLElement, title: string): void {
  const frame = document.createElement('iframe');
  frame.style.cssText = 'position:fixed;width:0;height:0;border:0';
  document.body.appendChild(frame);
  const doc = frame.contentDocument!;
  doc.title = title;
  doc.documentElement.lang = document.documentElement.lang;
  const style = doc.createElement('style');
  style.textContent =
    'body{font:12pt/1.55 Georgia,"Times New Roman",serif;color:#111;margin:0}h3{font-size:20pt;line-height:1.25;margin:0 0 6pt}h4{font-size:14pt;margin:18pt 0 6pt}h5{font-size:12pt;margin:0}p{margin:4pt 0}ul,ol{margin:0;padding-left:16pt}li{margin:0 0 8pt;break-inside:avoid}dl{margin:0}dt{font-weight:bold}dd{margin:0 0 4pt}';
  doc.head.appendChild(style);
  doc.body.appendChild(doc.importNode(el, true));
  const win = frame.contentWindow!;
  win.addEventListener('afterprint', () => setTimeout(() => frame.remove(), 0));
  win.focus();
  win.print();
}

const Part: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="space-y-4">
    <h4 className={`text-xl font-bold ${INK}`}>{title}</h4>
    {children}
  </div>
);

const Pairs: React.FC<{ rows: [string, string][] }> = ({ rows }) => (
  <dl className="space-y-2">
    {rows.map(([k, v]) => v && (
      <div key={k}>
        <dt className={`text-sm font-bold ${INK}`}>{k}</dt>
        <dd className={BODY}>{v}</dd>
      </div>
    ))}
  </dl>
);

const ReportView: React.FC<{ done: Done }> = ({ done: { report: r, model, at } }) => (
  <>
    <div className="space-y-2">
      <h3 className={`text-balance font-serif text-2xl font-bold sm:text-3xl ${INK}`}>{r.title}</h3>
      <p className={`text-sm ${MUTED}`}>
        {tx({ vi: `AI viết ngày ${formatDate(at, true)}, mô hình ${model}, từ số liệu trên yeutrongcay.com`, en: `Written by AI on ${formatDate(at, true)} with ${model}, using figures from yeutrongcay.com`, zh: `AI 于${formatDate(at, true)}撰写，模型 ${model}，数据来自 yeutrongcay.com` })}
      </p>
    </div>
    <p className={`max-w-3xl text-lg leading-relaxed ${INK}`}>{r.summary}</p>
    <Part title={tx({ vi: 'Số liệu cho thấy gì', en: 'What the figures show', zh: '数据说明了什么' })}>
      <ol className="max-w-3xl list-decimal space-y-4 pl-5">
        {r.findings.map((f, i) => (
          <li key={i} className={INK}>
            <p className="text-base font-bold leading-relaxed">{f.point}</p>
            <p className={BODY}>{f.evidence}</p>
          </li>
        ))}
      </ol>
    </Part>
    {r.scenarios.length > 0 && (
      <Part title={tx({ vi: 'Các tình huống', en: 'Scenarios', zh: '不同情形' })}>
        <div className="grid gap-8 lg:grid-cols-3">
          {r.scenarios.map((s, i) => (
            <div key={i} className="space-y-2 border-t-2 border-forest-900/20 pt-4 dark:border-white/20">
              <h5 className={`text-lg font-bold ${INK}`}>{s.name}</h5>
              <Pairs
                rows={[
                  [tx({ vi: 'Giả định', en: 'Assumption', zh: '假设' }), s.assumption],
                  [tx({ vi: 'Kết quả', en: 'Result', zh: '结果' }), s.result],
                  [tx({ vi: 'Nên làm', en: 'Response', zh: '应对' }), s.response],
                ]}
              />
            </div>
          ))}
        </div>
      </Part>
    )}
    {r.risks.length > 0 && (
      <Part title={tx({ vi: 'Rủi ro cần theo dõi', en: 'Risks to watch', zh: '需关注的风险' })}>
        <ul className="divide-y divide-forest-100 dark:divide-white/10">
          {r.risks.map((x, i) => (
            <li key={i} className="grid gap-2 py-4 first:pt-0 md:grid-cols-[1fr_2fr] md:gap-8">
              <h5 className={`text-base font-bold ${INK}`}>{x.risk}</h5>
              <Pairs rows={[[tx({ vi: 'Dấu hiệu sớm', en: 'Early sign', zh: '早期迹象' }), x.sign], [tx({ vi: 'Nên làm', en: 'What to do', zh: '建议' }), x.action]]} />
            </li>
          ))}
        </ul>
      </Part>
    )}
    {r.actions.length > 0 && (
      <Part title={tx({ vi: 'Việc nên làm', en: 'What to do next', zh: '下一步' })}>
        <ol className="divide-y divide-forest-100 dark:divide-white/10">
          {r.actions.map((x, i) => (
            <li key={i} className="grid gap-1 py-4 first:pt-0 md:grid-cols-[1fr_2fr] md:gap-8">
              <p className={`text-base font-bold ${INK}`}>{x.when}</p>
              <div>
                <p className={`text-base font-bold leading-relaxed ${INK}`}>{x.what}</p>
                <p className={BODY}>{x.why}</p>
              </div>
            </li>
          ))}
        </ol>
      </Part>
    )}
    {r.missing.length > 0 && (
      <Part title={tx({ vi: 'Còn thiếu thông tin gì', en: 'What is still missing', zh: '还缺哪些信息' })}>
        <ul className={`max-w-3xl list-disc space-y-2 pl-5 ${BODY}`}>
          {r.missing.map((m, i) => (
            <li key={i}>{m}</li>
          ))}
        </ul>
      </Part>
    )}
    <p className={`max-w-3xl text-sm leading-relaxed ${MUTED}`}>
      {tx({
        vi: 'AI có thể tính sai hoặc hiểu sai. Hãy đối chiếu các con số với trang này trước khi quyết định. Báo cáo không phải dự báo giá hay lời khuyên đầu tư.',
        en: 'AI can miscalculate or misread. Check the figures against this page before you decide. This report is not a price forecast or investment advice.',
        zh: 'AI 可能算错或理解有误。做决定前请与本页数字核对。本报告不是价格预测或投资建议。',
      })}
    </p>
  </>
);

export const DeepReport: React.FC<{ topic: string; facts: ReportFacts }> = ({ topic, facts }) => {
  const { language } = useLanguage();
  const [config, setConfig] = useState<UserAIConfig>(getUserAIConfig);
  const [modal, setModal] = useState(false);
  const [note, setNote] = useState('');
  const [context, setContext] = useState<ReportFacts[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<AIError | null>(null);
  const [done, setDone] = useState<Done | null>(null);
  const [copied, setCopied] = useState(false);
  const running = useRef<AbortController | null>(null);
  const article = useRef<HTMLElement>(null);

  // Rời trang thì dừng, không tốn thêm hạn mức của người dùng
  useEffect(() => () => running.current?.abort(), []);
  // Số liệu nền viết theo ngôn ngữ đang chọn
  useEffect(() => setContext(null), [language]);

  const ready = hasKey(config);
  const input = JSON.stringify([facts, note.trim()]);

  const run = async (cfg: UserAIConfig) => {
    const ctrl = new AbortController();
    running.current = ctrl;
    setBusy(true);
    setError(null);
    const background = context ?? (await loadContext());
    setContext(background);
    const today = toInputDate(new Date());
    const { system, prompt } = buildReportRequest({ topic, note, today, facts: [facts, ...background], lang: language });
    const res = await callUserAI(cfg, { system, prompt, schema: REPORT_SCHEMA, effort: 'medium', signal: ctrl.signal, timeoutMs: 180_000 });
    if (running.current !== ctrl) return;
    running.current = null;
    setBusy(false);
    if (!res.ok) {
      if (res.error.kind !== 'cancelled') setError(res.error);
      return;
    }
    const parsed = parseReport(res.text);
    if (!parsed) {
      setError({ kind: 'cut' });
      return;
    }
    setDone({ ...parsed, model: modelName(cfg), at: new Date(), lang: language, input });
    setCopied(false);
  };

  const start = () => {
    // Khóa có thể vừa đổi ở trang Bác sĩ cây trong một tab khác
    const cfg = getUserAIConfig();
    setConfig(cfg);
    if (hasKey(cfg)) void run(cfg);
    else setModal(true);
  };
  const stop = () => {
    running.current?.abort();
    running.current = null;
    setBusy(false);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(article.current?.innerText ?? '');
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Section
      id="bao-cao"
      title={tx({ vi: 'Báo cáo chuyên sâu cho vườn của bạn', en: 'An in-depth report for your farm', zh: '为您的果园生成深度报告' })}
      intro={tx({
        vi: 'AI đọc các con số trên trang này cùng giá trong nước, giá thế giới, giá phân bón, rồi viết báo cáo có tình huống, rủi ro và việc nên làm. Bạn dùng API Key của mình, chi phí nếu có do Google hoặc OpenAI tính vào tài khoản đó.',
        en: 'AI reads the figures on this page along with local, world and fertilizer prices, then writes up scenarios, risks and next steps. You use your own API key, and any cost is billed to that account by Google or OpenAI.',
        zh: 'AI 会读取本页数字以及国内、国际和化肥价格，写出不同情形、风险和下一步建议。使用您自己的 API Key，如有费用，由 Google 或 OpenAI 计入该账户。',
      })}
    >
      <div className={`${CARD} space-y-5 p-5 sm:p-7`}>
        <label className={`block space-y-2 text-sm font-bold ${INK}`}>
          <span>{tx({ vi: 'Kể thêm về vườn hoặc điều bạn muốn hỏi (không bắt buộc)', en: 'Tell us about your farm or ask a question (optional)', zh: '介绍您的果园或想问的问题（选填）' })}</span>
          <textarea
            rows={3}
            maxLength={NOTE_LIMIT}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={tx({ vi: 'Ví dụ: 1,5 ha cà phê 8 năm tuổi ở Cư M\'gar, có nên giữ hàng tới tháng 3?', en: 'Example: 1.5 hectares of 8-year-old coffee in Dak Lak. Should I hold stock until March?', zh: '例如：多乐省1.5公顷8年树龄咖啡，是否应存货到三月？' })}
            className={`w-full rounded-xl border border-forest-900/20 bg-white px-3 py-2.5 text-base font-normal text-forest-950 placeholder:text-gray-500 dark:border-white/20 dark:bg-charcoal-900 dark:text-cream-50 dark:placeholder:text-gray-400 ${FOCUS}`}
          />
        </label>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {busy ? (
            <button type="button" onClick={stop} className={BTN_SECONDARY}>
              {tx({ vi: 'Dừng', en: 'Stop', zh: '停止' })}
            </button>
          ) : (
            <button type="button" onClick={start} className={BTN_PRIMARY}>
              {ready ? <Sparkles className="h-4 w-4" aria-hidden="true" /> : <KeyRound className="h-4 w-4" aria-hidden="true" />}
              {!ready
                ? tx({ vi: 'Nhập API Key để viết báo cáo', en: 'Add an API key to start', zh: '输入 API Key 开始' })
                : done
                  ? tx({ vi: 'Viết lại báo cáo', en: 'Write it again', zh: '重新生成' })
                  : tx({ vi: 'Viết báo cáo', en: 'Write the report', zh: '生成报告' })}
            </button>
          )}
          {ready && !busy && (
            <p className={`text-sm ${MUTED}`}>
              {modelName(config)}{' '}
              <button type="button" onClick={() => setModal(true)} className={`ml-2 ${LINK_BTN}`}>
                {tx({ vi: 'Đổi khóa hoặc mô hình', en: 'Change key or model', zh: '更换 Key 或模型' })}
              </button>
            </p>
          )}
          <p role="status" className={`text-base ${INK}`}>
            {busy && (
              <>
                <Loader2 className="mr-2 inline h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
                {tx({ vi: 'AI đang viết, có thể mất vài phút. Hãy giữ trang này mở.', en: 'The AI is writing. This can take a few minutes, so keep this page open.', zh: 'AI 正在撰写，可能需要几分钟，请不要关闭本页。' })}
              </>
            )}
          </p>
        </div>

        {error && (
          <p role="alert" className="text-base font-bold text-terracotta-700 dark:text-orange-300">
            {aiErrorText(error)}
          </p>
        )}

        <details onToggle={(e) => e.currentTarget.open && !context && void loadContext().then(setContext)}>
          <summary className={`min-h-[44px] cursor-pointer py-2.5 text-sm font-bold ${INK} ${FOCUS}`}>{tx({ vi: 'Xem dữ liệu sẽ gửi cho AI', en: 'See what is sent to the AI', zh: '查看将发送给 AI 的数据' })}</summary>
          <div className="mt-2 space-y-4 text-sm leading-relaxed">
            <p className={MUTED}>
              {ready
                ? tx({
                    vi: `Trình duyệt gửi phần bạn viết ở trên và các số liệu dưới đây thẳng tới ${company(config)}. Trang này không nhận khóa, câu hỏi hay báo cáo của bạn.`,
                    en: `Your browser sends your note above and the figures below straight to ${company(config)}. This site does not receive your key, note or report.`,
                    zh: `浏览器会将您填写的内容和以下数据直接发送给 ${company(config)}。本站不会收到您的 Key、问题或报告。`,
                  })
                : tx({
                    vi: 'Trình duyệt gửi phần bạn viết ở trên và các số liệu dưới đây thẳng tới Google hoặc OpenAI, tùy khóa bạn chọn. Trang này không nhận khóa, câu hỏi hay báo cáo của bạn.',
                    en: 'Your browser sends your note above and the figures below straight to Google or OpenAI, depending on your key. This site does not receive your key, note or report.',
                    zh: '浏览器会将您填写的内容和以下数据直接发送给 Google 或 OpenAI（取决于您的 Key）。本站不会收到您的 Key、问题或报告。',
                  })}
            </p>
            <div className="max-h-96 space-y-4 overflow-auto rounded-2xl bg-forest-50 p-4 dark:bg-white/5 sm:p-5" tabIndex={0} role="group" aria-label={tx({ vi: 'Dữ liệu gửi cho AI', en: 'Data sent to the AI', zh: '发送给 AI 的数据' })}>
              {[facts, ...(context ?? [])].filter((g) => g.lines.length > 0).map((g) => (
                <div key={g.title}>
                  <p className={`font-bold ${INK}`}>{g.title}</p>
                  <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300">
                    {g.lines.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </details>
      </div>

      {done && (
        <div className={`${CARD} space-y-8 p-5 sm:p-8`}>
          {(done.input !== input || done.lang !== language) && (
            <p className="text-base font-bold text-terracotta-700 dark:text-orange-300">
              {tx({ vi: 'Số liệu hoặc câu hỏi đã đổi sau khi viết báo cáo này. Bấm "Viết lại báo cáo" để cập nhật.', en: 'The figures, question or language changed after this report was written. Choose "Write it again" to update it.', zh: '生成报告后，数据或问题已更改。点击“重新生成”即可更新。' })}
            </p>
          )}
          {done.filtered && (
            <p className={`text-base ${MUTED}`}>
              {tx({ vi: 'Trang đã bỏ vài mục vì có nhắc tới thuốc hóa học mà chúng tôi không khuyên dùng.', en: 'Some items were removed because they mentioned chemical pesticides we do not recommend.', zh: '部分条目因提及我们不推荐的化学农药而被移除。' })}
            </p>
          )}
          <article ref={article} lang={done.lang} className="space-y-8">
            <ReportView done={done} />
          </article>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => void copy()} className={BTN_SECONDARY}>
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              {copied ? tx({ vi: 'Đã chép', en: 'Copied', zh: '已复制' }) : tx({ vi: 'Chép nội dung', en: 'Copy text', zh: '复制内容' })}
            </button>
            <button type="button" onClick={() => article.current && printArticle(article.current, done.report.title)} className={BTN_SECONDARY}>
              <Printer className="h-4 w-4" aria-hidden="true" />
              {tx({ vi: 'In hoặc lưu PDF', en: 'Print or save as PDF', zh: '打印或保存 PDF' })}
            </button>
          </div>
        </div>
      )}

      {modal && createPortal(
        <Suspense fallback={null}>
          <AIKeyModal isOpen purpose="report" onClose={() => setModal(false)} onConfigSaved={() => setConfig(getUserAIConfig())} />
        </Suspense>,
        document.body,
      )}
    </Section>
  );
};
