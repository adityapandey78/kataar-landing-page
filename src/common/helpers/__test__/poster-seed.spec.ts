import { expect, it } from 'vitest';
import { contrast, inkOn, paletteFor } from '@/common/helpers/poster-seed';
import { range } from '@/common/helpers/range';

it('a name printed on any palette ground is readable at poster size', () => {
  const palettes = new Set(range(200).map((event) => paletteFor(`event-${event}`)));
  expect(palettes.size).toBe(7);
  const contrasts = [...palettes].map((ink) => contrast(inkOn(ink), ink.ground));
  expect(Math.min(...contrasts)).toBeGreaterThanOrEqual(3);
});
