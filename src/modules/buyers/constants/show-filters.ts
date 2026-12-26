import type { ValueOf } from '@/common/types/value-of';

export const SHOW_FILTER = {
  WEEKEND: 'weekend',
  CHEAP: 'cheap',
  CHILDREN: 'children',
} as const;
export type ShowFilter = ValueOf<typeof SHOW_FILTER>;

export const SHOW_FILTERS: readonly { filter: ShowFilter; label: string }[] = [
  { filter: SHOW_FILTER.WEEKEND, label: 'This weekend' },
  { filter: SHOW_FILTER.CHEAP, label: 'Under ₹500' },
  { filter: SHOW_FILTER.CHILDREN, label: 'For children' },
];

/** What today is in the examples, so that "this weekend" means something on any day. */
export const EXAMPLE_TODAY = 'Thu 14 Jan 2027';
export const EXAMPLE_FRIDAY = '2027-01-15';
export const EXAMPLE_SUNDAY = '2027-01-17';
