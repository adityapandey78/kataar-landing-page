import { INK, type Ink } from '@/common/constants/ink';

const SIGN_INKS = [INK.PINK, INK.AMBER, INK.BLUE];

/** A hard shadow to the lower right, one ink after another, as sign painters do it. `stepSize` is a part of the letter's height. */
export const letterShadow = (
  stepSize: number,
  stepsOfEachInk: number,
  inks: readonly Ink[] = SIGN_INKS,
): string =>
  inks
    .flatMap((ink) => Array.from({ length: stepsOfEachInk }, () => ink))
    .map((ink, step) => {
      const distance = ((step + 1) * stepSize).toFixed(4);
      return `${distance}em ${distance}em 0 ${ink}`;
    })
    .join(', ');

export const TITLE_SHADOW = letterShadow(0.0072, 7);
