import type { ValueOf } from '@/common/types/value-of';
import type { SoundPart } from '@/common/types/sound';

export const SOUND_PART = { TONE: 'tone', NOISE: 'noise' } as const;

export const SOUND = {
  PRESS: 'press',
  SEAT: 'seat',
  DROP: 'drop',
  LIMIT: 'limit',
  HOLD: 'hold',
  STAMP: 'stamp',
} as const;
export type Sound = ValueOf<typeof SOUND>;

const key = (pitch: number, loud: number, at = 0): SoundPart[] => [
  [SOUND_PART.TONE, at, 36, 420 * pitch, 300 * pitch, 0.6 * loud, 2],
  [SOUND_PART.NOISE, at, 11, 1100 * pitch, 800 * pitch, 0.4 * loud, 1.5],
  [SOUND_PART.NOISE, at + 52, 8, 1500 * pitch, 1300 * pitch, 0.12 * loud, 1.5],
];

/** Every sound answers a press, is short, and says nothing that cannot also be seen. */
export const SOUNDS: Readonly<Record<Sound, SoundPart[]>> = {
  [SOUND.PRESS]: key(1, 0.25),
  [SOUND.SEAT]: key(1.25, 0.4),
  [SOUND.DROP]: key(0.84, 0.25),
  [SOUND.LIMIT]: [...key(0.75, 0.35), ...key(0.75, 0.25, 120)],
  [SOUND.HOLD]: [...key(1, 0.35), ...key(1.5, 0.4, 100)],
  [SOUND.STAMP]: [...key(0.67, 0.5), ...key(1, 0.25, 70)],
};

export const BUZZES: Readonly<Partial<Record<Sound, number[]>>> = {
  [SOUND.SEAT]: [10],
  [SOUND.LIMIT]: [20, 40, 20],
  [SOUND.HOLD]: [30],
  [SOUND.STAMP]: [40],
};
