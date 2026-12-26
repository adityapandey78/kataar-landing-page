/** A hard shade that falls to the lower right, one ink after another, as sign painters do it. `step` is in parts of the letter's height. */
export const shadeOf = (inks: readonly string[], step: number, stepsOfEach: number): string =>
  inks
    .flatMap((ink, i) =>
      Array.from({ length: stepsOfEach }, (_, at) => {
        const far = ((i * stepsOfEach + at + 1) * step).toFixed(4);
        return `${far}em ${far}em 0 ${ink}`;
      }),
    )
    .join(', ');

export const SIGN_INKS = ['#ff3d7f', '#ffb84d', '#2440e0'];
