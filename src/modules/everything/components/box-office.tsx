'use client';

import { Button } from '@/common/components/button';
import { Person } from '@/common/components/person';
import { SceneText } from '@/common/components/scene-text';
import { COMEDY_SHOW } from '@/common/constants/example-shows';
import { BUTTON_TONE } from '@/common/constants/looks';
import { formatCount } from '@/common/helpers/format';
import { rowAndNumber } from '@/common/helpers/seat-name';
import { PAYMENT_METHODS } from '@/modules/everything/constants/payment-method';
import { countTickets, doorPrice } from '@/modules/everything/helpers/till';
import { useTillDemo } from '@/modules/everything/hooks/use-till-demo';
import type { Till } from '@/modules/everything/types/helpers';
import '@/modules/everything/components/box-office.css';

/** Row C, seat 6: the last ticket that the scroll sells. The seats after it are for the visitor to sell. */
const LAST_SEAT_OF_SCROLL = 21;

const ticketText = (count: number) => `${count} ${count === 1 ? 'ticket' : 'tickets'}`;
const priceText = (ticketCount: number) => `₹${formatCount(doorPrice(ticketCount))}`;

export const BoxOffice = () => {
  const { sceneRef, till, method, soldByVisitor, isSoldOut, chooseMethod, sell } = useTillDemo();
  return (
    <section ref={sceneRef} aria-labelledby="door-title" className="scene box-office">
      <SceneText
        titleId="door-title"
        topic="On the night"
        title="The door sells too."
        text="Take cash, UPI or card, print the ticket, and the till has added it up before the lights go down."
      />
      <span aria-hidden className="box-office-visitor">
        <Person />
      </span>
      <div className="till">
        <p className="till-sign">Box office</p>
        <div className="till-body">
          <TillScreen till={till} />
          <fieldset className="till-keys">
            <legend>Paid by</legend>
            {PAYMENT_METHODS.map((paid) => (
              <label key={paid}>
                <input
                  type="radio"
                  name="paid"
                  checked={method === paid}
                  onChange={() => chooseMethod(paid)}
                />
                {paid}
              </label>
            ))}
            <Button tone={BUTTON_TONE.PRIMARY} onClick={sell}>
              {isSoldOut ? 'Start over' : 'Sell 1 ticket'}
            </Button>
          </fieldset>
        </div>
        <div aria-hidden className="till-slot">
          <PrintedTicket
            key={soldByVisitor}
            seat={LAST_SEAT_OF_SCROLL + soldByVisitor}
            isJustSold={soldByVisitor > 0}
          />
        </div>
      </div>
      <p className="sr-only">
        Buyers pay at the counter in cash, by UPI or by card. Each ticket prints, and the till adds
        it up.
      </p>
    </section>
  );
};

const TillScreen = ({ till }: { till: Till }) => {
  const ticketCount = countTickets(till);
  return (
    <div className="till-screen figures">
      {PAYMENT_METHODS.map((method) => (
        <p key={method}>
          <span>{method}</span>
          <span>{ticketText(till[method])}</span>
          <b>{priceText(till[method])}</b>
        </p>
      ))}
      <p className="till-total">
        <span>{ticketText(ticketCount)}</span>
        <b className="display">{priceText(ticketCount)}</b>
      </p>
    </div>
  );
};

const PrintedTicket = ({ seat, isJustSold }: { seat: number; isJustSold: boolean }) => {
  const { row, number } = rowAndNumber(seat);
  return (
    <div className="till-ticket" data-just-sold={isJustSold}>
      <p>
        <b className="display">{COMEDY_SHOW.name}</b>
        Sun 21 Feb 2027, 8:00 pm
        <br />
        The Back Room, Pune
      </p>
      <p className="till-ticket-line">
        Row <b className="display">{row}</b>
      </p>
      <p className="till-ticket-line">
        Seat <b className="display">{number}</b>
      </p>
      <p className="till-ticket-line">
        Sample ticket <b className="display">{priceText(1)}</b>
      </p>
    </div>
  );
};
