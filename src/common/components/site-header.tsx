'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo, LogoMark } from '@/common/components/logo';
import { APP_ROUTE, DEMO_ROLE, ROUTE } from '@/common/constants/routes';
import { demoLink, HAS_DEMO, OPEN_STORE_LABEL } from '@/common/helpers/demo-link';
import { useGroundUnderHeader } from '@/common/hooks/use-ground-under-header';
import { useScrollDirection } from '@/common/hooks/use-scroll-direction';
import type { HeaderLinks } from '@/common/types/components';
import '@/common/components/site-header.css';

const MY_TICKETS_LINK = {
  href: demoLink(DEMO_ROLE.BUYER, APP_ROUTE.MY_TICKETS),
  name: 'My tickets',
};
const BUYER_LINKS: HeaderLinks = {
  links: [{ href: ROUTE.ORGANIZERS, name: 'Sell tickets' }, ...(HAS_DEMO ? [MY_TICKETS_LINK] : [])],
  action: {
    href: demoLink(DEMO_ROLE.BUYER, APP_ROUTE.EXPLORE),
    name: HAS_DEMO ? 'Try the demo' : 'Find an event',
  },
};
const ORGANIZER_LINKS: HeaderLinks = {
  links: [{ href: ROUTE.BUYERS, name: 'For buyers' }],
  action: { href: demoLink(DEMO_ROLE.ORGANIZER), name: OPEN_STORE_LABEL },
};

export const SiteHeader = () => {
  const path = usePathname();
  const ground = useGroundUnderHeader(path);
  const { isScrolled, isGoingDown } = useScrollDirection();
  const { links, action } = path === ROUTE.ORGANIZERS ? ORGANIZER_LINKS : BUYER_LINKS;
  return (
    <header
      className={`site-header ${ground}`}
      data-scrolled={isScrolled}
      data-going-down={isGoingDown}
    >
      <div className="page-width site-header-row">
        <Link href={ROUTE.BUYERS} aria-label="Kataar" className="site-header-logo">
          <Logo />
          <LogoMark />
        </Link>
        <nav aria-label="Main">
          <Link
            href={ROUTE.EVERYTHING}
            aria-current={path === ROUTE.EVERYTHING ? 'page' : undefined}
          >
            What you get
          </Link>
          {links.map(({ href, name }) => (
            <Link key={name} href={href} className="site-header-extra">
              {name}
            </Link>
          ))}
          <Link href={action.href} className="site-header-action">
            {action.name}
          </Link>
        </nav>
      </div>
    </header>
  );
};
