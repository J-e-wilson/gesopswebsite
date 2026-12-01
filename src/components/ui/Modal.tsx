import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { ReactNode } from 'react';
import { EASE_OUT, SPRING_UI } from '../../lib/motion';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

// Cast: `inert` isn't in React's DOM attribute typings yet, but is a real,
// widely-supported HTML attribute — the only thing that both hides an element
// from assistive tech AND blocks it from focus/click in one property.
type InertElement = HTMLElement & { inert: boolean };

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

/**
 * Generic centered dialog — dimming scrim + a card that springs in (the user
 * directly triggered this), fades out quickly on close. Contains focus the
 * same way MobileMenu does: focus moves in on open, Tab wraps inside the
 * panel, Escape and the backdrop both close and hand focus back to whatever
 * opened it.
 */
export function Modal({ open, onClose, title, children }: ModalProps) {
  const reduced = useReducedMotionSafe();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previouslyFocused.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    // The app root stays rendered (and, with body scroll locked, visually
    // frozen mid-scroll behind the dimming scrim) for as long as the dialog
    // is open — inert removes it from focus and the accessibility tree
    // entirely instead of leaving dimmed, unreadable text still exposed.
    const appRoot = document.getElementById('root') as InertElement | null;
    if (appRoot) appRoot.inert = true;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      if (appRoot) appRoot.inert = false;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused.current?.focus();
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[80] bg-brand-950/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            aria-hidden="true"
          />
          <div
            className="fixed inset-0 z-[90] flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0, transition: reduced ? { duration: 0.2, ease: EASE_OUT } : SPRING_UI }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98, transition: { duration: 0.15, ease: EASE_OUT } }}
            >
              <div className="flex shrink-0 items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-6">
                <h2 id="modal-title" className="font-display text-lg font-bold text-ink">
                  {title}
                </h2>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  className="-mr-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-gray-500 transition-[transform,background-color] duration-150 ease-emil-out active:scale-[0.94] hover:bg-gray-100"
                  aria-label="Close"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div tabIndex={0} className="overflow-y-auto px-5 py-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500 sm:px-6 sm:py-6">
                {children}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
}
