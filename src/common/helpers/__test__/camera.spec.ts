import { expect, it } from 'vitest';
import { between } from '@/common/helpers/camera';

const whole = { x: 0, y: 0, scale: 4 };

it('moves from one view to another, ending exactly there', () => {
  const target = { x: 60, y: 20, scale: 30 };
  expect(between(whole, target, 0)).toEqual(whole);
  const end = between(whole, target, 1);
  expect([end.x, end.y, end.scale].map((n) => Math.round(n * 1e6) / 1e6)).toEqual([60, 20, 30]);
  expect(between(whole, { ...whole, x: 10 }, 0.5).x).toBeCloseTo(5);
});
