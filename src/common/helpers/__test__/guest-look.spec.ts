import { expect, it } from 'vitest';
import { GROUND, GROUND_INK } from '@/common/constants/ground';
import { INK } from '@/common/constants/ink';
import { guestLook } from '@/common/helpers/guest-look';
import { range } from '@/common/helpers/range';

const GROUNDS = Object.values(GROUND);
/** What WCAG asks of a picture. */
const LEAST_CONTRAST = 3;

const lightOf = (ink: string) => {
  const [red, green, blue] = [1, 3, 5]
    .map((start) => Number.parseInt(ink.slice(start, start + 2), 16) / 255)
    .map((part) => (part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4));
  return 0.2126 * red! + 0.7152 * green! + 0.0722 * blue!;
};
const contrast = (ink: string, other: string) => {
  const [darker, lighter] = [lightOf(ink), lightOf(other)].toSorted((a, b) => a - b);
  return (lighter! + 0.05) / (darker! + 0.05);
};

it.each(GROUNDS)('gives nobody a head that is lost on %s', (ground) => {
  for (const guest of range(40)) {
    expect(contrast(guestLook(guest, ground).head, GROUND_INK[ground])).toBeGreaterThan(
      LEAST_CONTRAST,
    );
  }
});

it.each(GROUNDS)('dresses neighbours on %s differently', (ground) => {
  for (const guest of range(40)) {
    const look = guestLook(guest, ground);
    const neighbour = guestLook(guest + 1, ground);
    expect(look.head).not.toBe(neighbour.head);
    expect(look.body).not.toBe(neighbour.body);
  }
});

it('leaves pink to the visitor', () => {
  const looks = GROUNDS.flatMap((ground) => range(40).map((guest) => guestLook(guest, ground)));
  expect(looks.flatMap(({ head, body }) => [head, body])).not.toContain(INK.PINK);
});
