import type { ValueOf } from '@/common/types/value-of';

export const ROUTE = {
  BUYERS: '/',
  ORGANIZERS: '/organizers',
  EVERYTHING: '/everything',
  HELP: '/help',
  SOON: '/soon',
} as const;

/** The addresses of the app, which the demo opens. */
export const APP_ROUTE = {
  EXPLORE: '/explore',
  MY_TICKETS: '/tickets',
} as const;

export const DEMO_ROLE = { BUYER: 'buyer', ORGANIZER: 'organizer' } as const;
export type DemoRole = ValueOf<typeof DEMO_ROLE>;

export const EVERYTHING_PART = { GOING: 'going', SELLING: 'selling' } as const;

export const HELP_TOPIC = {
  FINDING: 'finding',
  BUYING: 'buying',
  CHANGES: 'changes',
  SELLING: 'selling',
  ABOUT: 'about',
} as const;
export type HelpTopic = ValueOf<typeof HELP_TOPIC>;

export const CONTACT_PART = 'contact';
