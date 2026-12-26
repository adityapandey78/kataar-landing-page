import { expect, it } from 'vitest';
import { SHOWS } from '@/modules/landing/constants';
import { fullPriceOf, inQueue, saysOf, type Switch, whyNot } from '@/modules/landing/helpers/shows';

it('says what a buyer pays, with the booking fee and its GST inside', () => {
  expect(fullPriceOf(1_000)).toBe('₹1,035.40');
  expect(fullPriceOf(399)).toBe('₹413.12');
  expect(fullPriceOf(4_500)).toBe('₹4,659.30');
  expect(fullPriceOf(0)).toBe('Free');
});

it('has the soonest show in front', () => {
  const days = SHOWS.map(({ day }) => day);
  expect(days).toEqual(days.toSorted());
});

it('writes the weekday that the date has', () => {
  for (const { day, when } of SHOWS) {
    const weekday = new Date(day).toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' });
    expect(when).toBe(`${weekday} ${new Date(day).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })}`);
  }
});

const namesFor = (...asked: Switch[]) =>
  inQueue(new Set(asked))
    .filter(({ back }) => !back)
    .toSorted((a, b) => a.at - b.at)
    .map(({ name }) => name);

it('keeps what was asked for', () => {
  expect(namesFor()).toHaveLength(9);
  expect(namesFor('weekend')).toEqual(['The Rabbit Is Late', 'Not Far, They Said', 'Please Laugh']);
  expect(namesFor('children')).toEqual(['The Rabbit Is Late', 'The King Lost His Moustache', 'Nani Never Measures']);
  // By the full price: with the fee, a ticket for 490 would not be under 500
  expect(namesFor('cheap')).toEqual(['The Rabbit Is Late', 'Please Laugh', 'Garba Till Late', 'The King Lost His Moustache', "Mummy, I'm On Stage"]);
});

it('closes the gaps, keeps the order, and never leaves nobody', () => {
  const all: Switch[] = ['weekend', 'cheap', 'children'];
  for (let bits = 0; bits < 8; bits++) {
    const queue = inQueue(new Set(all.filter((_, i) => bits & (1 << i))));
    const places = queue.filter(({ back }) => !back).map(({ at }) => at);
    expect(places.length).toBeGreaterThan(0);
    expect(places).toEqual(places.map((_, i) => i));
    // Whoever goes to the back leaves room for them
    expect(queue.filter(({ back, at }) => back && at < places.length - 0.5)).toEqual([]);
  }
});

it('says how many stay, and why the others went', () => {
  expect(saysOf(inQueue(new Set()))).toBe('9 examples, the soonest in front.');
  expect(saysOf(inQueue(new Set(['weekend'])))).toBe('3 of 9 stay, the soonest in front.');
  expect(saysOf(inQueue(new Set(['weekend', 'children'])))).toBe('One left. That settles it.');
  expect(whyNot(new Set(['cheap']))).toBe('Over ₹500');
  expect(whyNot(new Set(['cheap', 'children']))).toBe('Not these');
});
