'use client';

import { type RefObject, useEffect, useRef, useState } from 'react';

/**
 * `rest`: as it stands without JavaScript, or for somebody who wants no movement. `ready`: about to play, and out of sight.
 * `play`: once, when somebody gets to it. It ends as it rests.
 */
export type Scene = 'rest' | 'ready' | 'play';

/** It plays once its top is well into the screen. Upwards there is no end, for somebody who jumps past it. */
const REACHED = '99999px 0px -30% 0px';

export const movesLess = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** For drawings that are work: nobody has come this far, so there is nothing to draw. */
export const notReached = (scene: Scene) => scene === 'ready' || (scene === 'rest' && !movesLess());

export function useScene<T extends Element>(): [RefObject<T | null>, Scene] {
  const target = useRef<T>(null);
  const [scene, setScene] = useState<Scene>('rest');
  useEffect(() => {
    if (movesLess() || !target.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry!.isIntersecting) return setScene('ready');
        setScene('play');
        observer.disconnect();
      },
      { rootMargin: REACHED },
    );
    observer.observe(target.current);
    return () => observer.disconnect();
  }, []);
  return [target, scene];
}
