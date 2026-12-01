import { useEffect, useState } from 'react';

/** True when the user has asked the OS to reduce transparency effects (e.g.
 * macOS's "Reduce Transparency"). Mirrors the `.material` CSS fallback
 * (backdrop-blur panels fall back to solid white) for cases that need to
 * know this in JS, not just CSS — like a header that blends fully into the
 * page and shouldn't attempt that for users who've opted out of see-through
 * surfaces. */
export function useReducedTransparency(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-transparency: reduce)');
    setReduced(mql.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return reduced;
}
