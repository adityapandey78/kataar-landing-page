import { expect, it } from 'vitest';
import { FIRST_SEAT, HOLD_SECONDS, SEAT_COUNT } from '@/modules/landing/constants';
import { freeSeats, openSale, type Sale, type SaleAction, seatWords, sell } from '@/modules/landing/helpers/sale';

const after = (sale: Sale, ...actions: SaleAction[]) => actions.reduce(sell, sale);
const rivals = (count: number): SaleAction[] => Array.from({ length: count }, (_, i) => ({ type: 'rival', random: (i * 0.37) % 1 }));
const seconds = (count: number): SaleAction[] => Array.from({ length: count }, () => ({ type: 'second' }));

it('opens with a seat on hold for the visitor', () => {
  expect(openSale()).toMatchObject({ stage: 'held', mine: FIRST_SEAT, secondsLeft: HOLD_SECONDS });
  expect(openSale().taken).not.toContain(FIRST_SEAT);
});

it('keeps the held seat from everybody else, and sells every other one once', () => {
  const crowded = after(openSale(), ...rivals(SEAT_COUNT * 2));
  expect(crowded.mine).toBe(FIRST_SEAT);
  expect(crowded.taken).not.toContain(FIRST_SEAT);
  expect(freeSeats(crowded)).toHaveLength(0);
  expect(new Set(crowded.taken).size).toBe(crowded.taken.length);
});

it('moves to another free seat and gives the first one back, but never to a taken one', () => {
  const [free] = freeSeats(openSale());
  const moved = after(openSale(), { type: 'pick', seat: free! });
  expect(moved).toMatchObject({ stage: 'choosing', mine: free });
  expect(freeSeats(moved)).toContain(FIRST_SEAT);
  expect(after(moved, { type: 'pick', seat: moved.taken[0]! })).toBe(moved);
  expect(after(moved, { type: 'hold' })).toMatchObject({ stage: 'held', secondsLeft: HOLD_SECONDS });
});

it('leaves the seat the visitor chose to them, also before they hold it', () => {
  const [free] = freeSeats(openSale());
  expect(after(openSale(), { type: 'pick', seat: free! }, ...rivals(SEAT_COUNT * 2)).taken).not.toContain(free);
});

it('changes nothing for a second press on the held seat, or for money without a hold', () => {
  expect(after(openSale(), { type: 'pick', seat: FIRST_SEAT })).toEqual(openSale());
  const chosen = after(openSale(), { type: 'pick', seat: freeSeats(openSale())[0]! });
  expect(after(chosen, { type: 'pay' })).toBe(chosen);
});

it('holds a seat to the last second', () => {
  expect(after(openSale(), ...seconds(HOLD_SECONDS - 1))).toMatchObject({ stage: 'held', secondsLeft: 1 });
});

it('gives the seat back when the time runs out, and lets the visitor choose again', () => {
  const lapsed = after(openSale(), ...seconds(HOLD_SECONDS));
  expect(lapsed).toMatchObject({ stage: 'lapsed', mine: null });
  expect(freeSeats(lapsed)).toContain(FIRST_SEAT);
  expect(after(lapsed, { type: 'pick', seat: FIRST_SEAT })).toMatchObject({ stage: 'choosing', mine: FIRST_SEAT });
});

it('lets go of a held seat when asked', () => {
  const dropped = after(openSale(), { type: 'drop' });
  expect(dropped).toMatchObject({ stage: 'choosing', mine: null });
  expect(after(dropped, { type: 'hold' })).toBe(dropped);
});

it('leaves a paid seat alone, until the visitor starts over', () => {
  const paid = after(openSale(), { type: 'pay' });
  expect(after(paid, ...seconds(HOLD_SECONDS), { type: 'pick', seat: freeSeats(paid)[0]! })).toMatchObject({ stage: 'paid', mine: FIRST_SEAT });
  expect(after(paid, { type: 'drop' })).toBe(paid);
  expect(after(paid, { type: 'again' })).toEqual(openSale());
});

it('names a seat by its row and number', () => {
  expect(seatWords(FIRST_SEAT)).toBe('Row C, seat 5');
  expect(seatWords(SEAT_COUNT - 1)).toBe('Row E, seat 8');
});
