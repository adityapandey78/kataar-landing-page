'use client';

import { gsap } from 'gsap';
import type { CSSProperties } from 'react';
import { ButtonLink } from '@/common/components/button';
import { CONTACT_EMAIL, letterTo } from '@/common/helpers/contact';
import { OpenStore } from '@/modules/landing/components/open-store';
import { Person } from '@/modules/landing/components/person';
import { useShow } from '@/modules/landing/components/show';
import { Sign } from '@/modules/landing/components/sign';
import { lookOf } from '@/modules/landing/helpers/crowd';
import { useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';

/** From the back of the house to the front row. */
const ROWS = [24, 19, 15, 11, 8];

/** The house as the visitor would see it from the stage, under the name they typed. */
export function OpeningAct() {
  const { name } = useShow();
  const stage = useScrollScene<HTMLDivElement>((_, { scrub }) => {
    const opens = gsap.timeline({ scrollTrigger: { trigger: '.house', start: 'top 95%', end: 'bottom bottom', scrub } });
    for (const [curtain, side] of [['.curtain-left', -100], ['.curtain-right', 100]] as const) opens.fromTo(curtain, { x: 0, xPercent: 0 }, { xPercent: side }, 0);
  });
  return (
    <section aria-labelledby="act-title" className="on-deep relative overflow-clip">
      <div ref={stage} className="act">
        <Sign name={name} />
        <div className="wide act-words">
          <h2 id="act-title" className="headline">
            Be our opening act.
          </h2>
          <div className="lg:pt-2.5">
            <p className="say">
              Kataar is new, and we would rather say so. Be one of our first organizers.{CONTACT_EMAIL && ' Send us your show, city, date and number of seats.'}
            </p>
            {CONTACT_EMAIL ? (
              <ButtonLink href={letterTo(CONTACT_EMAIL, 'My show', 'Name of the show: \nCity: \nDate: \nNumber of seats: ')} className="land-paper mt-6">
                Write to us
              </ButtonLink>
            ) : (
              <OpenStore className="btn land-paper mt-6" />
            )}
          </div>
        </div>
        <div aria-hidden className="house">
          {ROWS.map((seats, row) => (
            <div key={seats} className="house-row" style={{ '--seats': seats } as CSSProperties}>
              {Array.from({ length: seats }, (_, seat) => (
                // oxlint-disable-next-line react/no-array-index-key -- they stay seated
                <Person key={seat} bust look={lookOf(row * 5 + seat, 'deep')} />
              ))}
            </div>
          ))}
          <div className="curtain curtain-left" />
          <div className="curtain curtain-right" />
        </div>
      </div>
      <p className="sr-only">The house seen from the stage, full of people.</p>
    </section>
  );
}
