import { describe, expect, it } from 'vitest';
import { CITIES, findCitiesStartingWith, findCity } from '@/modules/buyers/helpers/cities';

describe('the cities of India', () => {
  it.each([
    ['Bangalore', 'Bengaluru'],
    [' bengaluru ', 'Bengaluru'],
    ['Thane', 'Mumbai'],
    ['Navi Mumbai', 'Mumbai'],
    ['gurgaon', 'Delhi NCR'],
    ['New Delhi', 'Delhi NCR'],
    ['Pondicherry', 'Puducherry'],
  ])('knows %s', (text, name) => {
    expect(findCity(text)?.name).toBe(name);
  });

  it('knows nothing of a place that is not there', () => {
    expect(findCity('Atlantis')).toBeNull();
    expect(findCity('')).toBeNull();
  });

  it('gives every name to one city only', () => {
    const names = CITIES.flatMap((city) => city.names.map((name) => name.toLowerCase()));
    expect(names.filter((name, i) => names.indexOf(name) !== i)).toEqual([]);
  });

  it('has a city in every state and union territory', () => {
    expect(new Set(CITIES.map(({ state }) => state)).size).toBe(36);
  });

  it('finds cities by how a name of theirs begins, and by their state', () => {
    expect(findCitiesStartingWith('banga').map(({ name }) => name)).toEqual(['Bengaluru']);
    expect(findCitiesStartingWith('than').map(({ name }) => name)).toEqual(['Mumbai', 'Thanjavur']);
    expect(findCitiesStartingWith('kerala').map(({ name }) => name)).toContain('Munnar');
    expect(findCitiesStartingWith(' ')).toEqual([]);
  });
});
