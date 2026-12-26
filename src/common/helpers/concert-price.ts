import { CONCERT } from '@/common/constants/example-shows';
import { formatPaise } from '@/common/helpers/format';
import { formatFullPrice, fullPriceInPaise } from '@/common/helpers/price';
import type { SlipLine } from '@/common/types/components';

const TICKET_PAISE = CONCERT.rupees * 100;

export const CONCERT_TICKET_PRICE = formatPaise(TICKET_PAISE);
export const CONCERT_FULL_PRICE = formatFullPrice(CONCERT.rupees);
export const CONCERT_SLIP_LINES: readonly SlipLine[] = [
  ['Ticket', CONCERT_TICKET_PRICE],
  ['Booking fee and GST', formatPaise(fullPriceInPaise(CONCERT.rupees) - TICKET_PAISE)],
];
