import { expect, it } from 'vitest';
import { interpolateCamera } from '@/modules/organizers/helpers/camera';

const WHOLE = { x: 0, y: 0, scale: 4 };

it('moves from one view to another, ending exactly there', () => {
  const target = { x: 60, y: 20, scale: 30 };
  expect(interpolateCamera(WHOLE, target, 0)).toEqual(WHOLE);
  const end = interpolateCamera(WHOLE, target, 1);
  expect(end.x).toBeCloseTo(60);
  expect(end.y).toBeCloseTo(20);
  expect(end.scale).toBeCloseTo(30);
  expect(interpolateCamera(WHOLE, { ...WHOLE, x: 10 }, 0.5).x).toBeCloseTo(5);
});
