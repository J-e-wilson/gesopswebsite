import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Buildings } from '@phosphor-icons/react';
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

/**
 * The full profile, opened from a card. A bare (header-less) Modal with one
 * fixed size for every member: on wider screens a 4:5 photo column beside a
 * text column that scrolls for longer profiles; on phones a bottom sheet with
 * a fixed-height photo banner on top. Previous/Next (and the arrow keys) step through the
 * roster without closing, each showing that member's name so it's clear
 * where the button goes.
 */
function ProfileDialog({
  people,
  index,
  onClose,
  onNavigate,
}: {
  people: Person[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const person = index === null ? null : people[index];
  const contentRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const prev = index === null || people.length < 2 ? null : (index - 1 + people.length) % people.length;
  const next = index === null || people.length < 2 ? null : (index + 1) % people.length;

  // Arrow keys move between profiles while the dialog is open.
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && prev !== null) onNavigate(prev);
      if (e.key === 'ArrowRight' && next !== null) onNavigate(next);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, prev, next, onNavigate]);

  // A new profile starts at its top, not wherever the last one was scrolled to.
  useEffect(() => {
    contentRef.current?.closest('.overflow-y-auto')?.scrollTo({ top: 0 });
    textRef.current?.scrollTo({ top: 0 });
  }, [index]);

  return (
    <Modal open={person !== null} onClose={onClose} title={person?.name ?? ''} variant="bare" size="lg">
      {person && (
        <div ref={contentRef}>
          {/* One fixed size for every profile, so Previous/Next never resizes
              the photo. sm+: the photo column is 22rem wide and the row is
              27.5rem tall, exactly the 4:5 shape of the portraits, so each
              person shows whole and at the same scale (only a short screen
              trims the height a little). Longer profiles scroll inside the
              text column. Phones: a fixed-height banner, same for everyone. */}
          <div className="grid sm:h-[min(27.5rem,calc(85vh-4.5rem))] sm:grid-cols-[22rem_1fr]">
            <div className="relative h-80 bg-gray-100 sm:h-full">
              {person.photoUrl ? (
                <img
                  src={person.photoUrl}
                  alt=""
                  width={400}
                  height={500}
                  className="absolute inset-0 h-full w-full object-cover object-[center_22%]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-brand-50 font-display text-5xl font-semibold text-brand-700" aria-hidden="true">
                  {initials(person.name)}
                </div>
              )}
              {/* Phones: a soft fade from the photo banner into the white sheet. */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent sm:hidden" aria-hidden="true" />
            </div>

            {/* Role and name stay put while only the profile text scrolls.
                sm+: a flex column whose header is fixed and whose body is the
                scroll area, with a short fade where text slides under the
                header. Phones (where the whole sheet scrolls): the header is
                sticky, so it pins to the top once the photo banner is gone. */}
            <div className="flex flex-col sm:min-h-0">
              <div className="sticky top-0 z-10 bg-white px-6 pb-4 pt-3 sm:static sm:shrink-0 sm:px-10 sm:pb-2 sm:pt-9">
                <div className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.06em] text-brand-700 ring-1 ring-inset ring-brand-600/20">
                  {person.role}
                </div>
                {/* The dialog is already labelled with this name for screen readers. */}
                <p className="mt-3 pr-12 font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:mt-4 sm:pr-10 sm:text-4xl" aria-hidden="true">
                  {person.name}
                </p>
                <div className="mt-4 h-0.5 w-12 rounded-full bg-gradient-to-r from-brand-600 to-navy-700 sm:mt-5" aria-hidden="true" />
              </div>
              <div
                ref={textRef}
                className="px-6 pb-8 pt-2 sm:min-h-0 sm:flex-1 sm:overflow-y-auto sm:overscroll-contain sm:px-10 sm:pb-9 sm:pt-5 sm:[mask-image:linear-gradient(to_bottom,transparent,#000_1.25rem)]"
              >
                <Bio bio={person.bio} className="leading-relaxed text-gray-700 sm:text-lg" />
              </div>
            </div>
          </div>

          {prev !== null && next !== null && (
            <div className="sticky bottom-0 z-10 grid grid-cols-2 gap-px border-t border-gray-100 bg-gray-100">
              <button
                type="button"
                onClick={() => onNavigate(prev)}
                className="group flex items-center gap-3 bg-white/95 px-5 py-3.5 text-left backdrop-blur transition-colors duration-150 ease-emil-out hover:bg-brand-50 sm:px-6"
              >
                <ArrowLeft size={16} weight="bold" className="shrink-0 text-gray-400 transition-[color,transform] duration-150 ease-emil-out group-hover:-translate-x-0.5 group-hover:text-brand-700" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-xs text-gray-500">Previous</span>
                  <span className="block truncate text-sm font-semibold text-ink">{people[prev].name}</span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate(next)}
                className="group flex items-center justify-end gap-3 bg-white/95 px-5 py-3.5 text-right backdrop-blur transition-colors duration-150 ease-emil-out hover:bg-brand-50 sm:px-6"
              >
                <span className="min-w-0">
                  <span className="block text-xs text-gray-500">Next</span>
                  <span className="block truncate text-sm font-semibold text-ink">{people[next].name}</span>
                </span>
                <ArrowRight size={16} weight="bold" className="shrink-0 text-gray-400 transition-[color,transform] duration-150 ease-emil-out group-hover:translate-x-0.5 group-hover:text-brand-700" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}

/**
 * The chair leads the roster in full: larger portrait and the complete
 * profile, not a summary, set in a framed card so photo and profile read as
 * one featured unit. The frame is a 2px gradient border (padding on a
 * gradient wrapper, white panel inside) running from Crest Green to Civic
 * Navy, the crest's two structural colours. Flat, no shadow: it sits in the
 * page flow, it doesn't float. A soft green wash behind the portrait corner
 * and a white mat around the photo lift the image off the panel.
 */
function LeadFeature({ person }: { person: Person }) {
  return (
    <Reveal className="mb-14 lg:mb-16">
      <div className="rounded-[1.375rem] bg-gradient-to-br from-brand-600 via-brand-400 to-navy-700 p-[2px]">
        <div className="relative overflow-hidden rounded-[1.25rem] bg-white">
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: 'radial-gradient(ellipse 55% 85% at 0% 0%, rgba(211, 240, 220, 0.75) 0%, rgba(238, 249, 241, 0.4) 45%, transparent 75%)' }}
            aria-hidden="true"
          />
          <div className="relative grid items-start gap-7 p-6 sm:grid-cols-[13rem_1fr] sm:gap-10 sm:p-8 lg:grid-cols-[17rem_1fr] lg:gap-14 lg:p-12">
            <div className="w-44 rounded-2xl bg-white p-1.5 ring-1 ring-brand-600/20 sm:w-auto">
              <Portrait person={person} />
            </div>
            <div className="max-w-2xl">
              <div className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.06em] text-brand-700 ring-1 ring-inset ring-brand-600/20">
                {person.role}
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">{person.name}</h2>
              <div className="mt-5 h-0.5 w-12 rounded-full bg-gradient-to-r from-brand-600 to-navy-700" aria-hidden="true" />
              <Bio bio={person.bio} className="mt-5 text-lg leading-relaxed text-gray-700" />
            </div>
          </div>
        </div>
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
  const [selected, setSelected] = useState<number | null>(null);
  // Stable identities: Modal re-runs its focus-trap effect whenever onClose changes.
  const closeProfile = useCallback(() => setSelected(null), []);
  const openProfile = useCallback((i: number) => setSelected(i), []);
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
          {members.map((person, i) => (
            <StaggerItem
              key={person.name}
              className={`sm:w-[calc((100%-3rem)/3)] ${small ? 'lg:w-[calc((100%-4rem)/3)]' : 'lg:w-[calc((100%-6rem)/4)]'}`}
            >
              <PersonCard person={person} onOpen={() => openProfile(i)} />
            </StaggerItem>
          ))}
        </StaggerGroup>
        {institutions.map((person) => (
          <InstitutionCard key={person.name} person={person} />
        ))}
      </Container>
      <ProfileDialog people={members} index={selected} onClose={closeProfile} onNavigate={openProfile} />
    </section>
  );
}
