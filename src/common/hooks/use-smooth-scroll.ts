'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { MEDIA } from '@/common/constants/media';

/** The part of the way left that the page goes with every frame. Less is a longer glide. */
const GLIDE = 0.085;

/** For a mouse wheel. A finger, a keyboard and the scrollbar scroll as they always do. */
export const useSmoothScroll = (): void => {
  useGSAP(() => {
    gsap.matchMedia().add(MEDIA.MOTION_ALLOWED, () => {
      // An open list scrolls by itself, and the page waits
      const lenis = new Lenis({ lerp: GLIDE, allowNestedScroll: true, autoToggle: true });
      const advance = (seconds: number) => lenis.raf(seconds * 1_000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(advance);
      // A clock that slows down to catch up would let the scroll run away from its scenes
      gsap.ticker.lagSmoothing(0);
      // A longer name or another font moves every scene below it. `true` waits for the end of a scroll: measuring would stop it halfway
      const pageSize = new ResizeObserver(() => ScrollTrigger.refresh(true));
      pageSize.observe(document.body);
      return () => {
        pageSize.disconnect();
        gsap.ticker.remove(advance);
        lenis.destroy();
      };
    });
  });
};
