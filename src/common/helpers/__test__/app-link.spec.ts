import { expect, it } from 'vitest';
import { appLink } from '@/common/helpers/app-link';

it('leads into the app, wherever it runs', () => {
  expect(appLink('/explore?category=comedy', 'https://app.example.com')).toBe('https://app.example.com/explore?category=comedy');
  expect(appLink('/signup', 'https://app.example.com/')).toBe('https://app.example.com/signup');
});

it('says that it is not open yet while there is no app', () => {
  expect(appLink('/explore', undefined)).toBe('/soon');
  expect(appLink('/explore', '')).toBe('/soon');
});
