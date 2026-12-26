import { expect, it } from 'vitest';
import { CURTAIN } from '@/modules/landing/components/logo';
import { closedCurtain, FOLDS_GONE, foldsBehind } from '@/modules/landing/helpers/curtain';

const ROOM = { right: 240, top: 30, bottom: 120 };
const commands = (path: string) => path.replaceAll(/[^A-Z]/g, '');
const numbers = (path: string) => path.match(/-?[\d.]+/g)!.length;

it('is drawn like the logo, or one could not turn into the other', () => {
  expect(commands(closedCurtain(ROOM))).toBe(commands(CURTAIN));
  expect(numbers(closedCurtain(ROOM))).toBe(numbers(CURTAIN));
  expect(commands(foldsBehind(ROOM))).toBe(commands(FOLDS_GONE));
});

it('covers the room from one side to the other', () => {
  expect(foldsBehind(ROOM)).toBe('M0 30H240V120H0Z');
  expect(closedCurtain(ROOM)).toMatch(/^M0 30H79\.2V120H0Z/);
  expect(closedCurtain(ROOM)).toContain('239.2 120');
});
