import { useState, useEffect } from 'react';

const QUERIES = {
  sm: '(min-width: 640px)',
  md: '(min-width: 768px)',
  lg: '(min-width: 1024px)',
  xl: '(min-width: 1280px)',
};

export const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(() => window.matchMedia(QUERIES[query] || query).matches);

  useEffect(() => {
    const mq = window.matchMedia(QUERIES[query] || query);
    const handler = (e) => setMatches(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [query]);

  return matches;
};
