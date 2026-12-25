import { expect, it } from 'vitest';
import { placeSection, seatPosition } from '@/common/helpers/seat-geometry';

const rows = [5, 7].map((seats, row) => ({ label: String(row + 1), firstIndex: row * 5, seats }));
/** Around a field with its middle at nothing. */
const placement = { x: 0, y: 72, rotation: 0, curveRadius: 72 };

it('bends every row around the field, each seat turned to it', () => {
  for (const [row, { seats }] of rows.entries()) {
    for (let seat = 0; seat < seats; seat++) {
      const { x, y, rotation } = seatPosition(placement, rows, row, seat);
      expect(Math.hypot(x, y)).toBeCloseTo(72 + row * 1.2);
      expect(Math.atan2(-x, y)).toBeCloseTo(rotation);
    }
  }
});

it('sets seats one seat apart, with the middle one in the middle', () => {
  const [a, b, middle] = [1, 2, 2].map((seat) => seatPosition(placement, rows, 0, seat));
  expect(Math.hypot(a!.x - b!.x, a!.y - b!.y)).toBeCloseTo(1, 3);
  expect(middle).toMatchObject({ x: 0, y: 72 });
});

it('draws an edge around all of its seats', () => {
  const { box } = placeSection('a', rows, placement);
  const seats = rows.flatMap((row, r) => Array.from({ length: row.seats }, (_, seat) => seatPosition(placement, rows, r, seat)));
  for (const { x, y } of seats) {
    expect(x > box.left && x < box.right && y > box.top && y < box.bottom).toBe(true);
  }
});
