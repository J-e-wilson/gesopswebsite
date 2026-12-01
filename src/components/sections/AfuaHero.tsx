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
 * The original artwork (afua-hero.png) is a full promotional flyer whose
 * left ~60% is its own baked-in copy (name, phone number, "available 24/7").
 * Rather than burying that copy under dark scrims, the hero is a light split
 * layout: real HTML copy on the left, and on the right just Afua.
 *
 * afua-portrait.webp is cut from that flyer (x 830-1280, y 128-704), with
 * the flyer's white area behind her refilled from its green backdrop so the
 * background is even, then padded 74px on the left with that same backdrop
 * (feathered into the old crop edge) so her face sits at the exact
 * horizontal centre, where the vignette and the disc are centred. The mask then dissolves every edge into the white
 * page, longest at the bottom where the flyer's frame cuts her off, so the
 * picture has no hard edges anywhere.
 */
const MASK = [
  // Oval vignette centred on her face and shoulders: no box corners anywhere.
  // `closest-side` sizes the ellipse to the image's own edges, so the fade
  // reaches fully transparent exactly at the left, right and top edges.
  // Solid until 78% of the way out, so she stays at full strength and only
  // a thin band at the very edge dissolves.
  // Centred on the same point as the green disc behind her.
  'radial-gradient(closest-side at 50% 50%, #000 78%, transparent 100%)',
  // Fade along the base, where the flyer's frame cuts her off, finishing
  // just inside the bottom of the green disc.
  'linear-gradient(to bottom, #000 74%, transparent 96%)',
].join(', ');

export function AfuaHero() {
  const reduced = useReducedMotionSafe();

  return (
    <section className="relative overflow-hidden bg-white pb-0 pt-12 sm:pt-16 lg:pt-8">
      {/* Soft brand bloom behind the portrait, giving it somewhere to sit on
          the white page. A plain radial gradient rather than a blurred blob:
          it reaches transparent well inside the section, so there's no hard
          cut-off at the section's bottom edge, and no costly blur filter. */}
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{ background: 'radial-gradient(ellipse 45% 60% at 76% 45%, rgba(211, 240, 220, 0.85) 0%, rgba(211, 240, 220, 0.35) 45%, transparent 75%)' }}
        aria-hidden="true"
      />

      <Container size="wide" className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <motion.div
            className="text-center lg:text-left"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
          >
            <Ribbon className="inline-flex bg-navy-700 font-mono text-xs uppercase tracking-[0.15em] text-navy-100">
              GESOPS Contact
            </Ribbon>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              {HEADLINE_WORDS.map((word, i) => (
                <Fragment key={word}>
                  <span className="inline-block overflow-hidden pb-1 align-bottom">
                    <motion.span
                      className={`inline-block ${word === 'Afua,' ? 'text-torch-600' : ''}`}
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
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-600 lg:mx-0">
              Afua can check your contribution balance, find your next statement, or help you register. Day or night, right inside WhatsApp.
            </p>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-5 lg:justify-start">
              <LinkButton href="https://wa.me/233531008103" target="_blank" rel="noopener noreferrer" size="lg">
                <WhatsappLogo size={18} weight="fill" />
                Message Afua
              </LinkButton>
              <span className="text-sm text-gray-500">
                Or send &ldquo;Hi&rdquo; to <span className="font-semibold text-ink">053 100 8103</span>
              </span>
            </div>
          </motion.div>

          <motion.div
            className="relative mx-auto w-full max-w-[19rem] sm:max-w-[26rem] lg:max-w-[32rem]"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.7, delay: 0.2 }}
          >
            {/* A soft green disc behind her, so the portrait sits on a defined
                shape instead of floating in white. Brighter at the centre,
                deepening to the crest green at its rim, with a faint ring. */}
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[108%] -translate-x-1/2 -translate-y-1/2 rounded-full ring-1 ring-brand-600/15"
              style={{ background: 'radial-gradient(circle at 50% 40%, #eef9f1 0%, #d3f0dc 55%, #a6e0ba 100%)' }}
              aria-hidden="true"
            />
            {/* Decorative: the headline and copy beside it already introduce Afua. */}
            <img
              src="/assets/images/afua-portrait.webp"
              alt=""
              aria-hidden="true"
              width={524}
              height={576}
              className="pointer-events-none relative block h-auto w-full select-none"
              style={{
                maskImage: MASK,
                WebkitMaskImage: MASK,
                maskComposite: 'intersect',
                WebkitMaskComposite: 'source-in',
              }}
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
