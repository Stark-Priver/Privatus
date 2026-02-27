/* ============================================
   useScrollAnimation Hook
   Uses IntersectionObserver to trigger entrance
   animations when elements scroll into view.
   ============================================ */
import { useEffect, useRef, useState } from 'react';

/**
 * @param {Object} options
 * @param {number} options.threshold - Visibility threshold (0–1)
 * @param {string} options.rootMargin - Root margin for observer
 * @returns {{ ref: React.RefObject, isVisible: boolean }}
 */
export default function useScrollAnimation({ threshold = 0.15, rootMargin = '0px' } = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element); // trigger once only
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [threshold, rootMargin]);

  return { ref, isVisible };
}
