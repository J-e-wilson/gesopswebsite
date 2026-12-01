import { useCallback, useState } from 'react';
import { ArrowRight, Buildings } from '@phosphor-icons/react';
import { Avatar } from '../ui/Avatar';
import { Modal } from '../ui/Modal';
import { Reveal } from '../ui/Reveal';
import { StaggerGroup, StaggerItem } from '../ui/StaggerGrid';
import { Container } from '../ui/Container';

export interface Person {
  name: string;
  role: string;
  /** The full profile as published on the live site; paragraphs separated by a blank line. */
  bio: string;
  /** For entries representing an organization rather than a named individual (e.g. a corporate trustee). */
  institution?: boolean;
  photoUrl?: string | null;
}

interface PeopleGridProps {
  people: Person[];
}

function initials(name: string) {
  const words = name.replace(/\(.*?\)/g, '').trim().split(/\s+/);
  return ((words[0]?.[0] ?? '') + (words.length > 1 ? words[words.length - 1][0] : '')).toUpperCase();
}

function paragraphs(bio: string) {
  return bio.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
}

/** The chair is the one role the data names as leading the group. */
function isChair(person: Person) {
  return /^chair/i.test(person.role);
}

/**
 * The photo frame. Photos arrive from many shoots, several on plain white,
 * so the frame carries a neutral fill and an inset hairline drawn *over* the
 * image: a white-backed portrait still reads as a defined shape on the white
 * page. Decorative alt: the name is printed directly beside every photo.
 */
function Portrait({ person, className = '', interactive = false }: { person: Person; className?: string; interactive?: boolean }) {
  return (
    <div className={`relative aspect-[4/5] overflow-hidden rounded-xl bg-gray-100 ${className}`}>
      {person.photoUrl ? (
        <img
          src={person.photoUrl}
          alt=""
          width={400}
          height={500}
          sizes="(min-width: 1024px) 280px, (min-width: 640px) 30vw, 96px"
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover ${interactive ? 'transition-transform duration-500 ease-emil-out group-hover:scale-[1.03]' : ''}`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-brand-50 font-display text-2xl font-semibold text-brand-700 sm:text-4xl" aria-hidden="true">
          {initials(person.name)}
        </div>
      )}
      <div
        className={`pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset transition-[box-shadow] duration-200 ease-emil-out ${
          interactive ? 'ring-ink/10 group-hover:ring-2 group-hover:ring-brand-600/60 group-focus-visible:ring-2 group-focus-visible:ring-brand-600' : 'ring-ink/10'
        }`}
        aria-hidden="true"
      />
    </div>
  );
}

function Bio({ bio, className = '' }: { bio: string; className?: string }) {
  return (
    <div className={`space-y-4 ${className}`}>
      {paragraphs(bio).map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

/**
 * A person in the grid is photo, name and role only; the whole card is one
 * button that opens their full profile. Below `sm` it's a list row (small
 * photo left, text right); from `sm` up it stacks into a portrait card.
 */
function PersonCard({ person, onOpen }: { person: Person; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="group flex w-full gap-4 rounded-xl text-left focus-visible:outline-none sm:block"
    >
      <Portrait person={person} className="w-24 shrink-0 sm:w-auto" interactive />
      <span className="block min-w-0 sm:mt-4">
        <span className="block font-display text-base font-semibold leading-snug text-ink transition-colors duration-150 ease-emil-out group-hover:text-brand-700">
          {person.name}
        </span>
        <span className="mt-1 block text-xs font-medium uppercase leading-snug tracking-[0.06em] text-brand-700">{person.role}</span>
        <span className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors duration-150 ease-emil-out group-hover:text-brand-700">
          View profile
          <ArrowRight size={14} weight="bold" className="transition-transform duration-150 ease-emil-out group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}

/** The full profile, opened from a card. */
function ProfileDialog({ person, onClose }: { person: Person | null; onClose: () => void }) {
  return (
    <Modal open={person !== null} onClose={onClose} title={person?.name ?? ''}>
      {person && (
        <div className="grid gap-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
          <Portrait person={person} className="w-32 sm:w-auto" />
          <div>
            <div className="text-xs font-medium uppercase tracking-[0.06em] text-brand-700">{person.role}</div>
            <Bio bio={person.bio} className="mt-3 leading-relaxed text-gray-700" />
          </div>
        </div>
      )}
    </Modal>
  );
}

/** The chair leads the roster in full: larger portrait and the complete profile, not a summary. */
function LeadFeature({ person }: { person: Person }) {
  return (
    <Reveal className="mb-14 grid items-start gap-6 border-b border-gray-200 pb-14 sm:grid-cols-[13rem_1fr] sm:gap-10 lg:mb-16 lg:grid-cols-[17rem_1fr] lg:gap-14 lg:pb-16">
      <Portrait person={person} className="w-40 sm:w-auto" />
      <div className="max-w-2xl">
        <div className="text-xs font-medium uppercase tracking-[0.06em] text-brand-700">{person.role}</div>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">{person.name}</h2>
        <Bio bio={person.bio} className="mt-5 text-lg leading-relaxed text-gray-700" />
      </div>
    </Reveal>
  );
}

/** Organisations on the roster (a corporate trustee) get a text card with their full description. */
function InstitutionCard({ person }: { person: Person }) {
  return (
    <Reveal className="mt-14 flex flex-col gap-4 rounded-xl border border-gray-200 p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-8 lg:mt-16">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-600/15">
        <Buildings size={22} weight="bold" aria-hidden="true" />
      </span>
      <div className="max-w-2xl">
        <div className="text-xs font-medium uppercase tracking-[0.06em] text-brand-700">{person.role}</div>
        <h2 className="mt-1 font-display text-lg font-semibold text-ink">{person.name}</h2>
        <Bio bio={person.bio} className="mt-2 text-sm leading-relaxed text-gray-600" />
      </div>
    </Reveal>
  );
}

/** Compact row: a small avatar beside the text. Used while a roster has no photos at all. */
function CompactRow({ person }: { person: Person }) {
  return (
    <div className="flex gap-4">
      <Avatar name={person.name} institution={person.institution} photoUrl={person.photoUrl} className="h-14 w-14 text-base" />
      <div>
        <h2 className="font-display font-semibold text-ink">{person.name}</h2>
        <div className="mt-0.5 text-xs font-medium uppercase tracking-[0.05em] text-brand-700">{person.role}</div>
        <Bio bio={person.bio} className="mt-2 text-sm leading-relaxed text-gray-600" />
      </div>
    </div>
  );
}

/**
 * Reusable people/team grid, used for the Board and Management Team pages.
 *
 * Once anyone on the roster has a real photo it becomes a portrait roster:
 * the chair (if the data names one) leads with their full profile, everyone
 * else is a photo card that opens their full profile in a dialog, and
 * organisations close it as text cards. Small rosters (the six-person
 * management team) sit three across in a narrower container, large ones (the
 * board) four across. Flex-wrap rather than grid from `sm` up, so an
 * incomplete last row centres instead of stranding a card at the left edge.
 * Without any photos it stays the compact avatar layout.
 */
export function PeopleGrid({ people }: PeopleGridProps) {
  const [selected, setSelected] = useState<Person | null>(null);
  // Stable identity: Modal re-runs its focus-trap effect whenever onClose changes.
  const closeProfile = useCallback(() => setSelected(null), []);
  const portraits = people.some((p) => p.photoUrl);

  if (!portraits) {
    return (
      <section className="bg-white pb-20 pt-14 lg:pb-28 lg:pt-16">
        <Container size="wide">
          <StaggerGroup className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {people.map((person) => (
              <StaggerItem key={person.name}>
                <CompactRow person={person} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>
    );
  }

  const lead = people.find((p) => !p.institution && isChair(p));
  const institutions = people.filter((p) => p.institution);
  const members = people.filter((p) => p !== lead && !p.institution);
  const small = people.length <= 6;

  return (
    <section className="bg-white pb-20 pt-14 lg:pb-28 lg:pt-16">
      <Container size={small ? 'list' : 'wide'}>
        {lead && <LeadFeature person={lead} />}
        <StaggerGroup className="flex flex-col gap-y-6 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-12 lg:gap-x-8">
          {members.map((person) => (
            <StaggerItem
              key={person.name}
              className={`sm:w-[calc((100%-3rem)/3)] ${small ? 'lg:w-[calc((100%-4rem)/3)]' : 'lg:w-[calc((100%-6rem)/4)]'}`}
            >
              <PersonCard person={person} onOpen={() => setSelected(person)} />
            </StaggerItem>
          ))}
        </StaggerGroup>
        {institutions.map((person) => (
          <InstitutionCard key={person.name} person={person} />
        ))}
      </Container>
      <ProfileDialog person={selected} onClose={closeProfile} />
    </section>
  );
}
