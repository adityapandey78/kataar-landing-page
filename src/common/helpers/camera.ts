/** What part of the map is showing: the map point in the middle of the view, and how many pixels a seat takes. */
export interface Camera {
  x: number;
  y: number;
  scale: number;
}

/** Between two cameras; zoom is even to the eye when the scale moves by ratio. */
export function between(from: Camera, to: Camera, progress: number): Camera {
  const scale = from.scale * (to.scale / from.scale) ** progress;
  // The share of the way to the target that keeps a straight zoom from swinging sideways
  const moved = Math.abs(to.scale / from.scale - 1) < 1e-3 ? progress : (1 / from.scale - 1 / scale) / (1 / from.scale - 1 / to.scale);
  return { x: from.x + (to.x - from.x) * moved, y: from.y + (to.y - from.y) * moved, scale };
}
