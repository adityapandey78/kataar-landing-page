import type { Camera } from '@/modules/organizers/types/helpers';

/** Zoom is even to the eye when the scale moves by ratio. */
export const interpolateCamera = (from: Camera, to: Camera, progress: number): Camera => {
  const scale = from.scale * (to.scale / from.scale) ** progress;
  // The share of the way to the target that keeps a straight zoom from swinging sideways
  const moved =
    Math.abs(to.scale / from.scale - 1) < 1e-3
      ? progress
      : (1 / from.scale - 1 / scale) / (1 / from.scale - 1 / to.scale);
  return { x: from.x + (to.x - from.x) * moved, y: from.y + (to.y - from.y) * moved, scale };
};
