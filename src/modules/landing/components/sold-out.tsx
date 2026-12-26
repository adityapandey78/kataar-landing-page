'use client';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useState } from 'react';
import { Button } from '@/common/components/button';
import { play } from '@/common/helpers/sound';
import { useEvery } from '@/common/hooks/use-every';
import { Words } from '@/modules/landing/components/group';
import { Mail, UnclesPoster } from '@/modules/landing/components/printed';
import { Chair, PITCH } from '@/modules/landing/components/seat-rows';
import { UNCLE } from '@/modules/landing/constants';
import { lookOf } from '@/modules/landing/helpers/crowd';
import { useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';

/** Full, somebody leaves, the seat is free, the email is there. */
const LAST_STAGE = 3;
const STAGE_MS = 600;
/** Where in the scroll each stage begins. */
const BEGINS = [0.35, 0.5, 0.7];

/** The drawing is as wide as the scene, and goes on beside it for wider screens. */
const ROWS = [
  { left: 472, top: 69, chairs: 11 },
  { left: 505, top: 154, chairs: 11 },
  { left: 472, top: 239, chairs: 11 },
  { left: -290, top: 324, chairs: 23 },
];
const FREED = { row: 2, chair: 4 };
const FREED_LEFT = ROWS[FREED.row]!.left + FREED.chair * PITCH;

const HOUSE = (
  <svg viewBox="0 0 1033 391">
    {ROWS.map(({ left, top, chairs }, row) =>
      Array.from({ length: chairs }, (_, chair) => {
        const freed = row === FREED.row && chair === FREED.chair;
        return <Chair key={`${row} ${chair}`} left={left + chair * PITCH} top={top} who={lookOf(row * 4 + chair, 'blue')} fill={freed ? 'var(--freed)' : '#14248a'} className={freed ? 'leaves' : ''} />;
      }),
    )}
    <g className="sold-out-tag">
      <path fill="#f8f3ea" d={`M${FREED_LEFT - 43} ${ROWS[FREED.row]!.top - 57}h146v35h-64l-9 9l-9-9h-64z`} />
      <text x={FREED_LEFT + 30} y={ROWS[FREED.row]!.top - 33} textAnchor="middle" fontSize="18.5" fill="#0a090b" className="font-extrabold">
        D4, free again
      </text>
    </g>
  </svg>
);

/** One chair empties, and whoever asked hears of it. */
export function SoldOut() {
  const [stage, setStage] = useState(LAST_STAGE);
  // Once somebody has pressed, the scroll leaves it alone
  const [pressed, setPressed] = useState(false);
  const scene = useScrollScene<HTMLElement>(
    (house) => {
      const look = ({ progress }: ScrollTrigger) => setStage(BEGINS.filter((begins) => progress > begins).length);
      const watch = ScrollTrigger.create({ trigger: house, start: 'top 60%', end: 'bottom 90%', onUpdate: look, onRefresh: look });
      house.querySelector('.scene-press')!.addEventListener('click', () => watch.kill(), { once: true });
    },
    () => setStage(LAST_STAGE),
  );
  useEvery(STAGE_MS, pressed && stage < LAST_STAGE, () => setStage(stage + 1));
  return (
    <section ref={scene} aria-labelledby="sold-title" className="scene sold-out">
      <Words id="sold-title" name="Getting a seat" title="Sold out isn't the last word." says="Press once, and we email you when a ticket comes back, so you can stop checking the page every ten minutes.">
        <div className="scene-press">
          <Button
            tone="rani"
            disabled={pressed && stage < LAST_STAGE}
            onClick={() => {
              setPressed(!pressed);
              setStage(0);
              play(pressed ? 'drop' : 'seat');
            }}
          >
            {pressed ? 'Start over' : 'Tell me if tickets come back'}
          </Button>
          <output>{pressed && 'We tell you if tickets come back'}</output>
        </div>
        <p className="scene-small">We can't hold it for you, so be quick.</p>
      </Words>
      <p className="sr-only">A full house. One seat empties, and an email about it arrives.</p>
      <div aria-hidden data-stage={stage} className="sold-out-house">
        {HOUSE}
        <UnclesPoster stamp={'Sold\u00a0out'} />
        <Mail subject={`Tickets are back: ${UNCLE.name}`} begins="You asked us to tell you. One place is free right now." className="sold-out-mail" />
      </div>
    </section>
  );
}
