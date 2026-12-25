import { formatCount } from '@/common/helpers/format';

/** As much as fits on a poster. */
export const LONGEST = 32;

const lettersIn = (name: string) => name.replaceAll(/\s/g, '').length;

/** One person queues for every letter. Until somebody types, it is the example that has them. */
export const peopleFor = (typed: string | null, example: string) => lettersIn(typed ?? example);

export function saysOf(typed: string | null): string {
  if (typed === null) return 'Your own store page. Free to open.';
  const people = lettersIn(typed);
  if (people === 0) return 'Nobody queues for a blank.';
  if (typed.length === LONGEST) return 'Poster full.';
  return people === 1 ? '1 letter, 1 person waiting.' : `${formatCount(people)} letters, ${formatCount(people)} people waiting.`;
}
