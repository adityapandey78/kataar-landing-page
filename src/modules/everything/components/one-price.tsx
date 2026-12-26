'use client';

import { gsap } from 'gsap';
import type { CSSProperties } from 'react';
import { ConcertPoster } from '@/common/components/concert-poster';
import { PaymentSlip } from '@/common/components/payment-slip';
import { SceneText } from '@/common/components/scene-text';
import { CHAIR_PITCH } from '@/common/components/seat-rows';
import { INK } from '@/common/constants/ink';
import { CONCERT_FULL_PRICE, CONCERT_TICKET_PRICE } from '@/common/helpers/concert-price';
import { range } from '@/common/helpers/range';
import { fillStretch, playMoments, stampDown, whenPinned } from '@/common/helpers/scroll-animation';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import type { SlipLine } from '@/common/types/components';
import '@/modules/everything/components/one-price.css';

const SLIP_LINES: readonly SlipLine[] = [
  ['Ticket', CONCERT_TICKET_PRICE],
  ['Booking fee, 3%', '₹30.00'],
  ['GST on the fee, 18%', '₹5.40'],
];
const MAP_ARRIVED_AT = 0.42;
const SLIP_ARRIVED_AT = 0.84;

export const OnePrice = () => {
  const sceneRef = useScrollScene<HTMLDivElement>((scene, { isWide, scrub }) => {
    const stretch = isWide
      ? { trigger: scene, start: whenPinned(scene), end: 'bottom bottom' }
      : { trigger: scene.querySelector('.one-price')!, start: 'top 80%', end: 'top 25%' };
    const slide = gsap.timeline({
      scrollTrigger: { ...stretch, scrub, invalidateOnRefresh: true },
    });
    slide.from('.one-price-map', { x: '75vw', duration: MAP_ARRIVED_AT }, 0);
    slide.from(
      '.one-price-slip',
      { x: '65vw', duration: SLIP_ARRIVED_AT - MAP_ARRIVED_AT },
      MAP_ARRIVED_AT,
    );
    fillStretch(slide);
    playMoments(stretch, [
      { at: MAP_ARRIVED_AT, animation: stampDown('.one-price-again') },
      { at: SLIP_ARRIVED_AT, animation: stampDown('.one-price-slip p:last-child') },
    ]);
  });
  return (
    <div
      ref={sceneRef}
      className="pinned pinned-wide"
      style={{ '--pinned-screens': 0.7 } as CSSProperties}
    >
      <section aria-labelledby="price-title" className="full-height scene">
        <SceneText
          titleId="price-title"
          topic="What it costs"
          title="The price doesn't grow on the way."
          text={`A ₹1,000 ticket says ${CONCERT_FULL_PRICE} on the poster, on the seat map and when you pay, with our 3% fee and GST inside.`}
        />
        <p className="sr-only">
          The same ticket on a poster, on a seat map and at the payment. It says{' '}
          {CONCERT_FULL_PRICE} each time.
        </p>
        <div aria-hidden className="one-price">
          <div className="one-price-poster">
            <b className="scene-label">On the poster</b>
            <ConcertPoster />
          </div>
          <div className="one-price-map">
            <b className="scene-label">On the seat map</b>
            <SeatMap />
          </div>
          <div className="one-price-slip">
            <b className="scene-label">When you pay</b>
            <PaymentSlip lines={SLIP_LINES} total={['You pay', CONCERT_FULL_PRICE]} />
          </div>
          <p className="one-price-band display figures">{CONCERT_FULL_PRICE}</p>
          <p className="one-price-again">Still {CONCERT_FULL_PRICE}.</p>
        </div>
      </section>
    </div>
  );
};

const MAP_SEATS = range(56);
const MAP_SEATS_IN_ROW = 7;
const VISITOR_SEAT = 11;

const seatInk = (seat: number) => {
  if (seat === VISITOR_SEAT) {
    return INK.PINK;
  }
  const isSold = (seat * 5 + 3) % 8 < 3;
  return isSold ? '#3a353d' : INK.AMBER;
};

const SeatMap = () => (
  <svg viewBox="0 0 490 640" preserveAspectRatio="xMidYMin slice">
    <path fill={INK.PAPER} d="M98 36h294v50H98z" />
    <text
      x="245"
      y="72"
      textAnchor="middle"
      fontSize="32"
      fill={INK.BLACK}
      className="font-extrabold"
    >
      STAGE
    </text>
    {MAP_SEATS.map((seat) => (
      <rect
        key={seat}
        x={16 + (seat % MAP_SEATS_IN_ROW) * CHAIR_PITCH}
        y={122 + Math.floor(seat / MAP_SEATS_IN_ROW) * CHAIR_PITCH}
        width="46"
        height="46"
        rx="11"
        fill={seatInk(seat)}
      />
    ))}
  </svg>
);
