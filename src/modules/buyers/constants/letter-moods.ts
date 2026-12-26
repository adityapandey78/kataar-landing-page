import type { EventKind } from '@/modules/buyers/constants/event-kinds';
import type { LetterMood } from '@/modules/buyers/types/constants';

/** The letters of each kind stand as its evening feels. */
export const LETTER_MOODS: Readonly<Record<EventKind, LetterMood>> = {
  music: { stretch: 100 },
  // A broken neon sign
  nightlife: {
    stretch: 75,
    printShift: 0.08,
    pushes: [0, 0, 0, 0, 0, 0.08, -0.03, 0, 0],
    tilts: [0, 0, 0, 0, 0, -8, 0, 0, 0],
  },
  // Shaking with laughter
  comedy: {
    stretch: 80,
    pushes: [0.02, -0.02, 0.05, -0.02, 0.05, -0.02],
    tilts: [-3, 3, -3, 3, -3, 3],
  },
  // An arch over the stage
  theatre: {
    stretch: 75,
    printShift: 0.12,
    printRaise: 0.05,
    heights: [0, 0.05, 0.085, 0.1, 0.085, 0.05, 0],
  },
  // Steps
  dance: {
    stretch: 95,
    printRaise: 0.05,
    pushes: [0.03, -0.03, 0.08, -0.03, 0.08],
    heights: [0, 0.1, 0, 0.1, 0],
    tilts: [-4, 4, -4, 4, -4],
  },
  // Leaning into the run
  sports: { stretch: 85, printShift: 0.2, transform: 'skewX(-10deg)' },
  // Uphill
  outdoors: { stretch: 75, printShift: 0.26, transform: 'skewY(-1.8deg)' },
  // Hung up like a garland
  festival: {
    stretch: 75,
    printShift: 0.14,
    printRaise: 0.04,
    heights: [0.1, 0.055, 0.025, 0.005, 0, 0.005, 0.025, 0.055, 0.1],
  },
  workshop: { stretch: 75, printShift: 0.06 },
  food: { stretch: 115 },
  // Room to finish the sentence
  talk: { stretch: 85, printShift: 0.2, gap: 0.15 },
  exhibition: { stretch: 75 },
};
