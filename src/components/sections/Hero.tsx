import { motion, useScroll, useTransform } from 'framer-motion';
import { Fragment, useRef } from 'react';
import { LinkButton } from '../ui/Button';
import { Ribbon } from '../ui/Ribbon';
import { LaptopMockup } from '../ui/LaptopMockup';
import { PhoneMockup } from '../ui/PhoneMockup';
import { Container } from '../ui/Container';
import { MEMBER_PORTAL_URL } from '../../lib/nav';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { useApiSingleton } from '../../hooks/useApiSingleton';
import { EASE_OUT } from '../../lib/motion';
import { buildHeadlineWords } from '../../lib/heroHeadline';
import type { HeroBanner } from '../../lib/cmsTypes';

/**
 * Matches today's real, seeded hero_banner row — used the instant the page
 * paints, before the CMS fetch resolves, so the hero (the most
 * performance-sensitive, above-the-fold section on the site) never shows a
 * loading skeleton or blank flash. In the common case where nothing has been
 * edited since seeding, the live fetch resolves to the exact same content,
 * so there's no visible swap at all.
 */
const FALLBACK: HeroBanner = {
  id: 1,
  ribbon_text: 'Regulated by NPRA · Act 766',
  headline: 'Securing the retirement of Ghana Education Service staff',
  headline_accent: 'retirement',
  subtext: 'GESOPS is your Tier-2 Occupational Pension Scheme, managed professionally and paid promptly for every GES member’s peace of mind.',
  primary_cta_label: 'Register via USSD',
  secondary_cta_label: 'Already Registered? Log In',
  banner_image_url: null,
  banner_image_alt: null,
  updated_at: '',
};

export function Hero() {
  const reduced = useReducedMotionSafe();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const state = useApiSingleton<HeroBanner>('hero-banner.php');
  const banner = state.status === 'ready' ? state.data : FALLBACK;
  const words = buildHeadlineWords(banner.headline, banner.headline_accent);
  // An uploaded banner image is a full-bleed background behind the text
  // (photo hero), not a replacement for the device mockup below it — those
  // are two different, mutually exclusive looks for one field: with a photo,
  // the mockup has nowhere sensible to sit, so it's dropped in favor of the
  // photo filling that space too.
  const hasPhoto = Boolean(banner.banner_image_url);

  // Glow blobs, the background photo, and the mockup drift at different rates
  // as the hero scrolls past — depth cue, not decoration.
  const blobY1 = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 80]);
  const blobY2 = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -60]);
  const mockupY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 48]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 40]);

  return (
    <section
      ref={sectionRef}
      className={
        'relative overflow-hidden pb-24 lg:pb-32 ' +
        // With a photo, the section (and its photo) is pulled up underneath
        // the sticky header (72px) instead of starting below it, so the
        // photo reaches the true top of the page and the header's blended
        // state reveals the real image — not just simulated darkness. The
        // extra top padding restores the header, ribbon, and headline to
        // the same on-screen position as the no-photo layout, where the
        // section starts below the header instead of behind it.
        (hasPhoto ? '-mt-[72px] pt-[152px] sm:pt-[168px]' : 'pt-20 sm:pt-24 lg:pt-24')
      }
    >
      {hasPhoto ? (
        <>
          {/* Decorative: the surrounding headline/subtext already carry the meaning, so alt="". */}
          <motion.img
            src={banner.banner_image_url!}
            alt=""
            style={{ y: photoY }}
            className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover"
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/70 to-ink/90" aria-hidden="true" />
        </>
      ) : (
        <>
          {/* Soft color-glow standing in for studio lighting: sharp mockup in front, blurred bloom behind. */}
          <motion.div
            style={{ y: blobY1 }}
            className="pointer-events-none absolute left-1/2 top-0 h-[36rem] w-[64rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-brand-200/40 blur-[120px]"
            aria-hidden="true"
          />
          <motion.div
            style={{ y: blobY2 }}
            className="pointer-events-none absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-torch-200/30 blur-[100px]"
            aria-hidden="true"
          />
        </>
      )}

      <Container size="prose" className="relative text-center">
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          <Ribbon
            className={`inline-flex font-mono text-xs uppercase tracking-[0.15em] ${hasPhoto ? 'bg-white/15 text-white backdrop-blur-sm' : 'bg-navy-700 text-navy-100'}`}
          >
            {banner.ribbon_text}
          </Ribbon>
          <h1
            className={`mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl ${hasPhoto ? 'text-white' : 'text-ink'}`}
          >
            {words.map((word, i) => (
              <Fragment key={i}>
                <span className="inline-block overflow-hidden pb-1 align-bottom">
                  <motion.span
                    className={`inline-block ${word.accent ? (hasPhoto ? 'text-torch-300' : 'text-torch-600') : ''}`}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: '100%' }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: EASE_OUT, delay: 0.25 + i * 0.04 }}
                  >
                    {word.text}
                  </motion.span>
                </span>
                {i < words.length - 1 ? ' ' : ''}
              </Fragment>
            ))}
          </h1>
          <p className={`mx-auto mt-6 max-w-xl text-lg leading-relaxed ${hasPhoto ? 'text-white/85' : 'text-gray-600'}`}>{banner.subtext}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <LinkButton href="#ussd" size="lg">{banner.primary_cta_label}</LinkButton>
            <LinkButton href={MEMBER_PORTAL_URL} variant={hasPhoto ? 'outline-inverse' : 'outline'} size="lg">
              {banner.secondary_cta_label}
            </LinkButton>
          </div>
        </motion.div>
      </Container>

      {!hasPhoto && (
        <motion.div className="relative mt-16 px-4 sm:mt-20 sm:px-6 lg:px-8" style={{ y: mockupY }}>
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.6, delay: 0.15 }}
          >
            <div className="relative mx-auto w-full max-w-3xl">
              <LaptopMockup />
              {/* Phone leans against the laptop's base, from `sm:` up. Below
                  that, the laptop's own stat cards stack into a single tall
                  column (LaptopMockup's grid-cols-1), leaving no safe spot
                  for the phone that doesn't cover real text — and a visitor
                  on a narrow screen is already living the "phone view"
                  firsthand, so the pairing isn't needed there. At `sm:`+,
                  it's sized and positioned to only overlap the chart
                  (decorative bars) and the frame/hinge below it — never the
                  stat cards above, which carry actual readable text. */}
              <motion.div
                className="absolute right-1 hidden w-[18%] rotate-6 sm:-bottom-28 sm:-right-4 sm:block"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9, rotate: 6 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: 6 }}
                transition={{ type: 'spring', bounce: 0, duration: 0.5, delay: 0.45 }}
              >
                <PhoneMockup className="w-full" />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
