import { gsap } from 'gsap';
import { fillStretch, playMoments, stampDown, walkIn } from '@/common/helpers/scroll-animation';
import type { FramePlay, ScrollMoment } from '@/common/types/helpers';

const SIT_DOWN = { y: -40, opacity: 0, duration: 0.42, ease: 'power2.out', paused: true };
const STEPS_TO_THE_DOOR = 4;

export const playFrame = (frame: Element, play: FramePlay): void => {
  moveThings(frame, play);
  playMoments(play.stretch, [...sittersOf(frame, play), ...stampsOf(frame, play)]);
};

const findIn = (frame: Element, selector: string) =>
  gsap.utils.toArray<HTMLElement>(selector, frame);

const partOf = ({ from, to }: FramePlay, share: number) => from + (to - from) * share;

const moveThings = (frame: Element, { stretch, scrub, from, to }: FramePlay): void => {
  const timeline = gsap.timeline({
    scrollTrigger: { ...stretch, scrub, invalidateOnRefresh: true },
  });
  const moveOneByOne = (selector: string, start: gsap.TweenVars, stagger: number) => {
    const things = findIn(frame, selector);
    const duration = (to - from) / (1 + stagger * (things.length - 1));
    // Of a staggered `from`, a timeline puts only the first in its place beforehand
    for (const [index, thing] of things.entries()) {
      timeline.from(thing, { ...start, duration }, from + index * duration * stagger);
    }
  };
  moveOneByOne('.frame-poster', { yPercent: 130 }, 0.6);
  moveOneByOne('.frame-phone', { yPercent: 105 }, 0);
  moveOneByOne('.appearing', { opacity: 0 }, 0.8);
  const [firstShared] = findIn(frame, '.frame-shared');
  moveOneByOne(
    '.frame-shared',
    {
      x: (_, card: HTMLElement) => firstShared!.offsetLeft - card.offsetLeft,
      y: (_, card: HTMLElement) => firstShared!.offsetTop - card.offsetTop,
    },
    0,
  );
  const [walker] = findIn(frame, '.walks-in');
  if (walker) {
    walkIn(timeline, walker, {
      from: -90,
      steps: STEPS_TO_THE_DOOR,
      at: from,
      duration: to - from,
    });
  }
  fillStretch(timeline);
};

const sittersOf = (frame: Element, play: FramePlay): ScrollMoment[] =>
  findIn(frame, '.sitter')
    .toSorted((one, other) => Number(isVisitor(one)) - Number(isVisitor(other)))
    .map((sitter, index, sitters) => ({
      at: partOf(play, (0.8 * index) / sitters.length),
      animation: gsap.from(sitter, SIT_DOWN),
    }));

const isVisitor = (sitter: Element) => sitter.matches('.sitter-visitor');

const stampsOf = (frame: Element, play: FramePlay): ScrollMoment[] =>
  findIn(frame, '.tag, .stamp, .seat-name-sign').map((stamp, index) => ({
    at: partOf(play, 0.85 + index * 0.06),
    animation: stampDown(stamp),
  }));
