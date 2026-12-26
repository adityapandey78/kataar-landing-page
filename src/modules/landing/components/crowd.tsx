'use client';

import { gsap } from 'gsap';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { Person } from '@/modules/landing/components/person';
import { type Ink, lookOf } from '@/modules/landing/helpers/crowd';
import type { Ground } from '@/modules/landing/helpers/grounds';
import { useScrollScene, walkIn } from '@/modules/landing/hooks/use-scroll-scene';

const TURNS = ['1.2deg', '-1.7deg', '2.3deg', '-2.2deg', '1.6deg'];
/** Enough for a very wide screen. A phone sees the ones in the middle. */
const IN_THE_BACK = Array.from({ length: 32 }, (_, i) => i);
/** Of the drawing of a person, which is 36 wide and 113 high. */
const APART = 36;
const STEPS_ALONG = 6;
const INK_OF: Readonly<Record<Ground, Ink | undefined>> = { noon: 'yellow', dusk: 'blue', night: undefined, 'on-rani': 'rani', 'on-deep': 'deep', 'on-paper': 'paper' };

/** What somebody holds up, and where it leads if it is a link. */
type Board = string | readonly [says: string, to: string];

interface Props {
  ground: Ground;
  /** The side the rope leaves on, for the next colour. The pink figure walks there. */
  way: 'left' | 'right';
  boards: readonly Board[];
  shape?: 'row' | 'big' | 'steps' | 'banner' | 'one' | 'two' | 'blank';
  /** So that not every crowd is dressed the same. */
  from: number;
  /** Without the pink figure, where she is in the scene above already. */
  without?: boolean;
}

/** People behind a rope, and some of them hold up what a visitor gets. */
export function Crowd({ ground, way, boards, shape = 'row', from, without = false }: Props) {
  const wall = INK_OF[ground];
  const scene = useScrollScene<HTMLDivElement>((crowd, { scrub }) => {
    if (shape === 'two') {
      gsap.to('.crowd-back', { x: 64, scrollTrigger: { trigger: crowd, start: 'bottom bottom', end: 'bottom top', scrub } });
      return;
    }
    const come = gsap.timeline({ scrollTrigger: { trigger: crowd, start: 'top 95%', end: 'bottom bottom', scrub, invalidateOnRefresh: true } });
    come.from('.crowd-back', { x: 48, duration: 1 }, 0);
    for (const [i, board] of [...crowd.querySelectorAll('.board')].entries()) come.from(board, { y: 24, duration: 0.6 }, (0.4 * i) / boards.length);
    const you = crowd.querySelector('.crowd-you');
    if (you) walkIn(come, you, way === 'right' ? '-62vw' : '62vw', { steps: STEPS_ALONG });
  });
  return (
    <div ref={scene} className={`crowd crowd-${shape}`} data-way={way}>
      <svg aria-hidden viewBox={`0 17 ${IN_THE_BACK.length * APART} 113`} className="crowd-back">
        {IN_THE_BACK.map((person) => {
          const { head, body } = lookOf(person + from, wall);
          return <use key={person} href="#person" x={person * APART - 6} width="48" height="130" style={{ '--head': head, '--body': body } as CSSProperties} />;
        })}
      </svg>
      <ul aria-hidden={shape === 'blank'}>
        {boards.map((board, i) => (
          // They stand where they stand, and a board may be empty
          // oxlint-disable-next-line react/no-array-index-key
          <li key={i} style={{ '--i': i, '--turn': TURNS[(i + from) % TURNS.length] } as CSSProperties}>
            <Says board={board} />
            <i aria-hidden className="pole" />
            <Person look={lookOf(from + i * 3 + 1, wall)} />
            {shape === 'banner' && (
              <>
                <i aria-hidden className="pole" />
                <Person look={lookOf(from + i * 3 + 2, wall)} />
              </>
            )}
            {shape === 'steps' && <i aria-hidden className="podium" />}
          </li>
        ))}
      </ul>
      {!without && (
        <span aria-hidden className="crowd-you">
          <Person />
        </span>
      )}
    </div>
  );
}

function Says({ board }: { board: Board }): ReactNode {
  if (typeof board === 'string') return <p className="board">{board}</p>;
  const [says, to] = board;
  return (
    <Link href={to} className="board">
      {says}
    </Link>
  );
}
