'use client';

import { type KeyboardEvent, useState } from 'react';
import { KEYBOARD_KEY } from '@/common/constants/keyboard';
import { range } from '@/common/helpers/range';
import { rowAndNumber, seatName, SEATS_IN_ROW } from '@/common/helpers/seat-name';
import {
  FIRST_SEAT,
  SALE_STAGE,
  SEAT_COUNT,
  SEAT_STATE,
  type SeatState,
} from '@/modules/buyers/constants/sale';
import type { SeatGridProps } from '@/modules/buyers/types/components';
import type { Sale } from '@/modules/buyers/types/helpers';

const ROWS = range(SEAT_COUNT / SEATS_IN_ROW).map((row) =>
  range(SEATS_IN_ROW).map((seat) => row * SEATS_IN_ROW + seat),
);
const SEATS_MOVED_BY_KEY: Readonly<Record<string, number>> = {
  [KEYBOARD_KEY.ARROW_LEFT]: -1,
  [KEYBOARD_KEY.ARROW_RIGHT]: 1,
  [KEYBOARD_KEY.ARROW_UP]: -SEATS_IN_ROW,
  [KEYBOARD_KEY.ARROW_DOWN]: SEATS_IN_ROW,
};

/** One stop for the Tab key, and arrow keys between the seats. */
export const SeatGrid = ({ sale, onPick }: SeatGridProps) => {
  const [reachableSeat, setReachableSeat] = useState(FIRST_SEAT);

  const pickSeat = (seat: number) => {
    setReachableSeat(seat);
    onPick(seat);
  };
  const moveWithKeyboard = (event: KeyboardEvent<HTMLButtonElement>, seat: number) => {
    const nextSeat = seat + (SEATS_MOVED_BY_KEY[event.key] ?? 0);
    if (nextSeat === seat || nextSeat < 0 || nextSeat >= SEAT_COUNT) {
      return;
    }
    event.preventDefault();
    setReachableSeat(nextSeat);
    event.currentTarget
      .closest('fieldset')
      ?.querySelector<HTMLButtonElement>(`[data-seat="${nextSeat}"]`)
      ?.focus();
  };

  return (
    <fieldset className="booth-window">
      <legend className="sr-only">
        Forty seats of a pretend sale. Move with the arrow keys, choose with Enter.
      </legend>
      <p aria-hidden className="booth-stage">
        Stage
      </p>
      {ROWS.map((seats) => (
        <div key={seats[0]} className="booth-row">
          <span aria-hidden>{rowAndNumber(seats[0]!).row}</span>
          {seats.map((seat) => {
            const state = seatStateOf(sale, seat);
            const isTaken = state === SEAT_STATE.TAKEN;
            return (
              <button
                key={seat}
                type="button"
                data-seat={seat}
                data-state={state}
                tabIndex={seat === reachableSeat ? 0 : -1}
                aria-pressed={state === SEAT_STATE.VISITORS}
                aria-disabled={isTaken || sale.stage === SALE_STAGE.PAID}
                aria-label={`${seatName(seat)}, ${isTaken ? 'taken' : 'free'}`}
                onClick={() => pickSeat(seat)}
                onKeyDown={(event) => moveWithKeyboard(event, seat)}
              >
                <i />
              </button>
            );
          })}
        </div>
      ))}
    </fieldset>
  );
};

const seatStateOf = ({ takenSeats, visitorSeat }: Sale, seat: number): SeatState => {
  if (seat === visitorSeat) {
    return SEAT_STATE.VISITORS;
  }
  return takenSeats.includes(seat) ? SEAT_STATE.TAKEN : SEAT_STATE.FREE;
};
