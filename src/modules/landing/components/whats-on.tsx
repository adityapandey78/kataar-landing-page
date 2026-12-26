'use client';

import { gsap } from 'gsap';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { demoLink } from '@/common/helpers/app-link';
import { Finder } from '@/modules/landing/components/finder';
import { Ink, type Print } from '@/modules/landing/components/inks';
import { CURTAIN } from '@/modules/landing/components/logo';
import { Person } from '@/modules/landing/components/person';
import { closedCurtain, FOLDS_GONE, foldsBehind, HIGH, TOP } from '@/modules/landing/helpers/curtain';
import { useScrollScene, whereHeld } from '@/modules/landing/hooks/use-scroll-scene';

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
/** Of the scene. After that there is time to look at the words. */
const [TIED, OPEN] = [0.35, 0.86];
const DARK = { head: '#232026', body: '#232026' };

/** The curtain hangs closed over the three words. The scroll draws it to the side and ties it there, and that is the K of the logo. */
export function WhatsOn() {
  const scene = useScrollScene<HTMLDivElement>((hold, { wide, scrub }) => {
    // On a phone the title stands beside the curtain, so it hangs before that too
    const stage = hold.querySelector<HTMLElement>(wide ? '.programme-words' : '.programme')!;
    const drawing = hold.querySelector<SVGSVGElement>('.programme-curtain')!;
    /** The stage, in the units of the drawing. */
    const room = () => {
      const [behind, cloth, unit] = [stage.getBoundingClientRect(), drawing.getBoundingClientRect(), drawing.clientHeight / HIGH];
      return { right: (innerWidth - cloth.left) / unit, top: (behind.top - cloth.top) / unit + TOP, bottom: (behind.bottom - cloth.top) / unit + TOP };
    };
    const opens = gsap.timeline({
      scrollTrigger: { ...(wide ? { trigger: hold, start: whereHeld(hold), end: 'bottom bottom' } : { trigger: stage, start: 'top 60%', end: 'top top' }), scrub, invalidateOnRefresh: true },
    });
    opens.fromTo('.curtain-cloth', { attr: { d: () => closedCurtain(room()) } }, { attr: { d: CURTAIN }, duration: OPEN, ease: 'sine.inOut' }, 0);
    opens.fromTo('.curtain-folds', { attr: { d: () => foldsBehind(room()) } }, { attr: { d: FOLDS_GONE }, duration: OPEN, ease: 'sine.inOut' }, 0);
    opens.fromTo('.curtain-band', { scaleX: 0 }, { scaleX: 1, duration: OPEN - TIED, transformOrigin: '0 50%' }, TIED);
    opens.set({}, {}, 1);
    // Whoever comes with the keyboard is not left behind the curtain
    const show = ({ target }: FocusEvent) => (target as Element).matches(':focus-visible') && scrollTo(0, opens.scrollTrigger!.end);
    stage.addEventListener('focusin', show);
    return () => stage.removeEventListener('focusin', show);
  });
  return (
    <div className="night">
      <div ref={scene} className="hold hold-wide" style={{ '--hold': 0.6 } as CSSProperties}>
        <section aria-labelledby="on-title" className="programme-held">
          <div className="programme">
            <svg aria-hidden viewBox={`0 ${TOP} 80 ${HIGH}`} className="programme-curtain">
              <path className="curtain-folds" fill="#a80f47" d={FOLDS_GONE} />
              <path className="curtain-cloth" fill="#ff3d7f" d={CURTAIN} />
              <path className="curtain-band" fill="#ffb84d" d="M0 42H42V54H0Z" />
            </svg>
            <h2 id="on-title" className="headline programme-title">
              So, what's on?
            </h2>
            <div className="programme-words">
              {WORDS.map(({ print, size, tile }) => {
                const height = Math.round(size * CAP);
                return (
                  <Link key={print} href={demoLink('buyer', `/explore/${print}`)} aria-label={print[0]!.toUpperCase() + print.slice(1)}>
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
          <p className="say programme-say">Pick a kind of event and a city. You see the full price, the address and the age limit before you pay.</p>
        </section>
      </div>
      <div className="programme-foot">
        <Finder />
      </div>
    </div>
  );
}
