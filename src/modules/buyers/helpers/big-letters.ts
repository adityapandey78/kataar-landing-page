const LONGEST_LINE = 12;

/** A long name of several words stands on two lines, broken nearest to its middle. */
export const linesOf = (name: string): string[] => {
  const middle = name.length / 2;
  const [breakAt] = [...name.matchAll(/ /g)]
    .map(({ index }) => index)
    .toSorted((a, b) => Math.abs(a - middle) - Math.abs(b - middle));
  if (name.length <= LONGEST_LINE || breakAt === undefined) {
    return [name];
  }
  return [name.slice(0, breakAt), name.slice(breakAt + 1)];
};

const STRETCH_BY_LENGTH = [
  { upTo: 4, stretch: 115 },
  { upTo: 5, stretch: 100 },
  { upTo: 6, stretch: 85 },
];
const NARROWEST_STRETCH = 75;

/** How wide the letters are, in percent: a short name fills its line too. */
export const stretchFor = (letterCount: number): number =>
  STRETCH_BY_LENGTH.find(({ upTo }) => letterCount <= upTo)?.stretch ?? NARROWEST_STRETCH;

/** From the height of each letter to what SVG's `dy` asks for: how far it stands below the one before. */
export const stepsBetween = (heights: readonly number[]): number[] =>
  heights.map((height, letter) => (heights[letter - 1] ?? 0) - height);
