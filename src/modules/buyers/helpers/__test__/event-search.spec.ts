import { expect, it } from 'vitest';
import { ANY, findCityOptions, searchLink } from '@/modules/buyers/helpers/event-search';

const APP = 'https://app.example.com';
const labelsFor = (typed: string) => findCityOptions(typed).map(({ label }) => label);
const pathFor = (kind: string, city: string) =>
  new URL(searchLink(kind, city, APP)).searchParams.get('next');

it('starts with the biggest cities, and has every city once', () => {
  expect(labelsFor('').slice(0, 4)).toEqual(['Any city', 'Mumbai', 'Delhi NCR', 'Bengaluru']);
  expect(new Set(labelsFor('')).size).toBe(labelsFor('').length);
});

it('knows a city by the name people say', () => {
  expect(labelsFor('bangalore')).toEqual(['Bengaluru']);
  expect(labelsFor('  GURGAON ')).toEqual(['Delhi NCR']);
  expect(labelsFor('nowhere at all')).toEqual([]);
});

it('asks Explore only for what was chosen', () => {
  expect(pathFor(ANY, ANY)).toBe('/explore');
  expect(pathFor('comedy', ANY)).toBe('/explore?category=comedy');
  expect(pathFor('comedy', 'Delhi NCR')).toBe('/explore?category=comedy&city=Delhi+NCR');
});
