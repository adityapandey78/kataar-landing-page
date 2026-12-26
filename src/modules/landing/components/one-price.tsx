'use client';

import { gsap } from 'gsap';
import type { CSSProperties } from 'react';
import { Words } from '@/modules/landing/components/group';
import { Slip, UnclesPoster } from '@/modules/landing/components/printed';
import { PITCH } from '@/modules/landing/components/seat-rows';
import { STAMPED } from '@/modules/landing/components/steps';
import { LOOKS } from '@/modules/landing/helpers/crowd';
import { happenAt, useScrollScene, whereHeld } from '@/modules/landing/hooks/use-scroll-scene';

const PRICE = '₹1,035.40';
const SUMS = [
  ['Ticket', '₹1,000.00'],
  ['Booking fee, 3%', '₹30.00'],
  ['GST on the fee, 18%', '₹5.40'],
] as const;
/** When the next place has slid under the price. */
const [AT_THE_MAP, AT_THE_TILL] = [0.42, 0.84];

const SEATS = Array.from({ length: 56 }, (_, seat) => seat);
const IN_ROW = 7;
const MINE = 11;
const inkOf = (seat: number) => {
  if (seat === MINE) return LOOKS.rani;
  return (seat * 5 + 3) % 8 < 3 ? '#3a353d' : LOOKS.amber;
};

/** From above, as the app draws it. */
const SEAT_MAP = (
  <svg viewBox="0 0 490 640" preserveAspectRatio="xMidYMin slice">
    <path fill="#f8f3ea" d="M98 36h294v50H98z" />
    <text x="245" y="72" textAnchor="middle" fontSize="32" fill="#0a090b" className="font-extrabold">
      STAGE
    </text>
    {SEATS.map((seat) => (
      <rect key={seat} x={16 + (seat % IN_ROW) * PITCH} y={122 + Math.floor(seat / IN_ROW) * PITCH} width="46" height="46" rx="11" fill={inkOf(seat)} />
    ))}
  </svg>
);

/** The price stands still, and everything behind it changes. */
export function OnePrice() {
  const scene = useScrollScene<HTMLDivElement>((hold, { wide, scrub }) => {
    const price = hold.querySelector('.price')!;
    const stretch = wide ? { trigger: hold, start: whereHeld(hold), end: 'bottom bottom' } : { trigger: price, start: 'top 80%', end: 'top 25%' };
    const slide = gsap.timeline({ scrollTrigger: { ...stretch, scrub, invalidateOnRefresh: true } });
    slide.from('.price-map', { x: '75vw', duration: AT_THE_MAP }, 0);
    slide.from('.price-slip', { x: '65vw', duration: AT_THE_TILL - AT_THE_MAP }, AT_THE_MAP);
    slide.set({}, {}, 1);
    happenAt(stretch, [
      [AT_THE_MAP, gsap.from('.price-still', { y: -10, opacity: 0, ...STAMPED })],
      [AT_THE_TILL, gsap.from('.price-slip p:last-child', { y: -10, opacity: 0, ...STAMPED })],
    ]);
  });
  return (
    <div ref={scene} className="hold hold-wide" style={{ '--hold': 0.7 } as CSSProperties}>
      <section aria-labelledby="price-title" className="full scene">
        <Words
          id="price-title"
          name="What it costs"
          title="The price doesn't grow on the way."
          says="A ₹1,000 ticket says ₹1,035.40 on the poster, on the seat map and when you pay, with our 3% fee and GST inside."
        />
        <p className="sr-only">The same ticket on a poster, on a seat map and at the payment. It says ₹1,035.40 each time.</p>
        <div aria-hidden className="price">
          <div className="price-poster">
            <b className="label">On the poster</b>
            <UnclesPoster />
          </div>
          <div className="price-map">
            <b className="label">On the seat map</b>
            {SEAT_MAP}
          </div>
          <div className="price-slip">
            <b className="label">When you pay</b>
            <Slip sums={SUMS} total={['You pay', PRICE]} />
          </div>
          <p className="price-band display figures">{PRICE}</p>
          <p className="price-still">Still {PRICE}.</p>
        </div>
      </section>
    </div>
  );
}
