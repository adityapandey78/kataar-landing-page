import { expect, it } from 'vitest';
import { heap, lanes, LOOKS, lookOf } from '@/modules/landing/helpers/crowd';

const PEOPLE = 60;

it('gives everybody in the queue a spot of their own, and keeps all of them in the picture', () => {
  const spots = Array.from({ length: PEOPLE }, (_, i) => lanes(i, PEOPLE));
  expect(new Set(spots.map(({ x, y }) => `${x} ${y}`)).size).toBe(PEOPLE);
  for (const { x, y } of [...spots, ...Array.from({ length: PEOPLE }, (_, i) => heap(i, PEOPLE))]) {
    expect(x).toBeGreaterThanOrEqual(0);
    expect(x).toBeLessThanOrEqual(1);
    expect(y).toBeGreaterThanOrEqual(0);
    expect(y).toBeLessThanOrEqual(1);
  }
});

it('draws nobody in the colour of what is behind them', () => {
  for (let i = 0; i < 40; i++) expect(Object.values(lookOf(i, 'blue'))).not.toContain(LOOKS.blue);
  for (let i = 0; i < 40; i++) expect(Object.values(lookOf(i, 'paper'))).not.toContain(LOOKS.paper);
});

it('dresses neighbours differently, whatever stands behind them', () => {
  for (const wall of ['yellow', 'blue', 'paper', 'rani', 'deep', undefined] as const) {
    const looks = Array.from({ length: 12 }, (_, i) => JSON.stringify(lookOf(i, wall)));
    expect(looks.every((look, i) => look !== looks[i + 1])).toBe(true);
    expect(new Set(looks).size).toBeGreaterThan(5);
  }
});
