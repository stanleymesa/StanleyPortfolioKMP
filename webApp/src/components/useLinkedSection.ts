import { useLayoutEffect } from 'react';

/**
 * Opens a link such as /#contact at its section. The browser looks for the section before React has drawn it,
 * so it has to be done again here. After a reload or Back, the browser returns to the old place by itself.
 */
export function useLinkedSection() {
  useLayoutEffect(() => {
    const [visit] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    if (visit && visit.type !== 'navigate') return;
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, []);
}
