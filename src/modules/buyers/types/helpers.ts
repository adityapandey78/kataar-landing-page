import type { ValueOf } from '@/common/types/value-of';
import type { SALE_ACTION, SALE_STAGE } from '@/modules/buyers/constants/sale';

export interface CityEntry {
  /** Where events are, as organizers write it on a ticket. The city's own name alone unless it says. */
  places?: readonly string[];
  also?: readonly string[];
}

export interface City {
  name: string;
  state: string;
  names: readonly string[];
}

/** In the units of the curtain's drawing. */
export interface StageSize {
  right: number;
  top: number;
  bottom: number;
}

export interface Sale {
  takenSeats: readonly number[];
  visitorSeat: number | null;
  stage: ValueOf<typeof SALE_STAGE>;
  secondsLeft: number;
}

export type SaleAnswer =
  | typeof SALE_ACTION.HOLD
  | typeof SALE_ACTION.PAY
  | typeof SALE_ACTION.RELEASE
  | typeof SALE_ACTION.RESTART;

export type SaleAction =
  | { type: typeof SALE_ACTION.PICK; seat: number }
  | { type: typeof SALE_ACTION.SELL_TO_OTHERS; random: number }
  | { type: typeof SALE_ACTION.TICK }
  | { type: SaleAnswer };
