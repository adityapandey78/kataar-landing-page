import { expect, it } from 'vitest';
import { ANY, exploreLink, placesFor } from '@/modules/landing/helpers/finder';

const labels = (typed: string) => placesFor(typed).map(({ label }) => label);

it('starts with the biggest cities, and has every city once', () => {
  expect(labels('').slice(0, 4)).toEqual(['Any city', 'Mumbai', 'Delhi NCR', 'Bengaluru']);
  expect(new Set(labels('')).size).toBe(labels('').length);
});

it('knows a city by the name people say', () => {
  expect(labels('bangalore')).toEqual(['Bengaluru']);
  expect(labels('  GURGAON ')).toEqual(['Delhi NCR']);
  expect(labels('nowhere at all')).toEqual([]);
});

const APP = 'https://app.example.com';

it('asks Explore only for what was chosen', () => {
  expect(exploreLink(ANY, ANY, APP)).toBe(`${APP}/explore`);
  expect(exploreLink('comedy', ANY, APP)).toBe(`${APP}/explore?category=comedy`);
  expect(exploreLink('comedy', 'Delhi NCR', APP)).toBe(`${APP}/explore?category=comedy&city=Delhi+NCR`);
});
