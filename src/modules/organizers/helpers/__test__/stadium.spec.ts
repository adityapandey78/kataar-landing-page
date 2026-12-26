import { expect, it } from 'vitest';
import { range } from '@/common/helpers/range';
import {
  seatPosition,
  STADIUM_BLOCKS,
  STADIUM_SEAT_COUNT,
} from '@/modules/organizers/helpers/stadium';

it('has the number of seats the page says it has', () => {
  expect(STADIUM_SEAT_COUNT).toBe(50_544);
});

it('knows how far every seat is from the middle of its block, or some would go missing at the edge of the screen', () => {
  for (const block of STADIUM_BLOCKS) {
    for (const [row, { seatCount }] of block.rows.entries()) {
      for (const seat of range(seatCount)) {
        const { x, y } = seatPosition(block, row, seat);
        expect(Math.hypot(x - block.centre.x, y - block.centre.y)).toBeLessThan(block.reach);
      }
    }
  }
});
