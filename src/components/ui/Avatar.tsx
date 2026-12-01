import { Buildings } from '@phosphor-icons/react';

// One tint for every initials avatar: a rotating mix of green, navy and
// purple read as random placeholders, and purple is meant to be rare.
const TINT = 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-600/15';

function initials(name: string) {
  const words = name.replace(/\(.*?\)/g, '').trim().split(/\s+/);
  const first = words[0]?.[0] ?? '';
  const last = words.length > 1 ? words[words.length - 1][0] : '';
  return (first + last).toUpperCase();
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
    <div className={['flex shrink-0 items-center justify-center rounded-full font-display font-semibold', TINT, className].filter(Boolean).join(' ')}>
      {institution ? <Buildings className="h-1/2 w-1/2" weight="bold" /> : initials(name)}
    </div>
  );
}
