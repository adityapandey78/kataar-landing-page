import { EXAMPLE_SHOWS } from '@/common/constants/example-shows';
import { fullPriceInPaise } from '@/common/helpers/price';
import type { QueuedShow } from '@/common/types/components';
import type { ExampleShow } from '@/common/types/helpers';
import {
  EXAMPLE_FRIDAY,
  EXAMPLE_SUNDAY,
  SHOW_FILTER,
  type ShowFilter,
} from '@/modules/buyers/constants/show-filters';

const CHEAP_BELOW_PAISE = 500_00;

const PASSES_FILTER: Readonly<Record<ShowFilter, (show: ExampleShow) => boolean>> = {
  [SHOW_FILTER.WEEKEND]: ({ day }) => day >= EXAMPLE_FRIDAY && day <= EXAMPLE_SUNDAY,
  [SHOW_FILTER.CHEAP]: ({ rupees }) => fullPriceInPaise(rupees) < CHEAP_BELOW_PAISE,
  [SHOW_FILTER.CHILDREN]: ({ isForChildren }) => isForChildren === true,
};

/** Those that are filtered out stand close together behind the last one. In steps of the queue. */
const FILTERED_OUT_START = -0.17;
const FILTERED_OUT_GAP = 0.29;

export const filterQueue = (filters: ReadonlySet<ShowFilter>): QueuedShow[] => {
  const passes = (show: ExampleShow) => [...filters].every((filter) => PASSES_FILTER[filter](show));
  const passingCount = EXAMPLE_SHOWS.filter(passes).length;
  let nextPlace = 0;
  let nextFilteredOut = 0;
  return EXAMPLE_SHOWS.map((show) => {
    if (passes(show)) {
      return { ...show, isFilteredOut: false, place: nextPlace++ };
    }
    const place = passingCount + FILTERED_OUT_START + FILTERED_OUT_GAP * nextFilteredOut++;
    return { ...show, isFilteredOut: true, place };
  });
};

export const queueSummary = (queue: readonly QueuedShow[]): string => {
  const shownCount = queue.filter(({ isFilteredOut }) => !isFilteredOut).length;
  if (shownCount === queue.length) {
    return `${shownCount} examples, the soonest in front.`;
  }
  return shownCount === 1
    ? 'One left. That settles it.'
    : `${shownCount} of ${queue.length} stay, the soonest in front.`;
};

const FILTERED_OUT_REASON: Readonly<Record<ShowFilter, string>> = {
  [SHOW_FILTER.WEEKEND]: 'Not this weekend',
  [SHOW_FILTER.CHEAP]: 'Over ₹500',
  [SHOW_FILTER.CHILDREN]: 'Not for children',
};

export const filteredOutReason = (filters: ReadonlySet<ShowFilter>): string => {
  const [onlyFilter, ...others] = filters;
  return onlyFilter && others.length === 0 ? FILTERED_OUT_REASON[onlyFilter] : 'Not these';
};
