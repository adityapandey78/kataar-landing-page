import { formatPaise } from '@/common/helpers/format';

const BOOKING_FEE = 0.03;
const GST = 0.18;

/** The fee and its GST are each rounded to a whole paisa, as the app does it. */
export const fullPriceInPaise = (rupees: number): number => {
  const ticket = rupees * 100;
  const fee = Math.round(ticket * BOOKING_FEE);
  return ticket + fee + Math.round(fee * GST);
};

export const formatFullPrice = (rupees: number): string =>
  rupees === 0 ? 'Free' : formatPaise(fullPriceInPaise(rupees));
