import { clampShare } from '@/common/helpers/clamp-share';
import { randomFrom } from '@/common/helpers/poster-seed';
import { range } from '@/common/helpers/range';
import { TEST_BUYER_COUNT, TEST_SEAT_COUNT } from '@/modules/organizers/constants/load-test';
import type { CanvasView, Point, Rush } from '@/modules/organizers/types/helpers';

/** Parts of the whole: everybody has come, and everything is sold. */
const EVERYBODY_HERE_AT = 0.3;
const SOLD_OUT_AT = 0.85;
const SIT_DOWN_TIME = 0.08;
const SALE_TIME = SOLD_OUT_AT - EVERYBODY_HERE_AT - SIT_DOWN_TIME;

/** Little-endian RGBA, as a canvas keeps its pixels. */
const PIXEL = {
  BLACK: 0xff_0b_09_0a,
  DARK_GREY: 0xff_26_20_23,
  PAPER: 0xff_ea_f3_f8,
  AMBER: 0xff_4d_b8_ff,
  PINK: 0xff_7f_3d_ff,
  BLUE: 0xff_e0_40_24,
  RED: 0xff_1f_37_e5,
};
const BUYER_PIXELS = [PIXEL.PAPER, PIXEL.AMBER, PIXEL.PINK, PIXEL.BLUE, PIXEL.RED];
const BUYER_SIZE = 3;

const NO_SEAT = -1;
/** So that the last row is full too. */
const POSSIBLE_COLUMNS = [50, 25, 20];

export const planRush = ({ width, height }: CanvasView): Rush => {
  const random = randomFrom('load test');
  const { seats, seatSize, blockWidth, blockHeight } = placeSeats({ width, height });
  const startPositions = new Float32Array(TEST_BUYER_COUNT * 2);
  const crowdPositions = new Float32Array(TEST_BUYER_COUNT * 2);
  for (let buyer = 0; buyer < TEST_BUYER_COUNT; buyer++) {
    const angle = random() * Math.PI * 2;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    startPositions[buyer * 2] = width / 2 + cos * width * (0.56 + random() * 0.2);
    startPositions[buyer * 2 + 1] = height / 2 + sin * height * (0.62 + random() * 0.3);
    // They press against the edge of the block of seats, thickest where it begins
    const distanceFromEdge = 1 + random() ** 2 * 1.4;
    const edge = Math.min(
      blockWidth / 2 / Math.max(Math.abs(cos), 1e-6),
      blockHeight / 2 / Math.max(Math.abs(sin), 1e-6),
    );
    crowdPositions[buyer * 2] = width / 2 + cos * (edge * distanceFromEdge + 5);
    crowdPositions[buyer * 2 + 1] = height / 2 + sin * (edge * distanceFromEdge + 5);
  }
  return {
    width,
    height,
    seats,
    seatSize,
    seatOfBuyer: assignSeats(),
    startPositions,
    crowdPositions,
  };
};

const placeSeats = ({ width, height }: CanvasView) => {
  const pitchFor = (columns: number) =>
    Math.min((width * 0.84) / columns, (height * 0.6 * columns) / TEST_SEAT_COUNT);
  const columns = POSSIBLE_COLUMNS.toSorted((a, b) => pitchFor(b) - pitchFor(a))[0]!;
  const pitch = pitchFor(columns);
  const blockWidth = pitch * columns;
  const blockHeight = pitch * (TEST_SEAT_COUNT / columns);
  const left = (width - blockWidth) / 2;
  const top = (height - blockHeight) / 2;
  const seats = range(TEST_SEAT_COUNT).map((seat): Point => ({
    x: Math.round(left + (seat % columns) * pitch),
    y: Math.round(top + Math.floor(seat / columns) * pitch),
  }));
  return { seats, seatSize: Math.max(3, Math.round(pitch * 0.72)), blockWidth, blockHeight };
};

/** Every fortieth buyer gets one: who that is has nothing to do with where they stand. */
const assignSeats = (): Int16Array => {
  const seatOfBuyer = new Int16Array(TEST_BUYER_COUNT).fill(NO_SEAT);
  const buyersPerSeat = TEST_BUYER_COUNT / TEST_SEAT_COUNT;
  for (let order = 0; order < TEST_SEAT_COUNT; order++) {
    seatOfBuyer[(order * buyersPerSeat + 17) % TEST_BUYER_COUNT] = (order * 187) % TEST_SEAT_COUNT;
  }
  return seatOfBuyer;
};

export const soldCountAt = (moment: number): number => {
  const firstSoldAt = EVERYBODY_HERE_AT + SIT_DOWN_TIME;
  return Math.round(clampShare((moment - firstSoldAt) / SALE_TIME) * TEST_SEAT_COUNT);
};

const sitsDownAt = (seat: number) => EVERYBODY_HERE_AT + (seat / TEST_SEAT_COUNT) * SALE_TIME;

const easeOut = (progress: number) => 1 - (1 - clampShare(progress)) ** 3;

/** `moment` goes from 0 to 1. */
export const paintRush = (rush: Rush, pixels: Uint32Array, moment: number): void => {
  const { width, height, seats, seatSize, seatOfBuyer, startPositions, crowdPositions } = rush;
  const fillSquare = (x: number, y: number, size: number, ink: number) => {
    const left = Math.max(0, x);
    const right = Math.min(width, x + size);
    // `fill` counts a negative end from the other end of the picture
    if (right <= left) {
      return;
    }
    for (let row = Math.max(0, y); row < Math.min(height, y + size); row++) {
      pixels.fill(ink, row * width + left, row * width + right);
    }
  };

  pixels.fill(PIXEL.BLACK);
  for (const { x, y } of seats) {
    fillSquare(x, y, seatSize, PIXEL.DARK_GREY);
  }
  const leaving = easeOut((moment - SOLD_OUT_AT) / (1 - SOLD_OUT_AT));
  for (let buyer = 0; buyer < TEST_BUYER_COUNT; buyer++) {
    const lateness = ((buyer % 89) / 89) * 0.12;
    const coming = easeOut((moment - lateness) / EVERYBODY_HERE_AT);
    const [startX, startY] = [startPositions[buyer * 2]!, startPositions[buyer * 2 + 1]!];
    let x = startX + (crowdPositions[buyer * 2]! - startX) * coming;
    let y = startY + (crowdPositions[buyer * 2 + 1]! - startY) * coming;
    const seat = seats[seatOfBuyer[buyer]!];
    if (seat) {
      const sitting = easeOut((moment - sitsDownAt(seatOfBuyer[buyer]!)) / SIT_DOWN_TIME);
      if (sitting === 1) {
        fillSquare(seat.x, seat.y, seatSize, PIXEL.AMBER);
        continue;
      }
      x += (seat.x - x) * sitting;
      y += (seat.y - y) * sitting;
    } else {
      x += (x - width / 2) * 0.1 * leaving;
      y += (y - height / 2) * 0.1 * leaving;
      const isGone = leaving > 0.5 && buyer % 3 > 0;
      if (isGone) {
        continue;
      }
    }
    const ink = BUYER_PIXELS[buyer % BUYER_PIXELS.length]!;
    fillSquare(Math.round(x), Math.round(y), BUYER_SIZE, ink);
  }
};
