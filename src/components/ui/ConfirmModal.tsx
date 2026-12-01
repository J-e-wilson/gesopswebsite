import type { ReactNode } from 'react';
import { Modal } from './Modal';
import { Button } from './Button';

interface ConfirmModalProps {
  open: boolean;
  title: string;
  children: ReactNode;
  confirmLabel: string;
  busyLabel?: string;
  cancelLabel?: string;
  /** Destructive actions (deletes) get a red confirm button instead of the brand primary one. */
  danger?: boolean;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Shared yes/no confirmation dialog — the pattern the sign-out confirmation
 * established, generalized so every destructive action (deleting a record,
 * discarding it, or anything else that needs a "are you sure?") uses the
 * same real modal instead of the browser's native `confirm()`.
 */
export function ConfirmModal({ open, title, children, confirmLabel, busyLabel, cancelLabel = 'Cancel', danger, busy, onConfirm, onCancel }: ConfirmModalProps) {
  return (
    <Modal open={open} onClose={onCancel} title={title}>
      <div className="text-sm leading-relaxed text-gray-600">{children}</div>
      <div className="mt-6 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={busy}
          className="rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition-colors duration-150 ease-emil-out hover:text-ink disabled:opacity-60"
        >
          {cancelLabel}
        </button>
        {danger ? (
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className="rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-[transform,background-color] duration-150 ease-emil-out active:scale-[0.97] hover:bg-red-700 disabled:opacity-60"
          >
            {busy ? (busyLabel ?? confirmLabel) : confirmLabel}
          </button>
        ) : (
          <Button type="button" onClick={onConfirm} disabled={busy}>
            {busy ? (busyLabel ?? confirmLabel) : confirmLabel}
          </Button>
        )}
      </div>
    </Modal>
  );
}
