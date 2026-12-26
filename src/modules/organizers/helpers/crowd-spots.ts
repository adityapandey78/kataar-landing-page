import { randomFrom } from '@/common/helpers/poster-seed';
import type { Point } from '@/modules/organizers/types/helpers';

// Parts of the width and the depth of the street. Deeper is nearer to the viewer.

const LANE_COUNT = 3;

/** The queue folds: along the counter, back again, and along once more. */
export const queueSpot = (place: number, peopleCount: number): Point => {
  const peopleInLane = Math.ceil(peopleCount / LANE_COUNT);
  const lane = Math.floor(place / peopleInLane);
  const alongLane = (place % peopleInLane) / (peopleInLane - 1);
  const isGoingBack = lane % 2 === 1;
  return { x: isGoingBack ? 1 - alongLane : alongLane, y: lane / (LANE_COUNT - 1) };
};

export const crowdSpot = (person: number, peopleCount: number): Point => {
  const random = randomFrom(`push ${person}`);
  const distance = (person / peopleCount) ** 1.4;
  return { x: Math.min(1, distance * 0.62 + random() * 0.1), y: random() };
};
