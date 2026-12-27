'use client';

import { gsap } from 'gsap';
import { ButtonLink } from '@/common/components/button';
import { GROUND } from '@/common/constants/ground';
import { BUTTON_TONE } from '@/common/constants/looks';
import { APP_ROUTE, DEMO_ROLE } from '@/common/constants/routes';
import { demoLink } from '@/common/helpers/demo-link';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import { PosterBringer } from '@/modules/buyers/components/poster-bringer';
import '@/modules/buyers/components/first-screen.css';

export const FirstScreen = () => {
  const sceneRef = useScrollScene<HTMLElement>((screen, { scrub }) => {
    gsap.fromTo(
      '.poster-bringer',
      { yPercent: 0 },
      { yPercent: 125, scrollTrigger: { trigger: screen, start: 0, end: 'bottom 30%', scrub } },
    );
  });
  return (
    <section ref={sceneRef} className={`${GROUND.VIOLET} first-screen`}>
      <div className="page-width first-screen-grid">
        <div className="first-screen-words">
          <h1 className="display">
            Find <span className="first-screen-shows">the shows</span>{' '}
            <span className="first-screen-untold">
              nobody told <br />
              you about.
            </span>
          </h1>
          <p className="first-screen-lead">
            Kataar is a ticket site. The shows stand in a queue, big or small, and the soonest goes
            first.
          </p>
          <ButtonLink
            href={demoLink(DEMO_ROLE.BUYER, APP_ROUTE.EXPLORE)}
            tone={BUTTON_TONE.PRIMARY}
          >
            Find an event
          </ButtonLink>
          <p className="first-screen-note">Not open yet. The shows are examples.</p>
        </div>
        <PosterBringer />
      </div>
    </section>
  );
};
