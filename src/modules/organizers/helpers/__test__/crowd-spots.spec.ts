import { expect, it } from 'vitest';
import { range } from '@/common/helpers/range';
import { crowdSpot, queueSpot } from '@/modules/organizers/helpers/crowd-spots';

const PEOPLE_COUNT = 60;
const queueSpots = range(PEOPLE_COUNT).map((place) => queueSpot(place, PEOPLE_COUNT));
const crowdSpots = range(PEOPLE_COUNT).map((person) => crowdSpot(person, PEOPLE_COUNT));

it('gives everybody in the queue a spot of their own', () => {
  expect(new Set(queueSpots.map(({ x, y }) => `${x} ${y}`)).size).toBe(PEOPLE_COUNT);
});

it('keeps everybody in the picture', () => {
  for (const { x, y } of [...queueSpots, ...crowdSpots]) {
    expect(Math.min(x, y)).toBeGreaterThanOrEqual(0);
    expect(Math.max(x, y)).toBeLessThanOrEqual(1);
  }
});
