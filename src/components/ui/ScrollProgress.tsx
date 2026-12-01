import { motion, useScroll, useSpring } from 'framer-motion';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

/** Thin fixed bar tracking page scroll progress, smoothed with a spring so it doesn't feel mechanical. */
export function ScrollProgress() {
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 300, damping: 40, restDelta: 0.001 });

  if (reduced) return null;

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-brand-600 via-navy-600 to-torch-600"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
