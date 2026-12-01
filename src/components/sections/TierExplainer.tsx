import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Reveal } from '../ui/Reveal';
import { StaggerGroup, StaggerItem } from '../ui/StaggerGrid';
import { Container } from '../ui/Container';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

const sources = [
  {
    tag: 'HISTORICAL',
    period: 'Pre-2010',
    title: 'Past Credits',
    body: 'Contributions from your first date of employment through December 2009.',
    tint: 'text-navy-700',
    dot: 'bg-navy-700',
  },
  {
    tag: 'TPFA',
    period: '2010-2016',
    title: 'Temporary Pension Fund Account',
    body: '5% contributions made on your behalf from 1 January 2010 to 31 August 2016.',
    tint: 'text-torch-600',
    dot: 'bg-torch-600',
  },
  {
    tag: 'ONGOING',
    period: '2016-date',
    title: 'Regular Monthly Contributions',
    body: 'Funds contributed and managed from September 2016 to date.',
    tint: 'text-brand-700',
    dot: 'bg-brand-700',
  },
];

export function TierExplainer() {
  const reduced = useReducedMotionSafe();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 0.8', 'end 0.6'] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="calculator" className="py-28 lg:py-36">
      <Container size="wide">
        <Reveal className="mb-16 max-w-2xl">
          <h2 className="font-display text-5xl font-bold tracking-tighter text-ink sm:text-6xl">Where your retirement benefits come from</h2>
          <p className="mt-5 text-lg text-gray-500">Your Tier-2 pension is built from three sources, layered over the course of your career.</p>
        </Reveal>

        <StaggerGroup ref={timelineRef} className="relative mx-auto max-w-3xl space-y-12">
          <div className="absolute bottom-1 left-[7px] top-2 w-px bg-gray-200" aria-hidden="true" />
          <motion.div
            className="absolute bottom-1 left-[7px] top-2 w-px origin-top bg-brand-600"
            style={{ scaleY: reduced ? 1 : lineScale }}
            aria-hidden="true"
          />
          {sources.map((source) => (
            <StaggerItem key={source.tag} className="relative flex gap-6">
              <span className={`relative z-10 mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full ${source.dot}`} aria-hidden="true" />
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className={`font-mono text-xs uppercase tracking-[0.1em] ${source.tint}`}>{source.tag}</span>
                  <span className="font-mono text-xs text-gray-600">{source.period}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">{source.title}</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-500">{source.body}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
