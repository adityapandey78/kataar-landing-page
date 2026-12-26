'use client';

import { Button } from '@/common/components/button';
import { ConcertPoster } from '@/common/components/concert-poster';
import { EmailCard } from '@/common/components/email-card';
import { SceneText } from '@/common/components/scene-text';
import { Chair, CHAIR_PITCH } from '@/common/components/seat-rows';
import { CONCERT } from '@/common/constants/example-shows';
import { GROUND } from '@/common/constants/ground';
import { INK } from '@/common/constants/ink';
import { BUTTON_TONE } from '@/common/constants/looks';
import { guestLook } from '@/common/helpers/guest-look';
import { range } from '@/common/helpers/range';
import { useSoldOutDemo } from '@/modules/everything/hooks/use-sold-out-demo';
import '@/modules/everything/components/sold-out.css';

export const SoldOut = () => {
  const { sceneRef, stage, isAlertOn, isPlaying, toggleAlert } = useSoldOutDemo();
  return (
    <section ref={sceneRef} aria-labelledby="sold-title" className="scene sold-out">
      <SceneText
        titleId="sold-title"
        topic="Getting a seat"
        title="Sold out isn't the last word."
        text="Press once, and we email you when a ticket comes back, so you can stop checking the page every ten minutes."
      >
        <div className="scene-controls">
          <Button tone={BUTTON_TONE.PRIMARY} disabled={isPlaying} onClick={toggleAlert}>
            {isAlertOn ? 'Start over' : 'Tell me if tickets come back'}
          </Button>
          <output>{isAlertOn && 'We tell you if tickets come back'}</output>
        </div>
        <p className="scene-note">We can't hold it for you, so be quick.</p>
      </SceneText>
      <p className="sr-only">A full house. One seat empties, and an email about it arrives.</p>
      <div aria-hidden data-stage={stage} className="sold-out-room">
        <FullRoom />
        <ConcertPoster stamp={'Sold\u00a0out'} />
        <EmailCard
          subject={`Tickets are back: ${CONCERT.name}`}
          text="You asked us to tell you. One place is free right now."
          className="sold-out-email"
        />
      </div>
    </section>
  );
};

/** The drawing is as wide as the scene, and goes on beside it for wider screens. */
const CHAIR_ROWS = [
  { left: 472, top: 69, chairCount: 11 },
  { left: 505, top: 154, chairCount: 11 },
  { left: 472, top: 239, chairCount: 11 },
  { left: -290, top: 324, chairCount: 23 },
];
const FREED = { row: 2, chair: 4 };
const FREED_TOP = CHAIR_ROWS[FREED.row]!.top;
const FREED_LEFT = CHAIR_ROWS[FREED.row]!.left + FREED.chair * CHAIR_PITCH;

const FullRoom = () => (
  <svg viewBox="0 0 1033 391">
    {CHAIR_ROWS.map(({ left, top, chairCount }, row) =>
      range(chairCount).map((chair) => {
        const isFreed = row === FREED.row && chair === FREED.chair;
        return (
          <Chair
            key={`${row} ${chair}`}
            left={left + chair * CHAIR_PITCH}
            top={top}
            sitter={guestLook(row * 4 + chair, GROUND.BLUE)}
            fill={isFreed ? 'var(--freed)' : INK.DARK_BLUE}
            className={isFreed ? 'leaving' : ''}
          />
        );
      }),
    )}
    <g className="sold-out-tag">
      <path
        fill={INK.PAPER}
        d={`M${FREED_LEFT - 43} ${FREED_TOP - 57}h146v35h-64l-9 9l-9-9h-64z`}
      />
      <text
        x={FREED_LEFT + 30}
        y={FREED_TOP - 33}
        textAnchor="middle"
        fontSize="18.5"
        fill={INK.BLACK}
        className="font-extrabold"
      >
        D4, free again
      </text>
    </g>
  </svg>
);
