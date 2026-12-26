import { expect, it } from 'vitest';
import { countTickets, doorPrice, sellTicket, tillAfter } from '@/modules/everything/helpers/till';

it('has sold eight tickets once the scroll is through, as the page says', () => {
  const till = tillAfter(8);
  expect(till).toEqual({ Cash: 2, UPI: 5, Card: 1 });
  expect(countTickets(till)).toBe(8);
  expect(doorPrice(8)).toBe(3_192);
});

it('starts empty, and takes one more ticket at a time', () => {
  expect(countTickets(tillAfter(0))).toBe(0);
  for (let buyers = 0; buyers < 8; buyers++) {
    expect(countTickets(tillAfter(buyers + 1))).toBe(buyers + 1);
  }
});

it('puts a ticket to the way it was paid, and leaves the others alone', () => {
  expect(sellTicket(tillAfter(8), 'Cash')).toEqual({ Cash: 3, UPI: 5, Card: 1 });
});
