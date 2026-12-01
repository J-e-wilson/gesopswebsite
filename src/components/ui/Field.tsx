import { forwardRef } from 'react';
import type { HTMLAttributes, InputHTMLAttributes, LabelHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

/**
 * Shared focus treatment for every form field: a border-color + ring transition,
 * not a scale — inputs shouldn't move under the user's cursor while typing.
 */
const FIELD_BASE =
  'w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-ink ' +
  'transition-[border-color,box-shadow] duration-150 ease-emil-out ' +
  'focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15';

export function FieldLabel({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={['mb-1.5 block text-xs font-medium text-gray-600', className].filter(Boolean).join(' ')} {...props} />;
}

export function FieldHint({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={['mt-1 text-xs text-gray-500', className].filter(Boolean).join(' ')} {...props} />;
}

export function FieldError({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p role="alert" className={['mt-1 text-xs font-medium text-red-600', className].filter(Boolean).join(' ')} {...props} />;
}

/** Appends the error-state border/ring to FIELD_BASE when a field is invalid. */
export function fieldErrorClass(hasError: boolean) {
  return hasError ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : '';
}

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input ref={ref} className={[FIELD_BASE, className].filter(Boolean).join(' ')} {...props} />
  ),
);
Input.displayName = 'Input';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea ref={ref} className={[FIELD_BASE, 'resize-none', className].filter(Boolean).join(' ')} {...props} />
  ),
);
Textarea.displayName = 'Textarea';

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select ref={ref} className={[FIELD_BASE, className].filter(Boolean).join(' ')} {...props}>
      {children}
    </select>
  ),
);
Select.displayName = 'Select';
