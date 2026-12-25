import { type PlacedSection, placeSection } from '@/common/helpers/seat-geometry';
import { stadiumBlocks } from '@/common/helpers/stadium';

/** The example ground, placed for drawing. */
export function stadium(): { seatCount: number; sections: PlacedSection[] } {
  let seatCount = 0;
  const sections = stadiumBlocks().map(({ tier, block, placement, rows }) => {
    const seated = rows.map((row) => {
      const firstIndex = seatCount;
      seatCount += row.seats;
      return { ...row, firstIndex };
    });
    return placeSection(`${tier}-${block}`, seated, placement);
  });
  return { seatCount, sections };
}
