'use client';

import { gsap } from 'gsap';
import { type CSSProperties, useState } from 'react';
import { Person } from '@/common/components/person';
import { Street } from '@/common/components/street';
import { Switch } from '@/common/components/switch';
import { GROUND } from '@/common/constants/ground';
import { guestLook } from '@/common/helpers/guest-look';
import { range } from '@/common/helpers/range';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import { TicketCounter } from '@/modules/organizers/components/ticket-counter';
import { crowdSpot, queueSpot } from '@/modules/organizers/helpers/crowd-spots';
import { useHasElapsed } from '@/modules/organizers/hooks/use-has-elapsed';
import '@/modules/organizers/components/waiting-room.css';

const PEOPLE_COUNT = 54;
const CHOOSING_COUNT = 5;
const DRAW_MS = 650;

const drawnPlace = (person: number) => (person * 23 + 11) % PEOPLE_COUNT;

const statusText = (isOn: boolean, arePlacesDrawn: boolean): string => {
  if (!isOn) {
    return 'Off. Everyone chooses at the same time.';
  }
  return arePlacesDrawn
    ? `On. ${PEOPLE_COUNT - CHOOSING_COUNT} waiting, ${CHOOSING_COUNT} choosing.`
    : 'Drawing places.';
};

export const WaitingRoom = () => {
  const [isOn, setIsOn] = useState(false);
  const arePlacesDrawn = useHasElapsed(DRAW_MS, isOn);
  const sceneRef = useScrollScene<HTMLElement>((section, { scrub }) => {
    gsap.from('.waiting-room-crowd', {
      x: '60vw',
      scrollTrigger: {
        trigger: section,
        start: 'top 85%',
        end: 'top 5%',
        scrub,
        invalidateOnRefresh: true,
      },
    });
  });
  return (
    <section
      ref={sceneRef}
      aria-labelledby="waiting-title"
      className={`${GROUND.YELLOW} full-height flex flex-col overflow-clip pt-8 lg:pt-20`}
    >
      <div className="page-width relative z-10 grid gap-x-16 gap-y-4 pb-4 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:pb-8">
        <h2 id="waiting-title" className="headline">
          Everyone at once? One switch.
        </h2>
        <div className="lg:pt-2.5">
          <p className="lead">
            The waiting room turns a rush into a queue. Everyone there before sales open gets a
            random place, then goes in when it's their turn.
          </p>
          <div className="waiting-room-switch">
            <Switch isOn={isOn} onChange={setIsOn}>
              Waiting room
            </Switch>
          </div>
          <output className="figures block min-h-[1.4em] font-bold lg:min-h-0">
            {statusText(isOn, arePlacesDrawn)}
          </output>
        </div>
      </div>
      <p className="sr-only">
        {isOn
          ? 'The crowd stands in a queue.'
          : 'A bunched-up crowd at the ticket counter. The switch turns it into a queue.'}
      </p>
      <Street className="waiting-room-street mt-auto">
        <TicketCounter />
        <div className="waiting-room-crowd" data-on={isOn}>
          {range(PEOPLE_COUNT).map((person) => (
            <CrowdPerson key={person} person={person} isInQueue={isOn} />
          ))}
        </div>
      </Street>
    </section>
  );
};

const CrowdPerson = ({ person, isInQueue }: { person: number; isInQueue: boolean }) => {
  const place = isInQueue ? drawnPlace(person) : person;
  const { x, y } = (isInQueue ? queueSpot : crowdSpot)(place, PEOPLE_COUNT);
  const style = {
    '--x': x.toFixed(3),
    '--y': y.toFixed(3),
    '--index': place,
    zIndex: Math.round(y * 100),
  } as CSSProperties;
  return (
    <span style={style}>
      <Person look={guestLook(person, GROUND.BLUE)} />
    </span>
  );
};
