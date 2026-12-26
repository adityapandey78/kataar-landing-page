import { INK, type Ink } from '@/common/constants/ink';
import { range } from '@/common/helpers/range';
import type { Point, StadiumBlock, StadiumRow } from '@/modules/organizers/types/helpers';

// An example cricket ground around a field with its middle at 0. One unit is the width of a seat; y grows downward.

const BLOCK_COUNT = 24;
const ROW_PITCH = 1.2;
const AISLE_WIDTH = 1.6;
const TIERS: readonly { ink: Ink; radius: number; rowCount: number }[] = [
  { ink: INK.PAPER, radius: 72, rowCount: 20 },
  { ink: INK.LILAC, radius: 100, rowCount: 14 },
  { ink: INK.YELLOW, radius: 121, rowCount: 38 },
];

export const FRONT_ROW_RADIUS = TIERS[0]!.radius;

const pointAt = (radius: number, angle: number): Point => ({
  x: -Math.sin(angle) * radius,
  y: Math.cos(angle) * radius,
});

const rowsOf = (tierRadius: number, rowCount: number): StadiumRow[] =>
  range(rowCount).map((row) => {
    const radius = tierRadius + row * ROW_PITCH;
    return { radius, seatCount: Math.floor((2 * Math.PI * radius) / BLOCK_COUNT - AISLE_WIDTH) };
  });

export const seatPosition = (
  { angle, rows }: Pick<StadiumBlock, 'angle' | 'rows'>,
  row: number,
  seat: number,
): Point & { rotation: number } => {
  const { radius, seatCount } = rows[row]!;
  const rotation = angle - (seat - (seatCount - 1) / 2) / radius;
  return { ...pointAt(radius, rotation), rotation };
};

const placeBlock = (ink: Ink, angle: number, rows: StadiumRow[]): StadiumBlock => {
  const centre = pointAt((rows[0]!.radius + rows.at(-1)!.radius) / 2, angle);
  const farCorner = seatPosition({ angle, rows }, rows.length - 1, 0);
  const reach = Math.hypot(farCorner.x - centre.x, farCorner.y - centre.y) + 1;
  return { ink, angle, rows, centre, reach };
};

export const STADIUM_BLOCKS: readonly StadiumBlock[] = TIERS.flatMap(({ ink, radius, rowCount }) =>
  range(BLOCK_COUNT).map((block) =>
    placeBlock(ink, (block * 2 * Math.PI) / BLOCK_COUNT, rowsOf(radius, rowCount)),
  ),
);

export const STADIUM_RADIUS = STADIUM_BLOCKS.at(-1)!.rows.at(-1)!.radius + ROW_PITCH / 2;

export const STADIUM_SEAT_COUNT = STADIUM_BLOCKS.flatMap(({ rows }) => rows).reduce(
  (total, { seatCount }) => total + seatCount,
  0,
);
