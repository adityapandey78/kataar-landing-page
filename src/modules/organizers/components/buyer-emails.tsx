'use client';

import { useState } from 'react';
import { Button } from '@/common/components/button';
import { Person } from '@/common/components/person';
import { GROUND } from '@/common/constants/ground';
import { SOUND } from '@/common/constants/sounds';
import { guestLook } from '@/common/helpers/guest-look';
import { followScroll } from '@/common/helpers/scroll-animation';
import { playSound } from '@/common/helpers/sound';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import { EXAMPLE_ORDERS, SOLD_BEFORE } from '@/modules/organizers/constants/orders';
import '@/modules/organizers/components/buyer-emails.css';

export const BuyerEmails = () => {
  const [goneCount, setGoneCount] = useState(0);
  /** Null until the visitor sells one. */
  const [visitorSoldCount, setVisitorSoldCount] = useState<number | null>(null);
  const listRef = useScrollScene<HTMLDivElement>((list) => {
    followScroll({ trigger: list, start: 'top 40%', end: 'bottom 70%' }, (progress) =>
      setGoneCount(Math.round(progress * SOLD_BEFORE)),
    );
  });
  const soldCount = visitorSoldCount ?? SOLD_BEFORE;
  const isSoldOut = soldCount === EXAMPLE_ORDERS.length;

  const sellSeat = () => {
    setVisitorSoldCount(isSoldOut ? 0 : soldCount + 1);
    playSound(isSoldOut ? SOUND.DROP : SOUND.SEAT);
  };
  const soldText = isSoldOut ? 'Eight seats, eight emails.' : 'Sold. One more email.';

  return (
    <section aria-labelledby="emails-title" className={`${GROUND.PAPER} full-height buyer-emails`}>
      <div>
        <h2 id="emails-title" className="headline">
          The crowd leaves. The emails stay.
        </h2>
        <p className="lead mt-5">
          Every order comes with the buyer's email. Download the whole list after the show, or
          during it.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Button className="btn-dark" onClick={sellSeat}>
            {isSoldOut ? 'Start over' : 'Sell a seat'}
          </Button>
          <output className="font-bold">{Boolean(visitorSoldCount) && soldText}</output>
        </div>
      </div>
      <div ref={listRef} className="buyer-emails-list">
        <p className="mb-3 flex justify-between gap-4 font-bold">
          <span>Orders</span>
          <span>Sample data</span>
        </p>
        <table>
          <thead className="sr-only">
            <tr>
              <th>Buyer</th>
              <th>Seat</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {EXAMPLE_ORDERS.map(({ name, seat, email }, index) => (
              <tr
                key={email}
                data-sold={index < soldCount}
                data-gone={index < goneCount}
                aria-hidden={index >= soldCount}
              >
                <td>
                  <Person isBust look={guestLook(index + 2, GROUND.PAPER)} />
                  <b>{name}</b>
                </td>
                <td className="display">{seat}</td>
                <td>{email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
