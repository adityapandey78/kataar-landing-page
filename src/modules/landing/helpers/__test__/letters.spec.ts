import { expect, it } from 'vitest';
import { LONGEST, peopleFor, saysOf } from '@/modules/landing/helpers/letters';

it.each([
  [null, 'Your own store page. Free to open.'],
  ['', 'Nobody queues for a blank.'],
  ['   ', 'Nobody queues for a blank.'],
  [' '.repeat(LONGEST), 'Nobody queues for a blank.'],
  ['A', '1 letter, 1 person waiting.'],
  ['Garba till 2', '10 letters, 10 people waiting.'],
  ['A'.repeat(LONGEST), 'Poster full.'],
])('answers %j with %j', (typed, says) => {
  expect(saysOf(typed)).toBe(says);
});

it('brings one person for every letter, and those of the example until somebody types', () => {
  expect(peopleFor('Garba till 2', 'Garba till 2')).toBe(10);
  expect(peopleFor(null, 'On Stage')).toBe(7);
  expect(peopleFor('', 'On Stage')).toBe(0);
});
