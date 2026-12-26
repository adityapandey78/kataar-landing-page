/** As much as fits on a poster. */
export const LONGEST = 32;

export function saysOf(typed: string | null): string {
  if (typed === null) return 'Not open yet. Opening a store will be free.';
  if (typed.trim() === '') return 'Even a poster needs a name.';
  return typed.length === LONGEST ? 'Poster full.' : "Your poster. Same size as the stadium's.";
}
