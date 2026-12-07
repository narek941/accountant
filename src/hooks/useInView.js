import { useEffect, useState } from 'react';

// Returns true once the element has entered the viewport (fires once).
const useInView = (ref, { threshold = 0.2, rootMargin = '0px 0px -10% 0px' } = {}) => {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || inView) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, inView, threshold, rootMargin]);

  return inView;
};

export default useInView;
