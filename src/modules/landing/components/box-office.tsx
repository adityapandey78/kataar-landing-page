'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';
import { Button } from '@/common/components/button';
import { formatCount } from '@/common/helpers/format';
import { Words } from '@/modules/landing/components/group';
import { Person } from '@/modules/landing/components/person';
import { SHOW } from '@/modules/landing/constants';
import { rowAndNumber } from '@/modules/landing/helpers/sale';
import { AT_THE_DOOR, costOf, sellAtDoor, type Till, tillAfter, totalOf, WAYS_TO_PAY, type WayToPay } from '@/modules/landing/helpers/till';
import { useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';

const CAME = AT_THE_DOOR.length;
/** Row C, seat 6: the last ticket that the scroll sells. The seats after it are for the visitor to sell. */
const LAST_SEAT = 21;
const SEATS_LEFT = 18;
/** The last ticket comes out while the scroll goes through the rest. */
const PRINTS = 0.6;

const ticketsOf = (count: number) => `${count} ${count === 1 ? 'ticket' : 'tickets'}`;
const rupees = (amount: number) => `₹${formatCount(amount)}`;

/** Whoever comes to the door pays at the counter, and the till keeps count. */
export function BoxOffice() {
  const [till, setTill] = useState<Till>(() => tillAfter(CAME));
  const [way, setWay] = useState<WayToPay>(AT_THE_DOOR.at(-1)!);
  // Once somebody presses a key, the scroll leaves the till alone
  const byHand = useRef(false);
  const scene = useScrollScene<HTMLElement>((door, { scrub }) => {
    const stretch = { trigger: door, start: 'top 60%', end: 'bottom 90%' };
    const come = ({ progress }: ScrollTrigger) => {
      if (byHand.current) return;
      const sold = Math.min(CAME, Math.floor((progress / PRINTS) * CAME));
      setTill(tillAfter(sold));
      setWay(AT_THE_DOOR[Math.max(0, sold - 1)]!);
    };
    ScrollTrigger.create({ ...stretch, onUpdate: come, onRefresh: come });
    gsap.timeline({ scrollTrigger: { ...stretch, scrub } }).from('.till-paper', { yPercent: -102, duration: 1 - PRINTS }, PRINTS);
  });
  const { tickets, rupees: taken } = totalOf(till);
  const byVisitor = Math.max(0, tickets - CAME);
  const full = byVisitor === SEATS_LEFT;
  /** Whoever the scroll was still to bring has paid by now. */
  const takeOver = () => {
    byHand.current = true;
    return tickets < CAME ? tillAfter(CAME) : till;
  };
  const choose = (paid: WayToPay) => {
    setTill(takeOver());
    setWay(paid);
  };
  const sell = () => {
    const now = takeOver();
    setTill(full ? tillAfter(CAME) : sellAtDoor(now, way));
  };
  return (
    <section ref={scene} aria-labelledby="door-title" className="scene door">
      <Words id="door-title" name="On the night" title="The door sells too." says="Take cash, UPI or card, print the ticket, and the till has added it up before the lights go down." />
      <span aria-hidden className="door-you">
        <Person />
      </span>
      <div className="till">
        <p className="till-sign">Box office</p>
        <div className="till-body">
          <div className="till-screen figures">
            {WAYS_TO_PAY.map((paid) => (
              <p key={paid}>
                <span>{paid}</span>
                <span>{ticketsOf(till[paid])}</span>
                <b>{rupees(costOf(till[paid]))}</b>
              </p>
            ))}
            <p className="till-sum">
              <span>{ticketsOf(tickets)}</span>
              <b className="display">{rupees(taken)}</b>
            </p>
          </div>
          <fieldset className="till-keys">
            <legend>Paid by</legend>
            {WAYS_TO_PAY.map((paid) => (
              <label key={paid}>
                <input type="radio" name="paid" checked={way === paid} onChange={() => choose(paid)} />
                {paid}
              </label>
            ))}
            <Button tone="rani" onClick={sell}>
              {full ? 'Start over' : 'Sell 1 ticket'}
            </Button>
          </fieldset>
        </div>
        <div aria-hidden className="till-out">
          <Printed key={byVisitor} seat={LAST_SEAT + byVisitor} />
        </div>
      </div>
      <p className="sr-only">Buyers pay at the counter in cash, by UPI or by card. Each ticket prints, and the till adds it up.</p>
    </section>
  );
}

function Printed({ seat }: { seat: number }) {
  const { row, number } = rowAndNumber(seat);
  return (
    <div className="till-paper" data-fresh={seat > LAST_SEAT}>
      <p>
        <b className="display">{SHOW.name}</b>
        Sun 21 Feb 2027, 8:00 pm
        <br />
        {SHOW.venue}
      </p>
      {[
        ['Row', row],
        ['Seat', number],
        ['Sample ticket', rupees(costOf(1))],
      ].map(([what, is]) => (
        <p key={what} className="till-seat">
          {what} <b className="display">{is}</b>
        </p>
      ))}
    </div>
  );
}
