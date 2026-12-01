import { Reveal } from '../ui/Reveal';
import { StaggerGroup, StaggerItem } from '../ui/StaggerGrid';
import { Container } from '../ui/Container';
import { scaleItem } from '../../lib/motion';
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

export function CommunityStrip() {
  const state = useApiTable<CarouselSlide>('carousel');
  const photos = state.status === 'ready' ? state.data : FALLBACK;

  if (photos.length === 0) return null;

  return (
    // Own top padding: this section follows either the hero or the
    // PortalPreview band (photo hero), and must clear both. Bottom padding
    // stays modest because TrustBar directly below brings its own py-12.
    <section className="pb-12 pt-24 lg:pb-16 lg:pt-28">
      <Container size="wide">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <p className="font-display text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl">
            Serving Ghana Education Service members nationwide, from classrooms to city offices.
          </p>
        </Reveal>
        {/* Two defenses against the reveal animation getting permanently stuck at
            opacity 0: (1) each StaggerItem is keyed on image_url, not id — the
            FALLBACK rows above use placeholder ids that won't match the database's
            real auto-increment ids, so keying on id would make React remount every
            matching photo the instant the live fetch resolves, restarting its
            scroll-reveal from hidden. image_url is stable across that swap in the
            common (unedited) case, so no remount happens at all there. (2) the group
            itself is keyed on the full photo set: if an admin genuinely adds/removes/
            reorders a photo, that set differs from FALLBACK, and a child joining a
            group whose whileInView (once: true) already fired can otherwise mount
            stuck at hidden with no future trigger. Keying the group forces one clean
            mount + one fresh trigger for the whole (genuinely new) set instead. */}
        <StaggerGroup
          key={photos.map((p) => p.image_url).join('|')}
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          {photos.map((photo) => (
            <StaggerItem key={photo.image_url} variant={scaleItem} className="group relative overflow-hidden rounded-xl sm:rounded-2xl">
              <img
                src={photo.image_url}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-60 w-full object-cover transition-transform duration-500 ease-emil-out group-hover:scale-105 group-active:scale-105 sm:h-72 lg:h-80"
              />
              {/* A low gradient scrim keeps the caption readable while leaving the
                  upper two thirds of the photo untouched. The caption is never
                  clamped: it's the photo's only description (the img alt is
                  deliberately empty so screen readers don't hear it twice). */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-3 pb-3 pt-14 sm:px-4 sm:pb-4 sm:pt-16">
                <p className="text-xs font-medium leading-snug text-white sm:text-sm">
                  {photo.alt_text}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
