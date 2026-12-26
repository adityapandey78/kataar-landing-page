import type { CSSProperties } from 'react';
import { INK } from '@/common/constants/ink';
import { VISITOR_LOOK } from '@/common/constants/looks';
import type { PersonLook } from '@/common/types/helpers';

const SYMBOL_ID = 'person';
const BODY_PATH = 'M9 130V48C9 42 13 38.2 18.6 37.2H29.4C35 38.2 39 42 39 48V130Z';
const BODY_SHADOW_PATH = 'M30 130V48C30 43 29 39.5 26.5 37.2H29.4C35 38.2 39 42 39 48V130Z';

/** Stands once in the root layout. All the people of a page are drawn from it. */
export const PersonSymbol = () => (
  <svg aria-hidden className="absolute size-0">
    <symbol id={SYMBOL_ID} viewBox="0 0 48 130">
      <path d={BODY_PATH} fill="var(--body)" />
      <path d={BODY_SHADOW_PATH} fill={INK.BLACK} style={{ opacity: 'var(--body-shade, 0.28)' }} />
      <circle cx="24" cy="28.6" r="9.4" fill="var(--head)" />
    </symbol>
  </svg>
);

/** For a drawing that has its own `svg`. */
export const PersonFigure = ({
  look,
  ...place
}: {
  look: PersonLook;
  x?: number;
  y?: number;
  width: number;
  height: number;
}) => (
  <use
    href={`#${SYMBOL_ID}`}
    {...place}
    style={{ '--head': look.head, '--body': look.body } as CSSProperties}
  />
);

export const Person = ({
  look = VISITOR_LOOK,
  isBust = false,
  className = '',
}: {
  look?: PersonLook;
  isBust?: boolean;
  className?: string;
}) => (
  <svg aria-hidden viewBox={isBust ? '4 17 40 33' : '6 17 36 113'} className={`block ${className}`}>
    <PersonFigure look={look} width={48} height={130} />
  </svg>
);
