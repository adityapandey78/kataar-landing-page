'use client';

import { gsap } from 'gsap';
import { type CSSProperties, useState } from 'react';
import { Switch } from '@/common/components/switch';
import { useAfter } from '@/common/hooks/use-after';
import { Person } from '@/modules/landing/components/person';
import { Counter, Street } from '@/modules/landing/components/street';
import { heap, lanes, lookOf } from '@/modules/landing/helpers/crowd';
import { useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';

const PEOPLE = 54;
const CHOOSING = 5;
const DRAW_MS = 650;
const CROWD = Array.from({ length: PEOPLE }, (_, person) => person);
/** The draw mixes them: where somebody pushed says nothing about where they queue. */
const placeOf = (person: number) => (person * 23 + 11) % PEOPLE;

/** Everyone at once, and the switch that makes a queue of them. */
export function WaitingRoom() {
  const [on, setOn] = useState(false);
  const settled = useAfter(DRAW_MS, on);
  // They all come at once. Only the switch makes a queue of them
  const room = useScrollScene<HTMLElement>((street, { scrub }) => {
    gsap.from('.room-crowd', { x: '60vw', scrollTrigger: { trigger: street, start: 'top 85%', end: 'top 5%', scrub, invalidateOnRefresh: true } });
  });
  return (
    <section ref={room} aria-labelledby="room-title" data-stop data-people={PEOPLE} className="noon full flex flex-col overflow-clip pt-8 lg:pt-20">
      <div className="wide relative z-10 grid gap-x-16 gap-y-4 pb-4 lg:pb-8 lg:grid-cols-[1.15fr_1fr] lg:items-start">
        <h2 id="room-title" className="headline">
          Everyone at once? One switch.
        </h2>
        <div className="lg:pt-2.5">
          <p className="say">The waiting room turns a rush into a queue. Everyone there before sales open gets a random place, then goes in when it's their turn.</p>
          <div className="big-switch">
            <Switch on={on} onChange={setOn}>
              Waiting room
            </Switch>
          </div>
          <output className="figures block min-h-[1.4em] font-bold lg:min-h-0">{saysOf(on, settled)}</output>
        </div>
      </div>
      <p className="sr-only">{on ? 'The crowd stands in a queue.' : 'A bunched-up crowd at the ticket counter. The switch turns it into a queue.'}</p>
      <Street className="room-street mt-auto">
        <Counter className="room-counter" />
        <div className="room-crowd" data-on={on}>
          {CROWD.map((person) => {
            const place = placeOf(person);
            const { x, y } = on ? lanes(place, PEOPLE) : heap(person, PEOPLE);
            return (
              <span key={person} style={{ '--x': x.toFixed(3), '--y': y.toFixed(3), '--i': on ? place : person, zIndex: Math.round(y * 100) } as CSSProperties}>
                <Person look={lookOf(person, 'blue')} />
              </span>
            );
          })}
        </div>
      </Street>
    </section>
  );
}

function saysOf(on: boolean, settled: boolean): string {
  if (!on) return 'Off. Everyone chooses at the same time.';
  return settled ? `On. ${PEOPLE - CHOOSING} waiting, ${CHOOSING} choosing.` : 'Drawing places.';
}
