import { expect, it } from 'vitest';
import { BUYERS, paintRush, rush, SEATS_ON_SALE, soldAt } from '@/modules/landing/helpers/rush';

it('sells every seat to one buyer, and sends the others home', () => {
  const { seatOf } = rush(1_200, 560);
  const sold = seatOf.filter((seat) => seat >= 0);
  expect(seatOf).toHaveLength(BUYERS);
  expect(sold).toHaveLength(SEATS_ON_SALE);
  expect(new Set(sold).size).toBe(SEATS_ON_SALE);
});

it.each([[1_200, 440], [360, 330], [390, 700]])('fills every row on a canvas of %i by %i', (width, height) => {
  const rows = Map.groupBy(rush(width, height).seats, ({ y }) => y);
  expect(new Set([...rows.values()].map((row) => row.length)).size).toBe(1);
});

it('paints every seat in one ink once it is sold, and nothing over the ground beside it', () => {
  const [width, height] = [1_200, 560];
  const picture = rush(width, height);
  const inksAt = (moment: number) => {
    const pixels = new Uint32Array(width * height);
    paintRush(picture, pixels, moment);
    return { seats: new Set(picture.seats.map(({ x, y }) => pixels[y * width + x])), beside: pixels[picture.seats[0]!.y * width + picture.seats[0]!.x - 1] };
  };
  const [before, after] = [inksAt(0), inksAt(1)];
  // Nobody has come yet, and dots beyond the edge are not drawn
  expect(before.seats.size).toBe(1);
  expect(before.seats).not.toContain(before.beside);
  expect(after.seats.size).toBe(1);
  expect(after.seats).not.toEqual(before.seats);
});

it('counts from nothing to every seat', () => {
  expect(soldAt(0)).toBe(0);
  expect(soldAt(0.6)).toBeGreaterThan(0);
  expect(soldAt(0.6)).toBeLessThan(SEATS_ON_SALE);
  expect(soldAt(1)).toBe(SEATS_ON_SALE);
});
