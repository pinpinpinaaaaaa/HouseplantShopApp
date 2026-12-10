import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// On a new page: go to the top and move focus to the content.
// On Back/Forward the browser restores the scroll position itself.
function RouteEffects() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType === 'POP') return;
    window.scrollTo(0, 0);
    document.querySelector('main')?.focus({ preventScroll: true });
    // Only when the page changes: filter updates also change navigationType
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}

export default RouteEffects;
