import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import { forwardRef } from 'react';
import { staggerContainer, staggerItem, staggerItemReduced } from '../../lib/motion';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
}

interface StaggerItemProps extends StaggerGroupProps {
  /** Override the default fade-up entrance — e.g. `scaleItem` for photo/image content. */
  variant?: Variants;
  reducedVariant?: Variants;
}

/**
 * Wraps a grid/list of cards. Children that are <StaggerItem> inherit the
 * hidden/visible animation state from this container automatically (Framer
 * Motion variant propagation) and stagger in 60ms apart once scrolled into view.
 * Forwards its ref so callers can drive a scroll-linked effect (e.g. useScroll)
 * off the same element the stagger reveal is anchored to.
 */
export const StaggerGroup = forwardRef<HTMLDivElement, StaggerGroupProps>(function StaggerGroup(
  { children, className },
  ref,
) {
  return (
    <motion.div
      ref={ref}
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      {children}
    </motion.div>
  );
});

export function StaggerItem({ children, className, variant, reducedVariant }: StaggerItemProps) {
  const reduced = useReducedMotionSafe();
  return (
    <motion.div className={className} variants={reduced ? (reducedVariant ?? staggerItemReduced) : (variant ?? staggerItem)}>
      {children}
    </motion.div>
  );
}
