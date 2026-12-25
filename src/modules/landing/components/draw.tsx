'use client';

import { gsap } from 'gsap';
import { useState } from 'react';
import { Button } from '@/common/components/button';
import { formatCount } from '@/common/helpers/format';
import { ClosePage } from '@/modules/landing/components/close-page';
import { Person } from '@/modules/landing/components/person';
import { FIRST_DRAWN } from '@/modules/landing/constants';
import { lookOf } from '@/modules/landing/helpers/crowd';
import { happenAt, useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';

const PLACES = [3_204, 741, 2_960, 1_877, FIRST_DRAWN, 55, 3_411, 1_290, 12];
const YOU_AT = 4;
const LAST_AT = PLACES.length - 1;
const NAMES: Readonly<Record<number, string>> = { 0: 'First here', [YOU_AT]: 'You', [LAST_AT]: 'Last here' };
/** In no order at all, and the visitor last. */
const HANDED_OUT = [6, 1, 8, 3, 0, 7, 2, 5, YOU_AT];
const THIRSTY = 10;

/** Everybody who came before the opening gets a place at random. Pressing Refresh changes nothing about it, and neither does leaving. */
export function Draw() {
  const scene = useScrollScene<HTMLElement>((dusk, { wide }) => {
    const papers = gsap.utils.toArray<Element>('.draw-paper', dusk);
    const handed = HANDED_OUT.filter((i) => getComputedStyle(papers[i]!.parentElement!).display !== 'none');
    happenAt(
      { trigger: dusk, start: wide ? 'top 50%' : 'top 35%', end: wide ? 'top 5%' : 'top top' },
      handed.map((i, turn) => [turn / handed.length, gsap.from(papers[i]!, { scaleY: 0, transformOrigin: '50% 0', duration: 0.4, ease: 'power2.out', paused: true })]),
    );
  });
  const [refreshed, setRefreshed] = useState(0);
  return (
    <section ref={scene} aria-labelledby="draw-title" data-stop data-draw className="dusk relative full flex flex-col overflow-clip pt-14 lg:pt-20">
      <div className="wide grid gap-x-16 gap-y-6 lg:grid-cols-[1.15fr_1fr] lg:items-start">
        <h2 id="draw-title" className="headline draw-title">
          Refresh all you like.
        </h2>
        <div className="lg:pt-2.5">
          <p className="say">
            Some big sales have a waiting room: an online queue. Everyone there before sales open gets a random place, so refreshing gains nothing. Close the page, keep your place.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3.5">
            <Button className="land-paper" onClick={() => setRefreshed((times) => times + 1)}>
              <svg aria-hidden viewBox="0 0 20 20" className="again size-5" style={{ rotate: `${refreshed}turn` }}>
                <path d="M16.2 7.5A7 7 0 1 0 17 10M17 3v4.8h-4.8" fill="none" stroke="currentColor" strokeWidth="2.4" />
              </svg>
              Refresh
            </Button>
            <ClosePage />
          </div>
          <output className="figures mt-4 block min-h-[1.5em] text-lg leading-snug font-bold">{saysOf(refreshed)}</output>
          <p className="mt-2 text-[0.9375rem] font-semibold">This queue is an example. In a real one tickets keep selling, and a place is not a ticket.</p>
        </div>
      </div>
      <p className="sr-only">
        People hold paper numbers. Whoever came first holds {formatCount(PLACES[0]!)}, whoever came last holds {formatCount(PLACES[LAST_AT]!)}, and you hold {formatCount(FIRST_DRAWN)}.
      </p>
      <div aria-hidden className="draw">
        {PLACES.map((place, i) => (
          <div key={place} className="draw-person" data-extra={!(i in NAMES)} data-lit={i === YOU_AT || undefined}>
            {NAMES[i] && <b className="tag">{NAMES[i]}</b>}
            <Person look={i === YOU_AT ? undefined : lookOf(i < YOU_AT ? i : i + 1, 'blue')} />
            <span className="draw-paper display figures">{formatCount(place)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function saysOf(refreshed: number): string {
  if (refreshed === 0) return 'Refreshed 0 times.';
  return `Refreshed ${refreshed === 1 ? 'once' : `${refreshed} times`}. Still ${formatCount(FIRST_DRAWN)}.${refreshed >= THIRSTY ? ' Drink some water.' : ''}`;
}
