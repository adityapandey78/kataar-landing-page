import { expect, it } from 'vitest';
import { nameFeedback } from '@/modules/organizers/helpers/name-feedback';

it('has an answer for every name', () => {
  expect(nameFeedback(null)).toBe('Not open yet. Opening a store will be free.');
  expect(nameFeedback('   ')).toBe('Even a poster needs a name.');
  expect(nameFeedback('Garba till 2')).toBe("Your poster. Same size as the stadium's.");
  expect(nameFeedback('x'.repeat(32))).toBe('Poster full.');
});
