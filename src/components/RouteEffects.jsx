import { useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Scroll position of each visited history entry
const positions = new Map();

// On a new page: go to the top and move focus to the content.
// On Back/Forward: return to where the visitor was. The browser cannot do this
// itself, because it tries before React has rendered the page.
function RouteEffects() {
  const { key, pathname } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    const savePosition = () => positions.set(key, window.scrollY);
    window.addEventListener('scroll', savePosition, { passive: true });
    return () => window.removeEventListener('scroll', savePosition);
  }, [key]);

  useLayoutEffect(() => {
    if (navigationType === 'POP') {
      if (positions.has(key)) window.scrollTo(0, positions.get(key));
      return;
    }
    window.scrollTo(0, 0);
    document.querySelector('main')?.focus({ preventScroll: true });
    // Only when the page changes: search and filters also change key and type
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}

export default RouteEffects;
