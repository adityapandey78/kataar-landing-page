'use client';

import { gsap } from 'gsap';
import { type CSSProperties, useState } from 'react';
import { SceneText } from '@/common/components/scene-text';
import { INK } from '@/common/constants/ink';
import { range } from '@/common/helpers/range';
import { fillStretch, whenPinned } from '@/common/helpers/scroll-animation';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import '@/modules/everything/components/early-bird.css';

const ROWS = range(10);
const CHAIRS_IN_ROW = 20;
const EARLY_TICKET_COUNT = ROWS.length * CHAIRS_IN_ROW;
const SOLD_OUT_AT = 0.7;

const ticketsLeftAt = (progress: number) => {
  const soldCount = Math.floor((progress / SOLD_OUT_AT) * EARLY_TICKET_COUNT + 0.001);
  return Math.max(0, EARLY_TICKET_COUNT - soldCount);
};

export const EarlyBird = () => {
  const [ticketsLeft, setTicketsLeft] = useState(0);
  const isGone = ticketsLeft === 0;
  const sceneRef = useScrollScene<HTMLDivElement>(
    (scene, { isWide, scrub }) => {
      const stretch = isWide
        ? { trigger: scene, start: whenPinned(scene), end: 'bottom bottom' }
        : { trigger: scene.querySelector('.early-prices')!, start: 'top 75%', end: 'top 5%' };
      const countTickets = () => setTicketsLeft(ticketsLeftAt(sale.progress()));
      const sale = gsap.timeline({
        onUpdate: () => countTickets(),
        scrollTrigger: { ...stretch, scrub, invalidateOnRefresh: true },
      });
      const timePerRow = SOLD_OUT_AT / ROWS.length;
      for (const [index, row] of scene.querySelectorAll('.early-sold').entries()) {
        const ease = `steps(${CHAIRS_IN_ROW})`;
        sale.from(row, { scaleX: 0, duration: timePerRow, ease }, index * timePerRow);
      }
      fillStretch(sale);
      countTickets();
    },
    () => setTicketsLeft(0),
  );
  return (
    <div
      ref={sceneRef}
      className="pinned pinned-wide"
      style={{ '--pinned-screens': 0.8 } as CSSProperties}
    >
      <section aria-labelledby="early-title" className="full-height scene early-bird">
        <SceneText
          titleId="early-title"
          topic="Filling the room"
          title="The early bird knows when to leave."
          text="Say how many cheap tickets there are, and when the last one is gone, the price goes up by itself."
        />
        <p className="sr-only">
          Seats fill up. After the 200th early ticket the price changes from ₹299 to ₹399.
        </p>
        <div aria-hidden data-gone={isGone} className="early-prices">
          <p className="early-price">
            Early bird <b className="display">₹299</b>
          </p>
          <p className="full-price">
            Full price <b className="display">₹399</b>
          </p>
          <Bird />
        </div>
        <div aria-hidden className="early-room">
          <div className="early-rows">
            {ROWS.map((row) => (
              <div key={row} className="early-row">
                <i className="early-sold" />
              </div>
            ))}
          </div>
          <p>
            <b className="display figures">
              {ticketsLeft} of {EARLY_TICKET_COUNT} left
            </b>
            <span data-gone={isGone}>200 sold at ₹299. Not 201.</span>
          </p>
        </div>
        <p className="scene-note">
          These are your prices. Buyers see them with the booking fee inside.
        </p>
      </section>
    </div>
  );
};

const Bird = () => (
  <svg viewBox="0 0 200 170" className="bird">
    <path fill={INK.MAROON} d="M10 60L70 84L52 120Z" />
    <path fill={INK.TEAL} d="M44 78a56 56 0 0 0 112 0z" />
    <path fill={INK.TEAL} d="M112 78a30 30 0 1 1 60 0z" />
    <path fill={INK.BLUE} d="M58 78h72L74 14z" />
    <circle cx="146" cy="64" r="5" fill={INK.BLACK} />
    <path fill={INK.RED} d="M171 60l26 9l-26 9z" />
    <path stroke={INK.BLACK} strokeWidth="6" d="M92 132v30M110 132v30" />
  </svg>
);
