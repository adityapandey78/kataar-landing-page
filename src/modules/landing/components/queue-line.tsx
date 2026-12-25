import { type CSSProperties, memo } from 'react';
import { lookOf, type LOOKS } from '@/modules/landing/helpers/crowd';
import { Person } from '@/modules/landing/components/person';

interface Props {
  /** How many are drawn, from the front to the back. */
  people: number;
  /** How many have gone in so far. Everybody takes a step when it grows. */
  moved: number;
  wall?: keyof typeof LOOKS;
  /** Keeps two queues of one picture from looking alike. */
  from?: number;
  /** The view goes along with this queue, so its people take their step on the spot. */
  still?: boolean;
  className?: string;
}

/** Changes its name with every step, which is what makes an animation start again. */
export const hop = (moved: number) => (moved % 2 === 0 ? 'hop-even' : 'hop-odd');

interface PlaceProps {
  at: number;
  /** Who stands there. */
  person: number;
  wall?: keyof typeof LOOKS;
}

/** Most of them stand where they stood before a step, and are not drawn again. */
const Place = memo(({ at, person, wall }: PlaceProps) => (
  <span style={{ '--at': at } as CSSProperties}>
    <Person look={lookOf(person, wall)} />
  </span>
));
Place.displayName = 'Place';

/** People in a row, one place apart. Whoever goes in walks off at the front, and somebody new joins at the back. */
export const QueueLine = ({ people, moved, wall, from = 0, still = false, className = '' }: Props) => (
  <div className={`queue-line ${hop(moved)} ${className}`}>
    {Array.from({ length: still ? people : people + 1 }, (_, i) => {
      const at = still ? i : i - 1;
      const person = still ? at : moved + at;
      return <Place key={person} at={at} person={person + from} wall={wall} />;
    })}
  </div>
);
