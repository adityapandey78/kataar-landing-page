import { expect, it } from 'vitest';
import type { ShowFilter } from '@/modules/buyers/constants/show-filters';
import {
  filteredOutReason,
  filterQueue,
  queueSummary,
} from '@/modules/buyers/helpers/filtered-queue';

const queueFor = (...filters: ShowFilter[]) => filterQueue(new Set(filters));
const namesFor = (...filters: ShowFilter[]) =>
  queueFor(...filters)
    .filter(({ isFilteredOut }) => !isFilteredOut)
    .toSorted((one, other) => one.place - other.place)
    .map(({ name }) => name);

it('keeps what was asked for', () => {
  expect(namesFor()).toHaveLength(9);
  expect(namesFor('weekend')).toEqual(['The Rabbit Is Late', 'Not Far, They Said', 'Please Laugh']);
  expect(namesFor('children')).toEqual([
    'The Rabbit Is Late',
    'The King Lost His Moustache',
    'Nani Never Measures',
  ]);
  // By the full price: with the fee, a ticket for 490 would not be under 500
  expect(namesFor('cheap')).toEqual([
    'The Rabbit Is Late',
    'Please Laugh',
    'Garba Till Late',
    'The King Lost His Moustache',
    "Mummy, I'm On Stage",
  ]);
});

it.each<ShowFilter[][]>([
  [[]],
  [['weekend']],
  [['cheap']],
  [['children']],
  [['weekend', 'cheap']],
  [['weekend', 'children']],
  [['cheap', 'children']],
  [['weekend', 'cheap', 'children']],
])('closes the gaps, keeps the order, and never leaves nobody: %j', (filters) => {
  const queue = queueFor(...filters);
  const places = queue.filter(({ isFilteredOut }) => !isFilteredOut).map(({ place }) => place);
  expect(places.length).toBeGreaterThan(0);
  expect(places).toEqual(places.map((_, index) => index));
  const inTheWay = queue.filter(
    ({ isFilteredOut, place }) => isFilteredOut && place < places.length - 0.5,
  );
  expect(inTheWay).toEqual([]);
});

it('says how many stay, and why the others went', () => {
  expect(queueSummary(queueFor())).toBe('9 examples, the soonest in front.');
  expect(queueSummary(queueFor('weekend'))).toBe('3 of 9 stay, the soonest in front.');
  expect(queueSummary(queueFor('weekend', 'children'))).toBe('One left. That settles it.');
  expect(filteredOutReason(new Set(['cheap']))).toBe('Over ₹500');
  expect(filteredOutReason(new Set(['cheap', 'children']))).toBe('Not these');
});
