'use client';

import { gsap } from 'gsap';
import { ButtonLink } from '@/common/components/button';
import { Person } from '@/common/components/person';
import { Poster } from '@/common/components/poster';
import { Street } from '@/common/components/street';
import { EXAMPLE_SHOWS } from '@/common/constants/example-shows';
import { GROUND } from '@/common/constants/ground';
import { APP_ROUTE, DEMO_ROLE } from '@/common/constants/routes';
import { demoLink } from '@/common/helpers/demo-link';
import { walkIn } from '@/common/helpers/scroll-animation';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import { HindiName } from '@/modules/buyers/components/hindi-name';
import '@/modules/buyers/components/closing-scene.css';

const STEPS_TO_THE_DOOR = 5;
const SOONEST_SHOW = EXAMPLE_SHOWS[0]!;

export const ClosingScene = () => {
  const sceneRef = useScrollScene<HTMLElement>((section, { scrub }) => {
    const walk = gsap.timeline({
      scrollTrigger: {
        trigger: '.closing-scene-street',
        start: 'top 85%',
        end: 'bottom 85%',
        scrub,
        invalidateOnRefresh: true,
      },
    });
    const visitor = section.querySelector('.closing-scene-visitor')!;
    walkIn(walk, visitor, { from: '-58vw', steps: STEPS_TO_THE_DOOR });
  });
  return (
    <section
      ref={sceneRef}
      aria-labelledby="closing-title"
      className={`${GROUND.YELLOW} closing-scene`}
    >
      <HindiName />
      <div className="closing-scene-text">
        <p>This says kataar, the Hindi word for queue.</p>
        <h2 id="closing-title" className="display">
          The shows queue up. <span>You choose.</span>
        </h2>
        <ButtonLink href={demoLink(DEMO_ROLE.BUYER, APP_ROUTE.EXPLORE)} className="btn-dark">
          Find an event
        </ButtonLink>
      </div>
      <p className="sr-only">You walk to the door of a show, with your ticket on your phone.</p>
      <Street className="closing-scene-street">
        <div className="venue-poster">
          <Poster seed={SOONEST_SHOW.id} name={SOONEST_SHOW.name} />
        </div>
        <i className="venue-light" />
        <div className="venue">
          <i />
          <b>{SOONEST_SHOW.dayLabel}</b>
        </div>
        <span className="closing-scene-visitor">
          <Person />
          <i />
        </span>
      </Street>
    </section>
  );
};
