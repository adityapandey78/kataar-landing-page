import { expect, it } from 'vitest';
import { LONGEST, saysOf } from '@/modules/landing/helpers/letters';

it('has an answer for every name', () => {
  expect(saysOf(null)).toBe('Not open yet. Opening a store will be free.');
  expect(saysOf('   ')).toBe('Even a poster needs a name.');
  expect(saysOf('Garba till 2')).toBe("Your poster. Same size as the stadium's.");
  expect(saysOf('x'.repeat(LONGEST))).toBe('Poster full.');
});
