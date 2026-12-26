import { EVERYTHING_PART } from '@/common/constants/routes';
import type { Board } from '@/modules/everything/types/components';

// What people in the crowds hold up. Only what is built.

export const HALVES_BOARDS: readonly Board[] = [
  { name: "You're going", href: `#${EVERYTHING_PART.GOING}` },
  { name: "You're selling", href: `#${EVERYTHING_PART.SELLING}` },
];
export const PRICE_BOARDS = ['Pay by UPI or card.', 'Free tickets have no fee.'];
export const SEAT_BOARDS = [
  'Your exact seat, on a live map.',
  'Pick first. Sign in later.',
  'Held for 8 minutes while you pay.',
  'Waiting room on big sales. Refreshing gains nothing.',
  'A limit on tickets per person.',
];
export const EVENT_PAGE_BOARDS = [
  'Age limit, language, gates, address, and who sells.',
  'A short video, when there is one.',
  'One press puts it in your calendar.',
];
export const FINDING_BOARDS = [
  "What's on in your city this weekend.",
  'Search by performer, place or kind of event.',
  'Treks and festivals have pages of their own.',
  'The top of the list is not for sale.',
];
export const SELLING_BOARDS = [
  'Sales open by themselves, at noon if you like.',
  'One switch turns the rush into a queue.',
  "Free event? Then we're free too.",
  'Your own store page, under your name.',
  "On Explore too, once we've said yes.",
];
export const MANY_NIGHTS_BOARDS = [
  'A season pass: one ticket, all the nights.',
  'Next year? Copy the event, change the date.',
];
export const BOX_OFFICE_BOARDS = ["Download every buyer's name before the doors open."];
export const NUMBERS_BOARDS = [
  'Live numbers, by section and by date.',
  'Sold, taken, owed: three numbers, no calculator.',
  'A sales report whenever you want one.',
  'A fairness report: waiting times, tickets per buyer.',
];
export const TEAM_BOARDS = [
  "Six roles. Gate staff can't see what you earn.",
  'A log of who did what. No arguments.',
  'API and webhooks, for whoever writes your code.',
];
export const MISSING_BOARDS = [
  'Passing a ticket to a friend.',
  'Reselling it.',
  'Scanning at the door.',
  'Payouts to your bank.',
];
