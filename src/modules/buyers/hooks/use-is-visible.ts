'use client';

import { type RefObject, useEffect, useRef, useState } from 'react';

const VISIBLE_SHARE = 0.15;

export const useIsVisible = <T extends Element>(): [RefObject<T | null>, boolean] => {
  const elementRef = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry!.isIntersecting), {
      threshold: VISIBLE_SHARE,
    });
    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    return () => observer.disconnect();
  }, []);
  return [elementRef, isVisible];
};
