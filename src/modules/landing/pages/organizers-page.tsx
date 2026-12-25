'use client';

import { useState } from 'react';
import { formatCount } from '@/common/helpers/format';
import { Foot } from '@/modules/landing/components/foot';
import { HowYouSell } from '@/modules/landing/components/how-you-sell';
import { LoadTest } from '@/modules/landing/components/load-test';
import { NameShow } from '@/modules/landing/components/name-show';
import { NotHereYet } from '@/modules/landing/components/not-here-yet';
import { OpeningAct } from '@/modules/landing/components/opening-act';
import { OrdersList } from '@/modules/landing/components/orders-list';
import { PersonDrawing } from '@/modules/landing/components/person';
import { RoomZoom } from '@/modules/landing/components/room-zoom';
import { ShowProvider } from '@/modules/landing/components/show';
import { Strip } from '@/modules/landing/components/strip';
import { WaitingRoom } from '@/modules/landing/components/waiting-room';
import { useGlide } from '@/modules/landing/hooks/use-glide';
import { useStops } from '@/modules/landing/hooks/use-stops';
import { useWalk } from '@/modules/landing/hooks/use-walk';
import '@/modules/landing/landing.css';
import '@/modules/landing/organizers.css';

const LATER = ['Early bird prices', 'One show, many dates', 'Cancel once, refund everyone'];

/** For somebody who puts on shows. The other end of the queue: it forms under their name, and only grows. */
export const OrganizersPage = () => (
  <ShowProvider>
    <PersonDrawing />
    <main className="landing">
      <NameShow />
      <HowYouSell />
      <RoomZoom />
      <WaitingRoom />
      <LoadTest />
      <OrdersList />
      <NotHereYet posters={LATER} />
      <OpeningAct />
    </main>
    <Foot />
    <CrowdStrip />
  </ShowProvider>
);

/** From here on people stand closer. */
const A_CROWD = 100;

function CrowdStrip() {
  const [people, setPeople] = useState(1);
  const [moved, setMoved] = useState(0);
  useGlide();
  useWalk(() => setMoved((times) => times + 1));
  useStops(({ dataset }) => {
    if (dataset.people) setPeople(Number(dataset.people));
  });
  return <Strip says={people === 1 ? '1 person' : `${formatCount(people)} people`} ahead={false} behind={people - 1} moved={moved} crowded={people > A_CROWD} />;
}
