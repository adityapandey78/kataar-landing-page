import { randomFrom } from '@/common/helpers/poster-seed';
import { range } from '@/common/helpers/range';
import {
  FIRST_SEAT,
  HOLD_SECONDS,
  SALE_ACTION,
  SALE_STAGE,
  SEAT_COUNT,
} from '@/modules/buyers/constants/sale';
import type { Sale, SaleAction } from '@/modules/buyers/types/helpers';

const SOLD_BEFORE_SHARE = 0.4;

export const startSale = (): Sale => {
  const random = randomFrom('the back room');
  const takenSeats = range(SEAT_COUNT).filter(
    (seat) => random() < SOLD_BEFORE_SHARE && seat !== FIRST_SEAT,
  );
  return {
    takenSeats,
    visitorSeat: FIRST_SEAT,
    stage: SALE_STAGE.HELD,
    secondsLeft: HOLD_SECONDS,
  };
};

export const findFreeSeats = ({ takenSeats, visitorSeat }: Sale): number[] =>
  range(SEAT_COUNT).filter((seat) => seat !== visitorSeat && !takenSeats.includes(seat));

/** The rules of the real sale, but for one: the other buyers leave a seat alone that the visitor has chosen and not held yet. */
export const saleReducer = (sale: Sale, action: SaleAction): Sale => {
  const isHeld = sale.stage === SALE_STAGE.HELD;
  switch (action.type) {
    case SALE_ACTION.PICK:
      return pickSeat(sale, action.seat);
    case SALE_ACTION.HOLD:
      return sale.stage === SALE_STAGE.CHOOSING && sale.visitorSeat !== null
        ? { ...sale, stage: SALE_STAGE.HELD, secondsLeft: HOLD_SECONDS }
        : sale;
    case SALE_ACTION.PAY:
      return isHeld ? { ...sale, stage: SALE_STAGE.PAID } : sale;
    case SALE_ACTION.RELEASE:
      return isHeld ? { ...sale, stage: SALE_STAGE.CHOOSING, visitorSeat: null } : sale;
    case SALE_ACTION.TICK:
      return isHeld ? countDown(sale) : sale;
    case SALE_ACTION.SELL_TO_OTHERS:
      return sellToOthers(sale, action.random);
    case SALE_ACTION.RESTART:
      return startSale();
  }
};

const pickSeat = (sale: Sale, seat: number): Sale => {
  const canPick =
    sale.stage !== SALE_STAGE.PAID && sale.visitorSeat !== seat && !sale.takenSeats.includes(seat);
  return canPick ? { ...sale, visitorSeat: seat, stage: SALE_STAGE.CHOOSING } : sale;
};

const countDown = (sale: Sale): Sale =>
  sale.secondsLeft > 1
    ? { ...sale, secondsLeft: sale.secondsLeft - 1 }
    : { ...sale, stage: SALE_STAGE.LAPSED, visitorSeat: null };

const sellToOthers = (sale: Sale, random: number): Sale => {
  const freeSeats = findFreeSeats(sale);
  const soldSeat = freeSeats[Math.floor(random * freeSeats.length)];
  return soldSeat === undefined ? sale : { ...sale, takenSeats: [...sale.takenSeats, soldSeat] };
};
