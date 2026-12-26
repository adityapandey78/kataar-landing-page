'use client';

import { gsap } from 'gsap';
import type { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { Switch as OnOff } from '@/common/components/switch';
import { Person } from '@/modules/landing/components/person';
import { ShowQueue } from '@/modules/landing/components/show-queue';
import { EXAMPLE_TODAY } from '@/modules/landing/constants';
import { inQueue, saysOf, type Switch, SWITCHES, whyNot } from '@/modules/landing/helpers/shows';
import { useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';

/** Up and down while the queue goes by. */
const STEPS = 8;
/** In the crowd at the back, the one the reason hangs over. */
const REASON_AT = 2;

/** The shows queue up, the soonest in front, and the visitor walks along and chooses. */
export function FirstScreen() {
  const [asked, setAsked] = useState<ReadonlySet<Switch>>(new Set());
  const queue = inQueue(asked);
  const reason = queue.filter(({ back }) => back)[REASON_AT];
  const moving = useRef<HTMLDivElement>(null);
  const walk = useRef<ScrollTrigger>(null);
  const first = useScrollScene<HTMLElement>((section, { wide, scrub }) => {
    // On a phone the finger moves the queue
    if (!wide) return;
    const zone = section.querySelector<HTMLElement>('.queue')!;
    const goes = gsap.timeline({ scrollTrigger: { trigger: section, start: 0, end: 'bottom 40%', scrub, invalidateOnRefresh: true } });
    goes.to('.queue-moves', { x: () => -Math.max(0, lengthOf(zone) - zone.clientWidth), duration: 1 }, 0);
    goes.to('.queue-you > svg', { yPercent: -2, duration: 0.5 / STEPS, repeat: STEPS * 2 - 1, yoyo: true, ease: 'sine.inOut' }, 0);
    walk.current = goes.scrollTrigger!;
    return () => {
      walk.current = null;
    };
  });
  // Whoever is left makes another length of queue, and only the page knows how long
  // oxlint-disable-next-line react/exhaustive-effect-dependencies
  useEffect(() => walk.current?.refresh(), [asked]);

  const press = (what: Switch, on: boolean) => {
    const next = new Set(asked);
    if (on) next.add(what);
    else next.delete(what);
    setAsked(next);
    moving.current!.scrollLeft = 0;
  };

  return (
    <section ref={first} className="noon first">
      <div className="first-words">
        <h1 className="display">
          Find the show <span>nobody told you about.</span>
        </h1>
        <p className="say">Kataar is a ticket site. The shows stand in a queue, big or small, and the soonest goes first.</p>
        <p className="first-note">Not open yet. These shows are examples, and in them today is {EXAMPLE_TODAY}.</p>
        <fieldset className="first-switches">
          <legend className="sr-only">Show only</legend>
          {SWITCHES.map(([what, name]) => (
            <OnOff key={what} on={asked.has(what)} onChange={(on) => press(what, on)}>
              {name}
            </OnOff>
          ))}
        </fieldset>
        <output className="first-says">{saysOf(queue)}</output>
      </div>
      <p className="sr-only">Nine people stand in a queue, and each holds up the poster of a show. The soonest show is in front. You look at them, in pink.</p>
      <div className="queue">
        <div aria-hidden className="pavement" />
        <div ref={moving} className="queue-moves">
          <ShowQueue shows={queue} />
          {reason && (
            <b aria-hidden className="tag queue-reason" style={{ '--at': reason.at } as CSSProperties}>
              {whyNot(asked)}
            </b>
          )}
        </div>
        <span aria-hidden className="queue-you">
          <b className="tag">You, just looking</b>
          <Person />
        </span>
      </div>
    </section>
  );
}

/** Up to the last one that stays. Their places count, and not where they are on their way there. */
function lengthOf(zone: HTMLElement): number {
  const list = zone.querySelector<HTMLElement>('.shows')!;
  const stay = list.querySelectorAll<HTMLElement>('[data-back="false"]');
  return list.offsetLeft + stay.length * stay[0]!.offsetWidth;
}
