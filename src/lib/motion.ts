import type { Transition, Variants } from 'framer-motion';

/**
 * Central easing curves — Emil Kowalski's stronger, more intentional alternatives
 * to the built-in CSS/Framer eases. Every animated component in this app pulls
 * from these instead of inventing its own curve.
 */
export const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.77, 0, 0.175, 1];
export const EASE_DRAWER: [number, number, number, number] = [0.32, 0.72, 0, 1];

export const DUR = {
  press: 0.14,
  popoverIn: 0.18,
  popoverOut: 0.12,
  drawerOpen: 0.32,
  drawerClose: 0.22,
  card: 0.45,
} as const;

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

/** Origin-aware popover (nav dropdowns, tooltips) — never scales from 0 or from center. */
export const popoverScale: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: -4 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: DUR.popoverIn, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: -2,
    transition: { duration: DUR.popoverOut, ease: EASE_OUT },
  },
};

export const drawerTransition: Transition = {
  duration: DUR.drawerOpen,
  ease: EASE_DRAWER,
};

export const drawerExitTransition: Transition = {
  duration: DUR.drawerClose,
  ease: EASE_OUT,
};
