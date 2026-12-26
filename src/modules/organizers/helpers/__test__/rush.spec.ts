import { expect, it } from 'vitest';
import { paintRush, planRush, soldCountAt } from '@/modules/organizers/helpers/rush';

const BUYERS = 20_000;
const SEATS = 500;

it('sells every seat to one buyer, and sends the others home', () => {
  const { seatOfBuyer } = planRush({ width: 1_200, height: 560 });
  const soldSeats = seatOfBuyer.filter((seat) => seat >= 0);
  expect(seatOfBuyer).toHaveLength(BUYERS);
  expect(soldSeats).toHaveLength(SEATS);
  expect(new Set(soldSeats).size).toBe(SEATS);
});

it.each([
  [1_200, 440],
  [360, 330],
  [390, 700],
])('fills every row on a canvas of %i by %i', (width, height) => {
  const rows = Map.groupBy(planRush({ width, height }).seats, ({ y }) => y);
  expect(new Set([...rows.values()].map((row) => row.length)).size).toBe(1);
});

it('paints every seat in one ink once it is sold, and nothing on the ground beside it', () => {
  const [width, height] = [1_200, 560];
  const rush = planRush({ width, height });
  const [firstSeat] = rush.seats;
  const inksAt = (moment: number) => {
    const pixels = new Uint32Array(width * height);
    paintRush(rush, pixels, moment);
    return {
      seats: new Set(rush.seats.map(({ x, y }) => pixels[y * width + x])),
      beside: pixels[firstSeat!.y * width + firstSeat!.x - 1],
    };
  };
  const before = inksAt(0);
  const after = inksAt(1);
  expect(before.seats.size).toBe(1);
  expect(before.seats).not.toContain(before.beside);
  expect(after.seats.size).toBe(1);
  expect(after.seats).not.toEqual(before.seats);
});

it('counts from nothing to every seat', () => {
  expect(soldCountAt(0)).toBe(0);
  expect(soldCountAt(0.6)).toBeGreaterThan(0);
  expect(soldCountAt(0.6)).toBeLessThan(SEATS);
  expect(soldCountAt(1)).toBe(SEATS);
});
