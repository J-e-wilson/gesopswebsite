import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { WhatsappLogo } from '@phosphor-icons/react';
import { LinkButton } from '../ui/Button';
import { Ribbon } from '../ui/Ribbon';
import { Container } from '../ui/Container';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { EASE_OUT } from '../../lib/motion';

const HEADLINE_WORDS = ['Meet', 'Afua,', 'your', 'WhatsApp', 'assistant'];

/**
 * Same full-bleed photo-hero treatment as the homepage Hero: the image
 * extends behind the sticky header (hence the negative top margin) with a
 * dark scrim for white overlay text, rather than a crafted device mockup.
 * The entrance (immediate fade-up, word-staggered headline) also matches
 * Hero.tsx exactly, rather than the scroll-triggered <Reveal> used further
 * down the page — this content is already on screen at load, so animating
 * on mount instead of on scroll-into-view is both correct and consistent.
 */
export function AfuaHero() {
  const reduced = useReducedMotionSafe();

  return (
    <section className="relative -mt-[72px] overflow-hidden bg-ink pb-24 pt-[152px] sm:pt-[168px] lg:pb-32">
      {/* Below `sm`, object-cover's centered crop keeps only the flyer's
          busiest text band and cuts Afua's portrait out entirely — shifting
          the crop window right trades that text cluster for her portrait. */}
      <img
        src="/assets/images/afua-hero.png"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[78%_center] sm:object-center"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/70 to-ink/90" aria-hidden="true" />
      {/* The flyer carries its own baked-in headline/number/CTA, which would
          otherwise compete with the overlay copy below — this second scrim
          buries that left-of-center text cluster specifically, while leaving
          Afua's portrait on the right comparatively clear. */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(16,32,26,0.55)_0%,rgba(16,32,26,0.4)_45%,rgba(16,32,26,0.15)_68%,rgba(16,32,26,0)_90%)]"
        aria-hidden="true"
      />
      {/* Softens the hard cut into the white section below, matching the
          hero photo's own bottom edge instead of stopping abruptly. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" aria-hidden="true" />

      <Container size="prose" className="relative text-center">
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          <Ribbon className="inline-flex bg-white/15 font-mono text-xs uppercase tracking-[0.15em] text-white backdrop-blur-sm">
            GESOPS Contact
          </Ribbon>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">
            {HEADLINE_WORDS.map((word, i) => (
              <Fragment key={word}>
                <span className="inline-block overflow-hidden pb-1 align-bottom">
                  <motion.span
                    className={`inline-block ${word === 'Afua,' ? 'text-torch-300' : ''}`}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: '100%' }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: EASE_OUT, delay: 0.25 + i * 0.04 }}
                  >
                    {word}
                  </motion.span>
                </span>
                {i < HEADLINE_WORDS.length - 1 ? ' ' : ''}
              </Fragment>
            ))}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Afua can check your contribution balance, find your next statement, or help you register — day or night, right inside WhatsApp.
          </p>
          <div className="mt-9 flex flex-col items-center gap-3">
            <LinkButton href="https://wa.me/233531008103" target="_blank" rel="noopener noreferrer" size="lg">
              <WhatsappLogo size={18} weight="fill" />
              Message Afua
            </LinkButton>
            <span className="text-sm text-white/70">Or send &ldquo;Hi&rdquo; to 0531008103 to start chatting.</span>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
