import type { ValueOf } from '@/common/types/value-of';

export const CROWD_SHAPE = {
  ROW: 'row',
  BIG_BOARDS: 'big',
  PODIUMS: 'podiums',
  BANNERS: 'banners',
  ONE_BOARD: 'one',
  TWO_BOARDS: 'two',
} as const;
export type CrowdShape = ValueOf<typeof CROWD_SHAPE>;

/** The side on which the rope leaves for the next section. */
export const ROPE_SIDE = { LEFT: 'left', RIGHT: 'right' } as const;
export type RopeSide = ValueOf<typeof ROPE_SIDE>;
