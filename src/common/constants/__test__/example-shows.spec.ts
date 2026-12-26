import { expect, it } from 'vitest';
import { EXAMPLE_SHOWS } from '@/common/constants/example-shows';

it('has the soonest show in front', () => {
  const days = EXAMPLE_SHOWS.map(({ day }) => day);
  expect(days).toEqual(days.toSorted());
});

it('writes the weekday that the date has', () => {
  for (const { day, dayLabel } of EXAMPLE_SHOWS) {
    const write = (options: Intl.DateTimeFormatOptions) =>
      new Date(day).toLocaleDateString('en-GB', { ...options, timeZone: 'UTC' });
    const weekday = write({ weekday: 'short' });
    expect(dayLabel).toBe(`${weekday} ${write({ day: 'numeric', month: 'short' })}`);
  }
});
