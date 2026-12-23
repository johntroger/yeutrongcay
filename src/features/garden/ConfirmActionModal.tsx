import React from 'react';
import type { ConfirmDialogState } from './types.ts';
import { BTN_PRIMARY, BTN_SECONDARY, FOCUS, MUTED } from '../calendar/shared.tsx';
import { ModalShell } from './careUi.tsx';
import { tx } from '../../utils/localeUtils.ts';

interface ConfirmActionModalProps {
  dialog: ConfirmDialogState | null;
  onClose: () => void;
}

export const ConfirmActionModal: React.FC<ConfirmActionModalProps> = ({ dialog, onClose }) => {
  if (!dialog) return null;
  return (
    <ModalShell title={dialog.title} label={dialog.title} onClose={onClose}>
      <div className="space-y-5">
        <p className={`text-base leading-relaxed ${MUTED}`}>{dialog.message}</p>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className={BTN_SECONDARY}>{tx({ vi: 'Hủy', en: 'Cancel', zh: '取消' })}</button>
          <button
            type="button"
            onClick={() => {
              dialog.onConfirm();
              onClose();
            }}
            className={
              dialog.tone === 'primary'
                ? BTN_PRIMARY
                : `inline-flex min-h-[44px] items-center justify-center rounded-xl bg-terracotta-700 px-4 text-sm font-bold text-white hover:bg-terracotta-600 ${FOCUS}`
            }
          >
            {dialog.confirmLabel}
          </button>
        </div>
      </div>
    </ModalShell>
  );
};
