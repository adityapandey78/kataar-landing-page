import { expect, it } from 'vitest';
import { sellAtDoor, tillAfter, totalOf } from '@/modules/landing/helpers/till';

it('has sold eight tickets once the scroll is through, as the page says', () => {
  expect(tillAfter(8)).toEqual({ Cash: 2, UPI: 5, Card: 1 });
  expect(totalOf(tillAfter(8))).toEqual({ tickets: 8, rupees: 3_192 });
});

it('starts empty, and takes one more ticket at a time', () => {
  expect(totalOf(tillAfter(0))).toEqual({ tickets: 0, rupees: 0 });
  for (let sold = 0; sold < 8; sold++) expect(totalOf(tillAfter(sold + 1)).tickets).toBe(sold + 1);
});

it('puts a ticket to the way it was paid, and leaves the others alone', () => {
  expect(sellAtDoor(tillAfter(8), 'Cash')).toEqual({ Cash: 3, UPI: 5, Card: 1 });
});
