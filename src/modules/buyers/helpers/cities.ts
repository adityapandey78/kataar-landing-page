import { CITIES_BY_STATE } from '@/modules/buyers/constants/cities';
import type { City } from '@/modules/buyers/types/helpers';

export const CITIES: readonly City[] = Object.entries(CITIES_BY_STATE).flatMap(([state, cities]) =>
  Object.entries(cities).map(([name, { places = [], also = [] }]) => ({
    name,
    state,
    names: [...new Set([name, ...places, ...also])],
  })),
);

const normalize = (text: string) => text.trim().toLowerCase();

const CITY_BY_NAME = new Map(
  CITIES.flatMap((city) => city.names.map((name) => [normalize(name), city] as const)),
);

/** By any of its names: "bangalore" is Bengaluru, and "Thane" is Mumbai. */
export const findCity = (name: string): City | null => CITY_BY_NAME.get(normalize(name)) ?? null;

export const findCitiesStartingWith = (typed: string): City[] => {
  const start = normalize(typed);
  if (!start) {
    return [];
  }
  return CITIES.filter(({ names, state }) =>
    [...names, state].some((name) => normalize(name).startsWith(start)),
  );
};
