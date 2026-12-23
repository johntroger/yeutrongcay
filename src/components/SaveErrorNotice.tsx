import { useEffect, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { onSaveError } from '../services/authFetch.ts';
import { tx } from '../utils/localeUtils.ts';

const VISIBLE_MS = 8000;

/** Báo cho người dùng biết một thay đổi chưa lưu được, ở bất kỳ trang nào */
export function SaveErrorNotice() {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let timer = 0;
    const off = onSaveError((next) => {
      setMessage(next);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setMessage(null), VISIBLE_MS);
    });
    return () => {
      off();
      window.clearTimeout(timer);
    };
  }, []);

  if (!message) return null;
  return (
    <div
      role="alert"
      className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-[80] w-[calc(100%-2rem)] max-w-md bg-amber-50 dark:bg-charcoal-900 text-amber-950 dark:text-amber-100 border border-amber-400 px-4 py-3 rounded-2xl shadow-xl flex items-start gap-2.5 text-sm font-medium"
    >
      <AlertTriangle className="w-4 h-4 mt-0.5 text-amber-600 dark:text-amber-400 shrink-0" />
      <span className="flex-1">{message}</span>
      <button
        type="button"
        onClick={() => setMessage(null)}
        aria-label={tx({ vi: 'Đóng thông báo', en: 'Dismiss', zh: '关闭' })}
        className="shrink-0 p-0.5 text-amber-800 dark:text-amber-200 hover:opacity-70"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
