'use client';

import { gsap } from 'gsap';
import { Person } from '@/common/components/person';
import { GROUND } from '@/common/constants/ground';
import { EVERYTHING_PART } from '@/common/constants/routes';
import { guestLook } from '@/common/helpers/guest-look';
import { TITLE_SHADOW } from '@/common/helpers/letter-shadow';
import { range } from '@/common/helpers/range';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import '@/modules/everything/components/counter-scene.css';

const GUESTS = range(11);

export const CounterScene = () => {
  const sceneRef = useScrollScene<HTMLElement>((section, { scrub }) => {
    const arrival = gsap.timeline({
      scrollTrigger: { trigger: section, start: 'top 80%', end: 'bottom bottom', scrub },
    });
    arrival.from('.counter-guests', { x: -128, duration: 1 }, 0);
    arrival.from('.counter-visitor', { y: 96, duration: 1 }, 0);
  });
  return (
    <section
      ref={sceneRef}
      id={EVERYTHING_PART.SELLING}
      aria-labelledby="selling-title"
      className={`${GROUND.BLACK} counter-scene`}
    >
      <h2 id="selling-title" className="giant-title" style={{ textShadow: TITLE_SHADOW }}>
        You're selling
      </h2>
      <div aria-hidden className="counter-window">
        <div className="counter-guests">
          {GUESTS.map((guest) => (
            <Person key={guest} look={guestLook(guest + 2, GROUND.BLUE)} />
          ))}
        </div>
      </div>
      <i aria-hidden className="counter-ledge" />
      <span aria-hidden className="counter-visitor">
        <Person />
      </span>
    </section>
  );
};
