import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState } from 'react';
import type { FocusEvent, KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { popoverScale } from '../../lib/motion';
import type { NavLink } from '../../lib/nav';

const ITEM_CLASSES = 'block px-4 py-2 text-sm text-gray-700 transition-colors duration-150 ease-emil-out hover:bg-brand-50 hover:text-brand-700';

interface NavDropdownProps {
  label: string;
  items: NavLink[];
  /** Overrides the trigger's idle/hover text color — e.g. white tones when
   * the header hosting it is blended transparently over a dark background. */
  triggerClassName?: string;
}

/**
 * Origin-aware popover: scales in from the trigger's top-left corner (never
 * from center, never from scale(0)), opens on hover or keyboard focus, and
 * closes on Escape or when focus/pointer leaves the trigger+panel group.
 */
export function NavDropdown({ label, items, triggerClassName }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
  }

  function handleBlur(e: FocusEvent<HTMLDivElement>) {
    if (!containerRef.current?.contains(e.relatedTarget as Node)) {
      close();
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'Escape') {
      close();
      triggerRef.current?.focus();
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={close}
      onFocus={() => setOpen(true)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={triggerRef}
        type="button"
        className={`flex items-center gap-1 border-b-2 px-3 py-2 text-[13px] font-medium tracking-wide transition-colors duration-150 ease-emil-out ${triggerClassName ?? 'border-transparent text-gray-600 hover:text-brand-700'}`}
        aria-expanded={open}
        aria-haspopup="true"
      >
        {label}
        <svg
          className="h-3.5 w-3.5 transition-transform duration-200 ease-emil-out"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute left-0 top-full z-20 w-56 pt-2"
            style={{ transformOrigin: 'top left' }}
            variants={popoverScale}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="material rounded-xl border border-white/60 bg-white/80 py-2 shadow-lg backdrop-blur-xl backdrop-saturate-[1.8]">
              {items.map((item) =>
                item.external ? (
                  <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className={ITEM_CLASSES}>
                    {item.label}
                  </a>
                ) : (
                  <Link key={item.label} to={item.href} className={ITEM_CLASSES}>
                    {item.label}
                  </Link>
                ),
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
