import { PersonFigure } from '@/common/components/person';
import { INK, type Ink } from '@/common/constants/ink';
import { range } from '@/common/helpers/range';
import '@/modules/buyers/components/stage-audience.css';

/** Enough for the widest screen. */
const PEOPLE = range(15);

/** The front row has the ink of the section below, and so is its upper edge. */
export const StageAudience = () => (
  <div aria-hidden className="stage-audience">
    <Row ink={INK.DARK_VIOLET} />
    <Row ink={INK.VIOLET} />
  </div>
);

const Row = ({ ink }: { ink: Ink }) => (
  <div>
    {PEOPLE.map((person) => (
      <svg key={person} viewBox="6 17 36 113" fill={ink}>
        {person % 2 === 0 && <RaisedArms />}
        <PersonFigure look={{ head: ink, body: ink }} width={48} height={130} />
      </svg>
    ))}
  </div>
);

const RaisedArms = () => (
  <g className="raised-arms">
    <g transform="rotate(-9 13 48)">
      <path d="M10 14H16V60H10Z" />
      <ellipse cx="13" cy="12" rx="4.4" ry="5.2" />
    </g>
    <g transform="rotate(7 35 48)">
      <path d="M32 9H38V60H32Z" />
      <ellipse cx="35" cy="7" rx="4.4" ry="5.2" />
    </g>
  </g>
);
