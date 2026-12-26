'use client';

import { gsap } from 'gsap';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useId } from 'react';
import { SoundSwitch } from '@/common/components/sound-switch';
import { APP_IS_OPEN, appLink } from '@/common/helpers/app-link';
import { Person } from '@/modules/landing/components/person';
import { lookOf } from '@/modules/landing/helpers/crowd';
import { shadeOf } from '@/modules/landing/helpers/shade';
import { useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';

const NAME = [...'KATAAR'];
/** Letters this large show each step of their shade as a stair, so the steps are small. */
const SHADE = shadeOf(['#ff3d7f', '#ffb84d', '#0a090b'], 0.0038, 12);
/** How many letters of time each letter takes. */
const OVERLAP = 3;

type Place = readonly [href: string, name: string];
const whenOpen = (...places: Place[]) => (APP_IS_OPEN ? places : []);
const GROUPS: readonly { title: string; places: readonly Place[] }[] = [
  {
    title: 'Going out',
    places: [[appLink('/explore'), 'Find an event'], ['/everything#going', 'What you get when you go'], ...whenOpen([appLink('/tickets'), 'My tickets'], [appLink('/explore/how'), 'How we order events'])],
  },
  {
    title: 'Putting on a show',
    places: [
      [appLink('/signup'), 'Open your store'],
      ['/organizers', 'How selling works'],
      ['/everything#selling', 'What you get when you sell'],
      ...whenOpen([appLink('/login'), 'Log in'], [appLink('/docs'), 'API docs']),
    ],
  },
  { title: 'Kataar', places: [['https://github.com/adityapandey78/kataar', 'See the code on GitHub']] },
];

/** Six people carry the name, and under them is every way on. The same on every page. */
export function Foot() {
  const path = usePathname();
  return <FootOf key={path} path={path} />;
}

function FootOf({ path }: { path: string }) {
  const foot = useScrollScene<HTMLElement>((element, { scrub }) => {
    const letters = element.querySelectorAll('.letter');
    const lift = gsap.timeline({ scrollTrigger: { trigger: element, start: 'top 90%', end: 'bottom bottom', scrub } });
    for (const [i, letter] of letters.entries()) lift.from(letter, { y: 48, duration: OVERLAP }, i);
  });
  return (
    <footer ref={foot} className="foot">
      <ul aria-hidden className="dusk spelled">
        {NAME.map((letter, i) => (
          // The letters stay where they are
          // oxlint-disable-next-line react/no-array-index-key
          <li key={i}>
            <b className="letter" style={{ textShadow: SHADE }}>
              {letter}
            </b>
            <Person look={lookOf(i + 1, 'blue')} />
          </li>
        ))}
      </ul>
      <div className="night foot-in">
        <div className="wide foot-ways">
          {/* On the first page, the last scene has just said it */}
          {path !== '/' && (
            <p className="display foot-says">
              We queue. <span className="block">You book.</span>
            </p>
          )}
          {GROUPS.map((group) => (
            <Ways key={group.title} {...group} />
          ))}
        </div>
        <div className="wide foot-low">
          <div>
            <p className="font-bold">Buyers pay a 3% booking fee, organizers 2% of each ticket, plus GST on both. Free tickets: nothing.</p>
            <p>Nobody can pay for a place in any list.{!APP_IS_OPEN && ' Built, not open yet.'}</p>
            <p>
              Kataar (<span lang="hi">कतार</span>) is Hindi for queue. You've reached the end of this one.
            </p>
          </div>
          <SoundSwitch />
        </div>
      </div>
    </footer>
  );
}

function Ways({ title, places }: (typeof GROUPS)[number]) {
  const id = useId();
  return (
    <nav aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {places.map(([href, name]) => (
        <Link key={name} href={href}>
          {name}
        </Link>
      ))}
    </nav>
  );
}
