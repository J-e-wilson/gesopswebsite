import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { ReactNode } from 'react';
import { EASE_OUT, SPRING_SHEET_IN, SPRING_UI } from '../../lib/motion';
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
  /**
   * `default`: titled header bar above padded, scrolling content (forms,
   * confirmations, legal text). `bare`: no header bar; the title is kept for
   * screen readers only, a floating close button sits top-right, and the
   * children own the whole panel edge to edge (e.g. a profile with a photo).
   */
  variant?: 'default' | 'bare';
  /** Panel width on larger screens. */
  size?: 'md' | 'lg';
}

const isPhone = () => typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches;

function CloseIcon() {
  return (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

/**
 * Shared dialog: a softly blurred scrim and a card that springs in (the user
 * directly triggered this) and fades out quickly. On phones it is a bottom
 * sheet that rises from the screen edge, with a grab handle; from `sm` up a
 * centred card. Contains focus the same way MobileMenu does: focus moves in
 * on open, Tab wraps inside the panel, Escape and the backdrop both close and
 * hand focus back to whatever opened it.
 */
export function Modal({ open, onClose, title, children, variant = 'default', size = 'md' }: ModalProps) {
  const reduced = useReducedMotionSafe();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const sheet = open && isPhone();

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

  const initial = reduced ? { opacity: 0 } : sheet ? { opacity: 1, y: '100%' } : { opacity: 0, scale: 0.96, y: 12 };
  const enter = reduced ? { duration: 0.2, ease: EASE_OUT } : sheet ? SPRING_SHEET_IN : SPRING_UI;
  const exit = reduced
    ? { opacity: 0 }
    : sheet
      ? { y: '100%', transition: { duration: 0.22, ease: EASE_OUT } }
      : { opacity: 0, scale: 0.98, transition: { duration: 0.15, ease: EASE_OUT } };

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[80] bg-brand-950/55 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            aria-hidden="true"
          />
          <div
            className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              className={`relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl ring-1 ring-ink/5 sm:max-h-[85vh] sm:rounded-2xl ${
                size === 'lg' ? 'sm:max-w-4xl' : 'sm:max-w-2xl'
              }`}
              initial={initial}
              animate={{ opacity: 1, scale: 1, y: 0, transition: enter }}
              exit={exit}
            >
              {/* Grab handle: the cue that this is a sheet on phones. */}
              <div className="flex shrink-0 justify-center pb-1 pt-2.5 sm:hidden" aria-hidden="true">
                <span className="h-1 w-10 rounded-full bg-gray-300" />
              </div>

              {variant === 'default' ? (
                <>
                  <div className="flex shrink-0 items-center justify-between gap-4 border-b border-gray-100 px-5 py-3.5 sm:px-6 sm:py-4">
                    <h2 id="modal-title" className="font-display text-lg font-bold tracking-tight text-ink">
                      {title}
                    </h2>
                    <button
                      ref={closeButtonRef}
                      type="button"
                      onClick={onClose}
                      className="-mr-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-gray-500 transition-[transform,background-color,color] duration-150 ease-emil-out hover:bg-gray-100 hover:text-ink active:scale-[0.94]"
                      aria-label="Close"
                    >
                      <CloseIcon />
                    </button>
                  </div>
                  <div tabIndex={0} className="overflow-y-auto px-5 py-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500 sm:px-6 sm:py-6">
                    {children}
                  </div>
                </>
              ) : (
                <>
                  <h2 id="modal-title" className="sr-only">
                    {title}
                  </h2>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={onClose}
                    className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm ring-1 ring-ink/10 backdrop-blur transition-[transform,background-color] duration-150 ease-emil-out hover:bg-white active:scale-[0.94] sm:right-4 sm:top-4"
                    aria-label="Close"
                  >
                    <CloseIcon />
                  </button>
                  <div tabIndex={-1} className="min-h-0 flex-1 overflow-y-auto overscroll-contain outline-none">
                    {children}
                  </div>
                </>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
}
