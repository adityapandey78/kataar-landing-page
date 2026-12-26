import { expect, it } from 'vitest';
import { range } from '@/common/helpers/range';
import { findFreeSeats, saleReducer, startSale } from '@/modules/buyers/helpers/sale';
import type { Sale, SaleAction } from '@/modules/buyers/types/helpers';

const FIRST_SEAT = 20;
const HOLD_SECONDS = 480;
const ALL_SEATS = 40;

const after = (sale: Sale, ...actions: SaleAction[]) => actions.reduce(saleReducer, sale);
const othersBuy = (count: number): SaleAction[] =>
  range(count).map((buyer) => ({ type: 'sell-to-others', random: (buyer * 0.37) % 1 }));
const secondsPass = (count: number): SaleAction[] => range(count).map(() => ({ type: 'tick' }));

it('starts with a seat on hold for the visitor', () => {
  expect(startSale()).toMatchObject({
    stage: 'held',
    visitorSeat: FIRST_SEAT,
    secondsLeft: HOLD_SECONDS,
  });
  expect(startSale().takenSeats).not.toContain(FIRST_SEAT);
});

it('keeps the held seat from everybody else, and sells every other one once', () => {
  const crowded = after(startSale(), ...othersBuy(ALL_SEATS * 2));
  expect(crowded.visitorSeat).toBe(FIRST_SEAT);
  expect(crowded.takenSeats).not.toContain(FIRST_SEAT);
  expect(findFreeSeats(crowded)).toHaveLength(0);
  expect(new Set(crowded.takenSeats).size).toBe(crowded.takenSeats.length);
});

it('moves to another free seat and gives the first one back, but never to a taken one', () => {
  const [freeSeat] = findFreeSeats(startSale());
  const moved = after(startSale(), { type: 'pick', seat: freeSeat! });
  expect(moved).toMatchObject({ stage: 'choosing', visitorSeat: freeSeat });
  expect(findFreeSeats(moved)).toContain(FIRST_SEAT);
  expect(after(moved, { type: 'pick', seat: moved.takenSeats[0]! })).toBe(moved);
  expect(after(moved, { type: 'hold' })).toMatchObject({
    stage: 'held',
    secondsLeft: HOLD_SECONDS,
  });
});

it('leaves the seat the visitor chose to them, also before they hold it', () => {
  const [freeSeat] = findFreeSeats(startSale());
  const crowded = after(
    startSale(),
    { type: 'pick', seat: freeSeat! },
    ...othersBuy(ALL_SEATS * 2),
  );
  expect(crowded.takenSeats).not.toContain(freeSeat);
});

it('changes nothing for a second press on the held seat, or for money without a hold', () => {
  expect(after(startSale(), { type: 'pick', seat: FIRST_SEAT })).toEqual(startSale());
  const chosen = after(startSale(), { type: 'pick', seat: findFreeSeats(startSale())[0]! });
  expect(after(chosen, { type: 'pay' })).toBe(chosen);
});

it('holds a seat to the last second', () => {
  expect(after(startSale(), ...secondsPass(HOLD_SECONDS - 1))).toMatchObject({
    stage: 'held',
    secondsLeft: 1,
  });
});

it('gives the seat back when the time runs out, and lets the visitor choose again', () => {
  const lapsed = after(startSale(), ...secondsPass(HOLD_SECONDS));
  expect(lapsed).toMatchObject({ stage: 'lapsed', visitorSeat: null });
  expect(findFreeSeats(lapsed)).toContain(FIRST_SEAT);
  expect(after(lapsed, { type: 'pick', seat: FIRST_SEAT })).toMatchObject({
    stage: 'choosing',
    visitorSeat: FIRST_SEAT,
  });
});

it('lets go of a held seat when asked', () => {
  const released = after(startSale(), { type: 'release' });
  expect(released).toMatchObject({ stage: 'choosing', visitorSeat: null });
  expect(after(released, { type: 'hold' })).toBe(released);
});

it('leaves a paid seat alone, until the visitor starts over', () => {
  const paid = after(startSale(), { type: 'pay' });
  const later = after(paid, ...secondsPass(HOLD_SECONDS), {
    type: 'pick',
    seat: findFreeSeats(paid)[0]!,
  });
  expect(later).toMatchObject({ stage: 'paid', visitorSeat: FIRST_SEAT });
  expect(after(paid, { type: 'release' })).toBe(paid);
  expect(after(paid, { type: 'restart' })).toEqual(startSale());
});
