import { useState } from 'react';
import { Pause, Play } from '@phosphor-icons/react';
import { Reveal } from '../ui/Reveal';
import { Container } from '../ui/Container';
import { useApiTable } from '../../hooks/useApiTable';
import type { CarouselSlide } from '../../lib/cmsTypes';

/** Matches today's real, seeded carousel_slides rows — shown immediately so
 * this section (right below the hero) never blanks out while the CMS fetch
 * resolves. Identical to the live data in the common case where nothing's
 * been edited since seeding. */
const FALLBACK: CarouselSlide[] = [
  { id: 1, image_url: '/assets/images/carousel/02-students-reading-classroom.jpg', alt_text: 'Two students reading together in a classroom in the Oti Region of Ghana', sort_order: 0 },
  { id: 2, image_url: '/assets/images/carousel/01-teacher-assisting-student.jpg', alt_text: 'A teacher assisting a pupil with schoolwork in a Ghanaian classroom', sort_order: 1 },
  { id: 3, image_url: '/assets/images/carousel/05-tamale-market.jpg', alt_text: 'Community members at a busy market in Tamale, Ghana', sort_order: 2 },
  { id: 4, image_url: '/assets/images/carousel/04-accra-skyline.jpg', alt_text: 'Modern office skyline in Accra, Ghana', sort_order: 3 },
];

/** Enough cards in one pass that the strip always overfills a wide screen. */
const MIN_CARDS_PER_PASS = 6;
/** Seconds each card takes to travel its own width. */
const SECONDS_PER_CARD = 3;

/** Soft fade at both screen edges so cards slide in and out rather than being cut off. */
const EDGE_FADE = 'linear-gradient(to right, transparent, #000 5%, #000 95%, transparent)';

function PhotoCard({ photo }: { photo: CarouselSlide }) {
  return (
    <figure className="group relative w-64 shrink-0 overflow-hidden rounded-xl sm:w-72 sm:rounded-2xl lg:w-80">
      <img
        src={photo.image_url}
        alt=""
        decoding="async"
        className="h-60 w-full object-cover transition-transform duration-500 ease-emil-out group-hover:scale-105 sm:h-72 lg:h-80"
      />
      {/* A low gradient scrim keeps the caption readable while leaving the
          upper two thirds of the photo untouched. The caption is the photo's
          only description (the img alt is empty so it isn't read twice). */}
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-3 pb-3 pt-14 text-xs font-medium leading-snug text-white sm:px-4 sm:pb-4 sm:pt-16 sm:text-sm">
        {photo.alt_text}
      </figcaption>
    </figure>
  );
}

/**
 * The community photos under the "Serving members nationwide" headline drift
 * continuously from right to left across the full width of the screen. Any
 * number of CMS photos works: one pass repeats the set until it overfills the
 * screen, and the track holds that pass twice so the CSS loop (index.css,
 * .marquee-track) is seamless. The motion pauses on hover and keyboard focus,
 * and the visible Pause button stops it outright (WCAG 2.2.2, moving content).
 * It runs for every visitor, including those whose device asks for reduced
 * motion: an explicit owner decision, with the Pause button as their control.
 */
export function CommunityStrip() {
  const state = useApiTable<CarouselSlide>('carousel');
  const photos = state.status === 'ready' ? state.data : FALLBACK;
  const [paused, setPaused] = useState(false);

  if (photos.length === 0) return null;

  const repeats = Math.max(1, Math.ceil(MIN_CARDS_PER_PASS / photos.length));
  const pass = Array.from({ length: repeats }, () => photos).flat();
  const duration = `${pass.length * SECONDS_PER_CARD}s`;

  return (
    // Own top padding: this section follows either the hero or the
    // PortalPreview band (photo hero), and must clear both. Bottom padding
    // stays modest because TrustBar directly below brings its own py-12.
    <section className="overflow-hidden pb-12 pt-24 lg:pb-16 lg:pt-28" aria-labelledby="community-heading">
      <Container size="wide">
        {/* An editorial headline, left-aligned to the strip it introduces.
            Two tones carry the sentence: the claim in ink with "nationwide" in
            Crest Green, then the places stepped back in muted grey. gray-500
            keeps 4.8:1 contrast on white. */}
        <Reveal className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-14">
          <h2
            id="community-heading"
            className="max-w-4xl text-balance font-display text-3xl font-bold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-5xl"
          >
            Serving Ghana Education Service members <span className="text-brand-700">nationwide</span>,{' '}
            <span className="text-gray-500">from city offices to member engagements.</span>
          </h2>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full px-4 py-2 text-sm font-medium text-ink ring-1 ring-inset ring-ink/15 transition-colors duration-150 ease-emil-out hover:bg-ink hover:text-white sm:self-end"
          >
            {paused ? <Play size={14} weight="fill" aria-hidden="true" /> : <Pause size={14} weight="fill" aria-hidden="true" />}
            {paused ? 'Play photos' : 'Pause photos'}
          </button>
        </Reveal>
      </Container>

      <Reveal>
        <div
          className="marquee"
          data-paused={paused}
          style={{ maskImage: EDGE_FADE, WebkitMaskImage: EDGE_FADE }}
        >
          <div className="marquee-track flex w-max" style={{ ['--marquee-duration' as string]: duration }}>
            {[0, 1].map((copy) => (
              // The second copy only exists to close the loop: hidden from
              // assistive tech so each caption is announced once.
              <ul key={copy} className="flex shrink-0 gap-4 pr-4" aria-hidden={copy === 1 ? true : undefined}>
                {pass.map((photo, i) => (
                  // Repeats that only pad the pass to screen width are hidden too.
                  <li key={`${photo.image_url}-${i}`} aria-hidden={copy === 0 && i >= photos.length ? true : undefined}>
                    <PhotoCard photo={photo} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
