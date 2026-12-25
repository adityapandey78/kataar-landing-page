import Link from 'next/link';
import { appLink } from '@/common/helpers/app-link';
import { Logo } from '@/modules/landing/components/logo';
import { OpenStore } from '@/modules/landing/components/open-store';

const Home = ({ href }: { href: string }) => (
  <Link href={href} aria-label="Kataar" className="flex min-h-11 shrink-0 items-center">
    <Logo className="h-7 w-auto lg:h-8" />
  </Link>
);

export const BuyersTop = () => (
  <header className="top">
    <Home href="/" />
    <nav aria-label="Main">
      <Link href={appLink('/explore')} className="max-sm:!hidden">
        Find an event
      </Link>
      <Link href="/organizers">Sell tickets</Link>
      <Link href={appLink('/sign-in?next=%2Ftickets')} className="top-main">
        Sign in
      </Link>
    </nav>
  </header>
);

export const OrganizersTop = () => (
  <header className="top">
    <Home href="/organizers" />
    <nav aria-label="Main">
      <Link href={appLink('/explore')} className="max-sm:!hidden">
        Find an event
      </Link>
      <Link href={appLink('/login')}>Log in</Link>
      <OpenStore className="top-main min-w-0" />
    </nav>
  </header>
);
