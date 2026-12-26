'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { APP_IS_OPEN, appLink } from '@/common/helpers/app-link';
import { Logo, Mark } from '@/modules/landing/components/logo';
import { useGroundUnder, useWayDown } from '@/modules/landing/hooks/use-header';

const BUYERS = { links: [['/organizers', 'Sell tickets'], ...(APP_IS_OPEN ? [[appLink('/tickets'), 'My tickets']] : [])], main: [appLink('/explore'), 'Find an event'] };
const ORGANIZERS = { links: [['/', 'For buyers'], ...(APP_IS_OPEN ? [[appLink('/login'), 'Log in']] : [])], main: [appLink('/signup'), 'Open your store'] };

/** Stays at the top of every page, in the colour of what is under it. On a phone it leaves on the way down, and is back on the way up. */
export function Top() {
  const path = usePathname();
  const ground = useGroundUnder(path);
  const { away, down } = useWayDown();
  const { links, main } = path === '/organizers' ? ORGANIZERS : BUYERS;
  return (
    <header className={`top ${ground}`} data-away={away} data-down={down}>
      <div className="wide top-in">
        <Link href="/" aria-label="Kataar" className="top-logo">
          <Logo />
          <Mark />
        </Link>
        <nav aria-label="Main">
          <Link href="/everything" aria-current={path === '/everything' ? 'page' : undefined}>
            What you get
          </Link>
          {links.map(([href, name]) => (
            <Link key={name} href={href!} className="top-more">
              {name}
            </Link>
          ))}
          <Link href={main[0]!} className="top-main">
            {main[1]}
          </Link>
        </nav>
      </div>
    </header>
  );
}
