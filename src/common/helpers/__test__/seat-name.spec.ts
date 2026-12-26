import { expect, it } from 'vitest';
import { seatName } from '@/common/helpers/seat-name';

it('names a seat by its row and number', () => {
  expect(seatName(0)).toBe('Row A, seat 1');
  expect(seatName(20)).toBe('Row C, seat 5');
  expect(seatName(39)).toBe('Row E, seat 8');
});
