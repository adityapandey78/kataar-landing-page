import { expect, it } from 'vitest';
import { placeUnder } from '@/common/helpers/drop-place';

const controlAt = (top: number) => ({ top, bottom: top + 48 });

it('opens under its control when there is room', () => {
  const space = { neededHeight: 300, windowHeight: 800, scrollableHeight: 1_000 };
  expect(placeUnder(controlAt(100), space)).toEqual({ scrollBy: 0, isAbove: false, room: 640 });
});

it('has the page scroll by what is missing', () => {
  // 800 - 648 - the gap of 12 leaves 140 of the 300 it needs
  const space = { neededHeight: 300, windowHeight: 800, scrollableHeight: 1_000 };
  expect(placeUnder(controlAt(600), space)).toEqual({ scrollBy: 160, isAbove: false, room: 300 });
});

it('never scrolls the name of the control away', () => {
  const space = { neededHeight: 700, windowHeight: 400, scrollableHeight: 1_000 };
  expect(placeUnder(controlAt(200), space)).toEqual({ scrollBy: 152, isAbove: false, room: 292 });
});

it('is shorter, and still under it, when the page cannot scroll that far', () => {
  const space = { neededHeight: 352, windowHeight: 800, scrollableHeight: 20 };
  expect(placeUnder(controlAt(500), space)).toEqual({ scrollBy: 20, isAbove: false, room: 260 });
});

it('opens above only where the page ends and not even four rows fit', () => {
  const space = { neededHeight: 352, windowHeight: 800, scrollableHeight: 0 };
  expect(placeUnder(controlAt(700), space)).toEqual({ scrollBy: 0, isAbove: true, room: 652 });
});

it('counts a short list by its own height, not by four rows', () => {
  const space = { neededHeight: 96, windowHeight: 800, scrollableHeight: 0 };
  expect(placeUnder(controlAt(640), space)).toEqual({ scrollBy: 0, isAbove: false, room: 100 });
});
