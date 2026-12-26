'use client';

import { gsap } from 'gsap';
import { type CSSProperties, useState } from 'react';
import { Words } from '@/modules/landing/components/group';
import { useScrollScene, whereHeld } from '@/modules/landing/hooks/use-scroll-scene';

const ROWS = Array.from({ length: 10 }, (_, row) => row);
/** Two rows stand side by side where there is room. */
const IN_ROW = 20;
const TICKETS = ROWS.length * IN_ROW;
/** The last early ticket is gone. The rest of the scene is for the new price. */
const ALL_SOLD = 0.7;

const leftAt = (progress: number) => TICKETS - Math.min(TICKETS, Math.floor((progress / ALL_SOLD) * TICKETS + 0.001));

const BIRD = (
  <svg viewBox="0 0 200 170" className="bird">
    <path fill="#5c1537" d="M10 60L70 84L52 120Z" />
    <path fill="#0f7f8c" d="M44 78a56 56 0 0 0 112 0z" />
    <path fill="#0f7f8c" d="M112 78a30 30 0 1 1 60 0z" />
    <path fill="#2440e0" d="M58 78h72L74 14z" />
    <circle cx="146" cy="64" r="5" fill="#0a090b" />
    <path fill="#e5371f" d="M171 60l26 9l-26 9z" />
    <path stroke="#0a090b" strokeWidth="6" d="M92 132v30M110 132v30" />
  </svg>
);

/** Two hundred chairs go at the early price. Then the bird leaves, and the price changes by itself. */
export function EarlyBird() {
  const [left, setLeft] = useState(0);
  const scene = useScrollScene<HTMLDivElement>(
    (hold, { wide, scrub }) => {
      const rows = hold.querySelectorAll('.early-sold');
      const stretch = wide ? { trigger: hold, start: whereHeld(hold), end: 'bottom bottom' } : { trigger: hold.querySelector('.early-tags')!, start: 'top 75%', end: 'top 5%' };
      const sale = gsap.timeline({ onUpdate: () => setLeft(leftAt(sale.progress())), scrollTrigger: { ...stretch, scrub, invalidateOnRefresh: true } });
      const each = ALL_SOLD / rows.length;
      for (const [i, row] of rows.entries()) sale.from(row, { scaleX: 0, duration: each, ease: `steps(${IN_ROW})` }, i * each);
      sale.set({}, {}, 1);
      setLeft(leftAt(sale.progress()));
    },
    () => setLeft(0),
  );
  return (
    <div ref={scene} className="hold hold-wide" style={{ '--hold': 0.8 } as CSSProperties}>
      <section aria-labelledby="early-title" className="full scene early">
        <Words id="early-title" name="Filling the room" title="The early bird knows when to leave." says="Say how many cheap tickets there are, and when the last one is gone, the price goes up by itself." />
        <p className="sr-only">Seats fill up. After the 200th early ticket the price changes from ₹299 to ₹399.</p>
        <div aria-hidden data-gone={left === 0} className="early-tags">
          <p className="early-old">
            Early bird <b className="display">₹299</b>
          </p>
          <p className="early-new">
            Full price <b className="display">₹399</b>
          </p>
          {BIRD}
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
              {left} of {TICKETS} left
            </b>
            <span data-gone={left === 0}>200 sold at ₹299. Not 201.</span>
          </p>
        </div>
        <p className="scene-small">These are your prices. Buyers see them with the booking fee inside.</p>
      </section>
    </div>
  );
}
