import { randomFrom } from '@/common/helpers/poster-seed';

/** The printed people of the pages. Pink is left out: it is the visitor. */
export const LOOKS = { yellow: '#f8b617', blue: '#2440e0', red: '#e5371f', teal: '#0f7f8c', maroon: '#5c1537', deep: '#a80f47', amber: '#ffb84d', paper: '#f8f3ea', rani: '#ff3d7f' } as const;
export type Ink = keyof typeof LOOKS;
export interface Look {
  head: string;
  body: string;
}

const PEOPLE: readonly (readonly [head: Ink, body: Ink])[] = [
  ['amber', 'blue'], ['paper', 'teal'], ['yellow', 'maroon'], ['paper', 'red'], ['amber', 'teal'], ['paper', 'blue'], ['yellow', 'red'], ['amber', 'maroon'], ['paper', 'deep'], ['yellow', 'teal'],
];
export const YOU: Look = { head: LOOKS.amber, body: LOOKS.rani };

/** Shares no divisor with any number of looks that is left once a wall is taken out, or everybody would wear the same. */
const NEXT_LOOK = 13;

/** Whoever stands at a place looks the same each time. `wall`: what they stand in front of, where nobody in that ink could be seen. */
export function lookOf(person: number, wall?: Ink): Look {
  const guests = PEOPLE.filter((inks) => !wall || !inks.includes(wall));
  const [head, body] = guests[(((person * NEXT_LOOK + 1) % guests.length) + guests.length) % guests.length]!;
  return { head: LOOKS[head], body: LOOKS[body] };
}

/** Where somebody stands, as parts of the width and the depth of the street. Deeper is nearer to the viewer. */
export interface Spot {
  x: number;
  y: number;
}

const LANES = 3;

/** The queue folds: along the counter, back again, and along once more. */
export function lanes(person: number, people: number): Spot {
  const inLane = Math.ceil(people / LANES);
  const lane = Math.floor(person / inLane);
  const along = (person % inLane) / (inLane - 1);
  return { x: lane % 2 === 0 ? along : 1 - along, y: lane / (LANES - 1) };
}

/** Everybody wants to be first: most are at the counter, and nobody stands straight. */
export function heap(person: number, people: number): Spot {
  const random = randomFrom(`push ${person}`);
  const reach = (person / people) ** 1.4;
  return { x: Math.min(1, reach * 0.62 + random() * 0.1), y: random() };
}
