import {
  APP_ROUTE,
  CONTACT_PART,
  DEMO_ROLE,
  EVERYTHING_PART,
  HELP_TOPIC,
  ROUTE,
} from '@/common/constants/routes';
import { CODE_URL } from '@/common/helpers/contact';
import { demoLink, HAS_DEMO, OPEN_STORE_LABEL } from '@/common/helpers/demo-link';
import type { FooterGroup, FooterLink } from '@/common/types/components';

const MY_TICKETS_LINK: FooterLink = {
  href: demoLink(DEMO_ROLE.BUYER, APP_ROUTE.MY_TICKETS),
  name: 'My tickets',
};

export const FOOTER_GROUPS: readonly FooterGroup[] = [
  {
    title: 'Going out',
    links: [
      { href: demoLink(DEMO_ROLE.BUYER, APP_ROUTE.EXPLORE), name: 'Find an event' },
      ...(HAS_DEMO ? [MY_TICKETS_LINK] : []),
      {
        href: `${ROUTE.EVERYTHING}#${EVERYTHING_PART.GOING}`,
        name: 'What you get',
        fullName: 'What you get when you go',
      },
      { href: `${ROUTE.HELP}#${HELP_TOPIC.BUYING}`, name: 'Prices and fees' },
      { href: `${ROUTE.HELP}#${HELP_TOPIC.CHANGES}`, name: 'Refunds' },
    ],
  },
  {
    title: 'Putting on a show',
    links: [
      { href: ROUTE.ORGANIZERS, name: 'How selling works' },
      { href: `${ROUTE.HELP}#${HELP_TOPIC.SELLING}`, name: 'What it costs' },
      {
        href: `${ROUTE.EVERYTHING}#${EVERYTHING_PART.SELLING}`,
        name: 'What you get',
        fullName: 'What you get when you sell',
      },
      { href: demoLink(DEMO_ROLE.ORGANIZER), name: OPEN_STORE_LABEL },
    ],
  },
  {
    title: 'Kataar',
    links: [
      { href: `${ROUTE.HELP}#${CONTACT_PART}`, name: 'Contact' },
      { href: ROUTE.HELP, name: 'Help' },
      { href: `${ROUTE.HELP}#${HELP_TOPIC.ABOUT}`, name: 'About' },
      { href: CODE_URL, name: 'Code on GitHub' },
    ],
  },
];
