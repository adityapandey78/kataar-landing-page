'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffectEvent } from 'react';
import { MOVES } from '@/modules/landing/hooks/use-scroll-scene';

/** Of the screen's height, scrolled for the first time. */
const STEP = 0.15;
/** Nobody runs in a queue, however fast somebody scrolls. */
const STEP_MS = 340;
const SETTLE_SECONDS = 0.2;

/** The queue of a page takes a step for each new bit of it. Nobody goes backwards in a queue, so the way up changes nothing. */
export function useWalk(onStep: () => void): void {
  const step = useEffectEvent(onStep);
  useGSAP(() => {
    gsap.matchMedia().add(MOVES, () => {
      let furthest = scrollY;
      let last = 0;
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const now = performance.now();
          if (self.scroll() < furthest + STEP * innerHeight || now - last < STEP_MS) return;
          furthest = self.scroll();
          last = now;
          step();
        },
      });
      // A longer name, another font or an opened answer moves everything below it
      const measure = gsap.delayedCall(SETTLE_SECONDS, () => ScrollTrigger.refresh()).pause();
      const watcher = new ResizeObserver(() => measure.restart(true));
      watcher.observe(document.body);
      return () => watcher.disconnect();
    });
  });
}
