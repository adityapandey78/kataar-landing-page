'use client';

import { Costs } from '@/modules/landing/components/costs';
import { HowYouSell } from '@/modules/landing/components/how-you-sell';
import { LoadTest } from '@/modules/landing/components/load-test';
import { NameShow } from '@/modules/landing/components/name-show';
import { OpeningAct } from '@/modules/landing/components/opening-act';
import { OrdersList } from '@/modules/landing/components/orders-list';
import { PayFirst } from '@/modules/landing/components/pay-first';
import { RefundAll } from '@/modules/landing/components/refund-all';
import { RoomZoom } from '@/modules/landing/components/room-zoom';
import { ShowProvider, useShow } from '@/modules/landing/components/show';
import { WaitingRoom } from '@/modules/landing/components/waiting-room';
import { SHOW, SHOWS } from '@/modules/landing/constants';
import { useGlide } from '@/modules/landing/hooks/use-glide';
import '@/modules/landing/organizers.css';

/** The visitor's own show, and the three before it. */
const UP_TO_MINE = SHOWS.slice(SHOWS.findIndex(({ id }) => id === SHOW.id) - 3).slice(0, 4);

/** For somebody who puts on shows. Theirs stands in the same queue as the big ones. */
export function OrganizersPage() {
  useGlide();
  return (
    <ShowProvider>
      <main className="landing">
        <NameShow />
        <BeingFound />
        <OrdersList />
        <Costs />
        <HowYouSell />
        <RefundAll />
        <RoomZoom />
        <WaitingRoom />
        <LoadTest />
        <OpeningAct />
      </main>
    </ShowProvider>
  );
}

function BeingFound() {
  const { name, seed } = useShow();
  return (
    <PayFirst
      title="The stadium waits its turn."
      says="Your show is in February and theirs is in March, so yours stands in front. We are new and have no crowd yet, so we can't promise to fill your room."
      others={UP_TO_MINE}
      mine={{ id: seed, name }}
    />
  );
}
