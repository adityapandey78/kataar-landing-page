'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type RefObject, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);
gsap.defaults({ ease: 'none' });

export const MOVES = '(prefers-reduced-motion: no-preference)';
const SCREENS = {
  all: 'all',
  moves: MOVES,
  /** Room enough to hold a scene of four pictures. `landing.css` asks the same for `.hold-wide`. */
  wide: '(width >= 64rem) and (height >= 42rem)',
  touch: '(pointer: coarse)',
};
/** Seconds a scene takes to catch up with a wheel, which comes in jerks. A finger does not. */
const CATCH_UP = 0.6;

export const movesLess = () => !matchMedia(MOVES).matches;

/** The stretch of scroll that plays something, in the words of ScrollTrigger. */
export interface Stretch {
  trigger: Element;
  start: string | (() => string);
  end: string;
}

interface Screen {
  wide: boolean;
  scrub: number | true;
}

/**
 * Sets up what the scroll plays in a scene, and takes it down again when the screen changes. For somebody who wants no
 * movement, and without JavaScript, the scene stands there as it ends: `atRest` is for drawings that somebody has to draw.
 */
export function useScrollScene<T extends HTMLElement>(play: (scene: T, screen: Screen) => (() => void) | void, atRest?: (scene: T) => (() => void) | void): RefObject<T | null> {
  const target = useRef<T>(null);
  useGSAP(() => {
    gsap.matchMedia(target).add(SCREENS, ({ conditions }) => {
      const scene = target.current;
      if (!scene) return;
      const { moves, wide, touch } = conditions!;
      if (!moves) return atRest?.(scene);
      const letGo = holdWhole(scene);
      const stop = play(scene, { wide: wide!, scrub: touch ? true : CATCH_UP });
      return () => {
        letGo();
        stop?.();
      };
    });
  });
  return target;
}

/** A held scene that is higher than the room under the header shows its lower end before it stops. */
function holdWhole(hold: HTMLElement): () => void {
  if (!hold.matches('.hold')) return () => {};
  const measure = () => {
    hold.style.setProperty('--over', '0px');
    const room = document.documentElement.clientHeight - Number.parseFloat(stopOf(hold));
    hold.style.setProperty('--over', `${Math.max(0, hold.firstElementChild!.clientHeight - room)}px`);
  };
  measure();
  ScrollTrigger.addEventListener('refreshInit', measure);
  return () => ScrollTrigger.removeEventListener('refreshInit', measure);
}

const stopOf = (hold: HTMLElement) => getComputedStyle(hold.firstElementChild!).top;

/** Where a held scene stops, for the start of a stretch. */
export const whereHeld = (hold: HTMLElement) => () => `top ${stopOf(hold)}`;

/** Each of these happens by itself and as a whole once the scroll has come to its part of the stretch, and is undone above it. */
export function happenAt(stretch: Stretch, moments: [part: number, happens: gsap.core.Animation][]): void {
  const check = ({ progress }: ScrollTrigger) => {
    for (const [part, happens] of moments) {
      if (progress > part) happens.play();
      else happens.reverse();
    }
  };
  ScrollTrigger.create({ ...stretch, onUpdate: check, onRefresh: check });
}

/** Somebody comes along from `from`, in a timeline that the scroll plays. A little up and down makes a walk of it. */
export function walkIn(timeline: gsap.core.Timeline, who: Element, from: string | number, { steps, at = 0, duration = 1 }: { steps: number; at?: number; duration?: number }): void {
  // Both ends are said: a `from` that is measured again takes the place it stands at for its end
  timeline.fromTo(who, { x: from }, { x: 0, duration }, at);
  timeline.fromTo(who, { yPercent: 0 }, { yPercent: -4, duration: duration / steps / 2, repeat: steps * 2 - 1, yoyo: true, ease: 'sine.inOut' }, at);
}
