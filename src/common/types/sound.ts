import type { ValueOf } from '@/common/types/value-of';
import type { SOUND_PART } from '@/common/constants/sounds';

/** `attackMs` is how long it takes to get loud: under 2 ms the ear hears an edge. */
export type SoundPart = [
  kind: ValueOf<typeof SOUND_PART>,
  delayMs: number,
  durationMs: number,
  fromHz: number,
  toHz: number,
  loudness: number,
  attackMs?: number,
];
