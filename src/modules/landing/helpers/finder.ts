import { CATEGORIES } from '@/common/constants/categories';
import { demoLink } from '@/common/helpers/app-link';
import { CITIES, type City, citiesStarting, cityNamed } from '@/common/helpers/cities';
import type { Option } from '@/common/types/option';

/** Of no kind, and in no city. */
export const ANY = '';

export const KINDS: Option[] = [{ value: ANY, label: 'Any kind' }, ...Object.entries(CATEGORIES).map(([value, label]) => ({ value, label }))];

/** In reach without typing. Everybody else types two letters. */
const BIGGEST = ['Mumbai', 'Delhi NCR', 'Bengaluru', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad'].map((name) => cityNamed(name)!);
const REST = CITIES.filter((city) => !BIGGEST.includes(city)).toSorted((a, b) => a.name.localeCompare(b.name));
const optionOf = ({ name, state }: City): Option => ({ value: name, label: name, note: state === name ? undefined : state });
const EVERY: Option[] = [{ value: ANY, label: 'Any city' }, ...[...BIGGEST, ...REST].map(optionOf)];

/** Without a word all of them, the biggest first. With one: whatever is called something like it, "Bangalore" too. */
export const placesFor = (typed: string): Option[] => (typed.trim() ? citiesStarting(typed).map(optionOf) : EVERY);

/** Explore turns this into the address of its list. */
export function exploreLink(kind: string, city: string, app?: string): string {
  const asked = new URLSearchParams(Object.entries({ category: kind, city }).filter(([, value]) => value !== ANY));
  return demoLink('buyer', asked.size > 0 ? `/explore?${asked}` : '/explore', app);
}
