import Link from 'next/link';
import { SoundSwitch } from '@/common/components/sound-switch';
import { appLink } from '@/common/helpers/app-link';

const PLACES = [
  [appLink('/explore'), 'Explore'],
  ['/organizers', 'For organizers'],
  [appLink('/docs'), 'API docs'],
] as const;

export const Foot = () => (
  <footer className="foot">
    <nav aria-label="More" className="flex flex-wrap gap-x-8">
      {PLACES.map(([href, name]) => (
        <Link key={name} href={href} className="inline-flex min-h-11 items-center font-semibold hover:underline">
          {name}
        </Link>
      ))}
    </nav>
    <SoundSwitch />
  </footer>
);
