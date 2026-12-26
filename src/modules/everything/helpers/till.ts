import { COMEDY_SHOW } from '@/common/constants/example-shows';
import {
  PAYMENT_METHOD,
  PAYMENT_METHODS,
  type PaymentMethod,
} from '@/modules/everything/constants/payment-method';
import type { Till } from '@/modules/everything/types/helpers';

const { CASH, UPI, CARD } = PAYMENT_METHOD;

export const DOOR_BUYERS: readonly PaymentMethod[] = [UPI, CASH, UPI, UPI, CARD, UPI, CASH, UPI];

const EMPTY_TILL: Till = { [CASH]: 0, [UPI]: 0, [CARD]: 0 };

export const sellTicket = (till: Till, method: PaymentMethod): Till => ({
  ...till,
  [method]: till[method] + 1,
});

export const tillAfter = (buyerCount: number): Till =>
  DOOR_BUYERS.slice(0, buyerCount).reduce(sellTicket, EMPTY_TILL);

export const countTickets = (till: Till): number =>
  PAYMENT_METHODS.reduce((total, method) => total + till[method], 0);

/** Nobody pays a booking fee at the door. */
export const doorPrice = (ticketCount: number): number => ticketCount * COMEDY_SHOW.rupees;
