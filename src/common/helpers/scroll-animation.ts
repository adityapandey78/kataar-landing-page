import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ScrollMoment, ScrollStretch, Walk } from '@/common/types/helpers';

const STAMP = { y: -10, opacity: 0, duration: 0.16, ease: 'power3.out', paused: true };

export const stampDown = (target: gsap.TweenTarget): gsap.core.Tween => gsap.from(target, STAMP);

/** Without this a timeline ends with its last tween, and its scroll plays it too slowly. */
export const fillStretch = (timeline: gsap.core.Timeline): gsap.core.Timeline =>
  timeline.set({}, {}, 1);

export const followScroll = (
  stretch: ScrollStretch,
  onProgress: (progress: number) => void,
): ScrollTrigger => {
  const report = ({ progress }: ScrollTrigger) => onProgress(progress);
  return ScrollTrigger.create({ ...stretch, onUpdate: report, onRefresh: report });
};

/** Each moment is undone above its place in the scroll. */
export const playMoments = (stretch: ScrollStretch, moments: ScrollMoment[]): void => {
  followScroll(stretch, (progress) => {
    for (const { at, animation } of moments) {
      if (progress > at) {
        animation.play();
      } else {
        animation.reverse();
      }
    }
  });
};

export const walkIn = (
  timeline: gsap.core.Timeline,
  walker: Element,
  { from, steps, at = 0, duration = 1 }: Walk,
): void => {
  // Both ends are said: a `from` that is measured again takes the place it stands at for its end
  timeline.fromTo(walker, { x: from }, { x: 0, duration }, at);
  timeline.fromTo(
    walker,
    { yPercent: 0 },
    {
      yPercent: -4,
      duration: duration / steps / 2,
      repeat: steps * 2 - 1,
      yoyo: true,
      ease: 'sine.inOut',
    },
    at,
  );
};

export const pinnedTop = (pinned: HTMLElement): string =>
  getComputedStyle(pinned.firstElementChild!).top;

/** The `start` of a stretch that begins when the scene is pinned. */
export const whenPinned = (pinned: HTMLElement) => () => `top ${pinnedTop(pinned)}`;

/** Once the visitor has pressed, the scroll leaves the scene to them. */
export const stopFollowingOnClick = (scroll: ScrollTrigger, element: Element): void =>
  element.addEventListener('click', () => scroll.kill(), { once: true });
