'use client';

import { gsap } from 'gsap';
import Link from 'next/link';
import { type CSSProperties, useState } from 'react';
import { Button } from '@/common/components/button';
import { play } from '@/common/helpers/sound';
import { ShowQueue, type Shown } from '@/modules/landing/components/show-queue';
import { SHOW, SHOWS } from '@/modules/landing/constants';
import { type Look, YOU } from '@/modules/landing/helpers/crowd';
import { offer } from '@/modules/landing/helpers/offers';
import { useScrollScene, walkIn } from '@/modules/landing/hooks/use-scroll-scene';

const BUNDLES = [0, 1, 2];
/** How many rows of money lie there after each press. The last one buries the poster. */
const ROWS = [0, 1, 4, 11];
const ALL_ROWS = Array.from({ length: ROWS.at(-1)! }, (_, row) => row);
const STEPS_HERE = 4;

const BIG = SHOWS.at(-1)!;
const RICH: Look = { head: '#f8b617', body: '#a80f47' };

const Shades = () => (
  <svg viewBox="0 0 53 19" className="shades">
    <path fill="#0a090b" d="M0 0H53V5L50 6C49 15 45 19 39 19S29 15 28 7H25C24 15 20 19 14 19S4 15 3 6L0 5Z" />
  </svg>
);

/** Falls at the feet of whoever offers it, row by row, and lies there. */
const Money = ({ rows }: { rows: number }) => (
  <div className="money">
    {ALL_ROWS.map((row) => (
      <span key={row} data-there={row < rows} style={{ '--n': row - (ROWS.findLast((before) => before <= row) ?? 0) } as CSSProperties}>
        {BUNDLES.map((bundle) => (
          <i key={bundle}>₹</i>
        ))}
      </span>
    ))}
  </div>
);

interface Props {
  title: string;
  says: string;
  /** What stands in front of the big one. */
  others: readonly (typeof SHOWS)[number][];
  /** The show of the visitor, on the organizers' page. It takes the place of the example of that day. */
  mine?: { id: string; name: string };
}

/** The big show offers money to go first. Only the money moves. */
export function PayFirst({ title, says, others, mine }: Props) {
  const [offers, setOffers] = useState(0);
  const { asks, answer } = offer(offers, mine?.name);
  const scene = useScrollScene<HTMLElement>((section, { scrub }) => {
    const come = gsap.timeline({ scrollTrigger: { trigger: section.querySelector('.queue'), start: 'top 95%', end: 'bottom bottom', scrub, invalidateOnRefresh: true } });
    for (const [i, who] of [...section.querySelectorAll('.stands')].entries()) walkIn(come, who, '60vw', { steps: STEPS_HERE, at: i * 0.08, duration: 0.68 });
  });
  const shows: Shown[] = [
    ...others.map((show, at) => ({ ...show, at })),
    { ...BIG, at: others.length, look: RICH, className: 'show-big', extra: <><Shades /><Money rows={ROWS[offers]!} /></> },
  ].map((show) => (mine && show.id === SHOW.id ? { ...show, ...mine, look: YOU, className: 'show-mine', extra: <b className="tag">You</b> } : show));

  return (
    <section ref={scene} aria-labelledby="pay-title" className="dusk pay">
      <div className="pay-words">
        <h2 id="pay-title" className="display">
          {title}
        </h2>
        <div>
          <p className="say">{says}</p>
          <div className="pay-press">
            <Button
              tone="rani"
              onClick={() => {
                const back = offers === ROWS.length - 1;
                play(back ? 'drop' : 'stamp');
                setOffers(back ? 0 : offers + 1);
              }}
            >
              {asks}
            </Button>
            <output>{answer}</output>
          </div>
          <p className="pay-small">
            Pretend money. Real money doesn't work here either. <Link href="/help#finding">How we order shows</Link>
          </p>
        </div>
      </div>
      <p className="sr-only">The queue of shows. The stadium concert at the back offers money to go first. No show moves.</p>
      <div className="queue">
        <div aria-hidden className="pavement" />
        <ShowQueue shows={shows} />
      </div>
    </section>
  );
}
