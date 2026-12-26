import type { CSSProperties, ReactNode } from 'react';
import { Person } from '@/common/components/person';
import { INK } from '@/common/constants/ink';
import type { PersonLook } from '@/common/types/helpers';
import '@/common/components/show-queue.css';

const FINGERS = [
  { x: 0, y: 2, length: 13 },
  { x: 6.6, y: 0, length: 16 },
  { x: 13.2, y: 0, length: 16 },
  { x: 19.8, y: 2, length: 13 },
];

const Hand = ({ skin }: { skin: string }) => (
  <svg aria-hidden viewBox="0 0 28 19" className="hand">
    {FINGERS.map(({ x, y, length }) => (
      <g key={x}>
        <rect
          x={x + 1.1}
          y={y + 1.4}
          width="6"
          height={length}
          rx="3"
          fill={INK.BLACK}
          opacity=".28"
        />
        <rect x={x} y={y} width="6" height={length} rx="3" fill={skin} />
      </g>
    ))}
  </svg>
);

export const PersonHolding = ({
  look,
  className = '',
  children,
}: {
  look: PersonLook;
  className?: string;
  children: ReactNode;
}) => (
  <div className={`holder ${className}`} style={{ '--body': look.body } as CSSProperties}>
    <Person look={look} />
    <div className="held-thing">
      {children}
      <Hand skin={look.head} />
      <Hand skin={look.head} />
    </div>
  </div>
);
