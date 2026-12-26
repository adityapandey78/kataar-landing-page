import { expect, it } from 'vitest';
import { formatFullPrice } from '@/common/helpers/price';

it('says what a buyer pays, with the booking fee and its GST inside', () => {
  expect(formatFullPrice(1_000)).toBe('₹1,035.40');
  expect(formatFullPrice(399)).toBe('₹413.12');
  expect(formatFullPrice(4_500)).toBe('₹4,659.30');
  expect(formatFullPrice(0)).toBe('Free');
});
