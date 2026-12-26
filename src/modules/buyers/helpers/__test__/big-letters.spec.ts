import { expect, it } from 'vitest';
import { linesOf, stepsBetween, stretchFor } from '@/modules/buyers/helpers/big-letters';

it('breaks a long name between its words, where the lines come out most alike', () => {
  expect(linesOf('Chhatrapati Sambhajinagar')).toEqual(['Chhatrapati', 'Sambhajinagar']);
  expect(linesOf('Dadra and Nagar Haveli')).toEqual(['Dadra and', 'Nagar Haveli']);
});

it('keeps a name on one line when it is short, or a single word', () => {
  expect(linesOf('Delhi NCR')).toEqual(['Delhi NCR']);
  expect(linesOf('Thiruvananthapuram')).toEqual(['Thiruvananthapuram']);
});

it('gives short names wide letters, and long ones narrow ones', () => {
  expect([4, 5, 6, 7, 18].map(stretchFor)).toEqual([115, 100, 85, 75, 75]);
});

it('steps from one height to the next, as SVG wants it', () => {
  expect(stepsBetween([0, 0.1, 0])).toEqual([0, -0.1, 0.1]);
});
