'use client';

import { gsap } from 'gsap';
import { ButtonLink } from '@/common/components/button';
import { appLink } from '@/common/helpers/app-link';
import { Hindi } from '@/modules/landing/components/hindi';
import { Person } from '@/modules/landing/components/person';
import { Counter, Street } from '@/modules/landing/components/street';
import { useScrollScene, walkIn } from '@/modules/landing/hooks/use-scroll-scene';

const STEPS_AWAY = 5;

/** The street of the first screen, one day later: nobody has to stand in it. */
export function NextNoon() {
  const street = useScrollScene<HTMLElement>((noon, { scrub }) => {
    const walk = gsap.timeline({ scrollTrigger: { trigger: '.next-street', start: 'top 85%', end: 'max', scrub, invalidateOnRefresh: true } });
    walkIn(walk, noon.querySelector('.next-you')!, '-58vw', { steps: STEPS_AWAY });
  });
  return (
  <section ref={street} aria-labelledby="noon-title" data-stop data-last className="noon relative flex full flex-col overflow-clip pt-14 lg:pt-20">
    <Hindi className="mx-auto w-[88vw] lg:w-[min(72vw,120svh)]" />
    <div className="wide relative z-10 pt-8 pb-10 lg:pt-10">
      <p className="text-[1.375rem] leading-tight font-extrabold lg:text-[2rem]">Kataar. Hindi for queue. Our job.</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-10 gap-y-5">
        <h2 id="noon-title" className="headline">
          We queue. You book.
        </h2>
        <ButtonLink href={appLink('/explore')} className="land-dark">
          Find an event
        </ButtonLink>
      </div>
    </div>
    <p className="sr-only">The street is empty, and you walk off with your ticket.</p>
    <Street className="next-street mt-auto">
      <Counter className="noon-counter" />
      <span className="next-you">
        <Person />
        <i className="next-ticket" />
      </span>
    </Street>
  </section>
  );
}
