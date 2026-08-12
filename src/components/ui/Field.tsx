import { forwardRef } from 'react';
import type { InputHTMLAttributes, LabelHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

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
