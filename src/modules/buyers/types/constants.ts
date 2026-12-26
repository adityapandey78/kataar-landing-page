import type { CSSProperties } from 'react';

/** Lengths are in em, angles in degrees, and a list has one number for each letter. */
export interface LetterMood {
  /** The width of the letters, in percent. */
  stretch: number;
  gap?: number;
  pushes?: readonly number[];
  heights?: readonly number[];
  tilts?: readonly number[];
  transform?: CSSProperties['transform'];
  printShift?: number;
  printRaise?: number;
}
