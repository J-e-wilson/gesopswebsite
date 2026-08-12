import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { staggerContainer, staggerItem, staggerItemReduced } from '../../lib/motion';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
}

/**
 * Wraps a grid/list of cards. Children that are <StaggerItem> inherit the
 * hidden/visible animation state from this container automatically (Framer
 * Motion variant propagation) and stagger in 60ms apart once scrolled into view.
 */
export function StaggerGroup({ children, className }: StaggerGroupProps) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: StaggerGroupProps) {
  const reduced = useReducedMotionSafe();
  return (
    <motion.div className={className} variants={reduced ? staggerItemReduced : staggerItem}>
      {children}
    </motion.div>
  );
}
