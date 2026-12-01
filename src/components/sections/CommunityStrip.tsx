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
    <section className="pb-24 lg:pb-32">
      <Container size="wide">
        <Reveal className="mb-8 text-center">
          <p className="text-sm text-gray-500">Serving Ghana Education Service members nationwide, from classrooms to city offices.</p>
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
                className="h-40 w-full object-cover transition-transform duration-500 ease-emil-out group-hover:scale-105 group-active:scale-105 sm:h-56"
              />
              {/* A sized glass chip, not a sweeping gradient scrim, keeps the caption
                  readable without darkening most of the photo. The caption text is the
                  same string used as the image's accessible name, so it isn't announced
                  twice to screen readers (img alt is deliberately empty). */}
              <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 sm:inset-x-3 sm:bottom-3">
                <p className="line-clamp-2 rounded-lg bg-black/45 px-2.5 py-1.5 text-xs font-medium leading-snug text-white backdrop-blur-md sm:text-sm">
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
