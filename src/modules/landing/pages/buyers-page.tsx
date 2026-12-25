'use client';

import { formatCount } from '@/common/helpers/format';
import { Draw } from '@/modules/landing/components/draw';
import { Foot } from '@/modules/landing/components/foot';
import { HowItWorks } from '@/modules/landing/components/how-it-works';
import { LiveTicket } from '@/modules/landing/components/live-ticket';
import { NextNoon } from '@/modules/landing/components/next-noon';
import { Noon } from '@/modules/landing/components/noon';
import { NotHereYet } from '@/modules/landing/components/not-here-yet';
import { OtherEnd } from '@/modules/landing/components/other-end';
import { PersonDrawing } from '@/modules/landing/components/person';
import { Strip } from '@/modules/landing/components/strip';
import { WhatsOn } from '@/modules/landing/components/whats-on';
import { useQueue, useYou, YouProvider } from '@/modules/landing/components/you';
import { YourTurn } from '@/modules/landing/components/your-turn';
import { FIRST_DRAWN } from '@/modules/landing/constants';
import { seatWords } from '@/modules/landing/helpers/sale';
import { useGlide } from '@/modules/landing/hooks/use-glide';
import { useStops } from '@/modules/landing/hooks/use-stops';
import { useWalk } from '@/modules/landing/hooks/use-walk';
import '@/modules/landing/landing.css';
import '@/modules/landing/buyers.css';

const LATER = ['Pass a ticket to a friend', 'Resell at face value or less', 'Hear when tickets come back'];

/** For somebody who wants to see a show. The page is a queue, and they stand in it: from noon to the next noon, until nobody is ahead. */
export const BuyersPage = () => (
  <YouProvider>
    <PersonDrawing />
    <main className="landing">
      <Noon />
      <HowItWorks />
      <WhatsOn />
      <Draw />
      <YourTurn />
      <LiveTicket />
      <NotHereYet posters={LATER} />
      <OtherEnd />
      <NextNoon />
    </main>
    <Foot />
    <YourStrip />
  </YouProvider>
);

function YourStrip() {
  const { ahead, moved } = useQueue();
  const { turn, seat, hurry, takeTurn, arrive } = useYou();
  useGlide();
  useWalk(() => hurry(1));
  useStops(({ dataset }) => {
    if (dataset.turn !== undefined) takeTurn();
    if (dataset.draw !== undefined) arrive(FIRST_DRAWN);
  });
  return <Strip says={saysOf(ahead, turn, seat)} ahead={!turn} behind={30} moved={moved} />;
}

function saysOf(ahead: number, turn: boolean, seat: number | null): string {
  if (seat !== null) return seatWords(seat);
  return turn ? 'Your turn' : `${formatCount(ahead)} ahead of you`;
}
