'use client';

import { PayToGoFirst } from '@/common/components/pay-to-go-first';
import { EXAMPLE_SHOWS } from '@/common/constants/example-shows';
import { useSmoothScroll } from '@/common/hooks/use-smooth-scroll';
import { CancelledShow } from '@/modules/buyers/components/cancelled-show';
import { ClosingScene } from '@/modules/buyers/components/closing-scene';
import { EventKinds } from '@/modules/buyers/components/event-kinds';
import { EventSearch } from '@/modules/buyers/components/event-search';
import { FirstScreen } from '@/modules/buyers/components/first-screen';
import { HowBuyingWorks } from '@/modules/buyers/components/how-buying-works';
import { SeatPicker } from '@/modules/buyers/components/seat-picker';
import { SellInvite } from '@/modules/buyers/components/sell-invite';
import { ShowFinder } from '@/modules/buyers/components/show-finder';

const SHOWS_BEFORE_THE_STADIUM = EXAMPLE_SHOWS.slice(-5, -1);

export const BuyersPage = () => {
  useSmoothScroll();
  return (
    <main className="page">
      <FirstScreen />
      <ShowFinder />
      <EventKinds />
      <EventSearch />
      <PayToGoFirst
        title="Money can't jump this queue."
        text="The soonest show stands in front. A big show with a later date waits behind a small one. Go on, offer us money."
        showsBefore={SHOWS_BEFORE_THE_STADIUM}
      />
      <HowBuyingWorks />
      <SeatPicker />
      <CancelledShow />
      <SellInvite />
      <ClosingScene />
    </main>
  );
};
