import React, { useEffect, useRef, useState } from 'react';
import { Calculator } from 'lucide-react';
import { type AlgoSpec, type Block, type ReportDoc, type Setting, chance, missingOf } from '../../engines/report/algo/kit.ts';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { BTN_PRIMARY, CARD, FOCUS, MUTED, formatDate } from '../calendar/shared.tsx';
import { INPUT } from '../market/fields.tsx';
import { num } from '../simulation/format.ts';
import { tx } from '../../utils/localeUtils.ts';
import { ALERT, BODY, INK, Part, SaveBar } from './reportParts.tsx';

const TONE = { good: 'text-herbal-700 dark:text-herbal-500', watch: 'text-terracotta-700 dark:text-orange-300', bad: 'text-terracotta-700 dark:text-orange-300' };

/** Giữ số và đơn vị trên cùng một dòng trong ô hẹp */
const keepUnits = (s: string): string => s.replace(/(\d) (triệu đồng|million VND|đ\/kg|VND\/kg|kg)/g, (_, d: string, unit: string) => `${d}\u00a0${unit.replace(' ', '\u00a0')}`);

const BlockView: React.FC<{ block: Block }> = ({ block: b }) => {
  if (b.kind === 'text') return <p className={`max-w-3xl ${BODY}`}>{b.text}</p>;
  if (b.kind === 'list') {
    const Tag = b.ordered ? 'ol' : 'ul';
    return (
      <Tag className={`max-w-3xl space-y-2 pl-5 ${b.ordered ? 'list-decimal' : 'list-disc'} ${BODY}`}>
        {b.items.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </Tag>
    );
  }
  if (b.kind === 'sources')
    return (
      <ul className={`max-w-3xl space-y-1 text-sm ${MUTED}`}>
        {b.items.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className={`underline underline-offset-2 ${FOCUS}`}>
              {s.name}
            </a>
          </li>
        ))}
      </ul>
    );
  if (b.kind === 'table')
    return (
      <div className="overflow-x-auto" tabIndex={0} role="group" aria-label={b.head.join(', ')}>
        <table className={`w-full text-left text-sm sm:text-base ${b.head.length > 3 && b.rows.some((r) => r.some((c) => c.length > 12)) ? 'min-w-[620px]' : ''}`}>
          <thead>
            <tr>
              {b.head.map((h) => (
                <th key={h} scope="col" className={`border-b border-forest-900/20 py-2 pr-3 align-bottom font-bold dark:border-white/20 sm:pr-6 ${INK}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.rows.map((r, i) => (
              <tr key={i} className="border-b border-forest-100 last:border-0 dark:border-white/10">
                {r.map((c, j) =>
                  j === 0 ? (
                    <th key={j} scope="row" className={`py-2.5 pr-3 align-top font-normal sm:pr-6 ${INK}`}>
                      {c}
                    </th>
                  ) : (
                    <td key={j} className="py-2.5 pr-3 align-top tabular-nums text-gray-700 dark:text-gray-300 sm:pr-6">
                      {keepUnits(c)}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  const max = Math.max(...b.bars.map((x) => x.pct));
  return (
    <div className="max-w-3xl space-y-3">
      <p className={`text-sm ${MUTED}`}>{b.label}</p>
      <table className="w-full table-fixed text-left text-sm tabular-nums sm:text-base">
        <tbody>
          {b.bars.map((x) => (
            <tr key={x.label}>
              <th scope="row" className={`w-[38%] py-1 pr-3 font-normal ${INK}`} style={{ width: '38%' }}>
                {x.label}
              </th>
              <td className="py-1 pr-3">
                <div data-bar="" data-loss={x.loss ? '' : undefined} className={`h-0 border-t-[18px] ${x.loss ? 'border-terracotta-600 dark:border-terracotta-500' : 'border-herbal-600'}`} style={{ width: `${Math.max(1, (x.pct / max) * 100)}%` }} />
              </td>
              <td className={`w-20 py-1 text-right font-bold ${INK}`} style={{ width: '5rem' }}>
                {chance(x.pct)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const DocView: React.FC<{ doc: ReportDoc }> = ({ doc }) => (
  <>
    <div className="space-y-2">
      <h3 className={`text-balance font-serif text-2xl font-bold sm:text-3xl ${INK}`}>{doc.title}</h3>
      <p className={`text-sm ${MUTED}`}>{doc.meta}</p>
    </div>
    <div className="max-w-3xl space-y-2">
      <p data-headline="" className={`text-xl font-bold ${doc.level ? TONE[doc.level] : INK}`}>{doc.headline}</p>
      <p className={`text-lg leading-relaxed ${INK}`}>{doc.summary}</p>
    </div>
    <table className="w-full max-w-3xl text-left">
      <tbody>
        {doc.figures.map((f) => (
          <tr key={f.label} className="border-b border-forest-100 dark:border-white/10">
            <th scope="row" className={`py-2.5 pr-4 text-base font-normal ${MUTED}`}>
              {f.label}
            </th>
            <td className={`py-2.5 text-right text-lg font-bold tabular-nums sm:text-xl ${INK}`}>{keepUnits(f.value)}</td>
          </tr>
        ))}
      </tbody>
    </table>
    {doc.parts.map((p) => (
      <Part key={p.title} title={p.title}>
        {p.blocks.map((b, i) => (
          <BlockView key={i} block={b} />
        ))}
      </Part>
    ))}
    <p className={`max-w-3xl text-sm leading-relaxed ${MUTED}`}>{doc.footer}</p>
  </>
);

const PctInput: React.FC<{ label: string; value: number; min?: number; max: number; unit?: string; onChange: (n: number) => void }> = ({ label, value, min = 0, max, unit = '%', onChange }) => (
  <label className={`flex flex-col justify-end gap-1.5 text-sm ${INK}`}>
    <span>
      {label}
      {unit && ` (${unit})`}
    </span>
    <input inputMode="numeric" autoComplete="off" value={max > 999 ? num(value) : value} onChange={(e) => onChange(Math.max(min, Math.min(max, Number(e.target.value.replace(/\D/g, '').slice(0, Math.max(3, String(max).length))))))} className={INPUT} />
  </label>
);

type Edits = Record<string, { down?: number; up?: number; value?: number }>;
const applyEdits = (settings: Setting[], edits: Edits): Setting[] => settings.map((s) => ({ ...s, ...edits[s.key] }) as Setting);

interface Done {
  doc: ReportDoc;
  at: Date;
  lang: string;
  /** Số liệu lúc tính, để biết báo cáo có còn khớp với trang không */
  input: string;
}

export const AlgorithmReport: React.FC<{ spec: AlgoSpec }> = ({ spec }) => {
  const { language } = useLanguage();
  const [edits, setEdits] = useState<Edits>({});
  const [owner, setOwner] = useState('');
  const [done, setDone] = useState<Done | null>(null);
  const article = useRef<HTMLElement>(null);
  // Đổi cây thì khoảng dao động của cây cũ không còn đúng
  useEffect(() => setEdits({}), [spec.resetKey]);

  const settings = applyEdits(spec.settings, edits);
  const missing = missingOf(spec, settings);
  const edit = (key: string, change: Edits[string]) => setEdits({ ...edits, [key]: { ...edits[key], ...change } });
  const input = JSON.stringify([spec.inputs, settings.map((s) => (s.kind === 'number' ? s.value : [s.down, s.up])), owner.trim()]);
  const unit = (s: Setting) => (s.kind === 'spread' && s.mode === 'points' ? tx({ vi: 'điểm %', en: 'points', zh: '百分点' }) : '%');

  const run = () => {
    const at = new Date();
    const by = owner.trim();
    const day = formatDate(at, true);
    const doc: ReportDoc = {
      ...spec.build(settings, spec.inputs),
      meta: [
        by,
        tx({ vi: `Tính bằng thuật toán ngày ${day} trên yeutrongcay.com`, en: `Calculated on ${day} at yeutrongcay.com`, zh: `${day}由 yeutrongcay.com 算法计算` }),
      ].filter(Boolean).join(' · '),
      footer: spec.text?.footer ?? tx({
        vi: 'Báo cáo là phép thử theo giả định, không phải dự báo giá hay lời khuyên đầu tư. Hãy đối chiếu với thực tế vườn của bạn trước khi quyết định.',
        en: 'This report tests assumptions. It is not a price forecast or investment advice. Check it against conditions on your farm before you decide.',
        zh: '本报告基于假设测试，不是价格预测或投资建议。做决定前请结合您果园的实际情况核对。',
      }),
    };
    setDone({ doc, at, lang: language, input });
  };

  return (
    <div className="space-y-5">
      <div className={`${CARD} space-y-6 p-5 sm:p-7`}>
        <div className="space-y-1">
          <h3 className={`text-lg font-bold ${INK}`}>{spec.text?.askTitle ?? tx({ vi: 'Các con số có thể lệch bao nhiêu?', en: 'How far could the figures move?', zh: '这些数字可能偏离多少？' })}</h3>
          <p className={`max-w-3xl text-base ${MUTED}`}>
            {spec.text?.askIntro ?? tx({ vi: 'Báo cáo lấy số bạn nhập ở trên rồi thử hàng nghìn trường hợp trong các khoảng này. Sửa lại nếu bạn biết rõ hơn.', en: 'The report takes the figures you entered above and tests thousands of cases within these ranges. Change them if you know better.', zh: '报告以您在上方填写的数字为基础，在以下范围内测试数千种情形。如您更了解情况，可自行修改。' })}
          </p>
        </div>
        {spec.picker && (
          <label className={`flex max-w-md flex-col gap-2 text-base font-bold ${INK}`}>
            {spec.picker.label}
            <select value={spec.picker.value} onChange={(e) => spec.picker?.onPick(e.target.value)} className={INPUT}>
              {spec.picker.options.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        )}
        <div className="grid gap-x-10 gap-y-6 lg:grid-cols-2">
          {settings.map((s) => (
            <fieldset key={s.key} className="min-w-0 space-y-2">
              <legend className={`text-base font-bold ${INK}`}>{s.label}</legend>
              {s.kind === 'spread' ? (
                <div className="grid grid-cols-2 gap-3">
                  <PctInput label={tx({ vi: 'Thấp hơn tới', en: 'Lower by up to', zh: '最多低' })} unit={unit(s)} value={s.down} max={s.maxDown} onChange={(down) => edit(s.key, { down })} />
                  <PctInput label={tx({ vi: 'Cao hơn tới', en: 'Higher by up to', zh: '最多高' })} unit={unit(s)} value={s.up} max={s.maxUp} onChange={(up) => edit(s.key, { up })} />
                </div>
              ) : (
                <PctInput label={s.max > 999 ? s.unit : tx({ vi: `Từ ${s.min} đến ${s.max}`, en: `From ${s.min} to ${s.max}`, zh: `${s.min}至${s.max}` })} unit={s.max > 999 ? '' : s.unit} value={s.value} min={s.min} max={s.max} onChange={(value) => edit(s.key, { value })} />
              )}
              <p className={`text-sm leading-relaxed ${MUTED}`}>{s.why}</p>
            </fieldset>
          ))}
          <label className={`block space-y-2 text-base font-bold ${INK}`}>
            <span>{tx({ vi: 'Tên vườn hoặc người lập (không bắt buộc)', en: 'Farm or author name (optional)', zh: '果园或填报人名称（选填）' })}</span>
            <input value={owner} maxLength={80} onChange={(e) => setOwner(e.target.value)} className={INPUT} />
            <span className={`block text-sm font-normal ${MUTED}`}>{tx({ vi: 'Chỉ in lên báo cáo, không gửi đi đâu.', en: 'Printed on the report only, never sent anywhere.', zh: '仅显示在报告上，不会发送到任何地方。' })}</span>
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <button type="button" onClick={run} disabled={missing !== null} className={`${BTN_PRIMARY} disabled:cursor-not-allowed disabled:opacity-50`}>
            <Calculator className="h-4 w-4" aria-hidden="true" />
            {done ? tx({ vi: 'Phân tích lại', en: 'Analyse again', zh: '重新分析' }) : tx({ vi: 'Phân tích và lập báo cáo', en: 'Analyse and build the report', zh: '分析并生成报告' })}
          </button>
          {missing && <p className={`text-base ${INK}`}>{missing}</p>}
        </div>
      </div>

      {done && (
        <div className={`${CARD} space-y-8 p-5 sm:p-8`}>
          {(done.input !== input || done.lang !== language) && (
            <p role="status" className={ALERT}>
              {tx({ vi: 'Số liệu đã đổi sau khi lập báo cáo này. Bấm "Phân tích lại" để cập nhật.', en: 'The figures or language changed after this report was built. Choose "Analyse again" to update it.', zh: '生成报告后数据已更改。点击“重新分析”即可更新。' })}
            </p>
          )}
          <SaveBar key={done.at.getTime()} article={article} doc={() => done.doc} slug={spec.slug} at={done.at} />
          <article ref={article} lang={done.lang} className="space-y-8">
            <DocView doc={done.doc} />
          </article>
        </div>
      )}
    </div>
  );
};
