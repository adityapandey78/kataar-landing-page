'use client';

import { gsap } from 'gsap';
import { ButtonLink } from '@/common/components/button';
import { Poster } from '@/common/components/poster';
import { demoLink } from '@/common/helpers/app-link';
import { Hindi } from '@/modules/landing/components/hindi';
import { Person } from '@/modules/landing/components/person';
import { Street } from '@/modules/landing/components/street';
import { SHOWS } from '@/modules/landing/constants';
import { useScrollScene, walkIn } from '@/modules/landing/hooks/use-scroll-scene';

const STEPS_TO_THE_DOOR = 5;
const [FIRST] = SHOWS;

/** What the name means, and the first show of the queue: the visitor walks to its door. */
export function LastScene() {
  const scene = useScrollScene<HTMLElement>((section, { scrub }) => {
    const walk = gsap.timeline({ scrollTrigger: { trigger: '.last-street', start: 'top 85%', end: 'bottom 85%', scrub, invalidateOnRefresh: true } });
    walkIn(walk, section.querySelector('.goer')!, '-58vw', { steps: STEPS_TO_THE_DOOR });
  });
  return (
    <section ref={scene} aria-labelledby="last-title" className="noon last">
      <Hindi className="last-hindi" />
      <div className="last-words">
        <p>This says kataar, the Hindi word for queue.</p>
        <h2 id="last-title" className="display">
          The shows queue up. <span>You choose.</span>
        </h2>
        <ButtonLink href={demoLink('buyer', '/explore')} className="land-dark">
          Find an event
        </ButtonLink>
      </div>
      <p className="sr-only">You walk to the door of a show, with your ticket on your phone.</p>
      <Street className="last-street">
        <div className="venue-poster">
          <Poster seed={FIRST!.id} name={FIRST!.name} />
        </div>
        <i className="venue-light" />
        <div className="venue">
          <i />
          <b>{FIRST!.when}</b>
        </div>
        <span className="goer">
          <Person />
          <i />
        </span>
      </Street>
    </section>
  );
}
