/**
 * A tone rings, noise brushes or crackles. In milliseconds and hertz; a part glides from one pitch to the other while it dies away.
 * `soft` is how long it takes to get loud: under 2 ms the ear hears an edge.
 */
export type Part = [kind: 'noise' | 'tone', at: number, lasts: number, from: number, to: number, loud: number, soft?: number];

/** A key of a good keyboard in a quiet room: it goes down, and comes back up. */
const key = (pitch: number, loud: number, at = 0): Part[] => [
  ['tone', at, 36, 420 * pitch, 300 * pitch, 0.6 * loud, 2],
  ['noise', at, 11, 1100 * pitch, 800 * pitch, 0.4 * loud, 1.5],
  ['noise', at + 52, 8, 1500 * pitch, 1300 * pitch, 0.12 * loud, 1.5],
];

/** What Kataar sounds like: soft keys. Every sound answers a press, is short, and says nothing that cannot also be seen. */
export const SOUNDS = {
  /** A raised button goes down. */
  press: key(1, 0.25),
  /** A seat is chosen. */
  seat: key(1.25, 0.4),
  /** And given back. */
  drop: key(0.84, 0.25),
  /** No further. */
  limit: [...key(0.75, 0.35), ...key(0.75, 0.25, 120)],
  /** The seats are held. */
  hold: [...key(1, 0.35), ...key(1.5, 0.4, 100)],
  /** The page closes. */
  stamp: [...key(0.67, 0.5), ...key(1, 0.25, 70)],
} satisfies Record<string, Part[]>;

export type Sound = keyof typeof SOUNDS;

/** Felt and not heard, on phones that can. */
export const BUZZES: Readonly<Partial<Record<Sound, number[]>>> = { seat: [10], limit: [20, 40, 20], hold: [30], stamp: [40] };
