'use client';

import { gsap } from 'gsap';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { Person } from '@/common/components/person';
import { guestLook } from '@/common/helpers/guest-look';
import { range } from '@/common/helpers/range';
import { walkIn } from '@/common/helpers/scroll-animation';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import { CROWD_SHAPE, ROPE_SIDE } from '@/modules/everything/constants/crowd';
import type { Board, CrowdProps } from '@/modules/everything/types/components';
import '@/modules/everything/components/crowd.css';

const BOARD_TILTS = ['1.2deg', '-1.7deg', '2.3deg', '-2.2deg', '1.6deg'];
/** Enough for a very wide screen. A phone sees the ones in the middle. */
const BACK_ROW = range(32);
/** Of the drawing of a person, which is 36 wide and 113 high. */
const PERSON_PITCH = 36;
const VISITOR_STEPS = 6;

export const Crowd = ({
  ground,
  ropeSide,
  boards,
  shape = CROWD_SHAPE.ROW,
  firstGuest,
  hasVisitor = true,
}: CrowdProps) => {
  const crowdRef = useScrollScene<HTMLDivElement>((crowd, { scrub }) => {
    if (shape === CROWD_SHAPE.TWO_BOARDS) {
      gsap.to('.crowd-back', {
        x: 64,
        scrollTrigger: { trigger: crowd, start: 'bottom bottom', end: 'bottom top', scrub },
      });
      return;
    }
    const arrival = gsap.timeline({
      scrollTrigger: {
        trigger: crowd,
        start: 'top 95%',
        end: 'bottom bottom',
        scrub,
        invalidateOnRefresh: true,
      },
    });
    arrival.from('.crowd-back', { x: 48, duration: 1 }, 0);
    // Of a staggered `from`, a timeline puts only the first in its place beforehand
    for (const [index, board] of crowd.querySelectorAll('.board').entries()) {
      arrival.from(board, { y: 24, duration: 0.6 }, (0.4 * index) / boards.length);
    }
    const visitor = crowd.querySelector('.crowd-visitor');
    if (visitor) {
      const from = ropeSide === ROPE_SIDE.RIGHT ? '-62vw' : '62vw';
      walkIn(arrival, visitor, { from, steps: VISITOR_STEPS });
    }
  });
  return (
    <div ref={crowdRef} className={`crowd crowd-${shape}`} data-rope-side={ropeSide}>
      <svg
        aria-hidden
        viewBox={`0 17 ${BACK_ROW.length * PERSON_PITCH} 113`}
        className="crowd-back"
      >
        {BACK_ROW.map((person) => {
          const { head, body } = guestLook(person + firstGuest, ground);
          return (
            <use
              key={person}
              href="#person"
              x={person * PERSON_PITCH - 6}
              width="48"
              height="130"
              style={{ '--head': head, '--body': body } as CSSProperties}
            />
          );
        })}
      </svg>
      <ul>
        {range(boards.length).map((place) => {
          const tilt = BOARD_TILTS[(place + firstGuest) % BOARD_TILTS.length];
          const holder = firstGuest + place * 2 + 1;
          return (
            <li key={place} style={{ '--index': place, '--tilt': tilt } as CSSProperties}>
              <BoardText board={boards[place]!} />
              <i aria-hidden className="pole" />
              <Person look={guestLook(holder, ground)} />
              {shape === CROWD_SHAPE.BANNERS && (
                <>
                  <i aria-hidden className="pole" />
                  <Person look={guestLook(holder + 1, ground)} />
                </>
              )}
              {shape === CROWD_SHAPE.PODIUMS && <i aria-hidden className="podium" />}
            </li>
          );
        })}
      </ul>
      {hasVisitor && (
        <span aria-hidden className="crowd-visitor">
          <Person />
        </span>
      )}
    </div>
  );
};

const BoardText = ({ board }: { board: Board }) =>
  typeof board === 'string' ? (
    <p className="board">{board}</p>
  ) : (
    <Link href={board.href} className="board">
      {board.name}
    </Link>
  );
