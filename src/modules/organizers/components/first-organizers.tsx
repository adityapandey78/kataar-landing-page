'use client';

import { gsap } from 'gsap';
import type { CSSProperties } from 'react';
import { ButtonLink } from '@/common/components/button';
import { Person } from '@/common/components/person';
import { GROUND } from '@/common/constants/ground';
import { DEMO_ROLE } from '@/common/constants/routes';
import { CONTACT_EMAIL, showEmailLink } from '@/common/helpers/contact';
import { demoLink, OPEN_STORE_LABEL } from '@/common/helpers/demo-link';
import { guestLook } from '@/common/helpers/guest-look';
import { range } from '@/common/helpers/range';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import { NameBanner } from '@/modules/organizers/components/name-banner';
import { useShowName } from '@/modules/organizers/hooks/use-show-name';
import '@/modules/organizers/components/first-organizers.css';

const AUDIENCE_ROWS = [24, 19, 15, 11, 8];

export const FirstOrganizers = () => {
  const { name } = useShowName();
  const stageRef = useScrollScene<HTMLDivElement>((_, { scrub }) => {
    const opening = gsap.timeline({
      scrollTrigger: { trigger: '.audience', start: 'top 95%', end: 'bottom bottom', scrub },
    });
    opening.fromTo('.stage-curtain-left', { x: 0, xPercent: 0 }, { xPercent: -100 }, 0);
    opening.fromTo('.stage-curtain-right', { x: 0, xPercent: 0 }, { xPercent: 100 }, 0);
  });
  return (
    <section aria-labelledby="first-title" className={`${GROUND.VIOLET} relative overflow-clip`}>
      <div ref={stageRef} className="first-organizers">
        <NameBanner name={name} />
        <div className="page-width first-organizers-text">
          <h2 id="first-title" className="headline">
            Be our opening act.
          </h2>
          <div className="lg:pt-2.5">
            <p className="lead">
              Kataar is new, and we would rather say so. Be one of our first organizers.
              {CONTACT_EMAIL && ' Send us your show, city, date and number of seats.'}
            </p>
            {CONTACT_EMAIL ? (
              <ButtonLink href={showEmailLink(CONTACT_EMAIL)} className="btn-paper mt-6">
                Write to us
              </ButtonLink>
            ) : (
              <ButtonLink href={demoLink(DEMO_ROLE.ORGANIZER)} className="btn-paper mt-6">
                {OPEN_STORE_LABEL}
              </ButtonLink>
            )}
          </div>
        </div>
        <Audience />
      </div>
      <p className="sr-only">The house seen from the stage, full of people.</p>
    </section>
  );
};

const Audience = () => (
  <div aria-hidden className="audience">
    {AUDIENCE_ROWS.map((seatCount, row) => (
      <div
        key={seatCount}
        className="audience-row"
        style={{ '--seats': seatCount } as CSSProperties}
      >
        {range(seatCount).map((seat) => (
          <Person key={seat} isBust look={guestLook(row * 5 + seat, GROUND.VIOLET)} />
        ))}
      </div>
    ))}
    <div className="stage-curtain stage-curtain-left" />
    <div className="stage-curtain stage-curtain-right" />
  </div>
);
