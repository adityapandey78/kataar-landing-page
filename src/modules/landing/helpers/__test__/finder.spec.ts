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
const asked = (kind: string, city: string) => new URL(exploreLink(kind, city, APP)).searchParams.get('next');

it('asks Explore only for what was chosen', () => {
  expect(asked(ANY, ANY)).toBe('/explore');
  expect(asked('comedy', ANY)).toBe('/explore?category=comedy');
  expect(asked('comedy', 'Delhi NCR')).toBe('/explore?category=comedy&city=Delhi+NCR');
});
