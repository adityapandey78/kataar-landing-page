import { expect, it } from 'vitest';
import { demoLink } from '@/common/helpers/demo-link';

const APP = 'https://app.example.com';

it('leads into the demo as a buyer or as an organizer, wherever it runs', () => {
  expect(demoLink('buyer', undefined, APP)).toBe(`${APP}/demo/buyer`);
  expect(demoLink('organizer', undefined, `${APP}/`)).toBe(`${APP}/demo/organizer`);
});

it('tells the demo which page to open', () => {
  const link = new URL(demoLink('buyer', '/explore?category=comedy&city=Delhi+NCR', APP));
  expect(link.searchParams.get('next')).toBe('/explore?category=comedy&city=Delhi+NCR');
});

it('says that it is not open yet while there is no demo', () => {
  expect(demoLink('buyer', '/explore', undefined)).toBe('/soon');
  expect(demoLink('organizer', undefined, '')).toBe('/soon');
});
