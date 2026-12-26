import type { CSSProperties, ReactNode } from 'react';
import { Person } from '@/modules/landing/components/person';
import type { Look } from '@/modules/landing/helpers/crowd';
import '@/modules/landing/queue.css';

const FINGERS = [
  { x: 0, y: 2, long: 13 },
  { x: 6.6, y: 0, long: 16 },
  { x: 13.2, y: 0, long: 16 },
  { x: 19.8, y: 2, long: 13 },
];

/** Four fingers over the edge of something, each with its shadow on it. */
const Hand = ({ skin }: { skin: string }) => (
  <svg aria-hidden viewBox="0 0 28 19" className="hand">
    {FINGERS.map(({ x, y, long }) => (
      <g key={x}>
        <rect x={x + 1.1} y={y + 1.4} width="6" height={long} rx="3" fill="#0a090b" opacity=".28" />
        <rect x={x} y={y} width="6" height={long} rx="3" fill={skin} />
      </g>
    ))}
  </svg>
);

/** Somebody who holds something up in front of them: a poster, a letter, a board. */
export const Holder = ({ look, className = '', children }: { look: Look; className?: string; children: ReactNode }) => (
  <div className={`holder ${className}`} style={{ '--body': look.body } as CSSProperties}>
    <Person look={look} />
    <div className="held">
      {children}
      <Hand skin={look.head} />
      <Hand skin={look.head} />
    </div>
  </div>
);
