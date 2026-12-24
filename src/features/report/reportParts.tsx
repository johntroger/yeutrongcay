import React, { useState } from 'react';
import { Check, Copy, Download, Loader2, Printer } from 'lucide-react';
import type { ReportDoc } from '../../engines/report/algo/kit.ts';
import { BTN_PRIMARY, BTN_SECONDARY, MUTED } from '../calendar/shared.tsx';
import { tx } from '../../utils/localeUtils.ts';
import { fileName, printArticle, saveBlob, toDocx } from './reportFile.ts';

export const INK = 'text-forest-950 dark:text-cream-50';
export const BODY = 'text-base leading-relaxed text-gray-700 dark:text-gray-300';
export const ALERT = 'text-base font-bold text-terracotta-700 dark:text-orange-300';

export const Part: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="space-y-4">
    <h4 className={`text-xl font-bold ${INK}`}>{title}</h4>
    {children}
  </div>
);

/** Tải Word, in hoặc lưu PDF, chép chữ. Báo cáo chỉ nằm trên máy người dùng */
export const SaveBar: React.FC<{ article: React.RefObject<HTMLElement | null>; doc: () => ReportDoc; slug: string; at: Date }> = ({ article, doc, slug, at }) => {
  const [state, setState] = useState<'idle' | 'making' | 'saved' | 'failed'>('idle');
  const [copied, setCopied] = useState(false);
  const save = async () => {
    setState('making');
    try {
      saveBlob(await toDocx(doc()), fileName(slug, at));
      setState('saved');
    } catch {
      setState('failed');
    }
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
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => void save()} disabled={state === 'making'} className={BTN_PRIMARY}>
          {state === 'making' ? <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" /> : <Download className="h-4 w-4" aria-hidden="true" />}
          {tx({ vi: 'Tải file Word', en: 'Download Word file', zh: '下载 Word 文件' })}
        </button>
        <button type="button" onClick={() => article.current && printArticle(article.current, doc().title)} className={BTN_SECONDARY}>
          <Printer className="h-4 w-4" aria-hidden="true" />
          {tx({ vi: 'In hoặc lưu PDF', en: 'Print or save as PDF', zh: '打印或保存 PDF' })}
        </button>
        <button type="button" onClick={() => void copy()} className={BTN_SECONDARY}>
          {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          {copied ? tx({ vi: 'Đã chép', en: 'Copied', zh: '已复制' }) : tx({ vi: 'Chép nội dung', en: 'Copy text', zh: '复制内容' })}
        </button>
      </div>
      <p role="status" className={state === 'failed' ? ALERT : `text-sm ${MUTED}`}>
        {state === 'failed'
          ? tx({ vi: 'Chưa tạo được file. Hãy kiểm tra kết nối mạng rồi thử lại, hoặc dùng nút In hoặc lưu PDF.', en: 'The file could not be created. Check your connection and try again, or use Print or save as PDF.', zh: '未能生成文件。请检查网络后重试，或使用“打印或保存 PDF”。' })
          : state === 'saved'
            ? tx({ vi: 'File nằm trong thư mục Tải về trên máy bạn.', en: 'The file is in the Downloads folder on your device.', zh: '文件已保存到您设备的“下载”文件夹。' })
            : tx({ vi: 'Trang không giữ bản nào. Hãy lưu về máy trước khi rời trang.', en: 'We do not keep a copy. Save it to your device before you leave.', zh: '本站不保留副本，请在离开前保存到您的设备。' })}
      </p>
    </div>
  );
};
