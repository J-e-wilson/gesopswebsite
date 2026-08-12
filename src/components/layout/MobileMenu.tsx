import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { LinkButton } from '../ui/Button';
import { EASE_DRAWER, EASE_IN_OUT, EASE_OUT, DUR, staggerContainer, staggerItem } from '../../lib/motion';
import { corporateLinks, resourceLinks, MEMBER_PORTAL_URL, type NavLink } from '../../lib/nav';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

function MobileAccordion({ label, items, onNavigate }: { label: string; items: NavLink[]; onNavigate: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 font-medium text-gray-700 transition-colors duration-150 ease-emil-out hover:bg-brand-50"
        aria-expanded={open}
      >
        {label}
        <svg
          className="h-4 w-4 transition-transform duration-200 ease-emil-out"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE_IN_OUT }}
            className="overflow-hidden pl-4"
          >
            <div className="space-y-1 py-1">
              {items.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={onNavigate}
                  className="block rounded-lg px-3 py-2 text-sm text-gray-600 transition-colors duration-150 ease-emil-out hover:bg-brand-50"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Right-side drawer. Uses framer-motion's iOS-like drawer curve on the way in
 * and a snappier plain ease-out on the way out — pressing/opening can take its
 * time, but dismissal should always feel instant.
 */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-brand-950/50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.drawerClose, ease: EASE_OUT }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-sm flex-col bg-white shadow-2xl lg:hidden"
            initial={{ x: '100%' }}
            animate={{ x: 0, transition: { duration: DUR.drawerOpen, ease: EASE_DRAWER } }}
            exit={{ x: '100%', transition: { duration: DUR.drawerClose, ease: EASE_OUT } }}
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4">
              <span className="font-display font-bold text-brand-900">Menu</span>
              <button
                type="button"
                onClick={onClose}
                className="-mr-2.5 flex h-11 w-11 items-center justify-center rounded-md text-gray-700 transition-[transform,background-color] duration-150 ease-emil-out active:scale-[0.94] hover:bg-gray-100"
                aria-label="Close menu"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <motion.nav
              className="flex-1 space-y-1 overflow-y-auto px-4 py-4"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              aria-label="Mobile"
            >
              <motion.div variants={staggerItem}>
                <a href="#" onClick={onClose} className="block rounded-lg px-3 py-2.5 font-medium text-gray-700 transition-colors duration-150 ease-emil-out hover:bg-brand-50">
                  Home
                </a>
              </motion.div>
              <motion.div variants={staggerItem}>
                <MobileAccordion label="Corporate" items={corporateLinks} onNavigate={onClose} />
              </motion.div>
              <motion.div variants={staggerItem}>
                <a href="#news" onClick={onClose} className="block rounded-lg px-3 py-2.5 font-medium text-gray-700 transition-colors duration-150 ease-emil-out hover:bg-brand-50">
                  News
                </a>
              </motion.div>
              <motion.div variants={staggerItem}>
                <MobileAccordion label="Resources" items={resourceLinks} onNavigate={onClose} />
              </motion.div>
              <motion.div variants={staggerItem}>
                <a href="#support" onClick={onClose} className="block rounded-lg px-3 py-2.5 font-medium text-gray-700 transition-colors duration-150 ease-emil-out hover:bg-brand-50">
                  Contact
                </a>
              </motion.div>
            </motion.nav>

            <div className="space-y-2 border-t border-gray-100 p-4">
              <LinkButton href="#ussd" variant="outline" onClick={onClose} className="w-full">
                USSD Register
              </LinkButton>
              <LinkButton href={MEMBER_PORTAL_URL} onClick={onClose} className="w-full">
                Member Portal Login
              </LinkButton>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
