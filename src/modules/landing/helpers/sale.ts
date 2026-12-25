import { FIRST_SEAT, HOLD_SECONDS, SEAT_COUNT, SEATS_IN_ROW } from '@/modules/landing/constants';
import { randomFrom } from '@/common/helpers/poster-seed';

// The pretend sale on the buyers' page. The rules are the real ones but for one: the other buyers, who are made up, leave a seat alone
// that the visitor has chosen and not held yet.

export interface Sale {
  taken: readonly number[];
  mine: number | null;
  stage: 'choosing' | 'held' | 'paid' | 'lapsed';
  secondsLeft: number;
}
export type SaleAction = { type: 'pick'; seat: number } | { type: 'hold' | 'pay' | 'drop' | 'second' | 'again' } | { type: 'rival'; random: number };

const SOLD_BEFORE = 0.4;

export function openSale(): Sale {
  const random = randomFrom('the back room');
  const taken = Array.from({ length: SEAT_COUNT }, (_, seat) => seat).filter((seat) => random() < SOLD_BEFORE && seat !== FIRST_SEAT);
  return { taken, mine: FIRST_SEAT, stage: 'held', secondsLeft: HOLD_SECONDS };
}

export const freeSeats = ({ taken, mine }: Sale) => Array.from({ length: SEAT_COUNT }, (_, seat) => seat).filter((seat) => seat !== mine && !taken.includes(seat));

export const rowAndNumber = (seat: number) => ({ row: String.fromCodePoint(65 + Math.floor(seat / SEATS_IN_ROW)), number: (seat % SEATS_IN_ROW) + 1 });

export function seatWords(seat: number): string {
  const { row, number } = rowAndNumber(seat);
  return `Row ${row}, seat ${number}`;
}

export function sell(sale: Sale, action: SaleAction): Sale {
  switch (action.type) {
    case 'pick':
      return sale.stage === 'paid' || sale.mine === action.seat || sale.taken.includes(action.seat) ? sale : { ...sale, mine: action.seat, stage: 'choosing' };
    case 'hold':
      return sale.stage === 'choosing' && sale.mine !== null ? { ...sale, stage: 'held', secondsLeft: HOLD_SECONDS } : sale;
    case 'pay':
      return sale.stage === 'held' ? { ...sale, stage: 'paid' } : sale;
    case 'drop':
      return sale.stage === 'held' ? { ...sale, stage: 'choosing', mine: null } : sale;
    case 'second':
      if (sale.stage !== 'held') return sale;
      return sale.secondsLeft > 1 ? { ...sale, secondsLeft: sale.secondsLeft - 1 } : { ...sale, stage: 'lapsed', mine: null };
    case 'rival': {
      const free = freeSeats(sale);
      if (free.length === 0) return sale;
      return { ...sale, taken: [...sale.taken, free[Math.floor(action.random * free.length)]!] };
    }
    case 'again':
      return openSale();
  }
}
