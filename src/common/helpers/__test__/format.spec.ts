import { expect, it } from 'vitest';
import { formatCount, formatCountdown } from '@/common/helpers/format';

it('groups numbers as India does', () => {
  expect(formatCount(150_000)).toBe('1,50,000');
});

it('counts down in minutes and seconds, and never below nothing', () => {
  expect([480, 61, 9, -3].map(formatCountdown)).toEqual(['8:00', '1:01', '0:09', '0:00']);
});
