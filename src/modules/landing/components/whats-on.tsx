'use client';

import { gsap } from 'gsap';
import Link from 'next/link';
import { ButtonLink } from '@/common/components/button';
import { appLink } from '@/common/helpers/app-link';
import { Ink, type Print } from '@/modules/landing/components/inks';
import { Mark } from '@/modules/landing/components/logo';
import { Person } from '@/modules/landing/components/person';
import { useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';

/** Set to one width, so that the three words stand as a block. */
const WIDTH = 1_000;
const WORDS: { print: Print; size: number; tile: number }[] = [
  { print: 'comedy', size: 306, tile: 118 },
  { print: 'theatre', size: 272, tile: 150 },
  { print: 'music', size: 392, tile: 172 },
];
/** Of the letters' height, as a part of the font size. */
const CAP = 0.7;
const HEADS = Array.from({ length: 7 }, (_, i) => i);
/** How much wider the curtain hangs before it opens. */
const CLOSED = 1.9;
const DARK = { head: '#232026', body: '#232026' };

/** The curtain of the logo opens on what there is to see. */
export function WhatsOn() {
  const scene = useScrollScene<HTMLDivElement>((programme, { scrub }) => {
    gsap.from('.programme-curtain', { scaleX: CLOSED, scrollTrigger: { trigger: programme, start: 'top 80%', end: 'top 10%', scrub } });
  });
  return (
    <section aria-labelledby="on-title" data-stop data-rest className="night relative overflow-clip">
      <div ref={scene} className="programme">
        <Mark className="programme-curtain" />
        <h2 id="on-title" className="headline programme-title">
          So, what's on?
        </h2>
        <div className="programme-words">
          {WORDS.map(({ print, size, tile }) => {
            const height = Math.round(size * CAP);
            return (
              <Link key={print} href={appLink(`/explore/${print}`)} aria-label={print[0]!.toUpperCase() + print.slice(1)}>
                <svg aria-hidden viewBox={`0 0 ${WIDTH} ${height + 8}`}>
                  <Ink print={print} size={tile} />
                  <text x="0" y={height + 2} fontSize={size} textLength={WIDTH} lengthAdjust="spacingAndGlyphs" fill={`url(#ink-${print})`}>
                    {print.toUpperCase()}
                  </text>
                </svg>
              </Link>
            );
          })}
          <div aria-hidden className="programme-heads">
            {HEADS.map((head) => (
              <Person key={head} bust look={DARK} />
            ))}
          </div>
        </div>
      </div>
      <div className="programme-foot">
        <p className="say">Search, or pick a city, date and category. The event page gives the address, gates, age limit, languages and house rules before you buy.</p>
        <ButtonLink tone="rani" href={appLink('/explore')}>
          Everything on
        </ButtonLink>
      </div>
    </section>
  );
}
