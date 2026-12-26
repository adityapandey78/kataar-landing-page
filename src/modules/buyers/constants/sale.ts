import type { ValueOf } from '@/common/types/value-of';

export const SEAT_COUNT = 40;
export const FIRST_SEAT = 20;
export const HOLD_SECONDS = 8 * 60;

export const SALE_STAGE = {
  CHOOSING: 'choosing',
  HELD: 'held',
  PAID: 'paid',
  LAPSED: 'lapsed',
} as const;

export const SALE_ACTION = {
  PICK: 'pick',
  HOLD: 'hold',
  PAY: 'pay',
  RELEASE: 'release',
  RESTART: 'restart',
  TICK: 'tick',
  SELL_TO_OTHERS: 'sell-to-others',
} as const;

export const SEAT_STATE = { FREE: 'free', TAKEN: 'taken', VISITORS: 'visitors' } as const;
export type SeatState = ValueOf<typeof SEAT_STATE>;
