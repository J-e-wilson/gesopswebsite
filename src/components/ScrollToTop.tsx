import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * React Router doesn't reset scroll on navigation, and the browser's native
 * "scroll to #hash on load" is unreliable in an SPA (the target element may
 * not exist yet on the frame the browser tries to scroll). Handle both cases
 * explicitly: no hash -> scroll to top; hash -> scroll to that element once
 * it's actually in the DOM.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const id = hash.slice(1);
    const raf = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'auto' });
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash]);

  return null;
}
