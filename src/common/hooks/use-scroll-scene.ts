'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type RefObject, useRef } from 'react';
import { MEDIA } from '@/common/constants/media';
import { pinnedTop } from '@/common/helpers/scroll-animation';
import type { PlayScene, ShowSceneAtRest, StopScene } from '@/common/types/hooks';

gsap.registerPlugin(ScrollTrigger, useGSAP);
gsap.defaults({ ease: 'none' });

const SCREEN_CONDITIONS = {
  always: 'all',
  canMove: MEDIA.MOTION_ALLOWED,
  isWide: MEDIA.CAN_PIN_WIDE,
  isTouch: MEDIA.TOUCH,
};
/** A wheel comes in jerks, and a scene smooths them out. A finger does not. */
const CATCH_UP_SECONDS = 0.6;

/**
 * Sets up what the scroll plays in a scene, and again whenever the screen changes. With reduced motion, and without JavaScript, the
 * scene stands there as it ends. `showAtRest` is for scenes that need code even for that.
 */
export const useScrollScene = <Scene extends HTMLElement>(
  play: PlayScene<Scene>,
  showAtRest?: ShowSceneAtRest<Scene>,
): RefObject<Scene | null> => {
  const sceneRef = useRef<Scene>(null);
  useGSAP(() => {
    gsap.matchMedia(sceneRef).add(SCREEN_CONDITIONS, ({ conditions }) => {
      const scene = sceneRef.current;
      if (!scene) {
        return;
      }
      const { canMove, isWide, isTouch } = conditions!;
      if (!canMove) {
        return showAtRest?.(scene);
      }
      const stopMeasuring = keepLowerEndInSight(scene);
      const stop = play(scene, { isWide: isWide!, scrub: isTouch ? true : CATCH_UP_SECONDS });
      return () => {
        stopMeasuring();
        stop?.();
      };
    });
  });
  return sceneRef;
};

/** A pinned scene that is higher than the room under the header stops when its lower end is there, and not its upper end. */
const keepLowerEndInSight = (scene: HTMLElement): StopScene => {
  if (!scene.matches('.pinned')) {
    return () => {};
  }
  const measure = () => {
    scene.style.setProperty('--overflow-height', '0px');
    const room = document.documentElement.clientHeight - Number.parseFloat(pinnedTop(scene));
    const overflow = Math.max(0, scene.firstElementChild!.clientHeight - room);
    scene.style.setProperty('--overflow-height', `${overflow}px`);
  };
  measure();
  ScrollTrigger.addEventListener('refreshInit', measure);
  return () => ScrollTrigger.removeEventListener('refreshInit', measure);
};
