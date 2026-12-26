'use client';

import { CalledOff } from '@/modules/landing/components/called-off';
import { FirstScreen } from '@/modules/landing/components/first-screen';
import { HowItWorks } from '@/modules/landing/components/how-it-works';
import { LastScene } from '@/modules/landing/components/last-scene';
import { OtherEnd } from '@/modules/landing/components/other-end';
import { PayFirst } from '@/modules/landing/components/pay-first';
import { WhatsOn } from '@/modules/landing/components/whats-on';
import { YourTurn } from '@/modules/landing/components/your-turn';
import { SHOWS } from '@/modules/landing/constants';
import { useGlide } from '@/modules/landing/hooks/use-glide';
import '@/modules/landing/buyers.css';

/** The last four before the big one. */
const OTHERS = SHOWS.slice(-5, -1);

/** For somebody who wants to go out. The shows queue up, and they find one, pay for it, and go. */
export function BuyersPage() {
  useGlide();
  return (
    <main className="landing">
      <FirstScreen />
      <WhatsOn />
      <PayFirst title="Money can't jump this queue." says="The soonest show stands in front. A big show with a later date waits behind a small one. Go on, offer us money." others={OTHERS} />
      <HowItWorks />
      <YourTurn />
      <CalledOff />
      <OtherEnd />
      <LastScene />
    </main>
  );
}
