import { motion } from 'framer-motion';
import { LaptopMockup } from './LaptopMockup';
import { PhoneMockup } from './PhoneMockup';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

/**
 * The laptop + leaning phone pairing — the site's signature Member Portal
 * preview. Shared by the no-photo hero and PortalPreview (the section that
 * carries the devices when the hero shows a banner photo instead).
 *
 * `inView` switches the entrance from on-mount (above the fold, in the hero)
 * to on-scroll (further down the page), so the devices never finish their
 * entrance before the visitor can actually see them.
 */
export function DeviceShowcase({ inView = false, className = '' }: { inView?: boolean; className?: string }) {
  const reduced = useReducedMotionSafe();
  const trigger = inView
    ? { whileInView: 'shown' as const, viewport: { once: true, margin: '-80px' } }
    : { animate: 'shown' as const };

  return (
    <motion.div
      className={`relative mx-auto w-full max-w-3xl ${className}`}
      initial="hidden"
      {...trigger}
      variants={{
        hidden: reduced ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.96 },
        shown: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', bounce: 0, duration: 0.6, delay: 0.15 } },
      }}
    >
      <LaptopMockup />
      {/* Phone leans against the laptop's base, from `sm:` up. Below that,
          the laptop's stat cards stack into a single tall column, leaving no
          safe spot for the phone that doesn't cover real text, and a visitor
          on a narrow screen is already living the "phone view" firsthand.
          At `sm:`+ it only overlaps the chart (decorative bars) and the
          frame/hinge, never the stat cards, which carry readable text. */}
      <motion.div
        className="absolute right-1 hidden w-[18%] sm:-bottom-28 sm:-right-4 sm:block"
        variants={{
          hidden: reduced ? { opacity: 0, rotate: 6 } : { opacity: 0, y: 16, scale: 0.9, rotate: 6 },
          shown: { opacity: 1, y: 0, scale: 1, rotate: 6, transition: { type: 'spring', bounce: 0, duration: 0.5, delay: 0.45 } },
        }}
      >
        <PhoneMockup className="w-full" />
      </motion.div>
    </motion.div>
  );
}
