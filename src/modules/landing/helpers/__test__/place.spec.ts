import { expect, it } from 'vitest';
import { aheadAt, HOP_MS, hurried, readPlace } from '@/modules/landing/helpers/place';

const joined = { ahead: 462, since: 1_000 };

it('moves by the clock, whether or not anybody looks', () => {
  expect(aheadAt(joined, 1_000)).toBe(462);
  expect(aheadAt(joined, 1_000 + 40 * HOP_MS)).toBe(422);
});

it('stands still for a device whose clock was set back', () => {
  expect(aheadAt(joined, 0)).toBe(462);
});

it('hurries on from where the queue has come to by now', () => {
  expect(hurried({ ahead: 462, since: 0 }, 82, 10 * HOP_MS)).toEqual({ ahead: 370, since: 10 * HOP_MS });
});

it('never lets the first page run out of queue', () => {
  expect(aheadAt(joined, Number.MAX_SAFE_INTEGER)).toBe(1);
  expect(hurried({ ahead: 30, since: 0 }, 82, 0)).toEqual({ ahead: 1, since: 0 });
});

it('takes what the tab remembers only when it is a place', () => {
  expect(readPlace(JSON.stringify(joined))).toEqual(joined);
  for (const other of [null, '', 'nonsense', '{}', '{"ahead":"462","since":1}', '{"ahead":-3,"since":1}', '[]', 'null']) expect(readPlace(other)).toBeNull();
});
