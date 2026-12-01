import { Buildings } from '@phosphor-icons/react';

const TINTS = ['bg-brand-100 text-brand-700', 'bg-navy-100 text-navy-700', 'bg-torch-100 text-torch-600'];

function initials(name: string) {
  const words = name.replace(/\(.*?\)/g, '').trim().split(/\s+/);
  const first = words[0]?.[0] ?? '';
  const last = words.length > 1 ? words[words.length - 1][0] : '';
  return (first + last).toUpperCase();
}

function tintFor(name: string) {
  const sum = name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return TINTS[sum % TINTS.length];
}

interface AvatarProps {
  name: string;
  className?: string;
  /** For entries that represent an organization rather than a named person (e.g. a corporate trustee) — no fabricated initials-as-person implication. */
  institution?: boolean;
  /** A real photo uploaded through the CMS. Falls back to generated initials when absent — never a fabricated photo. */
  photoUrl?: string | null;
}

/**
 * Real photo when GESOPS staff have uploaded one through the CMS; otherwise a
 * generated initials avatar — used where no real photo exists rather than a
 * broken image icon or (worse) a fabricated photo of a real named person.
 */
export function Avatar({ name, className, institution, photoUrl }: AvatarProps) {
  if (photoUrl) {
    return (
      <img
        src={photoUrl}
        alt={name}
        loading="lazy"
        className={['shrink-0 rounded-full object-cover', className].filter(Boolean).join(' ')}
      />
    );
  }

  return (
    <div className={['flex shrink-0 items-center justify-center rounded-full font-display font-semibold', tintFor(name), className].filter(Boolean).join(' ')}>
      {institution ? <Buildings className="h-1/2 w-1/2" weight="bold" /> : initials(name)}
    </div>
  );
}
