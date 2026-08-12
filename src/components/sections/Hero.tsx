import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { EASE_OUT, EASE_IN_OUT } from '../../lib/motion';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { LinkButton } from '../ui/Button';
import { Ribbon } from '../ui/Ribbon';
import { PhoenixWing } from '../ui/PhoenixWing';
import { MEMBER_PORTAL_URL } from '../../lib/nav';

const slides = [
  { src: '/assets/images/carousel/02-students-reading-classroom.jpg', alt: 'Two students reading together in a classroom in the Oti Region of Ghana' },
  { src: '/assets/images/carousel/01-teacher-assisting-student.jpg', alt: 'A teacher assisting a pupil with schoolwork in a Ghanaian classroom' },
  { src: '/assets/images/carousel/05-tamale-market.jpg', alt: 'Community members at a busy market in Tamale, Ghana' },
  { src: '/assets/images/carousel/04-accra-skyline.jpg', alt: 'Modern office skyline in Accra, Ghana' },
];

const AUTOPLAY_MS = 6000;

const arrowClasses =
  'hidden lg:flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white ' +
  'transition-[transform,border-color] duration-150 ease-emil-out hover:border-white/60 active:scale-90 z-10';

export function Hero() {
  const reduced = useReducedMotionSafe();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(0);

  useEffect(() => {
    if (reduced || paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [reduced, paused]);

  function go(next: number) {
    setIndex(((next % slides.length) + slides.length) % slides.length);
  }

  return (
    <section
      className="relative overflow-hidden bg-brand-950"
      aria-roledescription="carousel"
      aria-label="Who GESOPS serves"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 40) go(index + (dx > 0 ? -1 : 1));
      }}
    >
      <div className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: reduced ? 1 : 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.4 : 1.1, ease: EASE_IN_OUT }}
          >
            <img src={slides[index].src} alt={slides[index].alt} className="h-full w-full object-cover" loading="eager" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-brand-950/70 via-brand-950/50 to-navy-900/60 mix-blend-multiply" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-brand-950 to-transparent" />

      <PhoenixWing className="pointer-events-none absolute -right-10 bottom-0 h-[85%] w-auto mix-blend-screen text-brand-300/60 lg:right-4" />

      <div className="relative mx-auto max-w-7xl px-4 pb-28 pt-32 sm:px-6 lg:px-8 lg:pb-36 lg:pt-44">
        <motion.div
          className="max-w-3xl"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          <Ribbon className="bg-navy-700 font-mono text-xs uppercase tracking-[0.15em] text-navy-100">
            <span className="h-1.5 w-1.5 rounded-full bg-torch-400" />
            Regulated by NPRA &middot; Act 766
          </Ribbon>
          <h1 className="mt-6 font-display text-6xl font-bold leading-[0.95] tracking-tighter text-white sm:text-7xl lg:text-[5.5rem]">
            Securing the retirement of{' '}
            <span className="text-torch-300">Ghana Education Service</span> staff
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-brand-100/90">
            GESOPS is your Tier-2 Occupational Pension Scheme &mdash; managed professionally, paid promptly, and built to give every GES member clarity and confidence about their future.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <LinkButton href="#ussd" size="lg">Register via USSD</LinkButton>
            <LinkButton href={MEMBER_PORTAL_URL} variant="outline-inverse" size="lg">Member Portal Login</LinkButton>
          </div>
        </motion.div>
      </div>

      <button aria-label="Previous slide" onClick={() => go(index - 1)} className={`absolute left-4 top-1/2 -translate-y-1/2 xl:left-6 ${arrowClasses}`}>
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button aria-label="Next slide" onClick={() => go(index + 1)} className={`absolute right-4 top-1/2 -translate-y-1/2 xl:right-6 ${arrowClasses}`}>
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="absolute bottom-6 left-4 z-10 flex items-center sm:left-6 lg:left-8">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            onClick={() => go(i)}
            aria-label={`Go to slide ${i + 1}`}
            className="flex items-center p-3"
          >
            <span
              className={
                'h-1.5 rounded-full transition-[width,background-color] duration-300 ease-emil-out ' +
                (i === index ? 'w-8 bg-white' : 'w-1.5 bg-white/35 hover:bg-white/60')
              }
            />
          </button>
        ))}
      </div>
    </section>
  );
}
