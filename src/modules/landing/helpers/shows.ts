import { EXAMPLE_WEEKEND, SHOWS } from '@/modules/landing/constants';

type Show = (typeof SHOWS)[number];

const FEE = 0.03;
const GST = 0.18;
/** As the app rounds: the fee and its GST each to a whole paisa. */
const fullPaise = (rupees: number): number => {
  const fee = Math.round(rupees * 100 * FEE);
  return rupees * 100 + fee + Math.round(fee * GST);
};

const RUPEES = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
export const fullPriceOf = (rupees: number): string => (rupees === 0 ? 'Free' : RUPEES.format(fullPaise(rupees) / 100));

const [FRIDAY, SUNDAY] = EXAMPLE_WEEKEND;
const FITS = {
  weekend: ({ day }: Show) => day >= FRIDAY && day <= SUNDAY,
  cheap: ({ price }: Show) => fullPaise(price) < 500_00,
  children: ({ children }: Show) => children === true,
};
export type Switch = keyof typeof FITS;
export const SWITCHES: readonly (readonly [Switch, string])[] = [
  ['weekend', 'This weekend'],
  ['cheap', 'Under ₹500'],
  ['children', 'For children'],
];

/** Behind whoever stays, close together. In steps of the queue. */
const [BEHIND, APART] = [-0.17, 0.29];

/** Where each show stands when only those that fit stay. They close up, and nobody overtakes. The others go to the back. */
export function inQueue(asked: ReadonlySet<Switch>) {
  const fits = SHOWS.map((show) => [...asked].every((ask) => FITS[ask](show)));
  const kept = fits.filter(Boolean).length;
  let [front, behind] = [0, 0];
  return SHOWS.map((show, i) => (fits[i] ? { ...show, back: false, at: front++ } : { ...show, back: true, at: kept + BEHIND + APART * behind++ }));
}

export function saysOf(queue: ReturnType<typeof inQueue>): string {
  const kept = queue.filter(({ back }) => !back).length;
  if (kept === queue.length) return `${kept} examples, the soonest in front.`;
  return kept === 1 ? 'One left. That settles it.' : `${kept} of ${queue.length} stay, the soonest in front.`;
}

const WHY_NOT: Readonly<Record<Switch, string>> = { weekend: 'Not this weekend', cheap: 'Over ₹500', children: 'Not for children' };
export const whyNot = (asked: ReadonlySet<Switch>): string => (asked.size === 1 ? WHY_NOT[[...asked][0]!] : 'Not these');
