import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { LinkButton } from '../ui/Button';
import { DeviceShowcase } from '../ui/DeviceShowcase';
import { MEMBER_PORTAL_URL } from '../../lib/nav';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

const features = [
  { label: 'Balance', body: 'Check your contribution balance whenever you need it.' },
  { label: 'Statements', body: 'Look up your member statements without visiting an office.' },
  { label: 'Anywhere', body: 'Log in from a laptop or smartphone, wherever you are.' },
];

/**
 * The Member Portal preview that follows a photo hero. When an admin sets a
 * banner image, the hero becomes a full-bleed photo and the device mockups
 * move here: a light, Crest Green Tint section that steps the page back
 * down from the dark photo into the light body of the site, with the
 * laptop + phone given real context (what the portal does) beside them.
 */
export function PortalPreview() {
  const reduced = useReducedMotionSafe();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  // Devices drift slightly slower than the page: the same depth cue the hero uses.
  const devicesY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [40, -40]);
  const glowY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-60, 60]);

  return (
    <section ref={sectionRef} aria-labelledby="portal-preview-heading" className="relative overflow-hidden bg-brand-50 py-28 lg:py-36">
      {/* Soft studio-light bloom behind the devices; the same treatment the
          no-photo hero uses, so the mockups look identically lit wherever they appear. */}
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute right-[-10%] top-1/4 h-[36rem] w-[48rem] rounded-full bg-brand-200/50 blur-[120px]"
        aria-hidden="true"
      />
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute bottom-0 right-1/4 h-[22rem] w-[22rem] rounded-full bg-torch-200/25 blur-[100px]"
        aria-hidden="true"
      />

      <Container size="wide" className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-[5fr_7fr] lg:gap-12">
          <Reveal className="max-w-xl">
            <h2 id="portal-preview-heading" className="font-display text-5xl font-bold tracking-tighter text-ink sm:text-6xl">
              Your pension, at a glance
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-600">
              The GESOPS Member Portal keeps your Tier-2 pension details in one place.
            </p>

            <ul className="mt-10 space-y-5">
              {features.map((f) => (
                <li key={f.label} className="border-t-2 border-ink/10 pt-4">
                  <span className="font-display text-base font-semibold text-ink">{f.label}</span>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">{f.body}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <LinkButton href={MEMBER_PORTAL_URL} size="lg">Log in to the Member Portal</LinkButton>
              <a
                href="#ussd"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors duration-150 hover:text-brand-700"
              >
                No smartphone? Use *733#
                <ArrowRight size={16} className="transition-transform duration-150 ease-emil-out group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Between sm and lg the devices span the full width, so inset them to
              keep the leaning phone (shown from sm up) inside the section, with
              room below it. On mobile the phone is hidden and needs neither. */}
          <motion.div style={{ y: devicesY }} className="sm:px-10 sm:pb-24 lg:px-0 lg:pb-0">
            <DeviceShowcase inView />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
