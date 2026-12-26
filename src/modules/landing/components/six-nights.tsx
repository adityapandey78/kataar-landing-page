'use client';

import { gsap } from 'gsap';
import type { CSSProperties } from 'react';
import { Poster } from '@/common/components/poster';
import { Words } from '@/modules/landing/components/group';
import { STAMPED } from '@/modules/landing/components/steps';
import { SHOW } from '@/modules/landing/constants';
import { happenAt, useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';

const NIGHTS = [
  ['Fri 19 Feb', 'Sold out', '-1.3deg'],
  ['Sat 20 Feb', 'Sold out', '1deg'],
  ['Sun 21 Feb', '9 left', '-0.7deg'],
  ['Fri 26 Feb', 'On sale', '1.4deg'],
  ['Sat 27 Feb', 'On sale', '-1deg'],
  ['Sun 28 Feb', 'On sale', '0.7deg'],
] as const;
/** From here on the dates come down, one after another. */
const DATED = 0.5;
const ALL_SIX = 0.95;

/** One poster is dealt out into six, like cards. */
export function SixNights() {
  const scene = useScrollScene<HTMLElement>((section, { scrub }) => {
    const row = section.querySelector('.nights')!;
    const [nights, dates] = [gsap.utils.toArray<HTMLElement>('.nights > li'), gsap.utils.toArray<Element>('.night-date')];
    const [first] = nights;
    const stretch = { trigger: row, start: 'top 80%', end: 'top 22%' };
    const deal = gsap.timeline({ scrollTrigger: { ...stretch, scrub, invalidateOnRefresh: true } });
    for (const night of nights.slice(1)) deal.from(night, { x: () => first!.offsetLeft - night.offsetLeft, y: () => first!.offsetTop - night.offsetTop, duration: DATED + 0.2 }, 0);
    deal.set({}, {}, 1);
    happenAt(stretch, [
      ...dates.map((date, i): [number, gsap.core.Tween] => [DATED + i * 0.08, gsap.from(date, { y: -10, opacity: 0, ...STAMPED })]),
      [ALL_SIX, gsap.from('.nights-all', { y: -10, opacity: 0, ...STAMPED })],
    ]);
  });
  return (
    <section ref={scene} aria-labelledby="nights-title" className="scene six-nights">
      <Words id="nights-title" name="More than one night" title="Full house? Add another night." says="Each date has its own seats and its own sales, and buyers find them all on one page." />
      <p className="nights-all">One poster, six nights.</p>
      <ul className="nights">
        {NIGHTS.map(([date, tickets, turn]) => (
          <li key={date} style={{ '--turn': turn } as CSSProperties}>
            <Poster seed={SHOW.id} name={SHOW.name} />
            <p className="night-date">
              <b className="display">{date}</b> {tickets}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
