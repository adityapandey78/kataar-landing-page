/** Where a section sits on the venue map. One unit is the width of a seat; y grows downward, as on a screen. */
export interface Placement {
  /** The middle of the front row. */
  x: number;
  y: number;
  /** Clockwise degrees. At 0 the section faces up the map, with its rows going down. */
  rotation: number;
  /** Rows bend around a point this far in front of the first row. */
  curveRadius: number;
}

export interface SeatMapRow {
  label: string;
  /** The seat index of the row's first seat; the rest follow it. */
  firstIndex: number;
  seats: number;
}
