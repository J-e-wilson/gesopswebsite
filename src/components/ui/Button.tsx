import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'outline' | 'outline-inverse' | 'ghost' | 'ghost-inverse';
export type ButtonSize = 'sm' | 'md' | 'lg';

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-3 text-sm',
  lg: 'px-7 py-4 text-base',
};

const BASE =
  'inline-flex items-center justify-center rounded-full font-semibold ' +
  'transition-transform duration-150 ease-emil-out active:scale-[0.97] disabled:opacity-60 disabled:pointer-events-none';

const OTHER_VARIANT_CLASSES: Record<Exclude<ButtonVariant, 'primary'>, string> = {
  outline: 'border-2 border-ink text-ink transition-colors duration-150 ease-emil-out hover:bg-ink hover:text-white',
  'outline-inverse': 'border-2 border-white/40 text-white transition-colors duration-150 ease-emil-out hover:border-white hover:bg-white hover:text-ink',
  ghost: 'text-gray-600 transition-colors duration-150 ease-emil-out hover:text-brand-700',
  'ghost-inverse': 'bg-white/10 text-white transition-colors duration-150 ease-emil-out hover:bg-white/20',
};

/**
 * Primary CTA gets a signature interaction: a dark fill sweeps in from the
 * left on hover via clip-path (Emil's "clip-path is one of the most powerful
 * animation tools" pattern) rather than a plain background-color fade.
 */
function PrimaryContent({ children, size }: { children: ReactNode; size: ButtonSize }) {
  return (
    <span className="group relative isolate flex w-full items-center justify-center overflow-hidden rounded-full bg-brand-700">
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-navy-900 transition-[clip-path] duration-300 ease-emil-out [clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0_0_0_0)]"
      />
      <span className={['relative inline-flex items-center justify-center gap-2 text-white', SIZE_CLASSES[size]].join(' ')}>
        {children}
      </span>
    </span>
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({ variant = 'primary', size = 'md', className, children, ...props }: ButtonProps) {
  if (variant === 'primary') {
    return (
      <button className={[BASE, className].filter(Boolean).join(' ')} {...props}>
        <PrimaryContent size={size}>{children}</PrimaryContent>
      </button>
    );
  }
  return (
    <button className={[BASE, OTHER_VARIANT_CLASSES[variant], SIZE_CLASSES[size], className].filter(Boolean).join(' ')} {...props}>
      {children}
    </button>
  );
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function LinkButton({ variant = 'primary', size = 'md', className, children, ...props }: LinkButtonProps) {
  if (variant === 'primary') {
    return (
      <a className={[BASE, className].filter(Boolean).join(' ')} {...props}>
        <PrimaryContent size={size}>{children}</PrimaryContent>
      </a>
    );
  }
  return (
    <a className={[BASE, OTHER_VARIANT_CLASSES[variant], SIZE_CLASSES[size], className].filter(Boolean).join(' ')} {...props}>
      {children}
    </a>
  );
}
