import type { Transition, Variants } from 'framer-motion';

/**
 * Content fades (scroll reveals, hero crossfade) aren't gesture-driven —
 * nothing is grabbed or dragged — so a fixed duration/curve is appropriate
 * for them. Anything the user can touch (dropdowns, the mobile drawer)
 * uses the springs below instead: springs are inherently interruptible and
 * start from the live on-screen value, which a duration-based curve can't do.
 */
export const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.77, 0, 0.175, 1];

export const DUR = {
  popoverOut: 0.12,
  card: 0.45,
} as const;

/**
 * Spring presets mapped from Apple's own damping/response table
 * (WWDC18 "Designing Fluid Interfaces"). Framer Motion's bounce+duration
 * spring API maps directly: bounce 0 = critically damped (damping 1.0, no
 * overshoot); higher bounce = lower damping ratio. Reserve bounce for
 * elements a gesture actually set in motion — a menu that just appeared
 * shouldn't overshoot, but a sheet the user pulled into place can.
 */
export const SPRING_UI: Transition = { type: 'spring', bounce: 0, duration: 0.35 };
export const SPRING_SHEET_IN: Transition = { type: 'spring', bounce: 0.2, duration: 0.35 };
export const SPRING_SHEET_OUT: Transition = { type: 'spring', bounce: 0, duration: 0.25 };

/** Scroll-triggered entrance for a single element (headings, standalone blocks). */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR.card, ease: EASE_OUT },
  },
};

/** Container for a grid/list of cards — staggers each child's fadeUp on scroll. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR.card, ease: EASE_OUT },
  },
};

/**
 * prefers-reduced-motion variants: keep the opacity fade (it aids comprehension —
 * content isn't just popping into existence) but drop the translateY movement.
 */
export const fadeUpReduced: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2, ease: EASE_OUT } },
};

export const staggerItemReduced: Variants = fadeUpReduced;

/** Scroll-triggered entrance for image/photo content — scales in rather than sliding, since a flat photo popping up 16px reads as text-motion applied to the wrong material. */
export const scaleItem: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: DUR.card, ease: EASE_OUT },
  },
};

export const scaleItemReduced: Variants = fadeUpReduced;

/**
 * Origin-aware popover (nav dropdowns, tooltips) — never scales from 0 or
 * from center. The user directly triggered this (hover/click), so it
 * springs open rather than easing on a fixed curve; dismissal stays a
 * quick fade since exits should always feel instant, not bouncy.
 */
export const popoverScale: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: -4 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: SPRING_UI,
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: -2,
    transition: { duration: DUR.popoverOut, ease: EASE_OUT },
  },
};
