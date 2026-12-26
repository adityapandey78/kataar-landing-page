'use client';

import { gsap } from 'gsap';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useId } from 'react';
import { SoundSwitch } from '@/common/components/sound-switch';
import { demoLink, HAS_DEMO, STORE } from '@/common/helpers/app-link';
import { CODE } from '@/common/helpers/contact';
import { Person } from '@/modules/landing/components/person';
import { lookOf } from '@/modules/landing/helpers/crowd';
import { shadeOf } from '@/modules/landing/helpers/shade';
import { useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';

const NAME = [...'KATAAR'];
/** Letters this large show each step of their shade as a stair, so the steps are small. */
const SHADE = shadeOf(['#ff3d7f', '#ffb84d', '#0a090b'], 0.0038, 12);
/** How many letters of time each letter takes. */
const OVERLAP = 3;

/** With a longer name for whoever hears the links alone. */
type Place = readonly [href: string, name: string, heard?: string];
const whenOpen = (...places: Place[]) => (HAS_DEMO ? places : []);
const GROUPS: readonly { title: string; places: readonly Place[] }[] = [
  {
    title: 'Going out',
    places: [[demoLink('buyer', '/explore'), 'Find an event'], ...whenOpen([demoLink('buyer', '/tickets'), 'My tickets']), ['/everything#going', 'What you get', 'What you get when you go'], ['/help#buying', 'Prices and fees'], ['/help#changes', 'Refunds']],
  },
  {
    title: 'Putting on a show',
    places: [['/organizers', 'How selling works'], ['/help#selling', 'What it costs'], ['/everything#selling', 'What you get', 'What you get when you sell'], [demoLink('organizer'), STORE]],
  },
  { title: 'Kataar', places: [['/help#contact', 'Contact'], ['/help', 'Help'], ['/help#about', 'About'], [CODE, 'Code on GitHub']] },
];

/** Six people carry the name, and under them is every way on. The same on every page. */
export function Foot() {
  const path = usePathname();
  return <FootOf key={path} />;
}

function FootOf() {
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
          {GROUPS.map((group) => (
            <Ways key={group.title} {...group} />
          ))}
        </div>
        <div className="wide foot-low">
          <p>Kataar 2026. Not open yet.</p>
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
      {places.map(([href, name, heard]) => (
        <Link key={name} href={href} aria-label={heard}>
          {name}
        </Link>
      ))}
    </nav>
  );
}
