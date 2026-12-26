import { INK, type Ink } from '@/common/constants/ink';
import type { ValueOf } from '@/common/types/value-of';

/** The classes in `styles/grounds.css`. */
export const GROUND = {
  YELLOW: 'ground-yellow',
  BLUE: 'ground-blue',
  BLACK: 'ground-black',
  PINK: 'ground-pink',
  VIOLET: 'ground-violet',
  PAPER: 'ground-paper',
} as const;
export type Ground = ValueOf<typeof GROUND>;

export const GROUND_INK: Readonly<Record<Ground, Ink>> = {
  [GROUND.YELLOW]: INK.YELLOW,
  [GROUND.BLUE]: INK.BLUE,
  [GROUND.BLACK]: INK.BLACK,
  [GROUND.PINK]: INK.PINK,
  [GROUND.VIOLET]: INK.VIOLET,
  [GROUND.PAPER]: INK.PAPER,
};
