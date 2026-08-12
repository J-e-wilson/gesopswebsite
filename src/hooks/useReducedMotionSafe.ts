import { useReducedMotion } from 'framer-motion';

/** framer-motion's useReducedMotion returns boolean | null during first paint; normalize to boolean. */
export function useReducedMotionSafe(): boolean {
  return useReducedMotion() ?? false;
}
