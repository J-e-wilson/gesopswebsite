import type { ElementType, ReactNode } from 'react';

/**
 * The four content-width tiers this site has organically settled into,
 * finally made explicit instead of each page hand-picking a max-w-*:
 *   - prose: reading-width text (hero copy, page intros, a timeline column)
 *   - list:  a single-column list of rows (document libraries, news list)
 *   - table: denser multi-column content (data tables, 2-col card grids)
 *   - wide:  multi-column grids and the header/footer shell (3+ columns)
 */
const SIZES = {
  prose: 'max-w-3xl',
  list: 'max-w-4xl',
  table: 'max-w-5xl',
  wide: 'max-w-7xl',
} as const;

export type ContainerSize = keyof typeof SIZES;

interface ContainerProps {
  size?: ContainerSize;
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

export function Container({ size = 'wide', as: As = 'div', className, children }: ContainerProps) {
  return <As className={['relative mx-auto px-4 sm:px-6 lg:px-8', SIZES[size], className].filter(Boolean).join(' ')}>{children}</As>;
}
