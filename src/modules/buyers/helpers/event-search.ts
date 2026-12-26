import { APP_ROUTE, DEMO_ROLE } from '@/common/constants/routes';
import { demoLink } from '@/common/helpers/demo-link';
import type { Option } from '@/common/types/helpers';
import { EVENT_KIND_NAMES, type EventKind } from '@/modules/buyers/constants/event-kinds';
import { CITIES, findCitiesStartingWith, findCity } from '@/modules/buyers/helpers/cities';
import type { City } from '@/modules/buyers/types/helpers';

export const ANY = '';

export const isEventKind = (value: string): value is EventKind =>
  Object.hasOwn(EVENT_KIND_NAMES, value);

export const EVENT_KIND_OPTIONS: Option[] = [
  { value: ANY, label: 'Any kind' },
  ...Object.entries(EVENT_KIND_NAMES).map(([value, label]) => ({ value, label })),
];

const BIGGEST_CITIES = [
  'Mumbai',
  'Delhi NCR',
  'Bengaluru',
  'Hyderabad',
  'Chennai',
  'Kolkata',
  'Pune',
  'Ahmedabad',
].map((name) => findCity(name)!);
const OTHER_CITIES = CITIES.filter((city) => !BIGGEST_CITIES.includes(city)).toSorted((a, b) =>
  a.name.localeCompare(b.name),
);

const toOption = ({ name, state }: City): Option => ({
  value: name,
  label: name,
  note: state === name ? undefined : state,
});

const ALL_CITY_OPTIONS: Option[] = [
  { value: ANY, label: 'Any city' },
  ...[...BIGGEST_CITIES, ...OTHER_CITIES].map(toOption),
];

export const findCityOptions = (typed: string): Option[] =>
  typed.trim() ? findCitiesStartingWith(typed).map(toOption) : ALL_CITY_OPTIONS;

export const searchLink = (kind: string, city: string, appUrl?: string): string => {
  const chosen = Object.entries({ category: kind, city }).filter(([, value]) => value !== ANY);
  const query = new URLSearchParams(chosen);
  const path = query.size > 0 ? `${APP_ROUTE.EXPLORE}?${query}` : APP_ROUTE.EXPLORE;
  return demoLink(DEMO_ROLE.BUYER, path, appUrl);
};
