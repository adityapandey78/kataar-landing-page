'use client';

import { gsap } from 'gsap';
import { Person } from '@/modules/landing/components/person';
import { lookOf } from '@/modules/landing/helpers/crowd';
import { shadeOf, SIGN_INKS } from '@/modules/landing/helpers/shade';
import { useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';

const AT_THE_WINDOW = Array.from({ length: 11 }, (_, person) => person);
const SHADE = shadeOf(SIGN_INKS, 0.0072, 7);

/** The rope ends at a counter. From here on the pink figure stands behind it. */
export function BehindTheCounter() {
  const scene = useScrollScene<HTMLElement>((counter, { scrub }) => {
    const comes = gsap.timeline({ scrollTrigger: { trigger: counter, start: 'top 80%', end: 'bottom bottom', scrub } });
    comes.from('.window-people', { x: -128, duration: 1 }, 0).from('.window-you', { y: 96, duration: 1 }, 0);
  });
  return (
    <section ref={scene} id="selling" aria-labelledby="selling-title" className="night behind">
      <h2 id="selling-title" className="shout" style={{ textShadow: SHADE }}>
        You're selling
      </h2>
      <div aria-hidden className="window">
        <div className="window-people">
          {AT_THE_WINDOW.map((person) => (
            <Person key={person} look={lookOf(person + 2, 'blue')} />
          ))}
        </div>
      </div>
      <i aria-hidden className="window-ledge" />
      <span aria-hidden className="window-you">
        <Person />
      </span>
    </section>
  );
}
