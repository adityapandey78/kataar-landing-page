import type { ReactNode } from 'react';
import { INK, type Ink } from '@/common/constants/ink';
import { range } from '@/common/helpers/range';
import type { EventKind } from '@/modules/buyers/constants/event-kinds';
import type { EventPrint } from '@/modules/buyers/types/components';

// Rows of pictures, 48 by 24, printed inside the big words.

const Grin = ({ column, row }: { column: number; row: number }) => {
  const isShiftedRow = row % 2 === 1;
  const x = column * 16 - 8 + (isShiftedRow ? 8 : 0);
  const y = row * 12 + 2;
  return (
    <g>
      <path
        fill={isShiftedRow ? INK.MAROON : INK.RED}
        d={`M${x + 1.5} ${y}H${x + 14.5}A6.5 6.5 0 0 1 ${x + 1.5} ${y}Z`}
      />
      <path fill={INK.PAPER} d={`M${x + 3.5} ${y}H${x + 12.5}V${y + 2}H${x + 3.5}Z`} />
    </g>
  );
};
const GRINS = range(2).flatMap((row) =>
  range(4).map((column) => <Grin key={`${column} ${row}`} column={column} row={row} />),
);

const archPath = (width: number, spring: number, rise: number) => {
  const left = 24 - width / 2;
  const right = 24 + width / 2;
  const shoulder = spring - rise * 0.55;
  return `M${left} 48V${spring}Q${left} ${shoulder} 24 ${spring - rise}Q${right} ${shoulder} ${right} ${spring}V48Z`;
};
const ARCH = [
  { width: 44, ink: '#ffd23f' },
  { width: 34, ink: INK.PAPER },
  { width: 24, ink: INK.PINK },
  { width: 14, ink: INK.VIOLET },
].map(({ width, ink }, index) => (
  <path key={width} fill={ink} d={archPath(width, 34 + index, 33 - index * 6)} />
));

const RECORD = [
  { radius: 23, ink: INK.MAROON },
  { radius: 19, ink: INK.PINK },
  { radius: 15, ink: INK.MAROON },
  { radius: 11, ink: '#f5c451' },
  { radius: 7, ink: INK.MAROON },
  { radius: 3, ink: INK.PAPER },
].map(({ radius, ink }) => <circle key={radius} cx="24" cy="24" r={radius} fill={ink} />);

/** Two pictures of 24 by 24, side by side. */
const Pair = ({ first, second }: { first: ReactNode; second: ReactNode }) => (
  <>
    {first}
    <g transform="translate(24 0)">{second}</g>
  </>
);
/** For a picture drawn 48 by 48. */
const Half = ({ children }: { children: ReactNode }) => <g transform="scale(0.5)">{children}</g>;
const Line = ({ ink, width, d }: { ink: Ink; width: number; d: string }) => (
  <path
    fill="none"
    stroke={ink}
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
    d={d}
  />
);

const COCKTAIL = (
  <>
    <path fill={INK.PAPER} d="M1.5 3H22.5L13.3 13.5V19H18V21.5H6V19H10.7V13.5Z" />
    <path fill={INK.PINK} d="M6.3 5.5H17.7L12 12Z" />
  </>
);
const MOON = <path fill={INK.YELLOW} d="M14 2.5A9.5 9.5 0 1 0 21.5 15.5A8 8 0 0 1 14 2.5Z" />;

const Dancer = ({ arms, dress }: { arms: string; dress: Ink }) => (
  <>
    <circle fill={INK.MAROON} cx="12" cy="4.2" r="3" />
    <Line ink={INK.MAROON} width={2.4} d={arms} />
    <path fill={dress} d="M9.5 9H14.5Q15 16 22 20Q12 24 2 20Q9 16 9.5 9Z" />
  </>
);
const ARMS_UP = 'M3.5 3L8 9.5H16L20.5 3';
const ARMS_OUT = 'M3.5 14L8 9.5H16L20.5 14';

const CRICKET_BALL = (
  <>
    <circle fill={INK.PAPER} cx="12" cy="12" r="10.5" />
    <circle fill={INK.RED} cx="12" cy="12" r="9" />
    <Line ink={INK.PAPER} width={1.6} d="M8 4.5Q12.5 12 8 19.5M16 4.5Q11.5 12 16 19.5" />
  </>
);
const WICKET = (
  <>
    <path fill={INK.YELLOW} d="M4 6.5H7V22.5H4ZM10.5 6.5H13.5V22.5H10.5ZM17 6.5H20V22.5H17Z" />
    <path fill={INK.PAPER} d="M4 3H11.2V5H4ZM12.8 3H20V5H12.8Z" />
  </>
);

const MOUNTAIN = (
  <>
    <path fill={INK.MAROON} d="M0 20L12 2.5L24 20V24H0Z" />
    <path fill={INK.PAPER} d="M12 2.5L16.8 9.5L14 8.8L12 11.5L10 8.8L7.2 9.5Z" />
  </>
);
const SUNRISE = (
  <>
    <path fill={INK.RED} d="M3.5 20A8.5 8.5 0 0 1 20.5 20Z" />
    <path fill={INK.MAROON} d="M0 20H24V24H0Z" />
  </>
);

const OIL_LAMP = (
  <>
    <path fill={INK.YELLOW} d="M1.5 13H22.5Q21 21.5 12 21.5Q3 21.5 1.5 13Z" />
    <path fill={INK.PAPER} d="M12 1Q17.5 8 12 12Q6.5 8 12 1Z" />
  </>
);
const FIREWORK = (
  <path
    fill={INK.YELLOW}
    d="M12 2L14 9L20.5 5.5L17 12L22 14L15.5 15L17 21.5L12 17L7 21.5L8.5 15L2 14L7 12L3.5 5.5L10 9Z"
  />
);

const PENCIL = (
  <>
    <path fill={INK.RED} d="M7 1.5H17V5H7Z" />
    <path fill={INK.YELLOW} d="M7 5H17V15H7Z" />
    <path fill={INK.PAPER} d="M7 15H17L12 23Z" />
    <path fill={INK.BLACK} d="M10 19.8H14L12 23Z" />
  </>
);
const SCISSORS = (
  <>
    <Line ink={INK.BLACK} width={2.6} d="M8 14L16.5 2.5M16 14L7.5 2.5" />
    <g fill="none" stroke={INK.RED} strokeWidth="2.6">
      <circle cx="6.8" cy="17.8" r="3.6" />
      <circle cx="17.2" cy="17.8" r="3.6" />
    </g>
  </>
);

const BURGER = (
  <>
    <path fill={INK.AMBER} d="M2 11Q2 3 12 3Q22 3 22 11Z" />
    <path fill={INK.MAROON} d="M1.5 12H22.5V15.5H1.5Z" />
    <path fill={INK.AMBER} d="M2 16.5H22Q22 21.5 18 21.5H6Q2 21.5 2 16.5Z" />
  </>
);
const ICE_CREAM = (
  <>
    <path fill={INK.PAPER} d="M4 11A8 8 0 0 1 20 11Z" />
    <path fill={INK.YELLOW} d="M5 12H19L12 23Z" />
  </>
);

const THINKING_BUBBLE = (
  <>
    <path
      fill={INK.YELLOW}
      d="M4 2.5H20Q22.5 2.5 22.5 5V14Q22.5 16.5 20 16.5H11L5 22V16.5H4Q1.5 16.5 1.5 14V5Q1.5 2.5 4 2.5Z"
    />
    {[7, 12, 17].map((x) => (
      <circle key={x} fill={INK.BLACK} cx={x} cy="9.5" r="1.8" />
    ))}
  </>
);
const ANSWER_BUBBLE = (
  <>
    <path
      fill={INK.LILAC}
      d="M4 2.5H20Q22.5 2.5 22.5 5V14Q22.5 16.5 20 16.5H19V22L13 16.5H4Q1.5 16.5 1.5 14V5Q1.5 2.5 4 2.5Z"
    />
    <path fill={INK.BLACK} d="M5.5 6H18.5V8.2H5.5ZM5.5 10.8H14V13H5.5Z" />
  </>
);

const LANDSCAPE = (
  <>
    <Line ink={INK.YELLOW} width={1.5} d="M6 7L12 2L18 7" />
    <path fill={INK.YELLOW} d="M1 6.5H23V22.5H1Z" />
    <path fill={INK.PAPER} d="M4 9.5H20V19.5H4Z" />
    <path fill={INK.MAROON} d="M4 19.5L10 11.5L16 19.5Z" />
    <circle fill={INK.RED} cx="16.3" cy="13" r="2" />
  </>
);
const PORTRAIT = (
  <>
    <Line ink={INK.PINK} width={1.5} d="M8 6L12 2L16 6" />
    <path fill={INK.PINK} d="M4 5.5H20V22.5H4Z" />
    <circle fill={INK.MAROON} cx="12" cy="11.5" r="3" />
    <path fill={INK.MAROON} d="M7 22.5Q7 16 12 16Q17 16 17 22.5Z" />
  </>
);

export const EVENT_PRINTS: Readonly<Record<EventKind, EventPrint>> = {
  music: {
    ground: '#ff5b3a',
    art: <Pair first={<Half>{RECORD}</Half>} second={<Half>{RECORD}</Half>} />,
  },
  nightlife: { ground: INK.DARK_VIOLET, art: <Pair first={COCKTAIL} second={MOON} /> },
  comedy: { ground: INK.YELLOW, art: GRINS },
  theatre: {
    ground: INK.TEAL,
    art: <Pair first={<Half>{ARCH}</Half>} second={<Half>{ARCH}</Half>} />,
  },
  dance: {
    ground: INK.PINK,
    art: (
      <Pair
        first={<Dancer arms={ARMS_UP} dress={INK.YELLOW} />}
        second={<Dancer arms={ARMS_OUT} dress={INK.PAPER} />}
      />
    ),
  },
  sports: { ground: INK.BLUE, art: <Pair first={CRICKET_BALL} second={WICKET} /> },
  outdoors: { ground: INK.AMBER, art: <Pair first={MOUNTAIN} second={SUNRISE} /> },
  festival: { ground: INK.DARK_PINK, art: <Pair first={OIL_LAMP} second={FIREWORK} /> },
  workshop: { ground: INK.LILAC, art: <Pair first={PENCIL} second={SCISSORS} /> },
  food: { ground: INK.RED, art: <Pair first={BURGER} second={ICE_CREAM} /> },
  talk: { ground: INK.VIOLET, art: <Pair first={THINKING_BUBBLE} second={ANSWER_BUBBLE} /> },
  exhibition: { ground: INK.TEAL, art: <Pair first={LANDSCAPE} second={PORTRAIT} /> },
};
