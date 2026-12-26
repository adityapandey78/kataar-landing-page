'use client';

import { PayToGoFirst } from '@/common/components/pay-to-go-first';
import { COMEDY_SHOW, EXAMPLE_SHOWS } from '@/common/constants/example-shows';
import { useSmoothScroll } from '@/common/hooks/use-smooth-scroll';
import { BuyerEmails } from '@/modules/organizers/components/buyer-emails';
import { FirstOrganizers } from '@/modules/organizers/components/first-organizers';
import { HowSellingWorks } from '@/modules/organizers/components/how-selling-works';
import { LoadTest } from '@/modules/organizers/components/load-test';
import { NameYourShow } from '@/modules/organizers/components/name-your-show';
import { RefundEveryone } from '@/modules/organizers/components/refund-everyone';
import { SellingCosts } from '@/modules/organizers/components/selling-costs';
import { ShowNameProvider } from '@/modules/organizers/components/show-name-provider';
import { StadiumZoom } from '@/modules/organizers/components/stadium-zoom';
import { WaitingRoom } from '@/modules/organizers/components/waiting-room';
import { useShowName } from '@/modules/organizers/hooks/use-show-name';

const VISITOR_PLACE = EXAMPLE_SHOWS.indexOf(COMEDY_SHOW);
const SHOWS_UP_TO_VISITORS = EXAMPLE_SHOWS.slice(VISITOR_PLACE - 3, VISITOR_PLACE + 1);

export const OrganizersPage = () => {
  useSmoothScroll();
  return (
    <ShowNameProvider>
      <main className="page">
        <NameYourShow />
        <VisitorInFront />
        <BuyerEmails />
        <SellingCosts />
        <HowSellingWorks />
        <RefundEveryone />
        <StadiumZoom />
        <WaitingRoom />
        <LoadTest />
        <FirstOrganizers />
      </main>
    </ShowNameProvider>
  );
};

const VisitorInFront = () => {
  const { name, posterSeed } = useShowName();
  return (
    <PayToGoFirst
      title="The stadium waits its turn."
      text="Your show is in February and theirs is in March, so yours stands in front. We are new and have no crowd yet, so we can't promise to fill your room."
      showsBefore={SHOWS_UP_TO_VISITORS}
      visitorShow={{ id: posterSeed, name }}
    />
  );
};
