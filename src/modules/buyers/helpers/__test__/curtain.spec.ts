import { expect, it } from 'vitest';
import { CURTAIN_PATH } from '@/common/constants/logo';
import { closedCurtainPath, foldsPath, HIDDEN_FOLDS_PATH } from '@/modules/buyers/helpers/curtain';

const STAGE = { right: 240, top: 30, bottom: 120 };
const commandsOf = (path: string) => path.replaceAll(/[^A-Z]/g, '');
const countNumbers = (path: string) => path.match(/-?[\d.]+/g)!.length;

it('is drawn like the logo, or one could not turn into the other', () => {
  expect(commandsOf(closedCurtainPath(STAGE))).toBe(commandsOf(CURTAIN_PATH));
  expect(countNumbers(closedCurtainPath(STAGE))).toBe(countNumbers(CURTAIN_PATH));
  expect(commandsOf(foldsPath(STAGE))).toBe(commandsOf(HIDDEN_FOLDS_PATH));
});

it('covers the stage from one side to the other', () => {
  expect(foldsPath(STAGE)).toBe('M0 30H240V120H0Z');
  expect(closedCurtainPath(STAGE)).toMatch(/^M0 30H79\.2V120H0Z/);
  expect(closedCurtainPath(STAGE)).toContain('239.2 120');
});
