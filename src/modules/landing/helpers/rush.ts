import { randomFrom } from '@/common/helpers/poster-seed';

// The load test as a picture: 20,000 dots go for 500 seats.

export const BUYERS = 20_000;
export const SEATS_ON_SALE = 500;
/** The surge, the sale, and the way home, in milliseconds. */
export const RUSH_MS = 4_000;
const SURGE = 0.3;
const SOLD = 0.85;

// Little-endian RGBA, as a canvas keeps its pixels
const GROUND = 0xff_0b_09_0a;
const INKS = [0xff_ea_f3_f8, 0xff_4d_b8_ff, 0xff_7f_3d_ff, 0xff_e0_40_24, 0xff_1f_37_e5];
const EMPTY = 0xff_26_20_23;
const AMBER = 0xff_4d_b8_ff;

interface Rush {
  width: number;
  height: number;
  /** The seat a buyer gets, or -1. */
  seatOf: Int16Array;
  from: Float32Array;
  crowd: Float32Array;
  seats: { x: number; y: number }[];
  /** The side of a seat, in pixels. */
  seat: number;
}

/** How many seats a row may have, so that the last one is full too. The one with the largest seats is taken. */
const FULL_ROWS = [50, 25, 20];

export function rush(width: number, height: number): Rush {
  const random = randomFrom('load test');
  const pitchOf = (across: number) => Math.min((width * 0.84) / across, (height * 0.6 * across) / SEATS_ON_SALE);
  const columns = FULL_ROWS.reduce((best, across) => (pitchOf(across) > pitchOf(best) ? across : best));
  const rows = SEATS_ON_SALE / columns;
  const pitch = pitchOf(columns);
  const [left, top] = [(width - pitch * columns) / 2, (height - pitch * rows) / 2];
  const seats = Array.from({ length: SEATS_ON_SALE }, (_, i) => ({ x: Math.round(left + (i % columns) * pitch), y: Math.round(top + Math.floor(i / columns) * pitch) }));

  const seatOf = new Int16Array(BUYERS).fill(-1);
  // Every fortieth buyer gets one: who that is has nothing to do with where they stand
  for (let seat = 0; seat < SEATS_ON_SALE; seat++) seatOf[(seat * (BUYERS / SEATS_ON_SALE) + 17) % BUYERS] = (seat * 187) % SEATS_ON_SALE;

  const from = new Float32Array(BUYERS * 2);
  const crowd = new Float32Array(BUYERS * 2);
  for (let i = 0; i < BUYERS; i++) {
    const angle = random() * Math.PI * 2;
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    from[i * 2] = width / 2 + cos * width * (0.56 + random() * 0.2);
    from[i * 2 + 1] = height / 2 + sin * height * (0.62 + random() * 0.3);
    // They press against the edge of the block of seats, thickest where it begins
    const press = 1 + random() ** 2 * 1.4;
    const edge = Math.min((columns * pitch) / 2 / Math.max(Math.abs(cos), 1e-6), (rows * pitch) / 2 / Math.max(Math.abs(sin), 1e-6));
    crowd[i * 2] = width / 2 + cos * (edge * press + 5);
    crowd[i * 2 + 1] = height / 2 + sin * (edge * press + 5);
  }
  return { width, height, seatOf, from, crowd, seats, seat: Math.max(3, Math.round(pitch * 0.72)) };
}

/** One seat after another, between the surge and the end of the sale. */
const SEATING = 0.08;
const sitsAt = (seat: number) => SURGE + (seat / SEATS_ON_SALE) * (SOLD - SURGE - SEATING);
export const soldAt = (moment: number) => Math.round(Math.min(1, Math.max(0, (moment - SURGE - SEATING) / (SOLD - SURGE - SEATING))) * SEATS_ON_SALE);

const easeOut = (t: number) => 1 - (1 - Math.min(1, Math.max(0, t))) ** 3;

/** One moment of it, from 0 to 1, into the pixels of a canvas. */
export function paintRush({ width, height, seatOf, from, crowd, seats, seat }: Rush, pixels: Uint32Array, moment: number): void {
  pixels.fill(GROUND);
  const block = (x: number, y: number, side: number, ink: number) => {
    const [left, right] = [Math.max(0, x), Math.min(width, x + side)];
    // `fill` counts a negative end from the other end of the picture
    if (right <= left) return;
    for (let row = Math.max(0, y); row < Math.min(height, y + side); row++) pixels.fill(ink, row * width + left, row * width + right);
  };
  for (const { x, y } of seats) block(x, y, seat, EMPTY);
  const away = easeOut((moment - SOLD) / (1 - SOLD));
  for (let i = 0; i < BUYERS; i++) {
    const mine = seatOf[i]!;
    const come = easeOut((moment - ((i % 89) / 89) * 0.12) / SURGE);
    let x = from[i * 2]! + (crowd[i * 2]! - from[i * 2]!) * come;
    let y = from[i * 2 + 1]! + (crowd[i * 2 + 1]! - from[i * 2 + 1]!) * come;
    if (mine >= 0) {
      const sat = easeOut((moment - sitsAt(mine)) / SEATING);
      const { x: seatX, y: seatY } = seats[mine]!;
      if (sat === 1) {
        block(seatX, seatY, seat, AMBER);
        continue;
      }
      x += (seatX - x) * sat;
      y += (seatY - y) * sat;
    } else {
      // Sold out: they step back, and fade
      x += (x - width / 2) * 0.1 * away;
      y += (y - height / 2) * 0.1 * away;
      if (away > 0.5 && i % 3 > 0) continue;
    }
    block(Math.round(x), Math.round(y), 3, INKS[i % INKS.length]!);
  }
}
