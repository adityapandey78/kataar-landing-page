import type { ReactNode } from 'react';

// Three posters as tiles of 48 by 48, printed inside the big words.

const FOUR = [0, 1, 2, 3];

const grins = FOUR.flatMap((y) =>
  FOUR.map((x) => {
    const [a, b] = [x * 16 - 8 + (y % 2) * 8, y * 12 + 2];
    return (
      <g key={`${x} ${y}`}>
        <path fill={y % 2 ? '#5c1537' : '#e5371f'} d={`M${a + 1.5} ${b}H${a + 14.5}A6.5 6.5 0 0 1 ${a + 1.5} ${b}Z`} />
        <path fill="#f8f3ea" d={`M${a + 3.5} ${b}H${a + 12.5}V${b + 2}H${a + 3.5}Z`} />
      </g>
    );
  }),
);

const arch = (width: number, spring: number, rise: number) => `M${24 - width / 2} 48V${spring}Q${24 - width / 2} ${spring - rise * 0.55} 24 ${spring - rise}Q${24 + width / 2} ${spring - rise * 0.55} ${24 + width / 2} ${spring}V48Z`;
const arches = [
  [44, '#ffd23f'],
  [34, '#f8f3ea'],
  [24, '#ff3d7f'],
  [14, '#a80f47'],
] as const;

const discs = [
  [23, '#5c1537'],
  [19, '#ff3d7f'],
  [15, '#5c1537'],
  [11, '#f5c451'],
  [7, '#5c1537'],
  [3, '#f8f3ea'],
] as const;

const PRINTS: Readonly<Record<Print, { ground: string; art: ReactNode }>> = {
  comedy: { ground: '#f8b617', art: grins },
  theatre: { ground: '#0f7f8c', art: arches.map(([width, ink], i) => <path key={ink} fill={ink} d={arch(width, 34 + i, 33 - i * 6)} />) },
  music: { ground: '#ff5b3a', art: discs.map(([radius, ink]) => <circle key={radius} cx="24" cy="24" r={radius} fill={ink} />) },
};

export type Print = 'comedy' | 'theatre' | 'music';

export const Ink = ({ print, size }: { print: Print; size: number }) => (
  <pattern id={`ink-${print}`} width="48" height="48" patternUnits="userSpaceOnUse" patternTransform={`scale(${size / 48})`}>
    <path fill={PRINTS[print].ground} d="M0 0H48V48H0Z" />
    {PRINTS[print].art}
  </pattern>
);
