import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import type { ConfirmDialogState } from './types.ts';
import { tx } from '../../utils/localeUtils.ts';

interface ConfirmActionModalProps {
  dialog: ConfirmDialogState | null;
  onClose: () => void;
  isEn: boolean;
}

export const ConfirmActionModal: React.FC<ConfirmActionModalProps> = ({
  dialog,
  onClose,
  isEn: _isEn
}) => {
  if (!dialog) return null;

  const isDanger = dialog.tone !== 'primary';

  return (
    <div
      className="fixed inset-0 z-50 bg-forest-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-charcoal-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-forest-100 dark:border-forest-800 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                isDanger
                  ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400'
                  : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
              }`}
            >
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-base font-serif font-bold text-forest-950 dark:text-cream-50">
              {dialog.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-stone-400 hover:text-stone-700 dark:hover:text-cream-100 hover:bg-forest-50 dark:hover:bg-charcoal-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-forest-700 dark:text-forest-300 leading-relaxed">
          {dialog.message}
        </p>

        <div className="pt-2 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-forest-200 dark:border-forest-700 text-xs font-semibold text-forest-800 dark:text-forest-200 hover:bg-forest-50 dark:hover:bg-charcoal-800 cursor-pointer"
          >
            {tx({ vi: "Hủy bỏ", en: "Cancel", zh: "取消" })}
          </button>
          <button
            type="button"
            onClick={() => {
              dialog.onConfirm();
              onClose();
            }}
            className={`px-5 py-2 rounded-xl text-xs font-bold text-white shadow-sm cursor-pointer transition ${
              isDanger
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-forest-900 hover:bg-forest-950 dark:bg-emerald-600 dark:hover:bg-emerald-500'
            }`}
          >
            {dialog.confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
