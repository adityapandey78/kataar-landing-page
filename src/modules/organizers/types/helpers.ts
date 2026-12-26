import type { Ink } from '@/common/constants/ink';

export interface Point {
  x: number;
  y: number;
}

export interface Camera extends Point {
  scale: number;
}

export interface CanvasView {
  width: number;
  height: number;
}

export interface StadiumRow {
  /** From the middle of the field. */
  radius: number;
  seatCount: number;
}

export interface StadiumBlock {
  ink: Ink;
  /** Clockwise from the lower end of the map, in radians. */
  angle: number;
  rows: readonly StadiumRow[];
  centre: Point;
  /** From the centre to the farthest seat. */
  reach: number;
}

export interface BlockShape {
  chairs: Path2D;
  seats: readonly Point[];
}

export interface PreparedPicture {
  canvas: HTMLCanvasElement;
  scale: number;
  drawnBlocks: number;
}

/** The load test, planned for one size of canvas. Positions are pairs of x and y. */
export interface Rush {
  width: number;
  height: number;
  seatOfBuyer: Int16Array;
  startPositions: Float32Array;
  crowdPositions: Float32Array;
  seats: readonly Point[];
  seatSize: number;
}
