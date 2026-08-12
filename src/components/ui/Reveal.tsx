import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { fadeUp, fadeUpReduced } from '../../lib/motion';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

interface RevealProps {
  children: ReactNode;
  className?: string;
}

/** Scroll-triggered entrance for a single standalone block (section headings, etc). */
export function Reveal({ children, className }: RevealProps) {
  const reduced = useReducedMotionSafe();

  return (
    <motion.div
      className={className}
      variants={reduced ? fadeUpReduced : fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      {children}
    </motion.div>
  );
}
