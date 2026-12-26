import { GROUND, type Ground } from '@/common/constants/ground';
import { INK } from '@/common/constants/ink';
import type { GuestLook } from '@/common/types/helpers';

const { MAROON, BLUE, DARK_BLUE, VIOLET, LILAC, TEAL, YELLOW, PAPER, BLACK } = INK;

/** Dark heads before a light ground, and light heads before a dark one. Each list goes round, so its last look also stands beside its first. */
const ON_LIGHT: readonly GuestLook[] = [
  { head: MAROON, body: TEAL },
  { head: BLUE, body: MAROON },
  { head: VIOLET, body: TEAL },
  { head: MAROON, body: BLUE },
  { head: DARK_BLUE, body: TEAL },
  { head: VIOLET, body: MAROON },
  { head: BLUE, body: VIOLET },
];
const ON_PINK: readonly GuestLook[] = [
  { head: MAROON, body: PAPER },
  { head: PAPER, body: DARK_BLUE },
  { head: DARK_BLUE, body: YELLOW },
  { head: PAPER, body: MAROON },
  { head: DARK_BLUE, body: BLUE },
];
const ON_BLUE_OR_VIOLET: readonly GuestLook[] = [
  { head: YELLOW, body: PAPER },
  { head: PAPER, body: YELLOW },
  { head: LILAC, body: PAPER },
  { head: YELLOW, body: LILAC },
  { head: LILAC, body: YELLOW },
  { head: PAPER, body: LILAC },
  { head: LILAC, body: BLACK },
];
const ON_BLACK: readonly GuestLook[] = [
  { head: YELLOW, body: TEAL },
  { head: PAPER, body: YELLOW },
  { head: LILAC, body: TEAL },
  { head: YELLOW, body: PAPER },
  { head: PAPER, body: VIOLET },
];

const LOOKS: Readonly<Record<Ground, readonly GuestLook[]>> = {
  [GROUND.YELLOW]: ON_LIGHT,
  [GROUND.PAPER]: ON_LIGHT,
  [GROUND.PINK]: ON_PINK,
  [GROUND.BLUE]: ON_BLUE_OR_VIOLET,
  [GROUND.VIOLET]: ON_BLUE_OR_VIOLET,
  [GROUND.BLACK]: ON_BLACK,
};

/** The same number always looks the same. */
export const guestLook = (guest: number, ground: Ground): GuestLook => {
  const looks = LOOKS[ground];
  return looks[guest % looks.length]!;
};
