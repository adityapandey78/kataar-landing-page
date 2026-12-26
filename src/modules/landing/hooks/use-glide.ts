'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { MOVES } from '@/modules/landing/hooks/use-scroll-scene';

/** What part of the way that is left the page goes with every frame. Less is a longer glide. */
const GLIDE = 0.085;
const SETTLE_SECONDS = 0.2;

/** A mouse wheel comes in jerks, and the page glides over them. A finger, a keyboard and the scrollbar scroll as they always do. */
export function useGlide(): void {
  useGSAP(() => {
    gsap.matchMedia().add(MOVES, () => {
      // An open list scrolls by itself, and holds the page
      const glide = new Lenis({ lerp: GLIDE, allowNestedScroll: true, autoToggle: true });
      const go = (seconds: number) => glide.raf(seconds * 1_000);
      glide.on('scroll', ScrollTrigger.update);
      // One clock for both, which does not slow down to catch up: the scroll would run away from its scenes
      gsap.ticker.add(go);
      gsap.ticker.lagSmoothing(0);
      // A longer name, another font or an opened answer moves every scene below it
      const measure = gsap.delayedCall(SETTLE_SECONDS, () => ScrollTrigger.refresh()).pause();
      const watcher = new ResizeObserver(() => measure.restart(true));
      watcher.observe(document.body);
      return () => {
        watcher.disconnect();
        gsap.ticker.remove(go);
        glide.destroy();
      };
    });
  });
}
