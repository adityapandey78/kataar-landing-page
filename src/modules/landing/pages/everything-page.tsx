'use client';

import Link from 'next/link';
import { BehindTheCounter } from '@/modules/landing/components/behind-the-counter';
import { BoxOffice } from '@/modules/landing/components/box-office';
import { Crowd } from '@/modules/landing/components/crowd';
import { EarlyBird } from '@/modules/landing/components/early-bird';
import { Group, Lines } from '@/modules/landing/components/group';
import { OnePrice } from '@/modules/landing/components/one-price';
import { SixNights } from '@/modules/landing/components/six-nights';
import { SoldOut } from '@/modules/landing/components/sold-out';
import { Trek } from '@/modules/landing/components/trek';
import { shadeOf, SIGN_INKS } from '@/modules/landing/helpers/shade';
import { useGlide } from '@/modules/landing/hooks/use-glide';
import '@/modules/landing/everything.css';

const SHADE = shadeOf(SIGN_INKS, 0.0072, 7);
const HALVES = [
  ["You're going", '#going'],
  ["You're selling", '#selling'],
] as const;

/** What is built, for both sides of the counter. One roped queue folds down the whole page, and everybody in it holds up something a visitor gets. */
export function EverythingPage() {
  useGlide();
  return (
    <main className="landing">
      <section data-fold="right" className="on-deep group hero">
        <div className="wide">
          <h1 className="shout" style={{ textShadow: SHADE }}>
            What you get, <span className="block">in one queue.</span>
          </h1>
          <p className="say">What you get when you're going, what you get when you're selling, and at the end, what you don't get yet.</p>
        </div>
        <Crowd ground="on-deep" way="right" shape="two" from={2} boards={HALVES} />
      </section>

      <Group id="going" ground="noon" way="left" from={5} boards={['Pay by UPI or card.', 'Free tickets have no fee.']}>
        <OnePrice />
      </Group>
      <Group
        ground="dusk"
        way="right"
        from={11}
        boards={['Your exact seat, on a live map.', 'Pick first. Sign in later.', 'Held for 8 minutes while you pay.', 'Waiting room on big sales. Refreshing gains nothing.', 'A limit on tickets per person.']}
      >
        <SoldOut />
      </Group>
      <Group ground="on-paper" way="left" without from={14} boards={['Age limit, language, gates, address, and who sells.', 'A short video, when there is one.', 'One press puts it in your calendar.']}>
        <Trek />
      </Group>
      <Lines
        title="Finding something to do"
        ground="on-rani"
        way="right"
        shape="big"
        from={19}
        boards={["What's on in your city this weekend.", 'Search by performer, place or kind of event.', 'Treks and festivals have pages of their own.', 'The top of the list is not for sale.']}
      />

      <BehindTheCounter />

      <Group
        ground="noon"
        way="left"
        from={24}
        boards={['Sales open by themselves, at noon if you like.', 'One switch turns the rush into a queue.', "Free event? Then we're free too.", 'Your own store page, under your name.', "On Explore too, once we've said yes."]}
      >
        <EarlyBird />
      </Group>
      <Group ground="dusk" way="right" from={28} boards={['A season pass: one ticket, all the nights.', 'Next year? Copy the event, change the date.']}>
        <SixNights />
      </Group>
      <Group ground="night" way="left" shape="one" without from={33} boards={["Download every buyer's name before the doors open."]}>
        <BoxOffice />
      </Group>
      <Lines
        title="Where you stand"
        ground="on-paper"
        way="right"
        shape="steps"
        from={37}
        boards={['Live numbers, by section and by date.', 'Sold, taken, owed: three numbers, no calculator.', 'A sales report whenever you want one.', 'A fairness report: waiting times, tickets per buyer.']}
      />
      <Lines
        title="Your team, your tools"
        ground="on-deep"
        way="left"
        shape="banner"
        from={42}
        boards={["Six roles. Gate staff can't see what you earn.", 'A log of who did what. No arguments.', 'API and webhooks, for whoever writes your code.']}
      />

      <section aria-label="What is missing" data-fold="right" className="noon group">
        <p className="wide display missing">
          Four things are missing, and you should hear it from us: passing a ticket to a friend, reselling it, scanning at the door, and payouts to your bank.
        </p>
        <p className="wide say missing-help">
          Still wondering about something? The short answers are in <Link href="/help">Help</Link>.
        </p>
        <Crowd ground="noon" way="right" shape="blank" from={47} boards={['', '', '', '']} />
      </section>
    </main>
  );
}
