'use client';

import { gsap } from 'gsap';
import type { CSSProperties, ReactNode } from 'react';
import { happenAt, type Stretch, useScrollScene, walkIn } from '@/modules/landing/hooks/use-scroll-scene';

interface Step {
  title: string;
  text: string;
  /** Stands on a colour that goes with its place in the strip. */
  picture: ReactNode;
}

interface Props {
  title: string;
  steps: readonly Step[];
  className: string;
  /** How many stand in the queue by now, on the organizers' page. */
  people?: number;
}

/** How a stamp comes down: at once, and as a whole. */
export const STAMPED = { duration: 0.16, ease: 'power3.out', paused: true };
const SITS_DOWN = { duration: 0.42, ease: 'power2.out', paused: true };
const STEPS_TO_THE_DOOR = 4;
/** Of a held scene. The rest of it is for looking at what is there now. */
const PLAYED = 0.94;
/** They overlap: the next one begins before the last one is through. */
const EACH = 0.4;

/** Plays one picture between two parts of a stretch of scroll. Things go along with the scroll, people and stamps come as a whole. */
function playPicture(frame: Element, stretch: Stretch, scrub: number | true, from: number, to: number) {
  const find = (what: string) => gsap.utils.toArray<Element>(what, frame);
  const part = (share: number) => from + (to - from) * share;
  const things = gsap.timeline({ scrollTrigger: { ...stretch, scrub, invalidateOnRefresh: true } });
  const moves = (what: string, vars: gsap.TweenVars, stagger: number) => {
    const found = find(what);
    const each = (to - from) / (1 + stagger * (found.length - 1));
    // One by one: of a staggered `from`, a timeline puts only the first in its place beforehand
    for (const [i, thing] of found.entries()) things.from(thing, { ...vars, duration: each }, from + i * each * stagger);
  };
  moves('.frame-poster', { yPercent: 130 }, 0.6);
  moves('.frame-phone', { yPercent: 105 }, 0);
  moves('.drawn', { opacity: 0 }, 0.8);
  // Dealt out from the first one, like cards
  const [first] = find('.frame-shared') as HTMLElement[];
  moves('.frame-shared', { x: (_, card: HTMLElement) => first!.offsetLeft - card.offsetLeft, y: (_, card: HTMLElement) => first!.offsetTop - card.offsetTop }, 0);
  const [goer] = find('.goes-in');
  if (goer) walkIn(things, goer, -90, { steps: STEPS_TO_THE_DOOR, at: from, duration: to - from });
  // The whole stretch, or a timeline ends with its last tween
  things.set({}, {}, 1);

  const seated = find('.sits').toSorted((one, other) => Number(one.matches('.sits-mine')) - Number(other.matches('.sits-mine')));
  const stamped = find('.tag, .stamp, .sat-name');
  happenAt(stretch, [
    ...seated.map((who, i): [number, gsap.core.Tween] => [part((0.8 * i) / seated.length), gsap.from(who, { y: -40, opacity: 0, ...SITS_DOWN })]),
    ...stamped.map((what, i): [number, gsap.core.Tween] => [part(0.85 + i * 0.06), gsap.from(what, { y: -10, opacity: 0, ...STAMPED })]),
  ]);
}

/** All of Kataar in four pictures, as a comic strip: each one does its thing after the one before it. */
export function Steps({ title, steps, className, people }: Props) {
  const strip = useScrollScene<HTMLDivElement>((hold, { wide, scrub }) => {
    const frames = [...hold.querySelectorAll('.frames > li')];
    for (const [i, frame] of frames.entries()) {
      const begins = (i / (frames.length - 1)) * (1 - EACH);
      // A phone shows one after the other anyway
      if (wide) playPicture(frame, { trigger: hold, start: 'top 60%', end: 'bottom bottom' }, scrub, begins * PLAYED, (begins + EACH) * PLAYED);
      else playPicture(frame, { trigger: frame, start: 'top 85%', end: 'top 35%' }, scrub, 0, 1);
    }
  });
  return (
    <div ref={strip} className={`${className} hold hold-wide`} style={{ '--hold': 0.35 } as CSSProperties}>
      <section aria-labelledby="steps-title" data-stop data-people={people} className="full steps">
        <h2 id="steps-title" className="wide headline">
          {title}
        </h2>
        <ol className="wide frames">
          {steps.map(({ title: step, text, picture }, i) => (
            <li key={step}>
              <div aria-hidden className="frame">
                {picture}
              </div>
              <div className="frame-words">
                <span className="display figures">{i + 1}</span>
                <h3 className="display">{step}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
