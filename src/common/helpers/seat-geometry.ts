import type { Placement, SeatMapRow } from '@/common/types/seat-map';

// Works out where every seat is from the few numbers an organizer gives per section.
// One unit is the width of a seat; y grows downward.

export interface Point {
  x: number;
  y: number;
}
export interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

/** From one row to the next. */
const ROW_PITCH = 1.2;
/** How finely curved edges are drawn. */
const EDGE_STEP = 2;

const radians = (degrees: number) => (degrees * Math.PI) / 180;

/** The point `along` seats to the side of a section's middle and `depth` behind its front row, and which way it is turned. */
function pointIn({ x, y, rotation, curveRadius }: Placement, along: number, depth: number): Point & { rotation: number } {
  const angle = along / (curveRadius + depth);
  const side = (curveRadius + depth) * Math.sin(angle);
  const back = (curveRadius + depth) * Math.cos(angle) - curveRadius;
  const turn = radians(rotation);
  return { x: x + side * Math.cos(turn) - back * Math.sin(turn), y: y + side * Math.sin(turn) + back * Math.cos(turn), rotation: turn - angle };
}

export function seatPosition(placement: Placement, rows: SeatMapRow[], row: number, seat: number): Point & { rotation: number } {
  return pointIn(placement, seat - ((rows[row]?.seats ?? 1) - 1) / 2, row * ROW_PITCH);
}

export interface PlacedSection {
  id: string;
  placement: Placement;
  rows: SeatMapRow[];
  outline: Point[];
  box: Box;
}

export function placeSection(id: string, rows: SeatMapRow[], placement: Placement): PlacedSection {
  const outline = outlineOf(placement, rows);
  return { id, rows, placement, outline, box: boxAround(outline) };
}

/** The section's edge, half a seat outside its outermost seats. */
function outlineOf(placement: Placement, rows: SeatMapRow[]): Point[] {
  const bands = rows.map((row, i) => ({ half: row.seats / 2 + 0.3, from: (i - 0.5) * ROW_PITCH, to: (i + 0.5) * ROW_PITCH }));
  const front = bands[0]!;
  const back = bands.at(-1)!;
  const across = (half: number, depth: number) => {
    const steps = Math.max(1, Math.ceil((half * 2) / EDGE_STEP));
    return Array.from({ length: steps + 1 }, (_, i) => pointIn(placement, -half + (i / steps) * half * 2, depth));
  };
  const rightSide = bands.flatMap(({ half, from, to }) => [pointIn(placement, half, from), pointIn(placement, half, to)]);
  const leftSide = bands.flatMap(({ half, from, to }) => [pointIn(placement, -half, from), pointIn(placement, -half, to)]);
  return [...across(front.half, front.from), ...rightSide, ...across(back.half, back.to).toReversed(), ...leftSide.toReversed()].map(({ x, y }) => ({ x, y }));
}

function boxAround(points: Point[]): Box {
  const box = { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity };
  for (const { x, y } of points) {
    box.left = Math.min(box.left, x);
    box.top = Math.min(box.top, y);
    box.right = Math.max(box.right, x);
    box.bottom = Math.max(box.bottom, y);
  }
  return box;
}

