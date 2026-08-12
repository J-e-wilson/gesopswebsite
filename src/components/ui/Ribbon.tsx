import type { ReactNode } from 'react';

/**
 * Notched banner shape — echoes the ribbon on the GESOPS crest ("Our
 * Pension; Our Future") — used for the regulatory badge instead of a
 * generic rounded pill.
 */
export function Ribbon({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={['inline-flex items-center gap-2 py-2 pl-4 pr-5', className].filter(Boolean).join(' ')}
      style={{ clipPath: 'polygon(0% 0%, 100% 0%, 96% 50%, 100% 100%, 0% 100%, 4% 50%)' }}
    >
      {children}
    </span>
  );
}
